import React, { useState, useEffect, useCallback } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts'

/* ═══════════════════════════════════════════════════════════
   GLOBAL STYLES  –  edit colors here
═══════════════════════════════════════════════════════════ */
const STYLES = `
  /* ===== COLOR TOKENS: change these to retheme the whole app ===== */
  :root {
    --gold:    #FDB927;
    --purple:  #552583;
    --black:   #0a0a0f;
    --card:    #14142a;
    --card2:   #1e1e3a;
    --text:    #ffffff;
    --muted:   #8888aa;
    --green:   #4ade80;
    --red:     #f87171;
    --radius:  16px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body, #root {
    height: 100%;
    background: var(--black);
    font-family: 'Barlow', sans-serif;
    color: var(--text);
    overflow: hidden;
  }

  /* ===== LAYOUT ===== */
  .app {
    display: flex;
    flex-direction: column;
    height: 100dvh;
    max-width: 480px;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
  }

  .scroll-area {
    flex: 1;
    overflow-y: auto;
    padding: 0 16px 24px;
    -webkit-overflow-scrolling: touch;
  }
  .scroll-area::-webkit-scrollbar { display: none; }

  /* ===== TOP HEADER ===== */
  .top-bar {
    padding: 48px 20px 12px;
    background: linear-gradient(180deg, #1a0833 0%, transparent 100%);
    flex-shrink: 0;
  }
  .top-bar h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.2rem;
    letter-spacing: 2px;
    line-height: 1;
  }
  .top-bar h1 span { color: var(--gold); }
  .top-bar p { color: var(--muted); font-size: 0.85rem; margin-top: 2px; }

  /* ===== BOTTOM NAV ===== */
  .nav {
    display: flex;
    background: var(--card);
    border-top: 1px solid rgba(255,255,255,0.06);
    flex-shrink: 0;
    padding-bottom: env(safe-area-inset-bottom, 8px);
  }
  .nav-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px 0 8px;
    background: none;
    border: none;
    color: var(--muted);
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.2s;
    gap: 4px;
  }
  .nav-btn.active { color: var(--gold); }
  .nav-btn svg { width: 22px; height: 22px; }
  .nav-icon { font-size: 1.3rem; line-height: 1; }

  /* ===== CARDS ===== */
  .card {
    background: var(--card);
    border-radius: var(--radius);
    padding: 18px;
    margin-bottom: 14px;
    border: 1px solid rgba(255,255,255,0.05);
  }
  .card-gold {
    background: linear-gradient(135deg, #2a1a00 0%, #1a1400 100%);
    border: 1px solid rgba(253,185,39,0.25);
  }
  .card-purple {
    background: linear-gradient(135deg, #1a0833 0%, #0f0520 100%);
    border: 1px solid rgba(85,37,131,0.4);
  }
  .card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 8px;
  }

  /* ===== STAT GRID ===== */
  .stat-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 14px;
  }
  .stat-box {
    background: var(--card);
    border-radius: var(--radius);
    padding: 16px;
    text-align: center;
    border: 1px solid rgba(255,255,255,0.05);
  }
  .stat-box.gold { border-color: rgba(253,185,39,0.3); background: linear-gradient(135deg,#1e1400,#0f0a00); }
  .stat-box.purple { border-color: rgba(85,37,131,0.4); background: linear-gradient(135deg,#1a0833,#0f0520); }
  .stat-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.8rem;
    line-height: 1;
    color: var(--gold);
  }
  .stat-label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 4px;
  }

  /* ===== QUOTE BANNER ===== */
  .quote-banner {
    border-left: 3px solid var(--gold);
    padding: 12px 16px;
    margin-bottom: 14px;
    background: var(--card);
    border-radius: 0 var(--radius) var(--radius) 0;
  }
  .quote-text {
    font-style: italic;
    font-size: 0.95rem;
    line-height: 1.5;
    color: #ddd;
  }
  .quote-author {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 6px;
  }

  /* ===== FORM ELEMENTS ===== */
  .input-row {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
    align-items: flex-start;
  }
  .input-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .input-group label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--muted);
  }
  input[type="number"], input[type="text"], input[type="date"], select, textarea {
    background: var(--card2);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    color: var(--text);
    font-family: 'Barlow', sans-serif;
    font-size: 1rem;
    padding: 12px 14px;
    width: 100%;
    outline: none;
    transition: border-color 0.2s;
  }
  input:focus, select:focus, textarea:focus {
    border-color: var(--gold);
  }
  input[type="number"] {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.8rem;
    text-align: center;
    padding: 8px;
  }

  .btn {
    display: block;
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 12px;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.1rem;
    letter-spacing: 2px;
    cursor: pointer;
    transition: transform 0.1s, opacity 0.2s;
    text-align: center;
  }
  .btn:active { transform: scale(0.97); }
  .btn-gold { background: var(--gold); color: var(--black); }
  .btn-ghost { background: rgba(255,255,255,0.07); color: var(--text); }
  .btn-danger { background: rgba(248,113,113,0.15); color: var(--red); }

  /* ===== POINTS LOG ===== */
  .log-entry {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: var(--card);
    border-radius: 12px;
    margin-bottom: 10px;
    border: 1px solid rgba(255,255,255,0.05);
    animation: fadeIn 0.3s ease;
  }
  .log-entry-left { display: flex; flex-direction: column; gap: 3px; }
  .log-pts {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    line-height: 1;
    color: var(--gold);
  }
  .log-date { font-size: 0.75rem; color: var(--muted); }
  .log-note { font-size: 0.85rem; color: #aaa; font-style: italic; }
  .del-btn {
    background: none;
    border: none;
    color: rgba(248,113,113,0.5);
    font-size: 1.2rem;
    cursor: pointer;
    padding: 6px;
  }
  .del-btn:active { color: var(--red); }

  /* ===== PROGRAM ===== */
  .day-card {
    background: var(--card);
    border-radius: var(--radius);
    margin-bottom: 12px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.05);
  }
  .day-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    cursor: pointer;
    user-select: none;
  }
  .day-header-left { display: flex; align-items: center; gap: 12px; }
  .day-dot {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--purple);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 0.9rem;
    flex-shrink: 0;
  }
  .day-dot.today { background: var(--gold); color: var(--black); }
  .day-dot.rest { background: var(--card2); }
  .day-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.5px;
  }
  .day-focus { font-size: 0.75rem; color: var(--muted); }
  .chevron { transition: transform 0.25s; font-size: 0.8rem; color: var(--muted); }
  .chevron.open { transform: rotate(180deg); }
  .day-drills {
    padding: 0 16px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    animation: fadeIn 0.2s ease;
  }
  .drill-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: var(--card2);
    border-radius: 10px;
    cursor: pointer;
  }
  .drill-check {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.2);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6rem;
    transition: all 0.2s;
  }
  .drill-check.done { background: var(--green); border-color: var(--green); }
  .drill-info { flex: 1; }
  .drill-name { font-size: 0.9rem; font-weight: 600; }
  .drill-name.done { text-decoration: line-through; color: var(--muted); }
  .drill-desc { font-size: 0.72rem; color: var(--muted); margin-top: 2px; line-height: 1.4; }
  .drill-badge {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 3px 8px;
    border-radius: 20px;
    background: rgba(253,185,39,0.15);
    color: var(--gold);
    white-space: nowrap;
  }

  /* ===== TIPS ===== */
  .tip-card {
    background: var(--card);
    border-radius: var(--radius);
    padding: 18px;
    margin-bottom: 12px;
    border: 1px solid rgba(255,255,255,0.05);
    animation: fadeIn 0.3s ease;
  }
  .tip-header { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .tip-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;
  }
  .tip-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.5px;
  }
  .tip-cat {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--muted);
  }
  .tip-body { font-size: 0.88rem; color: #ccc; line-height: 1.6; }

  /* ===== STREAK FLAME ===== */
  .streak-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: linear-gradient(90deg, rgba(253,185,39,0.1), transparent);
    border-radius: 12px;
    margin-bottom: 14px;
    border: 1px solid rgba(253,185,39,0.2);
  }
  .streak-flame { font-size: 1.8rem; }
  .streak-text { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1rem; }
  .streak-sub { font-size: 0.75rem; color: var(--muted); }

  /* ===== SECTION TITLE ===== */
  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.5rem;
    letter-spacing: 2px;
    margin: 4px 0 14px;
  }
  .section-title span { color: var(--gold); }

  /* ===== CHART ===== */
  .chart-wrap { height: 160px; margin: 8px 0; }

  /* ===== EMPTY STATE ===== */
  .empty { text-align: center; padding: 40px 20px; color: var(--muted); }
  .empty-icon { font-size: 3rem; margin-bottom: 12px; }
  .empty p { font-size: 0.9rem; line-height: 1.5; }

  /* ===== ANIMATIONS ===== */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.05); }
  }
  .pulse { animation: pulse 2s ease-in-out infinite; }

  /* ===== PROGRESS BAR ===== */
  .progress-bar {
    height: 6px;
    background: rgba(255,255,255,0.1);
    border-radius: 99px;
    overflow: hidden;
    margin-top: 8px;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--purple), var(--gold));
    border-radius: 99px;
    transition: width 0.4s ease;
  }

  /* ===== TAG FILTERS ===== */
  .filter-row {
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .filter-row::-webkit-scrollbar { display: none; }
  .tag {
    padding: 6px 14px;
    border-radius: 99px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 0.75rem;
    letter-spacing: 0.5px;
    border: 1.5px solid rgba(255,255,255,0.1);
    background: none;
    color: var(--muted);
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
  }
  .tag.active {
    background: var(--gold);
    color: var(--black);
    border-color: var(--gold);
  }

  /* ===== TOAST ===== */
  .toast {
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--gold);
    color: var(--black);
    padding: 10px 22px;
    border-radius: 99px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 0.5px;
    z-index: 999;
    opacity: 0;
    transition: all 0.3s;
    pointer-events: none;
    white-space: nowrap;
  }
  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`

