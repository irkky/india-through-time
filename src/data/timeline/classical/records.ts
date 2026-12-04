import type { PrehistoryDiagram } from "@/types/prehistory-exhibit";
import { classicalSources } from "./sources";

export interface ClassicalRecord {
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
  significance: string;
  limits: string;
  scope?: string;
  sources: (keyof typeof classicalSources)[];
  locator?: string;
  related: string[];
  image: string;
  map?: string;
}

/** India-focused records; signed years, with no year zero. */
export const classicalRecords: readonly ClassicalRecord[] = [
  {
    id: "indo-greek-india",
    title: "Indo-Greek kingdoms: bilingual coins in the northwest",
    start: -200,
    end: -1,
    civilization: "Indo-Greek kingdoms",
    region: "Northwestern Indian subcontinent",
    theme: "States",
    diagram: "coin",
    people: ["Apollodotus I", "Menander I", "Antialkidas"],
    description:
      "In the second and first centuries BCE, Indo-Greek rulers governed parts of the northwestern subcontinent south of the Hindu Kush. Surviving coins of Apollodotus I, Menander I and Antialkidas show how rulers presented their names and titles in Greek and in Prakrit written in Kharoshthi.",
    background:
      "Compare the round and square issues of Apollodotus I. Both pair an elephant with a humped bull, but their shapes and the layout of their legends differ. One square silver series used a local weight standard of about 2.45 grams per drachm. This is a standard for a class of coins, not a measured weight for either Apollodotus specimen shown here.",
    consequence:
      "With few surviving narratives, researchers compare coin hoards, monograms and overstrikes to work out the order of rulers and issues. Osmund Bopearachchi reports coins of Apollodotus I and Menander I in the Siranwali hoards near present-day Sialkot, Pakistan. Finds like these help trace circulation, and the dispersal of hoards through the market can leave their original contents uncertain.",
    significance: "Money provides evidence for political authority and multilingual exchange.",
    limits:
      "This broad window is not one continuous empire or a precise reign list. Coin finds alone cannot establish permanent borders.",
    sources: ["indogreek", "indogreekCoinStandards", "indogreekCoinHoards"],
    related: ["mauryan-successors", "kushan-connections"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Indo-Greek kingdoms; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced orientation map marking the Hindu Kush, Taxila and documented coin-hoard locations such as Siranwali. Label modern places and distinguish findspots from proposed mints. Avoid drawing fixed kingdom borders.",
  },
  {
    id: "ajanta-caves",
    title: "Ajanta: Buddhist caves, paintings and patronage",
    start: -200,
    end: 600,
    civilization: "Buddhist communities of the Deccan",
    region: "Ajanta, Maharashtra",
    theme: "Art",
    diagram: "stupa",
    people: ["Varahadeva", "Harishena"],
    description:
      "Buddhist communities cut worship halls and monasteries into the cliff above the Waghora River. Ajanta's early excavations date broadly to the second and first centuries BCE. Work resumed centuries later, chiefly in the fifth and sixth centuries CE, with new sculpture and extensive mural painting.",
    background:
      "A chaitya is a worship hall, often centred on a stupa. Caves 9 and 10 belong to the early group of worship halls. A vihara housed monks, often with cells opening off a communal hall. Many later viharas, including Cave 1, also had a shrine with an image of the Buddha.",
    consequence:
      "Varahadeva, a minister of the Vakataka king Harishena, dedicated Cave 16 to the Buddhist monastic community. Its inscription describes the excavation and decoration and associates the gift with merit for his parents. The Archaeological Survey of India identifies a different patron for Cave 17, a subordinate ruler in Harishena's sphere.",
    significance:
      "Different building phases reveal renewal rather than a single uninterrupted construction project.",
    limits:
      "The dates cover two main phases separated by centuries. A cave's first excavation, later paintings and subsequent use can have different dates. Gupta-period art chronology alone cannot establish Gupta political control or patronage at Ajanta.",
    sources: ["ajanta", "ajantaAsi", "ajantaCaveSurvey", "ajantaVarahadeva"],
    related: ["sanchi-mauryan-core", "ellora-caves"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Ajanta; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced regional locator showing Ajanta and the Waghora gorge in present-day Maharashtra. The gallery already includes a historic plan of the caves themselves.",
  },
  {
    id: "kushan-connections",
    title: "Kushans: Central Asia meets South Asia",
    start: 100,
    end: 300,
    civilization: "Kushan",
    region: "Bactria, Gandhara and northern India",
    people: ["Kanishka", "Kujula Kadphises"],
    theme: "Religion",
    diagram: "stupa",
    description:
      "The Kushans ruled across Bactria, Gandhara and parts of northern India. Trade and travel linked these regions, and Buddhist communities carried texts and images toward Central Asia and China.",
    background:
      "Earlier Yuezhi migrations brought groups into Bactria. The Kushan dynasty consolidated power there later, with Kujula Kadphises among its earliest rulers. Under Kanishka I, a Bactrian inscription at Rabatak in present-day Afghanistan named his predecessors, recorded a sanctuary and laid claim to cities in northern India. The inscription's account is a royal claim and leaves the degree of control in individual cities open.",
    consequence:
      "Carved ivories associated with Begram in present-day Afghanistan illustrate how objects linked South Asian workshops with other regions. Finds at Begram also include Chinese lacquer and Roman glass. Researchers disagree over how the deposit was assembled and what it was used for. Buddhist monasteries and travelling communities formed another network, through which texts and images reached Central Asia and China.",
    significance:
      "Political connections supported religious movement without producing a single uniform culture.",
    limits:
      "100–300 CE is a broad teaching window. The Rabatak inscription refers to Kanishka's 'year one', commonly placed around 127–128 CE. The objects in the gallery have individual dates, and the findspot of an object does not establish a political border or a trade route.",
    sources: ["kushan", "kushanDates", "kushanRabatak", "kushanBegram"],
    related: ["mauryan-successors", "buddha-early-sangha", "gupta-world"],
    image: "A dated Gandharan or Mathura sculpture with findspot and museum provenance.",
  },
  {
    id: "gupta-world",
    title: "Gupta courts and regional cultural worlds",
    start: 320,
    end: 550,
    civilization: "Gupta",
    region: "The Ganga valley, central India and the Deccan",
    people: [
      "Chandragupta I",
      "Samudragupta",
      "Harishena",
      "Chandragupta II",
      "Prabhavatigupta",
      "Faxian",
    ],
    theme: "Culture",
    diagram: "coin",
    description:
      "Gupta rulers expanded through warfare and alliances. Inscriptions, grants and sculptures from Prayagraj, Udayagiri, the Deccan and Sarnath show how courts and workshops shaped distinct regional cultures.",
    background:
      "Harishena's Sanskrit praise inscription names Samudragupta as the son of Chandragupta I and Kumaradevi, and emphasises his Licchavi ancestry through his mother. It presents warfare and tribute through the court's eyes. The Pune copper plates show another use of Sanskrit: Prabhavatigupta, daughter of Chandragupta II and Kuberanaga and queen of the Vakataka ruler Rudrasena II, issued a village grant in her own name. The Vakatakas remained a distinct dynasty linked to the Guptas by marriage.",
    consequence:
      "Udayagiri's Varaha relief shows one setting for Vishnu worship in central India. At Sarnath, Buddhist sculptors used thin robes and smooth sandstone contours in a style that travelled beyond India through portable images. These traditions outlasted the dynasty's weakening under political fragmentation and pressure from the northwest.",
    significance: "Cultural influence could outlast the political reach of a dynasty.",
    limits:
      "The years 320–550 CE give an approximate window. Court praise, coin imagery and religious monuments document selected achievements and claims. They give limited evidence about how ordinary people lived or how uniformly the court governed.",
    sources: [
      "gupta",
      "guptaPrashasti",
      "guptaPrashastiTranslation",
      "guptaPillar",
      "guptaUdayagiri",
      "guptaUdayagiriStudy",
      "guptaPune",
      "guptaSarnath",
    ],
    related: ["kushan-connections", "nalanda-learning", "aryabhata-499"],
    image: "A royal coin, two inscription impressions, the Udayagiri relief and a Sarnath Buddha.",
  },
  {
    id: "nalanda-learning",
    title: "Nalanda: a residential world of learning",
    start: 400,
    end: 1200,
    civilization: "South Asian monastic networks",
    region: "Bihar, India",
    people: ["Xuanzang", "Devapala", "Balaputradeva"],
    theme: "Education",
    diagram: "village",
    description:
      "At Nalanda in Bihar, Buddhist monks lived and studied in monasteries built around courtyards. Shrines and stupas stood alongside the residential buildings. The Chinese pilgrim Xuanzang studied at Nalanda in the seventh century.",
    background:
      "Excavations revealed a row of monasteries facing a separate line of stupas and temples. In a typical monastery, a verandah separated the courtyard from the monks' cells. Rebuilding raised floors and altered walls over several centuries. The excavation reports distinguish successive levels, including earlier and later occupation at Monastery 6.",
    consequence:
      "In the ninth century, the Pala ruler Devapala granted five villages at the request of Balaputradeva of Suvarnadvipa, who had established a monastery at Nalanda. The grant supported monks, the copying of Buddhist texts and building repairs. Together with pilgrims' accounts, it shows how travel and patronage sustained Nalanda's ties across Asia.",
    significance:
      "Education depended on institutions and continuing support, as well as celebrated individuals.",
    limits:
      "400–1200 CE is a rounded timeline window. UNESCO dates the institution from the fifth to the thirteenth century. Earlier archaeological remains establish activity at the site before that span, while the visible brickwork includes later building phases and conservation repairs.",
    sources: ["nalanda", "nalandaExcavations", "nalandaDevapala"],
    related: ["gupta-world"],
    image:
      "Temple 3, a shrine detail, the passage to Monastery 1's cells, a measured plan of Monastery 6 and Devapala's charter seal.",
  },
  {
    id: "aryabhata-499",
    title: "Aryabhata: mathematics and the moving heavens",
    start: 499,
    exact: true,
    civilization: "South Asian scholarship",
    region: "Kusumapura, associated with Patna",
    people: ["Aryabhata"],
    theme: "Science",
    diagram: "oral",
    description:
      "In the Aryabhatiya, conventionally dated to 499 CE, Aryabhata set out rules for geometry, timekeeping and astronomy in compact Sanskrit verse.",
    background:
      "The work has four sections. The Gitikapada sets out astronomical parameters, and the Ganitapada treats mathematics, including circle measurement. The Kalakriyapada explains time reckoning, while the Golapada treats the celestial sphere, apparent motion and eclipses. Aryabhata explains eclipses through the Moon obscuring the Sun or Earth's shadow falling on the Moon.",
    consequence:
      "Commentators unpacked the concise verses for later learners. Bhaskara I explained Aryabhata's methods in the seventh century, and the Sanskrit edition shown here pairs the verses with Parameshvara's later commentary. The rotating Earth is one of the text's most debated ideas, especially where the moving-boat analogy and the following verse describe the sky's apparent motion in different terms.",
    significance: "Knowledge travelled through texts, calculation and commentary.",
    limits:
      "The conventional date of 499 CE comes from an interpretation of the time-reckoning verse III.10, which gives Aryabhata's age and an era count. That date is distinct from the 1874 printing. Earth remains central to the astronomical framework even when its rotation explains apparent daily motion.",
    sources: [
      "aryabhata",
      "aryabhataKern",
      "aryabhataClark",
      "aryabhataSanskrit",
      "aryabhataRotation",
    ],
    related: ["gupta-world", "brahmagupta-628"],
    image:
      "Pages from the 1874 Sanskrit edition showing the circumference rule, the boat analogy and the dating verse.",
  },
  {
    id: "tamil-devotion",
    title: "Tamil hymns and communities of devotion",
    start: 550,
    end: 1000,
    civilization: "Tamil devotional communities",
    region: "Tamil region, South India",
    people: ["Andal", "Karaikkal Ammaiyar", "Appar", "Sambandar"],
    theme: "Literature",
    diagram: "oral",
    description:
      "Tamil poet-saints made devotion part of everyday speech and song. The Alvars addressed Vishnu, while the Nayanars sang of Shiva. Their hymns linked worshippers to named shrines and to one another.",
    background:
      "Andal's Tiruppavai speaks in the voices of girls gathering to observe a vow in the Tamil month of Margazhi. Karaikkal Ammaiyar's verses address Shiva. Appar and Sambandar sang at and about particular shrines, and their hymns entered the Tevaram alongside those of Sundarar. The poems bring women and people from varied social backgrounds into the devotional record.",
    consequence:
      "Collections such as the Nalayira Divya Prabandham and the Tevaram helped transmit the songs. Later temple records show how worship supported trained performers. At Thanjavur, an early eleventh-century inscription records allowances for forty-eight hymn reciters and two drummers.",
    significance: "Vernacular literature helped shape sacred geographies.",
    limits:
      "The 550–1000 CE window covers the early devotional traditions. Individual poems, later collections, accounts of the saints' lives, bronze images and modern recordings belong to different periods. The sources give glimpses of participation across social groups, with limited evidence about access in particular communities.",
    sources: ["devotion", "tamilTevaram", "tamilThanjavurReciters", "tamilSrivilliputhur"],
    related: ["chola-temples", "indian-devotional-dialogues"],
    image: "Two catalogued bronzes and a modern photograph of the Srivilliputhur temple tower.",
  },
  {
    id: "bihar-buddha-bronze",
    title: "Bihar and Buddhist bronze casting",
    start: 550,
    end: 650,
    civilization: "Buddhist artistic traditions",
    region: "Probably Bihar, India",
    theme: "Art",
    diagram: "stupa",
    people: [],
    description:
      "A standing copper-alloy Buddha, attributed probably to Bihar, raises a hand in reassurance. X-rays of this late-sixth- to early-seventh-century image show how metal reached the deepest folds of its robe.",
    background:
      "The figure was cast around a core, which left the interior hollow. The Met's conservators used radiographs and three-dimensional imaging to trace channels through the core. Based on casting porosity at the back and the position of these channels, they concluded that the figure was cast horizontally, face down.",
    consequence:
      "Gupta-style Buddhist bronzes continued after the main Gupta imperial period. The standing Buddha dated 591 CE offers a contemporary comparison for the raised palm and monastic robe. The inlaid Pala bronze from Kurkihar shows a later tradition of Buddhist metalwork in Bihar.",
    significance:
      "Scientific imaging connects the visible form of a devotional object to decisions made during casting.",
    limits:
      "550–650 CE is the rounded window for the main object. The Met gives Bihar as a probable attribution, and the precise findspot and workshop remain unconfirmed. The technical study concerns particular bronzes, and the Kurkihar comparison dates to the late ninth century.",
    sources: [
      "biharbronze",
      "biharBronzeCasting",
      "biharBronzeDatedComparison",
      "biharBronzeKurkihar",
    ],
    related: ["gupta-world", "nalanda-learning"],
    image:
      "Frontal, profile and detail views of Met 69.222, with two catalogued bronze comparisons.",
    map: "Add a sourced modern regional map identifying Bihar as a probable attribution only. Mark Kurkihar separately for Cleveland 1970.10 and leave Met 69.222 without a findspot pin.",
  },
  {
    id: "ellora-caves",
    title: "Ellora: Buddhist, Hindu and Jain rock-cut spaces",
    start: 600,
    end: 1000,
    civilization: "Deccan religious communities",
    region: "Ellora, Maharashtra",
    theme: "Architecture",
    diagram: "stupa",
    people: [],
    description:
      "Buddhist, Hindu and Jain communities carved worship halls, monasteries and temples into the basalt cliffs at Ellora, Maharashtra.",
    background:
      "Ellora's 34 numbered monuments include the Buddhist worship hall in Cave 10 and the three-storey monastery in Cave 12. At the Hindu Kailasa temple in Cave 16, workers cut away rock around a central mass of basalt to leave a freestanding temple. The Jain Indra Sabha in Cave 32 has a courtyard shrine and a two-storey temple cut into the cliff behind it.",
    consequence:
      "Their designs preserve several ways of shaping the same cliff. A ribbed vault leads worshippers toward a stupa in Cave 10, while courtyards and pillared interiors organise movement through Kailasa and Indra Sabha.",
    significance:
      "Shared geography allows comparison of distinct religious architectural traditions.",
    limits:
      "The timeline's 600–1000 CE window is approximate. UNESCO describes a wider span of work, including Jain excavations into the twelfth century. The caves record work by different patrons over several centuries. Their proximity alone cannot establish how the communities interacted.",
    sources: ["ellora", "elloraCcrt", "elloraCousensPlan"],
    related: ["ajanta-caves", "pallava-mahabalipuram"],
    image:
      "Kailasa exterior and courtyard, the Buddhist Caves 10 and 12, the Jain Cave 32 interior, and the 1883 archaeological site plan.",
    map: "Add a modern regional locator for Ellora, Maharashtra, with a legend. A separate phase-labelled site plan can show broad date ranges and their overlap. The gallery already includes the numbered 1883 survey.",
  },
  {
    id: "pallava-mahabalipuram",
    title: "Pallava Mahabalipuram: architecture on the coast",
    start: 600,
    end: 799,
    civilization: "Pallava",
    region: "Mahabalipuram, Tamil Nadu",
    theme: "Architecture",
    diagram: "town",
    people: [],
    description:
      "Pallava patrons at Mahabalipuram, on Tamil Nadu’s Coromandel Coast, commissioned temples and sculpture in the seventh and eighth centuries. Craftspeople cut halls into granite and built shrines from fitted stone blocks.",
    background:
      "The Archaeological Survey of India associates much of the rock-cut work with Narasimhavarman I, known as Mamalla. The Dharmaraja Ratha in the Five Rathas group was carved from a single rock. At the Mahishasuramardini Mandapa, excavating into an outcrop created a pillared hall with carved panels.",
    consequence:
      "Under Rajasimha in the early eighth century, the Shore Temple complex extended Pallava work in structural masonry. It contains two Shiva shrines and a shrine with a reclining Vishnu. Carving out of rock continued alongside structural building.",
    significance:
      "A single site can reveal experiments in form, carving and structural construction.",
    limits:
      "The timeline window describes the principal Pallava building phases. Individual monuments and later additions have their own dates. The coastal setting alone cannot establish specific trade routes or the volume of maritime traffic.",
    sources: ["pallava", "pallavaAsi", "pallavaCaveSurvey", "pallavaGreatRelief"],
    related: ["tamil-devotion", "pattadakal-chalukya"],
    image:
      "Shore Temple, Dharmaraja Ratha, the Mahishasuramardini Mandapa and its Durga panel, and the Great Relief.",
    map: "Add a sourced location map of Mahabalipuram, Tamil Nadu, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "brahmagupta-628",
    title: "Brahmagupta: zero and rules of calculation",
    start: 628,
    exact: true,
    civilization: "South Asian scholarship",
    region: "Western and central India",
    people: ["Brahmagupta"],
    theme: "Science",
    diagram: "weights",
    description:
      "In 628 CE, Brahmagupta completed the Brāhmasphuṭasiddhānta, a Sanskrit work on mathematical astronomy. Chapter 18 gives rules for calculating with positive quantities, negative quantities and zero.",
    background:
      "Brahmagupta used words for wealth and debt to describe positive and negative quantities. Verses 18.30–35 set out rules for addition, subtraction, multiplication and division, followed by squaring and taking roots.",
    consequence:
      "The work later reached scholars writing in Arabic. Some of its arithmetic rules are familiar today, such as multiplying by zero to get zero. Its treatment of division by zero differs from ordinary modern arithmetic.",
    significance:
      "The verses treat zero as a quantity to calculate with and describe how it behaves alongside positive and negative quantities.",
    limits:
      "628 CE dates the composition. The gallery shows printed editions from 1817 and 1902. The verses give an early written account of arithmetic with zero. The history of zero as a written numeral is a separate question.",
    sources: [
      "brahmagupta",
      "brahmaguptaSanskrit",
      "brahmaguptaColebrooke",
      "brahmaguptaPlofker",
    ],
    related: ["aryabhata-499"],
    image:
      "Chapter 18 in Sudhākara Dvivedin’s 1902 Sanskrit edition and Henry Thomas Colebrooke’s 1817 English translation.",
  },
  {
    id: "pattadakal-chalukya",
    title: "Pattadakal: Chalukya temples and royal patronage",
    start: 700,
    end: 799,
    civilization: "Chalukya",
    region: "Pattadakal, Karnataka",
    theme: "Architecture",
    diagram: "town",
    people: ["Lokamahadevi", "Trilokamahadevi", "Vikramaditya II"],
    description:
      "On the Malaprabha River in present-day Karnataka, the Chalukyas built temples with both tiered southern Dravida towers and curving northern Nagara towers.",
    background:
      "Queen Lokamahadevi commissioned Virupaksha, originally called Lokeshvara, around 740 CE to commemorate Vikramaditya II’s victories over the Pallavas. Queen Trilokamahadevi commissioned the neighbouring Mallikarjuna, originally called Trailokeshvara.",
    consequence:
      "The group preserves Hindu temples and a Jain sanctuary. The tiered towers of Virupaksha and Mallikarjuna can be compared with Galaganatha’s curving tower. At Virupaksha, a detached Nandi pavilion stands on the same axis as the hall and Shiva shrine.",
    significance:
      "The queens’ commissions shaped the temple complex. An Old Kannada inscription also records Lokamahadevi confirming privileges for singers, showing how royal patronage supported people as well as buildings.",
    limits:
      "This entry focuses on eighth-century patronage within a group with seventh- and eighth-century origins. Dates differ by monument. The porch inscription records privileges for singers. Evidence for the temple commissions comes from other inscriptions and architectural study.",
    sources: ["pattadakal", "pattadakalAsi", "pattadakalBurgess", "pattadakalFleet"],
    related: ["pallava-mahabalipuram", "hoysala-temples"],
    image:
      "Photographs of Virupaksha, Mallikarjuna beside Kasivisvanatha, and Galaganatha, alongside the 1874 Virupaksha plan and an 1881 inscription facsimile.",
    map: "Add a sourced location map of Pattadakal, Karnataka, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "khajuraho-chandella",
    title: "Khajuraho: Chandella temples and sculptural programmes",
    start: 950,
    end: 1050,
    civilization: "Chandella",
    region: "Khajuraho, Madhya Pradesh",
    theme: "Art",
    diagram: "town",
    people: ["Yashovarman", "Dhanga", "Pahila"],
    description:
      "Under the Chandellas, Khajuraho became a major centre of Hindu and Jain temple building. At Lakshmana and Kandariya Mahadeva, tall shrine towers rise above lower halls and carved platforms.",
    background:
      "A Sanskrit inscription dated around 954 CE credits Yashovarman with a temple for Vishnu as Vaikuntha, known today as the Lakshmana Temple. In the Jain temple now called Parsvanatha, an inscription records gifts by Pahila, who was honoured by King Dhanga.",
    consequence:
      "The temples preserve evidence of royal and private patronage. Sculptors used separate parts of the building for different subjects. At Lakshmana, processions and scenes of everyday life appear on the platform, while figures of deities occupy niches and bands higher on the walls.",
    significance:
      "The placement of the carvings helps explain how worshippers encountered the imagery as they approached the shrine and walked around it.",
    limits:
      "The 950–1050 CE window covers the principal period of building. Individual temples, inscriptions and later additions have their own dates. A single sculpture offers only a partial view of a temple’s imagery.",
    sources: [
      "khajuraho",
      "khajurahoAsi",
      "khajurahoDeva",
      "khajurahoKielhorn",
      "khajurahoSethi",
    ],
    related: ["chola-temples", "hoysala-temples"],
    image:
      "Kandariya Mahadeva, Lakshmana Temple and its south-wall Ganesha niche, Parsvanatha, and the Lakshmana inscription facsimile.",
    map: "Add a sourced location map of Khajuraho, Madhya Pradesh, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "chola-temples",
    title: "Chola temples: power, worship and bronze casting",
    start: 1000,
    end: 1200,
    civilization: "Chola",
    region: "Tamil Nadu, South India",
    people: ["Rajaraja I", "Kundavai", "Rajendra I", "Rajaraja II"],
    theme: "Architecture",
    diagram: "pillar",
    description:
      "Rajaraja I’s Brihadisvara Temple at Thanjavur was consecrated around 1010 CE. Rajendra I’s Brihadisvara Temple at Gangaikondacholapuram was completed around 1035. Rajaraja II built Airavatesvara at Darasuram in the twelfth century.",
    background:
      "At Thanjavur, an inscription on the central shrine records Rajaraja I’s order to engrave gifts made by himself, his elder sister Kundavai, his queens and other donors. Its lists describe ritual objects, images, ornaments and the weights used to account for them.",
    consequence:
      "Copper-alloy images such as Shiva Nataraja gave visible form to worship. Some bronze images could be carried in procession. Later patrons also left marks on the buildings, including the Nayaka-period Subrahmanya shrine at Thanjavur.",
    significance:
      "Buildings, inscriptions and bronzes show how patronage sustained worship, skilled work and ritual objects across generations.",
    limits:
      "The 1000–1200 CE window covers the major Chola building programmes. Each temple has its own construction history. The Met dates its Nataraja to the late eleventh century and identifies it with Tamil Nadu. Its original temple is unverified.",
    sources: ["chola", "cholaAsi", "cholaThanjavurGifts", "cholaSwamimalai"],
    related: ["tamil-devotion", "vijayanagara-city"],
    image:
      "A catalogued Nataraja bronze, photographs of the three temple sites, the Thanjavur sanctuary illustration, a published inscription translation and a modern casting mould.",
  },
  {
    id: "rani-ki-vav",
    title: "Rani-ki-Vav: water engineering and sacred space",
    start: 1000,
    end: 1099,
    civilization: "Chaulukya-era Gujarat",
    region: "Patan, Gujarat",
    theme: "Technology",
    diagram: "water",
    people: [],
    description:
      "The eleventh-century Rani-ki-Vav combines a subterranean water structure with an elaborate sculptural programme.",
    background:
      "Steps descend through multiple levels toward the well, turning access to water into a carefully designed architectural experience.",
    consequence: "Its memorial and sacred functions accompanied practical water infrastructure.",
    significance:
      "Water management belongs in the history of technology, patronage and religious life together.",
    limits:
      "The century is a broad dating window. The teaching diagram is not an engineering plan or a claim about the exact historic water level.",
    sources: ["ranivav"],
    related: ["chola-temples", "khajuraho-chandella"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Rani-ki-Vav; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced location map of Patan, Gujarat, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "hoysala-temples",
    title: "Hoysala Karnataka: temples and named artisans",
    start: 1100,
    end: 1299,
    civilization: "Hoysala",
    region: "Belur, Halebidu and Somanathapura, Karnataka",
    theme: "Art",
    diagram: "town",
    people: [],
    description:
      "Twelfth- and thirteenth-century Hoysala temples developed a distinctive architectural and sculptural identity in Karnataka.",
    background:
      "Elaborate platforms, patterned shrine forms and narrative friezes combined earlier and contemporary architectural features.",
    consequence:
      "Artist signatures preserved on the monuments make some individual makers visible in the historical record.",
    significance: "Artisans as well as rulers contributed to the creation of regional styles.",
    limits:
      "The range covers three separate ensembles and different building phases. It is not a foundation date for all Hoysala temples.",
    sources: ["hoysala"],
    related: ["pattadakal-chalukya", "vijayanagara-city"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Hoysala Karnataka; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced location map of Belur, Halebidu and Somanathapura, Karnataka, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "indian-devotional-dialogues",
    title: "Bhakti and Sufi communities: poetry and practice",
    start: 1200,
    end: 1500,
    civilization: "South Asian devotional networks",
    region: "South Asia",
    people: ["Nizamuddin Auliya", "Kabir"],
    theme: "Religion",
    diagram: "oral",
    description:
      "Diverse devotional communities used poetry, teaching and shared practice. Sufi establishments and bhakti traditions formed distinct, sometimes interacting social worlds.",
    background:
      "Teachers addressed different audiences and religious questions. Devotees transmitted compositions orally and collected them in changing textual forms.",
    consequence:
      "Poetry could challenge hierarchy and narrow religious boundaries, while institutions developed their own relationships with patrons and authority.",
    significance:
      "Regional-language expression widened the historical record beyond royal chronicles.",
    limits:
      "This is a selected medieval window. Do not merge all traditions into one movement or assign exact biographies from later hagiographies.",
    sources: ["devotion"],
    locator: "Sections on Chishti practice and Kabir",
    related: ["tamil-devotion", "delhi-sultanate"],
    image:
      "A dated manuscript or shrine photograph that distinguishes medieval evidence from later additions.",
  },
  {
    id: "qutb-complex",
    title: "Delhi’s Qutb complex: building and rebuilding power",
    start: 1200,
    end: 1311,
    civilization: "Delhi Sultanate",
    region: "Mehrauli, Delhi",
    theme: "Architecture",
    diagram: "pillar",
    people: [],
    description:
      "The early-thirteenth-century Qutb Minar and surrounding monuments document the architectural expression of Sultanate authority in Delhi.",
    background:
      "Mosques, reused carved materials and later additions preserve different construction histories within the complex.",
    consequence:
      "The Alai Darwaza, built in 1311, records a later stage in this architectural development.",
    significance: "Buildings can be read as layered evidence for conquest, patronage and craft.",
    limits:
      "The topic begins with the tower’s early-thirteenth-century phase; some surrounding structures are older. Reused materials require site-specific interpretation.",
    sources: ["qutb"],
    related: ["delhi-sultanate", "ibn-battuta-india"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Delhi’s Qutb complex; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced location map of Mehrauli, Delhi, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "konark-sun-temple",
    title: "Konark: the Sun Temple and the Odisha coast",
    start: 1200,
    end: 1299,
    civilization: "Eastern Ganga",
    region: "Konark, Odisha",
    theme: "Architecture",
    diagram: "town",
    people: [],
    description:
      "Konark’s thirteenth-century Sun Temple gives monumental architectural form to the chariot of Surya.",
    background:
      "Carved wheels, sculptural imagery and the temple’s coastal setting form part of its distinctive design.",
    consequence:
      "The surviving structure remains a major record of eastern Indian sacred architecture.",
    significance:
      "Odisha’s architectural history adds a regional perspective alongside the contemporary Sultanate and southern kingdoms.",
    limits:
      "The century marks the building period; the surviving remains are not the complete original temple.",
    sources: ["konark"],
    related: ["hoysala-temples", "delhi-sultanate"],
    image:
      "Add a licensed, dated photograph or catalogue plate for Konark; include the site or findspot, accession if applicable, photographer, source URL and licence.",
    map: "Add a sourced location map of Konark, Odisha, with modern orientation labels and a legend; do not imply fixed historical borders.",
  },
  {
    id: "delhi-sultanate",
    title: "Delhi Sultanate: power and a growing money economy",
    start: 1206,
    end: 1500,
    civilization: "Delhi Sultanate",
    region: "Delhi and changing South Asian territories",
    people: ["Alauddin Khalji", "Muhammad bin Tughluq"],
    theme: "Economy",
    diagram: "coin",
    description:
      "Successive Delhi dynasties governed changing territories. Gold, silver and copper coinages illuminate political authority and monetary exchange.",
    background:
      "Islamic calligraphy increasingly replaced earlier coin designs. The tanka and smaller jittal provided important monetary units, though issues changed under different rulers.",
    consequence:
      "Attempts at standardisation accompanied expansion of the money economy. Coin legends preserve rulers' titles and claims to authority.",
    significance: "Coins connect administrative ambitions with material economic evidence.",
    limits:
      "The Sultanate conventionally lasted 1206–1526; this chapter stops its account at 1500. Do not portray all India as under continuous Delhi control.",
    sources: ["delhi"],
    related: ["indian-devotional-dialogues", "ibn-battuta-india", "vijayanagara-city"],
    image: "A catalogued tanka with ruler, mint, date, weight and both faces.",
    map: "Delhi Sultanate extent under separately dated rulers; distinguish tributary claims from direct control.",
  },
  {
    id: "ibn-battuta-india",
    title: "Ibn Battuta: travelling through connected societies",
    start: 1333,
    end: 1347,
    civilization: "Indian Ocean networks",
    region: "Delhi, South Asia and Indian Ocean",
    people: ["Ibn Battuta", "Muhammad bin Tughluq"],
    theme: "Travel",
    diagram: "network",
    description:
      "Ibn Battuta's account describes travel, court service and journeys through South Asia and the Indian Ocean world.",
    background:
      "Scholarly credentials and patronage helped some travellers move between distant courts. His observations include cities, communications, commodities and social differences.",
    consequence:
      "The later written account provides a valuable but selective view of connected societies. It can be compared with archaeology and other documents.",
    significance:
      "Travellers' perspectives illuminate encounters without supplying a neutral survey.",
    limits:
      "The range follows the South Asian and onward travel episode broadly. The Rihla was composed after the journeys and includes reported material.",
    sources: ["travellers"],
    locator: "Ibn Battuta and the Rihla; communication and urban life",
    related: ["delhi-sultanate"],
    image:
      "A Rihla manuscript with shelfmark and copy date, or a sourced map distinguishing reported from visited places.",
  },
  {
    id: "vijayanagara-city",
    title: "Vijayanagara: capital and sacred landscape",
    start: 1336,
    end: 1500,
    civilization: "Vijayanagara",
    region: "Hampi, Karnataka, India",
    people: ["Harihara", "Bukka"],
    theme: "Cities",
    diagram: "town",
    description:
      "Vijayanagara developed a large capital at Hampi, integrating monumental architecture with a striking rocky and riverine landscape.",
    background:
      "Its rulers drew on regional political and architectural traditions. Temples and royal structures formed different parts of the city's organisation.",
    consequence:
      "Visitors described the capital's wealth and scale. Surviving remains span multiple reigns, including major works after this chapter's endpoint.",
    significance:
      "Regional Indian kingdoms had trajectories alongside, rather than simply beneath, Delhi's history.",
    limits:
      "1336 is the conventional foundation; 1500 is only the chapter boundary. The defeat and sack of 1565 lie later and must not date every visible ruin.",
    sources: ["hampi", "travellers"],
    related: ["chola-temples", "delhi-sultanate", "ibn-battuta-india"],
    image:
      "A Hampi monument or urban plan with construction phase; flag sixteenth-century buildings as later context.",
  },
];
