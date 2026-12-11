# MiniBank

MiniBank is a frontend-only banking dashboard built with **React**, **TypeScript**, and **Vite**. It is a learning project for Git branching workflows and Jenkins CI/CD.

> **Status:** Application skeleton only. The layout, navigation, and placeholder pages are in place. No banking functionality, backend, database, or payment processing is implemented.

## Tech Stack

| Tool       | Purpose                                 |
| ---------- | --------------------------------------- |
| React      | UI library                              |
| TypeScript | Static typing                           |
| Vite       | Dev server and production bundler       |
| CSS        | Styling (plain CSS, no UI framework)    |
| ESLint     | Code-quality linting                    |
| npm        | Package management and scripts          |

## Prerequisites

- [Node.js](https://nodejs.org/) **20.19+** or **22.12+** (developed on Node 22)
- npm **10+** (bundled with Node.js)
- [Git](https://git-scm.com/)

Check your versions:

```bash
node --version
npm --version
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/MiniBank.git
cd MiniBank
```

Replace `<your-username>/MiniBank` with the actual repository path.

### 2. Install dependencies

```bash
npm ci
```

`npm ci` installs the exact dependency versions recorded in `package-lock.json`, so every developer and every CI build gets the same versions. It fails instead of silently changing versions if `package-lock.json` and `package.json` disagree.

Use `npm install` only when you add, remove, or upgrade a dependency. It updates `package-lock.json`, which you then commit together with `package.json`.

> **Important:** `package-lock.json` must be committed to the repository. `npm ci` (and therefore the CI pipeline) will not run without it.

### 3. Start the development server

```bash
npm run dev
```

Open the URL printed in the terminal (by default http://localhost:5173). The page reloads automatically when you edit source files.

## Available Scripts

| Command             | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Starts the Vite development server with hot module replacement. |
| `npm run build`     | Type-checks the project and creates a production build in `dist/`. |
| `npm run preview`   | Serves the production build from `dist/` locally.               |
| `npm run lint`      | Runs ESLint on the project.                                     |
| `npm run typecheck` | Runs the TypeScript compiler without producing a build.         |

For CI pipelines, prefer `npm ci` over `npm install` so the exact versions in `package-lock.json` are installed:

```bash
npm ci
npm run lint
npm run build
```

## Project Structure

```
MiniBank/
├── public/                     # Static files served as-is (favicon)
├── src/
│   ├── app/                    # Root App component and app-level layout styles
│   ├── components/
│   │   ├── layout/             # Header and Sidebar
│   │   ├── dashboard/          # Dashboard widgets (balance, summary cards, recent transactions)
│   │   └── Icon.tsx            # Inline SVG icons (no icon library dependency)
│   ├── config/                 # Static app configuration (navigation items)
│   ├── pages/                  # Page-level components (Dashboard, placeholder pages)
│   ├── styles/                 # Global styles and design tokens (CSS custom properties)
│   ├── types/                  # Shared TypeScript types
│   └── main.tsx                # Application entry point
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry used by Vite
├── tsconfig*.json              # TypeScript configuration
└── vite.config.ts              # Vite configuration
```

Each component keeps its styles in a CSS file next to it (for example `Header.tsx` and `Header.css`). Shared colors, spacing, and sizes are defined once as CSS custom properties in `src/styles/index.css`.

## Navigation

The sidebar has four sections:

- **Dashboard**: welcome message, available balance placeholder, summary cards, and a recent transactions placeholder
- **Fund Transfer**: placeholder page
- **P2M Payment**: placeholder page
- **Transactions**: placeholder page

Navigation uses React state, so no routing library is installed. On screens 768px wide or narrower, the sidebar turns into a slide-out drawer that opens from the menu button in the header.
