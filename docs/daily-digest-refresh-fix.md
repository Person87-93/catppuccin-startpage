# Daily digest and assignment fixes

## Homepage refresh behavior

The homepage sends a trusted `startpage-digest-refresh` message through the extension page bridge. The extension refreshes its local update-feed cache from the existing Apps Script endpoint, then requests the latest `digest` response. This is a read-only refresh: it does not start a collector job or write to Google Sheets.

The widget has a distinct refreshing state, disables its refresh button while work is in progress, allows up to 60 seconds for the request, and shows refresh errors without discarding cached content.

## Upcoming assignments issue

The homepage now receives the full task list and performs all upcoming-assignment selection itself. This removes the backend/page disagreement caused by two separate filtering windows.

The Apps Script endpoint returns all nonblank task records without filtering, sorting, or applying a display limit. The page applies status and due-date filtering client-side. The digest panel's task list shows the next active tasks across sources, while the small upcoming widget specifically shows Schoology assignments:

- Excludes completed, submitted, graded, cancelled, and already-past assignments.
- Sorts remaining assignments by their actual due date, with undated items last.
- Shows the next five assignments, so later deadlines fill empty space when only a few are due today.
- Highlights deadlines within the next three hours with a relative countdown.

The JSON response shape and collector remain unchanged.

## Deployment boundaries

- The canonical Apps Script source is `google-apps-script/Code.gs`.
- `apps-script/Code.gs` is the companion copy used in the original fix notes; keep it synchronized with the canonical source.
- Pushing changes to `main` publishes the repository root through GitHub Pages. This includes the source and documentation files, but GitHub Pages does not deploy the code into Google's Apps Script service.
- The Apps Script project must separately be saved and redeployed as a new web-app version from the user's Google account. Keep the existing spreadsheet ID, API key, and `/exec` URL.

## Validation notes

The live Google Sheet contained four open Schoology assignments when this issue was investigated. The Apps Script source now returns the complete task list; the page applies the only upcoming-assignment filter.
