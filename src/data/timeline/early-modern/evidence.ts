import type { HistoricalSource } from "@/types/history";

/** Reading prompts supplement, rather than replace, the sourced historical records. */
export const earlyModernVisualNotes: Readonly<Record<string, string>> = {
  "calicut-1498":
    "Find the Malabar coast on the 1502 Cantino chart, then compare Abd al-Razzaq's account of cargo and customs with the voyage journal's description of the 1498 anchorage. The Kappad photograph shows the present-day coastline associated with the visit. Use the complete scans to check the printed extracts in context.",
  "deccan-sultanate-cultures":
    "Begin with the dome and corner towers of Gol Gumbaz in Bijapur. Then compare the two scripts on the ragamala folio, the overlapping scenes on the painted cotton, and the silver and brass inlay on the Bidar basin. Check the catalogue’s attribution for each object before connecting it to a particular court.",
  "vijayanagara-krishnadevaraya":
    "Start with the shrine and its stepped tank, then compare the stone record of the royal dedication with Paes’s account of a different irrigation project. The Raichur photograph shows the rocky setting of the fort captured in 1520. Its visible masonry spans building phases that need separate dating.",
  "goa-1510":
    "Use the 1596 view to trace the Mandovi waterfront, quays and the compact city behind them. Then compare the mint’s royal imagery and Albuquerque’s December 1510 letter. The basilica and UNESCO film show the religious landscape that developed over later decades. Read them alongside evidence of Goan responses to colonial rule.",
  "nanak-kartarpur":
    "Begin with the modern shrine at Kartarpur. Then look at the musician in the 1733 Janamsakhi painting and the volunteers preparing langar at Amritsar in 2007. The three images let you compare the place associated with Guru Nanak’s community, the stories through which he was remembered, and the work that sustains a community kitchen today.",
  "panipat-1526":
    "Compare the mounted figures in the painting made for Akbar’s court with the battle formation described on page 472 of Beveridge’s translation. The two modern photographs show Ibrahim Lodi’s tomb and the mosque associated with Babur’s commemoration of the victory. Use their captions to distinguish the battle, the later manuscript and the surviving monuments.",
  "humayun-restoration":
    "Begin with Sher Shah’s tomb at Sasaram and Gulbadan Begum’s account of the troops and household after Chausa. Then compare the Safavid mural’s reception scene with the gifts and celebrations in the Akbarnama folio. Each image shows a different aspect of the years between defeat and restoration.",
  "sur-currency":
    "Start with the two faces numbered 526 on the catalogue plate. Compare their square inscription panels with the circular legend on the Satgaon silver coin. The copper paisa shows a second denomination, and the later Akbar rupee shows how the silver denomination continued with a different design.",
  "akbar-consolidation":
    "Begin with the Panch Mahal at Fatehpur Sikri. Compare Man Singh’s individual portrait with the crowded battle scene at Sarnal, then look at Govardhan’s later portrait of Akbar. The lion and calf represent an ideal of rule. Read the linked Ujjain farman for a specific example of imperial authority in practice.",
  "goa-printing":
    "Read the Goa imprint at the bottom of Garcia de Orta’s 1563 title page. Compare the Portuguese heading and Tamil type on the 1578 Kollam catechism, then find the Rachol imprint on the 1640 grammar. The linked handwritten Kristapurana offers a comparison with manuscript copying.",
  "talikota-1565":
    "Compare the Hampi stone chariot with the Ahmadnagar court’s illustration of the battle. Then follow the court’s relocation through Gagan Mahal at Penukonda and Raja Mahal at Chandragiri. The later capitals help explain how Vijayanagara rule continued after the sack of Hampi.",
  "humayun-garden-tomb":
    "Use the measured plan in the sources to trace the garden paths and channels around the raised tomb. Then compare the restored waterworks, the interior cenotaph and John Murray’s 1858 view to see what each image documents.",
  "hamzanama-workshop":
    "Compare how three folios guide the eye through a city, a crowded encampment and a rocky river landscape. Look at the Persian text on the back of the night-attack folio to see where the written story sits in relation to the painted scene.",
  "fatehpur-sikri":
    "Use the 1896 survey plan to locate the mosque enclosure and the palace precinct. Compare the open levels of Panch Mahal, the bridges across Anup Talao, the sheltered residential courtyard and the steps up to Buland Darwaza.",
  "akbar-religious-dialogue":
    "Start with Narsingh’s later painting of a court discussion. Then compare two ways the Mughal court engaged with religious literature in Persian: the Razmnama retells a Sanskrit epic, and the Mir’at al-Quds presents a Jesuit account of the life of Jesus.",
  "mughal-administration":
    "Find the monthly salaries in rupees on the right of the Ain-i Akbari table, then compare those figures with the copper dam, another unit used in revenue accounts. In the Lucknow farman, look for the seals and use the museum catalogue to follow the instruction to send collections to the treasury.",
  "agrarian-production":
    "Compare wheat and barley in the same year on the Awadh table. Then look for traders’ stalls in the Mandi painting and the oxen driving the water-lifting gear in the later photograph. Read the linked Dhar and Solapur records for specific disputes over collections and market rights.",
  "women-rural-work":
    "Look for the workers carrying materials at Agra Fort and the jars and water-lifting wheel in the Mughal well scene. Compare these with the spinning and food preparation in the later Mewar painting. The Bhopal Papers identify named grant holders, while the workers depicted in these paintings are largely anonymous.",
  "chand-bibi-defence":
    "Compare Chand Bibi’s later hawking portrait with the surviving fort gate. Read the translated Deccan account for what was agreed over Berar, then look at the late-sixteenth-century court portrait and compare the proposed identities of its sitter.",
  "vernacular-devotion":
    "Look for the Gurmukhi caption that names Mirabai and Krishna, then compare the handwritten Awadhi leaves with the numbered Marathi verses in print. The Majuli photograph shows a different way to pass on devotional verse through music. Check the dates to distinguish composition, copying, publication and performance.",
  "textile-workshops":
    "Compare the block-printed musicians on the Gujarati cloth, the silk stitching on the Bengal coverlet and the dyed figures on the Coromandel sarasa. Use the museum descriptions to identify each technique and the maker demonstration to see how a kalam is handled today.",
  "malik-ambar":
    "Compare the individual portrait, the Mughal court’s imagined victory, and two surviving sites. The paintings preserve different views of Ambar. The fort photograph shows a place linked to Nizam Shahi rule, and the tomb photograph shows how he was commemorated.",
  "adi-granth-1604":
    "Look for the illuminated heading, handwritten Gurmukhi and marginal writing on the later folio. The two site photographs place the compilation tradition at Ramsar and the first installation at Harmandir Sahib. The buildings reflect the sites’ later histories.",
  "jahangir-court":
    "Compare the formal portrait with the Freer darbar. In the audience scene, the canopy and placement of attendants signal rank. In the allegory, a globe and a halo frame the emperor’s claim to just rule. Mansur’s bird study shows what the same court valued in close observation.",
  "nur-jahan":
    "Read the names on the rupee beside the inscriptions that credit Nur Jahan at the serai. The tomb shows the scale of her architectural patronage. The painting’s image of Jahangir within a portrait invites a different question about how court art pictured her relationship to imperial authority.",
  "mansur-nilgai":
    "Compare the animal’s horns, throat patch and silhouette with the modern photograph. Then look at the recto to see how the album pairs Mansur’s painting with earlier calligraphy. Compare the painted ground and the treatment of feathers in the separate vulture study.",
  "shah-jahan-court":
    "Compare the poses and ornament in the two portraits, then follow the direction of the attendants’ gaze in the audience scene. The emperor would have appeared on the missing page. The cup has a documented link to Shah Jahan. The floral carpet illustrates the quality and design of textiles made during his reign.",
  "taj-mahal":
    "Start with the numbered plan. Follow the Great Gate through the four-part garden to the terrace, then use the view across the Yamuna to locate the mosque and guest house. In the marble detail, look for the contrast between flowers cut in relief and coloured stone set into the surface.",
  shahjahanabad:
    "Locate the palace, Salimgarh and the Yamuna on the 1857 plan. Compare the covered bazaar inside the fort with Bourne’s later photograph of Chandni Chowk outside it. Then compare the public audience hall with Rang Mahal, a pavilion in the royal residential area.",
  "kalamkari-cover":
    "The cloth's decoration is evidence of a specific textile tradition. Use the catalogue's technique rather than guessing from colour alone. A close-up should retain enough of the whole object to show where the detail belongs.",
  "company-trading-networks":
    "Start with the cloth made for Sri Lanka, then compare Surat harbour, the Dutch trading compound in Bengal and the English settlement at Madras. The port views show the companies’ presence. The account of Surat’s brokers explains how those businesses secured credit and goods.",
  "mughal-succession-war":
    "The portrait shows Aurangzeb as a prince before the succession struggle. It cannot illustrate the battle of Samugarh or the capture of a rival. A campaign sequence should identify its narrative sources and uncertain movements.",
  "aurangzeb-reign":
    "Royal portraiture is evidence for representation, not a complete judgement on a reign. Dated orders and regional studies are needed to examine military, fiscal and religious policies and their uneven implementation.",
  "saraighat-1671":
    "A useful visual would locate the Brahmaputra channel and the relevant positions using a sourced reconstruction. Modern bridges and memorials must not be drawn into a seventeenth-century battle plan. Unverified tactical diagrams were not added.",
  "shivaji-coronation":
    "The portrait dates to 1680-1687, after the 1674 coronation; Raigad's surviving walls supply site context. Pairing them does not create an eyewitness ceremony scene. The coronation platform and ritual documents still need independently identified evidence.",
  "tegh-bahadur-1675":
    "A photograph of Sis Ganj would show a later commemorative building, not the execution in 1675. Any account of motives should identify its source and tradition. An unverified historical photograph is not a substitute for a securely catalogued manuscript.",
  "maratha-fort-networks":
    "Compare hill and sea-facing fortifications: terrain, access and visibility pose different problems. Two examples do not reconstruct the complete network. The modern heritage designation must remain separate from the forts' construction and occupation dates.",
  "deccan-annexations":
    "The surviving Golconda interior gives a physical setting for the annexation narrative. Later conservation and missing structures complicate reconstruction. A fort photograph is not a diagram of the 1687 siege or proof of how every gate was used.",
  "khalsa-1699":
    "Anandpur's modern heritage museum and later gurdwara photographs must be distinguished from the foundation narrative. A manuscript needs copy date and textual context; a modern memorial does not document the appearance of the gathering in 1699.",
  "chand-bibi-memory":
    "Return to the defence entry and compare its event date with this painting's c. 1700 date. The time gap is part of the interpretation: the object records a later remembered heroine rather than a surviving eyewitness siege scene.",
  "regional-successor-states":
    "Use separately dated regional evidence instead of a single map implying that Mughal authority vanished everywhere in 1707. Formal allegiance, appointment, revenue control and military power can point to different relationships.",
  "provincial-courts":
    "Coins and documents can retain imperial titles while provincial rulers exercise substantial power. Each specimen needs its own mint, date and reading. A later palace from one city cannot represent Bengal, Awadh and Hyderabad together.",
  "maratha-expansion":
    "Pune's surviving palace complex supplies a centre of power, not the limits of Maratha territory. A campaign route, a tribute claim and direct administration must have different symbols on any future map.",
  "jaipur-1727":
    "A decorated palace portal is a detail within a city that developed after its foundation. The street grid requires a plan or aerial view. Later monuments and surface colours should not be silently projected back to 1727.",
  "jaipur-observatory":
    "Ask what each instrument measures and how its orientation makes that measurement possible. A photograph cannot supply the scale or observation time required for a worked example. Avoid calling every curved surface a sundial.",
  "nadir-delhi":
    "Contemporary testimony and later retellings should be distinguished when discussing the invasion and violence. Unsupported casualty totals and treasure valuations are not converted into charts. A route map still needs a dated source.",
  "colachel-1741":
    "The palace view explains Travancore's court setting, not the coastal battle. A future map should locate Colachel and identify the relevant campaign chronology. Do not depict the Dutch defeat as the end of all European activity in India.",
  "plassey-1757":
    "The memorial makes later remembrance visible. The battle's political arrangements and commercial consequences need documents, not inferences from the monument. Troop counts and casualty figures require explicit sources before visual comparison.",
  "panipat-1761":
    "A map should distinguish the approach campaign, supply routes and battlefield positions. Later memorials or heroic paintings cannot independently verify deployment details. The outcome should not be equated with an immediate end to Maratha power.",
  "buxar-1764":
    "The battle and the subsequent negotiations are distinct stages. A treaty image must identify the document, parties and date rather than use a generic seal. Keep the 1765 Diwani grant in its own entry.",
  "diwani-1765":
    "The painting was made around 1818, decades after the grant, and reflects subsequent imperial commemoration. Compare it with the National Archives reference to the dated grant. A staged painted handover is not the original legal document.",
  "panipat-1556":
    "Compare the crowded fighting in the Melbourne folio with the capture scene in the Chester Beatty folio. Both belong to the Mughal court’s later account of the victory. The archival photograph shows Kalanaur, where Akbar was enthroned months before the battle. Keep this event distinct from the battles of 1526 and 1761.",
  "durgavati-1564":
    "Compare the Mughal court’s late-sixteenth-century illustration of the battle with the surviving hilltop structure at Madan Mahal. The folio shows how the court remembered the campaign. The fort photograph shows the built landscape of Garha, while the chronicle places the fighting at Narrai.",
  "tarabai-regency":
    "The regency needs dated documentary evidence of authority and campaigns. A portrait made later should be presented as commemoration. Do not assign a fort or palace photograph to Tarabai merely because it is associated with the wider Maratha state.",
};

