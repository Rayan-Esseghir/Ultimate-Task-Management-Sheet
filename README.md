# 📊 Ultimate Tasks Management Sheet [Template]

A Google Sheets task management system featuring multi-assignee tracking, automated email reminders, timeline views, and department/status dashboards.

👉 **[Preview & Use Template](https://docs.google.com/spreadsheets/d/1ggxa9_WJeoI4tfsSWZfn8L4Fhn87ihLeBXlXmfPu9gc/template/preview)**  
🔁 *[Direct Force-Copy Link](https://docs.google.com/spreadsheets/d/1ggxa9_WJeoI4tfsSWZfn8L4Fhn87ihLeBXlXmfPu9gc/copy) (use this backup link if the preview shows an error on a personal Gmail account)*

---

## ✨ Key Features

- **Multi-Assignee Support:** Assign multiple team members per task with automatic multi-recipient email lookup (`TEXTJOIN` + `FILTER`).
- **Automated Email Reminders:** Built-in Google Apps Script for 30-minute start warnings, due-tomorrow alerts, due-today alerts, and overdue notifications.
- **Multiple Views:** Dedicated tabs for `Tasks`, `Search`, `By Person`, `By Status`, `By Department`, `Timeline`, `Calendar`, and `Overdue`.

---

## 🖼️ Screenshots

| Tasks Dashboard | Timeline View |
| :---: | :---: |
| ![Tasks Dashboard](assets/screenshots/01-tasks-view.png) | ![Timeline View](assets/screenshots/02-timeline-view.png) |

| By Person View | Calendar View |
| :---: | :---: |
| ![By Person View](assets/screenshots/03-by-person.png) | ![Calendar View](assets/screenshots/04-calendar-view.png) |

<details>
<summary>View more screenshots (Search View, By Person View, Supp Tab (Team & Config))</summary>

#### Search View
![Search View](assets/screenshots/05-search.png)

#### By Person View
![By Person View](assets/screenshots/06-by-person.png)

#### Supp Tab (Team & Config)
![Supp Tab (Team & Config)](assets/screenshots/07-supp.png)

</details>

---

## 🚀 Quick Setup Guide

1. **Make Your Copy:** Open the [Template Preview](https://docs.google.com/spreadsheets/d/1ggxa9_WJeoI4tfsSWZfn8L4Fhn87ihLeBXlXmfPu9gc/template/preview) and click **Use Template** in the top-right corner (or use the [Force-Copy Link](https://docs.google.com/spreadsheets/d/1ggxa9_WJeoI4tfsSWZfn8L4Fhn87ihLeBXlXmfPu9gc/copy)).
2. **Update Team & Emails:** Open the **`Supp`** tab and replace the demo names (`Person 1` to `Person 40`) and `@example.com` addresses with your real team.
3. **Enable Automated Email Reminders (Optional):**
   - In your copied sheet, go to **Extensions > Apps Script**.
   - Click **Triggers** (clock icon on the left sidebar) and select **+ Add Trigger**.
   - Configure the two time-driven triggers below and accept the Google authorization prompt when saving:

| Function | Event Source | Recommended Schedule | Purpose |
| :--- | :--- | :--- | :--- |
| `sendSuppTaskReminders` | Time-driven | Day timer (every morning) | Sends due-tomorrow, due-today, and overdue emails |
| `sendStartReminders` | Time-driven | Minutes timer (every 15 or 30 min) | Sends a 30-minute heads-up before task start time |

---

## 📂 Apps Script Source Code

Both reminder scripts are already embedded in the Google Sheet template, and mirrored in [`scripts/`](scripts/) for transparency and review before authorizing:

- [`scripts/sendStartReminders.gs`](scripts/sendStartReminders.gs) - Checks upcoming start times on the `Supp` tab and logs `"YES"` in column `AE` once notified.
- [`scripts/TaskReminders.gs`](scripts/TaskReminders.gs) - Scans deadlines on the `Supp` tab and dispatches daily deadline and overdue alerts.

---

## 📄 License

This project is released under the [MIT License](LICENSE).