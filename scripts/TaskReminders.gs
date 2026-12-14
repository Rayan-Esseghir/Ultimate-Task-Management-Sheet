function sendSuppTaskReminders() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Supp");
  if (!sheet) return;

  const START_ROW = 5; // Aligned with sendStartReminders
  const LAST_ROW = sheet.getLastRow();
  if (LAST_ROW < START_ROW) return;

  const data = sheet.getRange(START_ROW, 1, LAST_ROW - START_ROW + 1, 29).getValues();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const taskName    = row[16]; // Q (Col 17)
    const deadlineRaw = row[20]; // U (Col 21)
    const status      = row[22]; // W (Col 23) - verify if Status is P (15) or W (22)
    const email       = String(row[28]).trim(); // AC (Col 29)

    if (!email || String(status).toLowerCase() === "done" || !deadlineRaw) continue;

    const deadline = new Date(deadlineRaw);
    if (isNaN(deadline)) continue;
    deadline.setHours(0, 0, 0, 0);

    const daysLeft = Math.round((deadline - today) / (1000 * 60 * 60 * 24));

    let subject = "";
    let body = "";

    if (daysLeft === 1) {
      subject = "⏰ Task Reminder: Due Tomorrow";
      body = `Reminder: The task "${taskName}" is due tomorrow.`;
    } else if (daysLeft === 0) {
      subject = "⚠️ Task Reminder: Due Today";
      body = `Urgent: The task "${taskName}" is due today.`;
    } else if (daysLeft < 0) {
      subject = "⚠️ Task Overdue Reminder";
      body = `The task "${taskName}" is overdue by ${-daysLeft} day(s).`;
    }

    if (subject) {
      try {
        MailApp.sendEmail(email, subject, body);
      } catch (err) {
        Logger.log(`Failed to send on row ${START_ROW + i} (${email}): ${err}`);
      }
    }
  }
}