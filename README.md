# Case Search (Demo)

A small static frontend demo for searching court case details and generating a cause list. This repository is a lightweight HTML/CSS/JavaScript demo meant to run as a static site.

## Features

- Step-by-step UI to select state, district, case type and case number/year.
- Client-side mock search and result rendering (no backend required).
- Captcha and simple session mock to demonstrate flow.
- Generate and download a simple cause list (opens `cause-list.html`).
- Orders in results link to `order.html` (demo PDF-like page).

## Files

- `index.html` - Main application UI (entry point).
- `app.js` - Application logic, mock data and results rendering.
- `styles.css` - Visual styling for the UI.
- `admin.html` - Admin/log viewer (uses localStorage logs).
- `cause-list.html` - Cause list viewer/print page (opened by the app).
- `order.html` - Sample order page (print-friendly).
- `data/districts.json` - Optional extended districts mapping loaded by `app.js`.

## Quick start

You can run the demo by opening `index.html` directly in your browser. For a more realistic experience (and to allow `fetch()` requests to `data/districts.json`) run a simple static server.

Using Python 3 (PowerShell):

```powershell
# Serve current directory on http://localhost:8000
python -m http.server 8000
```

Using Node (serve):

```powershell
# install once: npm install -g serve
serve -s .
```

Then open http://localhost:8000/index.html (or the port shown by your server).

## Development notes

- `app.js` contains a built-in `districtsByState` object for offline use, and also attempts to fetch `data/districts.json` to override/extend that mapping. To add or correct district lists, edit `data/districts.json`.

- `data/districts.json` format (example):

```json
{
  "HP": ["Shimla", "Chamba", "Mandi"]
}
```

- To modify the mock results (names, case flows, acts), edit helper arrays and functions in `app.js` such as `partyNamesA`, `partyNamesB`, `getActsForCaseType()` and `getHistoryForCaseType()`.

- Orders link to `order.html` for a printable order page. That file is static and can be edited to reflect real content or a template.

## Testing / Smoke checks

- Open the app in the browser and run through the steps to confirm search flows and cause-list download.
- Try editing `data/districts.json` and refresh the page to confirm the fetched mapping is used.

## Contributing

Small, focused PRs are welcome. Keep changes limited to client-side static files. Add unit tests or a dev server setup only if the scope grows.

## License

MIT