/* ═══════════════════════════════════════════════════════════
   DATA – KOBE QUOTES
═══════════════════════════════════════════════════════════ */
const QUOTES = [
  { text: "Everything negative – pressure, challenges – is all an opportunity for me to rise.", author: "Kobe Bryant" },
  { text: "I have nothing in common with lazy people who blame others for their lack of success.", author: "Kobe Bryant" },
  { text: "The most important thing is to try and inspire people so that they can be great in whatever they want to do.", author: "Kobe Bryant" },
  { text: "I'll do whatever it takes to win games. I don't care if that means scoring zero points or 50.", author: "Kobe Bryant" },
  { text: "Be willing to sacrifice whatever is necessary and never lose focus on your goal.", author: "Kobe Bryant" },
  { text: "Once you know what failure feels like, determination chases success.", author: "Kobe Bryant" },
  { text: "Can I jump over two or three guys like I used to? No. But I've got wisdom, experience, and tenacity.", author: "Kobe Bryant" },
]

/* ═══════════════════════════════════════════════════════════
   DATA – WEEKLY TRAINING PROGRAM
═══════════════════════════════════════════════════════════ */
// ===== EDIT THIS to customize the training program =====
const PROGRAM = [
  {
    day: "MON", name: "Monday", focus: "Ball Handling & Dribbling", emoji: "🔥",
    drills: [
      { id: "m1", name: "Two-Ball Dribbling", desc: "Dribble two balls simultaneously – 3 sets of 1 min. Builds coordination and weak-hand strength.", time: "10 min" },
      { id: "m2", name: "Spider Dribble", desc: "Around the legs in a spider pattern. 4 sets of 30 sec. Kobe's favorite warm-up drill.", time: "5 min" },
      { id: "m3", name: "Cone Weave Drill", desc: "Set 5 cones, weave through with crossover & between-the-legs moves. Builds change of direction.", time: "10 min" },
      { id: "m4", name: "Full-Court Speed Dribble", desc: "Sprint full court, left hand go, right hand back. 4 reps each. Develops fast-dribble control.", time: "10 min" },
      { id: "m5", name: "Stationary Combo Moves", desc: "Crossover → behind the back → between the legs. 3 sets × 20 reps. Master the triple-threat.", time: "10 min" },
    ]
  },
  {
    day: "TUE", name: "Tuesday", focus: "Shooting Mechanics", emoji: "🎯",
    drills: [
      { id: "t1", name: "Mikan Drill", desc: "Alternating lay-ups on both sides of the basket. 3 sets × 20 makes. Named after the legend George Mikan.", time: "10 min" },
      { id: "t2", name: "Form Shooting (Close)", desc: "1-2 feet from hoop, focus ONLY on wrist snap & follow-through. 3 sets × 20. Build muscle memory.", time: "10 min" },
      { id: "t3", name: "Mid-Range Pull-Ups", desc: "Elbow → wing → corner. 5 shots each spot. Work on your balance and quick release like Kobe.", time: "15 min" },
      { id: "t4", name: "Free Throw Routine", desc: "30 free throws with full pre-shot routine. Aim for 80%+. Games are won at the line!", time: "10 min" },
      { id: "t5", name: "3-Point Catch & Shoot", desc: "Have a partner or machine feed you. 5 spots × 5 shots. Jump stop → set → release.", time: "10 min" },
    ]
  },
  {
    day: "WED", name: "Wednesday", focus: "Footwork & Post Moves", emoji: "👣",
    drills: [
      { id: "w1", name: "Box-Out Footwork", desc: "Practice pivoting and sealing your man. 20 reps each direction. Footwork = free points.", time: "10 min" },
      { id: "w2", name: "Drop Step Power Move", desc: "Catch in post → drop step → power lay-up. 3 sets × 10 each side. Dominate in the paint.", time: "10 min" },
      { id: "w3", name: "Jump Stop & Pivot", desc: "Receive pass → jump stop → pivot front/back. 3 sets × 15. Kobe built his game on this.", time: "10 min" },
      { id: "w4", name: "Euro Step Lay-Up", desc: "Approach the basket → two-step around the defender → finish. 3 sets × 10 each side.", time: "10 min" },
      { id: "w5", name: "Agility Ladder", desc: "Quick feet through the ladder: in-out, icky shuffle, lateral. 4 reps each pattern.", time: "10 min" },
    ]
  },
  {
    day: "THU", name: "Thursday", focus: "Conditioning & Athleticism", emoji: "⚡",
    drills: [
      { id: "th1", name: "Defensive Slides", desc: "Slide defensive stance from baseline to half-court & back. 6 trips. Don't cross your feet!", time: "8 min" },
      { id: "th2", name: "Sprint Intervals", desc: "Sprint half-court × 10 reps with 15 sec rest. Builds the explosiveness elite players need.", time: "10 min" },
      { id: "th3", name: "Vertical Jump Training", desc: "3 sets × 10 box jumps + 3 sets × 10 depth jumps. Add inches to your hops over time.", time: "12 min" },
      { id: "th4", name: "Plank & Core Circuit", desc: "Plank 60 sec + 20 crunches + 15 push-ups. Repeat 3×. A strong core = better balance on the court.", time: "10 min" },
      { id: "th5", name: "Wall Sits", desc: "Hold wall sit 45 sec × 4 sets. Builds the quad strength needed for explosive first steps.", time: "5 min" },
    ]
  },
  {
    day: "FRI", name: "Friday", focus: "Game Situations & IQ", emoji: "🧠",
    drills: [
      { id: "f1", name: "1-on-1 Full Court", desc: "Offensive player starts at half-court vs defender. 5 reps each way. Simulates real game pressure.", time: "15 min" },
      { id: "f2", name: "Pick & Roll Reads", desc: "Learn to read the hedge, the switch, and the drop. Run the play 10× with a partner.", time: "10 min" },
      { id: "f3", name: "Closeout Shooting", desc: "Partner closes out hard → catch → shot fake → pull-up OR drive. 20 reps. React fast!", time: "10 min" },
      { id: "f4", name: "Last-Second Shots", desc: "Simulate game-winner scenarios: 3 seconds on clock, down by 1. 10 attempts. Make it count.", time: "10 min" },
      { id: "f5", name: "Film Study", desc: "Watch 15 min of Kobe Bryant game tape. Study footwork, spacing, shot selection, and IQ.", time: "15 min" },
    ]
  },
  {
    day: "SAT", name: "Saturday", focus: "Shooting Marathon", emoji: "🏀",
    drills: [
      { id: "sa1", name: "Make 100 Free Throws", desc: "Don't leave until you hit 100 makes. Track your misses. This is your Kobe day – no shortcuts.", time: "30 min" },
      { id: "sa2", name: "Make 50 Mid-Range Jumpers", desc: "From the elbows and short corners. 25 each spot. Quality over quantity on every rep.", time: "20 min" },
      { id: "sa3", name: "Spot Shooting (7 Spots)", desc: "5 makes per spot: both corners, both wings, both elbows, top of key = 35 makes total.", time: "20 min" },
      { id: "sa4", name: "Competition Game", desc: "Play a pickup game or scrimmage! Put your skills to the test. Track your points scored.", time: "60 min" },
    ]
  },
  {
    day: "SUN", name: "Sunday", focus: "Recovery & Mental Training", emoji: "🧘",
    drills: [
      { id: "su1", name: "Full Body Stretch", desc: "10 min stretching every major muscle. Hips, hamstrings, calves, shoulders. Pros never skip this.", time: "10 min" },
      { id: "su2", name: "Visualization", desc: "Lie down, close your eyes, visualize yourself scoring, playing defense, hitting big shots. 10 min.", time: "10 min" },
      { id: "su3", name: "Goal Journaling", desc: "Write down: what you improved this week, what to work on next week, and one reason you love basketball.", time: "10 min" },
      { id: "su4", name: "Light Ball Handling", desc: "10 min easy dribbling. No pressure – just stay connected to the ball and enjoy it.", time: "10 min" },
    ]
  },
]

