# AI Use Log — FocusPulse

This log records AI assistance used during project work. Team members should add entries when AI materially contributes to code, tests, documentation, or design. AI output must be reviewed and verified by a team member before use.

## Entries

| Date | Task | AI assistance | Human review / verification | Result |
|---|---|---|---|---|
| 2026-12-08 | Evaluation-readiness planning | Helped identify missing repository documentation and propose templates for the Definition of Done, Sprint 4 retrospective, and user-feedback record. | File paths and current repository contents were checked. Team-specific facts remain intentionally blank until the team confirms them. | Documentation templates prepared; team approval and factual completion remain required. |
| 2026-12-08 | Integrate FocusPulse application and engineering checks | Helped integrate the root-level frontend, Node server, ESLint configuration, Jest unit tests, Cucumber/Gherkin tests, GitHub Actions workflow, and evaluation documentation into the current `main` history. | Source-branch CI run #17 and post-merge main CI run #19 were inspected. The main run completed successfully; the team still needs to review and understand the implementation before presenting it. | PR #13 merged. Main CI run #19 passed: lint passed; 5 Jest suites and 52 tests passed; coverage was 100% statements, 94.61% branches, 100% functions, and 100% lines; 9 Gherkin scenarios and 28 steps passed. [Main CI run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098). |
| 2026-12-09 | Jira completion review | Rechecked the Agile Project backlog, issue statuses, and board sprint states. | Queried all 24 project issues and independently rechecked all four board sprints. | All 24 issues (5 Epics and 19 Stories) were Done; all four AP board sprints were Closed. This status check does not by itself establish retrospective, user-feedback, or burndown evidence. |
| 2026-12-08 | Demo rehearsal and user-feedback preparation | Drafted a 10-minute demo run-of-show and a short, repeatable user-testing protocol for the feedback record. | Drafts are based on Jira story ownership and existing feature descriptions. Team members must confirm speaker assignments, rehearse the demo, and collect actual feedback from real users. | Added `docs/demo-script.md` and a suggested test protocol to `docs/user-feedback.md`. These are preparation materials, not evidence that the demo was rehearsed or users were tested. |
| 2026-12-09 | Repository documentation cleanup | Reviewed the main branch structure, README, evaluation checklist, CI workflow, and coursework documentation. | Compared documentation claims with the Railway URL, CI evidence, and Jira completion/sprint state. | PR #16 merged as a documentation-only change. No application code, deployment settings, or team-owned feedback/retrospective facts were changed. |
| 2026-12-09 | Final repository maintenance review | Compared all 15 remote branches against `main`, checked open pull requests, and inspected the latest GitHub Actions run. | Branch comparisons identified unmerged coursework and feature work; latest main CI run #36 was checked job-by-job. | Updated README and evaluation links to the current successful run, corrected the repository map so it does not claim Lab 6/Week 5 folders are on `main`, and retained branches with unique commits rather than deleting team work. |

## Team rules for AI use

- Treat AI-generated code, tests, and documentation as suggestions, not verified facts.
- Review generated code and understand it before committing or presenting it.
- Run relevant tests and checks; record actual results rather than assumed results.
- Never enter passwords, API keys, private student data, or other secrets into AI tools.
- Do not fabricate user feedback, retrospective outcomes, Jira work, test results, or deployment status.
- Disclose meaningful AI assistance in this log and follow the course's AI-use rules.

## Add future entries

Add a row for each substantial AI-assisted task, including the prompt/task summary, what the team changed, and how the result was verified.
