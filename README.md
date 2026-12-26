<p align="center">
  <img src="./public/screenshots/home-dark.png" alt="PrepFlash — The Complete Interview Success Platform" width="100%"/>
</p>

<h1 align="center">⚡ PrepFlash</h1>
<h3 align="center">The Complete AI-Powered Interview & Career Preparation Platform</h3>

<p align="center">
  <em>From AI-powered practice to career roadmaps — everything you need to ace your next interview.</em>
</p>

<p align="center">
  <a href="https://github.com/Taiyorath/prepflash--main-/stargazers"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/Taiyorath/prepflash--main-?style=for-the-badge&color=5b86e5"/></a>
  <a href="https://github.com/Taiyorath/prepflash--main-/commits/main"><img alt="Last Commit" src="https://img.shields.io/github/last-commit/Taiyorath/prepflash--main-?style=for-the-badge&color=36d1dc"/></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge"/></a>
  <img alt="React" src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript"/>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite"/>
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%26%20DB-ffca28?style=for-the-badge&logo=firebase"/>
  <img alt="Groq" src="https://img.shields.io/badge/Groq-AI%20Inference-f55036?style=for-the-badge"/>
</p>

---

## 🖼️ Screenshots

### 🌙 Dark Mode — Landing Page
<img src="./public/screenshots/home-dark.png" alt="PrepFlash Dark Mode Home" width="100%"/>

### ☀️ Light Mode — Landing Page
<img src="./public/screenshots/home-light.png" alt="PrepFlash Light Mode Home" width="100%"/>

### 🔐 Authentication — Login & Sign Up
<img src="./public/screenshots/login.png" alt="PrepFlash Login Page" width="100%"/>

### 📄 Resume Builder & ATS Score Checker
<img src="./public/screenshots/ats-checker.png" alt="PrepFlash ATS Score Checker" width="100%"/>

### 📱 Mobile Experience
<table>
  <tr>
    <td align="center">
      <img src="./public/screenshots/mobile-home.png" alt="PrepFlash Mobile Home" width="340"/>
      <br/><sub><b>Mobile Home</b></sub>
    </td>
    <td align="center">
      <img src="./public/screenshots/mobile-menu.png" alt="PrepFlash Mobile Menu Open" width="340"/>
      <br/><sub><b>Mobile Navigation</b></sub>
    </td>
  </tr>
</table>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎙️ **Voice AI Interview** | Real-time voice conversation with AI interviewer — speech recognition + text-to-speech with echo suppression |
| 🎥 **Video Interviews** | Record, upload, and get AI-scored video mock interviews powered by Mux |
| 💬 **Chat Practice** | Interactive technical chat sessions with instant AI feedback |
| 🧠 **Behavioral Mastery** | STAR-method behavioral scenario practice and games |
| ❓ **Aptitude Quiz Hub** | Topic-wise aptitude practice with smart question banks |
| 📄 **ATS Resume Checker** | Upload PDF resume, get an ATS compatibility score and improvement tips |
| 🗂️ **Flashcard Prep Kit** | Role-specific flashcards, quiz modules, and personalized prep paths |
| 🗺️ **Learning Roadmaps** | WebDev, AI/ML course toolkits and structured roadmaps |
| 💼 **Project Showcase** | Showcase projects with AI-generated checkpoints and milestones |
| 🔍 **Internship Finder** | Real-time tech internship scraper across locations and roles |
| 📰 **Tech News Feed** | Live tech industry news aggregator |
| 👤 **User Profile** | History tracking, achievement badges, and performance stats |
| 🌗 **Dark / Light Mode** | Full theme toggle support with smooth transitions |

---

## 🏗️ System Architecture

The repository is a **modular full-stack monorepo**:

| Service | Tech Stack | Port | Purpose |
|---|---|---|---|
| **Frontend Web App** | React 18, Vite, TypeScript, TailwindCSS, Radix UI | `:8080` | Interactive UI with theme switching, responsive layouts, dashboards, and practice hubs |
| **API Generation Server** | Express, Node.js, TypeScript (`server.ts`) | `:3001` | AI generation proxy for flashcards, behavioral scenarios, and interview vault |
| **Internship Scraper** | Node.js, Express, Cheerio, Axios | `:3000` | Real-time scraper for tech internships |
| **Interview Backend** | Python, Django, SQLite | `:8000` | Advanced mock interview scoring and session management |

### 🤖 AI Engine Hierarchy
```
1. Groq (Primary)  →  Ultra-fast llama3/mixtral inference
2. Gemini (Fallback) →  Google Gemini Flash (when Groq unavailable)
```

---

## 📁 Project Structure

