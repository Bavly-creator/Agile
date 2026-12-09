# FocusPulse — 10-minute evaluation demo (draft)

This is a rehearsal script, not evidence that a feature has been demonstrated successfully. Run the complete flow once before evaluation, use a clean demo account, and skip or explain any step that fails rather than claiming it worked.

## Run of show

| Time | Speaker | Demo section | What to show |
|---|---|---|---|
| 0:00–0:45 | Nicole Aziz | Opening and product goal | Introduce FocusPulse, the student problem, the four MVP areas, and the demo route. |
| 0:45–2:15 | Bavly Romany | Account and academic setup | Register/sign in, open the dashboard, add a course, and show the daily goal/planner flow. |
| 2:15–4:00 | Nicole Aziz | Focus timer | Start a focus session, show pause/resume and duration controls, explain how an interrupted session is treated, and show the break flow. |
| 4:00–5:30 | Mina Ehab | Focus history and streak | Show completed-session history, daily progress, and streak behavior. Explain the local-date rule with the relevant test. |
| 5:30–7:00 | David Alber | Insights | Show the weekly chart and course breakdown; explain how completed sessions feed the statistics. |
| 7:00–8:30 | David Gerges | Collaboration and motivation | Show study-group creation/joining, weekly group totals, challenges, and badges. |
| 8:30–9:30 | Nicole Aziz | Engineering evidence | Open the latest main-branch CI run (#36) to show that lint, unit tests with coverage, Gherkin scenarios, and artifact upload passed. For exact previously measured totals, open [run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098): 52 unit tests, 9 Gherkin scenarios / 28 steps, 100% statement/function/line coverage, and 94.61% branch coverage. |
| 9:30–10:00 | All / Nicole closes | Wrap-up | Summarize the student value, mention one limitation honestly, and invite questions. |

## Rehearsal checklist

- [ ] Use a fresh demo account and non-sensitive sample data.
- [ ] Confirm the public deployment URL and every page before the presentation.
- [ ] Test the account flow, timer completion/cancellation, course selection, history, streak, insights, groups, and badges.
- [ ] Confirm that the demo environment has the services and environment variables it needs.
- [ ] Open the CI run and coverage artifact before presenting.
- [ ] Keep each speaker within the allotted time; total demo must not exceed 10 minutes.
- [ ] Every member speaks and can explain their own code, story, and test.
- [ ] Prepare a truthful fallback if a live feature or network service fails.

## Notes

- Speaker-to-feature suggestions are based on current Jira story assignments and commit attribution; the team should confirm them together.
- Do not present local browser storage as cross-device synchronization.
- Do not present Pulse AI, email verification, or password recovery as production-ready unless the deployed backend and required external services have been tested.
- Latest main CI evidence: [run #36](https://github.com/Bavly-creator/Agile/actions/runs/48401676556).
- Detailed historical test metrics: [run #19](https://github.com/Bavly-creator/Agile/actions/runs/48128707098).
