
# CodeGuard AI — Permission Policy

## Objective

Define safe operating boundaries for AI-assisted development workflows.

## 1. Allowed Operations

- Read project source files.
- Run automated tests using Pytest.
- Run code quality checks using Ruff.
- Inspect Git repository status.

## 2. Restricted Operations

- Access environment files containing secrets.
- Access files inside the secrets directory.
- Expose passwords, API keys or credentials.

## 3. Approval Required

- Push changes to remote Git repositories.
- Create Git commits.
- Delete files.
- Remove directories.

## 4. Safety Principles

- Prefer read-only inspection before making changes.
- Never expose credentials.
- Request approval before destructive operations.
- Preserve existing project functionality.
- Run tests and linting after code changes.

## 5. Validation

The permission configuration is maintained in `.claude/settings.json`.

JSON syntax is validated locally using:

`python -m json.tool .claude/settings.json`

Runtime permission enforcement requires Claude Code and has not been tested in this environment.
