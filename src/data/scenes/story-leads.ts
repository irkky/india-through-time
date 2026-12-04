// Short exhibit copy. The reader and evidence panel retain the full, sourced account.
const leads: Readonly<Record<string, string>> = {
  "lower-palaeolithic-scaffold":
    "Acheulian layers at Attirampakkam preserve handaxes and cleavers and date to about 1.51 million years ago.",
  "attirampakkam-middle-palaeolithic":
    "Around 385,000 years ago, toolmakers at Attirampakkam began making smaller tools from prepared stone cores.",
  "sandhav-coastal-occupation":
    "Survey and excavation at Sandhav document Middle Palaeolithic occupation in Kachchh around 114,000 years ago.",
  "dhaba-toba-sequence":
    "Stone tools from Dhaba trace a continuing toolmaking tradition across the Toba eruption about 74,000 years ago.",
  "jwalapuram-toba":
    "At Jwalapuram, archaeologists found Middle Palaeolithic tools both below and above layers of Toba ash.",
  "dhaba-microliths":
    "Around 48,000 years ago, people at Dhaba made microliths alongside tools made with Levallois techniques.",
  "mehtakheri-microblades":
    "Deposits at Mehtakheri preserve microblades dating to about 45,000 years ago.",
  "jwalapuram-rockshelter":
    "Excavations at Jwalapuram Locality 9 trace microlithic toolmaking back about 35,000 years.",
  "mesolithic-regional-overview":
    "Indian Mesolithic sites preserve small stone tools, traces of habitation and burials from a wide range of dates.",
  "lahuradewa-rice-use":
    "Charred grains at Lahuradewa document early rice use. Whether people gathered or cultivated the rice remains debated.",
  "mehrgarh-aceramic-cemetery":
    "A 2025 study of tooth enamel proposes a later date for the aceramic cemetery at Mehrgarh.",
  "bagor-mesolithic":
    "At Bagor on the Kothari River, excavations uncovered small stone tools, animal remains and burials.",
  "balathal-ahar-banas":
    "At Balathal, Ahar-Banas villagers built houses of stone and mud and left traces of food processing and storage.",
  "chopani-mando-late-phase":
    "Late occupation at Chopani Mando left hut floors, small stone tools, grinding equipment and handmade pottery.",
  "harappa-ravi-phase":
    "Houses, pottery and bead-making debris reveal everyday life at Harappa before it became a city.",
  "burzahom-neolithic":
    "At Burzahom in Kashmir, people lived in pit dwellings before building structures above ground.",
  "southern-neolithic-ashmounds":
    "Neolithic herders in the southern Deccan burned accumulated cattle dung, leaving large mounds of ash.",
  "dholavira-water-city":
    "Dholavira’s residents built reservoirs and channels to collect water from seasonal streams.",
  "harappa-kot-diji-phase":
    "After its Kot Diji phase, Harappa developed into a mature city around 2600–2500 BCE.",
  "gufkral-aceramic":
    "At Gufkral in Kashmir, the earliest Neolithic phase lacked pottery. Pottery appears in later layers.",
  "indus-valley-civilization":
    "Harappa grew into a major urban centre connected with other cities, towns and farming settlements.",
  "rakhigarhi-cemetery":
    "Excavations at Rakhigarhi’s cemetery documented graves, pottery and human remains between 2013 and 2016.",
  "mohenjo-daro-urban-life":
    "Mohenjo-daro’s residents built brick houses, wells, drains and the Great Bath within an organised street network.",
  "harappan-craft-workshops":
    "Tools, unfinished beads and workshop waste show how Harappa’s craftspeople worked agate and steatite.",
  "indus-seals-writing":
    "An Indus seal pairs a short inscription with an animal often called a unicorn. Its impression reverses the design.",
  "harappan-weights":
    "A small chert weight from Mohenjo-daro preserves evidence of standardised measurement in Harappan exchange.",
  "indus-food-farming":
    "Plant remains show that Indus farmers grew different combinations of winter and summer crops across the region.",
  "lothal-crafts-exchange":
    "Lothal’s streets, drains, bead-making remains and brick-lined basin preserve evidence of an urban trading settlement.",
  "kayatha-culture":
    "Painted pottery, copper implements, stone blades and beads occur together in Kayatha assemblages.",
  "late-harappan-regionalisation":
    "After the Mature Harappan phase, settlement patterns changed at different rates across the region.",
  "early-iron-ganga-vindhyas":
    "Dated layers in the Ganga–Vindhya region yielded iron objects, furnaces and waste from iron production.",
  "mahagara-neolithic":
    "Mahagara forms part of the Vindhyan Neolithic record of food production, including regional evidence of rice cultivation.",
  "malwa-villages":
    "At Navdatoli, Malwa villagers built round and rectangular houses and combined farming, herding and hunting.",
  "inamgaon-settlement":
    "House plans at Inamgaon reveal how a Chalcolithic community beside the Ghod River organised domestic space.",
  "rigvedic-oral-traditions":
    "The Rigveda preserves orally transmitted hymns about ritual, deities and the social world of its composers.",
  "painted-grey-ware":
    "Painted Grey Ware pottery links settlement finds at Hastinapura, Ahichchhatra and Bhagwanpura.",
  "later-vedic-societies":
    "Later Vedic texts describe agrarian expansion, larger political formations and increasingly elaborate royal rituals.",
  "early-upanishads":
    "Early Upanishads explored the self, knowledge and ultimate reality through dialogue and debate.",
  mahajanapadas:
    "Buddhist and Jain texts describe sixteen major states with different forms of rule, though their lists differ.",
  "ganga-urban-life":
    "As farming and crafts expanded, towns grew in the Ganga region and distinctive polished pottery entered the record.",
  "magadha-rise":
    "Magadha expanded between the sixth and fourth centuries BCE. Its capital shifted from Rajagriha to Pataliputra.",
  "mahavira-jain-traditions":
    "Jain tradition honours Mahavira as its twenty-fourth tirthankara and places non-violence at the heart of spiritual discipline.",
  "taxila-northwest":
    "At Taxila, Bhir Mound preserves house foundations and irregular streets from an early historic settlement.",
  "buddha-early-sangha":
    "Gautama Buddha taught a path to liberation from suffering. Early communities passed his teachings on orally.",
  "early-punchmarked-money":
    "Early mints cut silver into coins and stamped them with separate punches.",
  "mauryan-empire":
    "Chandragupta established Mauryan power around 321 BCE and connected the Ganga heartland with the northwest.",
  "mauryan-ringstone":
    "A ringstone fragment in The Met preserves carvings of goddesses and palm trees from the third–second century BCE.",
  "ashoka-rule":
    "Ashoka had royal instructions inscribed on rocks and pillars, often dating them by years since his consecration.",
  "kalinga-war":
    "Ashoka’s thirteenth major rock edict records the conquest of Kalinga and his remorse over deaths and deportations.",
  "ashoka-dhamma":
    "Ashoka’s edicts urged care for living beings and respect among religious communities.",
  "barabar-ajivikas":
    "Polished rock-cut chambers at Barabar preserve inscriptions documenting Mauryan patronage of ascetic communities.",
  "sanchi-mauryan-core":
    "A brick stupa and a monumental pillar marked Sanchi before later patrons enlarged the site and added gateways.",
  "indo-greek-india":
    "Indo-Greek rulers governed lands south of the Hindu Kush during the second and first centuries BCE.",
  "mauryan-successors":
    "Mauryan rule continued after Ashoka until about 185 BCE as political authority became more regional.",
  "gupta-world":
    "Gupta rulers expanded through warfare and alliances and supported developments in sculpture, religion and literature.",
  "bihar-buddha-bronze":
    "A copper-alloy Buddha, probably from Bihar, raises one hand in a gesture of reassurance.",
  "chola-temples":
    "Chola patrons built monumental temples at Thanjavur, Gangaikondacholisvaram and Darasuram.",
  "indian-devotional-dialogues":
    "Bhakti and Sufi communities developed distinct devotional traditions that sometimes interacted.",
  "calicut-1498":
    "Vasco da Gama's fleet reached Calicut in 1498 and sought access to a spice trade already organised by Malabar's rulers and merchants.",
  "deccan-sultanate-cultures":
    "Five sultanates emerged from the Bahmani realm and patronised painters, metalworkers, weavers and builders across the Deccan.",
  "goa-1510":
    "Bijapur briefly recovered Goa in 1510 before Albuquerque’s forces retook the city on 25 November and began turning its port into a colonial base.",
  "sur-currency":
    "Sher Shah’s monetary system included a silver rupiya, an important predecessor of later rupee coinage.",
  "fatehpur-sikri":
    "In the 1570s, Akbar developed Fatehpur Sikri as an imperial capital with palaces, courtyards and places of worship.",
  "textile-workshops":
    "Indian textile makers wove, dyed, printed and painted fabrics for customers at home and overseas.",
  "taj-mahal":
    "Shah Jahan commissioned the Taj Mahal, a riverfront mausoleum and garden complex, in memory of Mumtaz Mahal.",
  "tegh-bahadur-1675":
    "Guru Tegh Bahadur was executed in Delhi in 1675. Sikh tradition honours his defence of religious conscience.",
  "nadir-delhi":
    "Nadir Shah’s army defeated Mughal forces at Karnal in 1739 and then occupied and sacked Delhi.",
  "freedom-lahore-resolution":
    "In March 1940, the Muslim League sought a new constitutional arrangement for Muslim-majority regions of northwestern and eastern India.",
  "republic-kargil":
    "In 1999, Indian forces fought to remove Pakistani positions from heights in the Kargil region.",
  "republic-maratha-unesco":
    "In 2025, UNESCO added twelve Maratha forts in Maharashtra and Tamil Nadu to the World Heritage List.",
};

export function storyLead(id: string, description: string) {
  return leads[id] ?? description;
}
