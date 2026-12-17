
from src.task_manager import add_task, complete_task, get_pending_tasks, get_tasks


def main():
    tasks = []

    # Add some tasks
    add_task(tasks, "Learn Python")
    add_task(tasks, "Build CodeGuard AI")
    add_task(tasks, "Publish project on GitHub")

    # Complete the first task
    complete_task(tasks, 1)

    # Display all tasks
    print("\n--- ALL TASKS ---")
    for task in get_tasks(tasks):
        status = "Completed" if task["completed"] else "Pending"
        print(f'{task["id"]}. {task["title"]} - {status}')

    # Display pending tasks
    print("\n--- PENDING TASKS ---")
    for task in get_pending_tasks(tasks):
        print(task["title"])


if __name__ == "__main__":
    main()
