
import subprocess
import sys
from pathlib import Path


def review_python_file(file_path):
    """Run Ruff checks on a Python file."""

    path = Path(file_path)

    if not path.exists():
        print(f"Error: File not found: {path}")
        return False

    if path.suffix != ".py":
        print("Error: Please provide a Python file.")
        return False

    print(f"\nReviewing: {path}")
    print("-" * 40)

    result = subprocess.run(
    ["ruff", "check", str(path)],
    capture_output=True,
    text=True,
    check=False
)

    if result.returncode == 0:
        print("Code quality check passed!")
        print("No Ruff issues found.")
        return True

    print("Code quality issues found:")
    print(result.stdout)
    print(result.stderr)

    return False


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scripts/code_review.py <python_file>")
        sys.exit(1)

    success = review_python_file(sys.argv[1])
    sys.exit(0 if success else 1)
