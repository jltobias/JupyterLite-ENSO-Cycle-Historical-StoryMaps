# ENSO and disease chronology: sources and limits

The [health timeline](https://jltobias.github.io/JupyterLite-ENSO-Cycle-Historical-StoryMaps/health.html) places **six selected health reporting or study windows** alongside the [NOAA CPC ERSSTv6 RONI](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/) snapshot checked 30 November 2026. The curated records are in [`data/health_events.json`](data/health_events.json). They are neither a complete global outbreak registry nor a causal model. No case counts, burden estimates, or disease coordinates are imported into the charts.

## What the evidence labels mean

- **Climate association studied:** A cited investigation or study examined relevant climate anomalies and disease activity in a named region. It does not mean that ENSO alone explains an outbreak.
- **Date overlap only:** The dates overlap a warm or cold ENSO period, but the cited outbreak source does not establish an ENSO relationship.
- **Context and delayed timing:** A source discusses an earlier climate episode while documenting a later outbreak. The source and timing must be read together rather than treated as simultaneous.

The chart's RONI bars are **individual three-month seasons**, placed at their center months. A season's color is not a diagnosis of an entire ENSO episode. The health bars show the window supported by each source; some dates are reporting or study bounds rather than outbreak onset or end dates. The card for each record states that precision. Very short bands are made at least five SVG units wide for visibility. The zoomed chart calculates a descriptive range of RONI seasons whose center month falls inside the plotted window; it is not a risk ratio or attribution estimate.

| Record | Plotted window and its meaning | Primary source | Interpretation |
| --- | --- | --- | --- |
| Ebola, Yambuku area, 1976 | 1 September–5 November 1976: first recognized case to last case in the international investigation | [WHO International Commission report (1978)](https://iris.who.int/bitstream/handle/10665/261733/PMC2395567.pdf) | Date overlap only. The report documents human transmission and response; no ENSO attribution is made here. |
| Rift Valley fever, northeastern Kenya/southern Somalia, 1997–98 | 25 November 1997–14 February 1998: illness-onset range in a CDC investigation, not the full regional epidemic | [CDC MMWR (1998)](https://www.cdc.gov/mmwr/preview/mmwrhtml/00051976.htm) · [Linthicum et al. (1999)](https://doi.org/10.1126/science.285.5426.397) | Flood conditions and climate/satellite signals were studied in relation to RVF risk. |
| Malaria, Kenya, 1999 | 1 May–14 July 1999: approximate rise in cases to WHO report date, not the final end | [WHO Disease Outbreak News (1999)](https://www.who.int/emergencies/disease-outbreak-news/item/1999_07_14a-en) | WHO mentioned 1997 El Niño rains but also described drug resistance and health-system limits. This is a later event, not a contemporaneous 1997–98 outbreak band. |
| Rift Valley fever, Kenya, 2006–07 | 30 November 2006–25 January 2007: first reported symptom onset to CDC report date | [CDC MMWR (2007)](https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5604a3.htm) | CDC reported heavy rainfall, flooding, livestock exposure, and satellite monitoring context. |
| Ebola, West Africa, 2014–16 | March 2014–June 2016: WHO's broad outbreak period; first/last days are charting bounds | [WHO outbreak overview](https://www.who.int/emergencies/situations/ebola-outbreak-2014-2016-West-Africa/1000) | Date overlap only with the 2015–16 El Niño. No ENSO attribution is inferred. |
| Dengue, Brazil and Southeast Asia, 2015–16 | April 2015–March 2016: study observation window, not uniform outbreak dates across regions | [Anyamba et al. (2019)](https://doi.org/10.1038/s41598-018-38034-z) · [NASA SVS 4785](https://svs.gsfc.nasa.gov/4785) | Region-specific dengue activity and temperature/rainfall anomalies were studied. |

## NASA SVS 4785 and index comparability

[NASA Scientific Visualization Studio item 4785](https://svs.gsfc.nasa.gov/4785), released in 2020, is a **derived movie and frame set**, not a downloadable harmonized disease dataset. It shows monthly global SST anomalies, a Niño 3.4 index timeline, and mapped outbreak reports over 2009–2018. NASA credits **NASA's Scientific Visualization Studio** and lists visualizers Helen-Nicole Kostis and Greg Shirah, with scientific consulting by Assaf Anyamba and Radina Soebiyanto. We link to the NASA page; no NASA frames or videos are copied into this repository.

NASA states that its SST layer uses **NOAA OI.v2 monthly fields**, its ENSO line uses the older **NOAA ONI based on ERSSTv4**, and the outbreak reports were assembled from **ProMED, PAHO, the U.S. Armed Forces Health Surveillance Branch, and the World Organisation for Animal Health**. These inputs differ from this project's **NOAA RONI based on ERSSTv6**. The NASA movie is a visual comparison and a path to its original sources; its plotted index values are not used in this project's RONI chart. See [the NASA source and credits](https://svs.gsfc.nasa.gov/4785).

## Questions the chronology cannot answer alone

An ENSO index is a remote climate signal. Testing influence on disease requires local rainfall and temperature, relevant lags, vector or pathogen ecology, surveillance quality, population vulnerability, immunity, movement, and interventions. The [1997–98 Tanzania malaria study](https://doi.org/10.1016/S0140-6736(00)90022-9) found **less** malaria despite markedly higher rainfall, a useful counterexample to a simple global rule. [Zubair et al. (2008)](https://doi.org/10.1186/1475-2875-7-140) found that a historical El Niño–malaria association in Sri Lanka changed over time. The [health publications in REFERENCES.md](REFERENCES.md#enso-climate-and-disease-patterns) provide several methods and regions for deeper analysis.

The notebook [`book/notebooks/health.ipynb`](book/notebooks/health.ipynb) lets readers filter the six records and inspect coincident RONI seasons. Its outputs are descriptive. Do not use them as an outbreak forecast or burden estimate.
