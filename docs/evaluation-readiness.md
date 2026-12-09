# FocusPulse — Project Evaluation Readiness

This checklist separates repository evidence from activities that require confirmation by the team. Do not mark a rehearsal, user test, approval, or retrospective complete without its real evidence.

**Repository:** https://github.com/Bavly-creator/Agile  
**Deployed application:** https://agile.up.railway.app  
**Jira project:** [Agile Project board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2)

## Application and MVP

- [x] A Railway deployment URL is recorded: https://agile.up.railway.app.
- [ ] The team has rechecked all agreed MVP flows on the live deployment immediately before evaluation.
- [ ] The team has rehearsed the key business rule end to end on the deployed application.
- [ ] The team has recorded the date and result of its final live smoke test.

## Engineering and CI

- [x] GitHub Actions CI is configured for pushes to `main`/`master` and pull requests.
- [x] Latest main-branch CI run passed: [run #36](https://github.com/Bavly-creator/Agile/actions/runs/48401676556).
- [x] Run #36 completed checkout, Node setup, dependency installation, lint, unit tests with coverage, Gherkin scenarios, and coverage artifact upload successfully.
- [x] Earlier detailed engineering results are recorded in [run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098): 5 Jest suites / 52 tests; 100% statement, function, and line coverage; 94.61% branch coverage; 9 Gherkin scenarios / 28 steps.
- [ ] Every team member can explain the tests and code they contributed.

## Release and Agile evidence

- [x] Jira project AP contains 19 Stories and 5 Epics (24 issues total).
- [x] All 24 Jira issues were checked as Done in the latest project review.
- [x] All four AP board sprints (Sprint 1–4) were independently checked as Closed.
- [x] All 19 Story descriptions were previously checked for Given–When–Then acceptance criteria.
- [ ] Confirm whether a `v1.0` release tag is required and create/verify it if appropriate.
- [ ] A burndown or velocity chart based on actual sprint data is saved, if required by the course.
- [ ] The team has reviewed and formally agreed to the proposed [Definition of Done](definition-of-done.md).
- [ ] Sprint 4 retrospective notes and action items are completed from the team's actual discussion.
- [ ] Feedback from at least three real users is recorded with consent and factual observations in [user-feedback.md](user-feedback.md).

**Important:** Jira issues and sprints are marked complete/closed, but that alone does not prove that a retrospective, user testing, or a burndown/velocity report was completed. Keep those items open until their evidence exists.

## Team contribution and presentation

- [x] The repository history contains commits attributed to the five team members.
- [ ] Peer evaluation is completed as instructed by the course.
- [ ] Every member can explain one delivered story, its acceptance criteria, and its related commit or PR.
- [ ] Every member can explain their code and a relevant test.
- [ ] The team has rehearsed the demo within the required time limit.
- [ ] Every member has a speaking part.

## Evidence links

- **Repository:** https://github.com/Bavly-creator/Agile
- **Integration PR:** https://github.com/Bavly-creator/Agile/pull/13
- **Deployed application:** https://agile.up.railway.app
- **Jira board:** https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- **Latest CI:** https://github.com/Bavly-creator/Agile/actions/runs/48401676556
- **Detailed test metrics:** https://github.com/Bavly-creator/Agile/actions/runs/48128707098
- **Definition of Done:** [docs/definition-of-done.md](definition-of-done.md)
- **Demo plan:** [docs/demo-script.md](demo-script.md)
- **Feedback record:** [docs/user-feedback.md](user-feedback.md)
- **Sprint retrospective:** [docs/retrospective-sprint-4.md](retrospective-sprint-4.md)

**Last repository/Jira review:** 2026-12-09  
**Review note:** GitHub Actions and Jira states were checked. Live end-to-end testing, team approvals, user feedback, retrospective outcomes, and presentation rehearsal remain team-verification items.
