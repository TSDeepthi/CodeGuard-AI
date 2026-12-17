
---
name: python-code-review
description: Review Python code for correctness, readability, maintainability, testing, and code quality. Use when reviewing Python files or evaluating code changes.
---

# Python Code Review Skill

## Objective

Perform a structured review of Python code in the CodeGuard AI project.

## Review Checklist

### 1. Correctness
- Check for logical errors.
- Identify potential runtime errors.
- Check input validation.
- Identify edge cases.

### 2. Readability
- Check variable and function names.
- Check formatting and indentation.
- Ensure functions have clear responsibilities.
- Check that comments and docstrings are useful.

### 3. Maintainability
- Identify unnecessary code duplication.
- Check whether functions are too complex.
- Recommend simple improvements.
- Avoid unnecessary dependencies.

### 4. Testing
- Check whether new functionality has automated tests.
- Identify missing test cases.
- Check successful and unsuccessful scenarios.
- Never remove existing tests just to make them pass.

### 5. Code Quality
- Use Ruff to identify linting issues.
- Follow Python coding conventions.
- Avoid unnecessary changes.

## Project Validation Commands

Run these commands when appropriate:

```bash
python -m pytest -v
ruff check .
```

## Review Output Format

Present the review using these sections:

1. Summary
2. Issues Found
3. Potential Risks
4. Recommended Improvements
5. Missing Test Cases
6. Validation Results

## Safety Rules

- Do not modify files during a review.
- Do not delete project files.
- Do not expose secrets or credentials.
- Explain recommendations before implementation.
- Preserve existing functionality.
