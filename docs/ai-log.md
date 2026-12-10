# FocusPulse — AI Use Log

This log records material AI assistance used during development, testing review, and final documentation. AI output is assistance, not proof. Team members remain responsible for reviewing, understanding, and verifying every submitted item.

## Recorded uses

| Date | Task | AI assistance | Human verification / evidence | Status |
|---|---|---|---|---|
| 2026-12-08 | Evaluation-readiness planning | Helped identify documentation gaps and draft DoD, retrospective, feedback protocol, and demo runbook. | Compared proposed documents with repository structure and available project evidence. | Documentation prepared for team review. |
| 2026-12-08 | Integration and engineering checks | Assisted with planning/review of frontend, Node.js/Express, ESLint, Jest, Cucumber/Gherkin, and GitHub Actions integration. | Integration PR #13 and its CI evidence were reviewed. | PR #13 merged. |
| 2026-12-09 | Jira completion review | Helped summarize AP backlog, Epics, Stories, and Sprint state. | Jira AP snapshot showed 5 Epics, 19 Stories, and four closed Sprints; all listed issues were Done. | Snapshot documented; not evidence of a retrospective meeting or user study. |
| 2026-12-09 | Repository documentation cleanup | Assisted with reviewing README links, repository structure, and evaluation evidence. | Repository files and CI evidence were checked. | Documentation cleanup merged. |
| 2026-12-09 | Final documentation review | Helped prepare DoD, Sprint 4 retrospective discussion draft, user-feedback review, and demo script. | Existing documentation and project records were reviewed. | Documentation was committed to main through PR #18. |
| 2026-12-10 | Final evaluation closeout | Compared instructor requirements with the current main branch, CI run, Jira records, and documentation. Identified missing user-study, chart, end-to-end demo, peer-evaluation, and rehearsal evidence. | Latest main commit `7d93d6989f245b6bbc0377147923253b6e97f923` and [CI Run #46](https://github.com/Bavly-creator/Agile/actions/runs/48429828115) were checked. | Updated readiness status and added three blank participant-record templates; no participant results were fabricated. |

## Verified engineering evidence

- [CI Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412): 5 Jest suites and 52 tests passed; statement/function/line coverage 100%; branch coverage 94.61%; 9 Gherkin scenarios and 28 steps passed.
- [CI Run #46](https://github.com/Bavly-creator/Agile/actions/runs/48429828115): latest main commit `7d93d69` completed successfully after the documentation closeout.

Use Run #38 for the detailed coverage figures. Run #46 is the latest successful CI run; do not assume its exact coverage figures without checking its artifacts.

## Responsible AI use rules

1. Team members must understand and be able to explain code they submit.
2. Review AI-generated content against the actual source code, Jira records, and test results.
3. Run checks and preserve their real output; never report an assumed result as measured.
4. Never fabricate user interviews, participant quotes, meeting minutes, approvals, commits, or individual contributions.
5. Do not enter passwords, API keys, or private student information into AI tools.
6. Follow the university's AI-use and disclosure rules.
7. Record material AI assistance and the human verification performed.

## Adding a new entry

Record the date, task, assistance provided, what a human checked, and the actual outcome. Note if the suggestion was rejected or substantially changed.
