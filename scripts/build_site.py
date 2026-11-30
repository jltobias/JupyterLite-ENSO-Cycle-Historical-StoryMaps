"""Build a single GitHub Pages artifact with StoryMap, Jupyter Book, and Lab."""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
BOOK = ROOT / "book"
LAB = ROOT / "lab"


def run(*args: str) -> None:
    print("+", " ".join(args), flush=True)
    subprocess.run(args, cwd=ROOT, check=True)


def main() -> None:
    run(sys.executable, "scripts/validate_data.py")
    if SITE.exists():
        shutil.rmtree(SITE)
    shutil.copytree(ROOT / "storymap", SITE)
    shutil.copytree(ROOT / "assets", SITE / "assets")
    (SITE / "data").mkdir(exist_ok=True)
    shutil.copy2(ROOT / "data" / "roni.csv", SITE / "data" / "roni.csv")
    shutil.copy2(ROOT / "data" / "health_events.json", SITE / "data" / "health_events.json")
    (SITE / ".nojekyll").touch()

    book_data = BOOK / "data"
    book_data.mkdir(exist_ok=True)
    shutil.copy2(ROOT / "data" / "roni.csv", book_data / "roni.csv")
    shutil.copy2(ROOT / "storymap" / "stops.json", book_data / "stops.json")
    shutil.copy2(ROOT / "data" / "health_events.json", book_data / "health_events.json")

    lab_data = LAB / "files" / "data"
    lab_data.mkdir(parents=True, exist_ok=True)
    shutil.copy2(ROOT / "data" / "roni.csv", lab_data / "roni.csv")
    shutil.copy2(ROOT / "storymap" / "stops.json", lab_data / "stops.json")
    shutil.copy2(ROOT / "data" / "health_events.json", lab_data / "health_events.json")
    lab_notebooks = LAB / "files" / "notebooks"
    lab_notebooks.mkdir(parents=True, exist_ok=True)
    for notebook in (BOOK / "notebooks").glob("*.ipynb"):
        shutil.copy2(notebook, lab_notebooks / notebook.name)
    shutil.copy2(LAB / "README.md", LAB / "files" / "README.md")

    run("jupyter-book", "build", "book")
    shutil.copytree(BOOK / "_build" / "html", SITE / "book")
    run(
        "jupyter", "lite", "build", "--disable-addons", "jupyterlite-xeus",
        "--lite-dir", "lab", "--contents", "files", "--output-dir", str(SITE / "lab"),
    )
    expected = [
        SITE / "index.html", SITE / "views.html", SITE / "health.html",
        SITE / "data" / "roni.csv", SITE / "data" / "health_events.json",
        SITE / "book" / "index.html", SITE / "book" / "health-and-enso.html",
        SITE / "book" / "notebooks" / "health.html", SITE / "lab" / "lab" / "index.html",
        SITE / "lab" / "files" / "notebooks" / "history.ipynb",
        SITE / "lab" / "files" / "notebooks" / "health.ipynb",
        SITE / "lab" / "files" / "data" / "roni.csv",
        SITE / "lab" / "files" / "data" / "health_events.json",
    ]
    missing = [str(path) for path in expected if not path.exists()]
    if missing:
        raise RuntimeError(f"Incomplete site: {missing}")
    print("Built StoryMap, Jupyter Book, and JupyterLite Lab in site/")


if __name__ == "__main__":
    try:
        main()
    except (OSError, subprocess.CalledProcessError, RuntimeError) as error:
        print(error, file=sys.stderr)
        raise SystemExit(1) from error
