
import subprocess
import sys


def run_check(command, description):
    """Execute a quality-check command and report its result."""

    print(f"\nRunning: {description}")
    print("-" * 45)

    result = subprocess.run(
        command,
        capture_output=True,
        text=True,
        check=False
    )

    if result.stdout:
        print(result.stdout)

    if result.stderr:
        print(result.stderr)

    if result.returncode == 0:
        print(f"{description}: PASSED")
        return True

    print(f"{description}: FAILED")
    return False


def main():
    print("CODEGUARD AI - AUTOMATED QUALITY CHECKS")
    print("=" * 45)

    test_result = run_check(
        [sys.executable, "-m", "pytest", "-v"],
        "Automated Tests"
    )

    lint_result = run_check(
        ["ruff", "check", "."],
        "Code Quality"
    )

    print("\nFINAL RESULTS")
    print("=" * 45)
    print(f"Tests: {'PASSED' if test_result else 'FAILED'}")
    print(f"Ruff: {'PASSED' if lint_result else 'FAILED'}")

    if test_result and lint_result:
        print("\nAll quality checks passed!")
        return 0

    print("\nSome quality checks failed.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
