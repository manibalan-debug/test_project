# Simple Frontend + Backend Starter

A small full-stack starter using only Node.js built-ins—no dependencies required. The Node.js server serves the frontend and provides a couple of JSON API endpoints.

## Requirements

- Node.js 18 or newer

## Run it

```sh
npm start
```

Then open <http://localhost:3000> in your browser and click **Say hello**.

For automatic server restarts while developing, run `npm run dev`.

## API endpoints

- `GET /api/hello` returns `{ "message": "Hello from the backend!" }`.
- `GET /api/health` returns `{ "status": "ok" }`.

## Project layout

- `server.js` — backend HTTP server and static file handler.
- `public/index.html` — frontend page.
- `public/styles.css` — frontend styles.
- `public/app.js` — browser code that calls the backend API.
