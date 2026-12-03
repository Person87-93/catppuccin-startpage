# Daily digest and assignment fixes

## Homepage refresh behavior

The homepage sends a trusted `startpage-digest-refresh` message through the extension page bridge. The extension refreshes its local update-feed cache from the existing Apps Script endpoint, then requests the latest `digest` response. This is a read-only refresh: it does not start a collector job or write to Google Sheets.

The widget has a distinct refreshing state, disables its refresh button while work is in progress, allows up to 60 seconds for the request, and shows refresh errors without discarding cached content.

## Upcoming assignments issue

The homepage's assignment widget intentionally filters Schoology tasks to hide items more than seven days overdue. The original Apps Script digest implementation read only the last 100 task rows, preserved sheet order, and returned the first eight active tasks. Older assignments could occupy all eight slots, so the homepage filtered every returned item and displayed an empty widget even though upcoming tasks existed later in the sheet.

The corrected Apps Script `getDigest_()` now:

- Reads up to 1,000 recent task rows.
- Excludes completed and cancelled tasks.
- Keeps tasks due within the last seven days or in the future, plus tasks without a due date.
- Sorts tasks by due date, with undated tasks last.
- Returns the first eight relevant tasks.

The existing JSON response shape and API actions are preserved. No frontend change is required for this particular bug.

## Deployment boundaries

- The canonical Apps Script source is `google-apps-script/Code.gs`.
- `apps-script/Code.gs` is the companion copy used in the original fix notes; keep it synchronized with the canonical source.
- Pushing changes to `main` publishes the repository root through GitHub Pages. This includes the source and documentation files, but GitHub Pages does not deploy the code into Google's Apps Script service.
- The Apps Script project must separately be saved and redeployed as a new web-app version from the user's Google account. Keep the existing spreadsheet ID, API key, and `/exec` URL.

## Validation notes

The live Google Sheet contained four open Schoology assignments when this issue was investigated. The old Apps Script source returned old September/October assignments first; the corrected repository source selects the upcoming tasks before the homepage's seven-day filter is applied.
