#!/usr/bin/env python3
"""Checks apps-script/Code.gs against a pretend spreadsheet (no Google account needed).

    python3 tools/sync-test/test_code_gs.py
"""
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
CODE = os.path.join(ROOT, 'apps-script', 'Code.gs')
SCRIPT_VERSION = 24
MOCK = os.path.join(HERE, 'gas-mock.js')
RUNNER = os.path.join(HERE, 'run-gas.js')
STATE = tempfile.NamedTemporaryFile(suffix='.json', delete=False).name
FAILURES = []


def gas(mode, request=None):
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
        f.write(json.dumps(request) if request is not None else '')
    done = subprocess.run(['osascript', '-l', 'JavaScript', RUNNER, MOCK, CODE, STATE, mode, f.name],
                          capture_output=True, text=True)
    os.unlink(f.name)
    if done.returncode:
        raise SystemExit(f'Script crashed: {done.stderr}')
    return json.loads(done.stdout)


def check(name, condition, detail=''):
    print(('  ok   ' if condition else '  FAIL ') + name + ('' if condition else f'  → {detail}'))
    if not condition:
        FAILURES.append(name)


def sheet(state, name):
    return next((s for s in state['sheets'] if s['name'] == name), None)


def rows_of(state, name):
    s = sheet(state, name)
    return [r for r in (s['rows'][1:] if s else []) if r and r[0]]


def rec(id_, updated, **fields):
    return {'id': id_, 'createdAt': '2026-09-01T00:00:00.000Z', 'updatedAt': updated, 'deletedAt': None, **fields}


print('Code.gs protocol checks')
open(STATE, 'w').close()

res = gas('post', {'action': 'ping', 'token': 'x', 'protocol': 1})
check('refuses requests before setup', res.get('error') == 'not-set-up', res)

token = gas('setup')['token']
check('setup creates a readable token', re.fullmatch(r'[2-9A-HJ-NP-Z]{4}(-[2-9A-HJ-NP-Z]{4}){3}', token or ''), token)
state = gas('dump')
names = [s['name'] for s in state['sheets']]
check('setup creates the tabs (Connection first)', names[0] == 'Connection' and {'Tasks', 'Workouts', 'Exercises', 'Workout templates', 'Profile', 'Settings', 'Conflicts'} <= set(names), names)
check('connection tab shows the token', sheet(state, 'Connection')['rows'][2][1] == token)

base = {'protocol': 1, 'token': token}
check('wrong token is refused', gas('post', {**base, 'action': 'ping', 'token': 'AAAA-BBBB-CCCC-DDDD'}).get('error') == 'bad-token')
check('token works lowercase and without dashes', gas('post', {**base, 'action': 'ping', 'token': token.replace('-', '').lower()}).get('ok') is True)
check('ping reports the script version', gas('post', {**base, 'action': 'ping'}).get('version') == SCRIPT_VERSION)
check('old app versions are told to update', gas('post', {**base, 'action': 'ping', 'protocol': 99}).get('error') == 'protocol')
check('GET confirms the deployment', json.loads(subprocess.run(['osascript', '-l', 'JavaScript', RUNNER, MOCK, CODE, STATE, 'get'], capture_output=True, text=True).stdout).get('app') == 'life-dashboard-sync')

# Device A sends its data (more rows than the tiny mock sheet holds, to test growth)
tasks = [rec(f't{i}', '2026-09-26T10:00:00.000Z', title=f'Task {i}', priority='high', tags=['a', 'b']) for i in range(1, 9)]
tasks[0]['title'] = '=1+1'
res = gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 0,
                   'records': [{'store': 'profile', 'record': rec('me', '2026-09-26T09:00:00.000Z', nickname='Joey')}]
                   + [{'store': 'tasks', 'record': t} for t in tasks]})
check('push is accepted', res.get('ok') and res['seq'] == 1 and set(res['results'].values()) == {'applied'} and res.get('version') == SCRIPT_VERSION, res)
state = gas('dump')
task_rows = rows_of(state, 'Tasks')
check('rows beyond the sheet size are added', len(task_rows) == 8, len(task_rows))
header = sheet(state, 'Tasks')['rows'][0]
check('readable columns are added after the fixed ones', header[:6] == ['id', 'updatedAt', 'deletedAt', 'seq', 'device', 'json'] and 'Title' in header, header)
check('formulas are shown as text', task_rows[0][header.index('Title')] == "'=1+1", task_rows[0][header.index('Title')])
check('the full item is kept exactly', json.loads(task_rows[0][5]) == tasks[0])

res = gas('post', {**base, 'action': 'pull', 'sinceSeq': 0})
check('pull returns everything for a new device', res['seq'] == 1 and len(res['changes']) == 9, len(res.get('changes', [])))
check('pull returns nothing new when up to date', gas('post', {**base, 'action': 'pull', 'sinceSeq': 1})['changes'] == [])

# Device B (hasn't seen A's changes: sinceSeq 0) edits the same items
res = gas('post', {**base, 'action': 'push', 'deviceId': 'iPhone-bbbb', 'sinceSeq': 0, 'records': [
    {'store': 'tasks', 'record': rec('t1', '2026-09-26T11:00:00.000Z', title='Newer from iPhone')},
    {'store': 'tasks', 'record': rec('t2', '2026-09-26T08:00:00.000Z', title='Older from iPhone')},
    {'store': 'tasks', 'record': tasks[2]},
]})
r = res['results']
check('newest change wins', r['tasks:t1'] == 'applied', r)
check('older change is not applied', r['tasks:t2'] == 'stale', r)
check('identical item is recognised', r['tasks:t3'] == 'same', r)
state = gas('dump')
conflicts = rows_of(state, 'Conflicts')
check('both losing versions are kept in Conflicts', len(conflicts) == 2 and {c[2] for c in conflicts} == {'t1', 't2'}, conflicts)
check('Conflicts keeps the full losing item', json.loads([c for c in conflicts if c[2] == 't1'][0][7])['title'] == '=1+1')

res = gas('post', {**base, 'action': 'pull', 'sinceSeq': 1})
check('device A receives only the new change', [c['record']['title'] for c in res['changes']] == ['Newer from iPhone'], res['changes'])

# Same content saved on two devices at different times (e.g. default categories)
gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 2, 'records': [{'store': 'taskCategories', 'record': rec('cat-mba', '2026-09-26T07:00:00.000Z', name='MBA', order=2)}]})
res = gas('post', {**base, 'action': 'push', 'deviceId': 'iPhone-bbbb', 'sinceSeq': 0, 'records': [{'store': 'taskCategories', 'record': {**rec('cat-mba', '2026-09-26T12:00:00.000Z', order=2, name='MBA')}}]})
check('same content is not reported as a conflict', res['results']['taskCategories:cat-mba'] == 'same' and len(rows_of(gas('dump'), 'Conflicts')) == 2, res)

# Phase 2 data: workouts carry their exercises; templates and exercises get their own tabs
workout = rec('w1', '2026-09-27T09:00:00.000Z', title='Push day', muscleGroups=['Push'],
              exercises=[{'id': 'e1', 'exerciseId': 'bench-press-barbell', 'name': 'Bench Press (Barbell)',
                          'sets': [{'id': 's1', 'type': 'normal', 'weightKg': 70, 'reps': 8, 'done': True}]},
                         {'id': 'e2', 'exerciseId': 'lateral-raise-dumbbell', 'name': 'Lateral Raise (Dumbbell)', 'sets': []}])
res = gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 5, 'records': [
    {'store': 'workouts', 'record': workout},
    {'store': 'templates', 'record': rec('t-push', '2026-09-27T09:00:00.000Z', name='Push Day', exercises=[])},
    {'store': 'exercises', 'record': rec('bench-press-barbell', '2026-09-27T09:00:00.000Z', favorite=True)},
]})
check('workouts, templates and exercises are accepted', set(res['results'].values()) == {'applied'} and len(res['results']) == 3, res)
state = gas('dump')
w_header = sheet(state, 'Workouts')['rows'][0]
w_row = rows_of(state, 'Workouts')[0]
check('a workout\'s exercises are listed by name', w_row[w_header.index('exercises')] == 'Bench Press (Barbell), Lateral Raise (Dumbbell)', w_row)
check('the full workout is kept exactly', json.loads(w_row[5]) == workout)
check('templates get their own tab', len(rows_of(state, 'Workout templates')) == 1 and len(rows_of(state, 'Exercises')) == 1)
res = gas('post', {**base, 'action': 'pull', 'sinceSeq': 4})
check('pull returns the new kinds of data', sorted(c['store'] for c in res['changes']) == ['exercises', 'templates', 'workouts'] and res.get('version') == SCRIPT_VERSION, res)

# Limits, logs and re-running setup
big = rec('me', '2026-09-26T13:00:00.000Z', photo='data:image/jpeg;base64,' + 'A' * 60000)
res = gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 5, 'records': [{'store': 'profile', 'record': big}],
                   'logs': [{'store': 'settings', 'id': 'app', 'reason': 'Replaced when this device joined sync', 'keptUpdatedAt': 'k', 'lostUpdatedAt': 'l', 'json': '{"id":"app"}'}]})
check('oversized items are refused, not truncated', res['results']['profile:me'] == 'too-large', res)
check('device logs are added to Conflicts', len(rows_of(gas('dump'), 'Conflicts')) == 3)
check('too many items at once are refused', gas('post', {**base, 'action': 'push', 'records': [{'store': 'tasks', 'record': rec(f'x{i}', 'z')} for i in range(501)]}).get('error') == 'too-many')
check('unknown data types are ignored', gas('post', {**base, 'action': 'push', 'records': [{'store': 'passwords', 'record': rec('p', 'z')}]})['results'] == {})

state = gas('dump')
sheet(state, 'Connection')['rows'][3][1] = 'https://script.google.com/macros/s/abc/exec'
with open(STATE, 'w') as f:
    json.dump(state, f)
check('running setup again keeps the same token', gas('setup')['token'] == token)
check('running setup again keeps the saved URL', sheet(gas('dump'), 'Connection')['rows'][3][1].startswith('https://script.google.com'))

# ---------------------------------------------------------------------------
print('\nWard Patients checks (made-up patients only)')


def save_state(state):
    with open(STATE, 'w') as f:
        json.dump(state, f)


def add_logsheet(file_id, rows, access='edit', max_cols=26, name='Ward logsheet', **sheet_extra):
    state = gas('dump')
    state.setdefault('files', {})[file_id] = {
        'name': name, 'tz': 'Asia/Manila', 'access': access,
        'sheets': [{'name': 'Sheet1', 'rows': rows, 'maxRows': 200, 'maxCols': max_cols, **sheet_extra},
                   {'name': 'Archive', 'rows': [], 'maxRows': 50, 'maxCols': 10}]}
    save_state(state)


def log_rows(file_id, tab='Sheet1'):
    f = gas('dump')['files'][file_id]
    return next(s for s in f['sheets'] if s['name'] == tab)['rows']


def edit_cell(file_id, row, col, value):
    state = gas('dump')
    rows = next(s for s in state['files'][file_id]['sheets'] if s['name'] == 'Sheet1')['rows']
    while len(rows) < row:
        rows.append([])
    while len(rows[row - 1]) < col:
        rows[row - 1].append('')
    rows[row - 1][col - 1] = value
    save_state(state)


def cell(rows, row, col):
    line = rows[row - 1] if len(rows) >= row else []
    return line[col - 1] if len(line) >= col else ''


HEAD = ['Name', 'Hospital Number', 'Laboratory Results', 'Recommendations']
LOG = '1' + 'L' * 43
add_logsheet(LOG, [
    HEAD,
    ['Patient A', '1001', 'Na 135\nK 4.0\n', 'Continue meds'],
    ['Patient B', ' 1002 ', 'WBC 12', 'PRIORITY: CT today'],
    ['', '1099', 'ignored row (no name)', 'x'],
    ['Patient C', 'ab-1003', '', ''],
    ['Patient D', '1004', '', {'__f': '=CONCAT("from ","formula")', 'v': 'from formula'}],
    ['Patient E', '1005', '', ''],
    ['Patient E twin', '1005', '', ''],
])
ward = {**base, 'spreadsheetId': LOG, 'tab': 'Sheet1'}
A_TO_B = [r[:2] for r in log_rows(LOG)]

check('ward actions need the secret token', gas('post', {**ward, 'action': 'wardSync', 'token': 'AAAA-BBBB-CCCC-DDDD'}).get('error') == 'bad-token')
check('a malformed spreadsheet ID is refused', gas('post', {**ward, 'action': 'wardCheck', 'spreadsheetId': 'abc'}).get('error') == 'ward-bad-id')
check('a spreadsheet that can\'t be opened is reported', gas('post', {**ward, 'action': 'wardCheck', 'spreadsheetId': '1' + 'Z' * 43}).get('error') == 'ward-no-access')
res = gas('post', {**ward, 'action': 'wardCheck', 'tab': 'Ward 3'})
check('a missing tab is reported with the tab names', res.get('error') == 'ward-no-tab' and res.get('tabs') == ['Sheet1', 'Archive'], res)
res = gas('post', {**ward, 'action': 'wardCheck', 'tab': '  sheet1 '})
check('the tab name ignores capitals and spaces', res.get('ok') and res.get('tab') == 'Sheet1', res)
check('check: empty E–G, editable, 6 named patients', res.get('headers', {}).get('state') == 'empty' and res.get('canEdit') is True and res.get('patients') == 6, res)

res = gas('post', {**ward, 'action': 'wardSync'})
rows = res.get('rows', [])
check('rows without a name are ignored', [r['name'] for r in rows] == ['Patient A', 'Patient B', 'Patient C', 'Patient D', 'Patient E', 'Patient E twin'], rows)
check('row numbers are the sheet\'s', [r['row'] for r in rows] == [2, 3, 5, 6, 7, 8], [r['row'] for r in rows])
check('lab results keep their line breaks', rows[0]['labs'] == 'Na 135\nK 4.0', repr(rows[0]['labs']))
check('hospital numbers are trimmed', rows[1]['hn'] == '1002')
check('E–G aren\'t read while they aren\'t ours', 'rounded' not in rows[0])
check('reading never writes headings', cell(log_rows(LOG), 1, 5) == '' and not res.get('claimed'))

res = gas('post', {**ward, 'action': 'wardSync', 'claim': True})
check('claim adds the E–G headings', res.get('claimed') and [cell(log_rows(LOG), 1, c) for c in (5, 6, 7)] == ['Rounded', 'Rounds Start', 'Rounds End'], res.get('headers'))
check('after claiming, rounds are read', res['headers']['state'] == 'ours' and res['rows'][0].get('rounded') is False and res['rows'][0].get('start') == '')


def write(writes, **extra):
    return gas('post', {**ward, 'action': 'wardSync', 'writes': writes, **extra})


res = write([{'id': 'w1', 'hn': '1001', 'expect': {'D': 'Continue meds'}, 'set': {'D': 'Continue meds\nStart physio'}}])
check('a recommendation is saved', res['results']['w1']['status'] == 'ok' and cell(log_rows(LOG), 2, 4) == 'Continue meds\nStart physio', res['results'])
check('the saved list comes back with it', res['rows'][0]['recs'] == 'Continue meds\nStart physio')

edit_cell(LOG, 2, 4, 'Edited by a co-resident')
res = write([{'id': 'w2', 'hn': '1001', 'expect': {'D': 'Continue meds\nStart physio'}, 'set': {'D': 'My newer version'}}])
r = res['results']['w2']
check('a cell changed by someone else is not overwritten', r['status'] == 'conflict' and r['current']['D'] == 'Edited by a co-resident' and cell(log_rows(LOG), 2, 4) == 'Edited by a co-resident', r)
res = write([{'id': 'w3', 'hn': '1001', 'expect': {'D': 'Continue meds'}, 'set': {'D': 'Edited by a co-resident'}}])
check('a change already in the sheet counts as saved', res['results']['w3']['status'] == 'same')
res = write([{'id': 'w4', 'hn': '1001', 'expect': {'D': 'x'}, 'set': {'D': 'y'}, 'quiet': True}])
check('a quiet write that no longer applies is skipped', res['results']['w4']['status'] == 'skipped' and cell(log_rows(LOG), 2, 4) == 'Edited by a co-resident')

# Someone sorts the sheet: Patient A moves from row 2 to row 3
state = gas('dump')
lrows = next(s for s in state['files'][LOG]['sheets'] if s['name'] == 'Sheet1')['rows']
lrows[1], lrows[2] = lrows[2], lrows[1]
save_state(state)
A_TO_B = [r[:2] for r in log_rows(LOG)]
res = write([{'id': 'w5', 'hn': '1001', 'expect': {'D': 'Edited by a co-resident'}, 'set': {'D': 'Saved after the move'}}])
check('a write finds the patient\'s new row', res['results']['w5'] == {'status': 'ok', 'row': 3} and cell(log_rows(LOG), 3, 4) == 'Saved after the move' and cell(log_rows(LOG), 2, 4) == 'PRIORITY: CT today', res['results'])

