/**
 * R.B Memorial Trust: "Share a memory" stories.
 *
 * Paste this into Extensions > Apps Script of a Google Sheet owned by
 * info.rbmemorialtrust@gmail.com, then deploy it as a web app (see README.md in this folder).
 *
 * - POST (from the website form): adds the story as a new row, with Approved = "No".
 * - GET  (from the Stories page):   returns ONLY approved stories, and ONLY the public fields
 *                                    (title, story, theme, name, relation, place).
 *   Phone and email stay in the sheet and are never sent to the website.
 *
 * To publish a story: edit the Title or Story cells if needed, then set Approved to "Yes".
 * To take a story down: set Approved back to "No".
 */
const SHEET_NAME = "Stories";
const HEADERS = ["Submitted", "Title", "Story", "Theme", "Name", "Relation", "Place",
                 "Phone", "Email", "Consent", "Approved"];
const THEMES = ["wisdom", "nature", "animals", "music", "service"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sh.setColumnWidth(3, 480);
    const approved = SpreadsheetApp.newDataValidation().requireValueInList(["No", "Yes"], true).build();
    sh.getRange(2, HEADERS.length, 1000, 1).setDataValidation(approved);
  }
  return sh;
}

// Keep text short and stop it being read as a spreadsheet formula.
function clean_(v, max) {
  let s = String(v == null ? "" : v).slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  if (d.website) return out_({ ok: true }); // spam trap
  if (!d.title || !d.story || !d.name || !d.consent) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([
      new Date(),
      clean_(d.title, 150),
      clean_(d.story, 8000),
      THEMES.indexOf(d.theme) >= 0 ? d.theme : "wisdom",
      clean_(d.name, 100),
      clean_(d.relation, 120),
      clean_(d.place, 100),
      clean_(d.phone, 20),
      clean_(d.email, 120),
      "Yes",
      "No"
    ]);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true });
}

function doGet() {
  const values = sheet_().getDataRange().getValues();
  const head = values.shift();
  const col = name => head.indexOf(name);
  const stories = values
    .filter(r => String(r[col("Approved")]).trim().toLowerCase() === "yes"
              && String(r[col("Consent")]).trim().toLowerCase() === "yes")
    .map(r => ({
      title: String(r[col("Title")]).replace(/^'/, ""),
      story: String(r[col("Story")]).replace(/^'/, ""),
      theme: r[col("Theme")],
      name: r[col("Name")],
      relation: r[col("Relation")],
      place: r[col("Place")]
    }));
  return out_({ stories: stories });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
