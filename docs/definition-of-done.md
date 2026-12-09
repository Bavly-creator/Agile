# FocusPulse — Definition of Done (Team Proposal)

**Status:** Complete proposal for team review. It becomes the team's agreed Definition of Done only after the team discusses and accepts it.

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

## Team agreement record

| Team member | Decision (Agree / Change requested) | Notes |
|---|---|---|
| Bavly Romany | Pending team discussion | Product Owner |
| Nicole Aziz | Pending team discussion | Scrum Master |
| Mina Ehab | Pending team discussion | Team member |
| David Alber | Pending team discussion | Team member |
| David Gerges | Pending team discussion | Team member |

**Agreement date:** To be recorded after the discussion.  
**Version:** 1.0 proposal.

## Suggested team discussion

1. Agree whether every UI change needs a screenshot or whether test/CI evidence is enough.
2. Agree who performs the final Product Owner acceptance check when the Product Owner implemented the story.
3. Agree which checks are mandatory for documentation-only changes.
4. Approve the checklist and record the date, or update this document with the team's decisions.
