# ENSO browser lab

Open the **notebooks** folder and run `history.ipynb`, `cycles.ipynb`, `regions.ipynb`, or `health.ipynb` using the **Python (Pyodide)** kernel. The first load downloads the browser runtime. After opening a notebook, choose **Run → Run All Cells**.

The bundled `data/roni.csv` is NOAA CPC's ERSSTv6 RONI table as checked 30 November 2026; `data/stops.json` contains the 11 editorial tour chapters. `data/health_events.json` contains six sourced disease reporting or study windows, with evidence labels and date-precision notes. The 2026 RONI values are provisional, and empty future-season cells are missing data, not zeros. The notebooks use only Python standard-library modules plus IPython display, so no package installation inside the browser is needed.

Data source: [NOAA CPC RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/). Current-event source: [NOAA CPC diagnostic discussion, 12 November 2026](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_nov2026/ensodisc.pdf). See [data methods](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/DATA.md), [health source ledger](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/HEALTH.md), and [full references](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/REFERENCES.md).

The Lab stores your edits in the current browser profile. Download a notebook if you want a portable copy.
