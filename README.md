# Project Fit — Local + Simple Server

This workspace contains a single-page client `project_fit_by_sept14.html` and a minimal Node/Express server in `server/` to persist data centrally.

Run the server:

```bash
cd server
npm install
npm start
```

By default the server listens on `http://localhost:3000` and exposes:
- `GET /api/data` — returns stored JSON
- `POST /api/data` — accepts full JSON body and writes to `server/data.json`

Usage from the client:
- Open `project_fit_by_sept14.html` via an `http://` server (don't open via `file:///` when syncing). Example:

```bash
# from project root
python -m http.server 8000
# then open http://localhost:8000/project_fit_by_sept14.html
```

In the Tools → Progress Photos card you can set the server URL (defaults to `http://localhost:3000`) and click `Sync to Server` or `Load from Server`.

Notes:
- This is intentionally minimal and has no authentication — do not expose publicly without adding auth.
- Data is stored in `server/data.json`.
