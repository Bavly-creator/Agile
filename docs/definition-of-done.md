# FocusPulse — Definition of Done

**Status:** Team-approved version 1.0  
**Approval date:** 10 December 2026  
**Team:** FocusPulse, Team 7

The team approved the following Definition of Done checklist. It is the shared completion standard for FocusPulse stories and changes.

## 1. Story readiness

A story is ready to be considered Done when:

- [ ] It is linked to an agreed Jira story or backlog item.
- [ ] Its user value and scope are understandable.
- [ ] Acceptance criteria are specific and testable, preferably in Given–When–Then form.
- [ ] Dependencies and important edge cases are identified.
- [ ] The team understands what is included and what is out of scope.

## 2. Implementation

- [ ] The implementation satisfies every agreed acceptance criterion.
- [ ] The change follows the existing project structure and conventions.
- [ ] HTML, CSS, and vanilla JavaScript changes remain consistent with the current frontend architecture; server changes follow the existing Node.js/Express structure.
- [ ] The change works with the relevant existing user flows.
- [ ] Loading, empty, success, and error states are handled where relevant.
- [ ] No unrelated feature or file is changed unnecessarily.
- [ ] No secrets, API keys, passwords, or private user data are committed.

## 3. Testing and quality

- [ ] Relevant automated tests are added or updated.
- [ ] Tests cover the main success path and meaningful failure/boundary cases.
- [ ] Relevant unit tests pass locally.
- [ ] Relevant Gherkin/Cucumber scenarios pass when behavior changes.
- [ ] ESLint passes for the changed project.
- [ ] The full CI workflow passes before merge.
- [ ] Any known limitation or skipped test is documented honestly.
- [ ] The change does not introduce a known critical/high security issue.

## 4. Review and integration

- [ ] Work is committed on an appropriate feature branch.
- [ ] A pull request explains the change and links the related Jira story.
- [ ] At least one teammate reviews the change.
- [ ] Review comments are addressed or explicitly resolved with the reviewer.
- [ ] Required CI checks pass.
- [ ] The pull request is merged into the agreed integration branch.
- [ ] The merged result is checked for conflicts or obvious regressions.

## 5. User experience and documentation

- [ ] The feature is usable at the supported screen sizes.
- [ ] Labels, navigation, and feedback messages are understandable.
- [ ] Keyboard and basic accessibility behavior are considered.
- [ ] README or relevant documentation is updated when behavior, setup, or configuration changes.
- [ ] New environment variables or external service requirements are documented without exposing secrets.
- [ ] User-facing limitations are stated accurately.

## 6. Acceptance and evidence

- [ ] The Product Owner checks the story against its acceptance criteria.
- [ ] The deployed version is checked when the story depends on production deployment.
- [ ] Relevant evidence is saved where appropriate: test output, CI link, screenshot, or concise verification note.
- [ ] The Jira issue is moved to Done only after the agreed completion conditions are met.

## 7. What does not count as Done

A story is not Done merely because code was written, a commit exists, or a Jira status was changed. It is not Done if acceptance criteria are unmet, required checks fail, review is outstanding, or a known blocker is hidden.

## 8. Team agreement

The Product Owner confirmed that all five FocusPulse team members approved this Definition of Done.

| Team member | Role | Decision |
|---|---|---|
| Bavly Romany | Product Owner | Approved |
| Nicole Aziz | Scrum Master | Approved |
| Mina Ehab | Team member | Approved |
| David Alber | Team member | Approved |
| David Gerges | Team member | Approved |

**Agreement date:** 10 December 2026  
**Version:** 1.0 — Approved

The checklist should be applied to future work and used when reviewing whether a Jira story is ready to move to Done.
