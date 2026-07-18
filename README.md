# React Task Badge Board

## Project Overview
A production-ready React + Vite task board that demonstrates:
- Functional components
- Props
- `useState` state management
- `map()` rendering
- Conditional rendering
- Reusable UI components
- State-based filtering

## Folder Structure
```
react-task-badge-board/
├── public/
│   ├── favicon.ico
│   └── logo.png
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── TaskCard/
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskCard.css
│   │   ├── Badge/
│   │   │   ├── Badge.jsx
│   │   │   └── Badge.css
│   │   ├── FilterButtons/
│   │   │   ├── FilterButtons.jsx
│   │   │   └── FilterButtons.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── data/
│   │   └── tasks.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── .gitignore
```

## Installation
```bash
npm install
```

## Features
- Task cards with:
  - Title
  - Description
  - Status badge (Completed / Pending)
  - Priority badge (High / Medium / Low)
- Filtering using `useState()`:
  - All
  - Completed
  - Pending
  - High Priority
  - Medium Priority
  - Low Priority
- Responsive UI (desktop/tablet/mobile)
- Glassmorphism navbar and modern dashboard styling

## Run Commands
```bash
npm run dev
```

Build:
```bash
npm run build
```

Preview build:
```bash
npm run preview
```

## Deployment
Deploy as a new Vercel project:
1. Push the project to a Git repository.
2. Create a new Vercel project.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.

Vercel will automatically deploy the production build.

