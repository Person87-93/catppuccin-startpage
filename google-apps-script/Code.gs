/**
 * Catppuccin Startpage Update Center
 * Read-only Google Apps Script API for the browser extension.
 *
 * Data is maintained in the existing Google Spreadsheet by the upstream
 * workflow. This project only reads spreadsheet rows and serves JSON.
 *
 * Required Script Properties (preserve the existing values):
 *   UPDATE_CENTER_SPREADSHEET_ID
 *   UPDATE_CENTER_API_KEY
 *
 * Deploy as a web app:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * The API key is stored in the extension's local settings. It is a basic
 * access gate for the JSON endpoint, not a substitute for OAuth.
 */

const UPDATE_SHEET_KEY = "UPDATE_CENTER_SPREADSHEET_ID";
const UPDATE_API_KEY = "UPDATE_CENTER_API_KEY";

const SOURCE_HEADERS = ["id", "name", "category", "type", "url", "enabled", "pathPrefix", "keywords", "lastChecked", "lastError"];
const UPDATE_HEADERS = ["id", "sourceId", "sourceName", "category", "title", "url", "summary", "publishedAt", "discoveredAt"];
const DIGEST_HEADERS = ["date", "generatedAt", "summary", "topPriority", "priorityReason", "nextEvent", "projectHighlight", "status", "lastSuccessfulUpdate"];
const TASK_HEADERS = ["id", "title", "dueAt", "priority", "status", "source", "url", "updatedAt"];
const CALENDAR_HEADERS = ["id", "title", "startAt", "endAt", "location", "url", "source"];
const PROJECT_HEADERS = ["id", "project", "update", "source", "url", "updatedAt", "priority"];

/**
 * Read-only GET API.
 *   ?action=feed&key=...
 *   ?action=status&key=...
 *   ?action=digest&key=...
 *   ?action=sources&key=...
 */
function doGet(event) {
  try {
    const parameters = event && event.parameter ? event.parameter : {};
    authorize_(parameters.key);
    const action = String(parameters.action || "feed");

    if (action === "feed" || action === "status" || action === "updates") return json_(getFeed_());
    if (action === "digest") return json_(getDigest_());
    if (action === "health") {
      const spreadsheet = getSpreadsheet_();
      return json_({
        ok: true,
        service: "Catppuccin Startpage Update Center",
        mode: "read-only",
        spreadsheet: spreadsheet.getName(),
        checkedAt: new Date().toISOString()
      });
    }
    if (action === "sources") {
      return json_({ ok: true, sources: readSources_(), lastRun: getLastDataUpdate_() });
    }

    return json_({ ok: false, error: "Unknown read-only action." });
  } catch (error) {
    return json_({ ok: false, error: safeError_(error) });
  }
}

/**
 * Return the most recent spreadsheet-backed news rows.
 * The lastRun field is retained for extension compatibility and now represents
 * the newest discoveredAt value present in the Updates tab, not a scraper run.
 */
function getFeed_() {
  const spreadsheet = getSpreadsheet_();
  const sheet = spreadsheet.getSheetByName("Updates");
  const rows = sheet && sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, UPDATE_HEADERS.length).getDisplayValues()
    : [];

  const updates = rows.slice(-100).reverse().map(row => ({
    id: String(row[0] || ""),
    sourceId: String(row[1] || ""),
    source: String(row[2] || ""),
    category: String(row[3] || ""),
    title: String(row[4] || ""),
    url: String(row[5] || ""),
    summary: String(row[6] || ""),
    publishedAt: String(row[7] || ""),
    discoveredAt: String(row[8] || "")
  }));

  return {
    ok: true,
    updates,
    sources: readSources_(),
    lastRun: getLastDataUpdate_()
  };
}

/**
 * Read the latest digest plus open tasks, upcoming calendar entries,
 * project updates, and a small news preview for the new-tab homepage.
 */
