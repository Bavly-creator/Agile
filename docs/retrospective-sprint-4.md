# FocusPulse — Sprint 4 Retrospective

**Review date:** 10 December 2026  
**Sprint:** AP Sprint 4 (ID 38)  
**Board:** AP board (ID 2)  
**Team decision:** The Product Owner confirmed that all five FocusPulse team members approved the retrospective findings and improvement actions below.

## 1. Sprint 4 facts

| Field | Recorded value |
|---|---|
| Sprint | AP Sprint 4 |
| State | Closed |
| Planned start | 3 December 2026, 07:00 UTC |
| Planned end | 9 December 2026, 16:00 UTC |
| Recorded closure | 9 December 2026, 20:26:31 UTC |
| Sprint goal | Deliver study-group functionality: create a group, join using an invite code, view the group's weekly focus total, and participate in a weekly group challenge; complete deployment and the v1.0 release. |

Jira records the sprint closure approximately 4 hours and 26 minutes after the planned end. The timestamp does not explain why the sprint was closed at that time.

## 2. Sprint 4 delivery results

Jira shows four stories in Sprint 4, all with status Done:

| Issue | Story | Assignee | Status |
|---|---|---|---|
| AP-16 | Create study group | David Gerges | Done |
| AP-17 | Join group with code | Bavly Romany | Done |
| AP-18 | Group weekly total | David Gerges | Done |
| AP-19 | Weekly group challenge | Bavly Romany | Done |

**Sprint result: 4/4 stories Done (100% of the sprint's recorded issue set).** This is the Jira status result and is not a fresh manual acceptance test of every group feature.

## 3. What went well

1. **Focused sprint goal:** The four Sprint 4 stories all support the same study-group objective: create a group, join by code, view a weekly total, and participate in a challenge.
2. **Completed sprint scope:** Jira shows all four stories in the sprint as Done.
3. **Versioned release:** FocusPulse v1.0 is published from tag `v1.0`, targeting main commit `5253760f021091c81ad35b5966cd24c88c6a55e0`.
4. **Successful automated checks:** GitHub Actions Run #38 reports 5 Jest suites and 52 tests passed, 100% statement/function/line coverage, 94.61% branch coverage, 9 Gherkin scenarios and 28 steps passed, and lint passed.
5. **Basic production flow checked:** The Product Owner reported registration, login, dashboard access, adding a task, and marking it Complete as passed on 9 December 2026.

## 4. What could be improved

1. **Sprint allocation:** Five Done stories (AP-20 to AP-24) are not assigned to any of the four sprint records. This makes the sprint reports incomplete for those stories.
2. **Sprint closure discipline:** All four sprints were recorded as closed within seconds of one another on 9 December, despite having different planned end dates. Future sprint records should reflect when reviews and closure actually happen.
3. **Production test coverage:** The recorded manual smoke test covered the basic account and task path, but not the timer, courses, streaks, charts, badges, or study-group journeys.
4. **Independent user feedback:** The available evidence contains an internal smoke-test report but no completed independent student usability sessions. Student feedback should be collected early enough to influence improvements.
5. **Decision tracking:** Improvement actions should have one clear owner, a due date, and a way to verify completion.

## 5. Start / Stop / Continue

### Start
- Record sprint goals, sprint membership, review outcomes, and closure notes consistently in Jira.
- Run a short production smoke test for the main user journeys before each release.
- Invite students outside the development team to try the application and record their actual feedback.
- Give every improvement action one owner and a clear due date.

### Stop
- Closing several sprint records together when that does not reflect when the work was actually reviewed.
- Leaving completed stories outside sprint records without documenting why.
- Treating code coverage as proof that every deployed user journey has been manually verified.

### Continue
- Using small user stories with clear acceptance criteria.
- Running automated unit and Gherkin tests through CI.
- Linking release documentation to the exact commit, tag, and CI run.
- Dividing feature ownership across the team and tracking progress in Jira.

## 6. Approved improvement action plan

The Product Owner confirmed that all five team members approved these improvement actions.

| Action | Owner | Target | Verification |
|---|---|---|---|
| Assign each story to the sprint where it is planned, or document why it is outside a sprint | Nicole Aziz (Scrum Master) | Next sprint planning | Jira sprint membership matches the agreed plan |
| Record sprint review and retrospective notes before closing each sprint | Nicole Aziz (Scrum Master) | Every sprint | Jira contains review outcome, retrospective notes, and closure record |
| Apply the team-approved Definition of Done to stories | Bavly Romany (Product Owner) and team | Starting with the next planning cycle | Checklist is linked from project documentation and used during story review |
| Create a repeatable production smoke-test checklist | Bavly coordinates; feature owners verify their flows | Before the next release | Dated checklist records environment, steps, and actual results |
| Conduct independent student usability sessions if required by the evaluation | Team to assign a moderator and note taker | Before final evaluation | Actual anonymous participant notes are recorded |
| Keep CI and release evidence up to date | Team member responsible for CI/release | Every release | Release notes link to the exact successful workflow run |

## 7. Retrospective summary

Sprint 4 completed all four stories recorded in its Jira scope and contributed the study-group functionality to the FocusPulse v1.0 release. The main CI workflow passed its configured checks, and the Product Owner reported that the basic registration-to-task production flow worked. The team approved continuing the practices that supported delivery and improving sprint assignment, sprint closure discipline, manual production verification, and independent student feedback.

## 8. Team approval record

The Product Owner confirmed that all five team members approved the retrospective findings and action plan on 10 December 2026.

| Team member | Role | Decision |
|---|---|---|
| Bavly Romany | Product Owner | Approved |
| Nicole Aziz | Scrum Master | Approved |
| Mina Ehab | Team member | Approved |
| David Alber | Team member | Approved |
| David Gerges | Team member | Approved |

**Approval date:** 10 December 2026  
**Approval basis:** Team approval reported by the Product Owner.

**Evidence reviewed:** Jira AP Sprint 4 metadata and issue assignments; GitHub Actions Run #38; FocusPulse v1.0 release; Product Owner-reported production smoke test.
