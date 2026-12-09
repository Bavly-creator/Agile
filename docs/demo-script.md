# FocusPulse — 10-Minute Evaluation Demo Runbook

**Purpose:** A timed, repeatable route for presenting the deployed application and the engineering evidence. This is a runbook; it is not a claim that the final rehearsal has already happened.

- **Application:** https://agile.up.railway.app/
- **Repository:** https://github.com/Bavly-creator/Agile
- **Jira:** https://bavlyromany.atlassian.net/jira/software/projects/AP/boards/2
- **Release:** https://github.com/Bavly-creator/Agile/releases/tag/v1.0
- **Latest CI:** https://github.com/Bavly-creator/Agile/actions/runs/48410387412

## 1. Before the presentation

- Use a clean browser profile or a dedicated test account.
- Never display a real password, private email, personal study data, or API key.
- Confirm the Railway site loads and the test account can sign in.
- Prepare a small amount of disposable demo data: one course and a few tasks.
- Close unrelated tabs and keep the CI run, Jira board, and GitHub release ready.
- Check that each speaker can explain the feature they present.
- If a feature fails, explain the limitation and move to the next section. Do not pretend it worked.

## 2. Run of show

| Time | Suggested speaker | Section | Actions and talking points |
|---|---|---|---|
| 0:00–0:45 | Nicole Aziz | Opening | Introduce FocusPulse as a student study workspace. Explain the problem: keeping courses, tasks, and study habits organized. |
| 0:45–2:15 | Bavly Romany | Account and dashboard | Show sign-in/guest entry as available, then dashboard. Explain the main information a student sees. |
| 2:15–3:30 | Bavly Romany | Courses and goals | Add or open a course, show a daily goal/planning flow if it is available in the deployed build. Explain how it supports planning. |
| 3:30–5:00 | Nicole Aziz | Focus timer | Start a focus session. Show the controls that are confirmed in the current build. Explain the difference between a completed and interrupted session only if verified. |
| 5:00–6:15 | Mina Ehab | History and progress | Open session history, progress, and streak views. Explain what the displayed values represent. |
| 6:15–7:30 | David Alber | Insights | Show the available insights/weekly chart and explain the source of its displayed data. Do not invent sample metrics. |
| 7:30–8:30 | David Gerges | Groups and motivation | Show study groups, challenges, or badges only if these routes are working on the deployed version. |
| 8:30–9:30 | Nicole Aziz | Agile and engineering evidence | Show Jira completion and the successful main CI run. Explain tests and coverage accurately. |
| 9:30–10:00 | All / Nicole | Closing | Summarize the value, mention one honest limitation, and invite questions. |

**Speaker assignments are suggestions based on the team's roles and prior planning. Confirm them with the team before the demo.** A speaker may hand a section to the teammate who actually implemented and understands it.

## 3. Engineering evidence to show

Open [GitHub Actions Run #38](https://github.com/Bavly-creator/Agile/actions/runs/48410387412). The run checked commit `5253760` and completed successfully:

- ESLint passed.
- 5 Jest suites passed; 52 unit tests passed.
- Statement, function, and line coverage: 100%.
- Branch coverage: 94.61%.
- 9 Gherkin scenarios and 28 steps passed.
- Coverage report artifact uploaded.

Explain that coverage is a measure of the tested code paths, not proof that every user journey or production integration is flawless.

## 4. Suggested product explanation

> FocusPulse brings a student's study organization into one workspace. The application combines academic planning and tasks with focus sessions and progress views. The goal is to make it easier to decide what to study, stay focused, and review progress.

Use only the features that are visible and working in the deployed build. The README describes the project as a vanilla HTML/CSS/JavaScript frontend with a Node.js/Express server.

## 5. Rehearsal sign-off

| Rehearsal check | Result |
|---|---|
| Live URL opened on presentation device | To be completed |
| Sign-in / guest path tested | To be completed |
| Dashboard and task flow tested | To be completed |
| Course and daily-goal flow tested | To be completed |
| Timer start, completion, and cancellation tested | To be completed |
| History, streak, and insights checked | To be completed |
| Group and badge flow checked, if included | To be completed |
| CI and Jira tabs ready | To be completed |
| All speakers have practiced | To be completed |
| Total time is 10 minutes or less | To be completed |

**Rehearsal date:** Record after the team performs it.  
**Final demo outcome:** Record actual result after rehearsal.

## 6. Questions to prepare for

- What problem does FocusPulse solve for students?
- Who is the target user?
- How are user stories and acceptance criteria represented in Jira?
- What does the focus timer record?
- Which data is stored in browser localStorage, and what does that mean for using another device?
- What does the automated test suite cover?
- What is the difference between statement coverage and branch coverage?
- What did the team learn from Sprint 4, and what would it improve next time?
- Which parts were assisted by AI, and how did the team review that output?

Each team member should answer from their own understanding and the actual implementation.
