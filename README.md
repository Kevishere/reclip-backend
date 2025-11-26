
# ReClip – Repost Helper Starter Site

This is a starter full‑stack project (Node + React) you can use as the base for your own
Instagram / Threads / Meta repost‑planning website with Google AdSense.

## Structure

- `backend/` – Node + Express API
- `frontend/` – React (Vite) landing page + UI

## Running locally

1. Backend

   ```bash
   cd backend
   npm install
   npm start
   ```

   The backend will run on http://localhost:4000.

2. Frontend

   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

   The frontend will run on http://localhost:5173.

   The app expects `VITE_BACKEND_URL` to be `http://localhost:4000` by default.
   When you deploy, set `VITE_BACKEND_URL` to your live backend URL.

## Deployment (one simple option)

- Deploy `backend/` to a Node host like Render, Railway, or a VPS.
- Deploy `frontend/` to Netlify, Vercel, or similar static host.
- In your frontend host, set the environment variable `VITE_BACKEND_URL`
  to your live backend URL (for example: `https://your-backend.onrender.com`).

Remember to follow Instagram / Meta Terms of Service and only repost content you
created or have written permission to reuse.
