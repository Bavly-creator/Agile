# FocusPulse — Sprint 4 Retrospective

**Status:** Evidence-based retrospective draft for the team to review. The sprint facts below come from Jira and GitHub records. The reflections and improvement actions are proposed discussion points, not statements that a retrospective meeting already happened or that team members have approved these conclusions.

## 1. Sprint 4 facts from Jira

| Field | Recorded value |
|---|---|
| Sprint | AP Sprint 4 |
| Sprint ID | 38 |
| Board | AP board (ID 2) |
| State | Closed |
| Planned start | 3 December 2026, 07:00 UTC |
| Planned end | 9 December 2026, 16:00 UTC |
| Recorded closure | 9 December 2026, 20:26:31 UTC |
| Sprint goal | Deliver study-group functionality: create a group, join using an invite code, view the group's weekly focus total, and participate in a weekly group challenge; complete deployment and v1.0 release. |

Jira records the sprint closure approximately 4 hours and 26 minutes after the planned end. The timestamp does not explain why the sprint was closed at that time.

## 2. Sprint 4 delivery results

Jira shows four stories in Sprint 4, all with status Done:

| Issue | Story | Assignee | Status |
|---|---|---|---|
| AP-16 | Create study group | David Gerges | Done |
| AP-17 | Join group with code | Bavly Romany | Done |
| AP-18 | Group weekly total | David Gerges | Done |
| AP-19 | Weekly group challenge | Bavly Romany | Done |

**Recorded sprint result: 4/4 stories Done (100% of the sprint's recorded issue set).** This is a Jira status result; it is not a fresh manual acceptance test of every group feature.

## 3. What went well — evidence-based positives

1. **The sprint goal had a clear feature theme.** All four recorded stories relate to study groups and group motivation.
2. **All recorded Sprint 4 stories reached Done.** Jira shows AP-16, AP-17, AP-18, and AP-19 as Done.
3. **The project reached a tagged release.** FocusPulse v1.0 is published from tag `v1.0`, targeting main commit `5253760f021091c81ad35b5966cd24c88c6a55e0`.
4. **Automated checks passed on the release commit.** GitHub Actions Run #38 reports 5 Jest suites and 52 tests passed, 100% statement/function/line coverage, 94.61% branch coverage, 9 Gherkin scenarios and 28 steps passed, and lint passed.
5. **A basic production path was smoke-tested.** The Product Owner reported registration, login, dashboard access, adding a task, and marking it Complete as passed on 9 December 2026.

## 4. What could be improved — issues visible in the records

1. **Sprint allocation should be more complete.** Five Done stories (AP-20 to AP-24) are not assigned to any of the four sprint records. This makes sprint reporting incomplete for those stories.
2. **Sprint closure records should better reflect the team's actual cadence.** All four sprints were recorded as closed within seconds of one another on 9 December, despite different planned end dates. The team should clarify why and keep future sprint reviews and closures aligned with the actual sprint schedule.
3. **Manual production verification should cover more than the basic account/task path.** The recorded smoke test did not include the timer, courses, streaks, charts, badges, or study-group flows.
4. **User feedback should be collected earlier.** The available evidence contains one internal smoke-test report but no completed independent student usability sessions.
5. **Team decisions should be recorded.** The available project evidence does not include confirmed retrospective minutes or approved action owners. Future discussions should end with written decisions and due dates.

## 5. Proposed team discussion

The following are suggested discussion statements. The team should confirm, edit, or reject them during its actual retrospective.

### Start

- Start recording sprint goals, sprint membership, reviews, and closure notes consistently in Jira.
- Start running a short production smoke test for the main user journeys before each release.
- Start inviting students outside the development team to try the product before the final evaluation.
- Start recording action items with one owner and a clear due date.

### Stop

- Stop closing several sprint records together if that does not reflect when the work was actually reviewed.
- Stop leaving completed stories outside sprint records without documenting why.
- Stop treating code coverage as proof that every deployed user journey has been manually verified.

### Continue

- Continue using small user stories with clear acceptance criteria.
- Continue using automated unit and Gherkin tests in the CI workflow.
- Continue linking release documentation to the exact commit, tag, and CI run.
- Continue dividing feature ownership across the team and reviewing progress through Jira.

## 6. Proposed action plan

These actions are recommendations for approval, not confirmed team commitments.

| Action | Suggested owner | When | How to verify |
|---|---|---|---|
| Make sure every story is assigned to the sprint in which it is planned, or document why it is outside a sprint | Nicole Aziz (Scrum Master) | Next sprint planning | Jira sprint membership matches the agreed plan |
| Record sprint review and retrospective notes before closing each sprint | Nicole Aziz (Scrum Master) | Every sprint | Jira contains review outcome, retro notes, and closure record |
| Review the Definition of Done with the full team and apply it to stories | Bavly Romany (Product Owner) and team | Before the next planning cycle | Team-approved checklist is linked from the project documentation |
| Create a repeatable production smoke-test checklist for core features | Bavly coordinates; feature owners verify their flows | Before the next release | Dated checklist includes actual outcomes and environment |
| Conduct at least three independent student usability sessions if required by the evaluation | Team to agree on moderator and note taker | Before final evaluation | Anonymous real participant notes are recorded |
| Keep CI and release evidence up to date | Team member responsible for CI/release | Every release | Release notes link to the exact successful workflow run |

## 7. Suggested closing summary for the team

“During Sprint 4, the team completed all four stories recorded in the sprint and delivered the study-group functionality as part of the FocusPulse v1.0 release. The main CI workflow also passed its configured checks. Our project records show areas to improve in sprint assignment, sprint closure documentation, and manual production testing. For the next cycle, we should keep Jira records aligned with the actual work, verify important user journeys on the deployed application, and collect feedback from students outside the development team.”

This is a proposed summary for the team to discuss, not a quotation from a completed meeting.

## 8. Meeting record — complete after the team meets

- Actual meeting date/time:
- Actual attendees:
- Facilitator:
- Team-confirmed points that went well:
- Team-confirmed points to improve:
- Actions accepted:
- Actions changed or rejected:
- Final action owners and due dates:
- Person who reviewed and approved these notes:

**Evidence reviewed:** Jira AP Sprint 4 metadata and issue assignments; GitHub Actions Run #38; FocusPulse v1.0 release; Product Owner-reported production smoke test.  
**Last updated:** 10 December 2026.
