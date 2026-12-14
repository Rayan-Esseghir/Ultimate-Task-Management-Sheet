function sendStartReminders() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Supp");

  const START_ROW = 5;
  const LAST_ROW = sheet.getLastRow();

  const data = sheet.getRange(START_ROW, 1, LAST_ROW - START_ROW + 1, 31).getValues();

  const now = new Date();

  for (let i = 0; i < data.length; i++) {

    const row = data[i];

    const status = row[15];  // P
    const startRaw = row[19]; // T
    const taskName = row[16]; // Q
    const email = row[28]; // AC
    const sent = row[30]; // AE

    if (!email || !startRaw || String(status).toLowerCase() === "done" || sent === "YES") {
      continue;
    }

    const startTime = (startRaw instanceof Date) ? startRaw : new Date(startRaw);
    if (isNaN(startTime)) continue;

    const diffMin = (startTime - now) / (1000 * 60);

    if (diffMin > 0 && diffMin <= 30) {

      MailApp.sendEmail(
        email,
        "⏰ Task Starting Soon",
        `Reminder: "${taskName}" starts in ${Math.round(diffMin)} minutes.`
      );

      sheet.getRange(START_ROW + i, 31).setValue("YES");
    }
  }
}