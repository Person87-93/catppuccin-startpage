# Catppuccin Startpage Update Center Apps Script

This folder contains the read-only Google Apps Script backend source used by the browser extension's Update Center.

## Fix included

The homepage digest previously read the newest 100 task rows, kept active tasks in sheet order, and returned the first eight. Historical overdue assignments could therefore occupy the entire response. The startpage then filtered those old assignments out, leaving the widget empty even when upcoming assignments existed later in the sheet.

The updated `getDigest_()` returns the complete collected Tasks tab (excluding blank rows) without applying assignment filters or choosing a display limit. The homepage now owns all upcoming-assignment selection: it excludes completed, submitted, graded, cancelled, and past-due Schoology assignments, sorts the rest by deadline, and displays the next five across multiple days. Deadlines within three hours are highlighted with a relative countdown. The JSON response shape and API actions are preserved.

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