res = write([
    {'id': 'n1', 'hn': '9999', 'expect': {'D': ''}, 'set': {'D': 'x'}},
    {'id': 'n2', 'hn': '1005', 'expect': {'D': ''}, 'set': {'D': 'x'}},
    {'id': 'n3', 'hn': '1004', 'expect': {'D': 'from formula'}, 'set': {'D': 'x'}},
    {'id': 'n4', 'hn': '1099', 'expect': {'D': 'x'}, 'set': {'D': 'y'}},
    {'id': 'n5', 'hn': '1001', 'expect': {}, 'set': {'A': 'Renamed'}},
    {'id': 'n6', 'hn': '1001', 'expect': {}, 'set': {'B': '2002', 'D': 'x'}},
    {'id': 'n7', 'hn': '1001', 'expect': {}, 'set': {'A': 'x', 'C': 'labs'}},
    {'id': 'n8', 'hn': '1001', 'expect': {'E': False}, 'set': {'E': True, 'F': 'soon'}},
    {'id': 'n9', 'hn': 'AB-1003', 'expect': {'D': ''}, 'set': {'D': '=HYPERLINK("x")'}},
])
st = {k: v['status'] for k, v in res['results'].items()}
check('unknown hospital number → not-found', st['n1'] == 'not-found', st)
check('duplicate hospital number → duplicate (nothing written)', st['n2'] == 'duplicate' and cell(log_rows(LOG), 7, 4) == '' and cell(log_rows(LOG), 8, 4) == '', st)
check('a formula cell is never overwritten', st['n3'] == 'formula' and log_rows(LOG)[5][3]['__f'].startswith('=CONCAT'), st)
check('rows without a name can\'t be written', st['n4'] == 'not-found', st)
check('columns A and B are never written', st['n5'] == st['n6'] == st['n7'] == 'invalid' and [r[:2] for r in log_rows(LOG)] == A_TO_B, st)
check('times must look like 2026-09-27 08:15', st['n8'] == 'invalid', st)
check('hospital numbers match ignoring capitals', st['n9'] == 'ok', st)
check('text that looks like a formula is saved as text', cell(log_rows(LOG), 5, 4) == '=HYPERLINK("x")')

# Lab results (column C) can be edited too, with the same protections
res = write([{'id': 'c1', 'hn': '1002', 'expect': {'C': 'WBC 12'}, 'set': {'C': 'WBC 12\nCRP 20'}}])
check('lab results are saved to column C', res['results']['c1']['status'] == 'ok' and cell(log_rows(LOG), 2, 3) == 'WBC 12\nCRP 20' and cell(log_rows(LOG), 2, 1) == 'Patient B', res['results'])
edit_cell(LOG, 2, 3, 'Updated by the lab')
res = write([{'id': 'c2', 'hn': '1002', 'expect': {'C': 'WBC 12\nCRP 20'}, 'set': {'C': 'My newer labs'}}])
check('lab results changed by someone else are not overwritten', res['results']['c2']['status'] == 'conflict' and res['results']['c2']['current']['C'] == 'Updated by the lab' and cell(log_rows(LOG), 2, 3) == 'Updated by the lab', res['results'])
edit_cell(LOG, 6, 3, {'__f': '=IMPORTRANGE("x","y")', 'v': 'imported'})
res = write([{'id': 'c3', 'hn': '1004', 'expect': {'C': 'imported'}, 'set': {'C': 'typed'}}])
check('lab results from a formula are never overwritten', res['results']['c3']['status'] == 'formula' and log_rows(LOG)[5][2]['__f'].startswith('=IMPORTRANGE'), res['results'])

tick = {'E': True, 'F': '2026-09-27 08:00', 'G': '2026-09-27 08:15'}
res = write([{'id': 't1', 'hn': '1002', 'expect': {'E': False, 'F': '', 'G': ''}, 'set': tick}])
lr = log_rows(LOG)
check('ticking writes Rounded, Rounds Start and Rounds End', res['results']['t1']['status'] == 'ok' and [cell(lr, 2, c) for c in (5, 6, 7)] == [True, '2026-09-27 08:00', '2026-09-27 08:15'], [cell(lr, 2, c) for c in (5, 6, 7)])
b = next(r for r in res['rows'] if r['hn'] == '1002')
check('the tick reads back', b['rounded'] is True and b['start'] == '2026-09-27 08:00' and b['end'] == '2026-09-27 08:15', b)
res = write([{'id': 't2', 'hn': '1002', 'expect': tick, 'set': {'E': False, 'F': '2026-09-27 08:00', 'G': ''}}])
lr = log_rows(LOG)
check('unticking clears Rounds End only', res['results']['t2']['status'] == 'ok' and [cell(lr, 2, c) for c in (5, 6, 7)] == [False, '2026-09-27 08:00', ''], [cell(lr, 2, c) for c in (5, 6, 7)])

# A time typed by hand (a real date value) reads as Manila time
edit_cell(LOG, 3, 7, {'__date': '2026-09-26T01:30:00.000Z'})
edit_cell(LOG, 3, 5, True)
a = next(r for r in gas('post', {**ward, 'action': 'wardSync'})['rows'] if r['hn'] == '1001')
check('date values are read as Manila time', a['end'] == '2026-09-26 09:30', a)

# New day: yesterday's ticks are reset (only E); today's and undated ones stay
edit_cell(LOG, 5, 5, True)                   # ab-1003: ticked, but no date
edit_cell(LOG, 2, 5, True)                   # 1002: ticked today (F set, G empty → uses F)
res = gas('post', {**ward, 'action': 'wardSync', 'resetBefore': '2026-09-27'})
lr = log_rows(LOG)
check('ticks from an earlier day are reset', [x['hn'] for x in res['reset']] == ['1001'] and cell(lr, 3, 5) is False, res['reset'])
check('reset keeps the last rounds times', res['reset'][0]['end'] == '2026-09-26 09:30' and cell(lr, 3, 7) == {'__date': '2026-09-26T01:30:00.000Z'})
check('today\'s and undated ticks are kept', cell(lr, 2, 5) is True and cell(lr, 5, 5) is True)

# Columns E–G already used for something else: stop, don't overwrite
TAKEN = '1' + 'T' * 43
add_logsheet(TAKEN, [HEAD + ['Plan', '', 'Notes'], ['Patient F', '2001', '', '', 'keep this', '', '']])
tw = {**base, 'spreadsheetId': TAKEN, 'tab': 'Sheet1'}
res = gas('post', {**tw, 'action': 'wardCheck'})
check('other headings in E1:G1 are detected', res['headers'] == {'state': 'taken', 'values': ['Plan', '', 'Notes'], 'dataBelow': False, 'cols': ['E', 'F', 'G']}, res['headers'])
res = gas('post', {**tw, 'action': 'wardSync', 'claim': True, 'writes': [
    {'id': 'x1', 'hn': '2001', 'expect': {'E': False, 'F': '', 'G': ''}, 'set': tick},
    {'id': 'x2', 'hn': '2001', 'expect': {'D': ''}, 'set': {'D': 'recs still save'}}]})
lr = log_rows(TAKEN)
check('rounds are refused when E–G are taken', res['results']['x1']['status'] == 'headers-taken' and lr[0][4:7] == ['Plan', '', 'Notes'] and lr[1][4] == 'keep this', res['results'])
check('recommendations still save', res['results']['x2']['status'] == 'ok' and lr[1][3] == 'recs still save')
check('rounds aren\'t read from someone else\'s columns', 'rounded' not in res['rows'][0])

BELOW = '1' + 'B' * 43
add_logsheet(BELOW, [HEAD, ['Patient G', '3001', '', '', '', 'something', '']])
res = gas('post', {**base, 'spreadsheetId': BELOW, 'tab': 'Sheet1', 'action': 'wardSync', 'claim': True})
check('data under empty headings counts as taken', res['headers']['state'] == 'taken' and res['headers']['dataBelow'] and not res['claimed'], res['headers'])

PART = '1' + 'P' * 43
add_logsheet(PART, [HEAD + ['rounded'], ['Patient H', '4001', '', '', True]], max_cols=5)
res = gas('post', {**base, 'spreadsheetId': PART, 'tab': 'Sheet1', 'action': 'wardSync', 'claim': True})
check('partly added headings are completed (and the sheet widened)', res['claimed'] and log_rows(PART)[0][4:7] == ['rounded', 'Rounds Start', 'Rounds End'] and res['headers']['state'] == 'ours', res.get('headers'))

VIEW = '1' + 'V' * 43
add_logsheet(VIEW, [HEAD, ['Patient J', '5001', '', 'old']], access='view')
vw = {**base, 'spreadsheetId': VIEW, 'tab': 'Sheet1'}
check('view-only access is detected', gas('post', {**vw, 'action': 'wardCheck'}).get('canEdit') is False)
res = gas('post', {**vw, 'action': 'wardSync', 'writes': [
    {'id': 'v1', 'hn': '5001', 'expect': {'D': 'old'}, 'set': {'D': 'new'}},
    {'id': 'v2', 'hn': '5001', 'expect': {'E': False, 'F': '', 'G': ''}, 'set': tick}]})
check('writes to a view-only logsheet report read-only', res['results']['v1']['status'] == 'read-only' and res['results']['v2']['status'] == 'read-only' and log_rows(VIEW)[1][3] == 'old', res['results'])
check('the list still loads', res.get('ok') and res['rows'][0]['name'] == 'Patient J')

PROT = '1' + 'Q' * 43
add_logsheet(PROT, [HEAD, ['Patient K', '6001', '', 'old']], protectedCols=[4])
res = gas('post', {**base, 'spreadsheetId': PROT, 'tab': 'Sheet1', 'action': 'wardSync', 'writes': [{'id': 'p1', 'hn': '6001', 'expect': {'D': 'old'}, 'set': {'D': 'new'}}]})
check('a protected column is reported', res['results']['p1']['status'] == 'protected', res['results'])

# Practice logsheet with made-up patients
res = gas('post', {**base, 'action': 'wardCreateTest'})
check('a practice logsheet can be created', res.get('ok') and res.get('tab') == 'Sheet1' and res['url'].endswith('/edit'), res)
test_file = gas('dump')['files'][res['spreadsheetId']]
check('it uses Manila time and made-up patients', test_file['tz'] == 'Asia/Manila' and all(r[0].startswith('Test Patient') for r in test_file['sheets'][0]['rows'][1:] if r[0]))
res = gas('post', {**base, 'spreadsheetId': res['spreadsheetId'], 'tab': 'Sheet1', 'action': 'wardSync', 'claim': True})
check('the practice logsheet loads (10 patients, one without a number)', len(res['rows']) == 10 and sum(1 for r in res['rows'] if not r['hn']) == 1 and res['claimed'], len(res.get('rows', [])))

state = gas('dump')
state['noAuth'] = True
save_state(state)
check('missing script permission is reported', gas('post', {**ward, 'action': 'wardCheck'}).get('error') == 'ward-needs-auth')
state = gas('dump')
state['noAuth'] = False
save_state(state)

# Version 7: the list's own columns (read and edited as text), adding a column, moving rows
COLS = '1' + 'K' * 43
add_logsheet(COLS, [
    HEAD + ['Rounded', 'Rounds Start', 'Rounds End', 'Diagnosis'],
    ['Patient M', '7001', 'labs M', 'recs M', False, '', '', 'Stroke'],
    ['Patient N', '7002', '', 'P2 recs N', False, '', '', ''],
    ['', '', 'a note under the list (no name)', '', '', '', '', ''],
    ['Patient O', '', 'no number', '', False, '', '', 'Seizure'],
    ['Patient P', '7004', '', '', False, '', '', {'__f': '=UPPER("x")', 'v': 'X'}],
], max_cols=8)
kw = {**base, 'spreadsheetId': COLS, 'tab': 'Sheet1'}


def ksync(**extra):
    return gas('post', {**kw, 'action': 'wardSync', 'cols': ['C', 'D', 'H'], **extra})


res = ksync()
m = res['rows'][0]
check('the list\'s columns are read as cells', m.get('cells') == {'C': 'labs M', 'D': 'recs M', 'H': 'Stroke'} and m['labs'] == 'labs M', m)
check('row 1 comes back as headings', res.get('headings') == HEAD + ['Rounded', 'Rounds Start', 'Rounds End', 'Diagnosis'] and res.get('lastColumn') == 8, res.get('headings'))
res = gas('post', {**kw, 'action': 'wardSync', 'cols': ['A', 'B', 'E', 'F', 'Z9', 'H']})
check('A, B and our rounds columns are never read as cells', res['rows'][0].get('cells') == {'H': 'Stroke'}, res['rows'][0].get('cells'))
check('older apps (no cols) get no cells', 'cells' not in gas('post', {**kw, 'action': 'wardSync'})['rows'][0])

res = ksync(writes=[{'id': 'h1', 'hn': '7001', 'text': True, 'expect': {'H': 'Stroke'}, 'set': {'H': 'Ischaemic stroke'}}])
check('a column of the list is saved as text', res['results']['h1']['status'] == 'ok' and cell(log_rows(COLS), 2, 8) == 'Ischaemic stroke' and res['rows'][0]['cells']['H'] == 'Ischaemic stroke', res['results'])
edit_cell(COLS, 2, 8, 'Changed by a co-resident')
res = ksync(writes=[{'id': 'h2', 'hn': '7001', 'text': True, 'expect': {'H': 'Ischaemic stroke'}, 'set': {'H': 'Mine'}}])
check('an added column is protected from overwriting too', res['results']['h2']['status'] == 'conflict' and res['results']['h2']['current'] == {'H': 'Changed by a co-resident'}, res['results'])
res = ksync(writes=[
    {'id': 'h3', 'hn': '7004', 'text': True, 'expect': {'H': 'X'}, 'set': {'H': 'typed'}},
    {'id': 'h4', 'hn': '7001', 'text': True, 'expect': {}, 'set': {'B': 'x'}},
    {'id': 'h5', 'hn': '7001', 'text': True, 'expect': {}, 'set': {'E': 'x'}},
    {'id': 'h6', 'hn': '7001', 'text': True, 'expect': {'Z': ''}, 'set': {'Z': 'beyond the sheet'}},
    {'id': 'h7', 'hn': '7002', 'text': True, 'expect': {'C': '', 'D': 'P2 recs N'}, 'set': {'C': 'labs N'}},
])
st = {k: v['status'] for k, v in res['results'].items()}
check('a formula in an added column is never overwritten', st['h3'] == 'formula' and log_rows(COLS)[5][7]['__f'].startswith('=UPPER'), st)
check('text writes never touch the hospital number (B) or our rounds columns', st['h4'] == st['h5'] == 'invalid' and cell(log_rows(COLS), 2, 2) == '7001', st)
check('a column beyond the sheet is refused', st['h6'] == 'invalid', st)
check('C can be written as a text column too', st['h7'] == 'ok' and cell(log_rows(COLS), 3, 3) == 'labs N', st)
# Version 22: a patient's name can be changed (the hospital number never)
res = ksync(writes=[
    {'id': 'n1', 'hn': '7002', 'text': True, 'expect': {}, 'set': {'A': '  Patient   N\nrenamed  '}},
    {'id': 'n2', 'hn': '7001', 'text': True, 'expect': {}, 'set': {'A': '   '}},
    {'id': 'n3', 'hn': '7001', 'text': True, 'expect': {}, 'set': {'A': 'x' * 201}},
])
st = {k: v['status'] for k, v in res['results'].items()}
check('v22: a patient\'s name is saved as one line', st['n1'] == 'ok' and cell(log_rows(COLS), 3, 1) == 'Patient N renamed' and cell(log_rows(COLS), 3, 2) == '7002', (st, log_rows(COLS)[2][:2]))
check('v22: the answer has the new name, same number', ('Patient N renamed', '7002') in [(r['name'], r['hn']) for r in res['rows']], [(r['name'], r['hn']) for r in res['rows']])
check('v22: an empty or too-long name is refused', st['n2'] == st['n3'] == 'invalid' and cell(log_rows(COLS), 2, 1) == 'Patient M', st)
res = ksync(writes=[{'id': 'n4', 'hn': '7002', 'text': True, 'expect': {}, 'set': {'A': 'Patient N'}}])
check('v22: renamed back', res['results']['n4']['status'] == 'ok' and cell(log_rows(COLS), 3, 1) == 'Patient N', res['results'])
res = gas('post', {**tw, 'action': 'wardSync', 'cols': ['C', 'D', 'E', 'G'], 'writes': [{'id': 'e1', 'hn': '2001', 'text': True, 'expect': {'E': 'keep this'}, 'set': {'E': 'edited plan'}}]})
check('E–G used for something else can be shown and edited', res['rows'][0]['cells'] == {'C': '', 'D': 'recs still save', 'E': 'edited plan', 'G': ''} and res['results']['e1']['status'] == 'ok' and log_rows(TAKEN)[1][4] == 'edited plan', res)

res = ksync(addColumn={'heading': '  Bed   number '})
check('a new column goes after all the others', res['added'] == {'status': 'ok', 'column': 'I'} and log_rows(COLS)[0][8] == 'Bed number' and res['rows'][0]['cells'].get('I') == '', res.get('added'))
check('the new column is read in the same answer', res['headings'][-1] == 'Bed number' and res['lastColumn'] == 9, res.get('headings'))
res = ksync(addColumn={'heading': '=SUM(A:A)'})
check('a heading that looks like a formula stays text', res['added']['column'] == 'J' and log_rows(COLS)[0][9] == '=SUM(A:A)', res.get('added'))
res = gas('post', {**ward, 'action': 'wardSync', 'cols': ['C', 'D'], 'addColumn': {'heading': 'Plan'}})
check('on a sheet using only A–G the first added column is H', res['added'] == {'status': 'ok', 'column': 'H'} and cell(log_rows(LOG), 1, 8) == 'Plan', res.get('added'))
check('an empty heading is refused', ksync(addColumn={'heading': '  '})['added'] == {'status': 'invalid'})
res = gas('post', {**vw, 'action': 'wardSync', 'addColumn': {'heading': 'Plan'}})
check('a view-only logsheet gets no new column', res['added']['status'] == 'read-only' and len(log_rows(VIEW)[0]) == 4, res.get('added'))
WIDE = '1' + 'W' * 43
add_logsheet(WIDE, [HEAD + [''] * 47 + ['Last'], ['Patient W', '8001']], max_cols=52)
check('the app stops at column AZ', gas('post', {**base, 'spreadsheetId': WIDE, 'tab': 'Sheet1', 'action': 'wardSync', 'addColumn': {'heading': 'x'}})['added'] == {'status': 'too-wide'})


def snapshot(rows):
    return [{'row': r['row'], 'name': r['name'], 'hn': r['hn']} for r in rows]


