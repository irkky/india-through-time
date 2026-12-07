import type { PrehistoryDiagram } from "@/types/prehistory-exhibit";
import { earlyModernSources } from "./sources";

export interface EarlyModernRecord {
  id: string;
  title: string;
  start: number;
  end?: number;
  exact?: boolean;
  civilization: string;
  region: string;
  people: string[];
  theme: string;
  diagram: PrehistoryDiagram;
  description: string;
  background: string;
  consequence: string;
  evidence: string;
  significance: string;
  limits: string;
  scope?: string;
  sources: (keyof typeof earlyModernSources)[];
  locator: string;
  related: string[];
  image?: string;
  map?: string;
  research?: string;
}

/** CE years; topic windows, reigns and individual events are distinguished in every record. */
export const earlyModernRecords: readonly EarlyModernRecord[] = [
  {
    id: "calicut-1498",
    title: "Calicut: a new arrival in an established trading world",
    start: 1498,
    exact: true,
    civilization: "Malabar trading communities",
    region: "Kozhikode (Calicut), Kerala",
    people: ["Vasco da Gama", "Zamorin (Samutiri) of Calicut", "Abd al-Razzaq Samarqandi"],
    theme: "Trade",
    diagram: "network",
    description:
      "Vasco da Gama's fleet anchored off the Malabar coast near Calicut in May 1498 after rounding the Cape of Good Hope and crossing from Malindi. The Portuguese sought access to the spice trade and met Calicut's ruler, the Zamorin (Samutiri).",
    background:
      "Calicut was a major market for Malabar pepper and ginger and redistributed goods from elsewhere in Asia. Mappila and overseas Muslim merchants helped connect Malabar to other ports, and Indian textiles already circulated widely. Writing about his visit in the 1440s, Abd al-Razzaq describes resident Muslim communities, visiting ships and customs officers who guarded goods pending sale.",
    consequence:
      "The voyage established a sea connection between Portugal and India via the Cape. Calicut remained in the hands of its own rulers. In subsequent decades Portuguese attempts to control the pepper trade met resistance from Calicut. The capture of Goa in 1510 was a separate development, and later European companies also competed for Indian goods and customers.",
    evidence:
      "Compare Abd al-Razzaq's account of customs and shipping with the anonymous Portuguese journal's description of the fleet's anchorage and early encounters. Each witness wrote from a different position. Textile collections provide a wider record of goods made for different markets.",
    significance:
      "The newcomers had to negotiate in a port already shaped by the Zamorin, Malabar producers and merchants who traded across the Indian Ocean.",
    limits:
      "The voyage journal dates the fleet's anchorage near Calicut to 20 May 1498. That date alone cannot establish an exact place of disembarkation. Indian Ocean commerce was centuries older, and the timeline treats later colonial rule separately.",
    scope:
      "1498 CE dates the first Portuguese expedition's arrival off Calicut. The evidence includes a 1440s visit, a 1502 chart and a modern coastal photograph.",
    sources: ["calicutPort", "calicutRazzaq", "calicutVoyage", "calicutPrange", "ports"],
    locator:
      "Calicut's commerce and government, Abd al-Razzaq pp. 13–14, voyage journal pp. 47–49 and the Calicut audiences",
    related: ["ibn-battuta-india", "goa-1510", "textile-workshops"],
    map: "Add a sourced schematic of Malabar ports and established links to Gujarat, the Red Sea and East Africa. Label routes as approximate connections and distinguish them from the 1497–1499 voyage.",
  },
  {
    id: "deccan-sultanate-cultures",
    title: "Deccan courts: regional power and artistic exchange",
    start: 1500,
    end: 1687,
    civilization: "Deccan Sultanates",
    region: "Ahmadnagar, Berar, Bijapur, Bidar and Golconda",
    people: ["Chand Bibi", "Malik Ambar", "Muhammad Adil Shah of Bijapur"],
    theme: "Culture",
    diagram: "town",
    description:
      "As Bahmani power fragmented, five sultanates emerged across the Deccan: Ahmadnagar, Berar, Bijapur, Bidar and Golconda. They competed for territory and revenue while supporting workshops in painting, metalwork and textiles.",
    background:
      "Indian and Persian artists, African-born elites such as Ahmadnagar's Malik Ambar, and merchants with overseas connections helped shape these courts. Some sultanates formed a coalition against Vijayanagara at Talikota in 1565. Alliances changed, and Ahmadnagar absorbed neighbouring Berar in 1574.",
    consequence:
      "Bijapur took over Bidar in the early seventeenth century. The Mughals annexed Bijapur in 1686 and Golconda in 1687. These conquests changed who controlled land and commissioned work. Deccani techniques and styles continued under later patrons.",
    evidence:
      "Read a painted ragamala folio alongside bidri metalwork and kalamkari cloth. A folio can turn a musical mode into a visual scene, a basin shows how artisans hammered bright inlays into a dark alloy, and painted cotton records the use of mordants and dye resists. Architectural evidence at Gol Gumbaz adds the scale of Bijapur's royal patronage.",
    significance:
      "These courts were centres of artistic invention. Painters, metalworkers and textile makers combined regional techniques with forms and ideas that travelled between courts and across the Indian Ocean.",
    limits:
      "1500–1687 is an approximate topic window. The five states emerged and fell at different times. Museum attributions to Ahmadnagar and Golconda carry degrees of uncertainty, and identifying a place of manufacture cannot establish who commissioned an object.",
    sources: ["deccan", "deccanHistory", "deccanCourtArts"],
    locator: "Exhibition galleries and the catalogue essay ‘A History of the Deccan, 1500–1700’",
    related: [
      "vijayanagara-krishnadevaraya",
      "talikota-1565",
      "chand-bibi-defence",
      "malik-ambar",
      "deccan-annexations",
    ],
    map: "Add a sourced map locating the five Deccan courts. If showing borders, use dated snapshots with approximate boundaries and explain changing alliances in the legend.",
  },
  {
    id: "vijayanagara-krishnadevaraya",
    title: "Krishnadevaraya: Vijayanagara’s sixteenth-century expansion",
    start: 1509,
    end: 1529,
    exact: true,
    civilization: "Vijayanagara",
    region:
      "Hampi and the Raichur Doab, Karnataka; eastern campaigns in present-day Andhra Pradesh",
    people: ["Krishnadevaraya", "Prataparudra Gajapati", "Isma'il Adil Shah", "Domingo Paes"],
    theme: "States",
    diagram: "town",
    description:
      "Krishnadevaraya of the Tuluva dynasty ruled Vijayanagara from 1509 to 1529. His armies captured Udayagiri and Kondavidu from Gajapati control during the eastern campaigns. In 1520 he defeated Isma’il Adil Shah of Bijapur and took Raichur.",
    background:
      "The Raichur Doab is the tract between the Krishna and Tungabhadra rivers. Its fertile land and forts were long contested. Krishnadevaraya’s Telugu Amuktamalyada links overseas trade to statecraft. It advises rulers to improve harbours and cultivate merchants who supplied horses and other valuable imports.",
    consequence:
      "After the capture of Udayagiri, an image of Balakrishna was brought to Vijayanagara. The king installed it in the Krishna temple at Hampi and provided grants for worship and festivals. Government Museum Chennai’s epigraphic study separates the campaign’s beginning in 1513, the capture in 1514 and the installation in 1515.",
    evidence:
      "The Krishna temple inscriptions connect the eastern campaign with the dedication and endowment of the temple. The Portuguese visitor Domingo Paes describes merchants and an irrigation tank built near an approach from Goa. His account adds an observer’s perspective on royal building and the movement of goods.",
    significance:
      "Conquest, trade and temple patronage reinforced royal authority. Forts helped secure territory, imported horses mattered to armies, and temple grants turned a victory into a lasting commitment to worship.",
    limits:
      "1509–1529 gives the reign. The photographed tank at Hampi and the irrigation works described by Paes represent different sites. The traveller’s impressions and royal inscriptions illuminate particular settings, and neither describes conditions for everyone in the empire.",
    sources: [
      "vijayanagara",
      "krishnaSlab",
      "krishnaEpigraphy",
      "vijayanagaraRaichur",
      "vijayanagaraPaes",
    ],
    locator:
      "NCERT §2.2 and ‘Kings and traders’; South Indian Inscriptions IV, no. 254; Verghese pp. 285–287; Eaton on Raichur; Paes in Sewell p. 244",
    related: ["vijayanagara-city", "deccan-sultanate-cultures", "goa-1510", "talikota-1565"],
    research:
      "Add a complete checked English translation of the freestanding Krishna temple slab. Use the published Kannada-script text in South Indian Inscriptions IV, no. 254, pp. 44–47, and identify any damaged or uncertain readings.",
  },
  {
    id: "goa-1510",
    title: "Goa: Portuguese conquest and a coastal colonial base",
    start: 1510,
    exact: true,
    civilization: "Goa and Portuguese Estado da Índia",
    region: "Old Goa and Tiswadi Island, Mandovi River, western India",
    people: ["Afonso de Albuquerque", "Timoja (Timmayya)"],
    theme: "Trade",
    diagram: "network",
    description:
      "With help from the local maritime ally Timoja, Afonso de Albuquerque first occupied the city of Goa early in 1510. Bijapur’s forces retook it in May. Albuquerque returned and captured it on 25 November. His December report to King Manuel I describes the killing of Muslim inhabitants after the assault.",
    background:
      "Goa was already a port of the Adil Shahi sultanate of Bijapur. The city stood on Tiswadi Island along the navigable Mandovi. Its waterfront gave access to Indian Ocean shipping and inland markets. One valuable trade brought horses from the Persian Gulf for sale to inland states.",
    consequence:
      "The Portuguese fortified the city and struck coins in Goa. Bijapur continued to contest the occupation and the Portuguese secured Banastarim in 1512. In 1530 Goa replaced Cochin as the capital of the Estado da Índia. Bardez and Salcete came under Portuguese control in 1543.",
    evidence:
      "Read Albuquerque’s letter as a governor’s account to his king. The gold meio manuel illustrates the new coinage struck in Goa under Manuel I. Linschoten’s 1596 view depicts a later port with ships, streets and defences. The Basilica of Bom Jesus, consecrated in 1605, belongs to a later phase of the colonial city.",
    significance:
      "The conquest put an established port under colonial rule, changing who controlled its defences, customs and coinage. This coastal base preceded Company territorial expansion in Bengal by more than two centuries.",
    limits:
      "1510 dates the struggle for the city of Goa. Control of Tiswadi and later mainland acquisitions followed their own chronology. Albuquerque’s letter records the conqueror’s perspective and cannot establish an independent casualty count.",
    scope:
      "1510 CE dates the first occupation, Bijapur’s recovery and the Portuguese capture of the city on 25 November. The gallery includes evidence from the later colonial port.",
    sources: [
      "goaCampaign",
      "goaLetter",
      "goaHarbour",
      "goaCommerce",
      "goaTrade",
      "goaMint",
      "goaHeritage",
      "goaLocalResponses",
    ],
    locator:
      "Goa University on the two occupations; Carta VIII, 22 December 1510; HPIP on Tiswadi and the capital; coinage, heritage and local responses",
    related: [
      "calicut-1498",
      "deccan-sultanate-cultures",
      "vijayanagara-krishnadevaraya",
      "goa-printing",
    ],
    research:
      "Add a documented account from or about an identified Goan community facing conversion or displacement. Give the archive reference, document date, translation and historical context, and distinguish later testimony from evidence about the events of 1510.",
  },
  {
    id: "nanak-kartarpur",
    title: "Guru Nanak: community, work and devotion at Kartarpur",
    start: 1520,
    end: 1539,
    civilization: "Early Sikh community",
    region: "Kartarpur, Punjab (now Pakistan)",
    people: ["Guru Nanak", "Guru Angad"],
    theme: "Religion",
    diagram: "oral",
    scope:
      "The timeline uses 1520 as a rounded starting point for the Kartarpur years and 1539 for Guru Nanak’s death. Accounts differ on when he settled there in relation to his journeys.",
    description:
      "In the early sixteenth century, Guru Nanak gathered a community at Kartarpur on the Ravi River. Devotional singing, household work and sharing meals became part of life together.",
    background:
      "Kartarpur was a farming settlement. The sangat, or congregation, gathered for kirtan, the singing of devotional compositions, and listened to explanations of the teachings. In the langar, members prepared and shared a meal, putting the principle of equality into practice.",
    consequence:
      "Before his death in 1539, Guru Nanak chose Lehna, known as Guru Angad, as his successor. Subsequent Gurus built on the forms of congregational worship and service that took shape at Kartarpur.",
    evidence:
      "Guru Nanak’s compositions, preserved in the Guru Granth Sahib, reflect his teachings on work and sharing. Early Sikh writings and later Janamsakhis, or accounts of his life, are also sources for Kartarpur. Scholars compare them to understand what can be established about the settlement.",
    significance:
      "Kartarpur gave Guru Nanak’s teachings a communal form. Worship, earning a livelihood and sharing food connected spiritual life with everyday responsibilities.",
    limits:
      "Descriptions of Kartarpur’s daily routine survive in later accounts. Their details need to be read alongside earlier compositions and other evidence. The 1733 painting and the modern photographs belong to later moments in the history of Sikh devotion.",
    sources: ["nanak", "nanakMann", "nanakPanth", "nanakB40"],
    locator: "Kartarpur, the early Sikh community, succession and the Janamsakhi tradition",
    related: ["indian-devotional-dialogues", "adi-granth-1604", "khalsa-1699"],
    research:
      "Add an identified passage on the Kartarpur congregation from an early Janamsakhi witness. Include the repository and folio, copying date, a transcription and a permission-cleared translation, and explain how the witness relates to Guru Nanak’s lifetime.",
  },
  {
    id: "panipat-1526",
    title: "First Panipat: the beginning of Mughal rule",
    start: 1526,
    exact: true,
    civilization: "Early Mughal state",
    region: "Panipat, Haryana; Delhi–Agra region",
    people: ["Babur", "Ibrahim Lodi"],
    theme: "States",
    diagram: "network",
    scope:
      "The battle was fought in 1526. Panipat district history gives 21 April, while Annette Beveridge renders Babur’s date of Friday, 8 Rajab, as 20 April.",
    description:
      "In April 1526, Babur defeated Ibrahim Lodi at Panipat. Ibrahim died in the battle, ending Lodi rule and opening the way for Babur to take Delhi and Agra.",
    background:
      "Babur advanced from his base at Kabul through Punjab in 1525–26. At Panipat, his army used linked carts to protect its front, field artillery and matchlocks, and mounted units that moved around the flanks. These tactics worked together.",
    consequence:
      "Babur secured Delhi and Agra after the battle. His position remained contested. In 1527 he faced a Rajput coalition led by Rana Sanga at Khanwa.",
    evidence:
      "Babur’s memoir records the battle from the victor’s perspective. Compare it with the Persian Baburnama illustration made around 1590 under Akbar. The tomb associated with Ibrahim Lodi and the Kabuli Bagh Mosque offer two different ways to trace the battle’s aftermath in Panipat.",
    significance:
      "Panipat ended the last dynasty of the Delhi Sultanate and established the Mughal dynasty in northern India. Subsequent campaigns and alliances shaped how far that rule extended.",
    limits:
      "Babur’s account reflects his position as commander. Army sizes and casualty totals are uncertain, and the later painting cannot establish exact battlefield positions.",
    sources: [
      "firstPanipat",
      "panipatMemoir",
      "panipatSmithsonian",
      "panipatAgra",
      "panipatMonuments",
    ],
    locator: "First Battle of Panipat and the establishment of Mughal rule",
    related: ["delhi-sultanate", "humayun-restoration"],
    map: "Add a sourced and reusable battlefield plan locating Panipat and distinguishing documented landmarks from reconstructed troop positions. Label uncertain locations and keep present-day monuments distinct from the 1526 deployments.",
  },
  {
    id: "humayun-restoration",
    title: "Humayun: defeat, exile and restoration",
    start: 1530,
    end: 1555,
    civilization: "Mughal and Sur states",
    region: "Northern India; Kabul and Persian connections",
    people: ["Humayun", "Sher Shah Suri", "Shah Tahmasp I", "Kamran Mirza", "Sikandar Shah Sur"],
    theme: "States",
    diagram: "network",
    scope:
      "1530–1555 runs from Humayun’s accession to his recovery of Delhi. His death in 1556 followed the restoration.",
    description:
      "Humayun succeeded Babur in 1530. Defeats by Sher Shah Suri at Chausa in 1539 and Kannauj in 1540 drove him from his north Indian dominions. He recovered Delhi and Agra in 1555.",
    background:
      "Humayun sought support in Sindh and then at the Safavid court of Shah Tahmasp I in 1544. With Safavid help he took Kandahar and entered Kabul in 1545. Repeated struggles with his brother Kamran delayed the campaign to recover northern India.",
    consequence:
      "Rival Sur claimants divided Afghan power after Islam Shah’s death. Humayun advanced from Kabul, reached Lahore in February 1555 and recovered Delhi after Mughal forces defeated Sikandar Shah Sur at Sirhind. Contests over Mughal control continued under Akbar.",
    evidence:
      "Humayun’s half-sister Gulbadan Begum records shortages and people missing after Chausa. Jauhar, a servant who accompanied Humayun, also wrote about the years of exile. Both accounts were written later. The two paintings show how the Safavid and Mughal courts remembered the exile and return.",
    significance:
      "Humayun’s return depended on support from Safavid Iran, a base in Kabul and divisions among the Sur rulers. The years in exile also brought artists trained at the Safavid court into Mughal service.",
    limits:
      "Humayun’s years away from northern India included travel through Sindh and Iran and years of rule contested in Kabul. The two paintings are later court representations, and the restoration of Delhi did not settle every regional contest.",
    sources: [
      "earlyMughals",
      "humayunGulbadan",
      "humayunJauhar",
      "humayunSafavid",
      "humayunPainting",
      "humayunLahore",
    ],
    locator: "Humayun’s defeats, the Safavid refuge, Kabul and the return through Lahore",
    related: ["panipat-1526", "sur-currency", "akbar-consolidation"],
    map: "Add a sourced route map that distinguishes the flight after Kannauj, the stay in Safavid Iran, the return to Kandahar and Kabul, and the 1554–55 campaign through Punjab. Mark approximate routes and identify present-day reference points.",
  },
  {
    id: "sur-currency",
    title: "Sher Shah: the rupee and a monetary legacy",
    start: 1540,
    end: 1545,
    exact: true,
    civilization: "Sur dynasty",
    region: "Northern India",
    people: ["Sher Shah Suri"],
    theme: "Economy",
    diagram: "coin",
    scope:
      "1540–1545 marks Sher Shah’s rule at Delhi. The Sharifabad specimen is dated AH 946 (1539–40 CE), and the Akbar coin is included to show the later Mughal legacy.",
    description:
      "Sher Shah Suri’s government issued a silver rupiya and a copper paisa. The silver denomination became a model for later Mughal rupees.",
    background:
      "Silver and copper coinage had long circulated in northern India. Sher Shah’s reforms gave the silver rupiya and the copper paisa a central place, alongside much rarer gold issues. The Reserve Bank of India’s museum gives the rupiya’s standard as 178 grains, about 11.53 grams.",
    consequence:
      "The Mughals retained the silver rupee and copper dam. Under Akbar, the use of gold mohurs, silver rupees and copper dams was consolidated across the imperial mints. Coin legends and dating conventions continued to change.",
    evidence:
      "The British Museum’s 1884 catalogue illustrates both faces of a silver coin from Sharifabad, no. 526. It records a weight of 175 grains for that specimen. Coins from other mints and the later rupee in Akbar’s name let readers compare inscriptions and issuing authorities.",
    significance:
      "The silver rupee outlasted the Sur dynasty. A denomination that survived a change of dynasty could be used to price goods and keep accounts across a wider area.",
    limits:
      "A catalogue weight describes one surviving specimen. Its weight can differ from the published standard. The names used for silver issues also vary across catalogues, and the shared name rupee tells us little about modern purchasing power.",
    sources: ["coins", "surBritishCatalogue", "surBhandare", "surSbpCoins"],
    locator:
      "Sur silver and copper denominations, Sharifabad no. 526, and Mughal monetary continuity",
    related: ["humayun-restoration", "mughal-administration"],
  },
  {
    id: "akbar-consolidation",
    title: "Akbar: expansion, alliances and imperial consolidation",
    start: 1556,
    end: 1605,
    exact: true,
    civilization: "Mughal",
    region: "Northern and central India; Gujarat and Bengal",
    people: [
      "Akbar",
      "Bairam Khan",
      "Raja Bharmal",
      "Raja Man Singh",
      "Maharana Pratap",
      "Todar Mal",
    ],
    theme: "States",
    diagram: "network",
    scope:
      "1556–1605 dates Akbar’s reign. It includes different phases of conquest, alliance and administration. The Shah Jahan Album portrait was painted after Akbar’s death.",
    description:
      "Akbar succeeded Humayun in 1556. With Bairam Khan as regent, the Mughal victory over Hemu at Second Panipat secured Delhi and Agra. Over the following decades, campaigns and alliances extended Mughal rule.",
    background:
      "Akbar’s 1562 marriage into Raja Bharmal’s house of Amber helped bring its leading nobles into imperial service. Other Rajput houses resisted. Mughal forces took Chittor in 1568, and Maharana Pratap continued resisting after Haldighati in 1576.",
    consequence:
      "The Gujarat campaigns of 1572–73 brought Arabian Sea ports under Mughal control. Campaigns in Bengal defeated the Karrani sultanate in 1576, and expansion later reached parts of the Deccan. Provincial governments, ranked service through the mansab system, and revenue assessments helped administer the larger empire.",
    evidence:
      "The Akbarnama depicts the 1572 battle at Sarnal from the Mughal court’s point of view. The portrait of Man Singh offers another view of who served the empire. Akbar’s 1601 farman granting tax-free land to Sita Ram in Ujjain records how one royal decision was conveyed to local officials.",
    significance:
      "Akbar used ranks, offices and negotiated ties to bring regional elites into imperial service. These arrangements helped sustain Mughal authority beyond individual victories.",
    limits:
      "The terms of allegiance varied by region. Campaigns could leave resistance unresolved, as in Mewar. A court painting or an individual land grant shows a particular perspective or decision.",
    sources: [
      "akbar",
      "akbarPolity",
      "akbarRajputs",
      "administration",
      "akbarSarnal",
      "akbarUjjainFarman",
    ],
    locator:
      "Accession, campaigns, Rajput alliances, imperial administration and the 1601 Ujjain order",
    related: ["humayun-restoration", "mughal-administration", "akbar-religious-dialogue"],
    map: "Add a sourced, reusable map with dated stages of expansion. Distinguish campaigns, provinces under direct administration, and allied rulers. Mark the continuing resistance in Mewar and avoid drawing precise borders where the sources are uncertain.",
  },
  {
    id: "goa-printing",
    title: "Goa, 1556: a printing press enters a manuscript world",
    start: 1556,
    exact: true,
    civilization: "Goan print and manuscript communities",
    region: "Old Goa",
    people: [
      "João de Bustamante",
      "Gaspar de Leão",
      "Garcia de Orta",
      "Henrique Henriques",
      "Thomas Stephens",
    ],
    theme: "Technology",
    diagram: "oral",
    scope:
      "1556 dates the establishment of the press at St Paul’s College in Goa. The surviving pages in the gallery come from later publications in Goa, Kollam and Rachol.",
    description:
      "In 1556 a European movable-type press reached Goa and went into use at the Jesuit College of St Paul. João de Bustamante helped establish printing there with an Indian assistant whose name does not survive in the accounts.",
    background:
      "The press was sent with a mission intended for Ethiopia, but stayed in Goa. In a letter from November 1556, Jesuit Aires Brandão described theses in logic and philosophy being printed for public display. Missionaries also used print for religious instruction.",
    consequence:
      "Early Goan printing included Gaspar de Leão’s devotional Compendio in 1561 and Garcia de Orta’s Portuguese dialogues on medicine in 1563. Tamil type was used for a catechism printed at Kollam in 1578. At Rachol, Thomas Stephens’s Konkani catechism appeared in 1622 and his grammar of Konkani was printed in 1640.",
    evidence:
      "Letters document the press’s earliest work. Later surviving title pages name printers, places and dates. A seventeenth-century handwritten copy of Stephens’s Kristapurana, catalogued as Marathi in Latin script, shows that manuscript copying continued in the same period.",
    significance:
      "Printers and translators had to make choices about language, script and type. Print gave missionary institutions another way to circulate texts alongside manuscripts and oral teaching.",
    limits:
      "The date refers to a European movable-type press in Goa. Print already had a history elsewhere in Asia, and India had long-established manuscript traditions. The 1556 theses are known from correspondence, while the later books are known from surviving copies.",
    sources: [
      "printing",
      "printingPriolkar",
      "printingTamil",
      "printingKonkani",
      "printingKonkaniCatechism",
      "printingKristapurana",
    ],
    locator:
      "The 1556 correspondence, the first surviving books and later Tamil and Konkani printing",
    related: ["goa-1510", "vernacular-devotion"],
    research:
      "Add a reuse-cleared image of the New York Public Library’s 1561 Goan Compendio, with its catalogue identifier and title page or colophon. Keep the 1556 theses identified as documented in letters unless an authenticated surviving copy is located.",
  },
  {
    id: "talikota-1565",
    title: "Talikota: defeat and the relocation of Vijayanagara power",
    start: 1565,
    exact: true,
    civilization: "Vijayanagara and Deccan Sultanates",
    region: "Northern Karnataka, Hampi, and later centres in present-day Andhra Pradesh",
    people: ["Rama Raya", "Husain Nizam Shah I", "Tirumala Raya", "Sadashiva Raya"],
    theme: "States",
    diagram: "network",
    description:
      "In January 1565, the sultanates of Ahmadnagar, Bijapur, Golconda and Bidar defeated Vijayanagara’s army at the battle known as Talikota or Rakshasi-Tangadi. Rama Raya was captured and killed. The capital at Hampi was subsequently sacked.",
    background:
      "Rama Raya had allied with individual Deccan sultans and intervened in their disputes. Those shifting allegiances preceded the coalition that defeated him.",
    consequence:
      "Tirumala withdrew to Penukonda with King Sadashiva Raya. Vijayanagara rule continued under the Aravidu dynasty, first at Penukonda and later at Chandragiri. Bijapur and Golconda expanded southward after the victory.",
    evidence:
      "The illustrated Ta’rif-i Husain Shahi celebrates the victory from the Ahmadnagar court’s perspective. The buildings at Hampi, Penukonda and Chandragiri help distinguish the old capital from the later centres of rule.",
    significance:
      "The defeat redistributed power across the Deccan while the Vijayanagara court continued to govern from new centres.",
    limits:
      "The battle dates to 1565. The Aravidu court’s later moves and the buildings shown in the gallery have their own chronologies. Hampi’s surviving buildings reflect several phases of construction and damage.",
    sources: [
      "vijayanagara",
      "talikotaDeccan",
      "talikotaChronicle",
      "talikotaPenukonda",
      "talikotaChandragiri",
    ],
    locator: "NCERT section 2.2 and Sultans of Deccan India, catalogue no. 8",
    related: ["vijayanagara-krishnadevaraya", "deccan-sultanate-cultures"],
  },
  {
    id: "humayun-garden-tomb",
    title: "Humayun’s tomb: a garden and a dynastic memorial",
    start: 1570,
    civilization: "Mughal",
    region: "Nizamuddin, Delhi",
    people: ["Humayun", "Bega Begum", "Akbar", "Mirak Mirza Ghiyas", "Sayyid Muhammad"],
    theme: "Architecture",
    diagram: "water",
    description:
      "Around 1570, a monumental garden-tomb for the Mughal emperor Humayun rose in Delhi’s Nizamuddin area. Bega Begum, also known as Haji Begum, patronised the memorial during Akbar’s reign.",
    background:
      "The design is attributed to Mirak Mirza Ghiyas and his son Sayyid Muhammad. Raised paths with water channels divide the walled charbagh into four main quarters. At the centre, a high terrace supports the sandstone mausoleum and its marble double dome.",
    consequence:
      "Members of the Mughal royal family were buried in the complex. The garden-tomb helped establish a form of imperial memorial architecture developed further at the Taj Mahal.",
    evidence:
      "The measured garden plan shows how the paths and water channels frame the raised tomb. Inside, Humayun’s cenotaph stands in the octagonal central chamber, above his burial in the lower level.",
    significance:
      "The garden, raised platform and burial chambers together express how the Mughal court commemorated its dynasty.",
    limits:
      "The timeline uses UNESCO’s approximate date of 1570 for the mausoleum. Published accounts give different construction dates. The water channels and fountains seen today include work from the garden restoration completed in 2003.",
    sources: [
      "tomb",
      "humayunTombArchitecture",
      "humayunTombAsi",
      "humayunGardenRestoration",
      "humayunGardenPlan",
      "humayunTombMurray",
    ],
    locator: "UNESCO Outstanding Universal Value, Archnet site record and ASI garden plan",
    related: ["humayun-restoration", "taj-mahal"],
  },
  {
    id: "hamzanama-workshop",
    title: "The Hamzanama: collaboration in Akbar’s painting workshop",
    start: 1570,
    civilization: "Mughal manuscript workshops",
    region: "Mughal India",
    people: ["Kesav Das", "Mah Muhammad", "Akbar", "Mir Sayyid Ali", "Abd al-Samad"],
    theme: "Art",
    diagram: "oral",
    description:
      "Early in his reign, Akbar commissioned an illustrated Hamzanama, a collection of legendary adventures about Amir Hamza. The project brought artists from India and Iran into the imperial workshop.",
    background:
      "Mir Sayyid Ali and Abd al-Samad directed the workshop in succession. Painters worked on unusually large cotton sheets, using ink, opaque colour and gold. The Persian narrative was written on paper on the back of the paintings.",
    consequence:
      "The manuscript originally held about 1,400 paintings across fourteen volumes. The project helped develop an early Mughal painting style as artists brought different approaches to colour, landscape and storytelling into the same workshop.",
    evidence:
      "The Met attributes the Tawariq folio to Kesav Das and Mah Muhammad, and the night-attack folio to Basavana, Shravana and Tara. These attributions give readers two examples of several artists working on one image.",
    significance:
      "The surviving folios show how painters and scribes turned a popular storytelling tradition into a large illustrated manuscript for Akbar’s court.",
    limits:
      "The timeline date of about 1570 anchors one part of a project that took years. Each folio has its own catalogue date and attribution. The paintings illustrate legendary episodes.",
    sources: ["hamza", "hamzaNightAttack", "hamzaAlamshah", "hamzaWorkshopStudy"],
    locator: "The Met 23.264.1 and 18.44.1; Cleveland Museum of Art 1976.74",
    related: ["akbar-consolidation", "mansur-nilgai"],
  },
  {
    id: "fatehpur-sikri",
    title: "Fatehpur Sikri: architecture for an imperial capital",
    start: 1571,
    end: 1585,
    civilization: "Mughal",
    region: "Fatehpur Sikri, Uttar Pradesh",
    people: ["Akbar"],
    theme: "Cities",
    diagram: "town",
    description:
      "In the 1570s, Akbar built an imperial capital at Fatehpur Sikri. On terraces along the ridge, red sandstone buildings housed the court, the royal household and a congregational mosque.",
    background:
      "The Diwan-i-Am housed public audiences. Residential halls enclosed courtyards, while the open tiers of the Panch Mahal overlooked the palace precinct. The Anup Talao pool and its walkways show how water shaped the palace setting.",
    consequence:
      "Akbar shifted the court to Lahore in 1585. Later Mughal emperors still visited Fatehpur Sikri, and UNESCO traces the city’s influence on subsequent Mughal planning, including Shahjahanabad.",
    evidence:
      "An 1896 archaeological survey shows the palace courts and the separate Jama Masjid precinct. The mosque court contains the tomb of the Sufi saint Salim Chishti and is approached from the south through the Buland Darwaza.",
    significance:
      "The layout shows how gateways, courtyards and changes in level organised access to the emperor, the royal household and places of worship.",
    limits:
      "The 1571–1585 range marks the capital phase. Individual structures have their own construction histories. The survey records remains visible centuries later, and the palace pool shows only one part of the city’s water system.",
    sources: ["sikri", "sikriSurvey", "sikriMosque", "sikriUrbanStudy"],
    locator: "UNESCO Outstanding Universal Value; Smith, Part II, plate I",
    related: ["akbar-consolidation", "akbar-religious-dialogue", "shahjahanabad"],
  },
  {
    id: "akbar-religious-dialogue",
    title: "Akbar’s court: debate and sulh-i kul",
    start: 1570,
    end: 1605,
    civilization: "Mughal",
    region: "Fatehpur Sikri and the Mughal court",
    people: ["Akbar", "Abu’l Fazl", "Abd al-Qadir Badauni", "Jerome Xavier"],
    theme: "Philosophy",
    diagram: "oral",
    description:
      "In 1575, Akbar began convening religious discussions at the Ibadat Khana in Fatehpur Sikri. The early meetings involved Muslim scholars. The court later heard scholars from several traditions, including Jesuit missionaries who arrived from Goa in 1580.",
    background:
      "Sulh-i kul is commonly translated as “peace with all”. Abu’l Fazl expressed it as an ideal of kingship in which the emperor could govern and serve the interests of subjects across religious divisions.",
    consequence:
      "The court also sponsored work across languages and traditions. Akbar commissioned a Persian translation of the Sanskrit Mahabharata, known as the Razmnama, and asked the Jesuit Jerome Xavier for a life of Jesus in Persian.",
    evidence:
      "Abu’l Fazl’s court history and Badauni’s critical account offer different perspectives on the discussions. Narsingh’s later painting shows how Akbar’s workshop represented them.",
    significance:
      "The debates and translations show how the Mughal court used religious inquiry to think about governing a diverse empire.",
    limits:
      "The timeline covers several decades of court debate and patronage. Sulh-i kul describes an imperial ideal. These court sources give limited evidence about how it was applied across the empire.",
    sources: [
      "administration",
      "akbarDebatesChronicle",
      "akbarBadauniDebates",
      "akbarSulhStudy",
      "akbarCourtPolicy",
      "akbarCourtDebateFolio",
      "akbarRazmnama",
      "akbarMirat",
    ],
    locator: "Akbarnama, vol. III; Badauni, vol. II; Chester Beatty In 03.263",
    related: ["akbar-consolidation", "vernacular-devotion"],
  },
  {
    id: "mughal-administration",
    title: "Mansabs, jagirs and the financing of empire",
    start: 1580,
    end: 1700,
    civilization: "Mughal",
    region: "Mughal provinces, with regional variation",
    people: ["Akbar", "Todar Mal"],
    theme: "Economy",
    diagram: "weights",
    description:
      "A mansab was a rank in Mughal imperial service. In the developed system, zat set personal rank and pay, while sawar set the cavalry contingent an officer was expected to maintain.",
    background:
      "Officers could receive cash or a jagir, an assignment of the right to collect revenue from a designated area. Jagirs could be reassigned, and the land itself remained separate from the officer’s property. Revenue from khalisa lands was reserved for the imperial treasury.",
    consequence:
      "Jama was the assessed demand and hasil was what officials actually collected. When collections fell short, an assignment could bring in less than the salary it was meant to cover.",
    evidence:
      "Abu’l Fazl’s Ain-i Akbari lists official salaries and establishments. Shah Jahan’s farman for Lucknow records a particular order to collect revenue and send it to the imperial treasury.",
    significance:
      "The system linked rural production to court service and cavalry finance. What reached the court or an officer depended on cultivators, local intermediaries and regional conditions.",
    limits:
      "The Ain’s salary table records intended rates. The Lucknow farman records an instruction. An account of receipts would be needed to establish what was actually collected.",
    sources: [
      "administration",
      "administrationAin",
      "administrationLucknow",
      "administrationChatterjee",
      "administrationIgnou",
    ],
    locator:
      "Ain-i Akbari, vol. 1, book II, pp. 248–49; National Museum, 56.33/1; Chatterjee, chapter 3; IGNOU, unit 12",
    related: ["sur-currency", "agrarian-production", "regional-successor-states"],
  },
  {
    id: "agrarian-production",
    title: "Fields, markets and the claims of the state",
    start: 1590,
    end: 1700,
    civilization: "Rural communities",
    region: "Northern India, Gujarat, Rajasthan and the Deccan",
    people: ["Abu’l Fazl"],
    theme: "Economy",
    diagram: "rice",
    description:
      "Rural households grew food grains and crops for sale, including cotton and sugarcane. They worked within a network of traders, zamindars and officials who could claim a share of what the fields produced.",
    background:
      "Monsoon rains, wells and other water sources shaped what could be grown. Areas with two main harvests produced spring rabi and autumn kharif crops. Revenue officials used several methods, including crop-sharing and cash assessment by measured area.",
    consequence:
      "Cash assessments tied cultivators to markets, where grain and other crops could be sold. When payments fell behind, collection could bring negotiation and conflict. A 1672 order sent an official to collect arrears from Amjhera in Malwa.",
    evidence:
      "The Ain-i Akbari gives crop-by-crop rates for Awadh. A translated statement from the Solapur Deshmukh archive records a dispute over a new market area, showing how traders and local authorities negotiated market rights and dues.",
    significance:
      "Rural labour sustained towns, trade and armies. Harvests, local prices and access to water shaped how much cultivators could sell or pay.",
    limits:
      "The Awadh table gives official assessment rates, and the Mandi painting depicts a market in a literary scene. Household harvests, actual collections and prices require separate evidence by place and period.",
    sources: [
      "agriculture",
      "agricultureAin",
      "agricultureAmjhera",
      "agricultureSolapur",
      "agricultureBazaar",
      "agricultureIrrigation",
    ],
    locator:
      "Ain-i Akbari, vol. 2, book III, p. 76; Lawforms, Dhar (1672) and Solapur (1685–86) records",
    related: ["mughal-administration", "women-rural-work", "diwani-1765"],
  },
  {
    id: "women-rural-work",
    title: "Women’s labour and claims in rural society",
    start: 1590,
    end: 1700,
    civilization: "Peasant and artisan households",
    region: "Regional evidence from northern, western and central India",
    people: ["Bibi Shafia"],
    theme: "Society",
    diagram: "village",
    description:
      "Women weeded and transplanted crops, processed grain, cared for livestock and fetched water. In artisan households they also spun yarn and helped prepare clay for pottery. These tasks supported both household consumption and production for sale.",
    background:
      "Much of this labour went unrecorded as individual earnings. Women also worked for wages. In a court illustration of Agra Fort under construction, women appear alongside men on the building site.",
    consequence:
      "Petitions and property records can identify women as claimants and land-grant beneficiaries, sometimes through their ties to male relatives. In Malwa, a copy of a farman from Aurangzeb’s reign records a grant to Bibi Shafia in Nawabpur village.",
    evidence:
      "Compare the painted well and the building site with the Persian records in the Bhopal Papers. The paintings depict work, while the records name people and specify entitlements.",
    significance:
      "Rural production depended on women’s work even where inheritance, wages and control over resources were unequal.",
    limits:
      "The Malwa grants concern a documented family. Conditions varied by caste, class, religion and region. The Mewar village painting dates to the eighteenth century and is included as a later comparison.",
    sources: [
      "agriculture",
      "ruralWomenLabour",
      "ruralWomenMalwa",
      "ruralWomenAgra",
      "ruralWomenWell",
      "ruralWomenMewar",
    ],
    locator:
      "NCERT, Women in Agrarian Society; Moosvi, Women at Work; Manzar, pp. 112–15",
    related: ["agrarian-production", "nur-jahan", "textile-workshops"],
  },
  {
    id: "chand-bibi-defence",
    title: "Chand Bibi and the defence of Ahmadnagar",
    start: 1595,
    exact: true,
    civilization: "Ahmadnagar Sultanate",
    region: "Ahmadnagar, Deccan",
    people: ["Chand Bibi", "Prince Murad", "Bahadur Nizam Shah"],
    theme: "States",
    diagram: "town",
    description:
      "When Prince Murad’s Mughal army besieged Ahmadnagar in late 1595, Chand Bibi led the defence and upheld the claim of the young Bahadur Nizam Shah.",
    background:
      "Ibrahim Nizam Shah’s death set off a succession dispute. One faction sought Mughal help, while support from Bijapur and Golconda strengthened Ahmadnagar’s position during the siege and negotiations.",
    consequence:
      "In 1596 the Mughals lifted the siege after securing Berar and accepting Bahadur as ruler. War resumed, and a separate Mughal campaign captured the fort in 1600. Nizam Shahi resistance continued elsewhere.",
    evidence:
      "The Deccan chronicle Burhan-i Ma’asir describes shortages and bargaining over Berar. Abu’l Fazl’s Akbarnama records the Mughal side, while the later hawking painting shows how Chand Bibi was remembered.",
    significance:
      "Chand Bibi’s regency combined military leadership and diplomacy. The settlement kept Ahmadnagar in Nizam Shahi hands for several more years, at the cost of Berar.",
    limits:
      "The timeline date marks the opening siege in 1595. Accounts give different dates for the 1596 settlement and disagree over Chand Bibi’s fate. The surviving fort includes later alterations.",
    sources: [
      "conquests",
      "chandBibiDeccanChronicle",
      "chandBibiAkbarnama",
      "chandBibiFort",
      "chandBibiWaheed",
      "chandBibiRuler",
    ],
    locator:
      "Burhan-i Ma’asir, King’s translation, pp. 291–94; Akbarnama, vol. 3, the first siege and settlement",
    related: ["deccan-sultanate-cultures", "chand-bibi-memory", "malik-ambar"],
  },
  {
    id: "vernacular-devotion",
    title: "Devotional poetry in regional languages",
    start: 1500,
    end: 1700,
    civilization: "Regional devotional communities",
    region: "Rajasthan and northern India, Maharashtra, and Assam",
    people: ["Mirabai", "Tulsidas", "Tukaram", "Shankaradeva"],
    theme: "Literature",
    diagram: "oral",
    description:
      "Across northern India, Maharashtra and Assam, devotional poetry reached audiences through singing, recitation and theatre. These traditions developed around different languages, places of worship and communities.",
    background:
      "Songs attributed to Mirabai express longing for Krishna and survive in several versions and regional speech forms. Tulsidas retold Rama’s story in the sixteenth-century Awadhi Ramcharitmanas. In seventeenth-century Maharashtra, Tukaram’s Marathi abhangs addressed Vitthal of Pandharpur. In Assam, Shankaradeva and his successors brought Vaishnava devotion into congregational song and theatre, including the borgeet and Ankiya Bhaona traditions.",
    consequence:
      "Listeners encountered devotional verse through communal singing and storytelling as well as written texts. Poems circulated between communities, and later compilers gathered versions in manuscripts and print. Some verses challenged inherited status or religious pretension. Congregations, pilgrimage and established institutions also shaped what people heard and preserved.",
    evidence:
      "Compare the illustrated remembrance of Mirabai with an Awadhi manuscript copy and a printed Marathi collection. The Majuli photograph adds a modern example of how voices, drums and cymbals come together in Assam’s sattra tradition. A manuscript date tells us when that copy was made. Variants and later editions help trace how a work travelled.",
    significance:
      "Writing and performing in regional languages gave people ways to encounter devotional poetry in speech they recognised, including in settings where few people read manuscripts themselves.",
    limits:
      "1500–1700 groups overlapping traditions with different origins and histories. Attribution varies across early witnesses, particularly for songs credited to Mirabai. Later stories and depictions show how devotees remembered the poets, and the details they supply need corroboration as biography.",
    sources: ["devotion", "devotionMira", "devotionManas", "devotionTukaram", "devotionAssam"],
    locator:
      "Regional devotional traditions, circulation of Mirabai’s songs, recitation of the Manas, Tukaram’s abhangs and the Sattriya Kendra’s performance reports",
    related: ["tamil-devotion", "nanak-kartarpur", "adi-granth-1604"],
    research:
      "Add a verified early textual witness for a song attributed to Mirabai or Shankaradeva, with repository, shelfmark, folio, language, transcription, translation and reuse terms. A credited recording of the identified song would help readers compare text and performance.",
  },
  {
    id: "textile-workshops",
    title: "Textile makers: cotton, colour and distant markets",
    start: 1600,
    end: 1750,
    civilization: "Indian weaving and dyeing communities",
    region: "Gujarat, Coromandel, Bengal and other textile regions",
    people: [],
    theme: "Technology",
    diagram: "beads",
    description:
      "Spinners, weavers, dyers, printers and painters produced cottons for regional and overseas buyers. The work ranged from weaving plain cloth to finishing it with painted or printed designs.",
    background:
      "A mordant helps dye bond to cotton, while a resist such as wax shields selected areas from the dye. Artisans could apply these materials with a pen, brush or carved block, depending on the textile and the pattern.",
    consequence:
      "Makers adapted cloth to different buyers. Gujarati printed cottons reached Indonesia, Bengal’s embroidered coverlets were made for Portuguese buyers, and Coromandel workshops supplied painted cottons for Sri Lanka and Japan.",
    evidence:
      "The finished textiles preserve differences in fibre, weave and decoration. An early-1730s account from Pondicherry also records stages of dyeing and painting, with cloth samples preserved in one manuscript.",
    significance:
      "Indian merchants and makers linked workshops to regional and overseas markets. European companies entered those networks and sometimes exchanged Indian cloth for goods such as Southeast Asian spices.",
    limits:
      "A catalogue can identify a textile’s technique or intended market. Individual makers, wages and working conditions require separate evidence. The Pondicherry account describes a specific demonstration.",
    sources: [
      "textiles",
      "textileGujaratExport",
      "textileBengalColcha",
      "textileJapanSarasa",
      "textileBeaulieu",
      "textileCoromandelLabour",
      "textileTradeRoutes",
    ],
    locator: "The Met’s textile catalogues and trade timeline; Beaulieu, Ms. 193 (1, 2)",
    related: ["calicut-1498", "women-rural-work", "kalamkari-cover"],
  },
  {
    id: "malik-ambar",
    title: "Malik Ambar: power and resistance in the Deccan",
    start: 1600,
    end: 1620,
    civilization: "Ahmadnagar Sultanate",
    region: "Ahmadnagar and the Deccan",
    people: ["Malik Ambar", "Murtaza Nizam Shah II", "Jahangir"],
    theme: "States",
    diagram: "network",
    description:
      "After Mughal forces took Ahmadnagar’s capital in 1600, Malik Ambar helped keep the Nizam Shahi sultanate in power. He backed Murtaza Nizam Shah II and went on to exercise authority as the dynasty’s chief minister and commander.",
    background:
      "Born in the Ethiopian highlands around 1548, Ambar was trafficked through slave markets linking eastern Africa, the Middle East and India. He gained his freedom in the Deccan and eventually commanded troops that included other men of African origin and Maratha cavalry.",
    consequence:
      "Ambar built a new seat of government at Khadki, now Chhatrapati Sambhajinagar, and reorganised land revenue. Resistance to Mughal expansion continued through renewed fighting in 1620 and beyond.",
    evidence:
      "Compare the portrait attributed to Hashim with Abu’l Hasan’s allegory of Jahangir defeating Ambar. Daulatabad Fort shows the terrain of a Nizam Shahi stronghold, and the tomb at Khuldabad places Ambar’s burial in a Deccani shrine landscape.",
    significance:
      "Ambar’s career connects Indian Ocean enslavement with the politics of the Deccan. The survival of Nizam Shahi rule after 1600 shows that losing the capital did not end the sultanate.",
    limits:
      "The dates 1600–1620 cover one phase of Ambar’s career. He died in 1626. Jahangir’s painted victory is imaginary. The separate Philadelphia portrait identifies its African sitter as Ambar only tentatively. Ambar’s rise to power was exceptional within a coercive system.",
    sources: ["ambar-eaton", "ambar-nizam-shahi", "ambar-met-deccan", "ambar", "ambar-daulatabad", "ambar-khuldabad"],
    locator: "Eaton, pp. 105–128. The Met catalogue, ‘Ahmadnagar and Berar’ and cat. 21.",
    related: ["chand-bibi-defence", "deccan-annexations"],
  },
  {
    id: "adi-granth-1604",
    title: "The Adi Granth: compilation and community",
    start: 1604,
    exact: true,
    civilization: "Sikh community",
    region: "Amritsar, Punjab",
    people: ["Guru Arjan", "Bhai Gurdas", "Baba Buddha"],
    theme: "Religion",
    diagram: "oral",
    description:
      "Guru Arjan, the fifth Sikh Guru, compiled the Adi Granth with Bhai Gurdas as scribe. In 1604 Guru Arjan installed the volume at Harmandir Sahib in Amritsar. The SGPC records Baba Buddha as its first granthi, entrusted with the scripture and its reading.",
    background:
      "Guru Arjan brought together his own compositions, hymns of the first four Sikh Gurus, and works by devotional poets known as Bhagats, including Kabir. The compilation was written in Gurmukhi script, and much of it was organised by raga, a melodic framework for singing.",
    consequence:
      "At Harmandir Sahib, congregations gathered to listen to the scripture being read and to hear its hymns sung as kirtan. The installation gave these practices a shared text and a central place of worship.",
    evidence:
      "Manuscript comparison traces Guru Arjan’s editorial work before 1604. The British Library’s Or. 2748 contains material dated c. 1660–75. Its illustrated folio shows how scribes transmitted the scripture in later decades.",
    significance:
      "The sequence of hymns helped guide communal singing, and copying carried the scripture to other congregations. The Adi Granth was an early stage in the history of the Guru Granth Sahib, which Sikhs recognise as their enduring Guru.",
    limits:
      "1604 dates the first installation of the Adi Granth. The British Library folio belongs to a later copy, and both gurdwara photographs show modern views. The scripture’s later history includes the addition of Guru Tegh Bahadur’s hymns.",
    sources: ["granth", "granth-arjan", "granth-compilation", "granth-or-2748"],
    locator: "Guru Arjan’s compilation and installation. British Library, Or. 2748.",
    related: ["nanak-kartarpur", "khalsa-1699"],
  },
  {
    id: "jahangir-court",
    title: "Jahangir: connoisseurship and the imperial image",
    start: 1605,
    end: 1627,
    exact: true,
    civilization: "Mughal",
    region: "Mughal court, northern India",
    people: ["Jahangir", "Mansur", "Abu’l Hasan"],
    theme: "Art",
    diagram: "oral",
    description:
      "Jahangir continued the imperial workshop tradition inherited from Akbar. His memoirs praise painters including Mansur and Abu’l Hasan. He claimed that he could recognise individual painters’ work even when several artists had contributed to the same image.",
    background:
      "Imperial albums brought together portraits, studies of animals and plants, and pieces of calligraphy. A folio could combine works made decades apart. Artists also placed the emperor in allegories that pictured the qualities he wished to claim as a ruler.",
    consequence:
      "A formal portrait, a court assembly and an allegory present different aspects of imperial authority. Mansur’s studies reflect another kind of patronage. Jahangir’s memoirs recount his observations of an unfamiliar diving bird and his instruction to Mansur to paint it.",
    evidence:
      "The Freer darbar shows the arrangement of a Mughal court audience. LACMA’s allegory portrays Jahangir triumphing over a personification of poverty. Mansur’s bird painting shares a leaf with an earlier work on the reverse, a pairing documented in The Met’s catalogue.",
    significance:
      "Jahangir cultivated a reputation for artistic judgement and curiosity about nature. Painters also helped him project an image of ordered court life, justice and generosity.",
    limits:
      "1605–1627 dates the reign. The memoirs give Jahangir’s own account of his judgement. Court scenes arrange rank for the viewer, and allegories express ideals about kingship. A painting, its border and the work on its reverse can have different dates.",
    sources: ["laterMughals", "jahangir-memoirs", "jahangir-album", "jahangir-birds"],
    locator: "Tuzuk-i-Jahangiri, vol. II, pp. 20–21. The Met, Shah Jahan Album.",
    related: ["hamzanama-workshop", "mansur-nilgai", "nur-jahan"],
  },
  {
    id: "nur-jahan",
    title: "Nur Jahan: political influence and imperial patronage",
    start: 1611,
    end: 1627,
    exact: true,
    civilization: "Mughal",
    region: "Mughal court, Agra and Lahore",
    people: ["Nur Jahan", "Jahangir", "Ladli Begum", "Shahryar"],
    theme: "Society",
    diagram: "seal",
    description:
      "Mehr-un-Nissa married Jahangir in 1611 and became known as Nur Jahan. She exercised authority through the imperial household and court. Orders survive in her name, and some gold and silver coins issued under Jahangir carry her title.",
    background:
      "Kinship, access to Jahangir and alliances among nobles gave Nur Jahan influence over court appointments and succession. Her daughter Ladli Begum married Jahangir’s son Shahryar, whose claim Nur Jahan later supported.",
    consequence:
      "Nur Jahan’s commissions included Serai Nurmahal on the Agra–Lahore route and her father’s tomb in Agra. After Jahangir died in 1627, Shahryar’s bid for the throne failed and Khurram succeeded as Shah Jahan. Nur Jahan’s influence at court diminished.",
    evidence:
      "A Patna rupee names Nur Jahan in its Persian legend and invokes Jahangir’s authority. The Serai Nurmahal inscriptions name her as the patron. The Cleveland painting, attributed to Bishandas, presents an idealised figure identified as Nur Jahan holding Jahangir’s portrait.",
    significance:
      "Nur Jahan exercised political authority through royal orders, court alliances and public commissions. Her case shows how the imperial household was involved in governing the Mughal Empire.",
    limits:
      "1611–1627 covers her marriage and political prominence during Jahangir’s reign. Coins, orders and inscriptions document specific acts and claims of authority. Her position was exceptional even among elite Mughal women.",
    sources: ["nur", "nur-household-power", "nur-succession", "nur-agra-rupee", "nur-serai-inscriptions", "nur-royal-orders"],
    locator: "Sarmaya, 2015.44.6. Serai Nurmahal’s foundation and completion inscriptions.",
    related: ["jahangir-court", "women-rural-work", "shah-jahan-court"],
  },
  {
    id: "mansur-nilgai",
    title: "Mansur’s nilgai: close observation in court painting",
    start: 1620,
    civilization: "Mughal painting workshops",
    region: "Mughal India",
    people: ["Mansur", "Jahangir", "Mir ‘Ali Haravi"],
    theme: "Art",
    diagram: "oral",
    description:
      "Around 1620, Mansur painted a male nilgai, a South Asian antelope also called the blue bull. The profile brings out the animal’s short horns, sloping back and coat. The Met notes the whorl of hair at the base of the neck.",
    background:
      "Jahangir encouraged close observation of animals and plants at his court. The Met suggests that Mansur probably observed this nilgai in the imperial zoological garden. The sparse ground in the painting draws attention to the animal’s form.",
    consequence:
      "The painting became part of the Shah Jahan Album. On the other side is Persian calligraphy written by Mir ‘Ali Haravi around 1540. The two sides show how Mughal album makers brought together painting and calligraphy from different generations.",
    evidence:
      "The painted verso and calligraphic recto share The Met’s accession 55.121.10.13. The catalogue identifies the recto’s text as a short Persian poem about lovesickness. A modern nilgai photograph and Mansur’s vulture study give readers two ways to compare his attention to form and texture.",
    significance:
      "Mansur’s study preserves individual details of the animal within a carefully composed portrait. Its pairing with calligraphy shows the value collectors placed on both kinds of work.",
    limits:
      "The painting is dated approximately. The garden is a probable setting for the observation. The painted background leaves the original circumstances of the encounter open.",
    sources: ["mansur", "jahangir-album", "mansur-album-catalogue", "mansur-vultures", "mansur-nilgai-species"],
    locator: "The Met, 55.121.10.13, both sides. The Emperors’ Album, catalogue entries 47–48.",
    related: ["jahangir-court", "shah-jahan-court"],
  },
  {
    id: "shah-jahan-court",
    title: "Shah Jahan: ceremony, portraiture and luxury arts",
    start: 1628,
    end: 1658,
    exact: true,
    civilization: "Mughal",
    region: "Agra and Delhi",
    people: ["Shah Jahan", "Payag", "Chitarman", "Hunhar"],
    theme: "Art",
    diagram: "beads",
    description:
      "Shah Jahan’s court used formal portraits and ceremonial audiences to display imperial rank. At a durbar, the placement of courtiers and the reception of visitors made the hierarchy visible.",
    background:
      "Court patronage brought together painters, jewellers, textile workers and stone carvers. A 1657 cup was carved from white nephrite jade for Shah Jahan. A contemporary floral carpet shows how weavers worked with silk and fine pashmina wool.",
    consequence:
      "Payag’s mounted emperor and Chitarman’s emperor on a terrace both use the halo, dress and ornament to project authority. Chitarman also shows Shah Jahan holding a jewelled pendant containing his own portrait.",
    evidence:
      "Hunhar’s c. 1645 durbar fragment shows Mughal courtiers, members of a Persian delegation and musicians above the gate. The people and animals face the missing page where the emperor would have received the envoy.",
    significance: "Portraits, diplomatic ceremony and luxury objects each made imperial authority visible in a different setting.",
    limits:
      "Court pictures present a formal image of imperial life. The painted portraits and the older work on the reverse of each album leaf have separate dates. The surviving durbar fragment gives a partial view of the ceremony.",
    sources: [
      "laterMughals",
      "shahPortrait",
      "shah-jahan-terrace",
      "shah-jahan-durbar",
      "shah-jahan-cup",
      "shah-jahan-carpet",
    ],
    locator: "Portrait folios, imperial durbar and the jade cup and carpet catalogue records",
    related: ["taj-mahal", "shahjahanabad", "mughal-succession-war"],
  },
  {
    id: "taj-mahal",
    title: "The Taj Mahal: memorial, garden and skilled labour",
    start: 1632,
    end: 1653,
    civilization: "Mughal",
    region: "Agra, Uttar Pradesh",
    people: ["Shah Jahan", "Mumtaz Mahal", "Amanat Khan"],
    theme: "Architecture",
    diagram: "water",
    description:
      "Shah Jahan commissioned the Taj Mahal in memory of Mumtaz Mahal, who died in 1631. The white marble mausoleum stands at the Yamuna end of a planned complex reached through a forecourt, the Great Gate and a four-part garden.",
    background:
      "UNESCO’s detailed account dates the main construction from 1632 to 1648, with associated works completed by 1653. Masons, stonecutters, carvers, inlayers, calligraphers and dome builders came from across the Mughal Empire and from Central Asia and Iran.",
    consequence:
      "The complex adapted the Mughal garden-tomb tradition to a riverfront site. Paths and water channels divide the garden into four quarters. On the terrace, a red sandstone mosque to the west and the corresponding guest house to the east frame the mausoleum.",
    evidence:
      "Carvers raised flowers in shallow relief, while inlayers set coloured stone into the marble surface. Inside the main tomb hall, Amanat Khan’s signed inscription on the south arch gives a date of 1638–39 and documents one specialist’s contribution.",
    significance: "Monumental patronage depended on coordinated labour and technical expertise.",
    limits:
      "The timeline gives UNESCO’s main building phases. Shah Jahan’s cenotaph was added in 1666. Modern photographs show the complex after later changes, and the gallery plan is a schematic overview. The signed inscription identifies a calligrapher and dates a specific piece of work.",
    sources: ["taj", "taj-architecture-koch", "taj-calligraphy"],
    locator: "UNESCO’s building dates, Koch’s site plan and dated inscription (figs. 4 and 19), and the official calligraphy account",
    related: ["humayun-garden-tomb", "shah-jahan-court"],
    research:
      "Add checked archival references for workshop organisation, payments and the sourcing of materials. Amanat Khan’s signed inscription already documents the calligrapher and one phase of work.",
  },
  {
    id: "shahjahanabad",
    title: "Shahjahanabad: a new capital and the Red Fort",
    start: 1638,
    end: 1648,
    civilization: "Mughal",
    region: "Shahjahanabad, Delhi",
    people: ["Shah Jahan", "Jahanara Begum"],
    theme: "Cities",
    diagram: "town",
    description:
      "Shah Jahan moved the Mughal court from Agra to his new capital, Shahjahanabad. The Red Fort stood at the eastern end of the city’s main axis, beside the Yamuna. ICOMOS dates the fort’s construction to 1639–1648.",
    background:
      "Beyond the Lahori Gate, the covered bazaar of Chhatta Chowk led inward toward the Diwan-i Am, the hall of public audience. Along the river side, the Nahr-i Behisht, or Stream of Paradise, carried water through the private palace pavilions.",
    consequence:
      "The fort’s pavilions and gardens influenced later design in northern India. Outside the walls, Chandni Chowk connected the palace to the wider city. Jahanara Begum patronised its market square, gardens and caravanserai.",
    evidence:
      "The 1857 city plan shows the palace beside the Yamuna and the older Salimgarh Fort, built in 1546. Samuel Bourne’s 1865–70 photograph shows Chandni Chowk after the British filled its canal. The Rijksmuseum identifies the raised strip in the street as the canal’s former course.",
    significance:
      "The route from the market street to the audience hall shows how the new capital linked trade, court ceremony and the imperial household.",
    limits:
      "The timeline covers the foundation and principal building phase. Salimgarh predates it, and Aurangzeb added the Moti Masjid in 1659–60. British demolitions and military construction after 1857 reshaped the fort. The river’s course also shifted east.",
    sources: [
      "redFort",
      "red-fort-icomos",
      "red-fort-layout",
      "shahjahanabad-chandni-chowk",
      "shahjahanabad-jahanara",
    ],
    locator: "Fort construction and later alterations, palace route and pavilions, and Chandni Chowk’s patronage and historical photograph",
    related: ["fatehpur-sikri", "shah-jahan-court", "nadir-delhi"],
    research:
      "Add dated records of neighbourhoods, artisans and market workers, and evidence for how water was distributed beyond the palace and Chandni Chowk.",
  },
  {
    id: "kalamkari-cover",
    title: "A seventeenth-century kalamkari: technology in cloth",
    start: 1640,
    end: 1650,
    civilization: "Indian textile workshops",
    region: "Golconda, Deccan (attributed), and Amber Palace near Jaipur (documented inventory)",
    people: [],
    theme: "Technology",
    diagram: "beads",
    description:
      "The Met dates this cotton rumal, or cover, to 1640–50 and attributes it to Golconda in the Deccan. Among its flowers, birds and animals are courtly figures in Persian and Indian dress.",
    background:
      "The design was made after the cotton was woven. Painters applied a mordant where a dye needed to bind to the fibres. A resist protected selected areas from a dye bath, preserving the cloth’s ground or a colour already applied.",
    consequence:
      "The same techniques could decorate small covers, large figural hangings and tent panels. These objects show how painters and dyers worked together to control fine lines, light areas and colour across different forms.",
    evidence:
      "The Met reads the cover’s Amber Palace storeroom notation as November–December 1673. That date records the cloth in an inventory decades after its estimated production. The gallery includes a photograph of the marked corner.",
    significance:
      "The cover preserves evidence of both textile making and palace collecting. Its materials tell us about workshop practice, and the inventory mark gives the object a later documented place and date.",
    limits:
      "The workshop, makers and original patron remain unidentified. The museum photographs show the design and the mark. Identifying the exact dyes and working sequence for this cover would require technical evidence specific to the object.",
    sources: ["kalamkari", "kalamkari-dye-research", "kalamkari-deccan-hanging", "kalamkari-qanat"],
    locator: "Rumal catalogue and Amber inventory date, dyeing research, and comparative Deccan textiles",
    related: ["textile-workshops", "women-rural-work"],
  },
  {
    id: "company-trading-networks",
    title: "European companies within Indian commercial networks",
    start: 1600,
    end: 1750,
    civilization: "Indian merchants and European companies",
    region: "Indian ports and textile-producing regions",
    people: ["Virji Vora", "Tapidas Parekh"],
    theme: "Trade",
    diagram: "network",
    description:
      "English and Dutch East India companies entered markets already served by Indian merchants and producers. At ports such as Surat they negotiated trading privileges with Indian authorities and relied on local merchants for goods, credit and access to inland markets.",
    background:
      "Masulipatnam on the Coromandel coast already traded across the Indian Ocean. Indian cloth continued to reach Asian buyers as exports to Europe grew. A company ‘factory’ was a trading station where agents lived, kept accounts and stored goods.",
    consequence:
      "In Surat, Tapidas Parekh arranged purchases, logistics and credit for the English company. Virji Vora lent money and traded with Europeans on his own account. Orders opened new markets for textile producers, while unequal bargaining could put pressure on weavers.",
    evidence:
      "A 1655 Company letter-book entry names Surat merchant Virji Vora. A painting of Surat, a view of the Dutch factory at Hooghly–Chinsurah and a plan of Madras show different trading settings. The Coromandel palampore was made for the Sri Lankan market.",
    significance:
      "Indian merchants supplied the capital, goods and connections that companies needed. They could work with the companies, bargain over terms and compete with them.",
    limits:
      "A fortified settlement shows local company power. Authority varied by port and remained subject to negotiation during this period. European paintings, maps and office records give a partial view of Indian commercial life.",
    sources: ["ports", "company-surat-merchants", "company-masulipatnam-shipping", "company-virji-vora-letter"],
    locator: "Nadri, pp. 125–150. British Library, IOR/E/3/84 f. 167v.",
    related: ["textile-workshops", "plassey-1757", "diwani-1765"],
  },
  {
    id: "mughal-succession-war",
    title: "The succession war: competing claims to the Mughal throne",
    start: 1657,
    end: 1659,
    exact: true,
    civilization: "Mughal and allied regional elites",
    region: "Northern and central India, Gujarat, the Deccan and Bengal",
    people: [
      "Dara Shikoh",
      "Aurangzeb",
      "Shah Shuja",
      "Murad Bakhsh",
      "Shah Jahan",
      "Jahanara Begum",
      "Jaswant Singh of Marwar",
    ],
    theme: "States",
    diagram: "network",
    description:
      "When Shah Jahan fell seriously ill in 1657, his four sons competed for the throne. The emperor favoured Dara Shikoh. Shah Shuja mobilised in Bengal, Murad Bakhsh in Gujarat and Aurangzeb in the Deccan.",
    background:
      "Aurangzeb and Murad joined forces. They defeated the imperial army led by Jaswant Singh and Qasim Khan at Dharmat in April 1658, then defeated Dara at Samugarh near Agra in May.",
    consequence:
      "Aurangzeb confined Shah Jahan, arrested Murad and took the throne in 1658. In 1659 he defeated Shuja at Khajwa and Dara near Ajmer at Deorai. Dara was captured and executed later that year.",
    evidence:
      "The brothers negotiated over a possible division of the empire. Jahanara Begum put forward a partition proposal on Shah Jahan’s behalf. Accounts of Dharmat also show that Rajput nobles and their followers made different choices about whom to support.",
    significance: "The war turned on regional power bases, support from nobles and negotiations within the imperial family. Aurangzeb’s victory kept the empire under one ruler.",
    limits:
      "The dates cover the main struggle. Shuja continued resisting after Khajwa and fled to Arakan in 1660. Murad remained a prisoner until his execution in 1661. The Samugarh drawing is a courtly portrayal whose details should be compared with written accounts.",
    sources: [
      "succession",
      "succession-princes",
      "succession-campaigns",
      "succession-samugarh-art",
      "succession-aurangzeb-portrait",
    ],
    locator: "Accounts of Dharmat, partition negotiations, the campaigns of 1658–59, and museum records for the portrait and battle drawing",
    related: ["shah-jahan-court", "aurangzeb-reign"],
  },
  {
    id: "aurangzeb-reign",
    title: "Aurangzeb: expansion and pressures on imperial rule",
    start: 1658,
    end: 1707,
    exact: true,
    civilization: "Mughal",
    region: "Northern India and the Deccan",
    people: ["Aurangzeb"],
    theme: "States",
    diagram: "network",
    description:
      "Aurangzeb ruled from 1658 to 1707. He annexed Bijapur in 1686 and Golconda in 1687, extending Mughal rule deep into the Deccan. Maratha resistance continued after Sambhaji’s execution in 1689.",
    background:
      "The mansab system tied official rank to military obligations. Many officers were paid through jagirs, assignments of revenue from specified areas. The late-reign campaigns increased the need to support troops and find dependable revenue in contested districts.",
    consequence:
      "Aurangzeb reimposed jizya on non-Muslim subjects in 1679 and ordered the destruction of particular temples, including Keshava Deva at Mathura in 1670. Other records show local grants and exemptions, so individual orders need to be read in context.",
    evidence:
      "In a Persian farman dated 27 June 1689, Aurangzeb directed Asad Khan to take precautions against Sambhaji’s supporters. A separate 1701 grant in the National Museum records a garden in Malwa and instructs local officials to refrain from taxing the recipients.",
    significance:
      "Conquest enlarged the empire and created new obligations. Historians debate how prolonged warfare, struggles over revenue assignments and decisions about provincial government weakened Mughal authority.",
    limits:
      "The reign ended with Aurangzeb’s death in 1707. The dynasty continued. A map shows approximate territorial reach, while a farman records an instruction. Local evidence is needed to see how much control officials exercised or whether they carried out a particular order.",
    sources: [
      "aurangzeb",
      "conquests",
      "aurangzeb-deccan-wars",
      "aurangzeb-imperial-crisis",
      "aurangzeb-jizya-research",
      "aurangzeb-temple-research",
      "aurangzeb-asad-khan-farman",
      "aurangzeb-malwa-grant",
    ],
    locator: "Deccan annexations and war, jagir and revenue debates, jizya and temple policy, and the 1689 and 1701 farmans",
    related: [
      "mughal-administration",
      "saraighat-1671",
      "deccan-annexations",
      "regional-successor-states",
    ],
    research:
      "Add checked translations and dated local records showing how officials implemented specific jizya, temple and revenue orders.",
  },
  {
    id: "saraighat-1671",
    title: "Saraighat: Ahom resistance on the Brahmaputra",
    start: 1667,
    end: 1671,
    exact: true,
    civilization: "Ahom kingdom",
    region: "Guwahati and the Brahmaputra, Assam",
    people: ["Lachit Borphukan", "Ram Singh", "Chakradhwaj Singha", "Udayaditya Singha"],
    theme: "States",
    diagram: "water",
    description:
      "Ahom forces recovered Guwahati in 1667 under Chakradhwaj Singha. Aurangzeb sent Raja Ram Singh I of Amber to recover it. In 1671, during Udayaditya Singha’s reign, forces led by Lachit Borphukan defeated the Mughal expedition on the Brahmaputra near Guwahati.",
    background:
      "Mir Jumla’s earlier Mughal expedition occupied the Ahom capital at Garhgaon in 1662. The renewed struggle over Guwahati included an Ahom defeat on land at Alaboi in 1669. The fighting at Saraighat in 1671 took place primarily on the river.",
    consequence:
      "The victory kept Guwahati in Ahom hands in 1671. The Mughals regained it in 1679, and the Ahoms retook it in 1682 under Gadadhar Singha.",
    evidence:
      "Historian S. K. Bhuyan draws on Assamese chronicles and other records to place the final fighting in the river reach between Kamakhya, Itakhuli and Aswakranta. The Kamrup district account describes the importance of boats and river terrain.",
    significance:
      "Control of the Brahmaputra at Guwahati mattered to both powers. The campaign shows how the Ahom kingdom defended that corridor and shaped the limits of Mughal expansion in northeastern India.",
    limits:
      "The 1667–1671 dates cover one campaign in a longer conflict. The chronicles support a broad location for the fighting. Exact vessel positions and widely repeated casualty totals remain uncertain. The gallery shows the river landscape, a later map and portrait, and Lachit’s burial mound.",
    sources: [
      "saraighat",
      "saraighat-bhuyan",
      "saraighat-ncert",
      "saraighat-gait",
      "saraighat-ram-singh-portrait",
      "saraighat-maidam",
    ],
    locator: "Guwahati recovery, Alaboi and Saraighat sequence",
    related: ["aurangzeb-reign", "regional-successor-states"],
  },
  {
    id: "shivaji-coronation",
    title: "Shivaji’s coronation and Maratha state formation",
    start: 1674,
    exact: true,
    civilization: "Maratha",
    region: "Raigad and the western Deccan",
    people: ["Shivaji", "Gaga Bhatt", "Henry Oxinden"],
    theme: "States",
    diagram: "seal",
    description:
      "On 6 June 1674, Shivaji was crowned Chhatrapati at Raigad. Gaga Bhatt, a scholar from Banaras, officiated. The ceremony formally asserted a Maratha kingship built through years of campaigning, negotiation and administration.",
    background:
      "Shivaji built his power in the western Deccan and the Konkan by gaining control of forts, organising mobile forces and strengthening coastal defences. In 1665 he ceded forts under the Treaty of Purandar. Within a few years his forces resumed hostilities with the Mughals and recovered several positions.",
    consequence:
      "Raigad served as the seat of government. Royal offices and revenue collection helped sustain the kingdom. Later Maratha rulers inherited and reshaped these institutions as their territory expanded.",
    evidence:
      "East India Company envoy Henry Oxinden described seeing Shivaji enthroned among his nobles and presenting a ring at court. Raigad’s surviving buildings give the account a physical setting. Gold hon coins carry royal names and titles in Nagari script.",
    significance:
      "The ceremony gave public form to a claim to sovereignty. Holding territory, collecting revenue and managing relations with neighbouring powers made that claim durable.",
    limits:
      "Oxinden describes the audience he attended. Reconstructing the full ritual requires other accounts. The surviving fort had multiple phases of use, the album portrait is later, and the photographed coin’s precise minting date is unverified. The later Maratha Empire covered more territory than Shivaji’s kingdom.",
    sources: [
      "shivaji",
      "shivaji-sarkar",
      "shivaji-oxinden",
      "shivaji-raigad",
      "shivaji-raigad-unesco",
      "shivaji-hon-csmvs",
    ],
    locator: "Raigad in 1674, Oxinden’s account of the court and Maratha coinage",
    related: ["maratha-fort-networks", "maratha-expansion", "aurangzeb-reign"],
  },
  {
    id: "tegh-bahadur-1675",
    title: "Guru Tegh Bahadur’s execution and Sikh memory",
    start: 1675,
    exact: true,
    civilization: "Sikh community",
    region: "Delhi and Punjab",
    people: ["Guru Tegh Bahadur", "Aurangzeb", "Guru Gobind Singh", "Bhai Jaita", "Lakhi Shah"],
    theme: "Religion",
    diagram: "pillar",
    description:
      "Mughal authorities executed Guru Tegh Bahadur, the ninth Sikh Guru, in Delhi in 1675 during Aurangzeb’s reign. Sikh tradition remembers him as a martyr who defended the right of others to practise their faith, including Kashmiri Pandits who sought his help.",
    background:
      "Guru Tegh Bahadur led Sikh congregations from 1664 to 1675. A surviving hukamnama, or written directive, to the congregation at Benares (Varanasi) acknowledges its offerings and asks it to assist Bhai Kalyan Das. His hymns were later included in the Guru Granth Sahib.",
    consequence:
      "His son succeeded him as Guru Gobind Singh. Sikh tradition remembers Lakhi Shah for arranging the cremation of the Guru’s body in Delhi and Bhai Jaita for carrying his head to Anandpur Sahib. Gurdwaras commemorate these sites.",
    evidence:
      "Sis Ganj Sahib in Chandni Chowk commemorates the execution site, while Rakab Ganj Sahib marks the place associated with the cremation of his body. A separate Sis Ganj Sahib at Anandpur commemorates the cremation of his head.",
    significance:
      "The martyrdom became central to Sikh teachings about courage and freedom of conscience. The shrines connect that memory to particular places in Delhi and Punjab.",
    limits:
      "The execution in Delhi in 1675 is well established. Accounts differ on the authorities’ motives and the sequence leading to it. The gallery’s shrine photographs and later portrait document remembrance. The hukamnama concerns the Guru’s relationship with a congregation during his lifetime.",
    sources: [
      "tegh",
      "tegh-pashaura-singh",
      "tegh-historiography",
      "tegh-shrines-delhi",
      "tegh-sis-ganj-delhi-heritage",
      "tegh-shrine-anandpur",
      "tegh-hukamnama",
      "tegh-portrait",
    ],
    locator: "Delhi, 1675, and commemoration in Delhi and Anandpur Sahib",
    related: ["adi-granth-1604", "khalsa-1699", "aurangzeb-reign"],
  },
  {
    id: "maratha-fort-networks",
    title: "Maratha forts: terrain, defence and coastal connections",
    start: 1680,
    end: 1760,
    civilization: "Maratha",
    region: "Sahyadri ranges, Konkan coast and peninsular India",
    people: ["Shivaji", "Rajaram", "Kanhoji Angre", "Tulaji Angre", "Balaji Bajirao"],
    theme: "Technology",
    diagram: "network",
    description:
      "Maratha rulers built, adapted and reused forts across the Sahyadri hills and the Konkan coast. Hill forts supported government and inland defence. Coastal and island forts housed naval forces and helped regulate maritime trade.",
    background:
      "Raigad was Shivaji’s hilltop capital, and he began building Sindhudurg on an island near Malvan in 1664. During the Mughal offensive of 1689, Rajaram established his court at the older hill fortress of Gingee in present-day Tamil Nadu. Mughal forces captured Gingee in 1698.",
    consequence:
      "In the eighteenth century, Kanhoji Angre and his successors used coastal bases to assert authority over shipping. In 1755, Peshwa Balaji Bajirao allied with the English East India Company against Tulaji Angre at Suvarnadurg. In 1756 the allies took Vijaydurg, which the Company later handed over to the Peshwa.",
    evidence:
      "Compare Raigad’s cliffs and Gingee’s fortified hills with the sea-facing walls of Sindhudurg. UNESCO’s component maps locate the sites. Pierre-Charles Canot’s print of the 1755 attack on Suvarnadurg shows how the campaign was represented to a British audience.",
    significance:
      "The sites show how Maratha rulers maintained seats of government, moved power across regions and contested authority over trade along the Konkan coast.",
    limits:
      "1680–1760 is a viewing window. The forts have earlier and later building phases. The 2025 World Heritage inscription groups twelve surviving sites across this longer history, and the print offers one perspective on a particular campaign.",
    sources: [
      "forts",
      "maratha-forts-surveys",
      "maratha-forts-map",
      "maratha-forts-sindhudurg",
      "maratha-forts-gingee",
      "maratha-forts-navy",
      "maratha-forts-ratnagiri",
      "maratha-forts-canot",
    ],
    locator: "Raigad, Sindhudurg, Gingee and the 1755 Suvarnadurg campaign",
    related: ["shivaji-coronation", "maratha-expansion"],
  },
  {
    id: "deccan-annexations",
    title: "Bijapur and Golconda: annexation without an end to war",
    start: 1686,
    end: 1687,
    exact: true,
    civilization: "Mughal and Deccan states",
    region: "Bijapur and Golconda, Deccan",
    people: ["Aurangzeb", "Sikandar Adil Shah", "Abul Hasan Qutb Shah", "Sambhaji", "Rajaram"],
    theme: "States",
    diagram: "town",
    description:
      "Sikandar Adil Shah surrendered Bijapur to Aurangzeb’s forces in 1686. Golconda fell after a prolonged siege in 1687, and its last ruler, Abul Hasan Qutb Shah, was sent to captivity at Daulatabad. The annexations ended the independence of the Adil Shahi and Qutb Shahi states.",
    background:
      "The Mughals had long alternated between treaties and military pressure in the Deccan. In the 1680s, Aurangzeb pressed Bijapur to support his campaign against Sambhaji. Bijapur and Golconda pursued their own alliances, and Mughal pressure shifted to outright annexation.",
    consequence:
      "Mughal officials had to secure districts and collect revenue while the war continued. After Sambhaji’s execution in 1689, Rajaram established his court at Gingee and Maratha commanders continued to fight in the Deccan. Aurangzeb remained in the region until his death in 1707.",
    evidence:
      "The House of Bijapur portrays Sikandar in a dynastic assembly, while the portrait of Abul Hasan shows how Golconda represented its last sultan. Surviving architecture at both sites anchors those paintings in place. Provincial records studied by John F. Richards help trace the work of governing after conquest.",
    significance:
      "Taking the capitals gave the Mughals new provinces. Holding those provinces required garrisons, cooperation from local officials, and a steady flow of revenue during a continuing war.",
    limits:
      "1686–1687 dates the two annexations. Mughal control varied across the Deccan afterward. The paintings document claims to royal authority, and the modern photographs show surviving buildings after centuries of change. Accounts of the sieges provide a different kind of evidence.",
    sources: [
      "conquests",
      "deccan-annexations-ignou",
      "deccan-annexations-karnatik",
      "aurangzeb-deccan-wars",
      "aurangzeb-imperial-crisis",
      "deccan-annexations-gagan-mahal",
      "deccan-annexations-house-bijapur",
      "deccan-annexations-abul-hasan",
    ],
    locator: "Bijapur in 1686, Golconda in 1687, and the continuing Deccan wars",
    related: ["deccan-sultanate-cultures", "malik-ambar", "aurangzeb-reign", "maratha-fort-networks"],
  },
  {
    id: "khalsa-1699",
    title: "The Khalsa: a new form of Sikh collective identity",
    start: 1699,
    exact: true,
    civilization: "Sikh community",
    region: "Anandpur Sahib, Punjab",
    people: [
      "Guru Gobind Singh",
      "Bhai Daya Singh",
      "Bhai Dharam Singh",
      "Bhai Himmat Singh",
      "Bhai Mohkam Singh",
      "Bhai Sahib Singh",
    ],
    theme: "Religion",
    diagram: "oral",
    description:
      "At Vaisakhi in 1699, Guru Gobind Singh founded the Khalsa at Anandpur. Sikh tradition names the first five initiates, the Panj Piare or Five Beloved, as Bhai Daya Singh, Bhai Dharam Singh, Bhai Himmat Singh, Bhai Mohkam Singh and Bhai Sahib Singh.",
    background:
      "The Khalsa took shape within an established network of Sikh congregations. The SGPC account describes the Guru calling on congregations to approach him directly and initiating the Five with amrit in a rite known as khande di pahul. Sikh tradition holds that the Guru then received initiation from them.",
    consequence:
      "In 1708 Guru Gobind Singh commissioned Banda Singh Bahadur to lead the Khalsa in Punjab. Over the eighteenth century, Sikh leaders and communities shaped new institutions, including the regional Sikh groupings known as misls.",
    evidence:
      "A 1708 hukamnama, or directive, to the Varanasi congregation uses the language of the Khalsa. A woodblock print published in 1875 shows how Sikh artists later pictured the initiation at Anandpur. Takht Sri Kesgarh Sahib commemorates the founding site.",
    significance:
      "Initiation established a shared discipline and affirmed equality across caste and regional backgrounds. The Sikh Rehat Maryada describes the Five Ks observed by initiated Sikhs today. These are kesh (uncut hair), kangha (comb), kara (steel bracelet), kirpan (sheathed sword), and kachhera (a prescribed undergarment).",
    limits:
      "Vaisakhi 1699 dates the founding of the Khalsa within an older Sikh community. Accounts differ on details of the first gathering and on when particular practices took their present form. The directive, the print, and the shrine photograph each come from a different period.",
    sources: [
      "khalsa",
      "khalsa-grewal-baisakhi",
      "khalsa-fenech",
      "khalsa-dhavan",
      "khalsa-banda",
      "khalsa-hukamnama",
      "khalsa-kesgarh",
      "khalsa-rehat-maryada",
    ],
    locator: "Vaisakhi 1699, Anandpur Sahib, early correspondence and later remembrance",
    related: ["nanak-kartarpur", "adi-granth-1604", "tegh-bahadur-1675"],
  },
  {
    id: "chand-bibi-memory",
    title: "Remembering Chand Bibi in Deccani painting",
    start: 1700,
    civilization: "Deccani painting traditions",
    region: "Deccan, India",
    people: ["Chand Bibi"],
    theme: "Art",
    diagram: "oral",
    description:
      "Around 1700, a Deccani painter pictured Chand Bibi riding out to hawk with attendants. Other eighteenth-century artists also portrayed her on horseback, sometimes playing polo. Together the works show how a sixteenth-century regent became a recurring subject of painting.",
    background:
      "Chand Bibi held regencies in Bijapur and Ahmadnagar and led the defence of Ahmadnagar during the Mughal siege that began in 1595. The paintings postdate her lifetime and recast her through courtly pursuits usually associated with princes and sultans.",
    consequence:
      "Later artists repeated the figure of the mounted queen while varying the landscape, attendants and activity. Art historian Deborah Hutton connects that repetition to the way Chand Bibi was remembered and to the circulation of popular subjects among collectors.",
    evidence:
      "In The Met’s painting a ceremonial sunshade marks her rank, and the museum reads the red henna on the horse as a possible reference to bravery in battle. The separate hawking portrait pairs her with a hound. The National Museum’s polo scene sets mounted women against a broad green field.",
    significance:
      "The paintings made a woman’s authority visible through the imagery of horsemanship, hunting and sport. Their choices help explain which aspects of Chand Bibi’s public image endured.",
    limits:
      "Around 1700 dates The Met’s painting. The two companion works have their own eighteenth-century catalogue dates. They show how later artists represented Chand Bibi. Accounts of the siege and regencies come from different sources.",
    sources: [
      "bibi",
      "chand-bibi-polo",
      "chand-bibi-hawking-album",
      "chand-bibi-hutton",
      "chand-bibi-met-context",
      "chandBibiWaheed",
    ],
    locator: "Met 1999.403, National Museum 63.1378 and an eighteenth-century Deccani album painting",
    related: ["chand-bibi-defence", "deccan-sultanate-cultures"],
  },
  {
    id: "regional-successor-states",
    title: "After 1707: authority shifts toward the regions",
    start: 1707,
    end: 1761,
    civilization: "Regional Indian states",
    region: "Bengal, Awadh, Hyderabad and other regions",
    people: ["Aurangzeb", "Muhammad Shah", "Saadat Khan", "Alivardi Khan"],
    theme: "States",
    diagram: "network",
    description:
      "Aurangzeb’s death in 1707 set off a succession struggle. Over the following decades, governors in Bengal, Awadh and the Deccan gained greater control over revenue, appointments and troops while continuing to operate within an imperial system of titles and offices.",
    background:
      "Regional rulers relied on arrangements with landholders, bankers and military commanders. Bengal, Awadh and Hyderabad developed out of Mughal provinces. Maratha expansion and the growth of Sikh power followed different paths.",
    consequence:
      "Regional powers also competed with one another. In 1751, after years of Maratha raids, Alivardi Khan reached a settlement with the Bhonsles that brought much of coastal Odisha under Maratha control.",
    evidence:
      "A painting from around 1730 shows Saadat Khan, governor of Awadh, among Muhammad Shah’s courtiers. A silver rupee attributed to the Murshidabad mint carries the dating formula of a later Mughal reign. Court attendance and coin legends offer different clues to how regional rulers maintained imperial ties.",
    significance:
      "The Mughal emperor’s authority to confer titles and offices remained valuable as political and fiscal power moved toward the regions. Cultural ties endured too. Nidha Mal took his Delhi court training to Lucknow, where he continued working in a Mughal style.",
    limits:
      "1707 marks a succession crisis within the continuing Mughal dynasty. The pace of change varied by region. A court scene or coin legend alone cannot establish who collected taxes, commanded troops or controlled a given territory.",
    sources: [
      "regional",
      "regional-ramusack",
      "regional-abbott",
      "regional-odisha",
      "regional-court-painting",
    ],
    locator: "NCERT chapter 8; Ramusack, chapter 2; Abbott on imperial recognition; Odisha Review on the 1751 settlement",
    related: ["provincial-courts", "maratha-expansion", "nadir-delhi"],
  },
  {
    id: "provincial-courts",
    title: "Bengal, Awadh and Hyderabad: provincial states take shape",
    start: 1710,
    end: 1740,
    civilization: "Mughal successor states",
    region: "Bengal, Awadh and Hyderabad",
    people: ["Murshid Quli Khan", "Saadat Khan", "Asaf Jah I", "Safdar Jang"],
    theme: "Economy",
    diagram: "coin",
    description:
      "Three Mughal provincial offices became bases for regional rule. Murshid Quli Khan became governor of Bengal in 1717, Saadat Khan took office in Awadh in 1722, and Nizam-ul-Mulk Asaf Jah I secured control of the Deccan in 1724.",
    background:
      "Murshid Quli Khan shifted Bengal’s capital from Dhaka to Murshidabad and reorganised land-revenue collection. In Awadh, Saadat Khan made agreements with some zamindars and pressed others for higher payments. Asaf Jah I ruled his Deccan territories from Aurangabad.",
    consequence:
      "Revenue contractors and bankers such as the Jagat Seths became influential in Bengal. In Awadh, Saadat Khan’s nephew and son-in-law Safdar Jang succeeded him in 1739 and sought imperial confirmation of the governorship.",
    evidence:
      "A Persian inscription at Katra Masjid dates the building to 1137 AH (1724–25 CE), anchoring Murshid Quli Khan’s patronage in the new capital. The later portraits of Saadat Khan and Asaf Jah I show how the two founders were remembered.",
    significance:
      "These rulers adapted Mughal offices and revenue practices to build regional power. An imperial title could still carry weight even when provincial rulers increasingly controlled appointments, taxation and troops.",
    limits:
      "The 1710–1740 window compares three different trajectories. Hyderabad names the state that developed from the Deccan governorship. The city of Hyderabad became its capital in 1763, after Asaf Jah I’s reign.",
    sources: [
      "successor",
      "provincial-administration",
      "provincial-murshid-quli",
      "provincial-katra",
      "provincial-awadh",
      "provincial-faruqui",
      "provincial-deccan-court",
    ],
    locator: "IGNOU unit 22 on provincial administration, the Katra inscription and studies of the Awadh and Deccan courts",
    related: ["regional-successor-states", "plassey-1757", "buxar-1764"],
  },
  {
    id: "maratha-expansion",
    title: "Maratha expansion under the Peshwas",
    start: 1720,
    end: 1761,
    civilization: "Maratha",
    region: "Deccan, western, central and northern India",
    people: ["Shahu", "Baji Rao I", "Chimaji Appa", "Balaji Baji Rao"],
    theme: "States",
    diagram: "network",
    description:
      "Shahu appointed Baji Rao I as Peshwa in 1720. From their western Deccan base, Maratha forces campaigned in Malwa, Gujarat and Bundelkhand. Baji Rao raided Delhi in 1737, and his brother Chimaji Appa took the Portuguese fort at Vasai in 1739.",
    background:
      "Pune became a centre of Peshwa power. Campaigns also pursued revenue claims such as chauth, commonly a quarter of assessed land revenue, and sardeshmukhi, a further levy. In Malwa, taxation and administration developed gradually through arrangements with local power holders.",
    consequence:
      "Shahu appointed Baji Rao’s son Balaji Baji Rao, known as Nanasaheb, in 1740. Maratha forces reached Lahore in 1758, while houses such as the Holkars, Shindes, Gaekwads and Bhonsles built their own regional bases. Defeat at Panipat in 1761 checked the northern expansion.",
    evidence:
      "In a 1739 letter to Chimaji Appa, Baji Rao discussed the unfinished campaign at Vasai and requested reinforcements in response to Nadir Shah’s invasion. The letter records his priorities while campaigns were unfolding. Vasai itself is shown in a print published around 1820.",
    significance:
      "Maratha expansion brought together campaigning, diplomacy and revenue collection. The Peshwas depended on regional commanders whose authority and interests could diverge from Pune’s.",
    limits:
      "The 1720–1761 window ends at Panipat. Maratha institutions and political activity continued beyond it. A campaign’s reach, a claim to tribute and routine administration each describe a different kind of control.",
    sources: [
      "regional",
      "maratha-gordon-expansion",
      "maratha-gordon-administration",
      "maratha-gordon-malwa",
      "maratha-expansion-daftar",
      "maratha-expansion-vasai",
      "maratha-expansion-punjab",
    ],
    locator: "Gordon, chapters 5–6 and the Malwa study. Peshwa Daftar, vol. 15, letter no. 71. Vasai heritage by-laws, section 3.3.",
    related: ["shivaji-coronation", "maratha-fort-networks", "panipat-1761"],
  },
  {
    id: "jaipur-1727",
    title: "Jaipur: a planned commercial capital",
    start: 1727,
    exact: true,
    civilization: "Kachhwaha Rajput state",
    region: "Jaipur, Rajasthan",
    people: ["Sawai Jai Singh II"],
    theme: "Cities",
    diagram: "town",
    description:
      "Sawai Jai Singh II founded Jaipur in 1727 as the new Kachhwaha capital, succeeding Amber. The new site on the plain allowed broad market streets and planned neighbourhoods. Vidyadhar Bhattacharya advised on the design.",
    background:
      "Main streets divided the walled city into sectors called chowkris. Large public squares called chaupars formed at major junctions. Each sector contained smaller lanes and courtyard houses, and the layout adapted to local terrain.",
    consequence:
      "The state built shops, houses and temples along the main streets and encouraged merchants to settle. Consistent shopfronts gave the bazaars a recognisable street form. Johri Bazaar became one of the city’s principal market streets.",
    evidence:
      "The 1914 Baedeker plan shows the grid, named quarters and the palace precinct. A 1907 stereograph looks down Johri Bazaar. Read the two together to see how a broad avenue served both trade and movement.",
    significance:
      "Jaipur shows how a regional court could organise a capital around commerce. Its planned streets brought royal buildings, markets, workshops, temples and housing into the same urban system.",
    limits:
      "1727 dates the foundation. The map and street photograph record a city that had developed over nearly two centuries. Hawa Mahal was built in 1799, and the surviving bazaar façades reflect several phases of construction.",
    sources: ["jaipur", "jaipur-icomos", "jaipur-street-pattern", "jaipur-baedeker", "jaipur-hawa-mahal"],
    locator: "ICOMOS evaluation, city plan and trading purpose. Compare the 1914 plan with the 1907 stereograph.",
    related: ["jaipur-observatory", "regional-successor-states"],
  },
  {
    id: "jaipur-observatory",
    title: "Jantar Mantar: astronomy built in stone",
    start: 1734,
    exact: true,
    civilization: "Jaipur court and astronomical scholars",
    region: "Jaipur, Rajasthan",
    people: ["Sawai Jai Singh II"],
    theme: "Science",
    diagram: "weights",
    description:
      "In the mid-1730s, Jai Singh II’s Jaipur observatory used monumental instruments to track the Sun and measure the positions of celestial bodies.",
    background:
      "The Samrat Yantra reads local solar time from a shadow. The Jai Prakash maps celestial positions onto two complementary bowls. The Rama Yantra measures height and direction in the sky using a central post and graduated surfaces.",
    consequence:
      "Astronomers used repeated observations to update astronomical tables, forecast eclipses and establish Jaipur’s local time.",
    evidence:
      "The surviving instruments show how astronomical measurements were built into architecture. At the Jai Prakash Yantra, gaps in each bowl let observers enter, and each bowl supplies the measuring surfaces missing from the other.",
    significance:
      "Scientific work depended on patronage, calculation, construction and repeated observation.",
    limits:
      "Rajasthan Tourism gives 1734 as the completion date. ICOMOS places peak construction around 1734–35 and records work continuing until 1738. Later restorations replaced some graduated surfaces with marble.",
    sources: [
      "astronomy",
      "astronomyDate",
      "astronomyIcomos",
      "astronomySamrat",
      "astronomyJaiPrakash",
      "astronomyRama",
    ],
    locator: "ICOMOS evaluation, pp. 107–110; Barry Perlus’s instrument guides",
    related: ["jaipur-1727", "aryabhata-499", "brahmagupta-628"],
  },
  {
    id: "nadir-delhi",
    title: "1739: invasion, Karnal and the sack of Delhi",
    start: 1739,
    exact: true,
    civilization: "Mughal India",
    region: "Karnal and Delhi",
    people: ["Nadir Shah", "Muhammad Shah"],
    theme: "States",
    diagram: "network",
    description:
      "Nadir Shah defeated Muhammad Shah’s Mughal army at Karnal in February 1739. His forces then occupied Delhi, and on 22 March he ordered a massacre that killed thousands of residents.",
    background:
      "Nadir’s army crossed the Indus and advanced through Lahore and Sirhind towards Karnal. After the Mughal defeat, Muhammad Shah accompanied Nadir to Delhi.",
    consequence:
      "Nadir seized much of the imperial treasury, including the Peacock Throne and the Koh-i-Noor diamond. He restored Muhammad Shah to the throne before leaving Delhi in May.",
    evidence:
      "Anand Ram Mukhlis’s Tazkira records the occupation from a Mughal Indian perspective. The Met identifies the subject of its portrait of Muzaffar Ali Khan as the governor of Ajmer, who died at Karnal.",
    significance:
      "The loss of people, wealth and military prestige weakened Delhi’s ability to enforce its authority as regional powers were already gaining autonomy.",
    limits:
      "Accounts give different figures for deaths and the value of the loot. Fraser’s 1742 map supplies regional geography, while the sequence of the march comes from written accounts.",
    sources: ["nadir", "nadir-tucker", "nadir-mukhlis", "nadir-fraser", "nadir-muzaffar"],
    locator: "Iranica on the invasion; Mukhlis, Tazkira, pp. 76–98; Fraser’s 1742 foldout; Met object 2009.317",
    related: ["shahjahanabad", "regional-successor-states"],
  },
  {
    id: "colachel-1741",
    title: "Colachel: Travancore defeats Dutch forces",
    start: 1741,
    exact: true,
    civilization: "Travancore",
    region: "Colachel, present-day Tamil Nadu; southern Travancore",
    people: ["Marthanda Varma", "Eustachius de Lannoy"],
    theme: "States",
    diagram: "water",
    description:
      "In August 1741, Marthanda Varma’s forces forced a Dutch East India Company (VOC) garrison to surrender at Colachel after a siege. Monsoon conditions and shortages hampered the garrison’s resupply by sea.",
    background:
      "Travancore expanded from Venad into neighbouring territories. When Marthanda Varma moved against a Dutch ally, the VOC intervened to protect its regional alliances and access to the pepper trade.",
    consequence:
      "Colachel weakened the VOC’s military position. Travancore and the Company later negotiated terms, including the 1753 agreement at Mavelikkara. Eustachius de Lannoy left VOC service during the campaign and later commanded Travancore’s Udayagiri Fort.",
    evidence:
      "Historian Mark de Lannoy cites a weaver named Rengas’s account of Colachel’s capture preserved in the VOC archives. The victory pillar shows how the event is commemorated in the town today.",
    significance:
      "Travancore used military force and diplomacy to strengthen its position on a coast where Indian rulers and European companies competed for trade.",
    limits:
      "Accounts give different dates for the surrender. Dutch commercial activity continued after the defeat.",
    sources: ["travancore", "colachel-campaign", "colachel-mavelikkara", "colachel-udayagiri"],
    locator: "Mark de Lannoy, pp. 147–150, including the VOC reference to Rengas’s account; Alexander on the 1753 treaty",
    related: ["company-trading-networks", "regional-successor-states"],
  },
  {
    id: "plassey-1757",
    title: "Plassey: Company intervention in Bengal’s politics",
    start: 1757,
    exact: true,
    civilization: "Bengal and the East India Company",
    region: "Palashi (Plassey), on the Bhagirathi River, present-day West Bengal",
    people: ["Siraj ud-Daulah", "Robert Clive", "Mir Jafar"],
    theme: "States",
    diagram: "network",
    description:
      "On 23 June 1757, the East India Company defeated Nawab Siraj ud-Daulah at Palashi. Mir Mardan and Mohanlal fought for the nawab, while forces under Mir Jafar and other commanders stood aside.",
    background:
      "Disputes over Company trade privileges and fortifications helped drive the fighting around Calcutta. Company officials then negotiated secretly with Mir Jafar and other figures at the Bengal court to replace Siraj.",
    consequence:
      "Mir Jafar became nawab with Company backing. The agreement promised compensation for losses in Calcutta, rights over land south of the city and restrictions on French commercial activity.",
    evidence:
      "The printed treaty preserves the terms of the political bargain. A London Magazine plan and Francis Hayman’s painting show how British audiences encountered the story after the battle.",
    significance:
      "The Company used a military victory and a court alliance to influence who governed Bengal and to secure financial and territorial concessions.",
    limits:
      "The nawab’s government continued after Plassey. The Company’s acquisition of the Diwani, or revenue rights, followed separately in 1765.",
    sources: ["company", "plassey-palashi", "plassey-treaty", "plassey-hayman"],
    locator: "Banglapedia on the battle and negotiations; treaty articles II–XI, printed p. 7; National Portrait Gallery NPG 5263",
    related: ["company-trading-networks", "provincial-courts", "buxar-1764"],
  },
  {
    id: "panipat-1761",
    title: "Third Panipat: a major Maratha defeat",
    start: 1761,
    exact: true,
    civilization: "Maratha and north Indian powers",
    region: "Panipat, Haryana",
    people: ["Ahmad Shah Abdali", "Sadashivrao Bhau", "Vishwasrao", "Najib ud-Daula", "Shuja ud-Daula"],
    theme: "States",
    diagram: "network",
    description:
      "On 14 January 1761, Ahmad Shah Durrani, also known as Abdali, defeated the Maratha army led by Sadashivrao Bhau at Panipat. Durrani’s coalition included the Rohilla leader Najib ud-Daula and Shuja ud-Daula, the nawab of Awadh.",
    background:
      "Maratha forces took Delhi and captured the supply post at Kunjpura in 1760. Durrani crossed the Yamuna and blocked the Maratha camp’s access to supplies. After weeks near Panipat, the Marathas came out to fight amid severe shortages.",
    consequence:
      "Sadashivrao Bhau and Vishwasrao, the peshwa’s son, were killed. The defeat disrupted Maratha leadership and weakened its hold on revenue and territory, followed by a recovery over the next decade.",
    evidence:
      "Kashi Raj Pandit, who served Shuja ud-Daula, described the shortages and the decision to leave camp. A Faizabad-style drawing made around 1770 gives a separate visual interpretation.",
    significance:
      "The outcome shows how regional alliances and access to food and reinforcements shaped a campaign far from the Maratha army’s home base.",
    limits:
      "Accounts disagree on casualties. The drawing and Kala Amb memorial reflect how the battle was represented and remembered. The later expansion of Company rule followed a separate course.",
    sources: ["panipat", "panipat-third", "panipat-kashi-raj", "panipat-campaign", "panipat-recovery", "panipat-kala-amb"],
    locator: "Panipat District; Kashi Raj Pandit, pp. 17–35; Gordon, chapter 7",
    related: ["maratha-expansion", "plassey-1757"],
  },
  {
    id: "buxar-1764",
    title: "Buxar: a coalition defeated by the Company",
    start: 1764,
    exact: true,
    civilization: "Bengal, Awadh and Mughal authority",
    region: "Buxar, Bihar",
    people: ["Mir Qasim", "Shuja ud-Daulah", "Shah Alam II", "Hector Munro"],
    theme: "States",
    diagram: "network",
    description:
      "In October 1764, East India Company troops under Hector Munro defeated the coalition formed by Mir Qasim, Shuja ud-Daulah of Awadh and Mughal emperor Shah Alam II at Buxar on the Ganges.",
    background:
      "Mir Qasim moved his capital to Munger and challenged Company officials’ use of duty-free passes for private trade. He abolished inland duties for all merchants. Fighting escalated in 1763, and he sought allies after losing Bengal.",
    consequence:
      "The victory strengthened the Company’s position in negotiations. On 16 August 1765, Shuja ud-Daulah, Bengal nawab Najm ud-Daulah and the Company concluded a peace treaty at Allahabad.",
    evidence:
      "The British Library catalogues a battle plan and description in the Champion papers. De Cosson’s later map shows Buxar’s river setting. The printed Allahabad treaty identifies the parties to the peace.",
    significance:
      "A conflict over trade and authority in Bengal became a confrontation involving Awadh and the Mughal emperor, with consequences for who could collect revenue across the region.",
    limits:
      "Sources give both 22 and 23 October for the battle. The 1765 peace treaty and the emperor’s separate grant of revenue rights followed the fighting.",
    sources: [
      "company",
      "buxar",
      "buxar-mir-qasim",
      "buxar-banglapedia",
      "buxar-champion",
      "buxar-allahabad",
    ],
    locator: "Banglapedia on Mir Qasim; British Library IOR/H/198, p. 97 and pp. 99–107; treaty No. XXI, printed p. 50",
    related: ["plassey-1757", "diwani-1765"],
  },
  {
    id: "diwani-1765",
    title: "1765: revenue rights and the transition to Company rule",
    start: 1765,
    exact: true,
    civilization: "Mughal authority and East India Company",
    region: "Bengal, Bihar and Orissa (historical revenue designation)",
    people: ["Shah Alam II", "Robert Clive"],
    theme: "Economy",
    diagram: "seal",
    description:
      "On 12 August 1765 at Allahabad, Mughal emperor Shah Alam II appointed the East India Company diwan of Bengal, Bihar and Orissa. The office gave the Company authority over revenue administration.",
    background:
      "After Buxar, Robert Clive negotiated with Shah Alam II. The settlement gave the emperor a claim to an annual payment of 26 lakh rupees and gave the Company access to provincial revenues.",
    consequence:
      "The Company could use revenue to buy goods for export and finance its administration and military. It initially worked through Indian deputies while the nawab’s government retained the nizamat, or civil administration. The Company took direct charge of revenue administration in 1772.",
    evidence:
      "The National Archives of India catalogues an English copy of the farman. A printed English version names the Company as diwan. Benjamin West’s painting shows how a later British commission commemorated the grant.",
    significance:
      "Tax revenue gave the Company a new source of money for trade and military power. That change tied its commercial interests to the administration of land and revenue.",
    limits:
      "Bengal, Bihar and Orissa are historical revenue designations. The grant described legal authority, while actual control varied across the region.",
    sources: ["diwani", "diwani-banglapedia", "diwani-farman-print", "diwani-singh"],
    locator: "Farmans Nos. XVII–XIX, printed pp. 45–48; National Archives Home Public Consultations, 9 September 1765, No. 2",
    related: ["buxar-1764", "agrarian-production"],
  },
  {
    id: "panipat-1556",
    title: "Second Panipat: Hemu and the contested succession",
    start: 1556,
    exact: true,
    civilization: "Mughal and Sur successor powers",
    region: "Delhi and Panipat, Haryana",
    people: ["Hemu", "Akbar", "Bairam Khan", "Adil Shah Sur"],
    theme: "States",
    diagram: "network",
    scope:
      "The battle was fought on 5 November 1556. Akbar’s accession at Kalanaur and Hemu’s seizure of Delhi took place earlier that year.",
    description:
      "Mughal forces defeated Hemu at Panipat on 5 November 1556, weeks after he took Delhi. Hemu was wounded, captured and executed after the battle.",
    background:
      "After Humayun died, the young Akbar was enthroned at Kalanaur in Punjab with Bairam Khan as regent. Hemu, a leading commander under Adil Shah Sur, advanced through Agra and defeated the Mughal commander Tardi Beg at Tughlaqabad. With Delhi in his hands, Hemu asserted his own claim to rule.",
    consequence:
      "The victory restored Mughal control of Delhi and Agra and strengthened Akbar’s position. Other challenges persisted. Mughal forces continued campaigning against Sikandar Shah Sur in Punjab.",
    evidence:
      "Abu’l-Fazl’s Akbarnama describes Hemu fighting from an elephant, being struck by an arrow and then captured. Compare the chronicle with its later illustrations of the battle and capture. Accounts differ over Akbar’s part in Hemu’s execution.",
    significance:
      "Hemu’s brief rule in Delhi shows how quickly power could shift after Humayun’s death. Panipat gave Akbar’s regency the political foothold from which the Mughals consolidated their rule.",
    limits:
      "Court accounts favour their patrons, and troop totals are uncertain. The painted folios were made decades afterward and cannot establish exact positions or the details of Hemu’s execution.",
    sources: [
      "secondPanipat",
      "secondPanipatAkbarnama",
      "secondPanipatSmith",
      "secondPanipatNgv",
      "secondPanipatKalanaur",
    ],
    locator:
      "Akbar’s accession, the struggle for Delhi, the battle and competing accounts of Hemu’s death",
    related: ["humayun-restoration", "akbar-consolidation"],
    map: "Add a sourced, reusable map locating Kalanaur, Tughlaqabad, Delhi and Panipat. Distinguish securely identified sites from proposed battlefield locations and mark estimated movements as reconstructions.",
  },
  {
    id: "durgavati-1564",
    title: "Garha Katanga: Rani Durgavati resists Mughal conquest",
    start: 1564,
    exact: true,
    civilization: "Gond kingdom of Garha Katanga",
    region: "Central India, present-day Madhya Pradesh",
    people: ["Rani Durgavati", "Bir Narain", "Asaf Khan"],
    theme: "States",
    diagram: "town",
    description:
      "In 1564, Rani Durgavati led the defence of Garha Katanga against Asaf Khan, a Mughal commander under Akbar. She died during the fighting near Narrai. Her son Bir Narain continued the resistance at Chauragarh.",
    background:
      "After Dalpat Shah’s death, Durgavati governed for her young son, Bir Narain. The Akbarnama describes Garha Katanga as a kingdom of forts, towns and villages with several local rulers.",
    consequence:
      "Asaf Khan took Chauragarh after Durgavati’s death. The conquest shifted political power in the region, where Gond ruling lineages continued.",
    evidence:
      "Abu’l-Fazl’s court chronicle places the fighting near a narrow ravine between the Gaur and Narmada rivers. Read it alongside NCERT’s discussion of Gond society and the surviving monuments around Garha.",
    significance:
      "Central Indian kingdoms were active participants in the politics of empire and resistance.",
    limits:
      "The university biography dates Durgavati’s death to 24 June 1564. NCERT gives 1565 for the attack and is used here for social context. The illustrated folio was made decades after the fighting for Akbar’s court. The chronicle’s troop and village totals are reported figures.",
    sources: ["durgavatiAkbarnama", "durgavatiDate", "gond", "durgavatiFolio", "madanMahal"],
    locator: "Akbarnama, book II, chapter LII; university biography, 24 June 1564",
    related: ["akbar-consolidation", "regional-successor-states"],
  },
  {
    id: "tarabai-regency",
    title: "Tarabai: leadership during the Maratha–Mughal wars",
    start: 1700,
    end: 1707,
    civilization: "Maratha",
    region: "Western Deccan, Satara and Panhala",
    people: ["Tarabai", "Rajaram", "Shivaji II", "Aurangzeb", "Shahu"],
    theme: "States",
    diagram: "seal",
    description:
      "After Rajaram died in 1700, Tarabai took charge of the Maratha government as regent for their young son, Shivaji II. She sustained resistance as Aurangzeb’s forces besieged forts in the western Deccan.",
    background:
      "The Mughals captured Satara in 1700. Tarabai worked with ministers such as Ramchandrapant Amatya and entrusted oversight of forts to Parashuram Trimbak. The Satara Gazetteer records that she moved to Panhala in 1705 and that Maratha forces recovered Satara the following year.",
    consequence:
      "After Aurangzeb died in 1707, Shahu, son of Sambhaji, was released from Mughal captivity and challenged Shivaji II’s claim. Shahu gained the advantage at Khed and took the throne at Satara in 1708. Tarabai later re-established her base at Panhala and Kolhapur.",
    evidence:
      "The Kolhapur Gazetteer summarises a letter dated 17 September 1707 in which Tarabai argued that Rajaram had founded a new state and that Shahu had no claim to it. This reported argument reveals how she defended her son’s succession.",
    significance:
      "Tarabai’s regency shows how a royal woman could exercise executive authority through ministers, military commanders and a network of forts. The rivalry with Shahu shows how quickly those allegiances could shift when the succession was contested.",
    limits:
      "The timeline covers the wartime phase of Tarabai’s longer political career. The gazetteer paraphrases her 1707 letter. The gallery contains an 1894 photograph of Panhala and an illustration published in 1929, both made long after the regency.",
    sources: ["tarabai", "tarabai-eaton", "tarabai-kolhapur-gazetteer", "tarabai-persian-letters"],
    locator: "Satara Gazetteer, ‘Tarabai’s Regency, 1700–1707’; Eaton, pp. 177–202; Kolhapur Gazetteer, ‘Shivaji II’",
    related: ["shivaji-coronation", "maratha-expansion", "aurangzeb-reign"],
  },
];
