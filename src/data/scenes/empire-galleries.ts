import type { PrehistoryGalleryImage } from "@/types/prehistory-exhibit";
export const ringstoneImage: PrehistoryGalleryImage = {
  src: "/assets/images/empires/ringstone-met-38080.jpg",
  title: "A surviving carved fragment",
  alt: "Fragment of a carved stone ring with small figures and palm-tree motifs",
  category: "Artefact",
  caption:
    "The Met, 1987.142.391. Stone, third–second century BCE; catalogued diameter 8.1 cm. The broad object date crosses the Mauryan dynastic boundary; its specific use is not established here.",
  credit:
    "The Metropolitan Museum of Art, Samuel Eilenberg Collection, Gift of Samuel Eilenberg, 1987",
  license: "CC0 1.0 / The Met Open Access",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  sourceUrl: "https://www.metmuseum.org/art/collection/search/38080",
};

const legacyGalleries: Readonly<Record<string, readonly PrehistoryGalleryImage[]>> = {
  "magadha-rise": [
    {
      src: "/assets/images/empires/rajgir-indianvagabond.jpg",
      title: "Rajgir: surviving wall and landscape",
      category: "Site photograph",
      alt: "Stone walls extending across a grassy hillside at Rajgir",
      caption:
        "Cyclopean Wall of Rajgir, photographed 23 October 2023. Landscape context only: this photograph does not date the visible masonry to a particular ruler. Wikimedia preview, resized without cropping.",
      credit: "Indianvagabond / Wikimedia Commons",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cyclopean_Wall_of_Rajgir_2.jpg",
    },
  ],
  "early-punchmarked-money": [
    {
      src: "/assets/images/empires/punchmarked-world-imaging.jpg",
      title: "Punch-marked coin: a visual comparison",
      category: "Teaching example",
      alt: "Two faces of an irregular silver-coloured coin bearing several punched symbols",
      caption:
        "Separate specimen from British Museum 1869,1203.48. The Commons filename says Mauryan, but its description attributes the coin to the Nandas. Used only to illustrate punching and shape; exact dynasty, date and measurements are not adopted. Reproduced unchanged.",
      credit: "PHG / World Imaging (Per Honor et Gloria), Wikimedia Commons",
      license: "Public domain, released by the photographer",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:MauryanCoin.JPG",
    },
  ],
  "kalinga-war": [
    {
      src: "/assets/images/empires/dhauli-sidsahu.jpg",
      title: "Dhauli: the edict site in its modern setting",
      category: "Site photograph",
      alt: "Rock-cut elephant above the protected Ashokan edict site at Dhauli",
      caption:
        "Dhauli, photographed 23 January 2013. Site context, not a battle image or a photograph of Edict XIII: the separate Kalinga edicts differ from the major-rock series. Reproduced unchanged.",
      credit: "Sidsahu / Wikimedia Commons",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dhauli_Ashoka_edict.jpg",
    },
  ],
  "barabar-ajivikas": [
    {
      src: "/assets/images/empires/sudama-peppe-1870.jpg",
      title: "Sudama Cave: the exterior",
      category: "Site photograph",
      alt: "Entrance cut into the rounded granite rock face at Sudama Cave",
      caption:
        "Sudama Cave, archival photograph attributed to Thomas Fraser Peppé, 1870, British Library via Wikimedia Commons. It records a nineteenth-century exterior, not the cave's ancient appearance. Reproduced unchanged.",
      credit: "Thomas Fraser Peppé (1870), British Library / Wikimedia Commons",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sudama_cave.jpg",
    },
  ],
  "sanchi-mauryan-core": [
    {
      src: "/assets/images/empires/sanchi-aditya-maurya.jpg",
      title: "Sanchi today: several periods in one view",
      category: "Site photograph",
      alt: "Lateral view of the Great Stupa at Sanchi with stone enclosure and a carved gateway",
      caption:
        "Photographed 29 September 2012. The visible enlarged stupa, stone enclosure and gateway include later construction; this is not a view of the Mauryan brick core alone. Original photograph reproduced unchanged.",
      credit: "Aditya Maurya / Wikimedia Commons",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Main_Stupa.JPG",
    },
  ],
  "ashoka-lumbini": [
    {
      src: "/assets/images/empires/lumbini-pranish-subedi.jpg",
      title: "The surviving pillar at Lumbini",
      category: "Site photograph",
      alt: "Ashoka's surviving stone pillar at Lumbini inside a protective enclosure",
      caption:
        "Photograph taken 14 January 2013. Modern site surroundings are visible; the scene does not reconstruct the ancient setting. Original photograph reproduced unchanged.",
      credit: "Pranish subedi / Wikimedia Commons",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ashoka_pillar,_lumbini.jpg",
    },
  ],
};