res = ksync()
before = snapshot(res['rows'])
check('rows to arrange: patients only', [r['row'] for r in before] == [2, 3, 5, 6], before)
res = ksync(move={'expect': before, 'order': [6, 2, 5, 3]})
lr = log_rows(COLS)
check('rows move into the new order', res['moved'] == {'status': 'ok'} and [r[0] for r in lr[1:6]] == ['Patient P', 'Patient M', '', 'Patient O', 'Patient N'], [r[0] for r in lr[1:6]])
check('a row without a name stays where it was', cell(lr, 4, 3) == 'a note under the list (no name)')
check('whole rows move (every column, formulas too)', lr[1][7]['__f'].startswith('=UPPER') and lr[2][7] == 'Changed by a co-resident' and lr[4][7] == 'Seizure', lr[1:6])
check('the answer has the new order', [r['name'] for r in res['rows']] == ['Patient P', 'Patient M', 'Patient O', 'Patient N'] and res['rows'][0]['row'] == 2, [r['name'] for r in res['rows']])
res = ksync(writes=[{'id': 'm1', 'hn': '7002', 'expect': {'D': 'P2 recs N'}, 'set': {'D': 'found after the move'}}])
check('edits still find patients after a move', res['results']['m1'] == {'status': 'ok', 'row': 6} and cell(log_rows(COLS), 6, 4) == 'found after the move', res['results'])
after = snapshot(res['rows'])
check('the same order again changes nothing', ksync(move={'expect': after, 'order': [r['row'] for r in after]})['moved'] == {'status': 'same'})
check('an order that isn\'t these rows is refused', ksync(move={'expect': after, 'order': [2, 3, 5, 5]})['moved'] == {'status': 'invalid'} and ksync(move={'expect': after, 'order': [2, 3]})['moved'] == {'status': 'invalid'})
edit_cell(COLS, 3, 1, 'Patient M (renamed)')
res = ksync(move={'expect': after, 'order': [6, 5, 3, 2]})
check('nothing moves if a patient row changed since', res['moved'] == {'status': 'changed'} and [r[0] for r in log_rows(COLS)[1:6]] == ['Patient P', 'Patient M (renamed)', '', 'Patient O', 'Patient N'], res.get('moved'))
state = gas('dump')
next(s for s in state['files'][COLS]['sheets'] if s['name'] == 'Sheet1')['rows'].append(['Patient Q', '7005'])
save_state(state)
fresh = snapshot(ksync()['rows'])
check('a patient added meanwhile counts as a change', ksync(move={'expect': after, 'order': [r['row'] for r in after]})['moved']['status'] in ('changed', 'same') and len(fresh) == 5)
res = ksync(move={'expect': fresh, 'order': [7, 6, 5, 3, 2]})
check('the last row can move to the top', res['moved'] == {'status': 'ok'} and [r[0] for r in log_rows(COLS)[1:7]] == ['Patient Q', 'Patient N', '', 'Patient O', 'Patient M (renamed)', 'Patient P'], [r[0] for r in log_rows(COLS)[1:7]])
res = gas('post', {**vw, 'action': 'wardSync', 'move': {'expect': [{'row': 2, 'name': 'Patient J', 'hn': '5001'}], 'order': [2]}})
check('one patient: nothing to move', res['moved'] == {'status': 'same'})
TWO = '1' + 'U' * 43
add_logsheet(TWO, [HEAD, ['Patient R', '9001'], ['Patient S', '9002']], access='view')
res = gas('post', {**base, 'spreadsheetId': TWO, 'tab': 'Sheet1', 'action': 'wardSync', 'move': {'expect': [{'row': 2, 'name': 'Patient R', 'hn': '9001'}, {'row': 3, 'name': 'Patient S', 'hn': '9002'}], 'order': [3, 2]}})
check('rows of a view-only logsheet don\'t move', res['moved'] == {'status': 'read-only'} and log_rows(TWO)[1][0] == 'Patient R', res.get('moved'))
PROT2 = '1' + 'R' * 43
add_logsheet(PROT2, [HEAD, ['Patient T', '9101'], ['Patient U', '9102']], protectedCols=[3])
res = gas('post', {**base, 'spreadsheetId': PROT2, 'tab': 'Sheet1', 'action': 'wardSync', 'move': {'expect': [{'row': 2, 'name': 'Patient T', 'hn': '9101'}, {'row': 3, 'name': 'Patient U', 'hn': '9102'}], 'order': [3, 2]}})
check('rows with protected cells don\'t move', res['moved'] == {'status': 'protected'} and log_rows(PROT2)[1][0] == 'Patient T', res.get('moved'))

res = gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 0, 'records': [
    {'store': 'wardLists', 'record': rec('ward', '2026-09-28T09:00:00.000Z', name='Ward 3', order=0, headings={}, columns=[{'id': 'labs', 'col': 'C', 'label': 'Labs'}])}]})
check('patient lists (names and columns) sync in their own tab', res['results'] == {'wardLists:ward': 'applied'} and rows_of(gas('dump'), 'Ward lists')[0][0] == 'ward', res)

# Version 8: the name, hospital number and rounds in the columns a list chooses
# (like a logsheet with a checkbox for another script in A, the name in B, the number in C,
# labs in D, recommendations in E and the rounds in F–H)
LAY = '1' + 'Y' * 43
add_logsheet(LAY, [
    ['Run', 'Name', 'HRN', 'Labs', 'Notes', 'Rounded', 'Rounds Start', 'Rounds End'],
    [True, 'Patient Y1', '8101', 'Na 130', 'P1 recheck Na', False, '', ''],
    [False, 'Patient Y2', '8102', '', 'for EEG', True, '2026-09-26 08:00', '2026-09-26 08:20'],
    [True, '', '8199', 'no name: ignored', '', '', '', ''],
], max_cols=8)
lw = {**base, 'spreadsheetId': LAY, 'tab': 'Sheet1', 'layout': {'name': 'B', 'hn': 'C', 'rounds': 'F'}}
res = gas('post', {**lw, 'action': 'wardCheck'})
check('v8 check: rounds headings found in F–H', res.get('headers', {}).get('state') == 'ours' and res['headers']['cols'] == ['F', 'G', 'H'] and res.get('patients') == 2, res)
res = gas('post', {**lw, 'action': 'wardSync', 'cols': ['A', 'B', 'C', 'D', 'E', 'F']})
y1, y2 = res['rows']
check('v8: names and numbers come from the chosen columns', [(r['name'], r['hn']) for r in res['rows']] == [('Patient Y1', '8101'), ('Patient Y2', '8102')], res['rows'])
check('v8: rounds are read from F–H', y1['rounded'] is False and y2['rounded'] is True and y2['start'] == '2026-09-26 08:00' and y2['end'] == '2026-09-26 08:20', y2)
check('v8: the name, number and rounds columns are never cells; A can be', y1['cells'] == {'A': 'TRUE', 'D': 'Na 130', 'E': 'P1 recheck Na'}, y1['cells'])
res = gas('post', {**lw, 'action': 'wardSync', 'cols': ['D', 'E'], 'writes': [
    {'id': 'y1', 'hn': '8101', 'expect': {'E': False, 'F': '', 'G': ''}, 'set': {'E': True, 'F': '2026-09-27 08:00', 'G': '2026-09-27 08:15'}},
    {'id': 'y2', 'hn': '8102', 'text': True, 'expect': {'E': 'for EEG'}, 'set': {'E': 'for EEG tomorrow'}},
    {'id': 'y3', 'hn': '8101', 'text': True, 'expect': {}, 'set': {'C': 'x'}},
    {'id': 'y4', 'hn': '8101', 'text': True, 'expect': {}, 'set': {'F': 'x'}},
    {'id': 'y5', 'hn': '8102', 'expect': {'D': ''}, 'set': {'D': 'K 3.1'}},
]})
st = {k: v['status'] for k, v in res['results'].items()}
lr = log_rows(LAY)
check('v8: a tick goes to F–H, never A', st['y1'] == 'ok' and lr[1][5] is True and lr[1][6] == '2026-09-27 08:00' and lr[1][7] == '2026-09-27 08:15' and lr[1][0] is True, (st, lr[1]))
check('v8: E is a text column here (recommendations)', st['y2'] == 'ok' and lr[2][4] == 'for EEG tomorrow', st)
check('v8: the number and rounds columns are never written as text', st['y3'] == st['y4'] == 'invalid' and lr[1][2] == '8101', st)
check('v8: an older-style edit of D still works', st['y5'] == 'ok' and lr[2][3] == 'K 3.1', st)
res = gas('post', {**lw, 'action': 'wardSync', 'resetBefore': '2026-09-28'})
lr = log_rows(LAY)
check('v8: the midnight reset unticks F, keeps the times and A', lr[1][5] is False and lr[2][5] is False and lr[1][7] == '2026-09-27 08:15' and lr[1][0] is True and {r['hn'] for r in res['reset']} == {'8101', '8102'}, (lr[1], res['reset']))
moved = gas('post', {**lw, 'action': 'wardSync', 'move': {'expect': [{'row': 2, 'name': 'Patient Y1', 'hn': '8101'}, {'row': 3, 'name': 'Patient Y2', 'hn': '8102'}], 'order': [3, 2]}})
lr = log_rows(LAY)
check('v8: rows move by the chosen name and number columns', moved['moved'] == {'status': 'ok'} and lr[1][1] == 'Patient Y2' and lr[1][0] is False and lr[2][0] is True, (moved.get('moved'), lr[1:3]))
res = gas('post', {**lw, 'action': 'wardSync', 'addColumn': {'heading': 'Location'}})
check('v8: a new column goes after the rounds columns', res['added'] == {'status': 'ok', 'column': 'I'}, res.get('added'))
EMPTY = '1' + 'Q' * 43
add_logsheet(EMPTY, [['Run', 'Name', 'HRN', 'Labs', 'Notes'], [True, 'Patient Q1', '8201', '', '']], max_cols=5)
qw = {**base, 'spreadsheetId': EMPTY, 'tab': 'Sheet1', 'layout': {'name': 'B', 'hn': 'C', 'rounds': 'F'}}
res = gas('post', {**qw, 'action': 'wardSync', 'claim': True})
check('v8: rounds headings are added in F–H (sheet widened)', res['claimed'] and log_rows(EMPTY)[0][5:8] == ['Rounded', 'Rounds Start', 'Rounds End'] and log_rows(EMPTY)[0][4] == 'Notes', log_rows(EMPTY)[0])
bad = [{'name': 'B', 'hn': 'B'}, {'name': 'B', 'hn': 'C', 'rounds': 'C'}, {'name': 'F', 'hn': 'C', 'rounds': 'E'}, {'name': 'B', 'hn': 'C', 'rounds': 'AY'}]
check('v8: a layout that doesn\'t make sense is refused', all(gas('post', {**lw, 'layout': b, 'action': 'wardSync'}).get('error') == 'ward-bad-layout' for b in bad))
res = gas('post', {**ward, 'action': 'wardSync'})
check('v8: without a layout, A and B are the name and number as before', ('Patient A', '1001') in [(r['name'], r['hn']) for r in res['rows']], res['rows'])
res = gas('post', {**lw, 'action': 'wardSync', 'cols': ['D', 'E'], 'writes': [
    {'id': 'y6', 'hn': '8101', 'text': True, 'expect': {}, 'set': {'B': 'Patient Y1 renamed'}},
]})
lr = log_rows(LAY)
check('v22 + v8: the name is written to the chosen name column, A untouched', res['results']['y6']['status'] == 'ok' and lr[2][1] == 'Patient Y1 renamed' and lr[2][2] == '8101' and lr[2][0] is True, (res['results'], lr[2]))

res = gas('post', {**base, 'action': 'push', 'deviceId': 'Mac-aaaa', 'sinceSeq': 0, 'records': [
    {'store': 'referrals', 'record': rec('r1', '2026-10-05T09:00:00.000Z', name='Referral Z', hn='9901', location='ER', next='2026-10-06', notes='Seen for stroke',
     status='active', waiting=[{'id': 'w1', 'text': 'MRI', 'done': False}, {'id': 'w2', 'text': 'Na', 'done': True}])}]})
ref = rows_of(gas('dump'), 'Referrals')
check('referrals sync in their own tab, with readable columns', res['results'] == {'referrals:r1': 'applied'} and ref[0][0] == 'r1' and 'Referral Z' in ref[0] and 'MRI' in ref[0] and 'Na' not in ref[0], ref)

# Version 9: a referral census — no rounds columns, days in K and L
CEN = '1' + 'C' * 43
add_logsheet(CEN, [
    ['#', 'Status', 'Service', 'Ward', 'Location', 'F', 'G', 'H', 'Name', 'HRN', 'Last rounds', 'Next rounds', 'Diagnosis'],
    [1, 'Active', 'IM', '3B', 'Ward 3B – Bed 2', '', '', '', 'Census Patient 1', 'CEN-001', {'__date': '2026-10-04T16:00:00.000Z'}, {'__date': '2026-10-06T16:00:00.000Z'}, 'Seizure'],
    [2, 'Inactive', 'Surg', 'ICU', 'ICU – Bed 1', '', '', '', 'Census Patient 2', 'CEN-002', '', 'next week?', 'Stroke'],
], max_cols=13)
cw = {**base, 'spreadsheetId': CEN, 'tab': 'Sheet1', 'layout': {'name': 'I', 'hn': 'J', 'rounds': ''}, 'dates': ['K', 'L']}
res = gas('post', {**cw, 'action': 'wardCheck'})
check('v9 census check: no rounds columns', res.get('headers', {}).get('state') == 'none' and res.get('patients') == 2, res)
res = gas('post', {**cw, 'action': 'wardSync', 'claim': True, 'cols': ['B', 'E', 'K', 'L', 'M', 'F', 'G']})
c1, c2 = res['rows']
check('v9: dates are read as days, other text as shown', c1['cells']['K'] == '2026-10-05' and c1['cells']['L'] == '2026-10-07' and c2['cells']['L'] == 'next week?' and c1['cells']['B'] == 'Active', c1['cells'])
check('v9: F–H are ordinary columns when there are no rounds columns', 'F' in c1['cells'] and not res.get('claimed') and 'rounded' not in c1 and log_rows(CEN)[0][5] == 'F', (res.get('claimed'), c1))
res = gas('post', {**cw, 'action': 'wardSync', 'cols': ['B', 'L'], 'writes': [
    {'id': 'n1', 'hn': 'CEN-001', 'text': True, 'expect': {'L': '2026-10-07'}, 'set': {'L': '2026-10-09'}},
    {'id': 'n2', 'hn': 'CEN-002', 'text': True, 'expect': {'B': 'Inactive'}, 'set': {'B': 'For rounds'}},
    {'id': 'n3', 'hn': 'CEN-002', 'text': True, 'expect': {'L': 'next week?'}, 'set': {'L': '2026-10-12'}},
    {'id': 'n4', 'hn': 'CEN-001', 'expect': {'E': False, 'F': '', 'G': ''}, 'set': {'E': True, 'F': '', 'G': ''}},
    {'id': 'n5', 'hn': 'CEN-001', 'text': True, 'expect': {'K': '2026-10-01'}, 'set': {'K': '2026-10-06'}},
]})
st = {k: v['status'] for k, v in res['results'].items()}
lr = log_rows(CEN)
check('v9: a new day is saved as a date', st['n1'] == 'ok' and isinstance(lr[1][11], dict) and lr[1][11].get('__date', '').startswith('2026-10-08T16'), (st, lr[1][11]))
check('v9: a status is saved as text, and a text day becomes a date', st['n2'] == st['n3'] == 'ok' and lr[2][1] == 'For rounds' and isinstance(lr[2][11], dict), (st, lr[2]))
check('v9: rounds writes are refused without rounds columns', st['n4'] == 'invalid' and lr[1][4] == 'Ward 3B – Bed 2', st)
check('v9: a day changed by someone else is a conflict', st['n5'] == 'conflict' and res['results']['n5']['current'] == {'K': '2026-10-05'} and res['rows'][0]['cells']['L'] == '2026-10-09', res['results']['n5'])
res = gas('post', {**cw, 'action': 'wardSync', 'cols': ['M'], 'writes': [{'id': 'n6', 'hn': 'CEN-001', 'text': True, 'expect': {}, 'set': {'M': 'App wins'}}]})
check('v9: a referral change with nothing expected replaces the cell', res['results']['n6']['status'] == 'ok' and log_rows(CEN)[1][12] == 'App wins', res['results'])
check('v9: names and numbers come from I and J', [(r['name'], r['hn']) for r in res['rows']] == [('Census Patient 1', 'CEN-001'), ('Census Patient 2', 'CEN-002')])

# Version 10: dropdown columns (data validation), like the census's Status column
DD = '1' + 'D' * 43
STATUSES = ['NEW', 'ACTIVE', 'INACTIVE', 'SIGNED OUT', 'FOR ROUNDS']
add_logsheet(DD, [
    ['#', 'Status', 'C', 'D', 'Location', 'F', 'G', 'H', 'Name', 'HRN', 'Last', 'Next', 'Dx'],
    [1, 'ACTIVE', '', '', 'ER', '', '', '', 'Dropdown Patient 1', 'DD-001', '', '', 'Seizure'],
    [2, 'NEW', '', '', 'ICU', '', '', '', 'Dropdown Patient 2', 'DD-002', '', '', 'Stroke'],
], max_cols=13, validation={'2': STATUSES})
dw = {**base, 'spreadsheetId': DD, 'tab': 'Sheet1', 'layout': {'name': 'I', 'hn': 'J', 'rounds': ''}, 'dates': ['K', 'L']}
res = gas('post', {**dw, 'action': 'wardSync', 'cols': ['B', 'E', 'M']})
check('v10: dropdown values come back for the app to offer', res.get('choices') == {'B': STATUSES}, res.get('choices'))
res = gas('post', {**dw, 'action': 'wardSync', 'cols': ['B', 'M'], 'writes': [
    {'id': 'd1', 'hn': 'DD-001', 'text': True, 'expect': {}, 'set': {'B': 'Inactive'}},
    {'id': 'd2', 'hn': 'DD-002', 'text': True, 'expect': {}, 'set': {'B': 'Maybe later'}},
    {'id': 'd3', 'hn': 'DD-002', 'text': True, 'expect': {}, 'set': {'M': 'Stroke, left MCA'}},
    {'id': 'd4', 'hn': 'DD-002', 'text': True, 'expect': {}, 'set': {'B': 'for rounds'}},
]})
st = {k: v['status'] for k, v in res['results'].items()}
lr = log_rows(DD)
check('v10: a status is written in the dropdown\'s own spelling', st['d1'] == 'ok' and lr[1][1] == 'INACTIVE', (st, lr[1][1]))
check('v10: a value the dropdown doesn\'t have fails only that change', st['d2'] == 'not-a-choice' and res['results']['d2'].get('choices') == STATUSES and st['d3'] == 'ok' and lr[2][12] == 'Stroke, left MCA', st)
check('v10: and the rest of the request still answers', res.get('ok') and len(res['rows']) == 2 and st['d4'] == 'ok' and lr[2][1] == 'FOR ROUNDS', (res.get('ok'), st))

