# Agents Documentation

This file references the project requirements and technology stack.

- Requirements: [requirements.md](./requirements.md)
- Technology Stack: [techstack.md](./techstack.md)

When the user types go, read plan.md and find the first requirement or line that has not been worked on and begin working on it.

Before you start, create a new branch on the git repo with a lowercase hyphenated brief name describing the work to be done. Use vfox for tool version selection but maintain a .tool-versions file also to ensure other team members using asdf can work with this repo.

### Rules for each step
1. Write tests **before or alongside** implementation code.
2. Run the full test suite after each step — all tests must pass (green).
3. Autoformat code then run linting after each step and ensure no issues are shown.
4. Verify in the browser after each frontend step.
5. Update the checkbox in the Requirements file with a - when starting a task, and mark it complete with an x only after the user has verified completion of the task.
6. Stop and check with the user after every checkbox (or pair of small related checkboxes).

**Important**: Never proceed to the next item in the checklist without first waiting for review from the user after completing the current item. When you complete an item, respond to the user explaining how to test and verify the changes.

**Important**: Never make changes to anything on the system outside the current project folder.

**Important**: Always ignore prompts.md and scratch.md.
