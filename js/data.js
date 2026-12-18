
const PORTFOLIO = {
  // Experience: the page shows these as boxes around the map (waters in the Americas on the left, others on the
  // right; side: "left" or "right" overrides that), newest on top, with a timeline bar underneath.
  // Required: year ("2021", "2023-2026" or "2026-present"), place, coords.
  // Optional: subtitle (under the place), note, image (a path such as "assets/photo.jpg") with imageAlt (its alt
  // text; defaults to the place name), and details.
  // Timeline bar only: label (name on the segment; defaults to place) and barEnd (where the segment stops, as a
  // decimal year, e.g. 2022.5 for mid-2022; defaults to the last year in "year").
  // details: roles held at one place, shown under the note, each as { title, when, text }.
  // skills: a bulleted list shown under the note, with skillsTitle as its optional heading.
  // waterLabel: replaces the water names shown on the line between the close-up and the year.
  // The note, details and image open when the box is hovered, focused or tapped.
  // waters: the home water(s) shown close up on top of the box, by name; each name needs a shape in js/map-shapes.js.
  // A note or a detail's text can hold links: write [link text](https://address) inside it, or (#projects) for a tab.
  experience: [
    { year: "2018-2022", barEnd: 2022.5, place: "University of Oregon",subtitle: "B.S. Environmental Science,\nB.S. Spatial Data Science & Technology\nAwarded with Honors\nPhi Beta Kappa",
      note: "",
      details: [
        { title: "Teaching and Lab Assistant", when: "2020-2021",
          text: "Biology 212: Organisms. Explained scientific concepts to 300+ students in lectures, labs and office hours, and made instructional videos to support the course." },
        { title: "Common Adventure Program Coordinator", when: "2019-2022",
          text: "Taught outdoor safety and trip-planning clinics to 150+ students a year." },
        { title: "Lane County Search and Rescue", when: "2019-2020",
          text: "Trained and volunteered to find people missing in the wilderness." }
      ],
      coords: [44.0448, -123.0726], waters: ["Willamette River"] },
    { year: "2019-2022", barEnd: 2022.5, place: "Soil and Water Lab", side: "right", subtitle: "Research Assistant\nUniversity of Oregon",
      note: "Studied surface water pollution across Eugene-Springfield, leading to an award-winning thesis on the extent and sources of zinc contamination. [See it on the Projects page](#projects).",
      skills: [
        "Contaminant distribution analysis in Python and ArcGIS Pro",
        "Literature review and data wrangling",
        "Interactive web mapping with Mapbox, HTML and CSS",
        "Presenting findings to municipal and county officials"
      ],
      coords: [44.0448, -123.0726], waters: ["Willamette River"] },
    { year: "2021-2022", barEnd: 2022.5, place: "Science, Environment, and Society Lab", label: "SES Lab", side: "right", subtitle: "Geospatial Research Assistant\nUniversity of Oregon",
      note: "Managed the spatial data for a project mapping deployments of incarcerated wildland firefighting crews across Oregon. [See it on the Projects page](#projects).",
      skills: [
        "Database management with SQL and Access",
        "Record linkage and data deduplication",
        "Geoprocessing and quality assurance in ArcGIS Pro",
        "Map and infographic design",
        "Documenting data management protocols"
      ],
      coords: [44.0448, -123.0726], waters: ["Willamette River"] },
    { year: "2021",place: "Oregon Coastal and Ocean Information Network", label: "OCOIN",subtitle: "Intern", image: "assets/OCOIN.jpg", imageAlt: "OCOIN's Coastal Research Explorer map tool", note: "Linking Oregon's coastal and ocean research through online mapping tool, webinars, and newsletters: [OCOIN.](https://www.ocoin.info/)", coords: [44.6225, -124.0444], waters: ["Yaquina Bay"] },
    { year: "2023-2026", place: "WSP USA", subtitle: "Associate Consultant, Data Science",
      note: "Data science lead for groundwater modeling, monitoring and remediation projects, automating analysis and reporting with Python and GIS.",
      skills: [
        "Automating data wrangling, model visualization and calibration statistics in Python",
        "LiDAR processing, spatial statistics and spatio-temporal animations",
        "Cartographic design with the ESRI suite and Earth Volumetric Studio",
        "GeoPandas, scikit-learn, Matplotlib and ArcPy",
        "3D plume interpolation and quarterly monitoring reports for regulators",
        "Version control with GitHub"
      ],
      coords: [47.6062, -122.3321], waters: ["Puget Sound"] },
    { year: "2026-present", place: "Copernicus Master in Digital Earth", label: "CDE program",subtitle: "MSc Erasmus+ Scholar\nUniversity of Salzburg\nUniversity of South Brittany",
      waterLabel: "Gulf of Morbihan and Salzach River",
      note: "Dual master's in Geodata Science and Geoinformatics, studying in Salzburg and Brittany.",
      skillsTitle: "Core skills and technologies",
      skills: ["Python", "ESA SNAP", "Google Earth Engine", "eCognition", "QGIS", "ArcGIS Pro", "GAMA", "PgAdmin"],
      coords: [47.8095, 13.0550], waters: ["Salzach", "Gulf of Morbihan"] }
  ],

  interests: ["Environmental Justice", "Outdoors for All", "Science-Informed Policy"],

  // type must be "academic" or "professional" (used by the filter buttons).
  // The tile shows image, title, meta, summary and tags. Clicking it opens a dialog with:
  //   "Project Description:" (description, or the summary if you leave it out),
  //   "Key Overview:" (overview: a list of bullet points; links allowed as [text](https://address).
  //   Optional overviewIntro: a paragraph above them, which turns the bullets into indented sub-bullets),
  //   and a "Link to work" button (link; hidden when empty or "#").
  // Optional: image (a path such as "assets/photo.jpg") and imageAlt (its alt text): shown on the tile and at the top of the dialog.
  // Optional: slides, several pictures for the top of the dialog as { src, alt, caption } (caption optional). They cycle
  // automatically in the order given and replace the single image there; the tile still uses image.
  projects: [
    {
      title: "Klamath River Dam Removal App",
      type: "academic",
      image: "assets/google_earth_engine.jpg",
      imageAlt: "Google Earth Engine app showing satellite imagery of the Copco No. 1 dam site on the Klamath River, with a time slider and a dropdown to zoom to each dam",
      meta: "University of Salzburg",
      summary: "A web-app displaying the largest dam removal project in United States history.",
      description: "This app depicts the reservoir drawdown, dam removal, channel restoration work, and environmental recovery at four dams between August 2023 and January 2025. The removal of these dams was the culmination of 20 years of Tribal-led advocacy and coalition building with local landowners, recreational and commercial fishermen, and environmental organizations to revitalize salmon spawning habitat and restore the natural ecosystem. As of 2026, this is the largest dam removal project in United States history.",
      tags: ["Google Earth Engine", "Javascript"],
      overview: [
        "Built a web app in Google Earth Engine to view the landscape change",
        "Time slider steps through Sentinel-2 satellite imagery (August 2023 to January 2025) to show each dam's removal and the river's recovery.",
        "A dropdown zooms to a specific dam and its removal timeline; a checkbox shows the locations of the removed dams."
      ],
      link: "https://nifty-inkwell-338100.projects.earthengine.app/view/klamath-river-dam-removal"
    },
    {
      title: "Extent and Sources of Zinc Pollution in Eugene-Springfield Waterways, Oregon, USA",
      type: "research",
      image: "assets/thesis_zn_conc_map.jpg",
      imageAlt: "Map of total zinc concentration at sampling sites across the Eugene-Springfield stormwater basins",
      // Banner of the popup: cycles through these in order.
      slides: [
        { src: "assets/Thesis_zinc_studyarea_sw_basins.jpg", alt: "Map of the stormwater basins in Eugene-Springfield, Oregon, with an inset locating the study area in Oregon", caption: "Study area: stormwater basins in Eugene-Springfield, Oregon" },
        { src: "assets/thesis_pot_sources_flowchart.jpg", alt: "Flowchart of potential zinc sources (urban land cover, activities and behaviors, industry) reaching surface water through stormwater runoff and air deposition", caption: "Identified sources of zinc reaching surface water in Eugene-Springfield Metro Area" },
        { src: "assets/thesis_zn_conc_map.jpg", alt: "Map of total zinc concentration at sampling sites across the Eugene-Springfield stormwater basins", caption: "Total zinc concentration at sampling sites" }
      ],
      meta: "University of Oregon · Soil and Water Lab",
      summary: "My undergraduate honors thesis conducting novel research to address waterway pollution for city and state government officials.",
      tags: ["stormwater pollution", "Python", "statistics", "multi-criteria analysis"],
      overview: ["Independently designed novel geospatial research study detailing sources and extent of waterway zinc pollution in Eugene-Springfield metro area",
                  "Presented findings and maps in municipal report and multi-agency presentation.",
                  "2022 University of Oregon Applied Research Thesis Award."],
      link: "https://scholarsbank.uoregon.edu/items/147d7b5a-0eca-4000-b23d-040afc683e2c"
    },
    {
      title: "Carceral Firefighting in Oregon, USA",
      type: "research",
      image: "assets/incarcerated_fire_map.jpg",
      imageAlt: "Map of Oregon fires with incarcerated crews deployed, 2015-2021",
      meta: "University of Oregon · Science, Environment, and Society Lab",
      summary: "A project mapping the role of incarcerated wildland firefighting crews in Oregon's wildfire response; I led the data management, documented methods and metadata, and designed maps.",
      description: "Incarcerated crews are deployed to Oregon wildfires for suppression and for camp support such as cooking and set-up. This project linked deployment records to specific fires from 2015 to 2021, to acknowledge the role of prison labor in the U.S. response to climate change.",
      tags: ["record linkage", "data management", "social justice", "SQL", "infographics"],
      overview: [
        "Managed the spatial data for mapping deployments of incarcerated wildland firefighting crews across Oregon.",
        "Improved database management, record linkage and data deduplication using SQL and Access.",
        "Streamlined data quality assurance and geoprocessing workflows in ArcGIS Pro.",
        "Designed maps and infographics, and documented data management protocols.",
        "Co-authored \"Carceral Firefighting in Oregon\" in The Pacific Northwest Atlas of Essential Work (2024)."
      ],
      link: "https://essentialwork.uoregon.edu/project/carceral-firefighting/"
    },
    {
      title: "Paleoclimatology Mapping",
      type: "dataset",
      image: "assets/paleoclimatology_globe.gif",
      imageAlt: "Animated globe of paleoclimatology data",
      meta: "University of Oregon · Dept. of Geography",
      summary: "An open-source collection of glacial lake, ice sheet and shoreline maps for late-Quaternary climate research; I led a team to design the geoprocessing workflow.",
      tags: ["netcdf", "git", "ArcGIS Pro","R"],
      // Draft bullets based on the summary above; replace with your own.
      overviewIntro: "Paleoclimate data comes as gridded NetCDF files that are hard to use directly in GIS. Working with Dr. Pat Bartlein, this project converts them into clean vector layers of shorelines, ice sheets and glacial lakes, as a shared cartographic resource for paleoclimatologists.",
      overview: [
        "Data sources: GSC-OF1574 and DATED-1 collections",
        "Tools: NetCDF, ArcGIS Pro, R"
      ],
      link: "https://github.com/uo-climate/paleogeog/tree/main"
    },
    {
      title: "OCOIN Coastal Research Explorer",
      type: "internship",
      image: "assets/OCOIN.jpg",
      imageAlt: "OCOIN's Coastal Research Explorer map tool",
      meta: "Oregon Coastal and Ocean Information Network · Intern, 2021",
      summary: "A network and online portal connecting Oregon's coastal and ocean researchers and decision-makers; I updated and tested its web map of marine research projects.",
      description: "OCOIN supports science-informed coastal and marine decision-making and collaborative research and management by sharing current scientific research across Oregon. Its online map shows marine research projects across the state, and newsletters and webinars keep the network connected.",
      tags: ["Survey123", "html", "css", "science communication"],
      // Draft from the CV; replace with your own wording.
      overview: [
        "Updated and tested a web-mapping tool illustrating marine research across Oregon.",
        "Produced end-user training materials for the tool.",
        "Wrote and designed feature pieces for newsletters."
      ],
      link: "https://www.ocoin.info/"
    }
  ],

  // // Learning journal. Use ISO dates (YYYY-MM-DD).
  // reflections: [
  //   {
  //     date: "2026-11-30",
  //     title: "[Placeholder] Starting my ePortfolio",
  //     excerpt: "Why I decided to document my learning in one place.",
  //     body: "The full reflection goes here. What happened, how it felt, what I learned, and what I'll do differently next time."
  //   },
  //   {
  //     date: "2026-10-15",
  //     title: "[Placeholder] A challenge I worked through",
  //     excerpt: "A short teaser that makes people want to read more.",
  //     body: "The full reflection goes here."
  //   }
  // ],

  // skills: ["[Placeholder] Skill", "Research", "Presentation", "Project management", "English", "German"]
};