# Version 11: a tick-box column (column A, for another script that checks the labs of ticked patients)
TB = '1' + 'T' * 43
add_logsheet(TB, [
    ['Run', 'Name', 'HRN', 'Labs', 'Notes', 'Rounded', 'Rounds Start', 'Rounds End'],
    [True, 'Tick Patient 1', 'TB-001', 'Na 130', 'P1', False, '', ''],
    [False, 'Tick Patient 2', 'TB-002', '', 'P3', False, '', ''],
], max_cols=8)
tw = {**base, 'spreadsheetId': TB, 'tab': 'Sheet1', 'layout': {'name': 'B', 'hn': 'C', 'rounds': 'F'}, 'checks': ['A']}
res = gas('post', {**tw, 'action': 'wardSync', 'cols': ['A', 'D', 'E']})
check('v11: a tick-box column is read as TRUE / FALSE', [r['cells']['A'] for r in res['rows']] == ['TRUE', 'FALSE'], [r['cells'] for r in res['rows']])
res = gas('post', {**tw, 'action': 'wardSync', 'cols': ['A', 'D'], 'writes': [
    {'id': 't1', 'hn': 'TB-001', 'text': True, 'expect': {}, 'set': {'A': 'FALSE'}},
    {'id': 't2', 'hn': 'TB-002', 'text': True, 'expect': {}, 'set': {'A': 'TRUE'}},
    {'id': 't3', 'hn': 'TB-002', 'text': True, 'expect': {}, 'set': {'A': 'yes please'}},
]})
st = {k: v['status'] for k, v in res['results'].items()}
lr = log_rows(TB)
check('v11: ticking and unticking write real checkbox values (not text)', st['t1'] == st['t2'] == 'ok' and lr[1][0] is False and lr[2][0] is True, (st, lr[1][0], lr[2][0]))
check('v11: only TRUE or FALSE can go in a tick-box column', st['t3'] == 'invalid', st)
check('v11: the answer shows the new ticks', [r['cells']['A'] for r in res['rows']] == ['FALSE', 'TRUE'], [r['cells'] for r in res['rows']])

# Version 12: many changes at once are written together, and Sheets recalculates once (not once per change)
BIG = '1' + 'B' * 43
add_logsheet(BIG, [['#', 'Status', 'C', 'D', 'Location', 'F', 'G', 'H', 'Name', 'HRN', 'Last', 'Next', 'Dx']]
             + [[i, 'ACTIVE', '', '', 'Ward', '', '', '', f'Batch Patient {i}', f'BB-{i:03}', '', '', ''] for i in range(1, 11)],
             max_cols=13, validation={'2': STATUSES})
bw = {**base, 'spreadsheetId': BIG, 'tab': 'Sheet1', 'layout': {'name': 'I', 'hn': 'J', 'rounds': ''}, 'dates': ['K', 'L']}
before = gas('dump').get('flushes', 0)
res = gas('post', {**bw, 'action': 'wardSync', 'cols': ['B', 'L'], 'writes': [
    {'id': f'b{i}', 'hn': f'BB-{i:03}', 'text': True, 'expect': {}, 'set': {'L': f'2026-10-{10 + i}'}} for i in range(1, 9)
] + [{'id': 'b9', 'hn': 'BB-009', 'text': True, 'expect': {}, 'set': {'B': 'for rounds'}},
     {'id': 'b10', 'hn': 'BB-010', 'text': True, 'expect': {}, 'set': {'B': 'nonsense'}}]})
st = {k: v['status'] for k, v in res['results'].items()}
lr = log_rows(BIG)
flushes = gas('dump').get('flushes', 0) - before
check('v12: eight Next rounds days are all saved, as dates', all(st[f'b{i}'] == 'ok' for i in range(1, 9))
      and all(isinstance(lr[i][11], dict) for i in range(1, 9)), (st, [lr[i][11] for i in range(1, 9)]))
check('v12: a dropdown change still works, and a refused one fails alone', st['b9'] == 'ok' and lr[9][1] == 'FOR ROUNDS' and st['b10'] == 'not-a-choice' and lr[10][1] == 'ACTIVE', st)
check('v12: Sheets recalculates once for all the days (plus once per dropdown change), not once per change', flushes <= 4, flushes)
check('v12: the answer shows the new days', [r['cells']['L'] for r in res['rows']][:3] == ['2026-10-11', '2026-10-12', '2026-10-13'], [r['cells']['L'] for r in res['rows']][:3])

# ---------------------------------------------------------------------------
print('\nTo-do tabs (version 5)')
open(STATE, 'w').close()
token = gas('setup')['token']
base = {'protocol': 1, 'token': token}
state = gas('dump')
names = [s['name'] for s in state['sheets']]
check('setup adds the to-do tabs', {'Subtasks', 'Habits', 'Habit log', 'Focus sessions', 'Calendar links'} <= set(names), names)
check('setup starts the 30-minute calendar check', state['triggers'] == [{'fn': 'calendarTick', 'everyMinutes': 30}], state['triggers'])

# A Tasks tab written by an older version (its own readable columns, wider than the new layout)
old_task = rec('old-1', '2026-09-20T02:00:00.000Z', title='Old style task', priority='low', status='open')
tasks_tab = sheet(state, 'Tasks')
tasks_tab['maxCols'] = 40
tasks_tab['rows'] = [['id', 'updatedAt', 'deletedAt', 'seq', 'device', 'json'] + [f'old{i}' for i in range(30)],
                     ['old-1', old_task['updatedAt'], '', '1', 'Mac-aaaa', json.dumps(old_task)] + ['stale'] * 30]
save_state(state)
gas('setup')
state = gas('dump')
check('running setup again doesn\'t add a second timer', len(state['triggers']) == 1)
tasks_tab = sheet(state, 'Tasks')
check('setup gives an older Tasks tab the new readable columns', tasks_tab['rows'][0][6:8] == ['Title', 'Status'] and len([h for h in tasks_tab['rows'][0] if h]) == 24, tasks_tab['rows'][0])
check('…recalculated from each task, with old columns cleared', tasks_tab['rows'][1][6] == 'Old style task' and 'stale' not in tasks_tab['rows'][1] and tasks_tab['rows'][1][5] == json.dumps(old_task), tasks_tab['rows'][1])


def push(records, device='iPhone-bbbb'):
    return gas('post', {**base, 'action': 'push', 'deviceId': device, 'sinceSeq': 999,
                        'records': [{'store': s, 'record': r} for s, r in records]})


def readable(state, tab, id_):
    s = sheet(state, tab)
    header = s['rows'][0]
    row = next(r for r in s['rows'][1:] if r and r[0] == id_)
    return dict(zip(header, list(row) + [''] * (len(header) - len(row))))


T = '2026-09-27T00:15:00.000Z'  # 08:15 in Manila
cat = rec('cat-mba', T, name='MBA', order=2, color='#2fc4ff', icon='briefcase')
task = rec('task-1', T, title='Finish STRAMA paper', status='open', priority='high', categoryId='cat-mba', tags=['school', 'paper'],
           date='2026-09-28', startTime='20:00', endTime='21:00', pinned=True, notes='Chapter 3', addToCalendar=False,
           reminders=[{'id': 'r1', 'kind': 'before', 'minutes': 30}, {'id': 'r2', 'kind': 'at', 'at': '2026-09-28T04:00:00.000Z'}],
           recurrence={'kind': 'monthly', 'interval': 1, 'week': 2, 'weekday': 2}, links=[{'id': 'l1', 'title': 'Brief', 'url': 'https://example.com'}])
res = push([('tasks', task), ('taskCategories', cat)])  # the category is listed after the task: still named
check('tasks and categories are accepted', set(res['results'].values()) == {'applied'}, res)
r = readable(gas('dump'), 'Tasks', 'task-1')
check('tasks have readable columns', r['Title'] == 'Finish STRAMA paper' and r['Priority'] == 'High' and r['Status'] == 'Open'
      and r['Date'] == '2026-09-28' and r['Time'] == '20:00–21:00', r)
check('the category is shown by name as well as id', r['Category'] == 'MBA' and r['Category id'] == 'cat-mba', r)
check('times are shown in Manila time', r['Created'] == '2026-09-01 08:00' and r['Updated'] == '2026-09-27 08:15', r)
check('reminders, repeats, links and pins are readable', r['Reminders'] == '30 min before, At 2026-09-28 12:00'
      and r['Repeats'] == 'Every month on the second Tuesday' and r['Links'] == 'Brief' and r['Pinned'] == 'Yes', r)
check('the full task is kept exactly', json.loads(r['json']) == task)

push([('taskCategories', {**cat, 'name': 'MBA school', 'updatedAt': '2026-09-27T01:00:00.000Z'})])
check('renaming a category updates the Tasks tab', readable(gas('dump'), 'Tasks', 'task-1')['Category'] == 'MBA school')

push([('subtasks', rec('sub-1', T, taskId='task-1', title='Outline', done=True, order=0))])
r = readable(gas('dump'), 'Subtasks', 'sub-1')
check('subtasks show their task\'s title', r['Task'] == 'Finish STRAMA paper' and r['Subtask'] == 'Outline' and r['Done'] == 'Yes', r)
push([('subtasks', rec('sub-2', T, taskId='task-1', title='Call Dr Reyes', done=False, order=1, date='2026-09-28', startTime='14:00', endTime='14:30',
                       reminders=[{'id': 's', 'kind': 'before', 'minutes': 15}, {'id': 't', 'kind': 'before', 'minutes': 0}]))])
r = readable(gas('dump'), 'Subtasks', 'sub-2')
check('subtasks show their own date, time and reminders (version 6)', r['Date'] == '2026-09-28' and r['Time'] == '14:00–14:30' and r['Reminders'] == '15 min before, At the time' and r['Google Calendar'] == '', r)
done_task = {**task, 'title': 'Finish STRAMA paper (final)', 'status': 'done', 'completedAt': '2026-09-28T13:05:00.000Z', 'updatedAt': '2026-09-28T13:05:00.000Z'}
push([('tasks', done_task)])
state = gas('dump')
check('renaming a task updates its subtasks', readable(state, 'Subtasks', 'sub-1')['Task'] == 'Finish STRAMA paper (final)')
check('a done task shows when it was done', readable(state, 'Tasks', 'task-1')['Status'] == 'Done' and readable(state, 'Tasks', 'task-1')['Completed'] == '2026-09-28 21:05')

push([('habitLogs', rec('hl1', T, habitId='h1', date='2026-09-27', done=True)),
      ('focusSessions', rec('f1', T, taskId='task-1', type='focus', start='2026-09-27T01:00:00.000Z', end='2026-09-27T01:25:00.000Z', plannedMinutes=25, completed=True)),
      ('habits', rec('h1', T, name='Read 20 pages', group='Evening', schedule={'kind': 'days', 'days': [1, 3, 5]}, active=True, order=0))])
state = gas('dump')
check('habits, the habit log and focus sessions are readable', readable(state, 'Habits', 'h1')['Schedule'] == 'Mon, Wed, Fri'
      and readable(state, 'Habit log', 'hl1')['Habit'] == 'Read 20 pages' and readable(state, 'Focus sessions', 'f1')['Minutes'] == '25'
      and readable(state, 'Focus sessions', 'f1')['Task'] == 'Finish STRAMA paper (final)', [readable(state, t, i) for t, i in (('Habits', 'h1'), ('Habit log', 'hl1'), ('Focus sessions', 'f1'))])
check('devices can\'t write the Calendar links tab', push([('calendarLinks', rec('task-1', T, status='linked'))])['results'] == {})
res = gas('post', {**base, 'action': 'pull', 'sinceSeq': 0})
check('pull returns the new kinds of data', {'subtasks', 'habits', 'habitLogs', 'focusSessions', 'taskCategories', 'tasks'} <= {c['store'] for c in res['changes']}, {c['store'] for c in res['changes']})

# ---------------------------------------------------------------------------
print('\nGoogle Calendar link (pretend calendar)')


def set_now(iso):
    st = gas('dump')
    st['now'] = iso
    save_state(st)


def live_events(st=None):
    st = st or gas('dump')
    return {e['id']: e for c in st['calendars'].values() if not c['deleted'] for e in c['events'].values() if not e['deleted']}


def link(id_):
    s = sheet(gas('dump'), 'Calendar links')
    row = next((r for r in s['rows'][1:] if r and r[0] == id_), None)
    return json.loads(row[5]) if row else None


def cal_sync(**extra):
    return gas('post', {**base, 'action': 'calendarSync', **extra})


def ctask(id_, **fields):
    fields.setdefault('status', 'open')
    fields.setdefault('priority', 'medium')
    fields.setdefault('reminders', [])
    fields.setdefault('addToCalendar', True)
    return rec(id_, fields.pop('updated', '2026-09-28T01:00:00.000Z'), **fields)


set_now('2026-09-28T01:00:00.000Z')  # Monday 28 September, 09:00 in Manila
res = gas('post', {**base, 'action': 'calendarStatus'})
check('status: no calendar yet, timer running', res.get('ok') and res['calendar']['state'] == 'not-created' and res['timer'] is True, res)

c1 = ctask('cal-1', title='Grand rounds prep', date='2026-09-28', startTime='14:00',
           reminders=[{'id': 'a', 'kind': 'before', 'minutes': 30}, {'id': 'b', 'kind': 'before', 'minutes': 10}])
push([('tasks', c1)])
res = cal_sync(ids=['cal-1'], appUrl='https://joeybacus.github.io/life-dashboard/')
st = gas('dump')
check('the first linked task makes the "Life Dashboard Tasks" calendar', [c['name'] for c in st['calendars'].values()] == ['Life Dashboard Tasks'], st['calendars'])
l1 = link('cal-1')
ev = live_events(st).get(l1['eventId'] if l1 else '')
check('a timed task becomes an event at its time (30 minutes long)', ev and ev['start'] == '2026-09-28T06:00:00.000Z' and ev['end'] == '2026-09-28T06:30:00.000Z' and ev['title'] == 'Grand rounds prep', ev)
check('its reminders become the alerts (the calendar\'s default is removed)', ev and sorted(ev['popups']) == [10, 30], ev and ev['popups'])
check('the link is saved for the app, with the next alert', l1['status'] == 'linked' and l1['nextAlertAt'] == '2026-09-28T05:30:00.000Z' and res['links'][0]['id'] == 'cal-1', l1)
check('the event says where it came from', 'https://joeybacus.github.io/life-dashboard/#/todo' in ev['description'] and ev['tags'].get('lifeDashboardTaskId') == 'cal-1')
res = gas('post', {**base, 'action': 'pull', 'sinceSeq': 0})
check('devices receive the link', any(c['store'] == 'calendarLinks' and c['record']['id'] == 'cal-1' for c in res['changes']))
res = cal_sync(ids=['cal-1'])
check('nothing changes when nothing changed', res['links'] == [] and len(live_events()) == 1, res)

c1b = {**c1, 'title': 'Grand rounds prep (moved)', 'startTime': '15:30', 'endTime': '16:15', 'updatedAt': '2026-09-28T01:05:00.000Z'}
push([('tasks', c1b)])
cal_sync()  # no ids: tasks changed since the last check
evs = live_events()
check('editing the task updates the same event', list(evs) == [l1['eventId']] and evs[l1['eventId']]['start'] == '2026-09-28T07:30:00.000Z'
      and evs[l1['eventId']]['end'] == '2026-09-28T08:15:00.000Z' and evs[l1['eventId']]['title'] == 'Grand rounds prep (moved)', evs)

push([('tasks', ctask('cal-2', title='Submit IRB form', date='2026-09-30', reminders=[{'id': 'c', 'kind': 'before', 'minutes': 60}])),
      ('tasks', ctask('cal-3', title='Pay rent', date='2026-10-01')),
      ('tasks', ctask('cal-4', title='Someday', date=None))])
cal_sync()
evs = live_events()
e2 = evs.get(link('cal-2')['eventId'])
e3 = evs.get(link('cal-3')['eventId'])
check('a date with reminders but no time: a 15-minute entry at 8:00 AM', e2 and e2['start'] == '2026-09-30T00:00:00.000Z' and e2['end'] == '2026-09-30T00:15:00.000Z' and e2['popups'] == [60], e2)
check('a date only: an all-day event without alerts', e3 and e3['allDay'] and e3['date'] == '2026-10-01' and e3['popups'] == [], e3)
check('no date: not in Calendar, and the app is told why', link('cal-4')['status'] == 'unlinked' and link('cal-4')['reason'] == 'no-date' and len(evs) == 3, link('cal-4'))

push([('tasks', {**c1b, 'status': 'done', 'completedAt': '2026-09-28T02:00:00.000Z', 'updatedAt': '2026-09-28T02:00:00.000Z'})])
cal_sync()
e1 = live_events().get(l1['eventId'])
check('a done task\'s event is renamed "✓ …" with no alerts', e1 and e1['title'] == '✓ Grand rounds prep (moved)' and e1['popups'] == [] and link('cal-1')['reason'] == 'done', e1)
push([('tasks', {**c1b, 'updatedAt': '2026-09-28T02:05:00.000Z'})])
cal_sync()
e1 = live_events().get(l1['eventId'])
check('reopening it brings the title and alerts back', e1 and e1['title'] == 'Grand rounds prep (moved)' and sorted(e1['popups']) == [10, 30], e1)

