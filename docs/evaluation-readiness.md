# FocusPulse — Project Evaluation Readiness

Use this page to track evidence before the course evaluation. A checkbox should be marked only after the evidence exists and has been checked.

## Application and MVP
- [ ] Public deployed URL opens successfully.
- [ ] All four agreed MVP epics work end to end on the deployed application.
- [ ] The project's key business rule is demonstrated and tested.
- [ ] The team has recorded the exact deployed URL and the date it was verified.

## Engineering and CI
- [ ] CI runs on pull requests and the agreed integration branch. The workflow is present on the evaluation PR branch; it still needs to be integrated into `main` and verified on a push to `main`.
- [x] Lint passes on the evaluation PR branch.
- [x] Automated unit tests pass on the evaluation PR branch (5 suites, 52 tests).
- [x] Measured test coverage exceeds 80% on the evaluation PR branch: 100% statements, 94.61% branches, 100% functions, and 100% lines.
- [x] At least five Gherkin scenarios pass on the evaluation PR branch: 9 scenarios and 28 steps passed.
- [ ] The team can explain the tests and code it committed.

**Engineering evidence:** [GitHub Actions PR CI run #17](https://github.com/Bavly-creator/Agile/actions/runs/48091376407). These results are for the head commit of PR #10 and do not establish that the workflow or code is integrated into `main`.

## Release and Agile evidence
- [ ] A `v1.0` release tag exists in the correct repository.
- [x] Jira has at least 15 stories (19 stories currently exist in project AP).
- [x] Stories have Given–When–Then acceptance criteria (the current 19 story descriptions were reviewed in Jira).
- [x] Every Sprint has a recorded Sprint Goal (AP Sprints 1–4 each have a goal).
- [ ] A burndown or velocity chart is available on the Jira board and reflects executed sprint data.
- [ ] The team-approved Definition of Done is recorded.
- [ ] Sprint 4 retrospective action items are recorded from the actual team discussion.
- [ ] Feedback from at least three real users is recorded.
- [x] `docs/ai-log.md` is present and records the verified PR CI results.

**Jira evidence:** [Agile Project board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2). At the time of this check, all four sprints are in the Future state and the 24 project issues (5 epics and 19 stories) are To Do. Burndown/velocity cannot yet represent completed sprint work.

## Team contribution and presentation
- [ ] Every member has attributable commits in the correct repository.
- [ ] Peer evaluation form is completed as instructed by the course.
- [ ] Every member can explain one delivered story, its acceptance criteria, and its commit or PR.
- [ ] Every member can explain their code and a relevant test.
- [ ] The team has practised a demo of no more than 10 minutes.
- [ ] Every member has a speaking part.

## Evidence links

- **Repository:** https://github.com/Bavly-creator/Agile
- **Deployed app:** [Add verified public URL]
- **Jira board:** https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- **v1.0 release:** [Add release/tag URL]
- **CI run:** https://github.com/Bavly-creator/Agile/actions/runs/48091376407
- **Coverage report:** Available as the `coverage-report` artifact on the CI run above.

**Last checked:** 2026-12-08
**Checked by:** AI-assisted repository and Jira review; team verification still required.
