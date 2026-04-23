# 🏀 Ismael Hoops — Basketball Tracker App

A mobile-first basketball training app built for Ismael on his journey to become the greatest.

## Features
- **Points Tracker** – Log your points from every game or practice session
- **Weekly Training Program** – 7-day program with Kobe-inspired drills. Check off drills as you complete them
- **Progress Chart** – Visual chart of your last 14 days of scoring
- **Streak Counter** – Tracks consecutive days you've logged points
- **Tips & Secrets** – 10 basketball tips covering shooting, mental game, defense, IQ, and more
- **Motivational Kobe Quotes** – Random quote on every visit

## Tech Stack
- React 18 + Vite
- Recharts (for the points chart)
- localStorage for data persistence (no backend needed)

## Deploy to Vercel (3 steps)

### Option A — Vercel CLI
```bash
npm install -g vercel
cd ismael-hoops
npm install
vercel
```
Follow the prompts. Your app will be live in ~60 seconds.

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository
2. Go to https://vercel.com → New Project → Import your repo
3. Vercel auto-detects Vite. Click **Deploy**. Done!

## Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:5173 on your phone (make sure you're on the same WiFi) or in Chrome DevTools mobile view.

## Customizing
- **Training Program**: Edit the `PROGRAM` array in `src/App.jsx`
- **Kobe Quotes**: Edit the `QUOTES` array in `src/App.jsx`
- **Tips**: Edit the `TIPS` array in `src/App.jsx`
- **Colors**: Edit the CSS variables at the top of `STYLES` in `src/App.jsx`

---
Mamba Mentality. Every. Single. Day. 🔥
