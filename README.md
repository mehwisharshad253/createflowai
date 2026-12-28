# CreatorFlow AI

Full-stack AI-powered content creation SaaS workspace.

## Structure
- `creatorflow-ai/` — React + Vite + Tailwind CSS v4 frontend (deployable to **Vercel**)
- `backend/` — Node.js + Express + MongoDB + JWT + Gemini API backend (deployable to **Render**)

## Quick Start (Local)

### 1. Start Backend
```bash
cd backend
npm install
npm run dev
```
Runs at `http://localhost:5000`.
- Works out of the box using local JSON storage (`backend/data/store.json`) and Demo AI mode.
- Demo login seeded automatically:
  - Email: `mehwish@creatorflow.ai`
  - Password: `password123`
- Add `MONGO_URI` and `GEMINI_API_KEY` in `backend/.env` to enable live **MongoDB** and **Gemini AI**.

### 2. Start Frontend
```bash
cd creatorflow-ai
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## Deployment

### Backend (Render)
1. Push this repo to GitHub.
2. Create a new Web Service on Render (or use `backend/render.yaml`).
3. Set environment variables: `MONGO_URI`, `GEMINI_API_KEY`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL), `GEMINI_MODEL`.

### Frontend (Vercel)
1. Import the repo on Vercel and set Root Directory to `creatorflow-ai`.
2. Set `VITE_API_URL` to `https://<your-render-service>.onrender.com/api`.
3. `creatorflow-ai/vercel.json` is preconfigured for React Router SPA routes.
