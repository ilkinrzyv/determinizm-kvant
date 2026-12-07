"""One check after every change, with a short output (saves reading the full build and test logs).

    python build/check.py          # build + tests + what changed
    python build/check.py test     # tests only (no rebuild)

Prints the build summary (counts, unlinked citations, ERROR lines, "errors N"), the test total and only the failing
tests with their messages, then `git diff --stat` without docs/ (a quick look for a file cut short by a script).
Exit code 1 if the build has errors or a test fails.
"""
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent


def run(cmd, cwd=ROOT):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.returncode, (r.stdout + r.stderr).splitlines()


def build():
    code, lines = run([sys.executable, "build/build_site.py"])
    keep = ("pages ", "unlinked", "ERROR", "errors ", "Traceback", "Error")
    shown = [l for l in lines if l.startswith(keep) or "rror" in l]
    print("build:", *shown or lines[-15:], sep="\n  ")
    return code == 0


def tests():
    files = sorted(str(p.relative_to(ROOT / "build")) for p in (ROOT / "build" / "test").glob("*.test.mjs"))
    code, lines = run(["node", "--test", "--test-reporter=spec", *files], cwd=ROOT / "build")
    count = {k: re.search(rf"ℹ {k} (\d+)", "\n".join(lines)) for k in ("tests", "pass", "fail")}
    n = {k: int(m.group(1)) if m else None for k, m in count.items()}
    print(f"tests: {n['pass']}/{n['tests']} pass, {n['fail']} fail")
    if code or n["fail"]:
        start = next((i for i, l in enumerate(lines) if "failing tests" in l), None)
        detail = lines[start:] if start is not None else [l for l in lines if l.lstrip().startswith("✖")] or lines[-40:]
        noise = re.compile(r"^ℹ|^\s+at .*\(?node:")  # node's own stack frames
        print("  " + "\n  ".join(l for l in detail if not noise.search(l))[:6000])
    return code == 0


def changed():
    _, stat = run(["git", "diff", "HEAD", "--stat", "--", ".", ":(exclude)docs"])
    _, docs = run(["git", "diff", "HEAD", "--shortstat", "--", "docs"])
    _, new = run(["git", "ls-files", "--others", "--exclude-standard", "--", ".", ":(exclude)docs"])
    stat = [l for l in stat if not l.startswith("warning:")]
    print("changed:", *(stat or ["(nothing outside docs/)"]), sep="\n  ")
    if docs and not docs[-1].startswith("warning:"):
        print("  docs/:" + docs[-1])
    if new:
        print("  new: " + ", ".join(new))


if __name__ == "__main__":
    ok = tests() if sys.argv[1:] == ["test"] else (build() & tests())
    if sys.argv[1:] != ["test"]:
        changed()
    sys.exit(0 if ok else 1)
