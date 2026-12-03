# Catppuccin Startpage Update Center Apps Script

This folder contains the read-only Google Apps Script backend source used by the browser extension's Update Center.

## Fix included

The homepage digest previously read the newest 100 task rows, kept active tasks in sheet order, and returned the first eight. Historical overdue assignments could therefore occupy the entire response. The startpage then filtered those old assignments out, leaving the widget empty even when upcoming assignments existed later in the sheet.

The updated `getDigest_()` now:

1. Reads up to 1,000 recent task rows.
2. Excludes completed and cancelled tasks.
3. Keeps tasks due within the last seven days or in the future (plus undated tasks).
4. Sorts by due date, with undated tasks last.
5. Returns the first eight relevant tasks.

The existing JSON response shape and API actions are preserved. Calendar, feed, project, and authorization behavior are unchanged.

## Apply manually to the existing Apps Script project

1. Open the existing Catppuccin Startpage Update Center Apps Script project.
2. Replace the contents of its `Code.gs` with the contents of this folder's `Code.gs`.
3. **Do not delete or change the existing Script Properties**:
   - `UPDATE_CENTER_SPREADSHEET_ID`
   - `UPDATE_CENTER_API_KEY`
4. Save the project.
5. Update the existing web-app deployment to use the new version. Keep its current execution identity and access settings.
6. Reload the startpage and check the upcoming assignments widget.

This repository copy does not change the live Apps Script project or deployment automatically.
