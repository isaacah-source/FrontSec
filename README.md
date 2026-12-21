# Relationship Tracker

A web app for tracking your organization's external contacts, built on top of the
relationship tracker workbook you already keep in OneDrive. People sign in with their
Microsoft 365 work account. The app reads and writes the workbook as that person, so
**whoever you share the folder with (for example in Microsoft Teams) can use the app, and
nobody else can.** There is no separate database and no separate password.

Works in any browser on a laptop or phone, and can be added to a phone's home screen.

## What it does

- **Contacts from the workbook.** The Master tab is the contact list. Every column keeps its
  meaning, and the category tabs (Fellows & Advisors, AI Labs, ...) keep working because the
  app never moves or renames columns A to T.
- **Near real-time.** The app checks OneDrive every 10 seconds and reloads when the file
  changes, including edits people make directly in Excel. It tells you when someone else
  updated a contact.
- **No lost edits.** If two people edit the same contact at once, the second save stops and
  shows the newer version. Saving a form writes only the fields you changed.
- **Assignment and follow-up.** Owners, statuses, next follow-up dates, a Today screen with
  overdue and upcoming follow-ups, and bulk assignment for editors.
- **Touchpoints.** Log a meeting, call, or email; Date of Last Contact moves forward and you
  can set the next follow-up in one tap.
- **Network map.** Contacts connected by organization, shared issue, personal connection,
  or the staff member who owns the relationship.
- **Who knows who.** Record how two people are connected beyond their organization:
  introduced / connected, knows personally, worked together, former colleagues, met at an
  event, family, or other, with a note. Each contact page lists their connections.
- **Several categories per contact.** Relationship Type stays the main category (the
  category tabs use it); "Also in these categories" adds more, saved in an **Other Types**
  column. Type filters on Contacts and the network map match any of a contact's categories.
- **Import.** Editors and admins can add many contacts from an Excel file laid out like
  Master (for example the Outlook-sweep file). The app shows every row first, unticks people
  already in the tracker, gives each new contact a fresh Unique ID, and imports a
  Connections tab if the file has one. Files from the weekly email sweep can also carry an
  **Updates** tab (new title, organization, office, phone, and so on for existing contacts)
  and a **Touchpoints** tab (email exchanges to log); each row is shown with a checkbox
  before anything is saved.
- **Office / department.** Each contact can name the office, department or committee
  within their organization (an **Office / Department** column on Master). The network map
  draws each organization as a box holding its people, with a dashed box per office.
- **Duplicates and merge.** The app flags likely duplicates (same email or phone, the same
  name written differently, or flagged by hand with **Flag duplicate** on a contact page).
  **Contacts → Duplicates** lists them; **Compare and merge** shows both records side by side,
  lets you pick each value, and moves touchpoints and connections to the kept contact.
  "Not the same person" stops a pair being suggested. Decisions live in a **Duplicates** tab.
- **More than one email and phone.** Email and Phone stay the main ones (the category tabs
  read them); "+ Add another email" and "+ Add another phone" on the form add more, each with
  a label such as Mobile, Office or Personal, saved in **Other Emails** and **Other Phones**
  as "Mobile: 202-555-0100; Personal: name@example.org". Search, duplicate checks, imports
  and merges use every address and number. Card text keeps every number it finds.
- **Sort by date added.** The Sort menu on Contacts (and the Added column) lists the newest
  additions first.
- **Business cards.** Your phone's own text reader (Google Lens on Android, Live Text on
  iPhone) reads the card; paste the text into the new-contact form, or on Android share it
  straight to the app, and the form fills in. See *Adding a business card*.
- **FSI projects.** Each contact page lists the FSI projects the person, or their
  organization, is linked to in the FSI Projects app. That app writes an **FSI Projects** tab
  in this workbook; this app only reads it. Link or unlink contacts in the FSI Projects app.
- **Roles.** Admin, editor, contributor, viewer (see *Access and roles*).
- **Demo mode.** Open the app with `?demo` at the end of the address to try it with sample
  data and no sign-in. Nothing is saved.

## What it adds to the workbook

The first admin to open the app clicks **Set up workbook**, which adds:

