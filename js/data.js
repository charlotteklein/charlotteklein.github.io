
const PORTFOLIO = {
  // Experience: the page shows these as boxes around the map (waters in the Americas on the left, others on the
  // right), newest on top, with a timeline bar underneath.
  // Required: year ("2021", "2023-2026" or "2026-present"), place, coords.
  // Optional: subtitle (under the place), note, image (a path such as "assets/photo.jpg") with imageAlt (its alt
  // text; defaults to the place name), and details.
  // details: a bulleted list of sub-items shown under the note (e.g. several roles at one place).
  // The note, details and image open when the box is hovered, focused or tapped.
  // alwaysShow: true keeps them on the box all the time.
  // waters: the home water(s) shown close up on top of the box, by name; each name needs a shape in js/map-shapes.js.
  // A note or a detail can hold links: write [link text](https://address) inside it.
  experience: [
    { year: "2018-2022", place: "University of Oregon",   subtitle: "B.S. Environmental Science,\nB.S. Spatial Data Science & Technology\nAwarded with Honors",
      note: "",
      details: [
        "Research Assistant, Soil and Water Lab (2019-2022): zinc contamination in Eugene-Springfield waterways",
        "Geospatial Research Assistant, Science, Environment, and Society Lab (2021-2022): mapping carceral wildland firefighting in Oregon",
        "Teaching and Lab Assistant, Biology 212 (2020-2021)",
        "Common Adventure Program Coordinator (2019-2022): outdoor safety clinics for 150+ students a year"
      ],
      coords: [44.0448, -123.0726], waters: ["Willamette River"] },
    { year: "2021", place: "Oregon Coastal and Ocean Information Network", subtitle: "Intern", image: "assets/OCOIN.jpg", imageAlt: "OCOIN's Coastal Research Explorer map tool", note: "Linking Oregon's coastal and ocean research through online mapping tool, webinars, and newsletters: [OCOIN.](https://www.ocoin.info/)", coords: [44.6225, -124.0444], waters: ["Yaquina Bay"] },
    { year: "2023-2026", place: "WSP USA", subtitle: "Associate Consultant, Data Science",
      note: "Data science lead for groundwater modeling, monitoring and remediation projects, automating analysis and reporting with Python and GIS.",
      alwaysShow: true,
      coords: [47.6062, -122.3321], waters: ["Puget Sound"] },
    { year: "2026-present", place: "Copernicus Master in Digital Earth", subtitle: "M.Sc., Erasmus+ Scholar\nYear one: University of Salzburg · Salzach\nYear two: University of South Brittany · Gulf of Morbihan",
      note: "Dual master's in Geodata Science and Geoinformatics, studying in Salzburg and Brittany.",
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
