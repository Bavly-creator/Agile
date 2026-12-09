# FocusPulse — Final Evaluation Readiness

**Evidence snapshot:** 10 December 2026. This page records the actual repository, CI, deployment smoke-test, release, and Jira evidence reviewed for the final evaluation. It separates completed evidence from activities that have not been recorded.

- Repository: https://github.com/Bavly-creator/Agile
- Live application: https://agile.up.railway.app/
- Jira board: https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- Release: https://github.com/Bavly-creator/Agile/releases/tag/v1.0
- Release tag: `v1.0`
- Release target: `main`
- Release commit: `5253760f021091c81ad35b5966cd24c88c6a55e0`

## 1. Product and deployment evidence

On 9 December 2026, the Product Owner reported a production smoke test in which these flows worked:

| Flow | Recorded result | Evidence type |
|---|---|---|
| Registration | Passed | Product Owner-reported smoke test |
| Login | Passed | Product Owner-reported smoke test |
| Open dashboard | Passed | Product Owner-reported smoke test |
| Add a task | Passed | Product Owner-reported smoke test |
| Mark a task Complete | Passed | Product Owner-reported smoke test |

This is a real internal smoke-test report, not an independent usability study. The remaining flows (course creation, daily goals, timer completion/cancellation, history, streaks, groups, and persistence after redeploy) were not included in that recorded smoke test. Do not claim that they were tested by this evidence.

The application is hosted on Railway at https://agile.up.railway.app/. The final submission team should reopen this URL on the presentation device before the demo.

**Known storage limitation:** the README records that study workspace data is stored in browser localStorage. It is therefore not automatically synchronized between browsers or devices.

## 2. Automated engineering evidence

Latest main CI: [Run #38 — successful](https://github.com/Bavly-creator/Agile/actions/runs/48410387412)

Run #38 checked commit `5253760f021091c81ad35b5966cd24c88c6a55e0` and completed lint, unit tests with coverage, Gherkin/Cucumber scenarios, and coverage artifact upload.

| Measure | Actual Run #38 result |
|---|---:|
| Jest suites | 5 passed |
| Unit tests | 52 passed |
| Statement coverage | 100% |
| Branch coverage | 94.61% |
| Function coverage | 100% |
| Line coverage | 100% |
| Gherkin scenarios | 9 passed |
| Gherkin steps | 28 passed |

These are CI results for the automated tests in the workflow. They do not prove that every browser interaction, production integration, or user journey has been tested.

## 3. Jira project and sprint evidence

The Jira AP project contains **5 Epics and 19 Stories (24 issues total)**. The live Jira issue search returned all 24 as Done. The AP board has four closed sprints.

### Sprint goals, dates, and actual Jira contents

Dates below are copied from Jira sprint metadata (UTC). The issue lists are the issues Jira actually associates with each sprint.

| Sprint | Planned dates (UTC) | Goal | Issues in sprint | Jira result |
|---|---|---|---|---|
| AP Sprint 1 (ID 3) | 12–18 Nov 2026 | Registration/login/logout, courses, daily goal, CI checks | AP-6 Register and log in; AP-7 Add my courses; AP-15 Log out; AP-10 Set daily goal | 4/4 Done |
| AP Sprint 2 (ID 36) | 19–25 Nov 2026 | 25-minute focus session, interrupted session does not count, automatic 5-minute break | AP-9 Interrupted session does not count; AP-12 Automatic 5-min break; AP-8 Start focus session | 3/3 Done |
| AP Sprint 3 (ID 37) | 26 Nov–2 Dec 2026 | Focus log by course and current streak; reset after missed day | AP-11 See current streak; AP-14 Streak resets after missed day; AP-13 Daily log per course | 3/3 Done |
| AP Sprint 4 (ID 38) | 3–9 Dec 2026 | Study groups, invite code, weekly group total/challenge, deployment and v1.0 tag | AP-19 Weekly group challenge; AP-17 Join group with code; AP-18 Group weekly total; AP-16 Create study group | 4/4 Done |

### Actual Jira assignees by story

| Team member | Assigned stories in Jira |
|---|---|
| Bavly Romany | AP-6 Register and log in; AP-17 Join group with code; AP-19 Weekly group challenge; AP-24 Distraction notes |
| Nicole Aziz | AP-8 Start focus session; AP-10 Set daily goal; AP-12 Automatic 5-min break; AP-20 Reset password |
| Mina Ehab | AP-7 Add my courses; AP-9 Interrupted session does not count; AP-11 See current streak; AP-21 Time zone and midnight |
| David Alber | AP-13 Daily log per course; AP-14 Streak resets after missed day; AP-15 Log out; AP-22 Weekly chart |
| David Gerges | AP-16 Create study group; AP-18 Group weekly total; AP-23 Badges |

### Backlog/sprint allocation finding

Five stories are Done but are not assigned to any of the four sprint records in the Jira board data:

- AP-20 Reset password
- AP-21 Time zone and midnight
- AP-22 Weekly chart
- AP-23 Badges
- AP-24 Distraction notes

This is not an unfinished-work finding: the five issues are Done. It is a sprint-planning/reporting limitation because those stories do not contribute to a sprint's completed scope in the Jira sprint records.

### Sprint closure timing finding

Jira records the four sprints as closed in rapid succession on 9 December 2026 at approximately 20:26 UTC (22:26 Egypt time), even though their planned end dates range from 18 November to 9 December. This is the actual Jira closure metadata. The team should explain whether the sprints were closed administratively at final project cleanup rather than at the end of each planned sprint. Do not use the current sprint completion timestamps as evidence of a normal sprint burndown.

All four sprint issue sets show 100% Done in the Jira sprint data: Sprint 1 4/4, Sprint 2 3/3, Sprint 3 3/3, Sprint 4 4/4. This describes only the issues assigned to those sprint records.

## 4. Release evidence

- GitHub Release: [FocusPulse v1.0](https://github.com/Bavly-creator/Agile/releases/tag/v1.0)
- Tag: `v1.0`
- Target branch: `main`
- Target commit: `5253760f021091c81ad35b5966cd24c88c6a55e0`
- Production URL: https://agile.up.railway.app/

## 5. Remaining team activities (not yet evidenced)

- [ ] Team rehearses the demo on the presentation device and records the actual outcome.
- [ ] Team discusses and approves or edits the Definition of Done proposal.
- [ ] Team holds and records the Sprint 4 retrospective discussion, including real attendance and agreed actions.
- [ ] If the course requires external user feedback, at least three genuine participants complete the study and their actual observations are recorded.
- [ ] Each member can explain their assigned Jira stories and point to implementation/test evidence.
- [ ] Team checks the instructor's required submission format.

## 6. Evidence links

- [Repository](https://github.com/Bavly-creator/Agile)
- [Integration PR #13](https://github.com/Bavly-creator/Agile/pull/13)
- [Live application](https://agile.up.railway.app/)
- [Jira board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2)
- [Latest CI Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412)
- [FocusPulse v1.0 release](https://github.com/Bavly-creator/Agile/releases/tag/v1.0)
- [Demo script](demo-script.md)
- [Definition of Done proposal](definition-of-done.md)
- [User feedback record](user-feedback.md)
- [Sprint 4 retrospective](retrospective-sprint-4.md)
- [AI use log](ai-log.md)

**Final status:** The release, main CI evidence, Jira completion snapshot, and limited production smoke-test report are real and documented. A user study, team-approved DoD, and actual retrospective meeting record are not present in the available evidence and must not be represented as completed.