| Where | What |
|-------|------|
| Master, after column T | Title, LinkedIn, Website, Address, Updated At, Updated By, Other Types, Office / Department, Other Emails, Other Phones |
| New tab **Touchpoints** | One row per logged meeting, call, or email |
| New tab **Connections** | One row per personal connection between two contacts |
| New tab **Duplicates** | Pairs flagged as the same person, or marked as different people |
| New tab **App Users** | Microsoft email, name, and app role for each person |
| Tab **FSI Projects** | Added and kept up to date by the FSI Projects app, not by this app |

People can keep opening the workbook in Excel. Avoid renaming the Master tab or its column
headers, as the workbook's own README already advises.

## Access and roles

Two layers decide what a person can do:

1. **Microsoft 365 sharing (enforced by Microsoft).** Share the folder with someone and they
   can sign in and see the data. Share with *view* permission for read-only, *edit* permission
   for anyone who should add or change contacts. Remove their access and the app stops working
   for them.
2. **App roles (enforced by the app).** Kept in the App Users tab and set on the Admin page:

   | Role        | Can do |
   |-------------|--------|
   | admin       | Everything, including managing roles |
   | editor      | Add and edit any contact, assign owners, map connections |
   | contributor | Add contacts and log touchpoints; edit only contacts they own; claim unassigned ones |
   | viewer      | Read-only (the default for anyone not listed) |

   Anyone with *edit* permission on the folder can also open the workbook in Excel and change
   it directly, outside the app's roles. OneDrive's version history records every change.

**Restricted contacts.** The Restricted column is a label only. Everyone who can open the
workbook can read every row. Keep truly confidential contacts in a separate file that only
the right people can open.

## One-time setup (about 30 minutes)

Everything here is free. You need someone who can register apps in your Microsoft 365
tenant (usually a Microsoft 365 admin). No Azure subscription is required.

### 1. Register the app in Microsoft Entra ID

App registrations come with every Microsoft 365 tenant at no cost.

1. Go to the Microsoft Entra admin center (entra.microsoft.com), then **App registrations**,
   then **New registration**.
2. Name: `Relationship Tracker`. Supported account types: **Accounts in this organizational
   directory only**.
3. Redirect URI: platform **Single-page application (SPA)**, address
   `https://isaacah-source.github.io/FrontSec/` (the trailing slash matters).
   Add `http://localhost:5175/` as a second SPA redirect URI if you will test on a laptop.
4. Under **API permissions**, add Microsoft Graph **delegated** permissions `User.Read` and
   `Files.ReadWrite.All`, then click **Grant admin consent** if your organization requires it.
5. From **Overview**, copy the **Application (client) ID** and **Directory (tenant) ID**.

`Files.ReadWrite.All` lets the app open files *shared with* the signed-in person, not just
their own. The app only ever opens the one folder named in its configuration, and it can
never reach anything the person could not open themselves.

### 2. Publish with GitHub Pages

1. In this repository, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
   (GitHub serves Pages from a private repository only on a paid plan such as GitHub Pro. On
   the free plan, either upgrade or make this repository public. The code holds no contact
   data or secrets; the data stays in OneDrive behind Microsoft sign-in.)
2. Open **Settings**, then **Secrets and variables**, then **Actions**, then the **Variables**
   tab, and add:

   | Variable | Value |
   |----------|-------|
   | `TRACKER_TENANT_ID` | Directory (tenant) ID from step 1 |
   | `TRACKER_CLIENT_ID` | Application (client) ID from step 1 |
   | `TRACKER_FOLDER_URL` | The sharing link to the OneDrive folder that holds the workbook |
   | `TRACKER_WORKBOOK_NAME` | Optional: the workbook's file name, if the folder has more than one |
   | `TRACKER_SETUP_ADMINS` | Optional: comma-separated emails allowed to run first-time setup |

3. Push to `main` (or run **Deploy to GitHub Pages** from the **Actions** tab). The app goes
   live at `https://isaacah-source.github.io/FrontSec/` within a couple of minutes.

The published site is reachable on the internet like any website, and so is its settings
file, which contains the IDs and folder link above. None of them is a password: Microsoft
only lets a person in after they sign in, and only shows them the folder if it has been
shared with them. Make sure the folder's sharing link is set to "People in your organization"
or "Specific people", never "Anyone".

### 3. Share and start

