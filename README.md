# Life Dashboard

A personal life dashboard — workouts, to-do list and (later) neurology — built as a
Progressive Web App: plain HTML, CSS and JavaScript with no build step, installable on
iPhone, iPad and Mac, and designed to be hosted for free on GitHub Pages.

**Current status: Phase 6 — Progress photos (v0.7.0).** Progress photos saved on every device and in your
Google Drive, with a gallery (grid, calendar, timeline) and side-by-side or slider comparisons — on top of
Phase 5 (Health: weight, goal, BMI, measurements, Apple Health weight), Phase 4 (workout statistics and
personal records), Phase 3 (to-do list, reminders, Google Calendar link, focus timer, habits), Phase 2 (workouts,
patient lists and Referrals) and Phase 1 (dashboard, settings, Google Sheets sync and backups). Data is stored on
each device and, once sync is set up, in your own Google Sheet.

## Install the app (from GitHub Pages)

Once GitHub Pages is switched on (repository **Settings → Pages → Branch: main, / (root)**),
the app lives at `https://<your-username>.github.io/life-dashboard/`.

- **iPhone / iPad:** open that address in Safari → **Share** (inside the **•••** menu on newer
  iPhones) → **Add to Home Screen**.
- **Mac:** open it in Safari → **File → Add to Dock**.

To publish an update: in GitHub Desktop, **Commit to main**, then **Push origin**. The installed
app picks up the new version the next time it's opened; if it was only in the background, it shows "A new
version is ready" with an **Update** button (since 0.7.0.1).

## Sync with Google Sheets (one-time setup, about 10 minutes)

Sync keeps a copy of your data in a Google Sheet that you own and shares it between your
iPhone, iPad and Mac. It's free and uses a small script that runs in your own Google account
([`apps-script/Code.gs`](apps-script/Code.gs)). Easiest on a Mac:

