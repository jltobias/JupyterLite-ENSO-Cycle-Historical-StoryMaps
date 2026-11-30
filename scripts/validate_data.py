"""Check the transcribed NOAA RONI snapshot and selected StoryMap seasons."""

from __future__ import annotations

import csv
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SEASONS = "DJF JFM FMA MAM AMJ MJJ JJA JAS ASO SON OND NDJ".split()


def main() -> None:
    with (ROOT / "data" / "roni.csv").open(newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        assert reader.fieldnames == ["year", *SEASONS], reader.fieldnames
        rows = list(reader)
    assert [int(row["year"]) for row in rows] == list(range(1950, 2027))
    assert all(row[season] == "" for season in SEASONS[9:] for row in rows[-1:])
    assert rows[-1]["ASO"] == "2.0"
    lookup = {int(row["year"]): row for row in rows}

    stops = json.loads((ROOT / "storymap" / "stops.json").read_text(encoding="utf-8"))
    assert len(stops) == 11
    assert len({stop["id"] for stop in stops}) == len(stops)
    assert [stop["year"] for stop in stops] == sorted(stop["year"] for stop in stops)
    for stop in stops:
        season, year = stop["season"].split()
        assert season in SEASONS
        observed = lookup[int(year)][season]
        assert observed != "", stop["id"]
        assert float(observed) == stop["roni"], (stop["id"], observed)
        assert (stop["roni"] > 0) == (stop["phase"] == "El Niño")
        assert stop["readingUrl"].startswith("https://")
    print(f"Validated {len(rows)} RONI years and {len(stops)} selected chapters.")


if __name__ == "__main__":
    main()