const source = (id: string, title: string, publisher: string, url: string): HistoricalSource => ({
  id: `early-modern-visual-${id}`,
  title,
  publisher,
  url,
});
export const earlyModernAdditionalSources: Readonly<Record<string, readonly HistoricalSource[]>> = {
  "jahangir-court": [
    source(
      "jahangir-freer-darbar",
      "A Darbar of Jahangir, F1907.202",
      "Smithsonian National Museum of Asian Art",
      "https://www.si.edu/object/fsg_F1907.202",
    ),
    source(
      "jahangir-lacma-allegory",
      "Emperor Jahangir Triumphing Over Poverty, M.75.4.28",
      "Los Angeles County Museum of Art",
      "https://collections.lacma.org/object/34094",
    ),
    source(
      "jahangir-balchand-audience",
      "Jahangir receives Prince Khurram on his return from the Mewar campaign, RCIN 1005025.f",
      "Royal Collection Trust",
      "https://www.rct.uk/collection/1005025.f/jahangir-receives-prince-khurram-on-his-return-from-the-mewar-campaign-19-february-1615",
    ),
  ],
  "adi-granth-1604": [
    source(
      "granth-ramsar",
      "Guru Granth Sahib: The Guru Eternal",
      "Press Information Bureau, Government of India",
      "https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=44137",
    ),
    source(
      "granth-harmandir",
      "History of Sachkhand Sri Harmander Sahib",
      "Shiromani Gurdwara Parbandhak Committee",
      "https://sgpc.net/sri-harmandir-sahib-2/",
    ),
    source(
      "granth-amritsar",
      "The City – Amritsar",
      "Shiromani Gurdwara Parbandhak Committee",
      "https://sgpc.net/the-city-amritsar/",
    ),
  ],
  "company-trading-networks": [
    source(
      "company-surat-harbour",
      "View of the Harbor of Sūrat (Gujarāt), SK-A-4778",
      "Rijksmuseum",
      "https://www.rijksmuseum.nl/en/collection/object/View-of-the-Harbor-of-Surat-Gujarat--b919ce586c945d58b54f68906b98dc31",
    ),
    source(
      "company-hooghly-trading-post",
      "The Trading Post of the Dutch East India Company in Hooghly, Bengal, SK-A-4282",
      "Rijksmuseum",
      "https://www.rijksmuseum.nl/en/collection/object/The-Trading-Post-of-the-Dutch-East-India-Company-in-Hooghly-Bengal--d17e986c21eff4ae7608c35080d128e1",
    ),
  ],
  "vijayanagara-krishnadevaraya": [
    source(
      "krishna-dating",
      "Holistic dating: Krishna image and inscription discussion",
      "Government Museum Chennai",
      "https://govtmuseumchennai.org/uploads/topics/16702340773243.pdf#page=160",
    ),
    source(
      "krishna-conservation",
      "Krishna Temple Complex, Hampi Archaeological Site",
      "World Monuments Fund",
      "https://www.wmf.org/projects/krishna-temple-complex-hampi-archaeological-site",
    ),
  ],
  "deccan-sultanate-cultures": [
    source(
      "gol-gumbaz",
      "Gol Gumbaz",
      "Archaeological Survey of India, Dharwad Circle",
      "https://www.asidharwadcircle.in/gol-gumbaz/",
    ),
  ],
  "nur-jahan": [
    source(
      "itimad",
      "Tomb of Itimad-ud-Daulah",
      "Agra District, Government of Uttar Pradesh",
      "https://agra.nic.in/tourist-place/tomb-of-itimad-ud-daulah-baby-taj/",
    ),
    source(
      "nur-patna-coin-type",
      "Patna silver rupees naming Jahangir and Nur Jahan",
      "CoinIndia, comparative specimens and translation",
      "https://coinindia.com/galleries-jahangir.html",
    ),
    source(
      "nur-cleveland-portrait",
      "Nur Jahan holding a portrait of Emperor Jahangir, 2013.325",
      "The Cleveland Museum of Art",
      "https://www.clevelandart.org/art/2013.325",
    ),
  ],
  "malik-ambar": [
    source(
      "mughal-arts",
      "The arts of the Mughal Empire: Malik Ambar portrait",
      "Victoria and Albert Museum",
      "https://www.vam.ac.uk/articles/the-arts-of-the-mughal-empire",
    ),
    source(
      "malik-ambar-minto-album",
      "Minto Album folio In. 07A.15: Jahangir shooting the head of Malik Ambar",
      "Chester Beatty",
      "https://chesterbeatty.ie/assets/uploads/2025/08/2024_Chester-Beatty-Annual-Report.pdf#page=16",
    ),
    source(
      "malik-ambar-khadki",
      "District history: Malik Ambar, Khadki and the Nizam Shahi capital",
      "District Chhatrapati Sambhajinagar, Government of Maharashtra",
      "https://chhatrapatisambhajinagar.maharashtra.gov.in/en/history/",
    ),
    source(
      "malik-ambar-campaigns",
      "Medieval history of Buldhana: the campaigns of 1620",
      "Maharashtra State Gazetteers",
      "https://gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/Buldhana%20District/history.html",
    ),
  ],
  "shivaji-coronation": [
    source(
      "shivaji-portrait",
      "Portraits of Indian Princes: Shivaji, 1974,0617,0.11.12",
      "British Museum",
      "https://www.britishmuseum.org/collection/object/A_1974-0617-0-11-12",
    ),
  ],
  "maratha-fort-networks": [
    source(
      "maratha-forts",
      "Maratha Military Landscapes: inscription and component forts",
      "Press Information Bureau, Government of India",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2152148&lang=2&reg=48",
    ),
  ],
  "maratha-expansion": [
    source(
      "pune-palace",
      "Shaniwar Wada",
      "Ministry of Tourism, Incredible India",
      "https://www.incredibleindia.gov.in/en/maharashtra/pune/shaniwar-wada",
    ),
  ],
  "colachel-1741": [
    source(
      "travancore-palace",
      "Padmanabhapuram Palace",
      "Kanniyakumari District, Government of Tamil Nadu",
      "https://kanniyakumari.nic.in/tspot_pp/",
    ),
  ],
  "diwani-1765": [
    source(
      "west-diwani",
      "Foster 29: West's later representation of the Diwani grant",
      "British Library",
      "https://searcharchives.bl.uk/catalog/032-003264600",
    ),
    source(
      "grant-record",
      "Our Heritage: English copy of the farman of 12 August 1765",
      "National Archives of India",
      "https://nationalarchives.nic.in/sites/default/files/2026-01/34.%20Our%20Heritage.pdf",
    ),
  ],
};

