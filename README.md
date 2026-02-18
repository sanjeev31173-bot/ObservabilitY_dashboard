# Observability Dashboard

A Svelte 5 observability dashboard with statistical views, search, and API endpoint monitoring.

## Run the app

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Features

- **Card 1**: Dashboard heading with refresh button
- **Card 2**: Statistical view of active users with line chart, resolution dropdown (hr, 1day, 1week, 1month), and hover tooltips
- **Card 3**: Search bar with Apply button, 30 API endpoint cards (method, status, total time)
- **Detail page**: Click any endpoint card to see full details including P99 and network calls
