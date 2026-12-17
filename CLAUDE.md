
# CodeGuard AI — Project Instructions

## 1. Project Overview

CodeGuard AI is a Python-based code quality and automated testing project.

It uses a sample task management application called TaskFlow to demonstrate software testing, code quality checks, debugging, and development automation.

## 2. Technology Stack

- Python
- Pytest
- Ruff
- Git
- GitHub
- GitHub Actions

## 3. Project Structure

- `main.py`: Application entry point.
- `src/task_manager.py`: Task management functionality.
- `tests/test_task_manager.py`: Automated tests.
- `CLAUDE.md`: Project-specific development instructions.

## 4. Coding Standards

- Write clean, readable Python code.
- Use meaningful function and variable names.
- Keep functions focused on a single responsibility.
- Follow Python coding conventions.
- Avoid unnecessary dependencies.
- Preserve the existing project structure unless a change is justified.

## 5. Testing Requirements

- Use Pytest for automated testing.
- Add tests whenever new functionality is introduced.
- Test successful scenarios and invalid inputs.
- Never remove existing tests simply to make the test suite pass.
- Run `python -m pytest -v` after code changes.

## 6. Code Quality

- Use Ruff for linting.
- Run `ruff check .` before considering a change complete.
- Resolve relevant linting issues rather than ignoring them without justification.

## 7. Development Workflow

Before implementing a significant feature:

1. Understand the existing code.
2. Prepare an implementation plan.
3. Identify the files that need modification.
4. Implement the change.
5. Run automated tests.
6. Run Ruff checks.
7. Review the final changes.

## 8. Safety Rules

- Do not delete existing project files without approval.
- Do not introduce unnecessary dependencies.
- Do not modify existing functionality without understanding its impact.
- Do not expose passwords, API keys, or other secrets.
- Ask for approval before performing destructive operations.

## 9. Definition of Done

A change is considered complete when:

- The implementation works as intended.
- Relevant automated tests pass.
- Ruff checks pass.
- Documentation is updated where necessary.
- Existing functionality remains intact.
