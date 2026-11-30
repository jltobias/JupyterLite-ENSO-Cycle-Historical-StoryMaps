# Observed SST and rainfall

The historical tour follows one consistent numerical series, [NOAA CPC's ERSSTv6 RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/). A single regional index cannot show the changing shape of warm and cool water across the Pacific. The [observation atlas](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/observations.html) opens source-hosted maps that can.

## Start with a spatial map

[C3S Climate Pulse 2.0](https://pulse.climate.copernicus.eu/) includes ERA5 sea surface temperature maps and a globe from 1979 onward, as well as traditional and relative indices for Niño 1+2, 3, 3.4, and 4. Select an event year, an SST anomaly view, and the Pacific region. The [C3S FAQ](https://pulse.climate.copernicus.eu/faqs) explains its index calculations and source data. Its ERA5-derived relative Niño 3.4 index is **not** the same product as NOAA's ERSSTv6 RONI, despite the related concept. C3S [described these new ENSO features in November 2026](https://climate.copernicus.eu/new-version-climate-pulse-provides-new-monitoring-el-nino-conditions).

For satellite-based daily views, open [NASA Worldview's GHRSST MUR SST anomaly layer](https://worldview.earthdata.nasa.gov/?l=GHRSST_L4_MUR_Sea_Surface_Temperature_Anomalies%2CCoastlines_15m&lg=true&t=2023-10-22-T06%3A19%3A29Z&v=-250%2C-70%2C40%2C70). Move the time control to a date supported by the layer. The data layer describes a spatial sea surface temperature anomaly; it does not directly represent a three-month RONI season.

[NASA Scientific Visualization Studio item 4785](https://svs.gsfc.nasa.gov/4785) is a historical **derived animation** of monthly SST anomalies, a Niño 3.4 index, and reported disease locations from 2009–18. It is useful for visual comparison with the [health chronology](health-and-enso.md), but not a source of raw, harmonized outbreak observations. NASA documents NOAA OI.v2 monthly SST and an older ONI/ERSSTv4 index; those values are not mixed with this book's RONI/ERSSTv6 series. The NASA page gives the underlying outbreak-report sources and credits.

## Work with data products

| Provider | Product and role | Key comparison point |
| --- | --- | --- |
| [NOAA NCEI](https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation) | Daily 0.25° OISST fields, late 1981 onward; [dataset DOI](https://doi.org/10.25921/RE9P-PT57) | Calculate a specified anomaly, region mean, and period before comparing with an index. |
| [ESA SST CCI](https://climate.esa.int/en/projects/sea-surface-temperature/) | Satellite SST climate data record and documentation | Check the product version and climatology. |
| [Copernicus Marine OSR_SST](https://data.marine.copernicus.eu/product/OSR_SST/description) | Daily SST anomaly maps from 1993 onward, with a [MyOcean viewer](https://myoceanhealth.marine.copernicus.eu/) | Uses a 1993–2016 reference and a changing reanalysis/analysis/forecast production chain. |
| [NOAA PSL](https://psl.noaa.gov/enso/data.html) | MEI.v2, SOI, and other indices; [dashboard](https://www.psl.noaa.gov/enso/dashboard.html) | These measure different aspects of the coupled system. |

For ENSO's possible rainfall links, [NASA GPM IMERG monthly precipitation](https://search.earthdata.nasa.gov/search?q=GPM_3IMERGM_07) starts in June 2000. Use a clearly specified region and period; rainfall patterns differ between events, and ENSO is not sufficient evidence to attribute an individual disaster. The [C3S Interactive Climate Atlas](https://atlas.climate.copernicus.eu/atlas/) offers broader observed, reanalyzed, and projected climate context with [source metadata](https://cds.climate.copernicus.eu/datasets/multi-origin-c3s-atlas?tab=overview).

The complete [source directory](https://github.com/jltobias/JupyterLite-ENSO-Cycle-Historical-StoryMaps/blob/main/DATASETS.md) lists coverage, limitations, and access links. These linked portals host their own data; the notebooks in this book use only the checked-in NOAA RONI table and chapter selection.
