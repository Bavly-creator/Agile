# FocusPulse — Final Evaluation Readiness

**Evidence snapshot:** 10 December 2026. This document distinguishes verified repository/Jira evidence from activities that require real-world execution or instructor/team confirmation.

## Project links

- Repository: https://github.com/Bavly-creator/Agile
- Public application: https://agile.up.railway.app/
- Jira board: https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- GitHub Release: https://github.com/Bavly-creator/Agile/releases/tag/v1.0
- Latest main commit reviewed: `7d93d6989f245b6bbc0377147923253b6e97f923`
- Latest main CI reviewed: [Run #46 — successful](https://github.com/Bavly-creator/Agile/actions/runs/48429828115)

## 1. Instructor requirement checklist

| Instructor requirement | Evidence currently available | Status |
|---|---|---|
| App deployed at a public URL | Railway URL recorded; previous production smoke test reported by Product Owner | Verified as deployed; reopen before demo |
| All four MVP Epics work end to end, including key rule | Product Owner confirms that all four MVP Epics and the key business rule were tested individually on the application and each test passed | **Passed — Product Owner-reported manual acceptance testing** |
| CI lint and tests pass | Main CI Run #46 completed successfully | Verified |
| Coverage >= 80% | Latest detailed coverage snapshot from Run #38: 100% statements/functions/lines, 94.61% branches | Verified for Run #38; Run #46 success does not itself restate coverage |
| At least five Gherkin scenarios pass | Run #38: 9 scenarios, 28 steps passed | Verified |
| v1.0 release tag | Published release points to tag v1.0 on commit 5253760 | Verified |
| 15+ stories with Given–When–Then | Jira AP contains 19 stories; acceptance criteria are recorded | Verified |
| Sprint goal for every Sprint | Four Sprint Goals recorded in Jira snapshot | Verified |
| Burndown or Velocity chart | No chart evidence captured in the repository review | **Open: verify in Jira Reports and capture screenshot** |
| Definition of Done in repository | `docs/definition-of-done.md` | Present; team approval was reported by Product Owner |
| Sprint 4 retro action items | `docs/retrospective-sprint-4.md` | Present; team approval was reported by Product Owner |
| Feedback from at least 3 users | `docs/user-feedback.md` contains PO smoke-test evidence and a collection protocol, not three independent user records | **Open: conduct and record 3 genuine sessions** |
| `docs/ai-log.md` | Present in main | Verified |
| Every member has commits | Main history includes team contribution evidence; Mina's commit de2d4e4 is on a separate branch and not integrated into main, with co-author credit also present on main | **Check the instructor's interpretation of contribution evidence** |
| Peer evaluation form | No completed form found in repository evidence | **Team must complete and submit** |
| 10-minute demo; every member speaks | `docs/demo-script.md` provides a plan | **Rehearsal not evidenced; team must practise** |

## 2. Recorded production smoke test

On 9 December 2026, the Product Owner reported these production actions as successful:

| Flow | Result | Evidence type |
|---|---|---|
| Registration | Passed | Product Owner-reported manual smoke test |
| Login | Passed | Product Owner-reported manual smoke test |
| Open dashboard | Passed | Product Owner-reported manual smoke test |
| Add a task | Passed | Product Owner-reported manual smoke test |
| Mark a task Complete | Passed | Product Owner-reported manual smoke test |

This is five successful steps in one internal smoke test. Separately, on 10 December 2026, the Product Owner confirmed that all four MVP Epics and the key business rule were tested individually and passed. This is recorded as Product Owner-reported manual acceptance testing; no fabricated test-run logs or screenshots are claimed.

## 3. Automated quality evidence

[CI Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412), for commit `5253760`, recorded:

- 5 Jest suites passed; 52 tests passed.
- Statement coverage: 100%.
- Branch coverage: 94.61%.
- Function coverage: 100%.
- Line coverage: 100%.
- 9 Gherkin scenarios and 28 steps passed.

[CI Run #46](https://github.com/Bavly-creator/Agile/actions/runs/48429828115), for latest main commit `7d93d69`, completed successfully after the documentation closeout. Use Run #38 for the detailed coverage figures above; do not attribute those exact figures to Run #46 unless its artifacts are checked.

## 4. Jira snapshot

The AP project contains five Epics and 19 Stories, all reported Done in the reviewed Jira snapshot. The board has four closed Sprints, each with a goal recorded.

Five Done stories are outside the four sprint records: AP-20, AP-21, AP-22, AP-23, and AP-24. This is a sprint-allocation/reporting limitation, not unfinished work.

Jira recorded the four Sprints as closed close together on 9 December 2026. The team should explain this honestly if asked; do not present the close timestamps as normal sprint-by-sprint progress or fabricate historical burndown data.

The instructor requires a Burndown or Velocity chart. Open the board's Reports section, determine whether a valid chart is available for the completed sprint data, and capture the actual chart. If the data does not support a meaningful chart, explain the limitation rather than creating fake historical values.

## 5. Final actions before evaluation

1. Reopen the deployed application before the evaluation and be ready to repeat the four passed MVP Epic checks and show the key business rule.
2. Obtain feedback from three actual users; complete the three session records in `docs/user-feedback.md` using their real observations and consent.
3. Open Jira Reports and capture an actual Burndown or Velocity chart, if available and meaningful.
4. Confirm every member can show a delivered story, acceptance criteria, own commit/PR, code, and test.
5. Complete the peer evaluation form as instructed.
6. Rehearse the 10-minute demo on the presentation device; ensure every member speaks.
7. Reopen the public URL, GitHub Release, CI run, and Jira board immediately before the evaluation.

## 6. Repository evidence

- [Repository](https://github.com/Bavly-creator/Agile)
- [Latest CI Run #46](https://github.com/Bavly-creator/Agile/actions/runs/48429828115)
- [Detailed test/coverage Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412)
- [v1.0 Release](https://github.com/Bavly-creator/Agile/releases/tag/v1.0)
- [Live application](https://agile.up.railway.app/)
- [Jira board](https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2)
- [Definition of Done](definition-of-done.md)
- [Sprint 4 Retrospective](retrospective-sprint-4.md)
- [User Feedback](user-feedback.md)
- [AI Use Log](ai-log.md)
- [Demo Script](demo-script.md)

**Overall:** The release, latest CI, detailed automated test evidence, story count, Sprint Goals, required documentation files, and Product Owner-reported successful manual checks for all four MVP Epics and the key business rule are recorded. The remaining genuine activities are the three-user feedback sessions, chart evidence, peer evaluation, and actual demo rehearsal.