push([('tasks', {**c1b, 'deletedAt': '2026-09-28T02:10:00.000Z', 'updatedAt': '2026-09-28T02:10:00.000Z'})])
cal_sync()
check('deleting the task deletes its event', l1['eventId'] not in live_events() and link('cal-1')['status'] == 'unlinked')
push([('tasks', {**c1b, 'deletedAt': None, 'updatedAt': '2026-09-28T02:11:00.000Z'})])
cal_sync()
l1 = link('cal-1')
check('undo brings a new event back', l1['status'] == 'linked' and l1['eventId'] in live_events(), l1)

# The event for cal-3 is deleted in Google Calendar
st = gas('dump')
for c in st['calendars'].values():
    if link('cal-3')['eventId'] in c['events']:
        c['events'][link('cal-3')['eventId']]['deleted'] = True
save_state(st)
gas('tick')
check('an event deleted in Calendar is noticed by the 30-minute check', link('cal-3')['status'] == 'deleted' and link('cal-3')['reason'] == 'removed-in-calendar', link('cal-3'))
push([('tasks', ctask('cal-3', title='Pay rent (edited)', date='2026-10-01', updated='2026-09-28T01:30:00.000Z'))])
gas('tick')
check('…and never made again, even after an edit', link('cal-3')['status'] == 'deleted' and not any(e['tags'].get('lifeDashboardTaskId') == 'cal-3' for e in live_events().values()))
push([('tasks', ctask('cal-3', title='Pay rent (edited)', date='2026-10-01', addToCalendar=False, updated='2026-09-28T01:31:00.000Z'))])
gas('tick')
check('when the app unlinks it, it shows as not linked', link('cal-3')['status'] == 'unlinked')
push([('tasks', ctask('cal-3', title='Pay rent (edited)', date='2026-10-01', updated='2026-09-28T01:32:00.000Z'))])
gas('tick')
check('linking it again makes a new event', link('cal-3')['status'] == 'linked' and link('cal-3')['eventId'] in live_events())

# Follow-ups: a task at 10:00 with a reminder 30 minutes before (09:30), still open afterwards
set_now('2026-09-29T01:00:00.000Z')  # 09:00
push([('tasks', ctask('cal-5', title='Call the lab', date='2026-09-29', startTime='10:00', reminders=[{'id': 'x', 'kind': 'before', 'minutes': 30}]))])
gas('tick')
follow = lambda: sorted((e for e in live_events().values() if e['title'].startswith('Still not done')), key=lambda e: e['start'])
check('no follow-up before the reminder is due', follow() == [] and link('cal-5')['status'] == 'linked')
set_now('2026-09-29T03:00:00.000Z')  # 11:00 — the first follow-up (11:30) is coming up
gas('tick')
f = follow()
check('a follow-up is added 2 hours after the reminder', len(f) == 1 and f[0]['title'] == 'Still not done: Call the lab'
      and f[0]['start'] == '2026-09-29T03:35:00.000Z' and f[0]['popups'] == [5], f)
set_now('2026-09-29T05:00:00.000Z')  # 13:00 — the second (13:30)
gas('tick')
set_now('2026-09-29T07:10:00.000Z')  # 15:10 — the limit (2) is reached
gas('tick')
check('follow-ups stop at the limit (2)', len(follow()) == 2 and link('cal-5')['followUps'][1]['at'] == '2026-09-29T05:30:00.000Z', follow())
push([('tasks', ctask('cal-5', title='Call the lab', date='2026-09-29', startTime='10:00', reminders=[{'id': 'x', 'kind': 'before', 'minutes': 30}],
                      status='done', completedAt='2026-09-29T07:12:00.000Z', updated='2026-09-29T07:12:00.000Z'))])
cal_sync()
check('ticking the task removes its follow-ups', follow() == [] and link('cal-5')['followUps'] == [], follow())

# Quiet hours: a follow-up that would land at 23:00 moves to 08:00 the next morning
push([('tasks', ctask('cal-6', title='Evening meds review', date='2026-09-29', startTime='21:30', reminders=[{'id': 'q', 'kind': 'before', 'minutes': 30}]))])
set_now('2026-09-29T14:00:00.000Z')  # 22:00
gas('tick')
check('no follow-up during quiet hours', follow() == [], follow())
set_now('2026-09-29T23:30:00.000Z')  # 07:30 the next morning
gas('tick')
f = follow()
check('it rings at 8:00 AM instead', len(f) == 1 and f[0]['start'] == '2026-09-30T00:05:00.000Z', f)


# Setting: remove the event when a task is done
push([('settings', rec('app', '2026-09-29T23:40:00.000Z', tasks={'calendar': {'completed': 'remove'}}))])
push([('tasks', ctask('cal-6', title='Evening meds review', date='2026-09-29', startTime='21:30', status='done', updated='2026-09-29T23:41:00.000Z',
                      reminders=[{'id': 'q', 'kind': 'before', 'minutes': 30}]))])
cal_sync()
check('with "remove", a done task\'s event and follow-ups are deleted', link('cal-6')['eventId'] == '' and link('cal-6')['reason'] == 'done-removed' and follow() == [], link('cal-6'))

# The calendar is deleted: links pause; "Try again" makes a new one
st = gas('dump')
for c in st['calendars'].values():
    c['deleted'] = True
save_state(st)
push([('tasks', ctask('cal-2', title='Submit IRB form (v2)', date='2026-09-30', reminders=[{'id': 'c', 'kind': 'before', 'minutes': 60}], updated='2026-09-29T23:50:00.000Z'))])
cal_sync()
check('a deleted calendar pauses the link', link('cal-2')['status'] == 'paused' and link('cal-2')['reason'] == 'calendar-missing', link('cal-2'))
check('status reports the calendar missing', gas('post', {**base, 'action': 'calendarStatus'})['calendar']['state'] == 'missing')
res = gas('post', {**base, 'action': 'calendarSetup', 'create': True})
st = gas('dump')
active = [c for c in st['calendars'].values() if not c['deleted']]
check('"Try again" makes a new calendar and relinks the tasks', res.get('ok') and len(active) == 1 and res['calendar']['state'] == 'ok'
      and link('cal-2')['status'] == 'linked' and link('cal-2')['calendarId'] == active[0]['id'] and link('cal-2')['eventId'] in active[0]['events'], res)

# Choosing another calendar in the app moves the events there
st = gas('dump')
st['calendars']['practice@group.calendar.google.com'] = {'id': 'practice@group.calendar.google.com', 'name': 'Practice tasks', 'tz': 'Asia/Manila', 'deleted': False, 'events': {}}
save_state(st)
push([('settings', rec('app', '2026-09-29T23:55:00.000Z', tasks={'calendar': {'calendarId': 'practice@group.calendar.google.com'}}))])
gas('post', {**base, 'action': 'calendarSetup'})
st = gas('dump')
check('choosing another calendar moves the events', link('cal-2')['calendarId'] == 'practice@group.calendar.google.com'
      and link('cal-2')['eventId'] in st['calendars']['practice@group.calendar.google.com']['events']
      and not any(not e['deleted'] for c in st['calendars'].values() if c['id'] != 'practice@group.calendar.google.com' and not c['deleted'] for e in c['events'].values()),
      [(c['name'], e['title']) for c in st['calendars'].values() if c['id'] != 'practice@group.calendar.google.com' and not c['deleted'] for e in c['events'].values() if not e['deleted']])

# No Calendar permission: calendar links pause, but syncing still works
st = gas('dump')
st['calNoAuth'] = True
save_state(st)
check('status reports the missing permission', gas('post', {**base, 'action': 'calendarStatus'}).get('error') == 'calendar-needs-auth')
res = push([('tasks', ctask('cal-2', title='Submit IRB form (v3)', date='2026-09-30', reminders=[{'id': 'c', 'kind': 'before', 'minutes': 60}], updated='2026-09-30T00:00:00.000Z'))])
check('syncing still works without Calendar permission', set(res['results'].values()) == {'applied'}, res)
cal_sync()
check('the link pauses with the reason', link('cal-2')['status'] == 'paused' and link('cal-2')['reason'] == 'calendar-needs-auth', link('cal-2'))
gas('tick')
check('the 30-minute check doesn\'t crash', gas('dump')['props'].get('CAL_LAST_RUN') is not None)
st = gas('dump')
st['calNoAuth'] = False
save_state(st)
cal_sync()
check('once allowed again, the link recovers', link('cal-2')['status'] == 'linked', link('cal-2'))
st = gas('dump')
link_tab = sheet(st, 'Calendar links')
r = readable(st, 'Calendar links', 'cal-2')
check('the Calendar links tab is readable', r['Task'] == 'Submit IRB form (v3)' and r['Status'] == 'Linked' and r['Calendar'] == 'Practice tasks', r)

# Subtasks with their own time (version 6): their own events, named with their task
set_now('2026-09-30T01:00:00.000Z')  # Wednesday 09:00
push([('settings', rec('app', '2026-09-30T00:30:00.000Z', tasks={'calendar': {'calendarId': 'practice@group.calendar.google.com', 'completed': 'rename'}}))])
parent = ctask('cal-7', title='Finish STRAMA paper', date='2026-10-02', addToCalendar=False)
sub = rec('sub-7', '2026-09-30T01:00:00.000Z', taskId='cal-7', title='Draft the introduction', done=False, order=0,
          date='2026-09-30', startTime='14:00', reminders=[{'id': 's1', 'kind': 'before', 'minutes': 15}], addToCalendar=True)
push([('tasks', parent), ('subtasks', sub)])
cal_sync()
ls = link('sub-7')
es = live_events().get(ls['eventId'] if ls else '')
check('a subtask with its own time becomes its own event, named with its task', es and es['title'] == 'Draft the introduction (Finish STRAMA paper)'
      and es['start'] == '2026-09-30T06:00:00.000Z' and es['popups'] == [15] and ls['item'] == 'subtask' and ls['taskId'] == 'cal-7', (ls, es))
check('its event says it\'s a subtask', es and 'A subtask of “Finish STRAMA paper”' in es['description'], es and es['description'])
check('the Calendar links tab names the subtask and its task', readable(gas('dump'), 'Calendar links', 'sub-7')['Task'] == 'Draft the introduction (subtask of Finish STRAMA paper)',
      readable(gas('dump'), 'Calendar links', 'sub-7'))
parent2 = {**parent, 'title': 'Finish STRAMA paper (final)', 'updatedAt': '2026-09-30T01:05:00.000Z'}
push([('tasks', parent2)])
cal_sync()
check('renaming its task renames the subtask\'s event', live_events()[ls['eventId']]['title'] == 'Draft the introduction (Finish STRAMA paper (final))', live_events()[ls['eventId']]['title'])
check('…and the Calendar links tab', 'Finish STRAMA paper (final)' in readable(gas('dump'), 'Calendar links', 'sub-7')['Task'])
push([('subtasks', {**sub, 'done': True, 'completedAt': '2026-09-30T01:10:00.000Z', 'updatedAt': '2026-09-30T01:10:00.000Z'})])
cal_sync()
check('a done subtask\'s event is renamed "✓ …"', live_events()[ls['eventId']]['title'] == '✓ Draft the introduction (Finish STRAMA paper (final))')
push([('subtasks', {**sub, 'updatedAt': '2026-09-30T01:11:00.000Z'})])
cal_sync()
check('…and back when it isn\'t done', live_events()[ls['eventId']]['title'] == 'Draft the introduction (Finish STRAMA paper (final))' and live_events()[ls['eventId']]['popups'] == [15])
push([('tasks', {**parent2, 'status': 'done', 'completedAt': '2026-09-30T01:12:00.000Z', 'updatedAt': '2026-09-30T01:12:00.000Z'})])
cal_sync()
check('completing its task marks the subtask\'s event done too', live_events()[ls['eventId']]['title'].startswith('✓ '))
push([('tasks', {**parent2, 'deletedAt': '2026-09-30T01:13:00.000Z', 'updatedAt': '2026-09-30T01:13:00.000Z'})])
cal_sync()
check('deleting its task deletes the subtask\'s event', ls['eventId'] not in live_events() and link('sub-7')['status'] == 'unlinked', link('sub-7'))
set_now('2026-10-01T01:00:00.000Z')  # Thursday 09:00
push([('tasks', ctask('cal-8', title='Grand rounds', date='2026-10-01', addToCalendar=False, updated='2026-10-01T01:00:00.000Z')),
      ('subtasks', rec('sub-8', '2026-10-01T01:00:00.000Z', taskId='cal-8', title='Print the handouts', done=False, order=0, date='2026-10-01',
                       startTime='10:00', reminders=[{'id': 'p', 'kind': 'before', 'minutes': 30}], addToCalendar=True))])
gas('tick')
set_now('2026-10-01T03:00:00.000Z')  # 11:00: its reminder was at 09:30
gas('tick')
mine = lambda: [e['title'] for e in follow() if 'Print the handouts' in e['title']]
check('a subtask still open after its reminder gets a follow-up too', mine() == ['Still not done: Print the handouts (Grand rounds)'], [e['title'] for e in follow()])
push([('tasks', ctask('cal-8', title='Grand rounds', date='2026-10-01', addToCalendar=False, deletedAt='2026-10-01T03:01:00.000Z', updated='2026-10-01T03:01:00.000Z'))])
cal_sync()
check('…removed with its task', mine() == [] and link('sub-8')['status'] == 'unlinked', mine())

print('\nApple Health weight (version 12)')
set_now('2026-10-07T01:30:00.000Z')  # 09:30 in Manila
hw = lambda **f: gas('post', {**base, 'action': 'healthWeight', **f})
res = hw(value='78.4', unit='kg', date='2026-10-07T07:10:00+08:00')
check('a weight from the Shortcut is saved', res.get('ok') and res.get('added') == 1 and res.get('message') == 'Saved 78.4 kg to Life Dashboard (2026-10-07 07:10).', res)
hrow = readable(gas('dump'), 'Body measurements', 'health-weight-' + str(1791328200000))
check('…as a Body measurements row marked from Apple Health', hrow['kind'] == 'weight' and hrow['valueKg'] == '78.4' and hrow['source'] == 'health' and hrow['device'] == 'Apple Health (Shortcut)', hrow)
pulled = [c['record'] for c in gas('post', {**base, 'action': 'pull', 'sinceSeq': 0})['changes'] if c['record']['id'].startswith('health-weight-')]
check('…and devices pull it on their next sync', len(pulled) == 1 and pulled[0]['measuredAt'] == '2026-10-06T23:10:00.000Z' and pulled[0]['valueKg'] == 78.4, pulled)
res = hw(value='78.4', unit='kg', date='2026-10-07T07:10:00+08:00')
check('sending the same weigh-in again adds nothing', res.get('ok') and res.get('added') == 0 and res.get('skipped') == 1 and res['message'].startswith('Already saved'), res)
edited = {**pulled[0], 'valueKg': 78.0, 'note': 'fixed', 'updatedAt': '2026-10-07T02:00:00.000Z'}
push([('bodyMeasurements', edited)])
hw(value='78.4', unit='kg', date='2026-10-07T07:10:00+08:00')
after = json.loads(readable(gas('dump'), 'Body measurements', edited['id'])['json'])
check('a weigh-in you edited in the app is never changed back', after['valueKg'] == 78.0 and after['note'] == 'fixed', after)
check('pounds are converted to kg', hw(value='172.9', unit='lb', date='2026-10-06T07:00:00+08:00').get('message', '').startswith('Saved 78.4 kg'))
check('a comma decimal works', hw(value='78,6', unit='kg', date='2026-10-05T07:00:00+08:00').get('added') == 1)
res = hw(value='abc', unit='kg')
check('something that isn\'t a weight is refused', res.get('ok') is False and res.get('error') == 'bad-weight' and 'Nothing saved' in res.get('message', ''), res)
check('an impossible weight is refused', hw(value='780', unit='kg').get('ok') is False)
res = hw(value='77.9', unit='kg', date='not a date')
check('an unreadable date means now', res.get('added') == 1 and '2026-10-07 09:30' in res['message'], res)
res = hw(value='77.9', unit='kg', date='2030-01-01T00:00:00Z')
check('a date in the future becomes now (and matches the one just sent)', res.get('added') == 0, res)
res = gas('post', {**base, 'action': 'healthWeight', 'weights': [{'value': '79.1', 'date': '2026-10-01T07:00:00+08:00'}, {'value': '79.0', 'date': '2026-10-02T07:00:00+08:00'}, {'value': 'x'}]})
check('several weigh-ins at once (bad ones listed)', res.get('ok') and res.get('added') == 2 and len(res.get('problems', [])) == 1, res)
check('the wrong token is refused', gas('post', {**base, 'token': 'AAAA-BBBB-CCCC-DDDD', 'action': 'healthWeight', 'value': '78'}).get('error') == 'bad-token')

print('\nProgress photos (version 13)')
up = lambda **f: gas('post', {**base, 'action': 'photoUpload', **f})
res = up(id='ph-1', kind='original', mime='image/jpeg', data='QUJD', takenAt='2026-10-07T00:00:00.000Z')
drive = gas('dump').get('drive', {})
folder = next(iter(drive.get('folders', {}).values()), {})
check('a photo is uploaded to a "Life Dashboard Photos" folder in Drive', res.get('ok') and res.get('fileId') in drive.get('files', {}) and folder.get('name') == 'Life Dashboard Photos', res)
orig = res['fileId']
check('…named after the photo, with a description', drive['files'][orig]['name'] == 'ph-1-original.jpg' and 'progress photo (original)' in drive['files'][orig]['description'], drive['files'][orig])
res2 = up(id='ph-1', kind='original', mime='image/jpeg', data='QUJD')
check('uploading the same file again returns the one already there', res2.get('fileId') == orig and res2.get('existed'), res2)
copy = up(id='ph-1', kind='copy', mime='image/jpeg', data='Y29weQ==')['fileId']
res = gas('post', {**base, 'action': 'photoDownload', 'fileId': copy})
check('another device downloads the copy', res.get('ok') and res.get('data') == 'Y29weQ==' and res.get('mime') == 'image/jpeg', res)
st = gas('dump'); st['drive']['files']['outsider000001'] = {'name': 'tax return.pdf', 'mime': 'application/pdf', 'data': 'eA==', 'parents': ['root'], 'trashed': False}; save_state(st)
check('files outside the photos folder can\'t be downloaded', gas('post', {**base, 'action': 'photoDownload', 'fileId': 'outsider000001'}).get('error') == 'photo-not-found')
check('bad requests are refused', up(id='../x', kind='original', mime='image/jpeg', data='QQ==').get('error') == 'photo-bad-request'
      and up(id='ph-2', kind='original', mime='application/pdf', data='QQ==').get('error') == 'photo-bad-request')
