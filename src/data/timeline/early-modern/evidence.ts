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
    "Find the seated figure in the lower-left area of the full cover, then compare the fine lines and light areas in the close-up. The handwritten inventory mark supplies a later date. Compare the small cover with the architectural hanging and tent panel to see what the technique could do at a larger scale.",
  "company-trading-networks":
    "Start with the cloth made for Sri Lanka, then compare Surat harbour, the Dutch trading compound in Bengal and the English settlement at Madras. The port views show the companies’ presence. The account of Surat’s brokers explains how those businesses secured credit and goods.",
  "mughal-succession-war":
    "Compare how the four brothers were pictured before the succession war. Then look at the Samugarh drawing attributed to Payag. The portraits show how the Mughal court represented princes. Written accounts help establish who formed alliances, where they fought and what happened after the victory.",
  "aurangzeb-reign":
    "Compare the map’s broad territorial reach with the specific instruction in the 1689 farman. Locate Golconda on the map and in the surviving fort photograph. Then compare the imperial portrait with the much later watercolour of Aurangzeb’s grave at Khuldabad.",
  "saraighat-1671":
    "Follow the Brahmaputra on the 1906 map from Srighat to Gauhati, then compare it with the modern photograph. Use the chronicles to trace the campaign. The later portrait identifies Ram Singh, and Lachit’s burial mound in Jorhat preserves a different part of the story.",
  "shivaji-coronation":
    "Read Oxinden’s description of his audience, then look at the gateway that faces the throne site. The album portrait dates to 1680–1687. Compare that later image of Shivaji with the name and title on the gold hon, whose exact minting date is uncertain.",
  "tegh-bahadur-1675":
    "Compare the directive sent to Benares during the Guru’s lifetime with the later portrait and the two Delhi shrines. Read the SGPC account alongside modern scholarship to see how Sikh tradition remembers the martyrdom and why historians debate the lead-up to the execution.",
  "maratha-fort-networks":
    "Compare the cliffs below Raigad, the hilltop and lower buildings at Gingee, and the ramparts at the water’s edge at Sindhudurg. Then locate all three on UNESCO’s maps and read Canot’s Suvarnadurg print alongside the Ratnagiri Gazetteer’s account of the Peshwa–Company alliance.",
  "deccan-annexations":
    "Compare the two portraits for their different expressions of royal authority, then look at the surviving buildings at Bijapur and Golconda. Read Richards’s work on the Deccan wars and provincial records to follow what changed after the capitals fell.",
  "khalsa-1699":
    "Locate the founding site at Kesgarh Sahib. Compare the 1708 directive, which shows how the Guru addressed a congregation, with the 1875 print, which shows how the initiation was remembered. Use the SGPC account and historians’ readings to trace changing interpretations of the gathering.",
  "chand-bibi-memory":
    "Compare the sunshade and attendants in The Met’s painting with the hound in the second hawking portrait and the group of players in the polo scene. Notice what changes and what remains recognisable. The Ahmadnagar entry provides the historical record of the defence.",
  "regional-successor-states":
    "Compare Saadat Khan’s presence at the Delhi court with the Mughal regnal formula on the Bengal rupee. The first shows a provincial governor in an imperial setting, while the second shows a regional mint using imperial conventions. The Lucknow painting shows how artistic practices travelled between courts.",
  "provincial-courts":
    "Use Katra Masjid’s dated inscription to place Murshid Quli Khan’s building programme. Read the Awadh and Hyderabad portraits as later representations of their founders. Administrative records and independently dated coins are needed to trace who collected revenue and made appointments.",
  "maratha-expansion":
    "Start with Shaniwar Wada as a seat of Peshwa power. Compare Baji Rao’s mounted portrait with his 1739 letter to Chimaji Appa. The letter records his immediate concerns, while the Vasai print shows the fort roughly eight decades after its capture. Use the studies of Malwa to distinguish campaign routes, tribute claims and direct administration.",
  "jaipur-1727":
    "Start with the inset on the 1914 map. Trace a broad avenue past the palace precinct and identify the named chowkris. Then look for street width and trading activity in the 1907 Johri Bazaar stereograph. The palace portal photograph records surviving decoration, while the portrait identifies the founder.",
  "jaipur-observatory":
    "Compare three ways of reading the sky. Follow the shadow along the Samrat’s curved scale for solar time. Look for the alternating gaps and measuring surfaces in the Jai Prakash bowl. At the Rama Yantra, look at the curved wall where observers could read angular measurements. A worked example would need a documented observation, its time and a readable scale.",
  "nadir-delhi":
    "Use the 1742 foldout to place Delhi within the region, then follow the written accounts from the Indus crossing to Lahore, Karnal and Delhi. Muzaffar Ali Khan’s portrait predates the battle in which he died. Compare descriptions of the occupation with Anand Ram Mukhlis’s account and keep disputed casualty and plunder totals separate from the documented sequence.",
  "colachel-1741":
    "Use the palace courtyard to place Travancore’s court inland and the older coastal chart to see the maritime setting. Read the victory pillar as a later commemoration. At Udayagiri Fort, the tomb records De Lannoy’s later ties to Travancore. Compare those objects with the siege account and the 1753 treaty.",
  "plassey-1757":
    "Read the plan’s legend to place the battle beside the Bhagirathi. Look at articles IV and IX of the printed agreement for compensation and rights over land. Compare these terms with Hayman’s imagined meeting and the later memorial to see how the political bargain and the battle were represented.",
  "panipat-1761":
    "Read Kashi Raj Pandit’s account for what shortages meant inside the Maratha camp, keeping in mind that he served Shuja ud-Daula. Compare the writing with the later drawing’s depiction of the battle and the Kala Amb memorial’s link to local tradition. Gordon’s account follows Maratha recovery over the next decade.",
  "buxar-1764":
    "Find the Buxar marker on the map and distinguish it from nearby Chausa, where a different battle took place in 1539. Read the opening of the 1765 treaty to identify the parties to the peace. The portraits show how Shuja ud-Daulah and Hector Munro were represented after the battle.",
  "diwani-1765":
    "Start with the date and office named in the English printing of the farman. Compare West’s staged handover with Khairullah’s Mughal court portrait. Use Rennell’s later map to locate the region, then look in the written sources for who actually collected revenue.",
  "panipat-1556":
    "Compare the crowded fighting in the Melbourne folio with the capture scene in the Chester Beatty folio. Both belong to the Mughal court’s later account of the victory. The archival photograph shows Kalanaur, where Akbar was enthroned months before the battle. Keep this event distinct from the battles of 1526 and 1761.",
  "durgavati-1564":
    "Compare the Mughal court’s late-sixteenth-century illustration of the battle with the surviving hilltop structure at Madan Mahal. The folio shows how the court remembered the campaign. The fort photograph shows the built landscape of Garha, while the chronicle places the fighting at Narrai.",
  "tarabai-regency":
    "Read the 1929 book illustration as evidence of Tarabai’s later reputation. The 1894 photograph documents an entrance at Panhala, where the Satara Gazetteer places her in 1705. The Kolhapur Gazetteer’s summary of her September 1707 letter records the case she made for her son’s succession.",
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
    source(
      "shivaji-hon-title-face",
      "Gold hon, title face: second photograph used in the gallery",
      "Pratishkhedekar, CC BY-SA 4.0, Wikimedia Commons",
      "https://commons.wikimedia.org/wiki/File:Shivrai_Hon_02_(cropped).jpg",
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
      "English copy of the farman of 12 August 1765 (Home Public Consultations, 9 September 1765, No. 2)",
      "National Archives of India",
      "https://nationalarchives.nic.in/sites/default/files/2026-01/34.%20Our%20Heritage.pdf#page=5",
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

export const earlyModernAdditionalImageNeeds: Readonly<Record<string, string>> = {};
