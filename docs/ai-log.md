# AI Use Log — FocusPulse

This log records AI assistance used during project work. Team members should add entries when AI materially contributes to code, tests, documentation, or design. AI output must be reviewed and verified by a team member before use.

## Entries

| Date | Task | AI assistance | Human review / verification | Result |
|---|---|---|---|---|
| 2026-12-08 | Evaluation-readiness planning | Helped identify missing repository documentation and propose templates for the Definition of Done, Sprint 4 retrospective, and user-feedback record. | Compared proposed file paths with the current `Bavly-creator/Agile` repository. Templates explicitly leave team-specific facts blank. | Documentation templates prepared; team must complete and approve them. |
| 2026-12-08 | Move FocusPulse engineering checks into the submission repository | Migrated the existing Jest unit tests, Cucumber Gherkin tests, ESLint setup, CI workflow, and required app/server modules from `Bavly-creator/Agile-wep` into `Bavly-creator/Agile`. | Reviewed the source files and compared the destination paths. GitHub Actions exposed two ESLint unused-variable errors (`Insights`, `Timer`), which were added to the browser-module allowlist. A fresh CI run was then inspected. | PR #10 CI run #17 passed: lint passed; 5 Jest suites and 52 tests passed; coverage was 100% statements, 94.61% branches, 100% functions, and 100% lines; 9 Gherkin scenarios and 28 steps passed. This evidence is for the PR branch and does not mean the changes are merged into `main`. |

## Team rules for AI use

- Treat AI-generated code, tests, and documentation as suggestions, not verified facts.
- Review generated code and understand it before committing or presenting it.
- Run relevant tests and checks; record actual results rather than assumed results.
- Never enter passwords, API keys, private student data, or other secrets into AI tools.
- Do not fabricate user feedback, retrospective outcomes, Jira work, test results, or deployment status.
- Disclose meaningful AI assistance in this log and follow the course's AI-use rules.

## Add future entries

Add a row for each substantial AI-assisted task, including the prompt/task summary, what the team changed, and how the result was verified.