/* ═══════════════════════════════════════════════════════════
   DATA – TIPS
═══════════════════════════════════════════════════════════ */
const TIPS = [
  {
    icon: "🎯", color: "#FDB927", cat: "Shooting",
    title: "Perfect Your BEEF Form",
    body: "Balance → Eyes → Elbow → Follow-through. Every great shooter uses this. Keep your elbow directly under the ball, eyes on the back of the rim, and always hold your follow-through until the ball hits the net. Do this 200× a day."
  },
  {
    icon: "🔥", color: "#ff6b35", cat: "Mental Game",
    title: "The Mamba Mentality",
    body: "Kobe said: 'Be obsessed.' That means waking up earlier, staying later, and always doing one more rep than your competition. When you're tired and want to quit – that's when champions are made. Embrace the discomfort."
  },
  {
    icon: "👀", color: "#60a5fa", cat: "Court Vision",
    title: "See the Whole Court",
    body: "Train your eyes to look UP while dribbling. Put tape on the ball and practice dribbling while watching the scoreboard or a target on the wall. Great passers like Magic Johnson saw plays 3 seconds before they happened."
  },
  {
    icon: "🦵", color: "#a78bfa", cat: "Footwork",
    title: "Master the Triple Threat",
    body: "Before every catch, get into triple-threat position: low stance, ball protected, ready to shoot, pass, or drive. This one habit makes defenders honest and gives you a huge advantage. Kobe ran every rep through triple-threat."
  },
  {
    icon: "💪", color: "#4ade80", cat: "Strength",
    title: "Build Your Core First",
    body: "Core strength transfers to everything: balance when contested, power on drives, stability on jump shots. Do planks, dead bugs, and Russian twists daily. You don't need a gym – just your bodyweight and 15 minutes."
  },
  {
    icon: "🧠", color: "#f472b6", cat: "Basketball IQ",
    title: "Study the Game Constantly",
    body: "Watch NBA games with a purpose: focus on off-ball movement, how guards create space, help defense rotations. Watch Kobe, Steph, KD, and Luka. The best players study film as hard as they practice. Learn every day."
  },
  {
    icon: "🤲", color: "#fbbf24", cat: "Ball Handling",
    title: "Your Weak Hand is Your Secret Weapon",
    body: "If you can only dribble right, defenders will force you left every time. Spend 60% of your dribbling practice with your weak hand. Tie your strong hand behind your back. In 3 months, you'll be unstoppable going both ways."
  },
  {
    icon: "😴", color: "#818cf8", cat: "Recovery",
    title: "Sleep is Your Superpower",
    body: "LeBron James sleeps 10+ hours a night. Your body grows, heals, and improves DURING sleep. At 12 years old, aim for 9–10 hours. No phone 1 hour before bed. Drink water when you wake up. Your game improves while you rest."
  },
  {
    icon: "🎽", color: "#34d399", cat: "Defense",
    title: "Defense Gets You on the Court",
    body: "Coaches play kids who play defense. You don't need a great shot to guard your man – you need effort, communication, and low positioning. Stay between your man and the basket, keep your hands active, and talk on defense. Always."
  },
  {
    icon: "📊", color: "#fb923c", cat: "Progress",
    title: "Track Everything & Trust the Process",
    body: "That's why you're using this app! Log your points, check off your drills, monitor your streak. Progress isn't always visible day to day – but over months the data tells the truth. Trust your work and the results will come."
  },
]

