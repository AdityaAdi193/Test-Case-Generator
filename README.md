# TestGen AI – AI Test Case Generator

A portfolio project for QA engineers. Enter a user story, select test categories, and generate structured sample test cases that can be reviewed, approved, and exported as CSV.

> **Current status:** Phase 1 frontend prototype. The generator currently uses clearly labelled sample templates; it does not call an AI model yet. Gemini/API integration can be added in a later phase.

## Features

- Enter a user story or software requirement
- Select Functional, Negative, Boundary, Security, and Validation test types
- Choose 5, 10, 15, or 20 test cases
- View test scenarios, preconditions, steps, test data, expected results, priority, and status
- Approve generated test cases
- Export test cases to CSV
- Responsive React + TypeScript interface

## Tech stack

- React
- TypeScript
- Vite
- lucide-react
- CSS

## Run locally

Requirements: Node.js LTS and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Verify and build

```bash
npx tsc -b
npm run build
```

## Project structure

```text
src/
├── components/
│   ├── Header.tsx
│   ├── RequirementInput.tsx
│   ├── StatsCards.tsx
│   └── TestCaseTable.tsx
├── types/
│   └── testCase.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Suggested next phases

1. Connect a backend built with Node.js and Express.
2. Integrate a server-side Gemini API call. Never expose API keys in frontend code.
3. Validate AI output with Zod.
4. Add persistence using SQLite/Prisma.
5. Add API tests with Postman and UI tests with Playwright.

## GitHub upload

Create a new empty GitHub repository, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Initial TestGen AI frontend"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own repository URL.