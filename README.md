# 🪞 Who Am I — Cinematic Identity Platform

<p align="center">
  <b>A cinematic system for identity discovery and soul-based connection.</b><br/>
  <i>Not a personality test… a mirror for your soul.</i>
</p>

<p align="center">
  <img src="./screenshot.png" alt="Who Am I Screenshot" />
</p>

<p align="center">
  <a href="https://LU133X.github.io/who-am-i" target="_blank">
    <img src="https://img.shields.io/badge/🚀_Enter_the_Experience-c9a53b?style=for-the-badge" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase" />
</p>

---

## ✨ Overview

**Who Am I** is a cinematic identity discovery platform that evolved into a **soul-based social network**.

It blends:

* psychological modeling
* cinematic UX
* social matching

…to create a completely new kind of interactive experience.

---

## 🎬 The Experience

1. Enter a world (Anime, Movies, Series, Books)
2. Take a cinematic personality journey
3. Get matched with a character that reflects you
4. Discover your **Archetype**
5. Connect with others based on **real compatibility**

---

## 🚀 Live Demo

<p align="center">
  <a href="https://LU133X.github.io/who-am-i" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-View_Now-c9a53b?style=for-the-badge" />
  </a>
</p>

---

## 🧠 Core Engine (WhoAmIEngine)

The platform is powered by a custom-built identity engine:

### Algorithms Used

* **Cosine Similarity** → measures alignment between user traits & characters
* **Softmax Normalization** → converts raw scores into probabilities
* **Conflict Detection** → detects internal contradictions in personality
* **Archetype Classification** → assigns identity type:

> Leader • Thinker • Rebel • Protector

---

## 🌐 Social Core (Phase 2)

The project evolved into a **social identity network**:

* 🔍 Explore real users with compatibility %
* 🤝 Send & accept connection requests
* 🔔 Notifications system (pending + expandable)
* 👤 Visit profiles: `/profile/:userId`
* ⚖️ Compare identities between users
* 🏆 Leaderboard (Depth Score)

---

## 🎯 Key Features

| Feature                | Description                           |
| ---------------------- | ------------------------------------- |
| 🎨 Cinematic UI        | Glassmorphism + golden glow (#c9a53b) |
| 🧠 Identity Engine     | Multi-layer personality analysis      |
| 🌐 Social Matching     | Compatibility-based connections       |
| 🔐 Authentication      | Supabase Auth (Email + OAuth ready)   |
| 📊 Leaderboard         | Hall of Mirrors                       |
| ⚔️ Identity Clash      | Compare personalities                 |
| 🌍 Arabic Support      | Full RTL + i18n                       |
| ⌨️ Keyboard Navigation | Smooth portal navigation              |

---

## 🏗️ Architecture Overview

### Frontend

* React 19 + TypeScript
* Tailwind CSS
* Framer Motion (cinematic transitions)
* React Router

### Backend

* Supabase:

  * PostgreSQL (database)
  * Auth (authentication)
  * Storage
  * Realtime (planned)

---

## 🔄 Data Flow (Simplified)

```text
User → Quiz → WhoAmIEngine → Result
         ↓
     Supabase (store)
         ↓
Matching Service → Other Users
         ↓
Connections System
```

---

## 📁 Project Structure (Simplified)

```bash
src/
├── components/      # UI + Layout + Effects
├── pages/           # Main pages (8)
├── engine/          # Personality algorithms
├── services/        # Supabase logic (matching, profiles, connections)
├── contexts/        # Auth + Language
├── hooks/           # Custom hooks
├── data/            # Worlds & characters
├── utils/           # Helpers
├── App.tsx
└── main.tsx
```

---

## 📊 Project Stats

| Metric        | Value   |
| ------------- | ------- |
| Files         | ~75     |
| Lines of Code | ~18,000 |
| Pages         | 8       |
| Services      | 5       |
| Engines       | 2       |

---

## 🎮 Pages

| Page        | Route               | Description            |
| ----------- | ------------------- | ---------------------- |
| Home        | `/`                 | Portals + Souls Strip  |
| Portal      | `/portal/:category` | Worlds navigation      |
| Quiz        | `/quiz/:workId`     | Identity experience    |
| Profile     | `/profile/:userId`  | User profile + connect |
| Explore     | `/explore`          | Discover users         |
| Compare     | `/compare`          | Compare identities     |
| Leaderboard | `/leaderboard`      | Depth ranking          |
| Auth        | `/auth`             | Login / Register       |

---

## 🧭 Roadmap

### ✅ Phase 1 — Core System

* Supabase integration
* Identity engine
* Authentication

### ✅ Phase 2 — Social Core

* Explore
* Matching
* Connections
* Notifications

### ⏳ Phase 3 — Expansion

* Soul Stories (24h)
* Activity Feed
* Soul Rooms (real-time chat)
* Daily Mirror
* Achievements System

---

## 🚀 Getting Started

```bash
git clone https://github.com/LU133X/who-am-i.git
cd who-am-i
npm install
npm run dev
```

### Environment Variables

Create `.env`:

```env
VITE_SUPABASE_URL=your-url
VITE_SUPABASE_ANON_KEY=your-key
```

---

## 🎨 Design Philosophy

* Experience > Interface
* Emotion-driven interaction
* Identity as a journey, not a result
* Cinematic immersion over dashboards

---

## 👨‍💻 Author

**Malek Luka**
Product Engineer & Entrepreneur

Instagram: @lu.x13_

---

## 📄 License

MIT License © 2026 Malek Luka

---

## ⭐ Support

If you like the project, consider giving it a **star ⭐ on GitHub**.
