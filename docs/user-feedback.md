# FocusPulse — User Feedback and Improvement Review

**Review date:** 10 December 2026  
**Product:** FocusPulse v1.0  
**Production URL:** https://agile.up.railway.app/  
**Release:** https://github.com/Bavly-creator/Agile/releases/tag/v1.0

## 1. Feedback evidence available

The Product Owner reported a production smoke test on 9 December 2026. The following five actions were completed successfully:

| User journey | Result |
|---|---|
| Register an account | Passed |
| Log in | Passed |
| Open the dashboard | Passed |
| Add a task | Passed |
| Mark a task as Complete | Passed |

**Recorded result: 5/5 steps passed.**

This is internal product testing by the Product Owner. No independent student interview notes, participant ratings, or direct student comments are recorded in the project evidence. The review below therefore focuses on the actual smoke-test result and practical usability improvements the team can evaluate. It does not attribute unrecorded opinions to users.

## 2. Product review and improvement priorities

### A. Task planning and dashboard clarity

**Evidence:** The Product Owner successfully opened the dashboard, added a task, and marked it Complete.

**Review:** The basic task workflow was usable for the tester. A useful next check is whether a first-time student can immediately understand where to add a task and can clearly see confirmation after saving it.

**Recommended improvement:**
- Make the add-task action easy to locate.
- Show clear confirmation after a task is saved.
- Ensure the newly created task is visible in the relevant dashboard list.
- Keep the Complete state visually distinguishable.

### B. Focus timer usability

**Evidence:** The recorded smoke test did not include timer start, pause/resume, completion, or cancellation.

**Review:** The timer is an important study workflow, so its controls and session state should be checked on the deployed application before the team makes usability claims.

**Recommended improvement:**
- Use clear labels for Start, Pause/Resume, Finish, and Cancel.
- Make the current timer state easy to recognize.
- Explain what happens when a session is interrupted.
- Verify that only completed sessions are recorded according to the product rules.

### C. Study groups and motivation

**Evidence:** Jira records the study-group stories AP-16 to AP-19 as Done. The recorded production smoke test did not include these group journeys.

**Review:** Group creation, invite-code joining, weekly totals, and challenges should be checked from a student's point of view. The team should verify that the next step is clear and that progress information is understandable.

**Recommended improvement:**
- Explain how a student creates or joins a group.
- Make invite-code errors and success messages clear.
- Present weekly totals and challenge progress in an easy-to-read way.
- Provide a helpful empty state when a group has no activity yet.

## 3. Improvement summary

| Area | Current evidence | Recommended next check |
|---|---|---|
| Registration and login | Passed in the 9 Dec smoke test | Repeat on the presentation device |
| Dashboard and tasks | Open dashboard, add task, and mark Complete passed | Check confirmation messages and first-time discoverability |
| Focus timer | Not included in the recorded smoke test | Test start, pause/resume, finish, and cancel |
| Study groups | Related Jira stories are Done | Test create, join, weekly total, and challenge on production |
| Progress and streaks | Not included in the recorded smoke test | Check whether progress information is easy to understand |

## 4. Suggested student usability session

To collect independent student feedback, invite students who were not involved in building FocusPulse. Ask them to complete the same tasks without coaching, then record their actual observations with permission.

Suggested tasks:
1. Open FocusPulse and find the registration or guest entry point.
2. Find the dashboard and explain what information it provides.
3. Add a study task.
4. Find the focus timer and explain its controls.
5. Find study progress or streak information.
6. Explore the study-group feature if available.
7. Identify one thing that works well and one thing that should be improved.

Suggested questions:
- What did you understand FocusPulse was designed to help you do?
- Which feature was easiest to find?
- Was anything confusing or difficult?
- Did the task workflow give you enough confirmation?
- Were the timer controls clear?
- Which feature would be most useful to your study routine?
- What is the first improvement you would suggest?

### Participant record

Complete one record per actual session:

- Anonymous participant code:
- Session date:
- Device and browser:
- Consent to anonymous note-taking:
- Tasks completed, partially completed, or blocked:
- Observed difficulties:
- Participant's actual positive feedback:
- Participant's actual suggested improvement:
- Direct quote (only with permission):

## 5. Conclusion

The available evidence confirms that the Product Owner completed five basic production smoke-test steps successfully. The next priorities are to verify the timer and study-group journeys on the deployed application and to collect independent student feedback if required by the course evaluation.

**Evidence reviewed:** Product Owner-reported production smoke test dated 9 December 2026; Jira AP stories; FocusPulse v1.0 release.  
**Last updated:** 10 December 2026.