```text
prepflash/
├── src/
│   ├── core/                   # Configs, contexts, services, types
│   │   ├── config/             # AI (Groq / Gemini) configuration
│   │   ├── contexts/           # AuthContext, ThemeContext
│   │   ├── services/           # GroqService, GeminiService, AIService, ProjectService
│   │   └── types/              # Global TypeScript types
│   ├── features/               # Feature modules (domain-driven)
│   │   ├── aptitude/           # Aptitude quizzes & question banks
│   │   ├── behavioral/         # Behavioral mastery hub & games
│   │   ├── chat-practice/      # Technical chat practice sessions
│   │   ├── community/          # Forums, study groups, daily challenges
│   │   ├── interview/          # Video, voice, live AI conversation, feedback
│   │   ├── jobs/               # Career tech hub & job roles
│   │   ├── learning/           # Toolkits, roadmaps, WebDev & AI/ML courses
│   │   ├── news/               # Tech industry news feed
│   │   ├── prep-kit/           # Flashcards, quiz modules, role prep
│   │   ├── profile/            # User profile, history, badges
│   │   ├── projects/           # Project showcase & AI checkpoints
│   │   └── resume/             # ATS resume checker & builder
│   ├── pages/                  # Top-level route pages
│   ├── shared/                 # Shared UI, hooks, layouts, utils
│   ├── data/                   # Static datasets, templates, role definitions
│   ├── lib/                    # External SDK wrappers (Firebase, Mux)
│   └── styles/                 # Global styles & typography
├── docs/                       # Project documentation & guides
├── scripts/                    # Deployment & debug scripts
├── Internship-scrapper/        # Internship scraper service (port 3000)
├── Interview_backend/          # Django mock interview service (port 8000)
├── server.ts                   # Express backend proxy (port 3001)
└── vite.config.ts              # Vite build & proxy configuration
```

---

## 🚀 Quickstart

### 1. Clone & Install
```bash
git clone https://github.com/Taiyorath/prepflash--main-.git
cd prepflash--main-
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
```
Fill in the required keys in `.env`:
```env
# AI (at least one required)
VITE_GROQ_API_KEY=gsk_...
VITE_GEMINI_API_KEY=AIza...

# Firebase
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...

# Mux (Video)
MUX_TOKEN_ID=...
MUX_TOKEN_SECRET=...
```

### 3. Run All Services

| Service | Command | URL |
|---|---|---|
| Frontend | `npm run dev` | http://localhost:8080 |
| API Server | `npx tsx server.ts` | http://localhost:3001 |
| Internship Scraper | `cd Internship-scrapper && node index.js` | http://localhost:3000 |
| Interview Backend | `cd Interview_backend && python manage.py runserver` | http://localhost:8000 |

---

## 🔑 Key Technologies

<table>
  <tr>
    <td><b>React 18</b> + TypeScript</td>
    <td>Component-based UI with full type safety</td>
  </tr>
  <tr>
    <td><b>Vite 5</b></td>
    <td>Lightning-fast HMR dev server and build tool</td>
  </tr>
  <tr>
    <td><b>TailwindCSS</b> + Radix UI</td>
    <td>Utility-first styling + accessible primitives</td>
  </tr>
  <tr>
    <td><b>Firebase</b></td>
    <td>Auth (Google, GitHub, Email), Firestore, Storage</td>
  </tr>
  <tr>
    <td><b>Groq API</b></td>
    <td>Primary AI inference (Llama 3, Mixtral) — ultra-low latency</td>
  </tr>
  <tr>
    <td><b>Google Gemini</b></td>
    <td>Fallback AI model for generation tasks</td>
  </tr>
  <tr>
    <td><b>Mux</b></td>
    <td>Video upload, processing, and playback for video interviews</td>
  </tr>
  <tr>
    <td><b>Web Speech API</b></td>
    <td>Browser-native voice recognition for voice interviews</td>
  </tr>
  <tr>
    <td><b>Express + Django</b></td>
    <td>Backend microservices for AI proxy and interview scoring</td>
  </tr>
</table>

---

## 📚 Documentation

All detailed docs live in the [`docs/`](./docs) folder:

- 📦 **[Deployment Guide](./docs/guides/VERCEL_DEPLOYMENT_GUIDE.md)** — Vercel deployment steps
- 🔥 **[Firebase Setup](./docs/guides/FIREBASE_SETUP_GUIDE.md)** — Firebase project configuration
- 🎬 **[Cloudinary Setup](./docs/guides/CLOUDINARY_SETUP_GUIDE.md)** — Media storage setup
- 🏛️ **[API Architecture](./docs/architecture/API_ARCHITECTURE.md)** — Backend design decisions
- 🎙️ **[Interview Improvements](./docs/features/INTERVIEW_IMPROVEMENTS.md)** — Voice & video interview tech notes
- 📜 **[GitHub MIT License Guide](./docs/guides/GITHUB_MIT_LICENSE_GUIDE.md)** — Guide on MIT open-source licensing & GitHub setup

---

## 📄 License

This project is open-source and available under the [MIT License](./LICENSE).

You are free to use, modify, distribute, and sell copies of the software for personal or commercial projects with proper copyright attribution.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/Taiyorath">Taiyorath</a>
</p>

