# FocusPulse — 10-Minute Evaluation Demo Runbook

**Purpose:** A timed presentation plan based on the actual Jira story assignments and verified engineering evidence. Speaker assignments below are recommendations aligned to Jira ownership; the team should confirm each speaker can explain and demonstrate the feature before presenting.

- **Application:** https://agile.up.railway.app/
- **Repository:** https://github.com/Bavly-creator/Agile
- **Jira:** https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- **Release:** https://github.com/Bavly-creator/Agile/releases/tag/v1.0
- **Latest CI:** https://github.com/Bavly-creator/Agile/actions/runs/48410387412

## 1. Actual project snapshot to introduce

FocusPulse is a student study workspace. The Jira AP project contains 5 Epics and 19 Stories; all 24 issues were Done in the 10 December 2026 review. The board contains four closed sprints. The v1.0 release is published and targets main commit `5253760`.

The Jira sprint goals show the delivery progression:

1. Sprint 1: account access, courses, and daily goals.
2. Sprint 2: Pomodoro focus sessions and breaks.
3. Sprint 3: focus log and streak tracking.
4. Sprint 4: study groups, invite-code joining, group totals, and weekly challenges.

Five Done stories (reset password, time zone/midnight, weekly chart, badges, distraction notes) are not assigned to any of the four sprint records. If asked, explain this accurately rather than implying all 19 stories were included in sprint burndown.

## 2. Before the presentation

- Open the production URL on the actual presentation device.
- Use a dedicated test account or guest access where available.
- Do not show real passwords, private student records, or API keys.
- Prepare disposable demo data only if the relevant flow has been tested.
- Keep the Jira board, CI Run #38, and v1.0 release open in separate tabs.
- Each speaker should explain the story they own and its acceptance criteria.
- Do not claim an untested feature works; if a route fails, explain it honestly and move on.

## 3. Run of show

| Time | Suggested speaker (Jira ownership) | Section | Demonstration / explanation |
|---|---|---|---|
| 0:00–0:45 | Nicole Aziz (Scrum Master) | Introduction | Explain the student organization problem and FocusPulse's goal. |
| 0:45–2:00 | Bavly Romany (AP-6; Product Owner) | Account and task flow | Show registration/login, dashboard, adding a task, and marking it Complete. These five actions were reported as passed in the 9 Dec owner smoke test. |
| 2:00–3:15 | Mina Ehab (AP-7, AP-9, AP-11, AP-21) | Courses and focus behavior | Explain course management and interrupted-session behavior. Demonstrate only after a fresh check. |
| 3:15–4:30 | Nicole Aziz (AP-8, AP-10, AP-12, AP-20) | Timer and daily goal | Show the focus timer and daily goal. Confirm timer completion/cancel behavior on production before claiming it. |
| 4:30–5:45 | David Alber (AP-13, AP-14, AP-15, AP-22) | Focus log and progress | Explain daily course log, streak reset, logout, and weekly chart. |
| 5:45–7:00 | David Gerges (AP-16, AP-18, AP-23) | Study groups and badges | Show group creation, weekly group total, and badges if verified on production. |
| 7:00–8:00 | Bavly Romany (AP-17, AP-19, AP-24) | Joining and group challenge | Show joining by invite code and weekly group challenge if verified. |
| 8:00–9:15 | Nicole Aziz + team | Agile evidence | Show Jira sprint goals/statuses, then the actual CI results and release. Mention the five Done stories outside sprint assignment if discussing sprint metrics. |
| 9:15–10:00 | All / Nicole | Close and Q&A | Summarize value, state one limitation honestly, and invite questions. |

## 4. Verified live smoke-test scope

On 9 December 2026, the Product Owner reported these production actions passed:

- Registration.
- Login.
- Dashboard access.
- Add a task.
- Mark a task Complete.

This is an internal smoke-test report, not an independent user study. Do not extend this claim to timer, course, group, chart, badge, or persistence flows without running those checks.

## 5. Engineering evidence to show

Open [GitHub Actions Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412). It checked main commit `5253760` and completed successfully:

- ESLint passed.
- 5 Jest suites and 52 unit tests passed.
- Statement coverage: 100%.
- Function coverage: 100%.
- Line coverage: 100%.
- Branch coverage: 94.61%.
- 9 Gherkin scenarios and 28 steps passed.
- Coverage artifact uploaded.

Explain that coverage measures exercised code, not every possible browser journey or production integration.

## 6. Rehearsal checklist

| Check | Actual status |
|---|---|
| Registration, login, dashboard, add task, mark Complete | Passed in Product Owner-reported smoke test on 9 Dec |
| Course creation and daily goal | Not included in recorded smoke test; recheck |
| Timer start, finish, and cancel | Not included in recorded smoke test; recheck |
| History, streak, weekly chart | Not included in recorded smoke test; recheck |
| Create/join group, weekly total/challenge, badges | Not included in recorded smoke test; recheck |
| CI Run #38 | Passed |
| v1.0 GitHub Release | Published |
| Full presentation rehearsal | No result recorded yet |

**Rehearsal date and duration:** Record after the team performs it.

## 7. Questions to prepare for

- What student problem does FocusPulse address?
- What are the four sprint goals and how did the product evolve?
- Why are AP-20 to AP-24 Done but not assigned to the four sprint records?
- What is the difference between the Jira Done snapshot and a completed acceptance test?
- What does 94.61% branch coverage mean compared with 100% statement coverage?
- Which study data is stored in localStorage, and what is the cross-device limitation?
- What did the team decide in its Sprint 4 retrospective?
- What genuine student feedback was collected, and what changed because of it?

For the last two questions, use the team's actual meeting and participant records. Do not invent retrospective decisions or user quotations.
