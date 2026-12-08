# FocusPulse — Project Evaluation Readiness

Use this page to track evidence before the course evaluation. A checkbox is marked only when evidence has been checked. Team-owned activities are not marked complete based on templates.

## Application and MVP
- [ ] Public deployed URL opens successfully.
- [ ] All four agreed MVP epics work end to end on the deployed application.
- [ ] The project's key business rule is demonstrated and tested end to end.
- [ ] The team has recorded the exact deployed URL and the date it was verified.

## Engineering and CI
- [x] CI runs on pull requests and the integration branch. The workflow is in `.github/workflows/ci.yml`; a PR run passed before integration and the post-merge push to `main` passed.
- [x] Lint passes on `main`.
- [x] Automated unit tests pass on `main` (5 suites, 52 tests).
- [x] Measured test coverage exceeds 80% on `main`: 100% statements, 94.61% branches, 100% functions, and 100% lines.
- [x] At least five Gherkin scenarios pass on `main`: 9 scenarios and 28 steps passed.
- [ ] The team can explain the tests and code it committed.

**Engineering evidence:** [GitHub Actions main CI run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098). All job steps completed successfully. The run uploaded a `coverage-report` artifact.

## Release and Agile evidence
- [ ] A `v1.0` release tag exists in the correct repository.
- [x] Jira has at least 15 stories (19 stories currently exist in project AP).
- [x] All 19 story descriptions contain Given–When–Then acceptance criteria.
- [x] Every Sprint has a recorded Sprint Goal (AP Sprints 1–4 each have a goal).
- [ ] A burndown or velocity chart is available on the Jira board and reflects executed sprint data. All four sprints are currently Future, so there is no completed sprint data to report.
- [ ] The team-approved Definition of Done is recorded. A proposed checklist exists, but team agreement is not yet recorded.
- [ ] Sprint 4 retrospective action items are recorded from the actual team discussion.
- [ ] Feedback from at least three real users is recorded.
- [x] `docs/ai-log.md` is present and records the merged code integration, CI evidence, and Jira review.

**Jira evidence:** [Agile Project board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2). Current snapshot: 24 issues (5 epics and 19 stories); all 24 are To Do; AP Sprints 1–4 are Future. The sprint goals and all 19 story acceptance criteria were checked. Do not treat backlog setup as completed sprint delivery.

## Team contribution and presentation
- [x] Every member has attributable commits in the repository history:
  - Bavly Romany — [commit](https://github.com/Bavly-creator/Agile/commit/ae0aedcf037eea37ff192e71cb855e31cf216607)
  - Nicole Aziz — [commit](https://github.com/Bavly-creator/Agile/commit/c1876eeaf732b8b9e70f9ea5d44aefe7e765e4ff)
  - David Gerges — [commit](https://github.com/Bavly-creator/Agile/commit/0585650a422e529669c7c87f0e1541ed1457e316)
  - David Alber — [commit](https://github.com/Bavly-creator/Agile/commit/a41aca06f215bc46ef143976b9739d239ecc5cc5)
  - Mina Ehab — [co-author attribution](https://github.com/Bavly-creator/Agile/commit/2ca50ed38ff50eaf7f0dec570cd8dfc17904cd3f)
- [ ] Peer evaluation form is completed as instructed by the course.
- [ ] Every member can explain one delivered story, its acceptance criteria, and its commit or PR.
- [ ] Every member can explain their code and a relevant test.
- [ ] The team has practised a demo of no more than 10 minutes.
- [ ] Every member has a speaking part.

## Evidence links

- **Repository:** https://github.com/Bavly-creator/Agile
- **Integration PR:** https://github.com/Bavly-creator/Agile/pull/13
- **Deployed app:** [Add verified public URL]
- **Jira board:** https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- **v1.0 release:** [Add release/tag URL]
- **CI run:** https://github.com/Bavly-creator/Agile/actions/runs/48128707098
- **Coverage report:** Available as the `coverage-report` artifact on the CI run above.

**Last checked:** 2026-12-08
**Checked by:** AI-assisted repository and Jira review; team verification still required.
