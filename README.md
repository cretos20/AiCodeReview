# Code Review Studio

A full-stack AI code review app built with React, Vite, Express, and the Gemini API.

## Project Structure

```text
Code Review Project/
  BackEnd/    Express API that calls Gemini
  Frontend/   React + Vite web app
```

## Local Setup

### Backend

```powershell
cd "D:\Latest Projects\Code Review Project\BackEnd"
copy .env.example .env
npm install
npm run dev
```

Update `BackEnd/.env` with your real Gemini key:

```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:5173
PORT=3000
```

The backend runs at:

```text
http://localhost:3000
```

### Frontend

```powershell
cd "D:\Latest Projects\Code Review Project\Frontend"
copy .env.example .env
npm install
npm run dev
```

For local development, `Frontend/.env` should contain:

```env
VITE_API_URL=http://localhost:3000
```

The frontend usually runs at:

```text
http://localhost:5173
```

## Deployment

Deploy the backend and frontend separately.

### Backend On Render

Use these Render settings:

```text
Root Directory: BackEnd
Build Command: npm install
Start Command: npm start
```

Add these Render environment variables:

```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
FRONTEND_URL=https://your-vercel-app.vercel.app
PORT=3000
```

Render also provides its own `PORT`; keeping `PORT=3000` is optional.

### Frontend On Vercel

Use these Vercel settings:

```text
Root Directory: Frontend
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Add this Vercel environment variable:

```env
VITE_API_URL=https://your-render-backend.onrender.com
```

After changing Vercel environment variables, redeploy the frontend.

## Useful Checks

Backend health check:

```text
https://your-render-backend.onrender.com/health
```

Frontend production build:

```powershell
cd Frontend
npm run build
```

## Notes

- Keep Gemini keys only in `BackEnd/.env` or Render environment variables.
- Do not commit `.env` files.
- Free Gemini API quota is limited, so avoid repeatedly clicking the review button during testing.
