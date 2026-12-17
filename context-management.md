
# CodeGuard AI — Context Management

## Objective

Organise project instructions and supporting documentation so an AI coding assistant can understand the project efficiently.

## 1. Project-Level Context

File: `CLAUDE.md`

Contains:
- Project overview.
- Technology stack.
- Project structure.
- Coding standards.
- Testing requirements.
- Development workflow.
- Safety rules.

## 2. Specialised Context

File: `.claude/skills/python-code-review/SKILL.md`

Contains:
- Python code review objectives.
- Review checklist.
- Validation commands.
- Expected review output.
- Safety guidelines.

## 3. Planning Context

File: `planning-exercise.md`

Contains:
- Feature requirements.
- Files affected.
- Implementation steps.
- Test cases.
- Potential risks.

## 4. Permission Context

File: `.claude/settings.json`

Contains:
- Allowed operations.
- Restricted operations.
- Approval-required operations.
- Hook configuration.

Supporting document: `permission-policy.md`

## 5. Context Management Principles

- Keep project instructions concise and relevant.
- Separate general instructions from specialised workflows.
- Avoid repeating the same information across documents.
- Keep documentation updated when project structure changes.
- Provide only the context relevant to the task.

## 6. Expected Benefits

- More consistent development workflows.
- Better understanding of project requirements.
- Reduced irrelevant context.
- Easier project maintenance.
- Clearer separation of responsibilities.

## 7. Validation Note

These documents establish a structured context-management approach compatible with Claude Code conventions.

Actual context loading and management behaviour has not been runtime-tested in Claude Code.