1. At [sheets.google.com](https://sheets.google.com) create a blank spreadsheet
   (e.g. "Life Dashboard Data"), then choose **Extensions → Apps Script**.
2. Delete what's in the editor, paste the whole of `apps-script/Code.gs`
   (the app's **Settings → Sync → Copy code** button copies it), and click **Save**.
3. In the toolbar, choose **setup** and click **Run**. Google asks for permission:
   **Review permissions** → pick your account → **Advanced** → **Go to … (unsafe)** → **Allow**.
   (Google shows this for any personal script it hasn't reviewed; it's your own code.)
   Your secret token appears in the sheet's **Connection** tab.
4. **Deploy → New deployment** → gear icon → **Web app**. Set **Execute as: Me** and
   **Who has access: Anyone**, click **Deploy**, and copy the **Web app URL** (it ends in `/exec`).
5. In the app: **Settings → Sync → Sync with Google Sheets**, paste the Web app URL and the token,
   and tap **Connect**. On your other devices, do only this step, with the same URL and token.

How it works: each device keeps working offline and syncs a few seconds after each change,
when the app opens, and every few minutes. If the same item was changed on two devices, the
newest change wins and the other version is kept in the sheet's **Conflicts** tab. When a device
joins, the profile and settings already in the sheet are used. Sample data never syncs.

If you change `Code.gs` later: **Deploy → Manage deployments → Edit → Version: New version → Deploy**.

### Updating the sync script

Some app versions need a newer script in your Google Sheet: v0.3 needs script version 2 (your exercises
and workout templates get their own tabs), v0.3.2 needs version 3 (Ward Patients), v0.3.4 needs
version 4 (editing lab results), v0.4 needs version 5 (your tasks get readable tabs, and tasks can go
into Google Calendar), v0.4.2 needs version 6 (each subtask's own date, time and reminders show in the
Subtasks tab, and subtasks can go into Google Calendar too) , v0.4.3.1 needs version 7 (patient lists
sync between your devices, show your own logsheet columns, add columns and move rows) v0.4.4.2 needs version 8 (a Referrals tab, and patient lists can read names, hospital numbers and rounds from the
columns you choose) v0.4.4.3 needs version 9 (Referrals linked to your referral census, with dates) v0.4.4.9 needs version 10 (dropdown columns such as Status are written in their own values) and v0.4.4.11 brings **version 11** (tick columns: a patient list can tick and untick a checkbox column of the logsheet, such as column A). Each version includes
everything before it, so
one update is enough however old yours is. Until it's updated, everything else keeps syncing and anything new
stays safely on your devices; the app shows **Update sync** on the dashboard and **Update the sync script** in
Settings → Sync (tap it for these steps):

1. Settings → Sync → **Update the sync script** → **Copy code**.
2. In your Google Sheet: **Extensions → Apps Script**. Select all the code (⌘A), paste (⌘V), click **Save**.
   Near the top, a line should now read `const SCRIPT_VERSION = 24;` (v0.11.81 brings version 24: your
   edits in the logsheet's EDITS tab; v0.11.57 brought version 23: the red
   **Urgent** flag on a patient's page reads your Hylos sheet; v0.11.41 brought version 22: changing a
   patient's name from their page; v0.11.39 brought version 21: the Neuro Pad's
   images in your Google Drive and on all your devices; v0.11.0 brought version 20: Neurology guidelines and
   teaching cases on all your devices, and guideline PDFs in your Google Drive).
3. **Once, after pasting:** in the toolbar choose **setup** and click **Run** (it keeps your token, so your devices
   stay connected). If Google asks for permission (coming from version 4 or older it will, now including Google
   Calendar): **Review permissions** → your account → **Advanced** → **Go to … (unsafe)** → **Allow**. This also
   adds any new tabs, tidies the task tabs and starts a 30-minute check used by the Calendar link.
4. **Deploy → Manage deployments** → pencil (**Edit**) → Version: **New version** → **Deploy**.
   (Don't make a *new deployment* — that would change the Web app URL.)
5. Back in the app, tap **Check now**. To double-check, open the Web app URL in Safari: it should end with
   `"version":20`.

## Backups

- **Settings → Backup → Export backup** saves a complete JSON copy (on iPhone: Share → Save to Files).
  Backup files never include your sync token.
- **Restore from backup…** shows what's in the file, then **Merge** (keep the newest of each item)
  or **Replace** (use only the backup). Both can be undone right after.
- A weekly reminder appears on the dashboard if you have real data, no recent backup, and sync isn't working.
- New phone? Install the app, then connect sync — everything comes back from your sheet.

## Preview on your Mac

1. In Finder, open this folder and double-click **Start Preview.command**.
   A Terminal window opens and the app opens in your browser at <http://localhost:8000>.
2. Keep the Terminal window open while you use the app. Close it to stop the preview.

(Alternative: in Terminal, run `python3 tools/serve.py` from this folder.)

## Preview on your iPhone or iPad

1. Start the preview on your Mac (above). The Terminal window shows an
   **On your iPhone** address, like `http://192.168.1.23:8000`.
2. Make sure the iPhone is on the **same Wi-Fi** as the Mac.
3. On the iPhone, open **Safari** and type that address.
4. Optional: tap **Share → Add to Home Screen** to open it full-screen like an app.

Good to know about the Wi-Fi preview:
- Offline mode needs a secure `https://` address, so it's off here. It turns on
  automatically once the app is hosted on GitHub Pages.
- Each browser and home-screen app keeps its **own** data. Don't enter anything important
  yet — this is for trying the design.
- Some networks (guest, hospital or office Wi-Fi) block devices from reaching each other.

## To Do (Phase 3)

The To Do tab is a full task list (v0.4.0) with fast capture (v0.4.1), reminders (v0.4.2), the Google Calendar
link (v0.4.3) and repeating tasks (v0.4.4). The focus timer and habits arrive in the next small updates (0.4.5, 0.4.6).

- **Type a task the way you'd say it** in the box at the top of To Do, or after tapping **+** (bottom right, on every
  tab): *Finish STRAMA paper tomorrow 8pm #MBA !!!* becomes "Finish STRAMA paper", tomorrow at 8:00 PM, MBA, High.
  What the box understands shows as chips under it — tap a chip to keep those words in the name instead. It knows
  dates (today, tonight, tomorrow, Friday, next Monday, in 3 days, Oct 3, 10/15), times (8pm, 8:30 PM, 20:00, noon,
  8–9 PM), priority (! low, !! medium, !!! high), #category (the start of a name is enough) and @tags. When something
  could mean two things — "3/10", "at 8" — it asks before adding. The **?** in the box lists everything.
  Enter or **Add** adds the task; **Details** opens the full task sheet with everything filled in.
- **The + button** opens Quick Add at the top of the screen (the keyboard never covers it): a new task, or
  **Start workout**. Start focus and Log habit join it later.
- **A task** has a name, a priority (High, Medium, Low or None — always shown as a coloured dot *and* a word), a date,
  an optional time or time range, a category, tags, notes, subtasks and links. Pin a task to keep it at the top and
  always in Today. One tap adds one task; adding the same task twice within a minute asks **Keep both** or **Merge**.
- **Tap a task** for the quick menu: **Complete** in the middle and four actions around it (to start with: Move to
  tomorrow, Details, Delete and Pin — Reminder and Focus take the top and left places when they arrive). Choose the
  four in Settings → Tasks → Quick menu. Everything has Undo.
- **Swipes (iPhone, iPad):** swipe a task right to complete it, left to move it to tomorrow.
- **Reminders:** in a task's sheet, tap **10 min**, **30 min** or **1 hour before** (several at once), or **Custom** —
  any number of minutes, hours or days before, or an exact date and time. Also from the quick menu's **Reminder**
  button, or by typing "remind me 30 min before". A task with a date but no time reminds you counting from 8:00 AM
  (Settings → Tasks → Reminders, where you can also give new tasks a reminder automatically). The row shows a bell
  with the next reminder's time.
- **When one rings:** a banner at the top of any screen, with a chime — **Complete · Snooze · Stop · Open**. Stop means
  "seen it": if the task still isn't ticked, **Still not done** follows 2 hours later, up to 2 times, never between
  10 PM and 8 AM (all changeable in Settings; per task too, or off). Ticking a task on any device stops its follow-ups.
  Anything that came due while the app was closed is listed in **Missed while the app was closed** when you open it.
  **Keep ringing until I stop it** (Settings → Tasks → Reminders) makes the chime repeat every few seconds until you
  tap one of the banner's buttons.
- **iPhone limit:** the app's reminders ring only while Life Dashboard is open on your screen (and sound needs a tap
  after it opens). For a locked phone, put the task in Google Calendar (below). **Try a reminder** in Settings shows
  and plays one.
- **Google Calendar:** switch on **Add to Google Calendar** in a task or subtask (or type "cal", or use the quick
  menu's Calendar button, if you put it on an arm). Your sync script makes it an event — in a "Life Dashboard Tasks"
  calendar it creates, or one you choose — with its reminders as alerts, so they ring even on a locked phone; while
  it's linked, the app stays quiet for it, and "Still not done" follow-ups come from Calendar. Editing the task
  updates the event; completing it marks the event ✓ (or removes it — a setting); deleting it deletes the event.
  An event you delete in Calendar is never made again: the app unlinks the task and tells you. Settings → Tasks →
  Google Calendar shows whether the link works (with Check / Try again), which calendar to use, and **Always add
  timed tasks**. If the link can't work (no permission, calendar deleted, old script), the task shows "paused" and
  the app rings for it instead. Needs sync (script version 5; 6 for subtasks). Sample tasks never go to Calendar.
- **Repeating tasks:** in a task's sheet, **Repeat** → every day (or every few days), every weekday, every week on the
  days you choose, every month (on a date, or like "the second Tuesday"), or some days after you tick it — ending
  never, on a date or after a number of times. A preview shows the next dates. Or type it: "every Monday", "every
  weekday", "every Mon and Thu", "every 2 weeks", "every 15th", "every first Monday". Only the next one exists at a
  time: ticking it brings the next (with the same name, time, reminders and subtasks, unticked); an overdue one jumps
  ahead to today rather than piling up missed days. A monthly task on the 31st falls on the last day of shorter months.
  Changing a repeating task asks, when you close it, **This task only** or **This and future**. Deleting one offers
  **Skip this one** or **Delete and stop repeating**. Ticking the same task on two devices, even offline, makes one next
  task, not two. The row shows a repeat icon; the Sheet's Repeats column reads like "Every Monday".
- **Subtasks with their own time:** the clock button on a subtask gives it its own date, time and reminders. A subtask
  with a date also shows as its own row in Today, Upcoming and Overdue, with its task's name under it — tap it for its
  menu, tick it, or swipe it like a task.
- **Mac keys:** N new task · / search · ↑ ↓ move between tasks · Space complete · Enter quick menu · ? help ·
  ⌘Enter save · Esc closes the quick menu.
- **Nothing you type is lost by accident:** the task sheet, Quick Add and the small boxes for a link, a subtask or a
  category name close only with their own buttons (Cancel, Done, Add task, Close) — a tap outside or Esc just gives
  a little bounce. Cancelling a new task you've typed something into asks first.
- **Views:** Today (overdue, due today and pinned), Upcoming (the next 7 days, by day), Overdue, By category, All and
  Completed (with when you did each one). Settings → Tasks → Views hides views or changes their order, and
  List spacing makes the list compact. The search box looks in names, notes, tags and categories.
- **Sort** (top right): Smart — overdue first, then pinned, then High → Medium → Low → None, earliest time first —
  or Priority, Time, Recently added, Category or Manual (drag ≡). Automatic sorting can be switched off so tasks stay
  put until you choose Sort now.
- **Ticking:** the circle on the right ticks a task (with Undo); a task stays visible, moves to a "Completed today"
  group or hides, as you choose in Settings → Tasks. Ticking a task's last subtask offers to complete the task too.
- **Move to tomorrow** (in a task) always changes the task's date — it's never used for reminders.
- **Deleting** asks first and can be undone; deleted tasks stay in ⋯ → **Recently deleted** for 30 days. They're never
  erased: backups and your Google Sheet keep them.
- **Categories** (⋯ → Categories, or Settings → Tasks): add, rename, recolour, change the icon, reorder, or delete —
  deleting asks where its tasks should go.
- **Main dashboard:** the To Do card lists what's left today and lets you tick tasks; Today at a Glance shows tasks
  left, overdue, the top priority and the next timed task.
- **Manila time:** days roll over at midnight Manila time, even if a device is set to another time zone.
- **Export tasks (CSV)** is in Settings → Backup (and ⋯ in the To Do tab). It opens cleanly in Excel, Numbers and
  Google Sheets.
- **In your Google Sheet** (script version 5; 6 adds subtasks' own date, time and reminders): the Tasks, Subtasks and
  Task categories tabs have readable columns — priority as "High", times like "2026-09-27 08:15" (Manila time),
  reminders like "30 min before", categories by name and id. The Sheet is a copy for reading: change tasks in the app.

## Workouts (Phase 2)

- **Start Workout** (Main dashboard or the Workout tab) asks for confirmation, then what you're training
  (Push, Pull, Legs, Chest… — several allowed; your split suggests one), then offers exercises that fit.
  Or start from a **template** (Push / Pull / Leg Day starters, or your own).
- **Logging:** each exercise shows *Previous: 70 kg × 8*; the grey hints in each box are last time's numbers,
  and ticking ✓ on an empty set uses them. Tap the set number for warm-up / drop / failure sets, notes or
  delete; ⋯ on an exercise for notes, rest time, supersets, reorder, replace or remove. The effort column is
  RIR or RPE (Settings → Workout). Everything saves the moment you change it.
- **Timers:** the workout timer (with Pause, which asks first, and End Workout) is calculated from the start
  time, so it's right even after the phone locks. Ticking a set starts the **rest between sets**; ticking the
  last set of an exercise starts the **rest between exercises** (Settings → Workout, 2 min to start with).
  Both have −15 / +15 / +30 / Skip. When a rest is over (while the app is open) you hear a chime — two notes
  before your next set, three before your next exercise — and the screen edge glows. The chime plays over your
  music; on iPhone it's quiet when the phone is on silent unless you turn on **Chime even on silent** (music
  apps pause while it plays — iPhone doesn't let web apps do both). A small bar above the tabs shows a
  workout in progress while you look at other screens.
- **History:** every workout with filters (dates, muscle group, exercise, template); open one to edit it,
  do it again, save it as a template, or delete it (with Undo).
- **Exercise library:** ~200 exercises named like Hevy's, plus your own; favourites, notes, rest time per
  exercise, a video link, and each exercise's history, best set, progress chart and records (Phase 4).
- **Hevy:** in Hevy go to Settings → Export & Import Data → Export Workouts, save the CSV to Files, then in
  this app choose **Import Hevy** (Workout tab) or Settings → Hevy. You'll see a preview first; workouts you
  already have are skipped, so importing again later is safe. **Export workouts (CSV)** writes the same format.

## Workout statistics and records (Phase 4, 0.5.0)

Worked out from your workouts each time you look (Hevy imports included), so editing or deleting an old workout
corrects everything at once. Nothing new is stored or synced, and the sync script doesn't change.

- **Stats** (Workout tab): choose 7 days, 30 days, 3 months, 6 months, 1 year or All time. Workouts, time,
  volume and sets for that period, compared with the same length of time before it; streaks (days in a row, and
  weeks that met your weekly goal); workouts per week or month (tap a bar for its time and volume); the
  **workout calendar** — a year of squares, brighter on days with more volume (tap one to open its workouts);
  working sets per muscle; your exercises with ↑ / ↓ arrows; and your recent personal records.
- **Each exercise's page:** a **Progress** chart over time — heaviest weight, estimated 1-rep max, volume, sets,
  reps or how often — with a sentence such as "Heaviest weight up 7% compared with the 30 days before". Tap the
  chart to read any point (Open goes to that workout). Below it, **Personal records**: heaviest, best estimated
  1-rep max, best volume, most reps at each weight, and the records you've set.
- **Personal records:** heaviest weight, most reps at a weight you've lifted before, best estimated 1-rep max
  (weight × (1 + reps ÷ 30), from sets of 12 reps or fewer), most volume for an exercise in one workout, most
  volume in a whole workout, and longest time or distance for timed and cardio exercises. Warm-ups never count;
  an exercise's first session only sets the starting point; matching your best isn't a record.
- **While you log:** a set that beats a record gets a gold trophy, a short glow and a message ("New record!").
  Turn the glow and message off in **Settings → Workout → Celebrate personal records** (the trophies stay).
  Finished workouts list their records, and History shows 🏆 with how many.
- **Main dashboard:** the Workout card shows **This month** (workouts, and volume compared with the same days of
  last month) and highlights: a record from this week, and the exercise whose volume changed most over the last
  30 days.
- Checks for the calculations: open `tools/workout-checks.html` through the preview server.

## Health (Phase 5, 0.6.0)

Workout tab → **Body → Health**, the Body weight tile on the main dashboard, or **Log weight** on the + button.

- **Weight:** log a weigh-in with its date, time and an optional note (tap one in the list to change or delete it,
  with Undo). The page shows your latest weight, the change over 7 and 30 days, a **trend** — a smoothed line
  that a single heavy or light morning barely moves — and your pace per week over the last 4 weeks (once there
  are 3 weigh-ins spread over at least a week). The chart has the same 7D … All buttons as Stats; tap it to read
  any weigh-in.
- **Weight goal:** set a target; progress counts from your weight on the day you set it, with a bar, how much is
  left, and — when you're heading the right way — roughly when you'd get there at your current pace. The goal
  line shows on the chart. Change or remove it any time (Undo).
- **Height and BMI:** add your height once; BMI = weight ÷ height², with the WHO adult ranges and the weight
  range that gives a BMI of 18.5–24.9 at your height. (BMI can't tell muscle from fat — waist and body fat are
  better guides when you lift.)
- **Measurements:** waist, chest, arms, hips, thighs and body fat %. **Add** several at once (leave the rest
  empty); each has its own page with a chart and all its entries.
- Everything syncs in the **Body measurements** tab of your Google Sheet and is in backups.
- **Apple Health weight (0.6.1, sync script version 12):** web apps can't read Apple Health, so an Apple
  Shortcut on your iPhone reads your latest weight and sends it to your sync script; the app picks it up on its
  next sync, marked "From Apple Health". Health → Apple Health → **Set it up** shows the steps, with buttons to
  copy the Web app URL and secret token, and how to run it every morning (Shortcuts → Automation → Time of Day →
  Run Immediately). A weigh-in already sent is skipped, and one you edit or delete in the app never comes back.
  Pounds are changed to kg.
- Checks for the calculations: `tools/health-checks.html` through the preview server.

## Progress photos (Phase 6, 0.7.0)

**Add progress photo** on the + button, on the Health page, on the Workout tab (Body → Photos) and right after a
workout (the "Workout saved" message and the finished workout's page).

- Take a photo or choose one from your library. Its date comes from the photo itself (you can change it), and it's
  labelled with your latest weigh-in (up to 14 days before), that day's workout and its muscle groups. Add a pose
  (Front / Side / Back) and a note if you like.
- **Where photos live:** the moment you save, the photo is on this device (a sharp copy of about 1 MB, up to
  2048 px, plus a small thumbnail). With sync on, the copy and the **full original** go to a **Life Dashboard
  Photos** folder in your Google Drive; then the original is removed from the device (Settings → Workout → Keep
  full photo originals on this device keeps it). Your other devices download the copy, so every photo works
  offline everywhere. Nothing is lost if you're offline — it uploads later.
- **Gallery** (Workout → Body → Photos): Grid (by month), Calendar (a month with each day's photo) and Timeline
  (with weight change since the photo before); filter by pose, or jump to a date. A photo's page shows its weight
  and workout, Edit (date, pose, note), Full original in Google Drive, Compare, and Delete.
- **Compare:** two photos side by side, or one over the other with a **slider** you drag across; it says how many
  days apart they are and the weight change. Starts with your oldest and newest photo of the same pose.
- **Deleting** removes the photo on all devices and moves its Drive files to the **Drive trash** (30 days); Undo
  brings them back. The app can only reach files in its own photos folder.
- **Profile picture:** its full original goes to the same Drive folder; the small one stays in your profile.
- Needs **sync script version 13**, and Google Drive permission once (in Apps Script: choose **setup** → **Run** →
  allow). Photo details sync in a **Progress photos** tab and are in backups; the images are in Drive.
- Checks: `tools/photos-checks.html`; the script's Drive part is in `tools/sync-test`.

## Focus timer and habits (To Do tab, 0.4.5–0.4.6)

- **Focus** (the Focus button in To Do, the + button, or a task's quick menu): 25 minutes of focus, a 5-minute
  break, a 15-minute break after every 4 — all adjustable in Settings → Focus and habits. Pick a task and its
  focus minutes are added to it. Pause, ±5 min, skip or stop; a bar above the tabs shows the countdown on other
  screens. A chime plays at the end (while the app is open); breaks can start by themselves. Totals today and
  this week, by category; a Focus tile on the dashboard.
- **Habits**: a card at the top of To Do with today's habits (Morning, Work, Evening or your own groups). Every
  day, chosen days or N times a week. Tick to log; streaks, the last 7 days, and a month you can fill in for past
  days (tap a habit). Pause or delete; drag to reorder on the Habits page. "Log habit" on the + button; a Habits
  tile and ticks on the dashboard's To Do card. Use a repeating task for things with a time or reminder, and a
  habit for things you want a streak on. Either turns into the other: a habit's sheet → **Turn into a repeating task**
  (the habit is paused, its history kept); a task's sheet → **Turn into a habit** (the task goes to Recently deleted).
- Both sync (Focus sessions, Habits and Habit log tabs) and are in backups. Turn either off in Settings.

## Clinical tools (Neurology tab, 0.11.0)

**Neurology → Clinical tools** has six pages:

- **Score calculators:** NIHSS, ASPECTS, ABCD², thrombolysis dose (alteplase and tenecteplase by weight), ICH
  score, ICH volume (ABC/2), Hunt & Hess, WFNS, modified Fisher, GCS, mRS, CHA₂DS₂-VASc, HAS-BLED and
  Spetzler–Martin. Tap an answer for each item; the score and its meaning stay in view at the bottom, with
  **Copy** (one line for your notes) and **Clear**. Answers are kept while the app is open and never saved or
  synced. Each scale names its source — always check against the original and your hospital's protocol.
- **Guidelines:** a title, topic, link, PDF (up to 25 MB) and notes, grouped by topic, with a search box. A PDF
  opens inside the app, even offline, with **Share** to send it to Files or Books on iPhone. PDFs are copied to a
  **Life Dashboard Guidelines** folder in your Google Drive and downloaded by your other devices; a deleted or
  replaced PDF goes to the Drive trash (30 days).
- **Cases:** your teaching cases — title, date, diagnosis, tags, the case and what you learned — newest first,
  with search and tag filters. **Leave out names, hospital numbers and birthdays**: cases sync to the Cases tab
  of your Google Sheet and go into backup files.
- **Neuro Pad** (0.11.39): your Neurology images — scans, diagrams, slides, the whiteboard — each in one
  **category** (like a folder) and with as many **tags** as you like; you make both yourself, with a colour each
  (**Labels**, or **+ Category / + Tag** right where you need one). Add as many images as you like at once (**Add**,
  drag them onto the page, or paste with ⌘V), filter by category and tags, search, and **Select** several to change
  their category or tags or delete them together. One image opens big, with Previous/Next (swipe or ←/→), zoom
  (pinch, double-tap, ⌘ + scroll), **Full quality**, **Share** and **Save a copy**. Storage: the full original goes
  to a **Life Dashboard Neuro Pad** folder in your Google Drive, and every device keeps a sharp copy (≤ 2048 px,
  about 1 MB) so they open offline; the original is fetched from Drive when you ask for full quality. A deleted
  image goes to the Drive trash (30 days). Images and labels sync through the **Neuro Pad** and **Neuro Pad
  labels** tabs (sync script 21). Leave out patient names and faces — images go to your Drive and Sheet.
- **Ocular Motor Atlas** (0.11.10): 45 eye movement, pupil and visual pathway lesions, each with its exact
  location on a schematic section, a live eye simulator (lesion side, voluntary gaze or doll's head, nine
  positions of gaze), visual field charts, nerve pathways, a nystagmus table and a case quiz. It's one
  self-contained page (`js/modules/clinical/ocular-motor-atlas.html`) shown in a frame that grows to the height of
  the page inside it (0.11.17), so the whole tool scrolls with the app; saved for offline use,
  following the app's light or dark setting. It stores nothing except the last lesion side you picked.
- **Cerebellar Pathways** (0.11.11): six traced cerebellar circuits (where each crosses and which peduncle it
  uses), 14 lesions with their exact location and which side of the body is ataxic, peduncles, functional zones,
  the cortical microcircuit, blood supply, a bedside exam guide and a case quiz
  (`js/modules/clinical/cerebellar-pathways.html`, shown and cached the same way).
- **Neuro Localizer** (0.11.12–0.11.16): draw a lesion on 24 schematic slices (axial at the vertex, corona radiata, basal
  ganglia and midbrain/temporal level; anterior, mid-thalamic and posterior coronal; midline and parasagittal, with a
  Right/Left hemisphere switch for the parasagittal view; posterior fossa;
  nine brainstem levels; and five spinal cord levels from C2 to the conus). **Built-in MRI** (0.11.19, the default view):
  every brain and brainstem slice shows a matching cut of the MNI152 template (ICBM 2009a nonlinear symmetric) with the
  atlas as outlines on top; **Drawing** switches back to the coloured diagram (the choice is remembered). The 20 images are
  in `js/modules/clinical/mri/` (about 330 KB, cached for offline use); spinal levels have no template image. Template
  copyright © 1993–2009 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University,
  credited in the page footer as its licence requires. 0.11.20: the basal ganglia slice (z 10, at the genu and splenium)
  and the three coronal slices (y +2 at the anterior commissure, y −13 at the mid-thalamus, y −40 at the splenium) are
  redrawn from the template itself — true brain outline, cortex and white-matter boundaries, and every nucleus, capsule
  limb, ventricle and territory placed on the real anatomy, with no stretching. 0.11.21: the vertex (z 50), corona
  radiata (z 22), midbrain (z −12), midline sagittal and parasagittal (x 22) slices are redrawn the same way; cortical
  areas are now bounded by the real sulci (precentral, central, postcentral, cingulate, parieto-occipital, calcarine)
  instead of angle wedges. 0.11.22: the posterior fossa slice (z −28) is redrawn from the template (pons, fourth
  ventricle, peduncles, dentate, nodulus, vermis), the midline brainstem is corrected, and labels sit inside the visible
  part of their structure and never overlap. The tool frame no longer shows its title as a hover tooltip. 0.11.23: each
  of the nine brainstem levels is fitted to the real brainstem: its outline is traced on the template (crura and
  interpeduncular fossa, fourth-ventricle floor, olives, obex) and the drawing is bent onto it by a thin-plate spline
  (`localizer-bswarp.js`, generated), so nuclei, tracts, territories and example lesions follow the image while the MRI
  itself is not distorted. 0.11.24: brainstem outlines are traced at the real tissue edge (the steepest fall in signal
  along rays from the centre, not a fixed threshold, so the averaged CSF ring is left out), past the aqueduct so the
  tectum stays in, and capped where the brainstem merges with the cerebellum; slices now open with no example lesion.
  0.11.25: structure names in the report are buttons. A click fills that structure on the image (the rest dims, the
  same pathway elsewhere on the slice is dashed) and opens a card with its function, deficits and the whole course of
  its pathway from the reference tracts, with the current step marked; chips jump to every other slice where the same
  pathway is mapped, keeping the side (for example the corticospinal tract from the vertex to the sacral cord).
  **Own scan** (0.11.18): load your own
  scan under the drawing (uncompressed DICOM, a whole series to scroll through, PNG or JPG; drag in or paste a screenshot),
  switch the atlas to outline, and line it up (drag, zoom, rotate, flip; window/level). Each slice keeps its own
  alignment; scans stay in the page and are never uploaded, saved, synced or backed up
  (0.11.13: the brainstem has nine detailed levels, including the pontomedullary junction and the obex, with
  territories in the anteromedial, anterolateral, lateral and posterior groups) and it lists the structures and tracts hit, the expected deficits with their side, matching syndromes and the arterial
  branch involved (for example the recurrent artery of Heubner or the short circumferential branches of the basilar
  artery). Reference tabs cover tracts, cortical syndromes, thalamus and hypothalamus, autonomic pathways, arteries and
  brainstem syndromes. `neuro-localizer.html` loads `localizer-slices.js`, `localizer-cerebrum.js`, `localizer-brainstem.js`, `localizer-spine.js` and `localizer-ref.js` from the same folder.

- **Seizure Semiology** (0.11.26, `#/neurology/seizures`): the localizer's brain slices and MRI, for epilepsy. *Lesion →
  seizure*: paint a lesion and each seizure-onset zone it touches is listed with its aura, ictal and postictal signs,
  lateralizing clues, spread, pearls and typical lesions, sided to the lesion (language dominance can be set).
  *Seizure → region*: tick the semiology seen (auras, motor signs, automatisms, postictal signs, with the side for
  one-sided signs); onset zones are ranked, the hemisphere is inferred from lateralizing signs, and the likely regions
  glow on the slice. Tabs list the 16 onset zones, the common focal seizure patterns (after Adams and Victor) and
  lateralizing signs. `seizure-semiology.html` loads `localizer-slices.js`, `localizer-cerebrum.js` and `seizure-data.js`.

- **Tract Atlas** (0.11.27, `#/neurology/tracts`): 41 pathways in nine groups (motor, sensory, cerebellar, eye
  movements, visual, basal ganglia, limbic, association and commissural, autonomic), each traced with moving dashes on
  one of five schematics (front view of the neuraxis from cortex to sacral cord, visual pathway from above, lateral and
  medial hemisphere, and the cerebellar drawing). Numbered steps match the route, the crossing is marked, and each
  tract lists what it carries and what a lesion does; an All tracts table can be filtered. The six cerebellar circuits
  appear as their own group (the Cerebellar Pathways tool keeps its lesion atlas, bedside exam and quiz).
  0.11.28: 68 pathways in 14 groups. Added cranial nerve nuclei (corticobulbar to V, VII, IX–X, XII and XI with
  upper versus lower motor neuron patterns), frontal–subcortical circuits (motor, oculomotor, dorsolateral prefrontal,
  orbitofrontal, anterior cingulate) on a loop diagram, language (repetition loop, transcortical sensory and motor
  routes, naming), reading and writing (reading aloud, comprehension, writing, alexia without agraphia), praxis and
  parietal (ideomotor, ideational, constructional, dressing, neglect network, stereognosis and graphesthesia,
  calculation and Gerstmann) on left and right lateral views, and the dorsal and ventral visual streams. New tabs:
  Aphasias (fluency, comprehension, repetition, naming, lesion) and Cortical signs, each row linked to its pathway.
  0.11.29: the Cerebellar Pathways card is no longer listed under Clinical tools; its circuits are the Cerebellar
  group here, and `#/neurology/cerebellum` still opens the full page.
  0.11.30: the five frontal–subcortical circuits are drawn on one integrated figure (lateral and medial cortex above,
  one shared basal ganglia and thalamus below, each circuit's territory coloured in every nucleus) with direct,
  indirect and hyperdirect pathways; the visual word form area is marked on the ventral surface.
  0.11.31: reviewed against Brazis (Localization in Clinical Neurology 6e), Adams and Victor (12e) and Afifi
  (Functional Neuroanatomy). New Cranial nerve exits group: each nerve traced on a ventral brainstem view from its
  nucleus through its fascicle to its exit (interpeduncular fossa, dorsal midbrain, lateral mid pons, pontomedullary
  sulcus, cerebellopontine angle, postolivary and preolivary sulci, lateral cervical cord). Corrections include the
  corticospinal crossing fraction, reticulospinal laterality, trigeminal touch projections, accessory nerve
  supranuclear control, vertical gaze crossings, the caudal lateral medullary pattern, conduction and transcortical
  aphasia sites, apraxia definitions and seizure semiology details; review log kept outside the repo.
  0.11.32: Tract Atlas drawings checked so every structure sits inside its outline. The lateral view's lower
  temporo-occipital margin is fuller, with V4, fusiform gyrus and the visual word form area inside it; the medial view
  shows the medial temporal lobe, so the hippocampus and parahippocampal gyrus sit inside it. The neuraxis drawing
  bridges the hemispheres with the corpus callosum and septum. The rostral medulla widens at the inferior
  cerebellar peduncle, where the cochlear and vestibular nuclei now sit.

- **EEG Study Guide** (0.11.33, `#/neurology/eeg`): a zero-to-hero course, adults first, on its own Clinical tools
  card next to Seizure Semiology. Ten levels (orientation and the 10–20 system, montages and localization, the normal
  awake adult, normal sleep, artifacts, benign variants, abnormal non-epileptiform patterns, epileptiform discharges,
  seizures and status, ICU EEG and coma), each with goals, teaching tables, pearls and traps, EEG tracings and a
  level-up quiz (80% clears it). The 38 tracings are simulated in the page: potentials are built at each 10–20
  electrode and every montage (double banana, transverse, ear reference, average) is computed from them, so phase
  reversals, fields, ear-reference contamination and artifacts behave as on a real recording. Each tracing has
  sensitivity, old/new electrode names (T3/T7), page arrows for 20-second records, an EKG channel and Show markings
  (hidden until you ask, so you spot the finding first). Level 10 is 19 adult cases (read the unmarked EEG, answer two
  questions, then markings and teaching points open); acing 12 gives the EEG Hero rank. A Path tab shows rank,
  progress and an 8-week study plan; a Cheat sheet tab has the numbers, rules, overcall list and report structure.
  Progress is saved on the device only (not synced or backed up). `eeg-guide.html` loads `eeg-sim.js` (simulator and
  the patterns) and `eeg-data.js` (levels, quizzes, cases).

- **EEG case library** (0.11.34, `#/neurology/eeg`, **100 cases** tab): 100 high-yield adult cases, mostly
  pathologic, in five tiers of 20: 1 Spot it (one clear abnormality), 2 Localize it (phase reversals, end of the
  chain, the ear-reference trap, the flat channel), 3 Name it (ACNS terms: LPDs, GPDs, BIPDs, LRDA, GRDA, plus
  features, SIRPIDs, BIRDs, continuity, reactivity), 4 Seizure or not (evolution, the ictal–interictal continuum,
  Salzburg, benzodiazepine trial, ictal asystole, functional seizures, syncope, artifacts) and 5 Hero (post-arrest
  prognosis, alpha and spindle coma, CJD, SSPE, extreme delta brush, PRES, drug and metabolic causes). Each case has
  a stem, a simulated tracing, two questions and a teaching point. **Where to look** draws gold dashed boxes on the
  channels and seconds that matter (and lists them under the tracing) without giving the answer; after answering,
  blue labels name each finding and the Look for text opens. Acing 16 of 20 clears a tier; progress shows on the
  Path tab. Tracings come from adjustable pattern families (site, side, rate, shape, plus features, evolution) in
  `eeg-library.js`, which also holds the cases. Marking labels now step down instead of overlapping.

- **EEG pattern guide on the electrode map** (0.11.58, Level 0): pattern names in the electrode notes (wicket spikes,
  RMTD, temporal discharges, mu, spindles, posterior dominant rhythm, POSTS, lambda waves, vertex waves, K-complexes,
  blinks, lateral eye movements) are now underlined buttons, and a "Show a pattern" chip row lists all 12. Choosing one
  fills its maximum electrodes and rings its field on the head in a colour by kind (green normal, gold benign variant,
  red abnormal, purple artifact), shows a card (where, when, looks like, polarity, how to tell it apart, link to its
  level) and draws the tracing below with markings already on. Tapping an electrode or "Back to electrodes" returns.
  Data is the `PAT` table in `eeg-guide.html`. Level 0 also gains a **Named waves** section under Frequency bands:
  14 small drawings grouped as rhythms (PDR, mu, spindles, RMTD, wicket spikes), normal transients (vertex waves,
  K-complexes, POSTS, lambda), abnormal shapes (spike, sharp wave, spike-and-wave) and eye artifacts (blink, lateral
  eye movement), each with its frequency or duration, place and state; tapping one opens it on the head map and its
  tracing (`WAVES` in `eeg-guide.html`). Two new Level 0 quiz questions (mu, lambda).
  **Reading the display** is now a beginner explorer: a summary table (standard, range you'll use, why it matters)
  and five tabs (sensitivity, time per page, low-frequency filter, high-frequency filter, notch), each explaining what
  the setting is, why it matters, what you see and what to watch for when you turn it up or down, why you would change
  it and how far is safe (`DISPLAY` in `eeg-data.js`). Each tab loads its own demo tracing (`labsens`, `labtime`,
  `lablff`, `labhff`, `labnotch` in `eeg-sim.js`) with live controls for sensitivity, seconds per page (5/10/20),
  low filter (0.3–5 Hz), high filter (15 Hz–off), notch and a Standard settings reset; the setting being taught is
  ringed in gold. The simulator applies display filters like an EEG machine (1st-order low filter, 2nd-order high
  filter, 60 Hz notch) only when asked. **The polarity rule** gains an interactive picture: one channel with two
  voltage sliders (input 1 − input 2, which way the pen goes) and a five-electrode chain (Fp1–F7–T7–P7–O1) where you
  move a negative or positive discharge and watch phase reversal, the flat channel and the end-of-chain rule. Three
  more Level 0 quiz questions (sensitivity, low filter, polarity arithmetic).
  Level 1 opens with **What a montage is** in plain words: a bipolar-versus-referential table (what each line
  compares, a stair/floor analogy, where the maximum is, best for, watch out for) and a **montage explorer**
  (`{montage:true}`, `MINFO` in `eeg-guide.html`): Double banana, Transverse, Ear reference or Average draws how that
  montage is wired on the head (chains, lines to each ear, or lines to an average box), explains it, and switches the
  left temporal spike tracing below to the same montage with markings on, describing what that spike does there.
  The tracing's own montage buttons keep the explorer in step.
  **Phase reversal** is rewritten step by step: each electrode is used twice in a chain, a worked example (spike at
  F7: Fp1–F7 = (−19) − (−100) = +81 µV, pen down; F7–T7 = −81 µV, pen up), toward = negative and away = positive,
  the hands-on chain from Level 0 (`{chain:true}`, `polChainHTML`), and four plain steps for finding it on a real page.
  Tables with three or fewer columns now wrap to fit phone screens instead of scrolling sideways.
  Every tracing now has a **How to read this** button: numbered gold badges on the page (channel name, chains with
  gold brackets and name tags, 1-second time lines, scale bar, EKG, technologist's notes, settings) and a numbered
  plain-language legend under it (`guide` option in `SIM.draw`; group names in `MONTAGES[...].gl`). The left anterior
  temporal spike (`ats`) is now centred on F7 so the double banana shows one clean pair (Fp1–F7 +95 µV down, F7–T7
  −76 µV up), with line-by-line labels placed just after each spike and montage-specific labels in the other
  montages (marks accept `ch` exact channel pairs, `mont` montage filters and `after` label placement). Its Look for /
  Why it matters / Try this text is rewritten in plain words.

- **Neurosurgery Essentials** (0.11.61, `#/neurology/neurosurgery`): a five-level course for the neurology resident,
  built like the EEG Study Guide (Path, Levels, Cases, Cheat sheet; 80% on a level-up check clears a level; all
  levels stay open).
  Level 1, Foundations: scalp-to-cortex layers and where each bleed sits, CSF flow and obstructive versus
  communicating hydrocephalus, vascular territories, spine levels and roots, Monro–Kellie, CPP and autoregulation,
  herniation syndromes, GCS and FOUR score, and a five-step CT head read with Marshall classes.
  Level 2, Neurosurgical emergencies: the Canadian CT Head Rule, BTF surgical criteria for traumatic mass lesions,
  diffuse axonal injury, chronic subdural hematoma, drugs in TBI, the SIBICC tiered ICP ladder with DECRA, RESCUEicp,
  Eurotherm and BEST-TRIP, acute hydrocephalus, cord compression, cauda equina syndrome, NEXUS and the Canadian
  C-spine Rule, ASIA grades and incomplete cord syndromes.
  Level 3, Cerebrovascular neurosurgery: aneurysmal SAH (Ottawa rule, Hunt–Hess, WFNS, modified Fisher, a day-by-day
  timeline, nimodipine, DCI, clipping versus coiling), ICH surgery (ICH score, cerebellar ICH, STICH to ENRICH and
  SWITCH), hemicraniectomy for malignant MCA infarction, AVMs (Spetzler–Martin, ARUBA), cavernomas, moyamoya.
  Level 4, Tumours, CSF, spine and functional: biopsy versus resection, steroids before biopsy, pituitary apoplexy, NPH,
  shunts and shunt failure (drawing), ETV, IIH, degenerative cervical myelopathy (mJOA), radiculopathy, Chiari I,
  epilepsy surgery (resection, LITT, VNS, RNS), DBS, trigeminal neuralgia procedures, Seddon and Sunderland.
  Level 5, Perioperative and consult mastery: EVD and ICP monitor care with the ICP waveform (drawing), post-operative
  complications, SIADH versus salt wasting versus DI, antithrombotic reversal and restart, VTE prophylaxis timing,
  brain death (2023 consensus), and three integrated cases that combine the levels.
  Each level has objectives, modules, pearls and pitfalls, red "Call neurosurgery now" and blue "What to do while
  waiting" boxes, gold "Where resources are limited" notes, a landmark trials table, cases that open one step at a
  time (a step's question must be answered before the next opens), a level-up check, a list of items still to verify
  and references. A gold VERIFY tag marks any figure still to be checked. Diagrams are drawn for the page
  (`nsx-figs.js`); dashed boxes mark where your own de-identified images go. `nsx-guide.html` loads `nsx-data.js`
  (ranks, plan, level slots), `nsx-figs.js` and one file per level (`nsx-l1.js` to `nsx-l5.js`). Progress is saved on
  the device only.

- **Mechanical Ventilation** (0.11.62, `#/neurology/mechvent`): an eleven-tier path, Tier 0 to Tier 10, built on the
  Neurophysiology Path engine (Path ladder, lessons, Numbers to Know, flashcards with spaced repetition, a practice
  quiz and a 20-question Mastery Quiz at 80% that unlocks the next tier, Quiz Bee rounds, a Progress tab with export
  and a VERIFY list).
  Tier 0 why ventilate (physiology, oxygenation vs ventilation, ABG and compensation rules, indications, NIV first);
  Tier 1 the machine and the airway (circuit, humidification, ETT size/depth/cuff, the screen, alarm limits,
  capnography, the first ten minutes); Tier 2 core settings (PBW and V<sub>T</sub>, rate, FiO₂ targets, PEEP, flow, T<sub>I</sub> and
  I:E, trigger/rise/ETS, initial orders by scenario); Tier 3 modes (trigger/target/cycle, AC-VC, AC-PC, PRVC, SIMV,
  PS, CPAP, NIV and HFNC with ROX, brand names); Tier 4 pressures and mechanics (equation of motion, peak vs plateau,
  compliance, resistance, driving pressure, auto-PEEP and time constants, mean airway pressure); Tier 5 waveforms and
  loops; Tier 6 adjusting to the blood gas (rate formula, ARDSNet pH and plateau rules, PEEP/FiO₂ tables, P/F, S/F,
  OI, worked examples); Tier 7 alarms and troubleshooting (DOPES, high/low pressure, desaturation, hypotension,
  tension pneumothorax, every asynchrony with its fix); Tier 8 disease-specific (ARDS bundle and rescue therapies with
  the trials, asthma/COPD, brain injury and neuromuscular failure, metabolic acidosis, LV/RV failure, obesity,
  pregnancy, BPF, unilateral disease); Tier 9 liberation (SAT/SBT, RSBI, extubation, cuff leak, post-extubation
  support, failure to wean, tracheostomy, VAP bundle); Tier 10 advanced (APRV, oesophageal pressure, PEEP
  titration, P0.1 and Pocc, mechanical power, NAVA/PAV+, ECCO₂R/ECMO, a name-that-waveform gallery, eight cases).
  Every waveform is computed from a single-compartment lung model (`mv-svg.js`: Paw + Pmus = PEEP + V/C + R × flow,
  with patient effort, triggering, cycling, leak, flow limitation and oesophageal pressure), so asynchronies and
  auto-PEEP emerge from the physics rather than being drawn by hand. The **Simulator** tab drives the same model with
  sliders (7 modes, 12 patient presets, a mystery-patient mode) and shows Ppeak, Pplat, driving pressure, auto-PEEP,
  V<sub>T</sub>/kg, V̇E, I:E, compliance, resistance, time constant and mechanical power with alarm flags, plus waveforms
  and P–V/F–V loops. The **Calculators** tab has 14 bedside formulas (PBW, PaCO₂ rate, P/F and A–a, mechanics,
  mechanical power, RSBI, OI, Winter's, dead space, time constant, mean airway pressure, ROX, O₂ delivery, cylinder
  duration). `mechvent.html` loads `mv-svg.js` and `mv-L0.js` to `mv-L10.js`. Progress is saved on the device only.

- **Medical diseases: Hyponatremia** (0.11.76, `#/neurology/hyponatremia`): a new **Medical diseases** section on the
  Neurology tab, starting with a complete hyponatremia guide for the doctor who is not an internist. **Manage a patient**
  takes the sodium, glucose, osmolality, urea, K, symptoms, onset, weight, ODS risk factors, urine osmolality/Na/K, urine
  output, volume, diuretics, kidney, TSH/cortisol, uric acid and the neuro and medical context, and writes the plan:
  tonicity (pseudo-, hypertonic, hypotonic), urgency (3% NaCl bolus in mL by weight), the 24 h and 48 h ceilings (8/16 if
  high risk, else 10/18), the most likely cause with alternatives, a **SIADH / cerebral salt wasting / diabetes insipidus**
  criteria check, tests to send, cause-specific orders, monitoring, the overcorrection rescue and when to call for help
  (Copy plan, Print, start the tracker). Also: the European diagnostic algorithm as a flowchart with the SIADH criteria,
  a SIADH-CSW-DI page (comparison table, quick sorter, SAH, TBI, pituitary triphasic response, meningitis/LGI1, IVIG,
  desmopressin), treatment by cause with a dose table, safety and monitoring, nine calculators (corrected Na, osmolality
  and gaps, Adrogué–Madias, 3% bolus, Furst ratio, electrolyte-free water clearance, fractional excretions, solute and
  urine volume, making ~3% NaCl), a **Na tracker** (logs values, checks rolling 24/48 h rises, chart), nine cases and an
  Evidence page (literature checked December 2026: European 2014 and US 2013 guidance, SALSA, Seethapathy 2023, Ayus 2025,
  empagliflozin, urea, tolvaptan limits, AHA/ASA and NCS 2023 SAH guidelines, the 2025 pituitary fluid-restriction RCT).
  `medicine/hyponatremia.html` loads `hypona-content.js` and `hypona-app.js`. Inputs and the tracker are saved on the
  device only (`hypona-guide-v1`), with no patient identifiers.

- **Lab normal values** (0.11.75, the ruler button in the floating menu on a ward list or a patient's page): the normal range of each lab test by group (CBC, electrolytes, ABG, CSF…), with a search box (the ABG group includes the P/F ratio). It opens on top of the patient's page. **Edit** lets you change, add or delete tests and groups; it saves as you type and syncs as one record in the settings store (`lab-normals`), with no sync script update. Defaults are common adult ranges in SI units.
- **Refer back / New referral** (0.11.74, a patient's page → **Referral**): the Today / Today + yesterday choice is
  gone from the Referral (the Rounds report keeps it). Instead pick **Refer back** or **New referral**. Refer back adds
  the patient's **History** and **Baseline PE during Admission** (the History & admitting PE box, columns P and Q) under the
  diagnosis; New referral is the referral as before. In both, the **Endorsement** column comes under **S>** and the events
  (and services) under **O>** — choose the Endorsement column in Report setup (a column headed "Endorsement" is found by
  itself). The choice is remembered while the app is open.

- **Date of admission on the patient page** (0.11.73, Ward Patients → a patient): beside the name, a **DOA** date box
  and the **hospital day** (HD 1 is the day of admission). The date is read from a `DOA: 09/26/2026` line
  (month/day/year) in the patient's boxes, Diagnosis first. Picking a date rewrites that line in the logsheet, or adds
  `DOA: …` at the top of Diagnosis if there isn't one, so it shows on every device and to the team. It saves once the
  date has settled (or when you leave the box). Hidden while customizing, and for rows without a hospital number.

- **Hospital day** (0.11.72, `#/neurology/scores/hospday`, Score calculators → Ward): pick the date of admission and
  it shows today's hospital day (admission day is HD 1), days since admission, and when the next of HD 7, 14, 21 and
  30 falls. An optional "As of" date counts to another day instead of today. Copy gives "Hospital day HD n — Admitted …".

- **Ward list shortcuts** (0.11.71, `#/neurology/list/<id>`): on a ward list, three small buttons sit above the
  chime clock in the lower right corner, one tap each to **Score calculators**, **Neuro Pad** and **Cases**. Back
  returns to the list. Also: while the labs are in **Grid**, the Diagnosis tile moves up to sit just above them at the
  same full width (only while viewing; Customize shows it in its own column).

- **Standard section views** (0.11.70, `#/neurology/tracts`, **3D model** tab): a "Standard views" panel cuts the
  model with a clipping plane at the classic teaching planes: the diencephalon in **midsagittal**, the thalamic nuclei
  in **axial** and **coronal**, and the hypothalamic nuclei in **sagittal** and **coronal**. Each view shows only the
  structures that matter for it, frames them, and labels every nucleus the cut passes through. A slider moves the
  slice in 1 mm steps (shown as mm from the midline, MNI z, or mm behind the anterior commissure), and a short note
  says what to look for. The cut faces are painted solid. Picking a pathway or "Back to free 3D" leaves the section.

- **Thalamus from a histology atlas** (0.11.69, `#/neurology/tracts`, **3D model** tab): the thalamus is now built
  from the Julich-Brain Cytoarchitectonic Atlas v3.1 (post-mortem histology, CC BY-NC-SA 4.0) instead of the
  diffusion-MRI clustering, so the nuclei match the textbook: anterior, mediodorsal, midline, lateral dorsal, lateral
  posterior, pulvinar, VA, VL, VPL, VPM, centromedian, intralaminar, posterior complex, reticular (see-through), and the
  lateral and medial geniculate bodies. The 31 Julich subnuclei are grouped into these 16 by winner-take-all on their
  probability maps. Pathway routes now stop at the matching nucleus (LGN, MGN, VPM, CM, reticular included). The
  hypothalamus stays on the Neudorfer MRI atlas. Rebuild with `tools/build-diencephalon-meshes.py`.

- **Pathways in 3D** (0.11.68, `#/neurology/tracts`, **3D model** tab): all 23 thalamic and hypothalamic pathways
  are traced through the model as tubes, from source to target, on the left side (cerebellar and trigeminal inputs
  start on the right and cross; crossings are red rings). Moving dots show the direction, thin tubes are the
  secondary connections, and labels name each station. Pick one from "Trace a pathway", or show all at once; the
  camera frames the whole route. "See it in 3D" on any thalamus or hypothalamus tract opens it traced. Routes are in
  `diencephalon-3d/routes.js` (MNI coordinates, schematic courses through the real structures).

- **3D thalamus and hypothalamus** (0.11.67, `#/neurology/tracts`, **3D model** tab): a model you can turn, with
  the 7 thalamic subparts per side, 13 hypothalamic nuclei, the mammillary bodies, fornix, mammillothalamic tract,
  anterior commissure and nearby nuclei (STN, SN, red nucleus, BNST, nucleus basalis), inside a faint brain outline
  with the ventricles. Camera presets, show/hide groups, one side only, a slider to spread the nuclei apart; tap a
  structure to name it and jump to its pathway. Each thalamus/hypothalamus tract has a "See it in 3D" link. Meshes
  were made from MRI atlases in MNI space: thalamic nuclei (Najdenovska et al. 2018, CC BY-SA 4.0), hypothalamic
  region (Neudorfer et al. 2020, CC BY 4.0), brain and ventricles (MNI ICBM152 2009a). three.js r160 is vendored in
  `js/vendor/three/` (MIT) so it works offline.

- **Tract Atlas: thalamus and hypothalamus** (0.11.66, `#/neurology/tracts`): two new groups, each on its own
  drawing. **Thalamus** (12): anterior (mammillothalamic tract), mediodorsal, lateral dorsal, VA (ansa and lenticular
  fasciculus), VL (cerebellothalamic), VPL, VPM (taste), MGN (auditory radiation), LGN (optic radiation), pulvinar and
  LP, intralaminar (CM–Pf) and the reticular nucleus — inputs, cortical targets and lesion syndromes. **Hypothalamus**
  (11): fornix, mammillothalamic and mammillotegmental tracts, stria terminalis, medial forebrain bundle, dorsal
  longitudinal fasciculus, hypothalamospinal tract, supraopticohypophyseal and tuberoinfundibular tracts,
  retinohypothalamic tract, orexin projections and the VLPO sleep pathway. 101 pathways in 17 groups.

- **Sleep time calculator** (0.11.65, `#/neurology/scores/sleeptime`): for sleep studies — total sleep time from
  lights off/on, sleep onset, final awakening and WASO, or from the minutes in N1, N2, N3 and REM (both to cross-check),
  with sleep efficiency, sleep onset latency, stage percentages and REM latency. Times can cross midnight.

- **Fluids and kidneys calculators** (0.11.64, `#/neurology/scores`): **Free water flushing** (free water deficit
  for hypernatraemia, split into enteral flushes every 4, 6 or 8 hours over 48–72 hours, kept to 10 mmol/L a day, with
  the D5W rate), **Sodium deficit** (mmol and mL of 2%, 3% or 5% saline, Adrogué–Madias rise per litre, 8–10 mmol/L
  limit) and **eGFR** (CKD-EPI 2021 with stage, plus Cockcroft–Gault clearance when a weight is given; creatinine in
  mg/dL or µmol/L).

- **NIHSS Tutorial** (0.11.63, `#/neurology/nihss`): how to score each NIH Stroke Scale item and the cases the score
  card leaves out. **Items** (each item's method, scale and hard-case rulings), **What if…** (30 filterable questions:
  nystagmus, gaze preference with and without doll's eyes, coma, non-following motor testing, 3 vs 4, mute, aphasia
  severity, Broca and Wernicke, hemianopia, quadrantanopia, bitemporal, sensory in a plegic globally aphasic patient,
  intubated, amputee), **Visual fields** (nine drawn field patterns with their item 3 score), **Aphasia** (a 1/2/3
  decision tree and a table by syndrome), **Special patients** (how every item changes in coma, aphasia, intubation,
  blindness and amputation; what the NIHSS misses) and **Practice** (six patients to score item by item, with
  reasoning). `nihss-guide.html` is self-contained.

Guidelines and cases sync through the **Guidelines** and **Cases** tabs (sync script version 20), are in
backups, and show up in search everywhere.

## Referrals (Neurology tab, 0.4.4.3)

**Neurology → Referrals** shows the patients referred to your service, from your **referral census** (a Google
Sheet), two-way. Link it once on each device (**Link referral census**), then tick which column holds each thing
in **Census columns** — at first B Status, E Location, I Name, J Hospital number, K Last rounds, L Next rounds,
M Diagnosis (Waiting for and Notes are optional). Needs sync script version 9.

- **Patients (the deck):** active patients, grouped by next rounds day (overdue first) or by location, each with
  status, location, diagnosis and last rounds. **Inactive** patients (status "Inactive") are in a table below:
  change a status to Active or For rounds — there, in a patient's sheet, or in the census — and they're back in
  the deck.
- **Calendar:** this week and next, names on their next rounds day. **Drag a name to another day** (on iPhone:
  touch and hold, then drag) — the new day is saved to the census as a date; drop on **No day set** to clear it.
- **A patient's sheet:** status, next rounds (Today, Tomorrow, In 2 or 3 days, Next week or a date), **Seen
  today** (Last rounds), location, diagnosis, and Waiting for / Notes if the census has columns for them.
- Changes go straight to the census. What you enter in the app always wins: it replaces whatever the cell holds,
  even if someone changed it meanwhile (patient lists too, since 0.6.2). Several changes are saved together, and
  if Google is slow the app simply tries again — it doesn't set the change aside.
  The app never writes to the name or hospital number columns, or to columns it doesn't use.
- **Add** keeps a patient who isn't in the census in the app (synced to your devices through the Referrals tab of
  your Life Dashboard sheet, never in backups).

## Ward census: patient lists (Neurology tab, Phase 2)

**Neurology** shows your patient lists — **Ward Patients** first — each a ward logsheet (a Google Sheet, or one
of its tabs) shown as a rounds list.

- **Lists:** **New list** adds another (for example ICU or Referrals); each list's **⋯** renames it, moves it
  up or down, or deletes it (on all your devices — the logsheet isn't touched). Each list has its own logsheet,
  columns, rounds and history. List names and columns sync between your devices (sync script version 7, the
  **Ward lists** tab); logsheet links and patients never do.
- **Logsheet layout:** patients from row 2: **A** Name, **B** Hospital Number, then the list's columns — at
  first **C** Laboratory Results and **D** Recommendations. Rows without a name are ignored; the hospital number
  identifies each patient. A logsheet laid out differently (for example a checkbox for another script in A, the
  name in B, the number in C and rounds in F–H): **Columns → Where things are** chooses the name, hospital
  number, rounds and priority columns (script version 8).
- **Columns** (on the list, or ⋯ → Columns): rename any heading — in the app only, the logsheet's own headings
  stay as they are (on the Mac, clicking a table heading renames it too); **Add column** — a new column after all
  the others (H at the earliest, heading written in row 1) or one the logsheet already has; **Remove** — from the
  app only, the logsheet keeps it. Adding and removing each ask first. Drag ≡ to reorder. Rounded, Name and
  Hospital No. can be removed too — hidden in the app only (one of Name and Hospital No. always shows; without
  Rounded there's no tick box or rounds timing, and nothing is written to the rounds columns). Adding columns
  and showing your own need script version 7.
- **Location** (0.4.4.1): one column says where each patient is — choose it (or add a new "Location" column)
  the first time you tap **Arrange by: Location**, or in Columns → Location. It shows as a tag on each card, is
  edited with the places already in use to pick from, and **Arrange by: Location** groups patients by place
  (A to Z, then "No location").
- **Arrange rows** (on the list, or ⋯ → Arrange rows): the patients in the logsheet's order; drag them into a
  new order and tap **Save order** — the whole rows move in the logsheet (rows without a name stay put). Nothing
  moves if someone changed the patient rows meanwhile; you see the latest order instead. Needs a connection and
  script version 7.
- **The list:** patients not yet rounded come first, by the priority written in their recommendations:
  **P1** (high — the word "priority" on its own counts as P1), then **P2**, then **P3**; then the others not
  yet rounded, then those rounded — each group in the sheet's order. Capitals don't matter, and if a note
  has more than one, the most urgent counts. Each priority shows a flag and words ("P1 · High"), not just a
  colour. Cards on iPhone, a table on iPad landscape and Mac. Long text folds behind **Show more**; tap a
  patient for everything.
- **Always current:** it reloads when you open it, with **Refresh**, and every 3 minutes while it's on
  screen. Offline, the last list stays with an "Offline — last updated at …" note.
- **Colours:** Neurology is green.
- **Rounds:** **Start Rounds** / **End Rounds** time the session. During rounds, opening a patient starts
  their timer and ticking **Rounded** records the end time and duration ("5 of 12 rounded"). Unticking
  asks first and clears the end time. Ticks reset at midnight, Manila time. Each device keeps a daily
  rounds history per list (⋯ → Rounds history): dates, times and hospital numbers.
- **Saved to the logsheet:** ticks go to columns **E–G** (Rounded, Rounds Start, Rounds End — the headings
  are added only if E1:G1 are empty; if they hold anything else the app stops and asks). Every column the list
  shows can be edited in a patient's sheet (**Edit**) and goes back to its own column. The name can be changed
  too (**Edit** beside it at the top of their page, 0.11.41, script version 22) — one line, never empty; it's
  written to the name column and they stay the same patient, since the app knows them by hospital number.
  Hospital numbers are never changed, and rows are never added or deleted. Before each write the app finds the
  patient's row again by hospital number and checks the cell hasn't changed; if someone else changed it, you
  see both versions and choose. Changes that can't be saved yet stay on the device, marked **Not synced**, and
  are retried automatically.
- **Hylos (URGENT card, 0.11.57, script version 23):** the red **Urgent** flag beside Show edits on a patient's
  page reads the **HYLOS** tab of your lab-scraper Google Sheet (read only). Each filled cell there is one
  patient's card, its first line their name ("🟡 CRUZ, VIRGILIO"). The app shows the card whose surname and first
  name match this patient (accents, ages like "60/F" and a middle name are ignored; a different first name never
  matches). The first tap asks for the sheet's link, kept on this device only (**Change link** under the card).
  The card stays open as you move from patient to patient; **Refresh** reads the Sheet again.
- **EDITS tab (0.11.81, script version 24):** every edit you save in the app to a patient list's box also goes in
  an **EDITS** tab of that logsheet: when (Manila time), patient, hospital number, box, and the lines that changed
  (before and after), newest first, from all your devices. Lines older than 2 days ago are cleared at the next edit
  or the day's first load. Rounds ticks, Referrals and edits typed straight into the Sheet aren't listed. If a tab
  named EDITS already holds something else, it's left alone and the app says so under Show edits.
- **Endorse (0.11.80, no script update):** the blue **Endorse** button beside Urgent shows the patient's bedside
  endorsement script for the night duty, from the **ENDORSE** tab of the same Google Sheet and with the same link
  and name matching: one patient per cell, the first line their name, the script below it.
  Since 0.11.83 a script whose **Written** line isn't today's date (or has none) stays hidden behind a red **NOT
  TODAY'S SCRIPT** warning; one that only got a new date is flagged when this device read the older one; and your
  own edits from today show under it, with a yellow warning if you edited the patient after it was written. They come
  from the logsheet's EDITS tab (all devices) or, when that can't be read, from this device only.
- **History / PE line (0.11.85, no script update):** each patient's box in the location strip (list page and patient
  page) has a red line along the bottom in two halves: the left half shows when their History is filled in, the right
  half when their Admitting PE & other data is. No line means neither is.
- **Rehab mark (0.11.86, no script update):** a small blue **R** at the left of a patient's box in the same strip means
  their services box (any box whose heading has "Service" or "PE", like "PE/ Service on Board") mentions Rehab.
  On a patient's page, My notes now sits above the rounds box.
- **Private by design:** the logsheet links, the patients and the rounds history stay on each device —
  never synced to your Life Dashboard sheet, never in backup files, the app's code or its logs.
- It works through your sync script (running as you), so sync must be set up on the device.
  Edited lab results wait on the device until the script is version 4; other added columns need version 7.

Setting it up (once the sync script is updated):

1. Make sure the logsheet is shared — with edit access — with the Google account that owns your Life
   Dashboard sheet (the account the sync script runs as).
2. In the app: **Neurology → Ward Patients** (or your own list) **→ Link logsheet**. Paste the logsheet's link
   (from the address bar, or Share → Copy link) and its tab name (Sheet1 unless yours is different), then
   **Check logsheet** → **Link this logsheet**. Do this on each device: the link is never shared between them.
3. To try it first, choose **Create a practice logsheet**: made-up patients in a new sheet in your Google
   Drive. Change to your real logsheet later from ⋯ → **Change logsheet** (or Settings → Neurology).

## What Phase 1 includes

- Five-tab navigation (Workout · To Do · **Main** · Neurology · Settings) with the Main button
  centred and larger; swipe between tabs on touch screens; a side rail on iPad landscape and Mac.
- Main dashboard: profile photo, nickname, date, today's calendar (or a daily quote), Today at a
  Glance, and collapsible module cards you can reorder (Arrange → drag the handles).
- Settings: profile, theme (dark/light/system), workout and task preferences, Google Sheets sync,
  backup export/restore with reminders, sample-data switches, delete-all-data.
- Neurology placeholder; preview screens for Workout and To Do showing what's coming.
- Dark futuristic design system, local storage in IndexedDB, offline support (service worker),
  Dynamic Type, VoiceOver labels and Reduce Motion support.

## Project layout

```
index.html            App page
manifest.json         Makes it installable (name, icons, colours)
sw.js                 Service worker: offline copy of the app
css/                  Design tokens, base, components, layout, screens, workout, ward, todo
js/main.js            Start-up
js/core/              Database, state, navigation, UI helpers, icons, dates (manila.js: Manila time for tasks)
js/modules/           Life categories (workout, todo, neurology) + registry
js/modules/workout/   Workout pieces: model, exercise library, logger, rest timer, templates,
                      history, Hevy import/export
js/modules/todo/      To Do: model (views, sorting, search, CSV), store (saving), rows, list (the screen),
                      detail (the task sheet), pages (Recently deleted, Categories, Views, export),
                      parse (plain words → a task), capture (the typing box), quickmenu (tap a task),
                      gestures (swipes, Mac keys), task-actions (complete, tomorrow, delete… with Undo),
                      alerts (when reminders ring; snooze and follow-ups), reminders (the banner and
                      the missed list), reminder-ui (choosing reminders), subtask-sheet (a subtask's
                      own date, time and reminders), calendar-link (the Google Calendar link: who rings,
                      updating events after sync, Settings → Google Calendar), repeat (repeating tasks:
                      the rules and the next occurrence), repeat-ui (the Repeat field and sheet)
js/core/quick-add.js  The + button on every tab and the Quick Add sheet
js/modules/ward/      Patient lists (Neurology): model (Manila time, sorting, columns), engine (the lists;
                      each one's patients, rounds, changes waiting to be saved), page (a list's screen,
                      patient sheet, history), manage (new, rename, move, delete lists), columns (the
                      Columns sheet), arrange (Arrange rows), store
js/screens/           Dashboard, settings, welcome
js/services/          Sync, backup, calendar provider, sample data, storage, images
apps-script/Code.gs   Google Sheets sync script (runs in your Google account)
icons/                App icons (edit the SVGs, then run tools/make-icons.py)
tools/                Local preview server, icon generator, and todo-checks.html (checks the task logic and
                      the plain-words reader in the browser: open
                      http://localhost:8000/tools/todo-checks.html while previewing)
tools/sync-test/      Test Code.gs on a Mac without Google: test_code_gs.py (checks) and
                      mock_server.py (pretend web app at http://127.0.0.1:8124/macros/s/TEST/exec;
                      --code OLD.gs runs an older script, to test the update notice; /__ward/… edits
                      a pretend logsheet like a co-resident would). Made-up patients only. The checks also
                      cover the to-do tabs and the Google Calendar link (with a pretend calendar).
```

### Notes for future phases

- **New life category:** add a file in `js/modules/` (see the comment in `registry.js`) and
  import it in `js/modules/index.js`. It appears on the dashboard automatically.
- **Database changes:** append a migration in `js/core/schema.js` (never edit an old one).
  Records carry `id`, `createdAt`, `updatedAt` and `deletedAt` so sync can keep the newest
  version on conflicts. Save synced records with `saveRecord()` (`js/core/records.js`) so they're
  queued for sync; delete by setting `deletedAt`, never by removing the record. New synced
  stores must be added to `SYNC_STORES` (schema.js) and `STORES` (Code.gs). Sample records are
  marked `sample: true` and never sync.
- **Pages inside a tab:** a tab can have sub-pages (`#/workout/history`). The router passes the part after
  the tab id to the screen (`onShow(view, sub)` / `onRoute(view, sub)`); open one with
  `openPage('workout', 'history')` and go back with `goBack()`. See `js/modules/workout.js` for a table of pages.
- **Workouts** are one record each with their exercises and sets inside (see `js/modules/workout/model.js`);
  the built-in exercise list lives in code (`library.js`) and the `exercises` store only keeps your own
  exercises and your changes to built-in ones. Never rename a built-in exercise: its id comes from its name.
- **Workout analytics** (`js/modules/workout/analytics.js`) are pure functions over the workouts — nothing is
  stored — so stats and records are always recomputed and stay right after edits. Charts (`charts.js`) are drawn
  by the app (no library): an SVG line over HTML gridlines, dots and labels, with one listener for taps, hover
  and arrow keys. The logger compares new sets with `baselineRecords()` (the workouts before this one).
- **Apple Shortcut → script (version 12):** `healthWeight` takes `{ value, unit, date }` (or `weights: [...]`) with the
  usual token and protocol, makes `health-weight-<time in ms>` Body measurements rows (source "health", device
  "Apple Health (Shortcut)") through `push_`, and skips ids the tab already has — so it never edits or revives a row.
- **Progress photos:** records in `progressPhotos` (synced, backed up); image files in `photoFiles` (this device only,
  keys `<photo id>:copy|thumb|original`, and `profile:original`). `js/modules/photos/transfer.js` uploads
  (`photoUpload`, idempotent by file name) and downloads (`photoDownload`, only inside the photos folder) one file at
  a time; `push_` in Code.gs trashes / restores a photo's Drive files when its record is deleted / restored.
- **Sync script versions:** `SCRIPT_VERSION` in `Code.gs` and `LATEST_SCRIPT_VERSION` / `STORE_SCRIPT_VERSION`
  in `sync.js`. A new synced store that an older script can't save waits in the outbox until the script is updated.
  Version 3 adds the Ward Patients actions (`wardCheck`, `wardSync`, `wardCreateTest`), which open the logsheet
  by the ID the app sends; the app reaches them with `callSyncScript()`. Version 7 adds to `wardSync`: `cols`
  (the list's columns, read as cells), `addColumn`, `move` (Arrange rows) and text writes to any column but
  A, B and the rounds columns; plus the synced `wardLists` store. A device that synced with an older app skipped
  kinds of data it didn't know: `knownStores` in the sync config makes the first sync after an update fetch
  those again from the start, once.
- **To Do:** tasks, subtasks (`subtasks` store) and categories sync; tasks and subtasks wait for script version 5,
  so they always arrive together. Task dates are Manila days (`js/core/manila.js`). The Google Calendar link's state
  lives in the script's own **Calendar links** tab (`calendarLinks`), which the app will read from 0.4.3 — the script
  keeps it next to the task rather than inside it, so it never competes with your edits. Starting categories carry a
  fixed old timestamp, so a device that joins later can't overwrite a category renamed elsewhere.
- **Google Calendar link:** the script keeps each linked item's state in its **Calendar links** tab (`calendarLinks`,
  a `SCRIPT_STORES` store: devices receive it in pulls and never send it). After a push, `calendar-link.js` asks the
  script to update those items' events (`calendarSync`); `calendarRings()` (alerts.js) decides whether Calendar or
  the app rings. Test it on the Mac with `mock_server.py`, which includes a pretend Google Calendar.
- **Reminders:** a task's or subtask's `reminders` (`{ kind: 'before', minutes }` or `{ kind: 'at', at }`) and `followUp`
  are read by the sync script too (Calendar alerts), so keep that shape. What has rung lives in `alerts` on the item
  and is changed only by `saveAlerts()` (store.js); every other save keeps the saved copy's `alerts`
  (`settleAlerts()` in alerts.js), so a sheet that was open while a reminder rang can't make it ring again. The
  engine is `js/modules/todo/reminders.js`; the rules (and their checks in todo-checks.html) are in `alerts.js`.
- **Repeating tasks** (`repeat.js`, checked in todo-checks.html): the rule lives in `recurrence` in the shape the sync
  script's Repeats column reads. Only the next occurrence exists; its id is `<seriesId>~<date>` (its subtasks'
  `<occurrence id>~<first subtask id>`), so two devices ticking the same task make one next task. `seriesIndex` counts
  occurrences (for "N times"); `seriesBase` keeps the series' fields after a "This task only" edit; `nextId` points to
  the occurrence ticking this one made (Undo puts it away again).
- **Ward Patients data** is device-only: the `wardDays` and `wardQueue` stores and the `ward` / `wardCache`
  (first list) and `ward:<list>` / `wardCache:<list>` meta keys are never synced or backed up. Only the lists
  themselves (`wardLists`: name, order, headings, columns) sync. The first list has the fixed id `ward` and a
  fixed old timestamp, so a renamed copy always wins. Never log patient data or put a logsheet link in the code.
- **Calendar:** `js/services/calendar.js` uses a provider; a Google Calendar provider (via Apps
  Script) will replace the sample one without dashboard changes.
- **Releasing:** bump the version in `js/core/config.js` and `CACHE_VERSION` in `sw.js`, and list
  any new files in `sw.js` (`SHELL`) and `index.html` (`modulepreload`).
