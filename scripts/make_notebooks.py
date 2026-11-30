"""Write small, dependency-light notebooks for the Book and JupyterLite Lab."""

from __future__ import annotations

import json
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "book" / "notebooks"
OUT.mkdir(parents=True, exist_ok=True)


def md(source: str) -> dict:
    return {"cell_type": "markdown", "id": hashlib.sha1(source.encode()).hexdigest()[:8], "metadata": {}, "source": source.strip() + "\n"}


def code(source: str) -> dict:
    return {
        "cell_type": "code", "id": hashlib.sha1(source.encode()).hexdigest()[:8], "execution_count": None, "metadata": {},
        "outputs": [], "source": source.strip() + "\n",
    }


def save(name: str, cells: list[dict]) -> None:
    notebook = {
        "cells": cells,
        "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}},
        "nbformat": 4, "nbformat_minor": 5,
    }
    (OUT / f"{name}.ipynb").write_text(
        json.dumps(notebook, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )


save("history", [
    md("""# Seasonal RONI history, 1950–2026

Source: [NOAA CPC ERSSTv6 RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/), snapshot checked 30 November 2026. RONI uses overlapping three-month seasons. The most recent 2026 values are provisional; empty cells are unpublished, not zero. [Methods](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/DATA.md)."""),
    code("""import csv
from pathlib import Path

seasons = 'DJF JFM FMA MAM AMJ MJJ JJA JAS ASO SON OND NDJ'.split()
with Path('../data/roni.csv').open(newline='', encoding='utf-8') as f:
    source_rows = list(csv.DictReader(f))
series = [(int(r['year']), season, float(r[season]))
          for r in source_rows for season in seasons if r[season] != '']
print(f'{len(series)} published seasons, {series[0][0]}–{series[-1][0]}')
print('Latest:', series[-1])"""),
    md("""## Explore a year range

Change the years and rerun this cell. A single seasonal value is **not** a complete event classification. NOAA's historical episode convention requires at least five consecutive overlapping seasons past the ±0.5°C threshold and supporting atmosphere–ocean evidence."""),
    code("""start_year, end_year = 1980, 2026
selected = [(year, season, value) for year, season, value in series
            if start_year <= year <= end_year]
for year, season, value in selected[-24:]:
    print(f'{year} {season:3} {value:+.1f}°C')
print(f'\\n{len(selected)} seasonal observations in range')"""),
    md("""## Full record chart

Warm seasons are copper, cool seasons are blue, and values between −0.5°C and +0.5°C are gray. Colors classify **individual seasons only** in this chart."""),
    code("""from IPython.display import SVG, display

w, h = 1050, 290
x = lambda year, index: 55 + (year - 1950 + index / 12) * 12.4
y = lambda value: 135 - value * 43
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="NOAA RONI from 1950 to 2026">',
         f'<rect width="{w}" height="{h}" fill="#f8f5ee"/>',
         f'<line x1="50" y1="{y(0)}" x2="1020" y2="{y(0)}" stroke="#6c7c7d"/>']
for yr in [1950, 1970, 1990, 2010, 2026]:
    xx = x(yr, 0)
    parts += [f'<line x1="{xx}" y1="20" x2="{xx}" y2="240" stroke="#d4dbd7"/>',
              f'<text x="{xx}" y="270" font-size="16" fill="#344f58">{yr}</text>']
for year, season, value in series:
    xx = x(year, seasons.index(season))
    color = '#c56e3a' if value >= 0.5 else '#428ba3' if value <= -0.5 else '#9aa9aa'
    top = min(y(0), y(value))
    parts.append(f'<rect x="{xx:.1f}" y="{top:.1f}" width="1.6" height="{max(1,abs(y(value)-y(0))):.1f}" fill="{color}"/>')
parts.append('</svg>')
display(SVG(''.join(parts)))"""),
])

save("cycles", [
    md("""# Compare selected ENSO chapters

The 11 stops are an editorial sample, not an event registry. Each displayed number is **one named three-month RONI season** from [NOAA CPC](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/). [StoryMap](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/) · [References](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/REFERENCES.md)."""),
    code("""import json
from pathlib import Path

stops = json.loads(Path('../data/stops.json').read_text(encoding='utf-8'))
assert len(stops) == 11
for stop in stops:
    print(f"{stop['period']:<11} {stop['phase']:<9} {stop['season']:<9} {stop['roni']:+.1f}°C  {stop['title']}")"""),
    md("""## Filter and sort

Edit `phase` and rerun. Sorting by the magnitude of **selected seasons** does not rank full ENSO events."""),
    code("""phase = 'all'  # 'all', 'El Niño', or 'La Niña'
filtered = [s for s in stops if phase == 'all' or s['phase'] == phase]
for s in sorted(filtered, key=lambda item: abs(item['roni']), reverse=True):
    print(f"{s['roni']:+.1f}°C  {s['season']}  {s['period']}")"""),
    md("""## Selected-season bars

Copper bars are warm and blue bars are cold. The 2020–22 chapter uses OND 2020 only, not a three-year mean. The 2026 bar is provisional as of the snapshot date."""),
    code("""from html import escape
from IPython.display import SVG, display

height = 55 + len(stops) * 30
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 {height}" role="img" aria-label="Selected RONI seasons">',
         f'<rect width="800" height="{height}" fill="#f8f5ee"/>',
         f'<line x1="315" y1="20" x2="315" y2="{height-22}" stroke="#60767a"/>']
for i, s in enumerate(stops):
    yy = 37 + i * 30
    value = s['roni']
    span = abs(value) * 145
    left = 315 if value >= 0 else 315 - span
    color = '#c56e3a' if value >= 0 else '#428ba3'
    parts += [f'<text x="10" y="{yy+5}" font-size="14" fill="#23444c">{escape(s["period"] + " · " + s["season"])}</text>',
              f'<rect x="{left:.1f}" y="{yy-11}" width="{span:.1f}" height="21" fill="{color}"/>',
              f'<text x="{645}" y="{yy+5}" font-size="14" fill="#23444c">{value:+.1f}°C</text>']
parts.append('</svg>')
display(SVG(''.join(parts)))"""),
])

save("regions", [
    md("""# Where is Niño 3.4?

The index samples a fixed equatorial Pacific box: **5°S–5°N, 170°W–120°W**. This is a region definition, not a map of where every event was warm or cool. Source: [NOAA CPC RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/). The schematic below is original project geometry; coastlines and observed SST fields are omitted."""),
    code("""from IPython.display import SVG, display

svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 370" role="img" aria-label="Schematic Niño 3.4 box in the equatorial Pacific">
<rect width="900" height="370" fill="#0c3e56"/>
<g stroke="#6896a0" opacity=".55"><path d="M0 90H900M0 185H900M0 280H900M150 0V370M300 0V370M450 0V370M600 0V370M750 0V370"/></g>
<rect x="365" y="160" width="270" height="50" fill="#d27b48" fill-opacity=".5" stroke="#f6b47b" stroke-width="3"/>
<g fill="#fff4de" font-family="Arial" font-size="17"><text x="380" y="150">Niño 3.4 · 170°W–120°W</text><text x="25" y="176">5°N</text><text x="25" y="205">5°S</text><text x="305" y="34">180°</text><text x="695" y="34">100°W</text><text x="20" y="340">WESTERN PACIFIC</text><text x="690" y="340">EASTERN PACIFIC</text></g></svg>'''
display(SVG(svg))"""),
    md("""## Why a single box is limited

RONI reduces a complex basin pattern to one seasonal number. Research on the 2023–24 event found a spatial double peak ([Geng et al., 2024](https://doi.org/10.1038/s43247-024-01870-1)) and unusual ocean–atmosphere coupling ([Peng et al., 2025](https://doi.org/10.1038/s41561-025-01700-9)). The [3D explorer](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#map3d) visualizes the index conceptually; it does not provide an observed SST raster."""),
])

save("health", [
    md("""# ENSO seasons and selected disease records

This notebook places six sourced reporting or study windows alongside the [NOAA CPC RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) snapshot. It does **not** test whether ENSO caused an outbreak or estimate disease burden. Each date window and evidence label is explained in [HEALTH.md](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/HEALTH.md). [NASA SVS 4785](https://svs.gsfc.nasa.gov/4785) is a related derived visualization; its older ONI/ERSSTv4 values are not used here."""),
    code("""import csv
import json
from datetime import date
from pathlib import Path

events = json.loads(Path('../data/health_events.json').read_text(encoding='utf-8'))
seasons = 'DJF JFM FMA MAM AMJ MJJ JJA JAS ASO SON OND NDJ'.split()
with Path('../data/roni.csv').open(newline='', encoding='utf-8') as file:
    rows = list(csv.DictReader(file))
roni = [(date(int(row['year']), index + 1, 15), season, float(row[season]))
        for row in rows for index, season in enumerate(seasons) if row[season] != '']
print(f'{len(events)} curated health records; {len(roni)} published RONI seasons')
for event in events:
    print(f"{event['start']} to {event['end']}  {event['disease']:<17} {event['evidence']}")"""),
    md("""## Inspect one window

Change `selected_id` and rerun. RONI seasons are placed at the **15th of their center month** for this descriptive comparison. Approximate or report-date bounds are documented in each event's `dateNote`. The printed values are not outbreak risk estimates."""),
    code("""selected_id = 'dengue-2015'  # Try 'ebola-1976', 'rvf-1997', 'malaria-1999', 'rvf-2006', 'ebola-2014'
event = next(item for item in events if item['id'] == selected_id)
start, end = date.fromisoformat(event['start']), date.fromisoformat(event['end'])
overlap = [(middle, season, value) for middle, season, value in roni if start <= middle <= end]
print(event['disease'], '|', event['place'])
print(event['dateNote'])
print('Evidence label:', event['evidence'])
print('Source:', event['sourceUrl'])
for middle, season, value in overlap:
    print(f'{middle}  {season}  {value:+.1f}°C')
print(f'{len(overlap)} season centers inside the plotted window')"""),
    md("""## Interpret the result

A date match asks where to look next. Research on [RVF and climate signals](https://doi.org/10.1126/science.285.5426.397), [dengue during 2015–16](https://doi.org/10.1038/s41598-018-38034-z), and [changing malaria associations](https://doi.org/10.1186/1475-2875-7-140) uses regional climate and disease evidence beyond an ENSO index. A [Tanzania study](https://doi.org/10.1016/S0140-6736(00)90022-9) found less malaria despite more rain. The Ebola records here are chronological overlaps only."""),
])

print("Wrote history.ipynb, cycles.ipynb, regions.ipynb, health.ipynb")