/* ═══════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════ */
const TODAY = () => new Date().toISOString().split('T')[0]
const DAYS  = ['SUN','MON','TUE','WED','THU','FRI','SAT']
const todayDayName = () => DAYS[new Date().getDay()]

function calcStreak(entries) {
  if (!entries.length) return 0
  const sorted = [...entries].sort((a,b) => b.date.localeCompare(a.date))
  let streak = 0
  let d = new Date()
  for (let i = 0; i < 365; i++) {
    const ds = d.toISOString().split('T')[0]
    if (sorted.some(e => e.date === ds)) {
      streak++
      d.setDate(d.getDate() - 1)
    } else {
      if (i === 0) { d.setDate(d.getDate() - 1); continue }
      break
    }
  }
  return streak
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [tab, setTab]         = useState('home')
  const [entries, setEntries] = useState(() => JSON.parse(localStorage.getItem('hoops-pts') || '[]'))
  const [done, setDone]       = useState(() => JSON.parse(localStorage.getItem('hoops-done') || '{}'))
  const [toast, setToast]     = useState({ msg: '', show: false })
  const [quoteIdx]            = useState(() => Math.floor(Math.random() * QUOTES.length))

  useEffect(() => { localStorage.setItem('hoops-pts', JSON.stringify(entries)) }, [entries])
  useEffect(() => { localStorage.setItem('hoops-done', JSON.stringify(done)) }, [done])

  const showToast = useCallback((msg) => {
    setToast({ msg, show: true })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2200)
  }, [])

  const todayKey = TODAY()
  const todayTotal = entries.filter(e => e.date === todayKey).reduce((s,e) => s + e.pts, 0)
  const allTotal   = entries.reduce((s,e) => s + e.pts, 0)
  const streak     = calcStreak(entries)
  const todayDone  = Object.keys(done[todayKey] || {}).length
  const todayDayProg = PROGRAM.find(p => p.day === todayDayName())
  const totalDrills = todayDayProg?.drills.length || 0

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        {/* ── HEADER ── */}
        <div className="top-bar">
          {tab === 'home'    && <><h1>HEY <span>ISMAEL</span> 🏀</h1><p>Your path to greatness starts today</p></>}
          {tab === 'points'  && <><h1>MY <span>POINTS</span></h1><p>Log every bucket you score</p></>}
          {tab === 'program' && <><h1>TRAINING <span>PROGRAM</span></h1><p>Kobe worked while others slept</p></>}
          {tab === 'tips'    && <><h1>TIPS & <span>SECRETS</span></h1><p>Knowledge that separates legends</p></>}
        </div>

        {/* ── CONTENT ── */}
        <div className="scroll-area">
          {tab === 'home'    && <HomeTab entries={entries} todayTotal={todayTotal} allTotal={allTotal} streak={streak} quote={QUOTES[quoteIdx]} todayDone={todayDone} totalDrills={totalDrills} todayDayProg={todayDayProg} />}
          {tab === 'points'  && <PointsTab entries={entries} setEntries={setEntries} showToast={showToast} />}
          {tab === 'program' && <ProgramTab done={done} setDone={setDone} showToast={showToast} />}
          {tab === 'tips'    && <TipsTab />}
        </div>

        {/* ── NAV ── */}
        <nav className="nav">
          {[
            { id:'home',    icon:'🏠', label:'Home'    },
            { id:'points',  icon:'🏀', label:'Points'  },
            { id:'program', icon:'📋', label:'Program' },
            { id:'tips',    icon:'💡', label:'Tips'    },
          ].map(n => (
            <button key={n.id} className={`nav-btn ${tab===n.id?'active':''}`} onClick={() => setTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        {/* ── TOAST ── */}
        <div className={`toast ${toast.show ? 'show' : ''}`}>{toast.msg}</div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   HOME TAB
═══════════════════════════════════════════════════════════ */
function HomeTab({ entries, todayTotal, allTotal, streak, quote, todayDone, totalDrills, todayDayProg }) {
  const chartData = (() => {
    const map = {}
    entries.forEach(e => { map[e.date] = (map[e.date] || 0) + e.pts })
    return Object.entries(map).sort(([a],[b]) => a.localeCompare(b)).slice(-14).map(([date,pts]) => ({
      d: date.slice(5), pts
    }))
  })()

  return (
    <>
      {/* Streak */}
      {streak > 0 && (
        <div className="streak-row">
          <span className="streak-flame pulse">🔥</span>
          <div>
            <div className="streak-text">{streak}-Day Scoring Streak!</div>
            <div className="streak-sub">Keep logging every day to grow it</div>
          </div>
        </div>
      )}

      {/* Quote */}
      <div className="quote-banner">
        <div className="quote-text">"{quote.text}"</div>
        <div className="quote-author">— {quote.author}</div>
      </div>

      {/* Stats */}
      <div className="stat-grid">
        <div className="stat-box gold">
          <div className="stat-number">{todayTotal}</div>
          <div className="stat-label">Today's Pts</div>
        </div>
        <div className="stat-box purple">
          <div className="stat-number">{allTotal}</div>
          <div className="stat-label">Total Pts</div>
        </div>
        <div className="stat-box">
          <div className="stat-number" style={{color:'#a78bfa'}}>{streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-box">
          <div className="stat-number" style={{color:'#4ade80'}}>{entries.length}</div>
          <div className="stat-label">Sessions</div>
        </div>
      </div>

      {/* Today's Drills Progress */}
      {todayDayProg && (
        <div className="card card-purple" style={{marginBottom:14}}>
          <h3>Today's Focus</h3>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
            <span style={{fontSize:'1.4rem'}}>{todayDayProg.emoji}</span>
            <div>
              <div style={{fontFamily:'Barlow Condensed,sans-serif',fontWeight:700,fontSize:'1rem'}}>{todayDayProg.focus}</div>
              <div style={{fontSize:'0.75rem',color:'var(--muted)'}}>{todayDone}/{totalDrills} drills checked off</div>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{width: totalDrills ? `${(todayDone/totalDrills)*100}%` : '0%'}} />
          </div>
        </div>
      )}

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="card">
          <h3>Last 14 Days — Points Scored</h3>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{top:4,right:4,bottom:0,left:-20}}>
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#FDB927" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FDB927" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" tick={{fill:'#8888aa',fontSize:10}} tickLine={false} axisLine={false}/>
                <YAxis tick={{fill:'#8888aa',fontSize:10}} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{background:'#14142a',border:'1px solid #333',borderRadius:8,fontSize:12}} labelStyle={{color:'#aaa'}} itemStyle={{color:'#FDB927'}}/>
                <Area type="monotone" dataKey="pts" stroke="#FDB927" strokeWidth={2} fill="url(#cg)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Motivation card */}
      <div className="card card-gold">
        <h3>🏆 Ismael's Goal</h3>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.8rem',letterSpacing:1,marginBottom:6}}>
          GREATEST IN THE WORLD
        </div>
        <div style={{fontSize:'0.85rem',color:'#bbb',lineHeight:1.6}}>
          Kobe became Kobe because he showed up every single day — even when no one was watching.
          You're 12. You have time, energy, and passion. The ONLY thing between you and greatness is <span style={{color:'var(--gold)',fontWeight:700}}>consistent daily work</span>.
          Log your points. Check your drills. Never miss a day.
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   POINTS TAB
═══════════════════════════════════════════════════════════ */
function PointsTab({ entries, setEntries, showToast }) {
  const [pts,  setPts]  = useState('')
  const [note, setNote] = useState('')
  const [date, setDate] = useState(TODAY())

  const add = () => {
    const p = parseInt(pts)
    if (!p || p <= 0 || p > 200) return showToast('Enter a valid point total (1–200)')
    setEntries(prev => [{ id: Date.now(), date, pts: p, note }, ...prev])
    setPts(''); setNote('')
    showToast(`+${p} pts logged! 🔥`)
  }
  const del = (id) => setEntries(prev => prev.filter(e => e.id !== id))

  const sorted = [...entries].sort((a,b) => b.date.localeCompare(a.date))

  return (
    <>
      <div className="section-title">LOG A <span>GAME</span></div>

      <div className="card">
        <div className="input-row">
          <div className="input-group" style={{maxWidth:90}}>
            <label>Points</label>
            <input type="number" placeholder="0" value={pts} min={0} max={200}
              onChange={e => setPts(e.target.value)}
              onKeyDown={e => e.key==='Enter' && add()} />
          </div>
          <div className="input-group">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
        </div>
        <div className="input-group" style={{marginBottom:14}}>
          <label>Notes (optional)</label>
          <input type="text" placeholder="e.g. pickup game, hit 3 threes..." value={note}
            onChange={e => setNote(e.target.value)} onKeyDown={e => e.key==='Enter' && add()} />
        </div>
        <button className="btn btn-gold" onClick={add}>+ LOG POINTS</button>
      </div>

      <div className="section-title" style={{marginTop:8}}>GAME <span>HISTORY</span></div>

      {sorted.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🏀</div>
          <p>No games logged yet.<br />Score some buckets and log them here!</p>
        </div>
      ) : sorted.map(e => (
        <div key={e.id} className="log-entry">
          <div className="log-entry-left">
            <div className="log-pts">{e.pts} <span style={{fontSize:'0.9rem',color:'var(--muted)',fontFamily:'Barlow,sans-serif',fontWeight:600}}>PTS</span></div>
            <div className="log-date">{new Date(e.date + 'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</div>
            {e.note && <div className="log-note">{e.note}</div>}
          </div>
          <button className="del-btn" onClick={() => del(e.id)}>✕</button>
        </div>
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   PROGRAM TAB
═══════════════════════════════════════════════════════════ */
function ProgramTab({ done, setDone, showToast }) {
  const [open, setOpen] = useState(todayDayName())
  const todayKey = TODAY()

  const toggle = (drillId) => {
    setDone(prev => {
      const day = { ...(prev[todayKey] || {}) }
      if (day[drillId]) delete day[drillId]
      else { day[drillId] = true; showToast('Drill complete! 💪') }
      return { ...prev, [todayKey]: day }
    })
  }

  const isDone = (drillId) => !!(done[todayKey] || {})[drillId]

  return (
    <>
      <div className="section-title">WEEKLY <span>SCHEDULE</span></div>
      {PROGRAM.map(prog => {
        const isToday = prog.day === todayDayName()
        const doneCount = prog.drills.filter(d => isDone(d.id)).length
        const isOpen = open === prog.day
        return (
          <div key={prog.day} className="day-card" style={isToday ? {border:'1px solid rgba(253,185,39,0.3)'} : {}}>
            <div className="day-header" onClick={() => setOpen(isOpen ? null : prog.day)}>
              <div className="day-header-left">
                <div className={`day-dot ${isToday ? 'today' : ''}`}>{prog.emoji}</div>
                <div>
                  <div className="day-name">{prog.name} {isToday && <span style={{color:'var(--gold)',fontSize:'0.65rem',fontWeight:700,letterSpacing:1,textTransform:'uppercase',marginLeft:6}}>TODAY</span>}</div>
                  <div className="day-focus">{prog.focus} · {isToday ? `${doneCount}/${prog.drills.length} done` : `${prog.drills.length} drills`}</div>
                </div>
              </div>
              <span className={`chevron ${isOpen ? 'open' : ''}`}>▼</span>
            </div>
            {isOpen && (
              <div className="day-drills">
                {prog.drills.map(d => {
                  const completed = isDone(d.id)
                  return (
                    <div key={d.id} className="drill-item" onClick={() => isToday && toggle(d.id)}
                      style={!isToday ? {opacity:0.7,cursor:'default'} : {}}>
                      <div className={`drill-check ${completed ? 'done' : ''}`}>{completed && '✓'}</div>
                      <div className="drill-info">
                        <div className={`drill-name ${completed ? 'done' : ''}`}>{d.name}</div>
                        <div className="drill-desc">{d.desc}</div>
                      </div>
                      <div className="drill-badge">{d.time}</div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   TIPS TAB
═══════════════════════════════════════════════════════════ */
function TipsTab() {
  const cats = ['All', 'Shooting', 'Mental Game', 'Ball Handling', 'Footwork', 'Basketball IQ', 'Defense', 'Strength', 'Recovery', 'Court Vision', 'Progress']
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? TIPS : TIPS.filter(t => t.cat === filter)
  return (
    <>
      <div className="section-title">KOBE'S <span>PLAYBOOK</span></div>
      <div className="filter-row">
        {cats.map(c => (
          <button key={c} className={`tag ${filter===c?'active':''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      {shown.map((tip, i) => (
        <div key={i} className="tip-card">
          <div className="tip-header">
            <div className="tip-icon" style={{background: tip.color+'22'}}>{tip.icon}</div>
            <div>
              <div className="tip-title">{tip.title}</div>
              <div className="tip-cat">{tip.cat}</div>
            </div>
          </div>
          <div className="tip-body">{tip.body}</div>
        </div>
      ))}
    </>
  )
}
