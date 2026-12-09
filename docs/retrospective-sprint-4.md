# FocusPulse — Sprint 4 Retrospective

**Status:** Evidence-based retrospective preparation using actual Jira sprint metadata and repository/CI evidence. The available records do not contain an actual retrospective meeting, attendance, team discussion, or agreed retrospective decisions. This document therefore records the facts and analysis that the team can discuss; it does not pretend that a meeting has already happened.

## 1. Sprint 4 record from Jira

| Field | Actual Jira value |
|---|---|
| Sprint name | AP Sprint 4 |
| Sprint ID | 38 |
| Board | AP board (ID 2) |
| State | Closed |
| Planned start | 3 December 2026, 07:00 UTC |
| Planned end | 9 December 2026, 16:00 UTC |
| Actual Jira completion/closure timestamp | 9 December 2026, 20:26:31 UTC |
| Goal | Study groups: a student can join a group with an invite code, see the group's weekly focus total and track a weekly group challenge; the app is deployed and tagged v1.0. |

The planned end and actual closure differ by approximately 4 hours and 26 minutes. Jira records the closure time; it does not explain why the sprint was closed at that time.

## 2. Sprint 4 committed issues and actual Jira status

Jira's Sprint 4 data contains four issues. All four were Done when checked.

| Issue | Story | Assignee | Jira status |
|---|---|---|---|
| AP-16 | S11 Create study group | David Gerges | Done |
| AP-17 | S12 Join group with code | Bavly Romany | Done |
| AP-18 | S13 Group weekly total | David Gerges | Done |
| AP-19 | S14 Weekly group challenge | Bavly Romany | Done |

**Sprint 4 Jira completion snapshot:** 4 total issues, 4 Done, 0 In Progress, 0 To Do, 0 unassigned, 0 overdue, 0 at-risk; 100% of the issues assigned to this sprint were Done.

This is a Jira status snapshot, not an independently rerun acceptance test of all four features.

## 3. Release and engineering outcome

- FocusPulse v1.0 is published from tag `v1.0`, targeting main commit `5253760f021091c81ad35b5966cd24c88c6a55e0`.
- The application is deployed at https://agile.up.railway.app/.
- GitHub Actions Run #38 for that main commit completed successfully.
- Run #38: 5 Jest suites and 52 unit tests passed; statement, function, and line coverage were 100%; branch coverage was 94.61%; 9 Gherkin scenarios and 28 steps passed; lint passed.

These are measurable project outcomes. They do not establish team satisfaction, communication quality, or that the retrospective took place.

## 4. Actual observations from the Jira project history

### 4.1 Sprint scope was focused and reached Done

Sprint 4's goal and four assigned stories are aligned around study groups: create a group, join by code, see the group weekly total, and complete a weekly challenge. All four are Done in Jira. This is a positive delivery result for the recorded sprint scope.

### 4.2 Five completed stories are outside the four sprint records

The project has 19 Stories, but only 14 are assigned across the four sprint records (4 + 3 + 3 + 4). The following five are Done but are not assigned to any of those sprints in the board data:

- AP-20 — S15 Reset password (Nicole Aziz)
- AP-21 — S16 Time zone and midnight (Mina Ehab)
- AP-22 — S17 Weekly chart (David Alber)
- AP-23 — S18 Badges (David Gerges)
- AP-24 — S19 Distraction notes (Bavly Romany)

This does not mean the stories are incomplete. It means Jira's sprint reporting does not attribute them to a sprint. The team should explain whether these were added after sprint planning, completed outside a sprint, or simply left without sprint assignment. The available issue data does not establish which explanation is correct.

### 4.3 Sprint closure timestamps are clustered

Jira records all four sprints as closed on 9 December 2026 within seconds of one another (20:26:22–20:26:31 UTC), although their planned end dates range from 18 November through 9 December. This suggests the sprint records were closed together during final cleanup rather than at each planned end date. The timestamps alone do not tell us who made the decision or why.

### 4.4 Final quality evidence is strong, but test coverage has a boundary

The main CI workflow passed all its configured checks and reports 100% statement/function/line coverage and 94.61% branch coverage. The Product Owner also reported a production smoke test on 9 December in which registration, login, dashboard access, adding a task, and marking it Complete worked. The smoke test did not cover every Sprint 4 group interaction, nor does code coverage prove all deployed user journeys work.

## 5. Retrospective discussion — evidence-based prompts

These are conclusions supported by records and questions for the team, not statements about unrecorded feelings.

| Area | Evidence-based observation | Question for the team |
|---|---|---|
| Delivery | AP-16–AP-19 all Done; Sprint 4 shows 4/4 Done | What helped complete the four group stories? |
| Release | v1.0 published and deployed; main CI Run #38 passed | Which release steps should become the standard checklist? |
| Sprint planning/reporting | AP-20–AP-24 are Done but not assigned to a sprint | Why were these five stories outside the sprint records, and how can we prevent unclear sprint attribution? |
| Sprint administration | All four sprint closures were recorded together on 9 Dec | Should sprint closure happen at each planned end, with review/retro recorded first? |
| Verification | Owner smoke test covered five basic account/task actions; CI covered automated tests | Which production user journeys need a repeatable manual smoke test? |

## 6. Proposed improvement actions for team approval

These actions are recommendations based on the evidence above. They are not recorded as accepted by the team yet.

| Proposed action | Suggested owner | Due point | Definition of completion |
|---|---|---|---|
| Assign every story to the sprint in which the team actually plans and completes it, or explicitly document why it is outside a sprint | Nicole Aziz (Scrum Master) | At the next planning/review cycle | Jira sprint membership matches the team's actual plan |
| Close each sprint after its review and retrospective, not as a batch at final cleanup | Nicole Aziz (Scrum Master) | Every sprint | Sprint goal, outcome, and retro notes are recorded before closure |
| Keep the DoD checklist linked to Jira story acceptance | Bavly Romany (Product Owner) + team | Before marking stories Done | Team-approved DoD is used consistently |
| Run and record a production smoke test for each core journey before release | Bavly coordinates; each feature owner checks their flow | Before next release | Date, environment, flows, and actual outcomes recorded |
| Collect independent student usability feedback early enough to act on it | Team to assign moderator and note taker | Before next evaluation/release | Completed anonymous sessions and prioritized findings |
| Keep automated test/coverage evidence linked from release documentation | Team; developer responsible for CI | Every release | CI run and measured output linked in release notes |

## 7. What the team must add after the actual retrospective

- **Meeting date and time:**
- **Actual attendees:**
- **Facilitator:**
- **What the team agreed went well:**
- **What the team agreed was difficult:**
- **What the team decided to stop:**
- **What the team decided to start:**
- **What the team decided to continue:**
- **Actions accepted, changed, or rejected:**
- **Action owners and due dates:**
- **Person confirming these notes:**

## 8. Sign-off

No retrospective meeting sign-off is recorded in the available project evidence. Complete this section only after the team actually meets and confirms the notes.

**Evidence reviewed:** Jira AP board sprint metadata and issue assignments; GitHub Actions Run #38; FocusPulse v1.0 release; Product Owner-reported production smoke test.  
**Last evidence update:** 10 December 2026.
