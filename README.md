# FocusPulse

FocusPulse is a student-focused study workspace for managing courses, tasks, study plans, focus sessions, notes, and academic progress. The frontend is built with HTML, CSS, and vanilla JavaScript; a small Node.js/Express server provides account and optional Pulse AI endpoints.

**Live application:** https://agile.up.railway.app  
**Repository:** https://github.com/Bavly-creator/Agile

## Features

- Dashboard for courses, tasks, deadlines, and study activity.
- Course management, daily goals, and study planning.
- Focus timer, breaks, session history, and progress tracking.
- Notes, streaks, achievements, and study groups.
- Responsive layouts and light/dark themes.
- Optional Pulse AI features through the server-side Gemini integration.

## Technology

- Frontend: HTML, CSS, vanilla JavaScript.
- Backend: Node.js and Express in `server/`.
- Account storage: JSON file managed by `server/db.js`.
- AI: Google Gemini, when a server-side API key is configured.
- Quality: ESLint, Jest, Cucumber/Gherkin, and GitHub Actions.

## Run locally

**Requirements:** Node.js 20 or newer.

1. Clone the repository and open a terminal in the repository root.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `server/.env.example` to `server/.env`.
4. Add `GEMINI_API_KEY` to `server/.env` only if you want to enable Pulse AI.
5. Start the application:
   ```bash
   npm start
   ```
6. Open http://localhost:3000.

The root scripts install the server dependencies and start the Express server. The server serves the frontend and API from the same origin. Never commit `server/.env`, API keys, or files under `server/data/`.

## Tests and quality checks

Run these commands from the repository root:

```bash
npm run lint
npm test
npm run test:coverage
npm run test:bdd
```

The GitHub Actions workflow runs lint, unit tests with coverage enforcement, and Gherkin scenarios on pushes to `main`/`master` and on pull requests.

**Latest main CI run:** [Run #36 — successful](https://github.com/Bavly-creator/Agile/actions/runs/48401676556). Lint, unit tests with coverage, Gherkin scenarios, and coverage artifact upload all completed successfully.

**Detailed test metrics:** [Run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098) recorded 52 unit tests, 9 Gherkin scenarios / 28 steps, 100% statement/function/line coverage, and 94.61% branch coverage. These are historical measured results; use the latest run's artifact when reporting current counts.

## Repository map

| Path | Purpose |
|---|---|
| `index.html` and other root HTML files | Main application pages |
| `css/` | Stylesheets |
| `js/` | Frontend behavior and modules |
| `server/` | Express server, authentication, AI routes, and data access |
| `tests/` | Jest unit tests |
| `features/` | Cucumber/Gherkin scenarios and step definitions |
| `docs/` | Project process, evaluation, and team documentation |

Earlier coursework work is preserved on separate Git branches: `week5-quality` and `lab6`. Those folders are not part of the current `main` tree, so switch to the relevant branch to view that coursework.

## Deployment notes

The production application is hosted on Railway at the URL above. Configure secrets such as `GEMINI_API_KEY` in Railway's environment settings, not in source control. The server does not create demo accounts when `NODE_ENV=production`; users can use guest mode or register a normal account.

Account records are stored by the server in its JSON data file. Study workspace data is stored in browser localStorage and is not automatically synchronized between devices. Confirm the Railway storage/persistence configuration before relying on server-side account data across redeployments.

## Coursework documentation

- [Evaluation readiness](docs/evaluation-readiness.md)
- [Definition of Done proposal](docs/definition-of-done.md)
- [Demo script](docs/demo-script.md)
- [User feedback record](docs/user-feedback.md)
- [Sprint 4 retrospective](docs/retrospective-sprint-4.md)
- [AI use log](docs/ai-log.md)