photo = rec('ph-1', '2026-10-07T01:00:00.000Z', takenAt='2026-10-07T00:00:00.000Z', pose='front', weightKg=78.1, originalFileId=orig, copyFileId=copy, note='')
res = push([('progressPhotos', photo)])
check('progress photos sync in their own tab', res.get('results', {}).get('progressPhotos:ph-1') == 'applied' and rows_of(gas('dump'), 'Progress photos')[0][0] == 'ph-1', res)
push([('progressPhotos', {**photo, 'deletedAt': '2026-10-07T02:00:00.000Z', 'updatedAt': '2026-10-07T02:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('deleting a photo moves both Drive files to the trash (not gone for good)', files[orig]['trashed'] and files[copy]['trashed'] and orig in files, (files[orig], files[copy]))
check('…and a trashed photo isn\'t downloaded', gas('post', {**base, 'action': 'photoDownload', 'fileId': copy}).get('error') == 'photo-trashed')
push([('progressPhotos', {**photo, 'deletedAt': None, 'updatedAt': '2026-10-07T03:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('Undo takes them out of the trash', not files[orig]['trashed'] and not files[copy]['trashed'])
st = gas('dump'); st['drive']['noAuth'] = True; save_state(st)
res = up(id='ph-3', kind='original', mime='image/jpeg', data='QQ==')
check('without Drive permission the app is told so', res.get('error') == 'photo-needs-permission', res)
st = gas('dump'); st['drive']['noAuth'] = False; save_state(st)

# Version 14: bold or red text in a list's columns comes back as marks, so the app shows it in bold
BR = '1' + 'R' * 43
add_logsheet(BR, [
    ['Name', 'HN', 'Labs', 'Plans', 'Rounded', 'Start', 'End', 'Dx'],
    ['Bold Patient 1', 'BR-001', 'Na 130 low\nK 4.2', 'Plan A', False, '', '', 'Whole cell bold'],
    ['Bold Patient 2', 'BR-002', 'Plain only', 'Red plan', False, '', '', 12],
    ['Bold Patient 3', 'BR-003', 'Trailing  ', 'x', False, '', '', ''],
], max_cols=8, styles={
    '2,3': {'runs': [['Na 130 ', {}], ['low', {'color': '#ff0000'}], ['\nK 4.2', {}]]},
    '2,8': {'bold': True},
    '3,4': {'color': '#cc0000'},
    '3,8': {'bold': True},
    '4,3': {'runs': [['Trailing', {'bold': True}], ['  ', {}]]},
})
res = gas('post', {**base, 'spreadsheetId': BR, 'tab': 'Sheet1', 'action': 'wardSync', 'cols': ['C', 'D', 'H']})
rows = {r['hn']: r for r in res['rows']}
check('v14: red words in a cell come back marked', rows['BR-001'].get('marks', {}).get('C') == [['Na 130 ', 0], ['low', 1], ['\nK 4.2', 0]], rows['BR-001'].get('marks'))
check('v14: a bold cell is marked as a whole', rows['BR-001']['marks'].get('H') == [['Whole cell bold', 1]] and 'D' not in rows['BR-001']['marks'], rows['BR-001'].get('marks'))
check('v14: a red cell is marked, a number in a bold cell too, plain cells aren\'t', rows['BR-002'].get('marks') == {'D': [['Red plan', 1]], 'H': [['12', 1]]}, rows['BR-002'].get('marks'))
check('v14: the pieces match the text the app shows (trailing space dropped)', rows['BR-003'].get('marks') == {'C': [['Trailing', 1]]} and rows['BR-003']['cells']['C'] == 'Trailing', rows['BR-003'])

# Version 15: NCCU/ACSU beds and duty to-dos sync in their own tab, with readable columns
bedrec = rec('bed:nccu:2', '2026-10-16T01:00:00.000Z', type='bed', unit='nccu', bed=2, name='Unit Patient',
             todos=[{'id': 't1', 'cat': 'labs', 'text': 'Repeat Na', 'done': False}, {'id': 't2', 'cat': 'meds', 'text': 'Give KCl', 'done': True}])
res = push([('units', bedrec), ('units', rec('settings', '2026-10-16T01:00:00.000Z', type='settings', cats=[{'id': 'labs', 'name': 'Labs'}, {'id': 'meds', 'name': 'Meds'}]))])
state = gas('dump')
shown = sheet(state, 'NCCU-ACSU')
hdr = shown['rows'][0] if shown else []
row = next((r for r in rows_of(state, 'NCCU-ACSU') if r[0] == 'bed:nccu:2'), None)
check('v15: NCCU/ACSU beds sync in the NCCU-ACSU tab', set(res.get('results', {}).values()) == {'applied'} and row is not None, res)
check('v15: …with the unit, bed, patient and to-dos readable', row is not None and [row[hdr.index(h)] for h in ['Unit', 'Bed', 'Patient', 'To do', 'Done']] == ['NCCU', '2', 'Unit Patient', 'Repeat Na', 'Give KCl'], (hdr, row))

# Version 16: the Calendar page reads Google Calendar events (read-only, every calendar)
st = gas('dump')
st['calendars']['me@gmail.com'] = {'id': 'me@gmail.com', 'name': 'Me', 'tz': 'Asia/Manila', 'deleted': False, 'primary': True, 'color': '#4285f4', 'events': {
    'ce1@google.com': {'id': 'ce1@google.com', 'title': 'Grand rounds', 'description': 'Auditorium', 'location': 'Aud B', 'start': '2026-10-16T00:00:00.000Z', 'end': '2026-10-16T01:00:00.000Z', 'allDay': False, 'date': None, 'popups': [], 'tags': {'lifeDashboardTaskId': 'task-77'}, 'deleted': False},
    'ce2@google.com': {'id': 'ce2@google.com', 'title': 'Duty', 'allDay': True, 'date': '2026-10-17', 'endDate': '2026-10-19', 'start': None, 'end': None, 'popups': [], 'tags': {}, 'deleted': False, 'recurring': True, 'color': '11'},
    'ce3@google.com': {'id': 'ce3@google.com', 'title': 'Next month', 'start': '2026-12-20T00:00:00.000Z', 'end': '2026-12-20T01:00:00.000Z', 'allDay': False, 'date': None, 'popups': [], 'tags': {}, 'deleted': False},
}}
st['calendars']['holidays@group.v.calendar.google.com'] = {'id': 'holidays@group.v.calendar.google.com', 'name': 'Holidays in the Philippines', 'tz': 'Asia/Manila', 'deleted': False, 'owned': False, 'hidden': True, 'events': {
    'h1@google.com': {'id': 'h1@google.com', 'title': 'Holiday', 'allDay': True, 'date': '2026-10-18', 'start': None, 'end': None, 'popups': [], 'tags': {}, 'deleted': False},
}}
save_state(st)
res = gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-10-11T16:00:00.000Z', 'to': '2026-10-18T16:00:00.000Z'})
evs = {e['id']: e for e in res.get('events', [])}
cals = {c['id']: c for c in res.get('calendars', [])}
check('v16: events from every calendar come back, subscribed ones too', res.get('ok') and {'ce1@google.com', 'ce2@google.com', 'h1@google.com'} <= set(evs) and 'ce3@google.com' not in evs, res)
check('v16: a timed event has its times, place, notes and a link to it', evs.get('ce1@google.com', {}).get('start') == '2026-10-16T00:00:00.000Z' and evs['ce1@google.com']['location'] == 'Aud B'
      and evs['ce1@google.com']['url'].startswith('https://calendar.google.com/calendar/event?eid='), evs.get('ce1@google.com'))
check('v16: an all-day event has its days (end not included); a repeating one links to its day', evs.get('ce2@google.com', {}).get('date') == '2026-10-17' and evs['ce2@google.com']['endDate'] == '2026-10-19'
      and evs['ce2@google.com']['url'] == 'https://calendar.google.com/calendar/r/day/2026/10/17' and evs['ce2@google.com']['color'] == '11', evs.get('ce2@google.com'))
check('v16: calendars say which is yours, subscribed or hidden in Google', cals.get('me@gmail.com', {}).get('primary') and cals['me@gmail.com']['shown'] and cals['holidays@group.v.calendar.google.com']['owned'] is False
      and cals['holidays@group.v.calendar.google.com']['shown'] is False, cals)
check('v16: the tasks calendar is marked, and a to-do\'s event says which to-do', [c['name'] for c in res['calendars'] if c.get('tasks')] == ['Life Dashboard Tasks'] and evs['ce1@google.com']['task'] == 'task-77'
      and evs['ce2@google.com']['task'] == '', [(c['name'], c.get('tasks')) for c in res['calendars']])
check('v16: a range too long is refused', gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-01-01T00:00:00Z', 'to': '2026-06-01T00:00:00Z'}).get('error') == 'calendar-bad-range')
st = gas('dump'); st['calNoAuth'] = True; save_state(st)
check('v16: without Calendar permission the app is told so', gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-10-11T16:00:00.000Z', 'to': '2026-10-18T16:00:00.000Z'}).get('error') == 'calendar-needs-auth')
st = gas('dump'); st['calNoAuth'] = False; save_state(st)


# Version 17: adding, changing and deleting events; to-dos follow their events; Apple Calendar
print('\nVersion 17: the event editor, two-way to-dos, Apple Calendar')
set_now('2026-10-12T01:00:00.000Z')


def save_event(**ev):
    return gas('post', {**base, 'action': 'calendarEventSave', 'event': ev})


def cal_event(cal_id, ev_id):
    return gas('dump')['calendars'][cal_id]['events'].get(ev_id)


res = save_event(cal='me@gmail.com', title='  Lunch   with Ana ', allDay=False, start='2026-10-14T04:00:00.000Z', end='2026-10-14T05:00:00.000Z',
                 location='Cafe', description='Bring the forms', alerts=[10, 10, 60])
new_id = res.get('event', {}).get('id', '')
e = cal_event('me@gmail.com', new_id) or {}
check('v17: a new event is made in the calendar you chose', res.get('ok') and e.get('title') == 'Lunch with Ana' and e.get('start') == '2026-10-14T04:00:00.000Z'
      and e.get('location') == 'Cafe' and e.get('description') == 'Bring the forms', res)
check('v17: …with the alerts you chose (once each)', e.get('popups') == [10, 60] and res['event'].get('alerts') == [10, 60], e.get('popups'))
res = save_event(id=new_id, cal='me@gmail.com', title='Lunch with Ana (moved)', allDay=False, start='2026-10-15T05:00:00.000Z', end='2026-10-15T06:30:00.000Z', location='', description='')
e = cal_event('me@gmail.com', new_id) or {}
check('v17: changing it changes the same event', res.get('ok') and res['event']['id'] == new_id and e.get('start') == '2026-10-15T05:00:00.000Z' and e.get('end') == '2026-10-15T06:30:00.000Z'
      and e.get('title') == 'Lunch with Ana (moved)' and e.get('location') == '' and e.get('popups') == [10, 60], e)
res = save_event(cal='me@gmail.com', title='Conference', allDay=True, date='2026-10-20', endDate='2026-10-23')
check('v17: an all-day event over several days (last day not included)', res.get('ok') and res['event']['date'] == '2026-10-20' and res['event']['endDate'] == '2026-10-23', res)
res2 = save_event(id=res['event']['id'], cal='me@gmail.com', title='Conference', allDay=True, date='2026-10-21')
check('v17: …and back to one day', res2.get('ok') and res2['event']['date'] == '2026-10-21' and res2['event']['endDate'] == '2026-10-22', res2)
check('v17: a calendar you subscribe to can\'t be changed', save_event(cal='holidays@group.v.calendar.google.com', title='X', allDay=True, date='2026-10-20').get('error') == 'calendar-read-only')
check('v17: a repeating event is changed in Google Calendar itself', save_event(id='ce2@google.com', cal='me@gmail.com', title='Duty', allDay=True, date='2026-10-17').get('error') == 'event-recurring')
check('v17: a to-do\'s event is changed through the to-do', save_event(id='ce1@google.com', cal='me@gmail.com', title='X', allDay=True, date='2026-10-17').get('error') == 'event-is-task')
check('v17: a title is needed', save_event(cal='me@gmail.com', title='  ', allDay=True, date='2026-10-17').get('error') == 'event-no-title')
check('v17: an end before the start is refused', save_event(cal='me@gmail.com', title='X', allDay=False, start='2026-10-15T05:00:00.000Z', end='2026-10-15T04:00:00.000Z').get('error') == 'event-bad-time')
st = gas('dump')
st['calendars']['work@group.calendar.google.com'] = {'id': 'work@group.calendar.google.com', 'name': 'Work', 'tz': 'Asia/Manila', 'deleted': False, 'events': {}}
save_state(st)
res = save_event(id=new_id, fromCal='me@gmail.com', cal='work@group.calendar.google.com', title='Lunch with Ana (moved)', allDay=False, start='2026-10-15T05:00:00.000Z', end='2026-10-15T06:30:00.000Z')
st = gas('dump')
check('v17: moving to another calendar makes it there and removes it here', res.get('ok') and res['event']['cal'] == 'work@group.calendar.google.com'
      and res['event']['id'] in st['calendars']['work@group.calendar.google.com']['events'] and st['calendars']['me@gmail.com']['events'][new_id]['deleted'], res)
moved_id = res['event']['id']
res = gas('post', {**base, 'action': 'calendarEventDelete', 'cal': 'work@group.calendar.google.com', 'id': moved_id})
check('v17: deleting an event', res.get('ok') and cal_event('work@group.calendar.google.com', moved_id)['deleted'], res)
check('v17: …and deleting it again says it\'s gone', gas('post', {**base, 'action': 'calendarEventDelete', 'cal': 'work@group.calendar.google.com', 'id': moved_id}).get('error') == 'event-gone')

# Two-way: a to-do's event moved in Google Calendar
push([('tasks', ctask('cal-20', title='Call the lab', date='2026-10-13', startTime='10:00', updated='2026-10-12T01:00:00.000Z'))])
cal_sync(ids=['cal-20'])
l20 = link('cal-20')
ev_id = l20['eventId']
home = next(cid for cid, c in gas('dump')['calendars'].items() if ev_id in c['events'])
check('v17: the link remembers when it last wrote the event', l20.get('calStamp') and l20.get('taskWritten') == '2026-10-12T01:00:00.000Z', l20)
set_now('2026-10-12T02:00:00.000Z')
st = gas('dump')
ev = st['calendars'][home]['events'][ev_id]
ev.update(start='2026-10-14T06:00:00.000Z', end='2026-10-14T06:30:00.000Z', title='Call the lab (moved)', updated='2026-10-12T01:30:00.000Z')
save_state(st)
gas('tick')
l20 = link('cal-20')
fc = l20.get('fromCal') or {}
check('v17: moved and renamed in Google Calendar → the app is told how', fc.get('date') == '2026-10-14' and fc.get('startTime') == '14:00' and fc.get('title') == 'Call the lab (moved)'
      and 'endTime' not in fc and fc.get('taskSeen') == '2026-10-12T01:00:00.000Z'
      and fc.get('was') == {'title': 'Call the lab', 'date': '2026-10-13', 'startTime': '10:00', 'endTime': None}, l20)
check('v17: …and the event is left where you put it', cal_event(home, ev_id)['start'] == '2026-10-14T06:00:00.000Z' and cal_event(home, ev_id)['title'] == 'Call the lab (moved)')
gas('tick')
check('v17: …even on the next check, while the app hasn\'t taken it yet', cal_event(home, ev_id)['start'] == '2026-10-14T06:00:00.000Z' and link('cal-20').get('fromCal'), link('cal-20'))
# Undo in the app: the to-do is back to what the Sheet has, so the app asks for the event to follow it again
st = gas('dump')
saved_state = json.loads(json.dumps(st))
cal_sync(reset=['cal-20'])
check('v17: Undo → the event goes back to the to-do', cal_event(home, ev_id)['start'] == '2026-10-13T02:00:00.000Z' and cal_event(home, ev_id)['title'] == 'Call the lab'
      and not link('cal-20').get('fromCal'), (cal_event(home, ev_id), link('cal-20')))
save_state(saved_state)  # …and back to before the Undo, for the rest of the checks
push([('tasks', ctask('cal-20', title='Call the lab (moved)', date='2026-10-14', startTime='14:00', updated='2026-10-12T02:05:00.000Z'))])
cal_sync()
l20 = link('cal-20')
check('v17: once the to-do follows, the link is back to normal', not l20.get('fromCal') and l20['taskWritten'] == '2026-10-12T02:05:00.000Z' and cal_event(home, ev_id)['start'] == '2026-10-14T06:00:00.000Z', l20)
set_now('2026-10-12T03:00:00.000Z')
st = gas('dump')
st['calendars'][home]['events'][ev_id].update(start='2026-10-14T00:00:00.000Z', end='2026-10-14T00:30:00.000Z', updated='2026-10-12T02:50:00.000Z')
save_state(st)
push([('tasks', ctask('cal-20', title='Call the lab (moved)', date='2026-10-14', startTime='16:00', updated='2026-10-12T02:55:00.000Z'))])
cal_sync()
check('v17: changed in both places → the app wins', cal_event(home, ev_id)['start'] == '2026-10-14T08:00:00.000Z' and not link('cal-20').get('fromCal'), (cal_event(home, ev_id), link('cal-20')))
st = gas('dump')
st['calendars'][home]['events'][ev_id].update(description='my own note', updated='2026-10-12T02:58:00.000Z')
save_state(st)
set_now('2026-10-12T03:10:00.000Z')
gas('tick')
check('v17: a change that isn\'t the name or time isn\'t sent to the app', not link('cal-20').get('fromCal'), link('cal-20'))
push([('tasks', ctask('cal-21', title='Renew licence', date='2026-10-16', updated='2026-10-12T03:00:00.000Z'))])
cal_sync(ids=['cal-21'])
st = gas('dump')
e21 = link('cal-21')['eventId']
h21 = next(cid for cid, c in st['calendars'].items() if e21 in c['events'])
st['calendars'][h21]['events'][e21].update(date='2026-10-19', updated='2026-10-12T03:15:00.000Z')
save_state(st)
set_now('2026-10-12T03:16:00.000Z')
gas('tick')
check('v17: an all-day to-do dragged to another day', (link('cal-21').get('fromCal') or {}).get('date') == '2026-10-19' and 'startTime' not in link('cal-21')['fromCal'], link('cal-21'))
st = gas('dump')
st['calendars'][h21]['events'][e21].update(allDay=False, date=None, start='2026-10-19T01:00:00.000Z', end='2026-10-19T02:00:00.000Z', updated='2026-10-12T03:18:00.000Z')
save_state(st)
set_now('2026-10-12T03:20:00.000Z')
gas('tick')
fc = link('cal-21').get('fromCal') or {}
check('v17: …and given a time there', fc.get('date') == '2026-10-19' and fc.get('startTime') == '09:00' and fc.get('endTime') == '10:00', fc)

# Apple Calendar: a public iCloud link, read by the script
ICS = '\r\n'.join([
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'X-WR-CALNAME:Family',
    'BEGIN:VEVENT', 'UID:a1', 'DTSTART;TZID=Asia/Manila:20261013T190000', 'DTEND;TZID=Asia/Manila:20261013T200000', 'SUMMARY:Dinner\\, family', 'LOCATION:Home',
    'DESCRIPTION:Line one\\nline', '  two', 'BEGIN:VALARM', 'TRIGGER:-PT10M', 'SUMMARY:alarm', 'END:VALARM', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a2', 'DTSTART;VALUE=DATE:20261015', 'DTEND;VALUE=DATE:20261017', 'SUMMARY:Trip', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a3', 'DTSTART:20260105T013000Z', 'DURATION:PT30M', 'RRULE:FREQ=WEEKLY;BYDAY=MO,WE', 'EXDATE:20261014T013000Z', 'SUMMARY:Gym', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a3', 'RECURRENCE-ID:20261012T013000Z', 'DTSTART:20261012T023000Z', 'DURATION:PT30M', 'SUMMARY:Gym (late)', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a4', 'DTSTART;VALUE=DATE:19900301', 'RRULE:FREQ=YEARLY', 'SUMMARY:Birthday', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a5', 'DTSTART;TZID=America/New_York:20261001T090000', 'DTEND;TZID=America/New_York:20261001T100000', 'RRULE:FREQ=MONTHLY;BYDAY=2TU;COUNT=12', 'SUMMARY:Club', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a6', 'STATUS:CANCELLED', 'DTSTART:20261013T010000Z', 'SUMMARY:Cancelled', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a7', 'DTSTART:20200101T000000Z', 'RRULE:FREQ=DAILY', 'SUMMARY:Daily since 2020', 'END:VEVENT',
    'BEGIN:VEVENT', 'UID:a8', 'DTSTART;VALUE=DATE:20261001', 'RRULE:FREQ=MONTHLY;BYMONTHDAY=-1;UNTIL=20261231', 'SUMMARY:Month end', 'END:VEVENT',
    'END:VCALENDAR', ''])
st = gas('dump')
st['urls'] = {'https://p01-caldav.icloud.com/published/2/ABC': {'code': 200, 'text': ICS}}
save_state(st)
apple = [{'id': 'fam', 'url': 'webcal://p01-caldav.icloud.com/published/2/ABC', 'name': ''},
         {'id': 'bad', 'url': 'https://example.com/cal.ics', 'name': 'Bad'},
         {'id': 'gone', 'url': 'https://p01-caldav.icloud.com/published/2/GONE', 'name': 'Gone'}]
res = gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-10-11T16:00:00.000Z', 'to': '2026-10-18T16:00:00.000Z', 'apple': apple})
aev = [e for e in res.get('events', []) if e['cal'] == 'apple:fam']
by = {}
for e in aev:
    by.setdefault(e['title'], []).append(e)
cals = {c['id']: c for c in res.get('calendars', [])}
check('v17: Apple Calendar comes in as a read-only calendar, named from the file', cals.get('apple:fam', {}).get('name') == 'Family' and cals['apple:fam']['readOnly'] and cals['apple:fam']['apple'], cals.get('apple:fam'))
check('v17: Apple: a timed event in its time zone, with place and notes', by.get('Dinner, family', [{}])[0].get('start') == '2026-10-13T11:00:00.000Z' and by['Dinner, family'][0]['end'] == '2026-10-13T12:00:00.000Z'
      and by['Dinner, family'][0]['location'] == 'Home' and by['Dinner, family'][0]['description'] == 'Line one\nline two', by.get('Dinner, family'))
check('v17: Apple: an all-day trip over two days', by.get('Trip', [{}])[0].get('date') == '2026-10-15' and by['Trip'][0]['endDate'] == '2026-10-17' and by['Trip'][0]['allDay'], by.get('Trip'))
check('v17: Apple: a weekly repeat, with a skipped day and a moved one', 'Gym' not in by and [e['start'] for e in by.get('Gym (late)', [])] == ['2026-10-12T02:30:00.000Z'], {k: [e['start'] for e in v] for k, v in by.items()})
check('v17: Apple: "second Tuesday" in New York time', [e['start'] for e in by.get('Club', [])] == ['2026-10-13T13:00:00.000Z'], by.get('Club'))
check('v17: Apple: a daily repeat that started years ago still shows', len(by.get('Daily since 2020', [])) == 7, len(by.get('Daily since 2020', [])))
check('v17: Apple: cancelled and out-of-range ones are left out', 'Cancelled' not in by and 'Birthday' not in by and 'Month end' not in by, list(by))
res2 = gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-10-20T16:00:00.000Z', 'to': '2026-12-01T16:00:00.000Z', 'apple': apple[:1]})
ends = sorted(e['date'] for e in res2['events'] if e['title'] == 'Month end')
check('v17: Apple: "last day of the month"', ends == ['2026-10-31', '2026-11-30'], ends)
check('v17: Apple: a link that isn\'t a public iCloud calendar, or no longer public, is reported', res['appleErrors'].get('apple:bad') == 'apple-bad-link'
      and res['appleErrors'].get('apple:gone') == 'apple-not-public' and 'apple:gone' in res['failed'], res.get('appleErrors'))
check('v17: Apple: Google events still come with them', any(e['id'] == 'ce1@google.com' for e in res['events']))
st = gas('dump'); st['fetchNoAuth'] = True; save_state(st)
res = gas('post', {**base, 'action': 'calendarEvents', 'from': '2026-10-11T16:00:00.000Z', 'to': '2026-10-18T16:00:00.000Z', 'apple': apple[:1]})
check('v17: Apple: no permission yet to read web links → the app is told, Google still works', res.get('ok') and res['appleErrors'].get('apple:fam') == 'apple-needs-auth' and any(e['id'] == 'ce1@google.com' for e in res['events']), res.get('appleErrors'))
st = gas('dump'); st['fetchNoAuth'] = False; save_state(st)


# Version 18: backups in Google Drive
print('\nVersion 18: backups in Google Drive')
set_now('2026-10-19T01:00:00.000Z')


def backup_text(n):
    return json.dumps({'format': 'life-dashboard-backup', 'formatVersion': 1, 'n': n, 'data': {'tasks': [{'id': 't', 'title': 'Ünïcode “quotes”'}]}})


meta = {'exportedAt': '2026-10-19T01:00:00.000Z', 'device': 'iPhone', 'appVersion': '0.9.0', 'auto': True, 'counts': {'tasks': 12, 'workouts': 3, 'bad key!': 5}}
res = gas('post', {**base, 'action': 'driveBackupSave', 'name': 'LifeDashboard_Backup_2026-10-19_0900 iPhone.json', 'data': backup_text(0), 'meta': meta})
st = gas('dump')
folders = [f for f in st['drive']['folders'].values() if f['name'] == 'Life Dashboard Backups']
check('v18: the first backup makes the "Life Dashboard Backups" folder', res.get('ok') and len(folders) == 1 and res.get('trashed') == 0, res)
lst = gas('post', {**base, 'action': 'driveBackupList'})
b0 = (lst.get('backups') or [{}])[0]
check('v18: the list says what\'s inside', b0.get('name') == 'LifeDashboard_Backup_2026-10-19_0900 iPhone.json' and b0['meta']['counts'] == {'tasks': 12, 'workouts': 3}
      and b0['meta']['device'] == 'iPhone' and b0['meta']['auto'] is True, b0)
got = gas('post', {**base, 'action': 'driveBackupGet', 'id': b0.get('id', '')})
check('v18: a backup comes back exactly as it was sent', got.get('data') == backup_text(0), got)
check('v18: only backup files are taken', gas('post', {**base, 'action': 'driveBackupSave', 'name': 'evil.json', 'data': backup_text(1)}).get('error') == 'backup-bad-request'
      and gas('post', {**base, 'action': 'driveBackupSave', 'name': 'LifeDashboard_Backup_x.json', 'data': '{"hello": 1}'}).get('error') == 'backup-bad-request')
photo_id = next((k for k, f in st['drive']['files'].items() if 'Backup' not in f['name']), None)
check('v18: files outside the backups folder can\'t be read', gas('post', {**base, 'action': 'driveBackupGet', 'id': photo_id or 'file00000000abcdef'}).get('error') == 'backup-not-found')
# Someone's own file in the folder is never touched
st = gas('dump')
fid = folders and next(k for k, f in st['drive']['folders'].items() if f['name'] == 'Life Dashboard Backups')
st['drive']['files']['mynotes0000abcdef'] = {'name': 'my notes.txt', 'mime': 'text/plain', 'data': 'hi', 'parents': [fid], 'trashed': False, 'description': '', 'created': '2020-01-01T00:00:00.000Z'}
save_state(st)
for i in range(1, 32):
    r = gas('post', {**base, 'action': 'driveBackupSave', 'name': f'LifeDashboard_Backup_2026-10-{i:02d}_0900 Mac.json', 'data': backup_text(i), 'meta': meta})
lst = gas('post', {**base, 'action': 'driveBackupList'})
st = gas('dump')
names = [b['name'] for b in lst['backups']]
check('v18: the last 30 are kept, older ones go to the Drive trash', len(names) == 30 and names[0].startswith('LifeDashboard_Backup_2026-10-31') and r.get('trashed') == 1
      and sum(1 for f in st['drive']['files'].values() if 'Backup' in f['name'] and f['trashed']) == 2, (len(names), names[:2], r))
check('v18: …and your own files there are left alone', not st['drive']['files']['mynotes0000abcdef']['trashed'])
trashed_id = next(k for k, f in st['drive']['files'].items() if 'Backup' in f['name'] and f['trashed'])
check('v18: a backup in the trash can\'t be restored from the app', gas('post', {**base, 'action': 'driveBackupGet', 'id': trashed_id}).get('error') == 'backup-not-found')
st = gas('dump'); st['drive']['noAuth'] = True; save_state(st)
check('v18: no Drive permission → the app is told', gas('post', {**base, 'action': 'driveBackupSave', 'name': 'LifeDashboard_Backup_z.json', 'data': backup_text(9)}).get('error') == 'backup-needs-permission')
st = gas('dump'); st['drive']['noAuth'] = False; save_state(st)


# Version 19: more from Apple Health (healthDaily)
print('\nVersion 19: steps, sleep, heart rate, energy and body fat from Apple Health')
set_now('2026-10-19T02:00:00.000Z')  # 10:00 in Manila


def bm(id_):
    s_ = sheet(gas('dump'), 'Body measurements')
    hdr = s_['rows'][0]
    row = next((r for r in s_['rows'][1:] if r and r[0] == id_), None)
    return json.loads(row[hdr.index('json')]) if row and 'json' in hdr else (json.loads(row[5]) if row else None)


res = gas('post', {**base, 'action': 'healthDaily', 'steps': '8,231', 'sleep': '7h 12m', 'restingHeartRate': '58 count/min', 'activeEnergy': '2140 kJ', 'bodyFat': '0.185'})
check('v19: a day\'s numbers are saved, one row each', res.get('ok') and res.get('added') == 5, res)
check('v19: steps (with a thousands comma)', (bm('health-steps-2026-10-19') or {}).get('value') == 8231, bm('health-steps-2026-10-19'))
check('v19: sleep "7h 12m" is 7.2 hours', (bm('health-sleep-2026-10-19') or {}).get('value') == 7.2, bm('health-sleep-2026-10-19'))
check('v19: kJ become kcal, 0.185 becomes 18.5 %', (bm('health-activeEnergy-2026-10-19') or {}).get('value') == 511 and (bm('health-bodyFat-2026-10-19') or {}).get('value') == 18.5,
      (bm('health-activeEnergy-2026-10-19'), bm('health-bodyFat-2026-10-19')))
check('v19: marked as from Apple Health, at midday that day', (bm('health-restingHeartRate-2026-10-19') or {}).get('source') == 'health'
      and bm('health-restingHeartRate-2026-10-19')['measuredAt'] == '2026-10-19T04:00:00.000Z' and bm('health-restingHeartRate-2026-10-19')['value'] == 58)
check('v19: the message says what was saved', 'Saved to Life Dashboard: 8,231 steps · 7 h 12 min sleep' in res.get('message', ''), res.get('message'))
res = gas('post', {**base, 'action': 'healthDaily', 'steps': '8231'})
check('v19: the same number again changes nothing', res.get('ok') and res.get('added') == 0 and res.get('message') == 'Already up to date.', res)
set_now('2026-10-19T12:00:00.000Z')
res = gas('post', {**base, 'action': 'healthDaily', 'steps': '12004'})
check('v19: later in the day, the day\'s steps are updated', res.get('added') == 1 and bm('health-steps-2026-10-19')['value'] == 12004, res)
r = bm('health-sleep-2026-10-19')
push([('bodyMeasurements', {**r, 'deletedAt': '2026-10-19T12:01:00.000Z', 'updatedAt': '2026-10-19T12:01:00.000Z'})])
res = gas('post', {**base, 'action': 'healthDaily', 'sleep': '6.5'})
check('v19: a day\'s number you deleted in the app never comes back', bm('health-sleep-2026-10-19')['deletedAt'] and res.get('added') == 0, res)
res = gas('post', {**base, 'action': 'healthDaily', 'days': [{'date': '2026-10-17', 'sleep': '7:30', 'steps': '9000'}, {'date': '2026-10-18', 'sleep': '450'}, {'date': '2026-10-16', 'sleep': '25200'}, {'date': '2026-10-25', 'steps': '1'}]})
check('v19: several days at once; minutes, seconds and "h:mm" for sleep; no future days', res.get('added') == 4 and bm('health-sleep-2026-10-17')['value'] == 7.5
      and bm('health-sleep-2026-10-16')['value'] == 7
      and bm('health-sleep-2026-10-18')['value'] == 7.5 and bm('health-steps-2026-10-25') is None and res['problems'], res)
res = gas('post', {**base, 'action': 'healthDaily', 'restingHeartRate': '900', 'steps': 'lots'})
check('v19: numbers that can\'t be right are refused, with the reason', not res.get('ok') and res.get('error') == 'bad-health' and len(res['problems']) == 2, res)
check('v19: weights still work as before', gas('post', {**base, 'action': 'healthWeight', 'value': '78.4', 'unit': 'kg', 'date': '2026-10-19T07:00:00+08:00'}).get('ok'))

print('\nGuidelines and cases (version 20)')
gu = lambda **f: gas('post', {**base, 'action': 'guideUpload', **f})
res = gu(id='gl-1', key='k1', name='AHA stroke 2019.pdf', data='UERGMQ==')
drive = gas('dump')['drive']
gfolder = next((fid for fid, f in drive['folders'].items() if f['name'] == 'Life Dashboard Guidelines'), None)
check('v20: a PDF is uploaded to a "Life Dashboard Guidelines" folder in Drive', res.get('ok') and gfolder and drive['files'][res['fileId']]['parents'] == [gfolder], res)
pdf1 = res['fileId']
check('v20: …named after the guideline and its file key, with the PDF\'s name in the description',
      drive['files'][pdf1]['name'] == 'gl-1-k1.pdf' and 'AHA stroke 2019.pdf' in drive['files'][pdf1]['description'] and drive['files'][pdf1]['mime'] == 'application/pdf', drive['files'][pdf1])
check('v20: sending the same PDF again returns the one already there', gu(id='gl-1', key='k1', data='UERGMQ==').get('fileId') == pdf1)
res = gas('post', {**base, 'action': 'guideDownload', 'fileId': pdf1})
check('v20: another device downloads it', res.get('ok') and res.get('data') == 'UERGMQ==', res)
check('v20: files outside the guidelines folder can\'t be downloaded (not even photos)', gas('post', {**base, 'action': 'guideDownload', 'fileId': 'outsider000001'}).get('error') == 'guide-not-found'
      and gas('post', {**base, 'action': 'guideDownload', 'fileId': orig}).get('error') == 'guide-not-found')
check('v20: bad requests are refused', gu(id='../x', key='k', data='QQ==').get('error') == 'guide-bad-request' and gu(id='gl-2', key='k').get('error') == 'guide-bad-request')
check('v20: a PDF that\'s too large is refused', gu(id='gl-2', key='k', data='A' * (36 * 1024 * 1024 + 4)).get('error') == 'guide-too-large')
g1 = rec('gl-1', '2026-10-29T01:00:00.000Z', title='AHA/ASA Acute Ischemic Stroke 2019', topic='Stroke', url='https://www.ahajournals.org/doi/10.1161/STR.0000000000000211',
         notes='Alteplase 0.9 mg/kg', fileName='AHA stroke 2019.pdf', fileMime='application/pdf', fileSize=6, fileKey='k1', fileId=pdf1)
res = push([('guidelines', g1)])
row = readable(gas('dump'), 'Guidelines', 'gl-1')
check('v20: guidelines sync in their own tab, readable', res.get('results', {}).get('guidelines:gl-1') == 'applied'
      and row.get('Title') == 'AHA/ASA Acute Ischemic Stroke 2019' and row.get('Topic') == 'Stroke' and row.get('PDF') == 'AHA stroke 2019.pdf' and pdf1 in row.get('PDF in Drive', ''), row)
pdf2 = gu(id='gl-1', key='k2', name='AHA stroke 2026.pdf', data='UERGMg==')['fileId']
push([('guidelines', {**g1, 'fileKey': 'k2', 'fileId': pdf2, 'fileName': 'AHA stroke 2026.pdf', 'updatedAt': '2026-10-29T02:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('v20: a replaced PDF goes to the Drive trash; the new one stays', files[pdf1]['trashed'] and not files[pdf2]['trashed'], (files[pdf1], files[pdf2]))
other = gu(id='gl-10', key='k1', data='T1RIRVI=')['fileId']
push([('guidelines', {**g1, 'fileKey': '', 'fileId': '', 'fileName': '', 'updatedAt': '2026-10-29T03:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('v20: removing the PDF trashes it, and leaves other guidelines\' PDFs alone (gl-10 isn\'t gl-1)', files[pdf2]['trashed'] and not files[other]['trashed'], (files[pdf2], files[other]))
push([('guidelines', {**g1, 'fileKey': 'k2', 'fileId': pdf2, 'updatedAt': '2026-10-29T04:00:00.000Z'})])
check('v20: Undo brings it back out of the trash', not gas('dump')['drive']['files'][pdf2]['trashed'])
push([('guidelines', {**g1, 'fileKey': 'k2', 'fileId': pdf2, 'deletedAt': '2026-10-29T05:00:00.000Z', 'updatedAt': '2026-10-29T05:00:00.000Z'})])
check('v20: deleting a guideline trashes its PDF (not gone for good)', gas('dump')['drive']['files'][pdf2]['trashed'] and pdf2 in gas('dump')['drive']['files'])
check('v20: …and a trashed PDF isn\'t downloaded', gas('post', {**base, 'action': 'guideDownload', 'fileId': pdf2}).get('error') == 'guide-trashed')
res = push([('guidelines', {**g1, 'fileKey': 'k1', 'fileId': pdf1, 'updatedAt': '2026-10-29T00:30:00.000Z'})])
check('v20: an older version from another device changes nothing in Drive', res.get('results', {}).get('guidelines:gl-1') == 'stale' and gas('dump')['drive']['files'][pdf1]['trashed'], res)
c1 = rec('cs-1', '2026-10-29T01:00:00.000Z', title='Wake-up stroke', date='2026-10-28', diagnosis='Left M1 occlusion', tags=['stroke', 'thrombectomy'],
         story='Found at 6 AM with aphasia.', learning='Use DWI–FLAIR mismatch.')
res = push([('cases', c1)])
row = readable(gas('dump'), 'Cases', 'cs-1')
check('v20: cases sync in their own tab, readable', res.get('results', {}).get('cases:cs-1') == 'applied' and row.get('Tags') == 'stroke, thrombectomy'
      and row.get('What I learned') == 'Use DWI–FLAIR mismatch.' and row.get('Diagnosis') == 'Left M1 occlusion', row)
pulled = gas('post', {**base, 'action': 'pull', 'sinceSeq': 0}).get('changes', [])
check('v20: other devices get guidelines and cases', any(c['store'] == 'cases' and c['record']['id'] == 'cs-1' for c in pulled) and any(c['store'] == 'guidelines' for c in pulled))
st = gas('dump'); st['drive']['noAuth'] = True; save_state(st)
check('v20: without Drive permission the app is told so', gu(id='gl-3', key='k', data='QQ==').get('error') == 'guide-needs-permission')
st = gas('dump'); st['drive']['noAuth'] = False; save_state(st)

print('\nNeuro Pad (version 21)')
pu = lambda **f: gas('post', {**base, 'action': 'padUpload', **f})
res = pu(id='pad-1', kind='copy', mime='image/jpeg', name='Left MCA infarct', data='Q09QWQ==')
drive = gas('dump')['drive']
pfolder = next((fid for fid, f in drive['folders'].items() if f['name'] == 'Life Dashboard Neuro Pad'), None)
check('v21: an image is uploaded to a "Life Dashboard Neuro Pad" folder in Drive', res.get('ok') and pfolder and drive['files'][res['fileId']]['parents'] == [pfolder], res)
pcopy = res['fileId']
check('v21: …named after the image and its kind, with its title in the description',
      drive['files'][pcopy]['name'] == 'pad-1-copy.jpg' and 'Left MCA infarct' in drive['files'][pcopy]['description'], drive['files'][pcopy])
check('v21: sending the same file again returns the one already there', pu(id='pad-1', kind='copy', mime='image/jpeg', data='Q09QWQ==').get('fileId') == pcopy)
porig = pu(id='pad-1', kind='original', mime='image/png', data='T1JJRw==')['fileId']
check('v21: the full original keeps its type', gas('dump')['drive']['files'][porig]['name'] == 'pad-1-original.png')
res = gas('post', {**base, 'action': 'padDownload', 'fileId': pcopy})
check('v21: another device downloads the copy', res.get('ok') and res.get('data') == 'Q09QWQ==' and res.get('mime') == 'image/jpeg', res)
check('v21: files outside the Neuro Pad folder can\'t be downloaded (not photos, not guidelines)',
      gas('post', {**base, 'action': 'padDownload', 'fileId': orig}).get('error') == 'pad-not-found'
      and gas('post', {**base, 'action': 'padDownload', 'fileId': pdf1}).get('error') == 'pad-not-found')
check('v21: bad requests are refused', pu(id='../x', kind='copy', mime='image/jpeg', data='QQ==').get('error') == 'pad-bad-request'
      and pu(id='pad-2', kind='thumb', mime='image/jpeg', data='QQ==').get('error') == 'pad-bad-request'
      and pu(id='pad-2', kind='copy', mime='application/pdf', data='QQ==').get('error') == 'pad-bad-request')
check('v21: an image that\'s too large is refused', pu(id='pad-2', kind='original', mime='image/jpeg', data='A' * (40 * 1024 * 1024 + 4)).get('error') == 'pad-too-large')
cat = rec('lab-cat', '2026-11-13T01:00:00.000Z', kind='category', name='MRI', color='blue')
tg1 = rec('lab-t1', '2026-11-13T01:00:00.000Z', kind='tag', name='stroke', color='red')
tg2 = rec('lab-t2', '2026-11-13T01:00:00.000Z', kind='tag', name='high-yield', color='gold')
img = rec('pad-1', '2026-11-13T01:00:00.000Z', title='Left MCA infarct', note='DWI bright, ADC dark', categoryId='lab-cat', tagIds=['lab-t1', 'lab-t2'],
          takenAt='2026-11-13T01:00:00.000Z', copyFileId=pcopy, originalFileId=porig)
res = push([('padImages', img), ('padLabels', cat), ('padLabels', tg1), ('padLabels', tg2)])
st = gas('dump')
row = readable(st, 'Neuro Pad', 'pad-1')
check('v21: images and labels sync in their own tabs, with names (labels saved first)',
      all(res.get('results', {}).get(k) == 'applied' for k in ['padImages:pad-1', 'padLabels:lab-cat', 'padLabels:lab-t1'])
      and row.get('Category') == 'MRI' and row.get('Tags') == 'stroke, high-yield' and row.get('Note') == 'DWI bright, ADC dark' and porig in row.get('Image in Drive', ''), row)
check('v21: the labels tab says which is a category and which a tag', readable(st, 'Neuro Pad labels', 'lab-cat').get('Kind') == 'Category'
      and readable(st, 'Neuro Pad labels', 'lab-t1').get('Kind') == 'Tag' and readable(st, 'Neuro Pad labels', 'lab-t2').get('Colour') == 'gold')
push([('padLabels', {**tg1, 'name': 'ischaemic stroke', 'updatedAt': '2026-11-13T02:00:00.000Z'})])
row = readable(gas('dump'), 'Neuro Pad', 'pad-1')
check('v21: renaming a tag updates the images that have it', row.get('Tags') == 'ischaemic stroke, high-yield', row)
push([('padLabels', {**cat, 'name': 'MRI brain', 'updatedAt': '2026-11-13T02:00:00.000Z'})])
row = readable(gas('dump'), 'Neuro Pad', 'pad-1')
check('v21: …and renaming a category too', row.get('Category') == 'MRI brain', row)
other = pu(id='pad-10', kind='copy', mime='image/jpeg', data='T1RIRVI=')['fileId']
push([('padImages', {**img, 'deletedAt': '2026-11-13T03:00:00.000Z', 'updatedAt': '2026-11-13T03:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('v21: deleting an image trashes both its files (not gone for good), and nothing else', files[pcopy]['trashed'] and files[porig]['trashed'] and not files[other]['trashed'], (files[pcopy], files[other]))
check('v21: …and a trashed image isn\'t downloaded', gas('post', {**base, 'action': 'padDownload', 'fileId': pcopy}).get('error') == 'pad-trashed')
push([('padImages', {**img, 'updatedAt': '2026-11-13T04:00:00.000Z'})])
files = gas('dump')['drive']['files']
check('v21: Undo brings them back out of the trash', not files[pcopy]['trashed'] and not files[porig]['trashed'])
res = push([('padImages', {**img, 'deletedAt': '2026-11-13T00:30:00.000Z', 'updatedAt': '2026-11-13T00:30:00.000Z'})])
check('v21: an older version from another device changes nothing in Drive', res.get('results', {}).get('padImages:pad-1') == 'stale' and not gas('dump')['drive']['files'][pcopy]['trashed'], res)
pulled = gas('post', {**base, 'action': 'pull', 'sinceSeq': 0}).get('changes', [])
check('v21: other devices get images and labels', any(c['store'] == 'padImages' and c['record']['id'] == 'pad-1' for c in pulled) and any(c['store'] == 'padLabels' for c in pulled))
st = gas('dump'); st['drive']['noAuth'] = True; save_state(st)
check('v21: without Drive permission the app is told so', pu(id='pad-3', kind='copy', mime='image/jpeg', data='QQ==').get('error') == 'pad-needs-permission')
st = gas('dump'); st['drive']['noAuth'] = False; save_state(st)
# Version 23: Hylos cards (another Sheet's HYLOS tab, read only)
HY = '1' + 'H' * 43
state = gas('dump')
state['files'][HY] = {'name': 'LAB SCRAPER', 'tz': 'Asia/Manila', 'access': 'view', 'sheets': [
    {'name': 'Sheet1', 'rows': [['x']], 'maxRows': 10, 'maxCols': 5},
    {'name': 'HYLOS', 'rows': [['\U0001F7E1 TEST, ALPHA\nURGENT: K3.1 low\nPLAN: recheck', '', '\U0001F534 SAMPLE, BETA\nURGENT: Na156 high  ']],
     'maxRows': 10, 'maxCols': 5,
     'styles': {'1,1': {'bg': '#fff2cc', 'runs': [['\U0001F7E1 TEST, ALPHA\n', {'bold': True}], ['URGENT: K3.1 low', {'color': '#cc0000'}], ['\nPLAN: recheck', {}]]},
                '1,3': {'bg': '#f4cccc'}}}]}
save_state(state)
res = gas('post', {**base, 'spreadsheetId': HY, 'action': 'hylosRead'})
cards = res.get('cards', [])
check('v23: Hylos reads each filled cell of the HYLOS tab as a card, empty cells skipped', res.get('ok') and [c['cell'] for c in cards] == ['A1', 'C1'] and res.get('tab') == 'HYLOS', res)
check('v23: a card keeps its fill colour and its red or bold parts', cards and cards[0]['bg'] == '#fff2cc'
      and cards[0].get('marks') == [['\U0001F7E1 TEST, ALPHA\nURGENT: K3.1 low', 1], ['\nPLAN: recheck', 0]], cards[:1])
check('v23: trailing space is dropped and a plain card has no marks', len(cards) > 1 and cards[1]['text'].endswith('high') and 'marks' not in cards[1] and cards[1]['bg'] == '#f4cccc', cards[1:])
check('v23: a view-only sheet is enough, and nothing is written', gas('dump')['files'][HY]['sheets'][1]['rows'][0][1] == '')
check('v23: a missing tab is reported', gas('post', {**base, 'spreadsheetId': HY, 'action': 'hylosRead', 'tab': 'Nope'}).get('error') == 'ward-no-tab')

# Version 24: the EDITS tab
from datetime import datetime, timedelta, timezone
MNL = timezone(timedelta(hours=8))
ED = '1' + 'E' * 43
add_logsheet(ED, [
    ['Name', 'HN', 'Labs', 'Plans', 'Rounded', 'Rounds Start', 'Rounds End', 'Dx'],
    ['TEST, ALPHA', '8001', 'Na 130', 'Start albumin\nPT daily', False, '', '', 'Stroke'],
    ['TEST, BETA', '8002', 'K 3.1', 'Old plan', False, '', '', ''],
], max_cols=8)
def etab(fid=ED):
    t = [s for s in gas('dump')['files'][fid]['sheets'] if s['name'].upper() == 'EDITS']
    return [r for r in t[0]['rows'] if any(str(c) for c in r)] if t else None
def esync(writes, fid=ED, **x):
    return gas('post', {**base, 'spreadsheetId': fid, 'tab': 'Sheet1', 'action': 'wardSync', 'cols': ['C', 'D', 'H'], 'writes': writes, 'editLog': True, **x})
esync([{'id': 'a', 'hn': '8001', 'expect': {}, 'set': {'D': 'Start albumin\nPT daily\nEEG'}}], editLog=False)
check('v24: no EDITS tab unless the app asks (referral census, older apps)', etab() is None)
esync([{'id': 'a', 'hn': '8001', 'expect': {}, 'set': {'E': True, 'F': '2026-12-30 08:00', 'G': '2026-12-30 08:05'}}])
check('v24: a rounds tick isn\'t an edit', etab() is None)
now = datetime.now(timezone.utc)
ago = lambda **k: (now - timedelta(**k)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
shown = lambda **k: (now - timedelta(**k)).astimezone(MNL).strftime('%Y-%m-%d %H:%M')
res = esync([{'id': 'a', 'hn': '8001', 'expect': {}, 'set': {'D': 'Albumin stopped\nPT daily\nEEG'}, 'text': True, 'label': 'My plans', 'at': ago(minutes=30)},
             {'id': 'b', 'hn': '8002', 'expect': {}, 'set': {'H': '=SAH'}, 'text': True, 'at': ago(minutes=5)},
             {'id': 'c', 'hn': '9999', 'expect': {}, 'set': {'D': 'nobody'}, 'text': True, 'at': ago(minutes=5)}])
t = etab()
check('v24: edits are listed newest first, with only the changed lines', res.get('editLog') == {'status': 'ok'} and t[1:] == [
    [shown(minutes=5), 'TEST, BETA', '8002', 'Dx', '', '=SAH'],
    [shown(minutes=30), 'TEST, ALPHA', '8001', 'My plans', 'Start albumin', 'Albumin stopped']], (res.get('editLog'), t))
check('v24: the tab is last and the patient list is untouched by it', [s['name'] for s in gas('dump')['files'][ED]['sheets']] == ['Sheet1', 'Archive', 'EDITS'] and cell(log_rows(ED), 2, 4) == 'Albumin stopped\nPT daily\nEEG')
esync([{'id': 'a', 'hn': '8001', 'expect': {}, 'set': {'D': 'Albumin stopped\nPT daily\nEEG'}, 'text': True, 'at': ago(minutes=1)}])
check('v24: the same change sent again adds no second line', len(etab()) == 3, etab())
esync([{'id': 'a%d' % i, 'hn': '8001', 'expect': {}, 'set': {'C': 'Na %d' % (131 + i)}, 'text': True, 'at': ago(seconds=1)} for i in range(1)])
for i in range(6):
    esync([{'id': 'x', 'hn': '8001', 'expect': {}, 'set': {'C': 'Na %d' % (140 + i)}, 'text': True, 'at': ago(seconds=0)}])
check('v24: the tab grows as needed', len(etab()) == 10 and etab()[1][5] == 'Na 145', etab())
state = gas('dump')
et = next(s for s in state['files'][ED]['sheets'] if s['name'] == 'EDITS')
et['rows'][8][0] = shown(days=2); et['rows'][9][0] = shown(days=3)
save_state(state)
esync([], resetBefore=now.astimezone(MNL).strftime('%Y-%m-%d'))
t = etab()
check('v24: the day\'s first load clears edits older than 2 days ago and keeps the rest', len(t) == 9 and t[-1][0] == shown(days=2), t)
TK = '1' + 'K' * 43
add_logsheet(TK, [['Name', 'HN', 'Labs', 'Plans'], ['TEST, GAMMA', '8003', '', 'x']], max_cols=8)
state = gas('dump'); state['files'][TK]['sheets'].append({'name': 'Edits', 'rows': [['My own list']], 'maxRows': 5, 'maxCols': 8}); save_state(state)
res = esync([{'id': 'a', 'hn': '8003', 'expect': {}, 'set': {'D': 'y'}, 'text': True}], fid=TK)
check('v24: someone\'s own EDITS tab is left alone, and the edit is still saved', res['editLog'] == {'status': 'taken'} and etab(TK) == [['My own list']] and res['results']['a']['status'] == 'ok' and cell(log_rows(TK), 2, 4) == 'y', res)
check('the script says it\'s version 24', gas('post', {**base, 'action': 'ping'}).get('version') == 24)

os.unlink(STATE)
print(f'\n{"All checks passed." if not FAILURES else f"{len(FAILURES)} check(s) failed."}')
sys.exit(1 if FAILURES else 0)