function getDigest_() {
  const spreadsheet = getSpreadsheet_();
  const digestSheet = spreadsheet.getSheetByName("Digest");
  const digestRow = digestSheet && digestSheet.getLastRow() > 1
    ? digestSheet.getRange(digestSheet.getLastRow(), 1, 1, DIGEST_HEADERS.length).getDisplayValues()[0]
    : [];

  // Include recent overdue items and future assignments, but do not let old
  // historical rows crowd current work out of the eight-item homepage payload.
  const taskCutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const tasks = readDigestRows_(spreadsheet, "Tasks", TASK_HEADERS.length, 1000)
    .map(row => ({
      id: row[0], title: row[1], dueAt: row[2], priority: row[3],
      status: row[4], source: row[5], url: row[6], updatedAt: row[7]
    }))
    .filter(item => item.title && !/^(done|complete|completed|cancelled|canceled)$/i.test(item.status || ""))
    .filter(item => {
      const dueAt = Date.parse(item.dueAt);
      return !Number.isFinite(dueAt) || dueAt >= taskCutoff;
    })
    .sort((a, b) => {
      const aDue = Date.parse(a.dueAt);
      const bDue = Date.parse(b.dueAt);
      if (!Number.isFinite(aDue)) return Number.isFinite(bDue) ? 1 : 0;
      if (!Number.isFinite(bDue)) return -1;
      return aDue - bDue;
    })
    .slice(0, 8);

  const now = Date.now();
  const calendar = readDigestRows_(spreadsheet, "Calendar", CALENDAR_HEADERS.length, 100)
    .map(row => ({
      id: row[0], title: row[1], startAt: row[2], endAt: row[3],
      location: row[4], url: row[5], source: row[6]
    }))
    .filter(item => item.title && (!Date.parse(item.startAt) || Date.parse(item.startAt) >= now))
    .sort((a, b) => (Date.parse(a.startAt) || 0) - (Date.parse(b.startAt) || 0))
    .slice(0, 100);

  const projects = readDigestRows_(spreadsheet, "Projects", PROJECT_HEADERS.length, 100)
    .map(row => ({
      id: row[0], project: row[1], update: row[2], source: row[3],
      url: row[4], updatedAt: row[5], priority: row[6]
    }))
    .filter(item => item.project || item.update)
    .slice(-8)
    .reverse();

  const feed = getFeed_();

  return {
    ok: true,
    digest: {
      date: digestRow[0] || "",
      generatedAt: digestRow[1] || "",
      summary: digestRow[2] || "",
      topPriority: digestRow[3] || "",
      priorityReason: digestRow[4] || "",
      nextEvent: digestRow[5] || "",
      projectHighlight: digestRow[6] || "",
      status: digestRow[7] || "empty",
      lastSuccessfulUpdate: digestRow[8] || ""
    },
    tasks,
    calendar,
    projects,
    updates: (feed.updates || []).slice(0, 100),
    news: (feed.updates || []).slice(0, 6),
    servedAt: new Date().toISOString()
  };
}

/** Read the newest non-empty rows from a tab without modifying it. */
function readDigestRows_(spreadsheet, sheetName, columnCount, maximum) {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() <= 1) return [];

  const count = Math.min(sheet.getLastRow() - 1, maximum);
  return sheet.getRange(sheet.getLastRow() - count + 1, 1, count, columnCount)
    .getDisplayValues()
    .filter(row => row.some(value => String(value || "").trim()));
}

/** Read the existing Sources tab. No source management is performed here. */
function readSources_() {
  const sheet = getSpreadsheet_().getSheetByName("Sources");
  if (!sheet || sheet.getLastRow() <= 1) return [];

  return sheet.getRange(2, 1, sheet.getLastRow() - 1, SOURCE_HEADERS.length)
    .getDisplayValues()
    .map(row => ({
      id: String(row[0] || ""),
      name: String(row[1] || ""),
      category: String(row[2] || ""),
      type: String(row[3] || ""),
      url: String(row[4] || ""),
      enabled: String(row[5]).toLowerCase() === "true",
      pathPrefix: String(row[6] || ""),
      keywords: String(row[7] || ""),
      lastChecked: String(row[8] || ""),
      lastError: String(row[9] || "")
    }));
}

/** Latest data timestamp from the spreadsheet, retained as the feed lastRun. */
function getLastDataUpdate_() {
  const sheet = getSpreadsheet_().getSheetByName("Updates");
  if (!sheet || sheet.getLastRow() <= 1) return "";

  const lastRow = sheet.getLastRow();
  const value = sheet.getRange(lastRow, 9).getDisplayValue();
  return String(value || "");
}

/** Open the configured spreadsheet. This function only reads its properties. */
function getSpreadsheet_() {
  const id = PropertiesService.getScriptProperties().getProperty(UPDATE_SHEET_KEY);
  if (!id) throw new Error("Missing UPDATE_CENTER_SPREADSHEET_ID script property.");
  return SpreadsheetApp.openById(id);
}

/** Validate the API key without changing script properties. */
function authorize_(provided) {
  const expected = PropertiesService.getScriptProperties().getProperty(UPDATE_API_KEY);
  if (!expected || !provided || String(provided) !== expected) {
    throw new Error("Unauthorized. Check the update-center API key.");
  }
}

function safeError_(error) {
  return String(error && error.message || error || "Unknown error").slice(0, 300);
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Owner-only helper: run this manually from the Apps Script editor to retrieve
 * the existing API key for entry in the browser extension's Update settings.
 * This is intentionally not exposed through doGet or any public endpoint.
 */
function showUpdateCenterApiKey() {
  const key = PropertiesService.getScriptProperties().getProperty(UPDATE_API_KEY);
  if (!key) {
    Logger.log("UPDATE_CENTER_API_KEY is not set in Script Properties.");
    throw new Error("Missing UPDATE_CENTER_API_KEY script property.");
  }

  Logger.log("Update Center API key: " + key);
  return key;
}
