
import subprocess
import sys
from pathlib import Path


def run_post_edit_hook(file_path):
    """Run Ruff automatically as a post-edit validation step."""

    path = Path(file_path)

    if not path.exists():
        print(f"Error: File not found: {path}")
        return False

    if path.suffix != ".py":
        print("Error: Only Python files are supported.")
        return False

    print("\nPOST-EDIT HOOK TRIGGERED")
    print(f"Checking file: {path}")
    print("-" * 40)

    result = subprocess.run(
        ["ruff", "check", "--no-cache", str(path)],
        capture_output=True,
        text=True,
        check=False
    )

    if result.returncode == 0:
        print("Hook completed successfully.")
        print("No code quality issues found.")
        return True

    print("Hook detected code quality issues:")
    print(result.stdout)
    print(result.stderr)

    return False


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scripts/post_edit_hook.py <python_file>")
        sys.exit(1)

    success = run_post_edit_hook(sys.argv[1])
    sys.exit(0 if success else 1)
