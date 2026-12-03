/**
 * Secret Inbox — Google Apps Script backend for iamshawn.tech
 *
 * Paste this into the Apps Script editor bound to the Google Sheet, then:
 *   Deploy → Manage deployments → ✏️ Edit → Version: "New version" → Deploy
 *   (Execute as: Me · Who has access: Anyone). Editing the existing deployment keeps the same /exec URL.
 *
 * Columns in Sheet1: Name | Email | Message | Time
 */
const SHEET_NAME = "Sheet1";
const MAX_NAME = 60;
const MAX_MESSAGE = 1000;

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const name = String(data.name || "").trim().slice(0, MAX_NAME);
    const email = String(data.email || "").trim().slice(0, 120);
    const message = String(data.message || "").trim().slice(0, MAX_MESSAGE);

    if (!name || !message) return json({ ok: false, error: "name and message are required" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sheet.appendRow([safeCell(name), safeCell(email), safeCell(message), new Date()]);

    // Optional: get an email for every new message (Apps Script will ask for Gmail permission once).
    // MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "📨 Secret Inbox — " + name, message);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Health check only — never return sheet contents here: the /exec URL is public.
function doGet() {
  return json({ ok: true, service: "secret-inbox" });
}

// Stop visitors from injecting spreadsheet formulas (=, +, -, @ at the start of a cell).
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

// Note: ContentService.TextOutput has no setHeaders(); Apps Script adds the CORS header itself.
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