const images: Record<string, PrehistoryGalleryImage> = {
  "sanchi-stupa-1-historic-section.jpg": {
    src: "/assets/images/empires/researched/sanchi-stupa-1-historic-section.jpg",
    title: "Great Stupa: brick core and stone facing in section",
    category: "Illustration",
    alt: "Historic cross-section of Stupa 1 labelled with a brick core, loose stone, dressed stone facing and a scale in feet",
    caption:
      "Figure 7 in James Fergusson's 1855 handbook, based on J. D. Cunningham's 1847 account. It distinguishes brick laid in mud from loose stone and dressed facing. Archaeological research identifies the brick core as Mauryan and the stone enlargement as later. This extract retains the scale and breach marker.",
    credit: "J. D. Cunningham, reproduced by James Fergusson (1855), via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Illustrated_handbook_of_architecture_Vol_01_Fergusson.pdf",
  },
  "sanchi-ashokan-pillar-shaft.jpg": {
    src: "/assets/images/empires/researched/sanchi-ashokan-pillar-shaft.jpg",
    title: "Sanchi: the surviving Ashokan pillar shaft",
    category: "Site photograph",
    alt: "Broken cylindrical shaft in front of the stone railing and dome of the Great Stupa",
    caption:
      "The surviving lower shaft of Ashoka's pillar stands beside the South Gateway of Stupa 1. The stupa's stone casing and balustrade in the background belong to later work. Photograph taken 21 February 2013.",
    credit: "Biswarup Ganguly / Wikimedia Commons",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ashokan_Pillar_-_Stupa_1_-_Sanchi_Hill_2013-02-21_4361.JPG",
  },
  "sanchi-south-gateway-ananda-inscription.jpg": {
    src: "/assets/images/empires/researched/sanchi-south-gateway-ananda-inscription.jpg",
    title: "South Gateway: the gift of Ananda",
    category: "Site photograph",
    alt: "Brahmi letters on the carved dome in a stone gateway relief flanked by figures with joined hands",
    caption:
      "A detail from the back of the South Gateway's top crossbeam, photographed in 2017. The inscription on the miniature stupa names Ananda, son of Vasithi, whom John Marshall identifies as a foreman of King Siri Satakarni's artisans. The gift belongs to a later period of patronage than the original brick stupa.",
    credit: "Photo Dharma / Wikimedia Commons",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Siri-Satakani_inscription_Sanchi_Stupa_1_Southern_Gateway_Rear_of_top_architrave.jpg",
  },
  "ringstone-met-38080-carved-band.jpg": {
    src: "/assets/images/empires/researched/ringstone-met-38080-carved-band.jpg",
    title: "On the same fragment: the carved inner band",
    category: "Artefact",
    alt: "Close view of the fragment's inner curve with worn figures, repeating shapes and narrow rope-like borders",
    caption:
      "Detail cropped from The Met's photograph of 1987.142.391. Look for the carved figures on the sloping inner band and the cross-and-reel pattern between rope-like borders. The catalogue's 8.1 cm diameter applies to the object, while this crop has no scale bar.",
    credit:
      "The Metropolitan Museum of Art, Samuel Eilenberg Collection, Gift of Samuel Eilenberg, 1987",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/38080",
  },
  "ringstone-met-38084-aquatic-plants.jpg": {
    src: "/assets/images/empires/researched/ringstone-met-38084-aquatic-plants.jpg",
    title: "Complete comparison: goddesses and aquatic plants",
    category: "Artefact",
    alt: "Reddish ring stone with an intact central opening, carved figures and plants, and a band of repeating geometric shapes",
    caption:
      "The Met, 2000.284.10. Steatite, northern India, third to late second century BCE, diameter 5.9 cm. This separate object preserves a complete ring, with repeating figures and plant forms around the opening. Resized from the museum photograph.",
    credit:
      "The Metropolitan Museum of Art, Samuel Eilenberg Collection, Bequest of Samuel Eilenberg, 1998",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/38084",
  },
  "ringstone-cma-1977-36.jpg": {
    src: "/assets/images/empires/researched/ringstone-cma-1977-36.jpg",
    title: "Complete comparison: people, palms and animals",
    category: "Artefact",
    alt: "Dark stone ring with concentric bands of figures, running animals, and pointed geometric motifs around a round opening",
    caption:
      "Cleveland Museum of Art, 1977.36. Steatite, India, dated by the museum to the 200s BCE, diameter 10.2 cm. This separate ring stone combines people and palms with an animal frieze and geometric borders. Resized from the museum photograph.",
    credit: "The Cleveland Museum of Art, Purchase from the J. H. Wade Fund",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.clevelandart.org/art/1977.36",
  },
  "bhir-mound.jpg": {
    src: "/assets/images/empires/researched/bhir-mound.jpg",
    title: "Bhir Mound: the earlier Taxila",
    category: "Site photograph",
    alt: "Low stone walls and irregular building remains at Bhir Mound",
    caption:
      "Bhir Mound, photographed December 2008. This is the early settlement component of Taxila, not the later planned city of Sirkap. Individual exposed walls are not assigned to Alexander's visit in 326 BCE. Modern pylons and buildings belong to the present landscape.",
    credit: "Dawoodmajoka",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BhirMound.JPG",
  },
  "taxila-cunningham-map-1871.jpg": {
    src: "/assets/images/empires/researched/taxila-cunningham-map-1871.jpg",
    title: "Gandhara and Taxila in Cunningham's 1871 survey",
    category: "Map",
    alt: "Two map panels, with a red route across Gandhara above and Bhir, Sirkap and Sirsukh marked near Taxila below",
    caption:
      "Map IV from Alexander Cunningham's The Ancient Geography of India (1871). The red line is Cunningham's proposed route through Gandhara. The lower panel locates several settlements from different phases of Taxila's history. Exact crossings and disputed sites such as Aornos require separate evidence. Converted to JPEG.",
    credit: "Alexander Cunningham, The Ancient Geography of India, Map IV, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Ancient_Geography_of_India_-_Map_IV.png",
  },
  "hydaspes-elephant-medallion.jpg": {
    src: "/assets/images/empires/researched/hydaspes-elephant-medallion.jpg",
    title: "The Hydaspes campaign in silver",
    category: "Artefact",
    alt: "Two faces of a silver medallion showing a standing figure with a flying figure above and a horseman confronting riders on an elephant",
    caption:
      "This silver medallion belongs to a late-fourth-century BCE series commonly associated with the Hydaspes campaign. The rider is often identified as Alexander, while the elephant rider may represent Porus or an unnamed Indian warrior. The mint is uncertain. The imagery concerns the campaign beyond Taxila.",
    credit: "PHGCOM, photographed at the British Museum, via Wikimedia Commons",
    license: "Public domain, released by the photographer",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Alexander_victory_coin_Babylon_silver_c_322_BCE.jpg",
  },
  "bhir-mound-excavations-east-1924-25.jpg": {
    src: "/assets/images/empires/researched/bhir-mound-excavations-east-1924-25.jpg",
    title: "Bhir Mound excavations, looking east",
    category: "Site photograph",
    alt: "Archival east-facing view of exposed low stone walls and irregular rooms with hills beyond",
    caption:
      "Bhir Mound, Taxila, in the Archaeological Survey of India's 1924–25 annual report, published in 1927. The photograph documents the remains exposed during excavation. Visible walls may belong to different building phases.",
    credit:
      "Archaeological Survey of India, annual report edited by J. F. Blakiston, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bhir_Mound_excavations_(looking_east).jpg",
  },
  "bhir-mound-1924-coin-hoard-plate.jpg": {
    src: "/assets/images/empires/researched/bhir-mound-1924-coin-hoard-plate.jpg",
    title: "Coins from the Bhir Mound hoard found in 1924",
    category: "Artefact",
    alt: "Archival plate of round coins, irregular punch-marked pieces and elongated silver bars",
    caption:
      "Selected coins from the hoard discovered at Bhir Mound in 1924, illustrated in the Archaeological Survey of India's 1924–25 annual report. The find included local punch-marked pieces and coins of Persian and Macedonian types. Coins buried together can have different minting dates. The latest identifiable issue gives the earliest possible date for burial.",
    credit:
      "Archaeological Survey of India, annual report edited by J. F. Blakiston, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Bhir_Mound_coin_hoard_sample._Persian,_Greek_and_Indian_coinage.jpg",
  },
  "nbpw-sonkh.jpg": {
    src: "/assets/images/empires/researched/nbpw-sonkh.jpg",
    title: "Northern Black Polished Ware from Sonkh",
    category: "Artefact",
    alt: "Dark polished pottery fragment held by modern display supports",
    caption:
      "Government Museum, Mathura, showcase 6-15; Sonkh fragment with a museum-photo attribution of 500-100 BCE, photographed 24 February 2013. That broad object range extends beyond this scene's urbanisation window. No excavation layer or exact manufacture year is inferred.",
    credit: "Biswarup Ganguly",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Fragment_-_Northern_Black_Polished_Ware_-_500-100_BCE_-_Sonkh_-_Showcase_6-15_-_Prehistory_and_Terracotta_Gallery_-_Government_Museum_-_Mathura_2013-02-24_6458.JPG",
  },
  "rajghat-varanasi-archaeological-site.jpg": {
    src: "/assets/images/empires/researched/rajghat-varanasi-archaeological-site.jpg",
    title: "Rajghat: excavated remains at Varanasi",
    category: "Site photograph",
    alt: "Low brick foundations and grassy excavation grounds with trees and the Ganga beyond",
    caption:
      "Rajghat, Varanasi, photographed on 29 April 2018. The excavators report a long occupation sequence at the site. This modern view gives a sense of the settlement's setting, while individual visible foundations require phase records for dating. Resized from the original.",
    credit: "Seomelono, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rajghat_Archaeological_Site.jpg",
  },
  "nbpw-findspots-map.jpg": {
    src: "/assets/images/empires/researched/nbpw-findspots-map.jpg",
    title: "Northern Black Polished Ware: reported findspots",
    category: "Map",
    alt: "Relief map of South Asia labelling pottery findspots including Kaushambi, Varanasi, Vaishali and Taxila",
    caption:
      "A modern map of selected Northern Black Polished Ware findspots. Its approximate 700–200 BCE span is wider than this timeline entry. Sites can belong to different phases within that span. Shading summarises distribution, while individual layers and trade routes require separate evidence. Converted to JPEG.",
    credit: "Avantiputra7, Wikimedia Commons",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Northern_Polished_Black_Ware_Culture_(700-200_BCE).png",
  },
  "kumrahar-pillar.jpg": {
    src: "/assets/images/empires/researched/kumrahar-pillar.jpg",
    title: "Kumrahar: a surviving hall pillar",
    category: "Site photograph",
    alt: "Broken stone pillar displayed horizontally under a modern shelter at Kumrahar",
    caption:
      "Mauryan hall pillar at Kumrahar, Patna, uploaded 3 November 2008; capture date unverified. This architectural fragment gives material context for Pataliputra. The shelter and supports are modern; the photograph does not establish the hall's precise function or reconstruct the entire building.",
    credit: "Manoj nav",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mauryan_Hall_pillar.jpg",
  },
  "kumrahar-excavation-1912-13.jpg": {
    src: "/assets/images/empires/researched/kumrahar-excavation-1912-13.jpg",
    title: "Kumrahar: the pillared hall during excavation",
    category: "Site photograph",
    alt: "Black-and-white excavation photograph with stepped trenches and rows of raised earth around scattered stone fragments",
    caption:
      "Archival view credited to the Archaeological Survey of India's Eastern Circle, 1912–13 excavation season. The trenches and exposed remains show how excavators recorded the building's traces. The measured plan helps locate the features that were interpreted as column positions.",
    credit: "Archaeological Survey of India, Eastern Circle, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mauryan_ruins_of_pillared_hall_at_Kumrahar_site_of_Pataliputra_ASIEC_1912-13.jpg",
  },
  "kumrahar-mauryan-level-plate-xli.jpg": {
    src: "/assets/images/empires/researched/kumrahar-mauryan-level-plate-xli.jpg",
    title: "Kumrahar: measured plan of the Mauryan level",
    category: "Map",
    alt: "Excavation plan showing rows of circular column positions, features to the south, a north arrow and a scale in feet",
    caption:
      "Plate XLI of the Archaeological Survey of India's 1912–13 annual report. It records the excavated area, the grid of interpreted column positions and features to the south. The plate retains its scale in feet and north arrow. It records an early season of work at Kumrahar.",
    credit:
      "Archaeological Survey of India, excavation report by D. B. Spooner, via Internet Archive",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://archive.org/download/archaeologicalsurveyofindiaannualreports191213_594_g/Archaeological%20Survey%20of%20India%20-%20Annual%20Reports%20%20%201912-13.pdf#page=158",
  },
  "pataliputra-bulandi-bagh-capital.jpg": {
    src: "/assets/images/empires/researched/pataliputra-bulandi-bagh-capital.jpg",
    title: "Bulandi Bagh: the Pataliputra pillar capital",
    category: "Artefact",
    alt: "Carved rectangular stone capital with a row of rosettes, curling volutes and a large central leaf motif",
    caption:
      "The Bihar Museum records this capital as a find from Bulandi Bagh in 1895 and dates it to the third century BCE, around Ashoka's reign or shortly after. The findspot is separate from the hall at Kumrahar. The carving offers a later example of monumental architecture at Pataliputra. Photograph resized from the original.",
    credit: "Nalanda001, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Capital_from_Kumrahar,_site_of_excavations_generally_identified_as_ancient_Pataliputra,three-quarter_view.jpg",
  },
  "sudama-interior.jpg": {
    src: "/assets/images/empires/researched/sudama-interior.jpg",
    title: "Sudama: the worked stone surface",
    category: "Site photograph",
    alt: "Close interior view of smooth curved granite wall and ceiling at Sudama cave",
    caption:
      "Sudama Cave interior detail, photographed 6 October 2023. The curved surfaces show the treatment of the living rock; this close view is not a measured plan of its two chambers. Modern surface marks should not be read as an Ashokan inscription.",
    credit: "Sumitsurai",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sudama_Cave_Interiors_-_Babar_Hill_Caves_(4).jpg",
  },
  "sudama-hall-sarkar.jpg": {
    src: "/assets/images/empires/researched/sudama-hall-sarkar.jpg",
    title: "Sudama: inside the vaulted outer hall",
    category: "Site photograph",
    alt: "Wide interior view of Sudama's barrel-vaulted granite hall, with daylight entering through a narrow doorway",
    caption:
      "Photograph by Devajyoti Sarkar showing the outer hall and the light entering from the side near one end. Use the measured plan to follow the connection to the adjoining chamber. The photograph is reproduced unchanged.",
    credit: "Devajyoti Sarkar, via Flickr and Wikimedia Commons",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Barabar_caves_Sudama_inside.jpg",
  },
  "barabar-cave-plans-cunningham.jpg": {
    src: "/assets/images/empires/researched/barabar-cave-plans-cunningham.jpg",
    title: "Barabar and Nagarjuni: measured plans and sections",
    category: "Illustration",
    alt: "Cunningham's survey plate, with Sudama labelled II at centre left and a feet scale along the bottom",
    caption:
      "Alexander Cunningham's 1871 survey, Plate XIX. Figure II at centre left shows Sudama's rectangular hall, nearly circular inner chamber, passage and entrance. The section below shows the roof profiles. The original scale in feet is retained. This survey records the caves as documented in the nineteenth century.",
    credit:
      "Alexander Cunningham, Archaeological Survey of India (1871), via Internet Archive and Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/50/Archaeological_Survey_of_India_Reports_..._-_v.1-11%2C_1862-1865%3B_1871-1878_%28IA_archaeologicalsu01arch%29.pdf#page=144",
  },
  "sudama-dedication-hultzsch.jpg": {
    src: "/assets/images/empires/researched/sudama-dedication-hultzsch.jpg",
    title: "Sudama: Ashoka's two-line dedication",
    category: "Illustration",
    alt: "Published facsimile of Sudama's two lines of Brahmi lettering, with damaged patches obscuring some characters",
    caption:
      "This facsimile isolates Sudama's dedication from Hultzsch's 1925 plate. The Prakrit text names King Priyadarshin and dates the gift to twelve years after consecration. Hultzsch restores damaged letters in his reading of the grant of the Banyan Cave to the Ajivikas.",
    credit: "Eugen Hultzsch, Inscriptions of Asoka (1925), via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Inscription_of_Sudama_cave.jpg",
  },
  "sarnath-capital.jpg": {
    src: "/assets/images/empires/researched/sarnath-capital.jpg",
    title: "Sarnath: the lion capital",
    category: "Artefact",
    alt: "Back-to-back carved lions above a wheel-and-animal abacus and bell-shaped base",
    caption:
      "Sarnath Museum: Ashokan lion capital, conventionally dated about 250 BCE. Photograph record dated 9 July 2011; Commons publishes a detail view. This is the surviving capital, not the complete pillar or a photograph of an edict.",
    credit: "Chrisi1964; published detail via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sarnath_capital.jpg",
  },
  "sarnath-schism-edict-hultzsch.jpg": {
    src: "/assets/images/empires/researched/sarnath-schism-edict-hultzsch.jpg",
    title: "Sarnath shaft: the Minor Pillar Edict",
    category: "Artefact",
    alt: "Historic impression of a damaged inscription with light Brahmi letters on dark fields and line numbers in the margins",
    caption:
      "Eugen Hultzsch, Inscriptions of Asoka (1925), plate facing p. 162. This impression records the damaged Prakrit Schism Edict in Brahmi from the Sarnath shaft. Its numbered lines can be compared with the edition's transcription. The edict addresses unity in the Buddhist monastic community.",
    credit: "Eugen Hultzsch, Inscriptions of Asoka, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sarnath_pillar_inscription.jpg",
  },
  "sarnath-ashoka-pillar-shaft.jpg": {
    src: "/assets/images/empires/researched/sarnath-ashoka-pillar-shaft.jpg",
    title: "Sarnath: surviving sections of the pillar shaft",
    category: "Site photograph",
    alt: "Broken cylindrical stone sections behind protective glazing, with brick ruins visible beyond",
    caption:
      "Sarnath near Varanasi, photographed on 19 February 2022. The surviving shaft sections are shown in their modern protective enclosure. Use the separate 1925 impression to read the edict. Wikimedia Commons preview, reproduced unchanged.",
    credit: "Dr Umesh Prasad, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ashoka_Pillar_Sarnath.jpg",
  },
  "delhi-topra-pillar-edicts-hultzsch.jpg": {
    src: "/assets/images/empires/researched/delhi-topra-pillar-edicts-hultzsch.jpg",
    title: "Delhi–Topra: the Major Pillar Edicts",
    category: "Artefact",
    alt: "Four numbered inscription panels labeled east, north, west and south, with a long horizontal band beneath",
    caption:
      "Impressions from Hultzsch's 1925 edition record Prakrit in Brahmi on the Delhi–Topra pillar. The four labeled faces show the Major Pillar Edicts. Edict VII starts on the east face and continues around the shaft in the lower band. The pillar was moved from Topra to Delhi in the fourteenth century. Resized without cropping.",
    credit: "Eugen Hultzsch, Inscriptions of Asoka, via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Delhi-Topra_pillar_Ashoka_inscriptions.jpg",
  },
  "lumbini-inscription.jpg": {
    src: "/assets/images/empires/researched/lumbini-inscription.jpg",
    title: "Lumbini: detail of the Brahmi inscription",
    category: "Site photograph",
    alt: "Lines of Brahmi letters cut into the curved stone surface of the Lumbini pillar",
    caption:
      "Photographed 12 March 2013 by Anandajoti / Photo Dharma. This close view complements the whole-pillar photograph. It shows part of the inscription on a curved surface, not a complete flat transcription; consult the linked edition for missing edges and line readings.",
    credit: "Anandajoti / Photo Dharma",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lumbini_-_Pillar_Edict_in_Brahmi_Script%2C_Lumbini_(9241396121).jpg",
  },
  "lumbini-pillar-impression-hultzsch.jpg": {
    src: "/assets/images/empires/researched/lumbini-pillar-impression-hultzsch.jpg",
    title: "Lumbini pillar inscription: all five lines",
    category: "Illustration",
    alt: "Five lines of Brahmi on a printed ink impression, with a short fifth line and small line numbers in the margins",
    caption:
      "A printed copy of an ink impression taken directly from the stone for the Archaeological Survey of India. Hultzsch published it in 1925. Read the rows from top to bottom alongside the five numbered notes in this record. The plate marks lines 2 and 4 in both margins.",
    credit: "Archaeological Survey of India; published by Eugen Hultzsch, via Theosis Library",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://theosislibrary.com/library/verified-ashoka-edicts-rummindei",
  },
  "lumbini-pillar-asi-1896.jpg": {
    src: "/assets/images/empires/researched/lumbini-pillar-asi-1896.jpg",
    title: "Lumbini pillar from the northwest, 1896–97",
    category: "Site photograph",
    alt: "Black-and-white photograph of the Lumbini pillar beside two people and exposed ground",
    caption:
      "This Archaeological Survey of India photograph shows the exposed base of the pillar. The British Library dates the photograph to 1896–97, around the time digging at the site brought the inscribed part of the shaft to light.",
    credit:
      "Archaeological Survey of India, British Library (Photo 1007/3(633)), via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rummindei_pillar_of_Ashoka.jpg",
  },
  "lumbini-maya-devi-temple-shadow-ayush.jpg": {
    src: "/assets/images/empires/researched/lumbini-maya-devi-temple-shadow-ayush.jpg",
    title: "The pillar and the Maya Devi Temple",
    category: "Site photograph",
    alt: "Ashoka's fenced pillar beside the white Maya Devi Temple building, with low brick remains in the foreground",
    caption:
      "Photographed on 11 September 2019. The white building protects archaeological remains from several phases. The pillar and the low brick remains in the foreground help place the inscription within the wider pilgrimage site.",
    credit: "Shadow Ayush, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Maya_Devi_Temple_and_Ashoka_Pillar,_Lumbini,_Rupandehi,_Nepal.jpg",
  },
  "bharhut-east-gateway-ganguly.jpg": {
    src: "/assets/images/empires/researched/bharhut-east-gateway-ganguly.jpg",
    title: "Bharhut: a gateway and railings in red sandstone",
    alt: "Carved red sandstone gateway with three horizontal beams, flanked by railings with round reliefs",
    category: "Artefact",
    caption:
      "Photographed on 14 February 2014 at the Indian Museum, Kolkata. The gateway and railings came from Bharhut in present-day Madhya Pradesh. The museum catalogues them to the Shunga period. The gateway dedication names Dhanabhuti, and the photograph shows the museum installation.",
    credit: "Biswarup Ganguly, via Wikimedia Commons",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:East_Gateway_and_Railings_Bharhut_Stupa.jpg",
  },
  "besnagar-heliodorus-pillar.jpg": {
    src: "/assets/images/empires/researched/besnagar-heliodorus-pillar.jpg",
    title: "Besnagar: the pillar of Heliodorus",
    alt: "Tall stone pillar with a fluted upper section and a carved capital against green trees",
    category: "Site photograph",
    caption:
      "Photographed on 4 August 2026 at Besnagar near Vidisha, Madhya Pradesh. The late second-century BCE dedication describes a Garuda standard for Vasudeva and identifies Heliodorus as an envoy from the court of Antialkidas. The original crowning element is missing.",
    credit: "StonesThatRemember, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Heliodorus_Pillar,_Besnagar,_Vidisha,_Madhya_Pradesh.jpg",
  },
  "naneghat-inscription-burgess.jpg": {
    src: "/assets/images/empires/researched/naneghat-inscription-burgess.jpg",
    title: "Naneghat: part of the Satavahana royal inscription",
    alt: "Rows of pale Brahmi letters on a dark ground interrupted by large areas of loss",
    category: "Illustration",
    caption:
      "Detail from the 1883 survey publication, showing part of the damaged Prakrit inscription in Brahmi. The record from Naneghat in the Western Ghats is associated with Queen Naganika and King Satakarni. The linked edition dates the inscription to around 100–50 BCE and records gifts associated with royal sacrifices.",
    credit:
      "Archaeological Survey of Western India, published by James Burgess (1883), via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:2nd_century_BCE_Hindu_Sanskrit_inscription_Nanaghat_cave,_I-2b.jpg",
  },
  "girnar-edict-xiii.jpg": {
    src: "/assets/images/empires/researched/girnar-edict-xiii.jpg",
    title: "Girnar: Major Rock Edict XIII",
    category: "Illustration",
    alt: "Historical printed facsimile of Girnar Edict XIII with line numbers and damaged areas",
    caption:
      "Published facsimile of the Girnar version of Major Rock Edict XIII, via the Commons extraction from the Girnar plate. This is an editorial record of the inscription, not a modern photograph of the rock. Damage and line numbering remain visible; it is distinct from Dhauli's separate Kalinga edicts.",
    credit: "Alexander Cunningham / Eugen Hultzsch, historical plate via Wikimedia Commons",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Girnar_Major_Rock_Edict_No13.jpg",
  },
  "kalsi-edict-xiii-hultzsch.jpg": {
    src: "/assets/images/empires/researched/kalsi-edict-xiii-hultzsch.jpg",
    title: "Kalsi: the opening of Major Rock Edict XIII",
    category: "Illustration",
    alt: "Inked impression of the base of the Kalsi rock's east face with Brahmi lettering, numbered rows and XIII in the left margin",
    caption:
      "The numeral XIII marks the start of the Kalsi version in line 35. The opening dates the conquest and gives the court's figures for deportations and deaths. Hultzsch's 1925 collotype plate reproduces an inked impression of the rock. The preceding lines of Edict XII are also visible above XIII.",
    credit:
      "Archaeological Survey of India impression, published by E. Hultzsch (1925), via Theosis Library",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://theosislibrary.com/library/verified-ashoka-edicts-kalsi",
  },
  "jaugada-separate-edict-i-hultzsch.jpg": {
    src: "/assets/images/empires/researched/jaugada-separate-edict-i-hultzsch.jpg",
    title: "Jaugada: First Separate Rock Edict",
    category: "Illustration",
    alt: "Inked impression of twelve rows of Brahmi writing with numbered margins and Sep. ed. I printed at the upper left",
    caption:
      "The lower portion of the third column at Jaugada carries Ashoka's instructions to the city judges at Samapa, including a call for impartial treatment. This is the First Separate Rock Edict, distinct from the conquest account in Major Rock Edict XIII. Hultzsch published the inked impression in 1925.",
    credit:
      "Archaeological Survey of India impression, published by E. Hultzsch (1925), via Theosis Library",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://theosislibrary.com/library/verified-ashoka-edicts-jaugada",
  },
  "shahbazgarhi-edicts.jpg": {
    src: "/assets/images/empires/researched/shahbazgarhi-edicts.jpg",
    title: "Shahbazgarhi: Edicts VII and XII",
    category: "Illustration",
    alt: "Published inscription plate headed Seventh and Twelfth Rock Edicts Shahbazgarhi",
    caption:
      "Eugen Hultzsch, Inscriptions of Asoka (1925): Shahbazgarhi Edicts VII and XII in Kharosthi. The page preserves the edition's labels and line numbers. It documents two specified texts, not a generic alphabet chart or a Greek/Aramaic inscription.",
    credit: "Eugen Hultzsch, Inscriptions of Asoka (1925)",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Shahbazgarhi_Edicts_7_and_12.jpg",
  },
  "girnar-edict-ii-hultzsch.jpg": {
    src: "/assets/images/empires/researched/girnar-edict-ii-hultzsch.jpg",
    title: "Girnar: Major Rock Edict II on welfare",
    category: "Illustration",
    alt: "Eight lines of Brahmi writing in an inked impression, with the numeral II and line numbers in the margins",
    caption:
      "This inked impression records Major Rock Edict II at Girnar, Gujarat. The text claims that Ashoka made medical provision for people and animals and had wells dug and trees planted along roads. The physical inscription records the court's claims. Fulfilment would require separate evidence.",
    credit:
      "Archaeological Survey of India impression, published by E. Hultzsch (1925), via Theosis Library",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://theosislibrary.com/library/verified-ashoka-edicts-girnar",
  },
  "kandahar-bilingual-transcription.png": {
    src: "/assets/images/empires/researched/kandahar-bilingual-transcription.png",
    title: "Kandahar: Greek and Aramaic in one inscription",
    category: "Illustration",
    alt: "Modern transcription of the Kandahar rock inscription with Greek capitals above eight lines of Aramaic script",
    caption:
      "Modern transcription of the third-century BCE bilingual inscription from Chehel Zina near Old Kandahar, Afghanistan. Greek appears at the top and Aramaic below. The two versions share themes such as restraint toward living beings, but their wording differs. Reproduced unchanged.",
    credit: "पाटलिपुत्र (Pataliputra!), Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Kandahar_Bilingual_Rock_Inscription_(transcription).png",
  },
  "gandhara-bentbar.jpg": {
    src: "/assets/images/empires/researched/gandhara-bentbar.jpg",
    title: "Gandhara: a bent-bar comparison",
    category: "Artefact",
    alt: "Elongated bent-bar coin with separate punched marks in a museum display",
    caption:
      "INHCRF Coin Museum, Nashik; identified in the photographer's record as a Gandhara bent-bar type. Photograph dated 31 July 2026, not an ancient event date. Accession, mass and the individual specimen's date remain unverified; do not transfer the British Museum coin's measurements to it.",
    credit: "SpeakingArch",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Bentbar_type_Punch-marked_Coin%2C_Gandhara_Mahajanpad%2C_INHCRF_Coin_Museum%2C_Nashik%2C_Maharashtra.jpg",
  },
  "magadha-karshapana-cng.jpg": {
    src: "/assets/images/empires/researched/magadha-karshapana-cng.jpg",
    title: "Magadha karshapana: both faces of the same coin",
    category: "Artefact",
    alt: "Two faces of a long, irregular silver coin with circular, animal-shaped and geometric punch marks",
    caption:
      "Classical Numismatic Group's photograph shows both faces. The image record attributes the silver karshapana to Magadha, c. 430 BCE to the 320s BCE. The two faces carry different marks. The record gives no findspot, authenticated mass or named issuer for this particular coin. Reproduced unchanged.",
    credit: "Classical Numismatic Group, Inc. (cngcoins.com), via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Magadha_kingdom_Circa_430-320s_BC_AR_Karshapana.jpg",
  },
  "rajasthan-punch-marked-coin-cma.jpg": {
    src: "/assets/images/empires/researched/rajasthan-punch-marked-coin-cma.jpg",
    title: "Rajasthan: separate punches on a silver coin",
    category: "Artefact",
    alt: "Rectangular silver coin with an uneven edge and overlapping radiating, geometric and animal-shaped marks",
    caption:
      "Cleveland Museum of Art, 1967.242.a. The museum catalogues this silver coin under Rajasthan and dates it to 400–300 BCE. It measures 1.4 × 1.2 cm. The close view shows marks running into one another and into the edge of the blank. Cropped from the museum photograph.",
    credit: "The Cleveland Museum of Art, Gift of Sri B. D. Dwivedi",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.clevelandart.org/art/1967.242.a",
  },
  "mahavira-folio.jpg": {
    src: "/assets/images/empires/researched/mahavira-folio.jpg",
    title: "Mahavira: a 15th-century painted witness",
    category: "Artefact",
    alt: "Painted panel showing Mahavira at the centre of a circular preaching assembly",
    caption:
      "The Met, 55.121.38.18, Gujarat, 15th century CE: painted detail from a Kalpasutra folio, ink, opaque watercolour and gold on paper. This later devotional image represents Mahavira's samavasarana; it is not a contemporary portrait or a picture made in the sixth century BCE.",
    credit: "The Metropolitan Museum of Art, Rogers Fund, 1955",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/74993",
  },
  "jain-tirthankara-meditation-met.jpg": {
    src: "/assets/images/empires/researched/jain-tirthankara-meditation-met.jpg",
    title: "A Svetambara tirthankara in meditation",
    category: "Artefact",
    alt: "Marble figure seated cross-legged on a cushion with both hands resting in its lap",
    caption:
      "The Met, 1992.131. Marble from Gujarat or Rajasthan, first half of the 11th century CE. The museum identifies the tirthankara as probably Mahavira. The sculpture shows how later Jain artists represented meditation and the ideal of a liberated teacher.",
    credit: "The Metropolitan Museum of Art, Purchase, Florence and Herbert Irving Gift, 1992",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/38574",
  },
  "jain-gautama-palm-leaf-1279.jpg": {
    src: "/assets/images/empires/researched/jain-gautama-palm-leaf-1279.jpg",
    title: "A Kalpa Sutra palm leaf from Patan, 1279 CE",
    category: "Artefact",
    alt: "Long palm-leaf folio with dark script, a binding hole and a red-framed painting of a seated monk",
    caption:
      "Cleveland Museum of Art, 1971.123.a, folio 2 recto, Patan, Gujarat, 1279 CE. The text recounts Mahavira's birth. The painting shows the Jain monk Gautama with a broom used to avoid harming small creatures. The Acaranga Sutra passage in this section comes from a different work.",
    credit: "Cleveland Museum of Art, Purchase from the J. H. Wade Fund",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://www.clevelandart.org/art/1971.123.a",
  },
  "buddha-sermon.jpg": {
    src: "/assets/images/empires/researched/buddha-sermon.jpg",
    title: "The first sermon: an 11th-century interpretation",
    category: "Artefact",
    alt: "Black stone Buddha seated with hands in a teaching gesture on a lotus base",
    caption:
      "The Met, 20.43, Bihar, probably Nalanda, 11th century CE. This Pala-period sculpture interprets the first sermon at Sarnath. It is a later work about the Buddha, not an object from his lifetime; its place of production differs from the place represented.",
    credit: "The Metropolitan Museum of Art, Rogers Fund, 1920",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/38123",
  },
  "sarnath-dhamek-monastic-ruins.jpg": {
    src: "/assets/images/empires/researched/sarnath-dhamek-monastic-ruins.jpg",
    title: "Sarnath: Dhamek Stupa and the monastic remains",
    category: "Site photograph",
    alt: "Low brick foundations and paths in a grassy enclosure, with the cylindrical Dhamek Stupa beyond",
    caption:
      "Sarnath, near Varanasi, photographed on 9 November 2023. Buddhist tradition places the first sermon at the Deer Park here. The stupa and brick remains show a sacred site built up over centuries after the period of the teaching. Resized from the original.",
    credit: "SM7, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dhamekh_Stupa_and_Bauddh_Vihars_at_Sarnath.jpg",
  },
  "gandhara-scroll-recto.jpg": {
    src: "/assets/images/empires/researched/gandhara-scroll-recto.jpg",
    title: "Gandhara: a Buddhist text on birch bark",
    category: "Artefact",
    alt: "Irregular fragments of pale birch bark bearing narrow lines of dark script on a black background",
    caption:
      "Library of Congress, 2018305008, recto of the main fragments, c. 1st century BCE–1st century CE. The text, known as the Many Buddhas Sutra, is written in Gandhari Prakrit in Kharoshthi script. It records a different teaching from the Deer Park discourse and shows how Buddhist literature circulated in the northwest centuries after the Buddha.",
    credit: "Library of Congress, Asian Division",
    license: "Public domain (Library of Congress rights advisory)",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl:
      "https://blogs.loc.gov/international-collections/2019/07/2000-year-old-buddhist-scroll-from-ancient-gandhara-digitized-by-library-of-congress/image-1a-scroll-recto/",
  },
};
export const empireGalleries: Readonly<Record<string, readonly PrehistoryGalleryImage[]>> = {
  ...legacyGalleries,
  mahajanapadas: [
    {
      src: "/assets/images/empires/researched/mahajanapadas-circa-500-bce.jpg",
      title: "Mahajanapadas and neighbouring regions, c. 500 BCE",
      category: "Map",
      alt: "Relief map from Gandhara in the northwest to Anga in the east and Ashmaka near the Godavari, with rivers, settlements and shaded regions",
      caption:
        "A modern reconstruction of approximate locations around 500 BCE. Soft shading indicates approximate regions. The map also labels neighbouring peoples and places outside the list of sixteen. The cartographer cites Irfan and Faiz Habib among the sources. Converted to JPEG.",
      credit: "Avantiputra7, Wikimedia Commons",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mahajanapadas_(c._500_BCE).png",
    },
    {
      src: "/assets/images/empires/researched/vaishali-raja-vishal-ka-garh.jpg",
      title: "Vaishali: remains at Raja Vishal ka Garh",
      category: "Site photograph",
      alt: "Low brick walls and a circular masonry feature among grassy excavated remains at Vaishali",
      caption:
        "Raja Vishal ka Garh at Vaishali, Bihar, photographed on 6 March 2021. Vaishali is associated with the Licchavis of Vajji. The Archaeological Survey of India records several later phases of the defences. The photograph shows the site today and cannot identify an ancient assembly hall. Resized from the original.",
      credit: "AmlanTheTramp, Wikimedia Commons",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Raja_Vishal_ka_Garh.jpg",
    },
    ...legacyGalleries["magadha-rise"]!,
  ],
  "mauryan-successors": [
    ...legacyGalleries["sanchi-mauryan-core"]!,
    images["bharhut-east-gateway-ganguly.jpg"]!,
    images["besnagar-heliodorus-pillar.jpg"]!,
    images["naneghat-inscription-burgess.jpg"]!,
  ],
  "ganga-urban-life": [
    ...(legacyGalleries["ganga-urban-life"] ?? []),
    images["nbpw-sonkh.jpg"]!,
    images["rajghat-varanasi-archaeological-site.jpg"]!,
    images["nbpw-findspots-map.jpg"]!,
  ],
  "magadha-rise": [
    ...legacyGalleries["magadha-rise"]!,
    {
      src: "/assets/images/empires/researched/pataliputra-waddell-plan-1903.jpg",
      title: "Pataliputra: Waddell's plan of the ruins, 1903",
      category: "Map",
      alt: "Black-and-white survey plan of Patna with numbered ruins, a scale bar, north arrow and a legend",
      caption:
        "Published by L. A. Waddell in 1903 as the plate facing p. 28 of his excavation report. The numbered labels record features and identifications from an early survey. The plan helps locate discoveries in Patna, but its labels do not establish their construction dates or the boundary of the pre-Mauryan city.",
      credit:
        "L. A. Waddell, Report on the Excavations at Pataliputra (Patna), via Wikimedia Commons",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Map_of_1895_excavations_at_Pataliputra.jpg",
    },
    {
      src: "/assets/images/empires/researched/pataliputra-bulandi-bagh-timbers-1927.jpg",
      title: "Bulandi Bagh: excavated timber structure",
      category: "Site photograph",
      alt: "Black-and-white excavation photograph of upright posts flanking parallel timbers on a trench floor",
      caption:
        "Archaeological Survey of India photograph from the 1926–27 excavation at Bulandi Bagh, Patna. The rows of upright posts and crosswise timbers have been interpreted as part of Pataliputra's wooden defences. Their exact construction date is uncertain, and the photograph cannot connect them to the fortification described under Ajatashatru.",
      credit: "Archaeological Survey of India, 1926–27, via Wikimedia Commons",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Mauryan_remains_of_a_wooden_palissade_at_Bulandi_Bagh_site_of_Pataliputra_ASI_1926-27.jpg",
    },
    images["kumrahar-pillar.jpg"]!,
  ],
  "mahavira-jain-traditions": [
    ...(legacyGalleries["mahavira-jain-traditions"] ?? []),
    images["mahavira-folio.jpg"]!,
    images["jain-tirthankara-meditation-met.jpg"]!,
    images["jain-gautama-palm-leaf-1279.jpg"]!,
  ],
  "taxila-northwest": [
    ...(legacyGalleries["taxila-northwest"] ?? []),
    images["bhir-mound.jpg"]!,
    images["bhir-mound-excavations-east-1924-25.jpg"]!,
    images["bhir-mound-1924-coin-hoard-plate.jpg"]!,
  ],
  "buddha-early-sangha": [
    ...(legacyGalleries["buddha-early-sangha"] ?? []),
    images["buddha-sermon.jpg"]!,
    images["sarnath-dhamek-monastic-ruins.jpg"]!,
    images["gandhara-scroll-recto.jpg"]!,
  ],
  "early-punchmarked-money": [
    ...(legacyGalleries["early-punchmarked-money"] ?? []),
    images["gandhara-bentbar.jpg"]!,
    images["magadha-karshapana-cng.jpg"]!,
    images["rajasthan-punch-marked-coin-cma.jpg"]!,
  ],
  "alexander-taxila": [
    ...(legacyGalleries["alexander-taxila"] ?? []),
    images["bhir-mound.jpg"]!,
    images["taxila-cunningham-map-1871.jpg"]!,
    images["hydaspes-elephant-medallion.jpg"]!,
  ],
  "mauryan-empire": [
    ...(legacyGalleries["mauryan-empire"] ?? []),
    images["kumrahar-pillar.jpg"]!,
    images["kumrahar-excavation-1912-13.jpg"]!,
    images["kumrahar-mauryan-level-plate-xli.jpg"]!,
    images["pataliputra-bulandi-bagh-capital.jpg"]!,
  ],
  "mauryan-ringstone": [
    ringstoneImage,
    images["ringstone-met-38080-carved-band.jpg"]!,
    images["ringstone-met-38084-aquatic-plants.jpg"]!,
    images["ringstone-cma-1977-36.jpg"]!,
  ],
  "ashoka-rule": [
    ...(legacyGalleries["ashoka-rule"] ?? []),
    images["sarnath-capital.jpg"]!,
    images["sarnath-schism-edict-hultzsch.jpg"]!,
    images["sarnath-ashoka-pillar-shaft.jpg"]!,
    images["delhi-topra-pillar-edicts-hultzsch.jpg"]!,
  ],
  "kalinga-war": [
    ...(legacyGalleries["kalinga-war"] ?? []),
    images["girnar-edict-xiii.jpg"]!,
    images["kalsi-edict-xiii-hultzsch.jpg"]!,
    images["jaugada-separate-edict-i-hultzsch.jpg"]!,
  ],
  "ashoka-dhamma": [
    ...(legacyGalleries["ashoka-dhamma"] ?? []),
    images["shahbazgarhi-edicts.jpg"]!,
    images["lumbini-inscription.jpg"]!,
    images["girnar-edict-ii-hultzsch.jpg"]!,
    images["kandahar-bilingual-transcription.png"]!,
  ],
  "barabar-ajivikas": [
    ...(legacyGalleries["barabar-ajivikas"] ?? []),
    images["sudama-interior.jpg"]!,
    images["sudama-hall-sarkar.jpg"]!,
    images["barabar-cave-plans-cunningham.jpg"]!,
    images["sudama-dedication-hultzsch.jpg"]!,
  ],
  "sanchi-mauryan-core": [
    ...(legacyGalleries["sanchi-mauryan-core"] ?? []),
    images["sanchi-stupa-1-historic-section.jpg"]!,
    images["sanchi-ashokan-pillar-shaft.jpg"]!,
    images["sanchi-south-gateway-ananda-inscription.jpg"]!,
  ],
  "ashoka-lumbini": [
    ...(legacyGalleries["ashoka-lumbini"] ?? []),
    images["lumbini-inscription.jpg"]!,
    images["lumbini-pillar-impression-hultzsch.jpg"]!,
    images["lumbini-pillar-asi-1896.jpg"]!,
    images["lumbini-maya-devi-temple-shadow-ayush.jpg"]!,
  ],
};
