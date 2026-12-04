# Frontend + Backend Starter

This repository contains separate frontend and backend folders.

## Backend

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:3001`.

## Frontend

Open `frontend/index.html` with a browser or serve the folder:

```bash
cd frontend
python3 -m http.server 5500
```

Then open `http://localhost:5500`.

## API endpoints

- `GET /api/hello` — returns a welcome message.
- `GET /api/health` — reports backend health.
