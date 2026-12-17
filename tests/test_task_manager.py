
import pytest

from src.task_manager import (
    add_task,
    complete_task,
    delete_task,
    get_pending_tasks,
    get_tasks,
)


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


def test_delete_task():
    tasks = []

    add_task(tasks, "Task One")
    add_task(tasks, "Task Two")

    result = delete_task(tasks, 1)

    assert result is True
    assert len(tasks) == 1
    assert tasks[0]["title"] == "Task Two"


def test_delete_nonexistent_task():
    tasks = []

    result = delete_task(tasks, 99)

    assert result is False
    assert len(tasks) == 0


def test_new_task_has_unique_id_after_deletion():
    tasks = []

    add_task(tasks, "Task One")
    add_task(tasks, "Task Two")

    delete_task(tasks, 1)

    add_task(tasks, "Task Three")

    existing_ids = [task["id"] for task in tasks]

    assert len(existing_ids) == len(set(existing_ids))
