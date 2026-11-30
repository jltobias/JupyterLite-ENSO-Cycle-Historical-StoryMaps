# ENSO cycles: a historical Pacific StoryMap, 1950–2026

![Conceptual artwork of warm and cool ribbons crossing the Pacific; not a data map.](assets/enso-splash.webp)

## Explore

The site is published through GitHub Pages. The links below open the live experiences; the source column points to the repository files behind them.

| Experience | Published URL | Source |
| --- | --- | --- |
| Historical StoryMap | [Open the map tour](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/) | [StoryMap source](storymap/) |
| Jupyter Book | [Read the book](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/book/) | [Book source](book/) |
| JupyterLite Lab | [Run notebooks in the browser](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/lab/lab/index.html) | [Lab instructions](lab/README.md) |
| 2D map | [Pacific and Niño 3.4 region](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#map2d) | [Explorer source](storymap/views.html) |
| 3D map | [RONI index surface](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#map3d) | [Explorer source](storymap/views.js) |
| 3D scene | [Walker circulation teaching scene](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#scene) | [Explorer source](storymap/views.js) |
| Globe | [Rotatable ocean globe](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#globe) | [Explorer source](storymap/views.js) |
| Observed-data atlas | [Open real SST and rainfall portals](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/observations.html) | [Vetted source directory](DATASETS.md) |
| ENSO and disease history | [Compare sourced outbreak windows with ENSO](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/health.html) | [Health source ledger](HEALTH.md) · [Six selected records](data/health_events.json) |
| Data and publications | [Data ledger](DATA.md) · [References](REFERENCES.md) | [NOAA RONI snapshot](data/roni.csv) |

**Follow 11 selected chapters** from the 1957–58 El Niño through the developing 2026 event. The tour mirrors the Ebola example's paired timeline, narrative, and persistent map, adapted to a basin-wide climate phenomenon. The book provides context and methods; the Lab lets readers filter, compare, and plot the full 1950–2026 RONI series.

The [health chronology](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/health.html) adds six sourced Ebola, malaria, dengue, and Rift Valley fever reporting or study windows beside the ENSO record. Evidence labels distinguish studied climate associations from date overlaps. The [NASA Scientific Visualization Studio's 2009–18 SST and disease animation](https://svs.gsfc.nasa.gov/4785) provides a related visual example; its older ONI/ERSSTv4 index is not used for this site's RONI/ERSSTv6 values. The [health methods](HEALTH.md) and [DOI-linked research bibliography](REFERENCES.md#enso-climate-and-disease-patterns) explain the comparisons and their limits.

> **Status, 30 November 2026:** NOAA CPC's [12 November 2026 diagnostic discussion](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf) reported a strengthening El Niño and an El Niño Advisory. Its strong-to-very-strong outlook through January–March 2027 is a **forecast**. The latest season in the [NOAA RONI table](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) checked for this repository was ASO 2026, +2.0°C; recent RONI values can be revised. This chapter is dated and should be refreshed when NOAA issues a new discussion.

## How to read the StoryMap

The **Relative Oceanic Niño Index (RONI)** is NOAA's current official ENSO monitoring index. It is a three-month running mean of a relative Niño 3.4 sea surface temperature anomaly: the tropical-mean anomaly is subtracted and the difference is rescaled. NOAA's historical warm/cold episodes use at least five consecutive overlapping seasons at or beyond the ±0.5°C threshold, with atmospheric evidence needed to characterize the coupled ENSO system. The [NOAA CPC definition and complete table](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) are the authoritative source. The [older ONI series](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/) remains useful for comparison; do not mix its values with RONI without naming the index.

For observed spatial patterns, open the [observation atlas](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/observations.html). It links directly to [C3S Climate Pulse](https://pulse.climate.copernicus.eu/) for ERA5 SST maps and Niño indices, [NASA Worldview](https://worldview.earthdata.nasa.gov/) for satellite SST anomalies, [NOAA OISST](https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation) for gridded SST, [ESA SST CCI](https://climate.esa.int/en/projects/sea-surface-temperature/) for a satellite climate record, [Copernicus Marine](https://data.marine.copernicus.eu/product/OSR_SST/description) for ocean anomaly maps, and [NASA GPM IMERG](https://search.earthdata.nasa.gov/search?q=GPM_3IMERGM_07) for rainfall. These are external data portals; their baselines and products differ from the checked-in RONI series. See the [source directory](DATASETS.md) for periods, limitations, and attribution.

Each StoryMap card displays **one selected season's RONI value**, not an event maximum unless explicitly established. The 2D map outlines the fixed Niño 3.4 measurement box (5°S–5°N, 170°W–120°W). It does not claim that the full event occupied only that box. The 3D map, 3D scene, and globe are **teaching diagrams**, not observed SST grids, forecasts, or reanalysis data. See [methods and provenance](DATA.md).

## Selected historical chapters

| Period | Phase | Why it is in the tour | Reading |
| --- | --- | --- | --- |
| 1957–58 | El Niño | Early evidence connecting tropical Pacific warmth and circulation | [Bjerknes (1969)](https://doi.org/10.1175/1520-0493(1969)097%3C0163:ATFTEP%3E2.3.CO;2) |
| 1972–74 | Warm to cold | A sharp phase transition and the classic warm-event composite | [Rasmusson & Carpenter (1982)](https://doi.org/10.1175/1520-0493(1982)110%3C0354:VITSST%3E2.0.CO;2) |
| 1982–83 / 1988–89 | El Niño / La Niña | Contrasting high-amplitude episodes in the observing era | [NOAA RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) |
| 1997–98 | El Niño | A densely observed major event | [McPhaden (1999)](https://doi.org/10.1126/science.283.5404.950) |
| 2010–11 / 2015–16 | La Niña / El Niño | Fast transition and improved operational prediction | [L'Heureux et al. (2017)](https://doi.org/10.1175/BAMS-D-16-0009.1) |
| 2020–22 / 2023–24 | La Niña / El Niño | Multi-year cold phase followed by a spatially complex warm event | [Johnson & Lumpkin, eds. (2023)](https://doi.org/10.1175/BAMS-D-23-0076.2) · [Geng et al. (2024)](https://doi.org/10.1038/s43247-024-01870-1) |
| 2026–27 | Developing El Niño | Dated observation and forecast, clearly separated | [NOAA CPC (12 Nov 2026)](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf) |

## Data, maps, and artwork credits

- **Seasonal ENSO values and Niño 3.4 bounds:** NOAA/NWS Climate Prediction Center, [Relative Oceanic Niño Index, ERSSTv6](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/), accessed 30 November 2026. The checked table was transcribed into [`data/roni.csv`](data/roni.csv), including its provisional 2026 values. Selected chapter values in [`storymap/stops.json`](storymap/stops.json) come from the same table. [Methods](DATA.md) explain season labels and checks.
- **Current status and forecast:** NOAA/NWS Climate Prediction Center, [ENSO Diagnostic Discussion, 12 November 2026](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf). Forecast statements are dated and can change.
- **Interactive 2D basemap:** [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under [ODbL](https://www.openstreetmap.org/copyright/attribution-guide), through the public OSM tile service. Attribution also appears on the map. The 2D explorer drawing and the 3D scene/globe geometry are original schematic code in this repository; coast shapes in the explorer are illustrative.
- **Splash art:** Original AI-generated conceptual illustration created for this repository in November 2026, converted to WebP without visual edits. It is decorative, not a data visualization or a geographic source.
- **Scientific interpretation:** The linked publications in [REFERENCES.md](REFERENCES.md) support the chapter context and the Walker circulation diagram. No journal figure, photograph, satellite image, or video is copied into the site.
- **Disease chronology:** The six editorial date windows in [`data/health_events.json`](data/health_events.json) are sourced to WHO, CDC, and [Anyamba et al. (2019)](https://doi.org/10.1038/s41598-018-38034-z), as detailed in [HEALTH.md](HEALTH.md). They contain no case counts or burden estimates. [NASA SVS 4785](https://svs.gsfc.nasa.gov/4785) is linked with credit to NASA's Scientific Visualization Studio; its media and older NOAA index values are not republished here.
- **Linked observations:** [NOAA NCEI and PSL](DATASETS.md), [NASA Earthdata](DATASETS.md), [ESA CCI](DATASETS.md), [C3S/ECMWF](DATASETS.md), and [Copernicus Marine](DATASETS.md) host the external fields and index viewers in the observation atlas. Their data are not ingested into this repository; follow each product's credits when exporting or reusing a field.

## Build locally

```bash
python -m pip install -r requirements-site.txt
python scripts/build_site.py
python -m http.server 8000 --directory site
```

Open `http://localhost:8000/`. GitHub Actions builds the same three-part site and deploys one Pages artifact. The Lab runs with the Python (Pyodide) kernel in the browser; its first load needs internet access.