export const earlyModernVideoGuides: Readonly<
  Record<string, { site: number; title: string; focus: string }>
> = {
  "goa-1510": {
    site: 234,
    title: "Churches and Convents of Goa",
    focus:
      "Compare the later churches with the conquest date of 1510. Watch for the scale and ornament of religious buildings; this is modern heritage footage, not a reconstruction of the conquest.",
  },
  "humayun-garden-tomb": {
    site: 232,
    title: "Humayun's Tomb, Delhi",
    focus:
      "Follow the approach through the garden towards the raised mausoleum. Compare the filmed setting with the photograph and distinguish the tomb's construction from Humayun's lifetime.",
  },
  "fatehpur-sikri": {
    site: 255,
    title: "Fatehpur Sikri",
    focus:
      "Compare public courts, residential pavilions and religious spaces. The modern film helps explain spatial relationships without proving the location of every historical episode.",
  },
  "taj-mahal": {
    site: 252,
    title: "Taj Mahal",
    focus:
      "Use the film and the gallery plan to follow the route from the Great Gate through the garden and locate the buildings on the river terrace.",
  },
};

export const earlyModernAdditionalImageNeeds: Readonly<Record<string, string>> = {
  "aurangzeb-reign":
    "Add an identified dated farman with archive reference and a checked translation explaining its locality and purpose; a portrait alone cannot establish policy implementation.",
  "shivaji-coronation":
    "Add a documented view or measured plan of the coronation platform at Raigad and a dated ritual account; keep the supplied 1680-1687 portrait separate from the 1674 ceremony.",
  "maratha-fort-networks":
    "Add a sourced comparative plan of Raigad and Sindhudurg with terrain, scale, date and construction phases; hill and coastal photographs are already supplied.",
  "jaipur-1727":
    "Add a historical street-grid plan with survey date, legend and later additions identified; the palace detail does not show the founding city layout.",
  "jaipur-observatory":
    "Add an instrument-labelled measured drawing with orientation, scale and a worked observation from an authoritative source, to complement the modern photograph.",
  "colachel-1741":
    "Add a sourced coastal battle-location map or documented Colachel memorial photograph; the palace view supplies Travancore context only.",
  "diwani-1765":
    "Add a rights-cleared facsimile of the Diwani farman with archive reference, exact date, original text and translation; the supplied c. 1818 painting is a later representation.",

  "kalamkari-cover":
    "Add a museum-authorised technical close-up of this same cover with scale and location key, or a documented process demonstration with maker and recording permissions.",
  "chand-bibi-memory":
    "Add a second catalogued representation of Chand Bibi to compare how her memory changed, retaining each object's production date and attribution.",
};