1. Open the app's address and sign in. Click **Set up workbook**. You become the first admin.
2. Share the folder with your colleagues (from OneDrive, or by sharing it in a Teams channel
   or chat). Use edit permission for anyone who will add or change contacts.
3. On the app's **Admin** page, add each person's Microsoft email and role. Use the name
   exactly as it appears in Relationship Owner (for example "Susan Malandrino") so "My
   contacts" finds their contacts.
4. Send everyone the app's address. They sign in with their work account; on a phone they
   can choose **Add to Home Screen**.

### Recommended: keep the workbook in a Teams channel, not a personal OneDrive

The folder in the current link sits in one person's OneDrive. If that account is ever
removed, the folder goes with it. Moving the workbook into the **Files** tab of a Teams
channel stores it in the team's SharePoint site, and every member of the team gets access
automatically. Afterwards, use that folder's sharing link as `folderUrl`.

## Before the first real use

- **Duplicates in the current workbook.** The Master tab has six pairs of rows with the same
  email (for example two rows each for Ellen Nakashima and Jared Perlo, and "Jason Mathaney"
  next to "Jason Matheny"). The app shows both rows of each pair. Delete the extra rows in
  Excel or in the app.
- **Owner names.** Two contacts list the owner as "Ike". The app treats a lone first name as
  matching the person with that first name, but "Ike Harris" in full is clearer.

## Installing on a phone

**Android (Chrome):** open the app's address, sign in, then tap the **⋮** menu and choose
**Install app** (on some phones, **Add to Home screen**, then **Install**). The app gets its own
icon and opens full screen without the browser bar. The icon adapts to your phone's icon shape,
and on Android 13 or newer it follows themed icons if you have them turned on.

**iPhone (Safari):** open the app's address, tap the **Share** button, then **Add to Home Screen**.

## Adding a business card

The app does not read images itself. The phone's built-in reader does, and the app sorts the
text into fields (`shared/cardParse.ts`): the line holding the email's surname is the name,
the line matching the email or web domain is the organization, and so on. Check the fields
before saving; anything the app could not place goes into Notes.

**Android (Google Lens):** point Lens (or the Lens button in the camera) at the card, tap
**Text**, **Select all**, **Copy text**, then **Paste card text** on the new-contact form. If
the app is installed and Lens offers **Share**, choose **Relationship Tracker** and the form
opens already filled in.

**iPhone or iPad (Live Text):** in the Camera, or on a photo of the card in Photos, tap the
Live Text button, **Select All**, **Copy**, then **Paste card text**. iPhones do not let web
apps receive shared text, so it is always copy and paste there.

**Computer:** paste text from an email signature or anywhere else into the same box.

The pasted text stays in a box above the form, so you can fix a misread line and tap
**Fill in fields** again. **Date added** starts as today and can be changed.

The icons use the Frontier Security Institute mark. `icon-src/logo.svg` is a vector redraw of
`icon-src/logo-original.png`, and `icon-src/make-icons.mjs` turns it into every icon size in
`public/icons`. To change the icon, edit or replace `logo.svg` (keep its 103 x 93 shape, or
update `LOGO_W` and `LOGO_H` in the script) and run `node icon-src/make-icons.mjs`.

## Turning a follow-up into a task

Each contact page has **Create task in FSI Projects** under Next follow-up. It opens FSI
Projects (the Task Tracker) in a new tab with a task already filled in: "Follow up with ...",
the follow-up date as the due date, the contact's owner as the task owner, and a note with the
latest touchpoint and a link back to the contact. FSI Projects asks which project the task
belongs to, and saves it only when you press Save there. Set the `TASK_TRACKER_URL`
repository variable if FSI Projects moves; it defaults to
https://isaacah-source.github.io/Task-Tracking-Application-/.

## Reviewing email with Claude

**Contacts → Import → Review my email with Claude.** Pick a start date (by default, where your
last saved review ended), then:

1. **Prepare my email for Claude.** The app reads your Inbox and Sent Items from that date,
   keeps the conversations with people outside FSI (internal, automated and travel mail is
   dropped), and copies them to your clipboard with Claude's instructions and a short copy
   of the tracker for matching. **Download as a file** gives the same text as a file to attach.
