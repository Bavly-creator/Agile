# FocusPulse — AI Use Log

This log records material AI assistance used while preparing FocusPulse code, tests, and project documentation. It is intended to support transparency, not to replace team review. AI output is a suggestion until a team member checks it against the repository, runs the relevant verification, and understands it.

## Recorded uses

| Date | Task | AI assistance | Human verification / review | Result and status |
|---|---|---|---|---|
| 2026-12-08 | Evaluation-readiness planning | Helped identify documentation gaps and prepare a Definition of Done, retrospective, user-feedback protocol, and demo runbook. | Repository paths and available evidence were checked. Team-specific facts were left for confirmation rather than invented. | Documentation prepared for team review. |
| 2026-12-08 | Application integration and engineering checks | Assisted with planning and reviewing integration of the frontend, Node.js/Express server, ESLint, Jest, Cucumber/Gherkin, and GitHub Actions. | The team reviewed the integrated project and CI results. The successful CI run is linked below. | Integration PR #13 merged. |
| 2026-12-09 | Jira completion review | Helped summarize the Agile Project backlog and sprint status. | Jira project AP was checked: 5 Epics and 19 Stories (24 issues total) were Done; all four board sprints were Closed at the time of review. | Status snapshot documented. This does not establish that a retrospective or user-feedback sessions occurred. |
| 2026-12-09 | Repository documentation cleanup | Assisted with reviewing repository structure, README links, coursework folders, and evaluation evidence. | Repository tree and CI evidence were compared. Documentation was reviewed through pull requests. | Documentation-only cleanup merged. |
| 2026-12-09 | Final repository maintenance | Helped compare branch state, pull requests, and the latest main CI evidence. | Main CI Run #38 was inspected job-by-job and its test output was checked. | Current main commit `5253760` passed CI. |
| 2026-12-10 | Final submission documentation | Helped rewrite the evaluation checklist, Definition of Done proposal, demo runbook, user-feedback study protocol, Sprint 4 retrospective discussion draft, and this AI log. | The current README and existing docs were read; Run #38 logs, published v1.0 release, and repository tree were checked. No user-feedback results, meeting outcomes, or team approvals were fabricated. | Documentation updates prepared on a separate review branch for team discussion. |

## Verified engineering evidence referenced in this log

[GitHub Actions Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412) checked main commit `5253760f021091c81ad35b5966cd24c88c6a55e0` and completed successfully:

- ESLint passed.
- 5 Jest suites and 52 unit tests passed.
- Statement coverage: 100%.
- Branch coverage: 94.61%.
- Function coverage: 100%.
- Line coverage: 100%.
- 9 Gherkin scenarios and 28 steps passed.
- Coverage artifact uploaded.

## Team rules for responsible AI use

1. Team members remain responsible for every submitted line of code and documentation.
2. Review AI-generated content for correctness, relevance, and consistency with the actual project.
3. Run tests and checks; never report an assumed result as a measured result.
4. Do not enter passwords, API keys, private student records, or other secrets into AI tools.
5. Do not invent user interviews, participant quotations, sprint discussions, approvals, or team contributions.
6. Follow the university's rules for AI disclosure and permitted use.
7. If AI-generated code is used, the responsible team member must be able to explain its behavior, limitations, and tests.

## How to add an entry

Add one row when AI materially contributes to a task. Record the date, task, type of assistance, what a human checked, and the actual outcome. If the suggestion was rejected or substantially rewritten, record that too.
