# CodeGuard AI

**A Python-based software quality and development automation project inspired by Claude Code concepts and workflows.**

CodeGuard AI demonstrates how structured project instructions, reusable development workflows, automated testing, code quality checks, and continuous integration can improve software development practices.

## Project Overview

The project uses a sample task management application called TaskFlow to demonstrate practical software engineering concepts, including:

- Automated testing with Pytest
- Code quality validation with Ruff
- Test-Driven Development (TDD)
- Structured planning workflows
- Reusable Python code review instructions
- Hook and permission configuration examples
- Automated quality checks
- GitHub Actions CI pipeline

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Application development |
| Pytest | Automated testing |
| Ruff | Linting and code quality |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Actions | Continuous Integration |

## Project Structure

```text
CodeGuard-AI/
├── .claude/
│   ├── skills/
│   │   └── python-code-review/
│   │       └── SKILL.md
│   └── settings.json
├── .github/
│   └── workflows/
│       └── ci.yml
├── scripts/
│   ├── code_review.py
│   ├── post_edit_hook.py
│   └── run_quality_checks.py
├── src/
│   └── task_manager.py
├── tests/
│   └── test_task_manager.py
├── CLAUDE.md
├── context-management.md
├── permission-policy.md
├── planning-exercise.md
├── main.py
└── README.md
```

## Features

### 1. Task Management Application

TaskFlow supports:
- Adding tasks
- Completing tasks
- Deleting tasks
- Retrieving all tasks
- Retrieving pending tasks
- Maintaining unique task IDs

### 2. Automated Testing

Pytest validates application functionality, including successful operations, invalid inputs, and task ID uniqueness.

### 3. Code Quality

Ruff checks Python files for formatting and code quality issues.

### 4. Development Workflow Demonstrations

The repository includes Claude Code-compatible project instructions, a reusable Python review Skill definition, Hook configuration examples, permission settings, and planning documentation.

### 5. Local Automation

Python scripts demonstrate code review, post-edit validation, and automated quality-check execution.

### 6. Continuous Integration

GitHub Actions automatically runs Pytest and Ruff when code is pushed to or a pull request targets the `main` branch.

## Getting Started

### Prerequisites

- Python 3.12 or later
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/TSDeepthi/CodeGuard-AI.git
cd CodeGuard-AI
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install pytest ruff
```

### Run the application

```bash
python main.py
```

### Run automated tests

```bash
python -m pytest -v
```

### Run code quality checks

```bash
ruff check .
```

### Run the automated quality workflow

```bash
python scripts/run_quality_checks.py
```

### Run the local code review utility

```bash
python scripts/code_review.py src/task_manager.py
```

### Run the local post-edit validation demonstration

```bash
python scripts/post_edit_hook.py src/task_manager.py
```

## Testing and CI Results

The current local test suite contains eight automated tests.

The GitHub Actions workflow has successfully completed a CI run, including:
- Repository checkout
- Python setup
- Dependency installation
- Automated tests
- Ruff validation

## Claude Code Concepts

This project includes configurations and documentation inspired by Claude Code workflows:

- Project instructions using `CLAUDE.md`
- Skill definition using `SKILL.md`
- Hook configuration examples
- Permission configuration examples
- Planning and context-management documentation

**Implementation note:** Claude Code itself was not used to execute this project. Its compatible configuration examples were authored and documented, while local Python scripts and GitHub Actions were independently executed and tested. Claude Code runtime behaviour has not been verified.

## Future Improvements

- Expand automated test coverage
- Add more sophisticated code review checks
- Improve automation and validation workflows
- Expand CI pipeline capabilities

## System Architecture

The following diagram illustrates how the application, testing framework, automation scripts and CI pipeline work together.

```mermaid
flowchart TD
    A["Developer"] --> B["CodeGuard AI"]

    B --> C["Python Application"]
    C --> D["Task Manager"]

    B --> E["Quality Assurance"]
    E --> F["Pytest"]
    E --> G["Ruff"]

    B --> H["Local Automation"]
    H --> I["Code Review"]
    H --> J["Post-Edit Validation"]
    H --> K["Quality Check Runner"]

    B --> L["Claude Code-Compatible Configuration"]
    L --> M["CLAUDE.md"]
    L --> N["Skills"]
    L --> O["Hooks and Permissions"]

    B --> P["Git and GitHub"]
    P --> Q["GitHub Actions"]
    Q --> R["Automated Tests"]
    Q --> S["Ruff Validation"]
```

For a more detailed architecture breakdown, see [architecture.md](architecture.md).

## Author

**Deepthi TS**

GitHub: [TSDeepthi](https://github.com/TSDeepthi)

---
