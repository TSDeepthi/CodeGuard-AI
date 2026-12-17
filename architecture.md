
# CodeGuard AI — System Architecture

## Architecture Overview

CodeGuard AI combines a Python task management application with automated testing, code quality validation, local development utilities and continuous integration.

## Architecture Diagram

```mermaid
flowchart TD
    A["Developer"] --> B["CodeGuard AI Project"]

    B --> C["Python Application"]
    C --> D["src/task_manager.py"]
    D --> E["Task Management Functions"]

    B --> F["Automated Testing"]
    F --> G["Pytest"]
    G --> H["8 Automated Tests"]

    B --> I["Code Quality"]
    I --> J["Ruff"]

    B --> K["Local Automation"]
    K --> L["Code Review Script"]
    K --> M["Post-Edit Validation Script"]
    K --> N["Quality Check Runner"]

    B --> O["Claude Code-Compatible Configuration"]
    O --> P["CLAUDE.md"]
    O --> Q["Skills"]
    O --> R["Hooks and Permissions"]
    O --> S["Context and Planning Documents"]

    B --> T["Git and GitHub"]
    T --> U["GitHub Actions"]
    U --> V["Automated Tests"]
    U --> W["Ruff Validation"]
    V --> X["CI Result"]
    W --> X
```

## Component Responsibilities

| Component | Responsibility |
|---|---|
| Python application | Implements task management functionality |
| Pytest | Validates application behaviour |
| Ruff | Checks Python code quality |
| Local scripts | Demonstrate code review and automation |
| Claude Code-compatible files | Document AI-assisted development configurations and workflows |
| Git | Tracks source code changes |
| GitHub | Hosts the project repository |
| GitHub Actions | Executes automated CI checks |

## Execution Boundaries

- Python application, tests, Ruff and local scripts have been executed and tested locally.
- GitHub Actions has successfully executed the automated test and linting workflow.
- Claude Code-compatible configuration files have been authored but have not been runtime-tested using Claude Code.
