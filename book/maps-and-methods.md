# Maps, scenes, and methods

The [StoryMap](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/) keeps a Pacific map visible while readers move through 11 selected chapters. Its rectangle is NOAA's fixed **Niño 3.4 index region** (5°S–5°N, 170°W–120°W), not a historical SST footprint. The OpenStreetMap tile attribution appears on the map. The story card's number is one season's RONI value from the [NOAA ERSSTv6 table](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/).

The [visual explorer](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/views.html#map2d) offers a 2D schematic, 3D index surface, Walker circulation scene, and rotatable globe. The 3D surface raises or lowers a uniform plane based on **one scalar RONI value**; this is a conceptual encoding, not a gridded measurement. The Walker arrows teach the ocean–atmosphere feedback described by [Bjerknes (1969)](https://doi.org/10.1175/1520-0493(1969)097%3C0163:ATFTEP%3E2.3.CO;2) and [Rasmusson and Carpenter (1982)](https://doi.org/10.1175/1520-0493(1982)110%3C0354:VITSST%3E2.0.CO;2).

The full [data and method ledger](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/DATA.md) names every source, the snapshot date, season convention, and limitations. The three notebooks use the checked-in CSV and StoryMap JSON so they run offline after the JupyterLite runtime has loaded.

To inspect measured spatial fields, continue to [Observed SST and rainfall](observed-fields.md) or open the [live observation atlas](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/observations.html). Those external products are not inputs to the 3D teaching diagrams.
