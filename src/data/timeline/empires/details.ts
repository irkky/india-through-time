import type { HistoricalSource } from "@/types/history";
import { empireSources as s } from "./sources";

type Detail = { title: string; text: string; source: HistoricalSource; locator: string };
const note = (title: string, text: string, source: HistoricalSource, locator: string): Detail => ({
  title,
  text,
  source,
  locator,
});

/** Expanded reading stays separate from short, scroll-paced scene copy. */
export const empireDetails: Readonly<Record<string, readonly Detail[]>> = {
  mahajanapadas: [
    note(
      "Sixteen names, changing political worlds",
      "A common reading of the Buddhist list gives Anga, Magadha, Kashi, Kosala, Vajji, Malla, Chedi, Vatsa, Kuru, Panchala, Matsya, Shurasena, Ashmaka, Avanti, Gandhara and Kamboja. The linked translation uses Vaccha for Vatsa and Persia for Kamboja. The discourse uses sovereignty over sixteen countries as a comparison for religious observance.",
      s.sixteenCountries,
      "AN 8.42, the comparison between ruling sixteen countries and observing the sabbath",
    ),
    note(
      "Compare the Jain list",
      "The Bhagavati Sutra list includes Malaya and Vanga and omits Gandhara and Kamboja. Vanga also appears in some readings of the Buddhist list in place of Vatsa. The number sixteen therefore does not identify a single agreed set of states.",
      s.bhagavatiStates,
      "Political conditions; the list of janapadas attributed to the Bhagavati Sutra",
    ),
    note(
      "What an assembly tells us",
      "The Mahaparinibbana Sutta opens with the Magadhan ruler Ajatashatru considering an attack on the Vajjis. The discourse presents frequent meetings and collective decisions as strengths of Vajji. It offers evidence for how assemblies were remembered, while leaving many questions about participation and actual procedure unanswered.",
      s.vajjiAssemblies,
      "DN 16, opening sections on Ajatashatru and the conditions for Vajji's welfare",
    ),
    note(
      "Read the Vaishali site in phases",
      "Excavation across the ramparts at Raja Vishal ka Garh revealed successive defence walls attributed to the Shunga, Kushana and early Gupta periods. Finds at the site extend back to the sixth century BCE. Use the photograph to locate the remains and the excavation record to distinguish their dates.",
      s.vaishaliRampart,
      "Protected monument no. 70, excavated defence-wall phases",
    ),
  ],
  "ganga-urban-life": [
    note(
      "Recognising Northern Black Polished Ware",
      "The British Museum describes a fine, wheel-thrown ceramic with thin walls and a glossy dark surface, produced through controlled firing. Its collection terminology places production broadly around 600–200 BCE, especially 400–300 BCE. A site must still be dated from its own stratigraphy and associated material.",
      s.pottery,
      "Scope note",
    ),
    note(
      "Objects connect distant settlements",
      "Finds extend beyond the middle Ganga plain into Gandhara, peninsular India and neighbouring regions. Distribution can suggest movement of objects and contacts, but it cannot on its own reveal the route, merchant, price or identity of the person using a vessel. A labelled excavation photograph is more informative than an unidentified black bowl.",
      s.pottery,
      "Scope note: distribution",
    ),
    note(
      "A city and a possible workshop settlement",
      "At Rajghat, archaeologists traced a long sequence of occupation. Across the Ganga, the Ramnagar team proposed that workshops supplied fine pottery to nearby settlements, including Varanasi. Stone chips and finished and unfinished beads collected on the surface at Oriyaghat also point to possible bead making. A dated excavated workshop would provide stronger evidence for that activity.",
      s.ramnagarExcavation,
      "Puratattva 36, pp. 85–92, especially the introduction and concluding remarks on p. 89",
    ),
    note(
      "What charred crops tell us",
      "At Rajdhani in present-day Maharajganj, Uttar Pradesh, researchers identified charred rice, hulled barley, lentils and several other pulses in Early Historic deposits. The finds show a range of plants used at one settlement. They cannot establish what share of the harvest a city received or how much each crop contributed to people's diets.",
      s.rajdhaniPlantRemains,
      "Project 11.1, pp. 43–44, Early Historic Rajdhani plant remains and photograph plate",
    ),
  ],
  "magadha-rise": [
    note(
      "Resources and geography",
      "Magadha combined productive land with access to iron-bearing areas, elephants and river transport. Rajagriha occupied a hill-ringed setting; Pataliputra's river connections offered different advantages. These conditions help explain political possibilities without making expansion inevitable.",
      s.states,
      "Section 2.2: Magadha",
    ),
    note(
      "Landscape is not a reign date",
      "The Rajgir photograph provides landscape context. Connecting a visible wall phase to Bimbisara or Ajatashatru requires a dated excavation or survey.",
      s.states,
      "Sections 2.2 and 8: interpreting evidence",
    ),
    note(
      "An early account of Pataligama",
      "In the Mahaparinibbana Sutta, Magadha's ministers Sunidha and Vassakara fortify Pataligama against the Vajjis. The narrative connects the settlement to rivalry across the Ganga and anticipates its importance for trade. It does not give a construction date or say when the court formally transferred there.",
      s.pataligamaFort,
      "DN 16, Chapter 1, paragraphs 26–28",
    ),
    note(
      "Timber and stone from different contexts",
      "At Bulandi Bagh the 1926–27 excavators exposed two rows of upright timbers. Other excavations found remains at several locations beneath modern Patna. The existing Kumrahar pillar photograph provides a later Mauryan comparison. Read the wooden structure and the pillared hall as separate archaeological contexts.",
      s.pataliputraExcavation,
      "Introduction: earlier excavations and the Bulandi Bagh timber structure",
    ),
    note(
      "How archaeologists revisit the city plan",
      "Waddell's 1903 plan records where early investigators reported ruins. Later research combines excavation records with satellite imagery and evidence of former river channels. Rajani and Singh propose a revised location for the main fortified area; their reconstruction shows why a single survey cannot settle the city's extent.",
      s.pataliputraResearch,
      "Publication summary: archaeology, geospatial analysis and former river channels",
    ),
  ],
  "mahavira-jain-traditions": [
    note(
      "Five vows and different commitments",
      "The five vows concern non-violence, truthfulness, not taking what has not been given, chastity and non-possession. Monks and nuns undertake the stricter great vows, or mahavratas. Householders may take limited vows, or anuvratas, adapted to life outside the monastic community.",
      s.jainVows,
      "The five great vows and their limited forms for householders",
    ),
    note(
      "Liberation and the living soul",
      "Jain thought distinguishes living souls, or jivas, from non-living reality. It understands karma as a subtle material that binds to the soul. Restraint helps stop new karmic bondage, while disciplined practice sheds accumulated karma. Liberation, or moksha, means release from karmic bondage and rebirth.",
      s.jain,
      "Metaphysics; Ethics",
    ),
    note(
      "Mahavira in a Buddhist source",
      "Buddhist discourses refer to Mahavira as Nigantha Nataputta. Samyutta Nikaya 41.8 depicts him arriving with Jain ascetics and speaking with the householder Citta and his companions. The account shows how a Buddhist tradition remembered Jain teachers and their interactions with lay people.",
      s.buddhistAccountOfMahavira,
      "SN 41.8, opening encounter with Citta",
    ),
    note(
      "A later account of the path",
      "The opening of the later Tattvartha Sutra brings together right view, right knowledge and right conduct as the path to liberation. The work gives a systematic account of Jain teaching and is recognized by both Digambara and Svetambara traditions.",
      s.tattvarthaSutra,
      "Verse 1.1 and the discussion of the two traditions",
    ),
  ],
  "taxila-northwest": [
    note(
      "Read a town through everyday remains",
      "Bhir's exposed houses are separated by irregular streets and lanes. The protected-site inventory records storage jars, pottery, terracotta toys, beads, metal objects and other domestic material. These finds make household activity visible alongside the better-known stories of rulers and armies.",
      s.bhirHeritage,
      "Description; recovered objects",
    ),
    note(
      "Keep the settlement phases separate",
      "Bhir's irregular lanes belong to the earlier historic settlement. UNESCO places the establishment of the fortified, grid-plan city of Sirkap in the second century BCE and identifies Sirsukh as a later Kushan city. The World Heritage property includes all three sites as well as the earlier mound at Saraikala.",
      s.taxila,
      "Outstanding Universal Value: settlement sequence",
    ),
    note(
      "Read the excavations in layers",
      "Marshall's account describes four successive layers at Bhir Mound. The deepest was especially difficult to date. Features such as soak-wells recur across layers, so the form of a single feature cannot date it by itself. The archival and modern photographs show the excavated settlement from two points in its modern history.",
      s.bhirExcavations,
      "Bhir Mound: age of the superimposed settlements",
    ),
    note(
      "What the coin hoard can date",
      "The 1924 find included local punch-marked coins and silver bars alongside coins of more distant origins. The youngest coin provides an earliest possible burial date. The coins may have circulated for different lengths of time, so the deposit cannot date the founding of Bhir Mound or identify the route a particular coin took.",
      s.bhirHoard,
      "Part I, the hoard found at Bhir Mound in 1924",
    ),
  ],
  "buddha-early-sangha": [
    note(
      "Suffering and the path of practice",
      "The Four Noble Truths address suffering, its arising, its cessation and the path toward cessation. The eightfold path brings together understanding and intention, speech and conduct, livelihood, effort, mindfulness and concentration. It is a programme of practice rather than a list of disconnected beliefs.",
      s.buddha,
      "Four Noble Truths; Buddhist Ethics",
    ),
    note(
      "Sources, community and historical portraits",
      "Recitation helped preserve the teachings before surviving written copies. Buddhist sources distinguish ordained monks and nuns from lay followers, and distinguish the commitments of monastics from those of households. Later texts and images help trace how these communities remembered the Buddha.",
      s.buddha,
      "1b Sources; 5 Buddhist Ethics",
    ),
    note(
      "How the sangha organised its year",
      "The Vinaya, a collection of monastic rules, describes a period of residence during the rains, known as vassa. The chapter allows brief trips for defined duties, including some requests from lay supporters. These rules show how a community could organise travel, residence and relations with households. Their account of how each rule began comes from a transmitted tradition.",
      s.sanghaRains,
      "Mahavagga III, chapters 1–2 and 5: rainy-season residence and seven-day leave",
    ),
    note(
      "Sarnath grew into a monastic centre",
      "Buddhist tradition identifies Sarnath near Varanasi with the Deer Park where the first teaching took place. ICOMOS reports limited pre-Mauryan remains and records an inscribed Ashokan pillar as evidence for a formal monastic complex in the Mauryan period. The surviving stupas, shrines and monastery foundations span multiple building phases. The site photograph does not date individual foundations.",
      s.sarnathArchaeology,
      "Description of the property: archaeological remains of Sarnath and the Ashoka Pillar",
    ),
    note(
      "A surviving manuscript from Gandhara",
      "The Library of Congress dates its birch-bark scroll to around the first century BCE or first century CE. The fragments preserve Gandhari in Kharoshthi script and show how Buddhist literature circulated in the northwest. The age of this copy gives a point of reference for transmission. How long the text circulated before it was written on this scroll remains uncertain.",
      s.gandharaScroll,
      "Gandhara Scroll: date, script, contents and digitisation",
    ),
  ],
  "early-punchmarked-money": [
    note(
      "From a weighed blank to a marked coin",
      "A punch makes one impression on the metal blank, so several tools can leave separate and sometimes overlapping marks. The Cleveland coin shows a radiating mark, a geometric motif and an animal on the photographed face. Its catalogue gives the object's dimensions. A photograph alone cannot establish its weight or the silver's purity.",
      s.rajasthanPunchMarkedCoin,
      "Description, measurements and object photograph",
    ),
    note(
      "Weight and regional exchange",
      "The British Museum's money gallery compares early coins from Gandhara with imported silver of comparable weight and presents a Magadha coin separately. Weighing pieces made different shapes comparable within a system. Similar weights can suggest contact or a shared standard, while the route of an individual coin requires other evidence.",
      s.money,
      "Case 1: India, early coins and coins in trade",
    ),
    note(
      "A catalogue example with measurements",
      "British Museum coin 1869,1203.48 is silver, weighs 3.51 grams and measures 22.5 by 10 millimetres. Its catalogue records five obverse punches and one bold reverse mark, with a broad 300–150 BCE production range. This later comparison demonstrates continued use beyond the earliest coinage horizon.",
      s.coin,
      "Description; production date; dimensions",
    ),
    note(
      "Compare the photograph carefully",
      "The gallery includes two different two-face photographs: the original teaching example and the Magadha karshapana photographed by Classical Numismatic Group. The original photograph's filename says Mauryan while its description attributes it to the Nandas. The British Museum specimen cited for its measurements is separate from both illustrated coins.",
      s.coin,
      "Object-specific catalogue identification; compare the gallery's separate provenance",
    ),
    note(
      "Why hoards matter for dating",
      "Joe Cribb compared bent bars buried with datable Greek coins at Chaman Hazouri and Bhir Mound. The associated coins help set an earliest possible burial date for each deposit. Older pieces can circulate before burial, and resemblance between separate finds gives a relative comparison. Neither observation fixes the date of the first punch-marked issue.",
      s.earlyCoinHoards,
      "Hoard 433 and the comparison with Chaman Hazouri and Taxila Bhir Mound, pp. 278–281",
    ),
  ],
  "alexander-taxila": [
    note(
      "A visit within an existing urban history",
      "Taxila was already a settlement when Alexander arrived in 326 BCE. The encounter belongs within the history of Bhir rather than the later planned city of Sirkap. Using a later city's plan to illustrate his arrival would compress different archaeological phases into one scene.",
      s.bhir,
      "Description: settlement and Alexander's visit",
    ),
    note(
      "How to read Cunningham's map",
      "The upper panel traces Cunningham's nineteenth-century proposal through Gandhara to the Indus. The lower panel places Bhir, Sirkap and Sirsukh near one another. Those sites represent different stages of urban settlement. The red line and labels such as Aornos record the author's identifications, which should be checked separately from the attested visit to Taxila.",
      s.cunninghamTaxilaMap,
      "Map IV, Gandhara and the position of Taxila",
    ),
    note(
      "Taxila's ruler chose cooperation",
      "Arrian reports that after the Indus crossing, Taxila's ruler Taxiles, also known as Ambhi, received Alexander. He describes gifts, envoys from neighbouring rulers and troops led by Taxiles and other local chiefs joining the march towards the Hydaspes. Arrian wrote centuries after the event. His figures and account of the agreement are evidence of what the text reports, with no surviving agreement to verify its terms.",
      s.arrianTaxila,
      "Book V.3 and V.8: gifts, the visit and the departure from Taxila",
    ),
    note(
      "From Taxila to the Hydaspes",
      "The meeting at Taxila preceded the battle with Porus at the Hydaspes, the present-day Jhelum River. Arrian says Alexander confirmed Porus's rule and assigned him further territory after the battle. The army reached the Hyphasis, the present-day Beas, before turning back. These episodes distinguish negotiation, battle and the limits of the eastward campaign.",
      s.arrianTaxila,
      "Book V.8–19 and V.25–29: the Hydaspes and the halt at the Hyphasis",
    ),
    note(
      "What the silver image commemorates",
      "Compare the horseman and elephant on the medallion with Arrian's account of Porus. The British Museum describes the design as likely linked to the campaign but notes that the horseman and elephant rider are interpreted figures and that the production place is uncertain. Its imagery expresses a claim about victory and cannot locate the encounter or establish a mint at Taxila.",
      s.hydaspesMedallion,
      "Catalogue discussion of the decadrachm series, imagery and possible place of production",
    ),
  ],
  "mauryan-empire": [
    note(
      "From Nanda Magadha to Mauryan rule",
      "Chandragupta founded the Mauryan dynasty in the late fourth century BCE. Later Buddhist, Jain and Sanskrit accounts associate his rise with the end of Nanda rule and preserve different stories about his adviser Chanakya. The sequence of his early campaigns and the exact date of his accession remain uncertain.",
      s.jansariChandragupta,
      "Ch. 1: the rise to power and reconstruction of the chronology",
    ),
    note(
      "An agreement on the northwestern frontier",
      "Strabo says Seleucus I transferred territories near the Indus to Sandrocottus, the Greek name for Chandragupta, and received five hundred elephants. He also mentions terms involving intermarriage, without naming the people involved. The account establishes a diplomatic relationship while leaving the exact territorial settlement open to interpretation.",
      s.straboMauryanAgreement,
      "Geography XV.2.9: terms as reported by Strabo",
    ),
    note(
      "Governing from several centres",
      "Pataliputra, Taxila, Ujjayini, Tosali and Suvarnagiri are identified as major political centres. Distance and regional conditions complicate any picture of identical administration everywhere. Roads, rivers and communication mattered to maintaining authority.",
      s.states,
      "Section 3.2: administering the empire",
    ),
    note(
      "Different kinds of historical testimony",
      "Megasthenes' account survives through later writers rather than as an intact contemporary book. The Arthashastra is a treatise with a complex textual history, not a document that can simply be overlaid on every Mauryan province. Compare prescriptions about government with inscriptions and excavated remains before drawing an organisational chart.",
      s.states,
      "Section 3.1: sources for the Mauryas",
    ),
    note(
      "Pataliputra in a Greek account",
      "Strabo places Palibothra near the confluence of the Ganga and another river. He describes a timber enclosure and a ditch and names Megasthenes as an envoy to Chandragupta. Compare those reported features with the excavated remains from Patna. Pinning a written description to a particular trench requires location and dating evidence.",
      s.straboMauryanCourt,
      "Geography XV.1.36: the city and the embassy",
    ),
    note(
      "Reading the grid at Kumrahar",
      "Spooner's plan plots the traces interpreted as column positions and preserves the orientation and scale of the excavation. It shows an early stage of archaeological recording. The hall's arrangement is easier to establish than its use, the form of its roof or the identity of the ruler who commissioned it.",
      s.kumraharSpooner,
      "Plate XLI and pp. 58–61, 80: column traces, plan and proposed functions",
    ),
    note(
      "A later architectural find at Bulandi Bagh",
      "L. A. Waddell found the carved capital in 1895 at Bulandi Bagh. The Bihar Museum places it around Ashoka's reign or shortly afterwards. Its rosettes, scrolls and leaf carving show the detail of later monumental work at the capital. Its findspot and date are distinct from the question of who built the Kumrahar hall.",
      s.biharMuseumCapital,
      "Object description: findspot and dating",
    ),
  ],
  "mauryan-ringstone": [
    note(
      "A compact object record",
      "Accession 1987.142.391 identifies this fragment precisely. The museum lists stone as the material and sculpture as its classification; it entered the collection as Samuel Eilenberg's gift in 1987. The acquisition year is modern collection history, not the date of manufacture.",
      s.ring,
      "Artwork Details: medium, classification, credit and accession",
    ),
    note(
      "Observe before reconstructing",
      "The surviving fragment preserves carved figures and plant motifs around a central opening. Compare the intact edges with the broken area in the photograph. The teaching silhouette is deliberately simpler: it must not be read as a restoration of missing carving or proof of how the object was used.",
      s.ring,
      "Collection photograph and Artwork Details",
    ),
    note(
      "Read the fragment from the opening outward",
      "The Met's exhibition catalogue describes figures and palm trees on the sloping inner band, with a repeating cross-and-reel pattern set between cord-like borders. The close crop enlarges this area of the same museum photograph so the bands are easier to follow. The surviving arc gives only part of the original sequence.",
      s.ringstoneCatalogue,
      "Catalogue no. 3, p. 49: accession 1987.142.391 and the surviving carving",
    ),
    note(
      "Compare the order of the carved bands",
      "The complete Cleveland ring stone measures 10.2 cm across and adds a band of running animals to its figures, palms and geometric decoration. Follow those bands in toward the opening and compare them with the fragment. This ring stone preserves a different design and has its own accession number.",
      s.clevelandRingstone,
      "Object 1977.36: medium, dimensions and description",
    ),
    note(
      "Could the carving have served as a mould?",
      "The Met's complete 5.9 cm comparison pairs figures with aquatic plants. Its catalogue points to finds of gold foil alongside finely carved discs as evidence for a jewellery-making hypothesis. That comparison suggests a possible use for the object type, while confirming the fragment's use would require evidence tied to its own context or surface.",
      s.aquaticRingstone,
      "Collection interpretation: gold foil and the jeweller's mould hypothesis",
    ),
  ],
  "ashoka-rule": [
    note(
      "How the king is identified",
      "Piyadasi and Beloved-of-the-Gods appear in many proclamations. The Maski version of Minor Rock Edict I names Ashoka alongside the title Beloved-of-the-Gods. Comparing versions matters because historians can connect the title to the ruler even when an individual inscription gives only the title.",
      s.maskiAshokaEdict,
      "Maski, Minor Rock Edict I: opening royal formula",
    ),
    note(
      "Languages and audiences",
      "Ashoka's inscriptions commonly use Prakrit and Brahmi; northwestern records also employ Greek and Aramaic. Languages and scripts are different categories: a language names what is expressed, while a script names the writing system. Regional variation matters when comparing the inscriptions.",
      s.ashoka,
      "Accessible extract: languages and scripts",
    ),
    note(
      "Cross-checking the chronology",
      "References to Hellenistic rulers provide external chronological connections. They help historians situate Ashoka's reign, but a ruler mentioned in an inscription was not necessarily his subject. An inscription's message of influence or moral achievement is not an imperial boundary map.",
      s.ashoka,
      "Accessible extract: Hellenistic contemporaries",
    ),
    note(
      "From carved capital to inscribed shaft",
      "The lion capital crowned the Sarnath monument. The royal text was cut into the surviving lower shaft, where later inscriptions were also added. Hultzsch's impression isolates the Ashokan text and preserves evidence of damage near its opening. Use the photograph to locate the shaft remains and the numbered impression to examine the letters.",
      s.sarnathPillarRecord,
      "Sarnath pillar record: sandstone, damage and later inscriptions",
    ),
    note(
      "Read the Sarnath order in its own version",
      "Ashoka's order concerns division within the Buddhist monastic community. In Hultzsch's Sarnath transcription, passages e–h direct that the message reach monks and nuns, that a copy be kept by officials and another with lay followers, and that officials attend the observance day. The numbered impression shows why an editor marks missing or restored letters in brackets.",
      s.sarnathSchismEdict,
      "Minor Pillar Edict at Sarnath, passages d–h; Hultzsch, pp. 161–164",
    ),
    note(
      "How the king described public works",
      "Pillar Edict VII at Delhi–Topra claims that trees were planted and wells and drinking places provided along roads. It also names officers responsible for promoting dhamma among different communities. The inscription dates its writing to twenty-seven years after consecration. Such claims show what the court publicised and can be investigated separately from what was carried out.",
      s.delhiTopraEdictVII,
      "Pillar Edict VII, passages r–t, y–aa and qq–ss",
    ),
  ],
  "kalinga-war": [
    note(
      "Two kinds of Kalinga evidence",
      "The war and its reported losses appear in Major Rock Edict XIII. The separate Kalinga edicts address officials and the treatment of people under government. Their concerns include impartial justice and avoiding unjust imprisonment. These are related sources, not interchangeable copies of one text.",
      s.edicts,
      "Major Rock Edict XIII; Separate Kalinga Edict I",
    ),
    note(
      "Why the image caption matters",
      "The Dhauli photograph locates an edict site in Kalinga. It does not show a battle or the casualty passage of Edict XIII: Dhauli's inscriptional selection differs from the full major-rock series. Treat the image as site context and use the cited translation to examine the war narrative.",
      s.edicts,
      "Notes 1 and 30; Kalinga Rock Edicts",
    ),
  ],
  "ashoka-dhamma": [
    note(
      "Policies to compare",
      "Rock Edict II discusses care for humans and animals; V describes dhamma officials; XII encourages restraint when speaking about other traditions. Reading these separately shows the programme's range rather than reducing dhamma to a single slogan.",
      s.edicts,
      "Major Rock Edicts II, V, XII",
    ),
    note(
      "Persuasion and royal power",
      "A call for consideration remains a royal command. Ask who is addressed and what conduct is requested. Policy statements do not directly reveal ordinary people's responses.",
      s.edicts,
      "Major Rock Edicts VI, XIII; Pillar Edict VII",
    ),
  ],
  "barabar-ajivikas": [
    note(
      "Sudama's two connected spaces",
      "The heritage record describes a rectangular outer room connected through a narrow passage to a circular inner chamber. The outer space has a vaulted roof and the inner chamber a domed ceiling. This spatial arrangement is more informative than treating all Barabar caves as identical hollows.",
      s.caves,
      "Section 3.4: Sudama cave",
    ),
    note(
      "Dedication is evidence of patronage",
      "Sudama's dedication names the Ajivikas and Ashoka's twelfth year since consecration. Nearby caves have their own inscriptions and building histories. The new photograph identifies Sudama's exterior; it is not an interior survey, an acoustic measurement or a dated plan of every cave.",
      s.caves,
      "Sections 3.3–3.4: inscriptions and architecture",
    ),
  ],
  "sanchi-mauryan-core": [
    note(
      "A sequence of construction",
      "UNESCO distinguishes the early brick stupa and Ashokan pillar from enlargement under the Shungas and later ornamentation associated with Satavahana patronage. Subsequent shrines and monastic buildings extended the site's history far beyond the Mauryan period.",
      s.sanchi,
      "Outstanding Universal Value: architectural phases",
    ),
    note(
      "Reading the present-day photograph",
      "The dome, enclosure, paths and carved gateway belong to a monument with successive phases. A visitor sees the accumulated result, not a single third-century BCE design. The dashed teaching outline explains the idea of enlargement; only a published phase plan should be used to assign a particular wall or gateway to a date.",
      s.sanchi,
      "Brief synthesis; integrity and authenticity",
    ),
  ],
  "ashoka-lumbini": [
    note(
      "A visit and a fiscal provision",
      "The pillar text dates the visit to the twentieth year after consecration. In the cited translation it also records a tax exemption and a reduced produce share for Lumbini. The record concerns both recognition of a sacred place and a royal administrative provision.",
      s.edicts,
      "Minor Pillar Edict I; note 44",
    ),
    note(
      "Two dates must stay separate",
      "The monument is evidence for recognition of the birthplace in Ashoka's time. It is not a contemporary birth register for the Buddha. The modern photograph likewise has its own date, 2013, and shows a protected site with present-day surroundings.",
      s.lumbini,
      "Brief synthesis; authenticity",
    ),
  ],
  "mauryan-successors": [
    note(
      "Continuity visible at Sanchi",
      "Sanchi's enlargement and later additions show how religious places could attract patronage across changes in political rule. This is a concrete example of continuity, not evidence that every former Mauryan province followed the same trajectory.",
      s.sanchi,
      "Outstanding Universal Value: successive patrons",
    ),
    note(
      "Build the next comparison region by region",
      "The dynastic endpoint around 185 BCE is a useful navigation anchor. The next step is to compare dated inscriptions, coin series and settlement sequences for individual regional powers. An empty map is preferable to colouring the entire former empire as the territory of a single successor.",
      s.maurya,
      "Dynastic chronology; use with regional evidence",
    ),
  ],
};
