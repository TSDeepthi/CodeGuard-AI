
import pytest

from src.task_manager import add_task, complete_task, get_pending_tasks, get_tasks


def test_add_task():
    tasks = []

    task = add_task(tasks, "Learn Python")

    assert task["title"] == "Learn Python"
    assert task["completed"] is False
    assert len(tasks) == 1


def test_complete_task():
    tasks = []

    add_task(tasks, "Build CodeGuard AI")

    result = complete_task(tasks, 1)

    assert result is True
    assert tasks[0]["completed"] is True


def test_get_tasks():
    tasks = []

    add_task(tasks, "Task One")
    add_task(tasks, "Task Two")

    result = get_tasks(tasks)

    assert len(result) == 2


def test_get_pending_tasks():
    tasks = []

    add_task(tasks, "Task One")
    add_task(tasks, "Task Two")

    complete_task(tasks, 1)

    pending = get_pending_tasks(tasks)

    assert len(pending) == 1
    assert pending[0]["title"] == "Task Two"


def test_add_empty_task():
    tasks = []

    with pytest.raises(ValueError):
        add_task(tasks, "")
