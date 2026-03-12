# EduQuest — Course Admission Quiz System

A full-stack admission quiz system built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Ready to deploy on Vercel.

## Features

- 🏠 **Landing Page** — Browse 3 courses with details and pass requirements
- 📋 **Admission Quiz** — 10 timed MCQ questions (15 min), with live explanations
- 📊 **Results Page** — Circular score display, pass/fail with feedback
- 📝 **Enrollment Form** — 2-step form (personal info + academic details)
- 🎓 **Certificate** — Printable & downloadable PDF certificate with unique ID
- 🔧 **Admin Panel** — Add/edit/delete questions, view courses

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Click **Deploy** — no environment variables needed!

---

## Project Structure

```
quiz-app/
├── app/
│   ├── page.tsx          # Homepage / course selection
│   ├── quiz/page.tsx     # Quiz with timer
│   ├── result/page.tsx   # Score results
│   ├── enroll/page.tsx   # 2-step enrollment form
│   ├── certificate/page.tsx  # Certificate + PDF download
│   └── admin/page.tsx    # Admin panel
├── lib/
│   └── data.ts           # Questions, courses data
└── vercel.json           # Vercel config
```

## Customization

### Add/Edit Questions
Edit `lib/data.ts` to update the question bank, or use the Admin Panel at `/admin`.

### Add Courses
Edit the `COURSES` array in `lib/data.ts`.

### Change Passing Score
Each course in `lib/data.ts` has a `passingScore` field (0-100).

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Fonts**: Playfair Display + DM Sans
- **PDF**: html2canvas + jsPDF (client-side)
- **Deployment**: Vercel