2. Paste (or attach) it in a new chat at [claude.ai](https://claude.ai/new) or the Claude app,
   on your own Claude plan. Claude replies with one block of JSON.
3. Paste Claude's whole reply into the box and press **Read Claude's answer**. Claude's
   suggested new contacts, updates (titles, phones, addresses, offices, follow-up dates,
   extra email addresses, name fixes), touchpoints and connections appear in the usual
   import review with a checkbox each. Nothing is saved until you press **Save**.

Your mail is read only when you press the button, in your browser, with your own Microsoft
sign-in; the app holds no mail permission until then. Claude sees only the text you paste.

One-time setup: in the [Microsoft Entra admin center](https://entra.microsoft.com), open
**App registrations → Relationship Tracker → API permissions → Add a permission → Microsoft
Graph → Delegated permissions**, tick **Mail.Read**, and click **Add permissions** (optionally
**Grant admin consent** so no one sees a consent pop-up; otherwise each person approves it
the first time, in a Microsoft pop-up).

### Daily reviews on a schedule

A scheduled Claude task also reviews the mail every day and leaves its answer in the tracker
folder's **Email reviews** subfolder. They show up at the top of the **Import** page under
**Daily email reviews waiting**: press **Review**, check the rows, and press **Save**; the file
then moves to **Email reviews/Done**. Details and the task's instructions are in
[docs/daily-email-review.md](docs/daily-email-review.md).

**With a Claude API key instead** (optional, billed per use, roughly US$0.50 to $2 a week):
choose **Use a Claude API key instead**, paste a key from
[console.anthropic.com](https://console.anthropic.com), and one button does all three steps.
The key is stored only in that browser.

## Relationship types

The app offers these types: Fellows, Advisors, Board, AI Labs, Media, Policy/NatSec/Gov,
Congress, Donors/Funders, Research/Institutional Partners, and International Gov/Diplomatic.
To show Congress in the workbook's column D dropdown, add `Congress` to that column's
**Data > Data Validation** source list. A Congress category tab can be copied from another
category tab the same way as described below.
The list lives in `shared/constants.ts`.

"Fellows/Advisors/Board" was split into Fellows, Advisors, and Board. Contacts that still
carry the old type keep it, and it stays in the type filter until none are left. To move them,
filter Contacts by "Fellows/Advisors/Board", tick the people who belong in one group, and use
**Set type** in the bar that appears (editors and admins).

The workbook needs two matching changes in Excel, which the app cannot make:

1. **Dropdown on Master.** Select column D on Master, open **Data > Data Validation**, and in
   **Source** replace `Fellows/Advisors/Board` with `Fellows,Advisors,Board`.
2. **Category tabs.** The "Fellows & Advisors" tab lists rows whose type is exactly
   "Fellows/Advisors/Board", so it empties as people move. For one tab per group, right-click
   the tab, choose **Move or Copy**, tick **Create a copy**, and rename the copy (for example
   "Fellows"). On the copy, select column V, press **Ctrl+H**, and replace
   `"Fellows/Advisors/Board"` with `"Fellows"` (keep the quotation marks). Repeat for Advisors
   and Board. Do not rename the Master tab or its headers.

## Development

```bash
npm install
cp config.example.json public/config.json   # then fill it in
npm run dev        # http://localhost:5175 (add ?demo for sample data)
npm test           # workbook mapping, Microsoft Graph calls, sorting card text into fields
npm run typecheck
npm run build
```

Code layout:

- `src/lib/repo.ts`: maps workbook rows to contacts, touchpoints, connections, and users;
  finds rows by Unique ID before every write; detects conflicting edits.
- `src/lib/graph.ts`: the Microsoft Graph calls (sharing link, Excel ranges, sessions, retries).
- `src/lib/auth.ts`: Microsoft sign-in (MSAL).
- `src/lib/store.tsx`: loads the workbook and polls for changes.
- `src/pages/`: the screens. `shared/` holds the vocabulary and the business card text sorter.

## Limits worth knowing

- Updates from others appear within about 10 seconds, not instantly.
- Every save goes through Microsoft's Excel service and takes one to three seconds.
- The workbook's category tabs read Master rows 2 to 998. Past roughly 990 contacts, extend
  those formulas in Excel.
- The app needs a connection to load or save. Offline, it shows a "Can't reach OneDrive" notice.
