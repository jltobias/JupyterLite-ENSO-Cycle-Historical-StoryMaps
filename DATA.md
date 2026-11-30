# Data and map methods

## NOAA RONI snapshot

The project's only numerical climate dataset is [`data/roni.csv`](data/roni.csv), transcribed from the NOAA/NWS Climate Prediction Center's [ERSSTv6 Relative Oceanic Niño Index table](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) on **30 November 2026**. The table covers 1950 through ASO 2026 at that snapshot. Empty cells for SON, OND, and NDJ 2026 mean those seasons had not been published in the table; they are not zero.

Columns use NOAA's 12 overlapping three-month season labels. A row's DJF value is the season ending in February of that row's year. `storymap/stops.json` selects 11 episodes and one specific season from the same table for each card. `scripts/validate_data.py` checks those selections against the snapshot. The selection is editorial, not a complete list of all ENSO episodes.

NOAA describes RONI as the 1991–2020-base-period Niño 3.4 sea surface temperature anomaly, minus the tropical-mean anomaly, rescaled to match the variance of the original Niño 3.4 index. It uses a three-month running mean. The Niño 3.4 box is **5°S–5°N, 170°W–120°W**. For historical warm/cold episode coloring, NOAA requires at least five consecutive overlapping seasons meeting the ±0.5°C threshold. RONI is one measure; coupled atmosphere–ocean evidence matters. NOAA notes that recent values can change for up to two months after first release. Refer to the [source table and definition](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) for updates.

The [older ONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/) uses a different definition; its numbers are not substituted for RONI in this project.

## External observation portals

The [observed-data directory](DATASETS.md) and [site atlas](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/observations.html) link to NOAA OISST and PSL indices, NASA Worldview and GPM rainfall, ESA SST CCI, C3S Climate Pulse and Interactive Climate Atlas, and Copernicus Marine OSR_SST. These are **linked external sources**, not checked-in datasets. In particular, C3S Climate Pulse's ERA5 relative Niño index, NOAA CPC's ERSSTv6 RONI, and Copernicus Marine's 1993–2016-base SST anomaly differ in source, time averaging, and/or reference period. The StoryMap does not combine their numerical values.

The [health chronology](HEALTH.md) has a second, small checked-in **editorial date dataset** (`data/health_events.json`) drawn from WHO and CDC outbreak reports and a peer-reviewed dengue study. It contains event windows, notes, and source links, not disease case counts. The health chart places those dates next to RONI for descriptive comparison only. [NASA SVS 4785](https://svs.gsfc.nasa.gov/4785) is a linked derived visualization; its older NOAA ONI/ERSSTv4 values are never substituted for this project's RONI.

## 2026 status

The 2026 narrative is a dated snapshot of the [NOAA CPC discussion issued 12 November 2026](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf). That bulletin reports observed strengthening and separately forecasts a strong-to-very-strong event likely through January–March 2027. It does **not** establish the eventual 2026–27 peak. The StoryMap displays the latest RONI table entry available at the snapshot, **ASO 2026 = +2.0°C**. Weekly Niño-region readings in the bulletin and seasonal RONI values have different periods and definitions.

## Spatial views

The main map uses OpenStreetMap tiles with on-map attribution. It shows the fixed NOAA Niño 3.4 index region. Tahiti and the Peru coast are orientation markers; they are not event coordinates. No impact locations or observed SST pixels are plotted.

The 2D explorer's coast shapes are approximate schematic drawings. The 3D surface extrudes a **single selected RONI value uniformly over the index box** for teaching purposes; it must not be interpreted as local SST, thermocline depth, or measured ocean topography. The Walker scene is a conceptual mechanism diagram informed by the literature. The rotatable globe is an ocean graticule with the Niño 3.4 coordinates and has no imagery basemap.

## Updating

When NOAA publishes another season, update the CSV from the [source table](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/), record the new access date here, and run `python scripts/validate_data.py`. Update the 2026 story text only after reading the latest dated [NOAA ENSO discussion](https://www.cpc.ncep.noaa.gov/products/expert_assessment/ENSO_DD_archive.php). Change the README status date and the 2026 notebook note together. Keep forecasts labeled as forecasts.
