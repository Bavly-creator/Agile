# FocusPulse — Final Evaluation Readiness

**Purpose:** A factual checklist for the final university evaluation. It distinguishes verified repository evidence from checks that the team must still perform or approve.

- Repository: https://github.com/Bavly-creator/Agile
- Live application: https://agile.up.railway.app/
- Jira board: https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- Release: https://github.com/Bavly-creator/Agile/releases/tag/v1.0
- Release tag: `v1.0`
- Release target: `main`
- Release commit: `5253760f021091c81ad35b5966cd24c88c6a55e0`

## 1. Product and deployment

| Check | Current status | Evidence / next step |
|---|---|---|
| Public production URL documented | Verified | Railway URL above |
| Application deployed on Railway | Previously verified online | Re-open the URL before the presentation |
| Registration and login | Owner-reported smoke test passed | Repeat using a clean test account |
| Dashboard access | Owner-reported smoke test passed | Show dashboard after sign-in |
| Add a task | Owner-reported smoke test passed | Add a disposable demo task |
| Mark a task complete | Owner-reported smoke test passed | Complete the demo task |
| Remaining feature flows | Not fully re-verified in this final review | Team should test courses, goals, timer finish/cancel, history, streaks, groups, and persistence |
| Cross-device synchronization | Not supported by browser localStorage | Do not promise synchronization between devices |

The checks marked owner-reported are based on the team's reported smoke test, not an independent test run performed for this document.

## 2. Engineering and automated quality

<badge>Verified on main</badge>

Latest main CI: [Run #38 — successful](https://github.com/Bavly-creator/Agile/actions/runs/48410387412)

Run #38 checked out commit `5253760f021091c81ad35b5966cd24c88c6a55e0` and completed the following successfully:

- ESLint.
- Jest unit tests with coverage enforcement.
- Gherkin/Cucumber BDD scenarios.
- Coverage artifact upload.

Measured output from Run #38:

| Measure | Result |
|---|---:|
| Jest suites | 5 passed |
| Unit tests | 52 passed |
| Statement coverage | 100% |
| Branch coverage | 94.61% |
| Function coverage | 100% |
| Line coverage | 100% |
| Gherkin scenarios | 9 passed |
| Gherkin steps | 28 passed |

These figures describe the tested modules and scenarios in the CI workflow; they do not prove that every browser interaction or production integration has been tested.

## 3. Agile and release evidence

| Item | Verified state |
|---|---|
| Jira project | AP — Agile Project |
| Epics | 5, previously checked as Done |
| Stories | 19, previously checked as Done |
| Total issues | 24, previously checked as Done |
| Board sprints | Sprint 1–4, previously checked as Closed |
| Story acceptance criteria | 19 story descriptions previously checked for Given–When–Then criteria |
| GitHub release | Published: FocusPulse v1.0 |
| Release tag | `v1.0`, targeting `main` |
| Release commit | `5253760` |

Closing Jira issues and sprints is not evidence that the team held a retrospective, collected user feedback, or produced a valid velocity/burndown analysis. Those activities need their own records.

## 4. Team review still required

- [ ] Every member has reviewed this document and agrees that the descriptions are accurate.
- [ ] Each member can explain at least one assigned story, its acceptance criteria, implementation, and test.
- [ ] The team has confirmed the speaking order and demo responsibilities.
- [ ] The team has rehearsed the complete demo on the deployed build.
- [ ] The team has run and recorded at least three genuine user-feedback sessions, if required by the course.
- [ ] The team has discussed and approved the proposed Definition of Done.
- [ ] The team has discussed and validated the Sprint 4 retrospective draft.
- [ ] The instructor's required submission format and evidence have been checked.

## 5. Presentation evidence links

- [Repository](https://github.com/Bavly-creator/Agile)
- [Integration PR #13](https://github.com/Bavly-creator/Agile/pull/13)
- [Live application](https://agile.up.railway.app/)
- [Jira board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2)
- [Latest CI Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412)
- [FocusPulse v1.0 release](https://github.com/Bavly-creator/Agile/releases/tag/v1.0)
- [Demo script](demo-script.md)
- [Definition of Done proposal](definition-of-done.md)
- [User feedback protocol and record](user-feedback.md)
- [Sprint 4 retrospective discussion draft](retrospective-sprint-4.md)
- [AI use log](ai-log.md)

## Final recommendation

The repository, release, and main-branch CI evidence are in place. The remaining work is mainly human verification: rehearse the live demo, confirm the team understands its contributions, and record real user feedback and retrospective decisions. Do not mark those items complete until the activity has actually happened.

**Last repository evidence review:** 10 December 2026.
