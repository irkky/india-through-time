import type { HistoricalSource } from "@/types/history";

/** Object-specific reading guidance, separate from political chronology. */
export const classicalEvidence: Readonly<
  Record<string, { text: string } & ({ tag: string; need: string } | { tag?: never; need?: never })>
> = {
  "indo-greek-india": {
    text: "Each image shows both faces. Compare the Apollodotus coins' animals with Menander's Athena and Antialkidas's Zeus holding Nike. The Welsh find record and the Antialkidas auction catalogue give measurements for those exact coins. The two Apollodotus photographs document the designs, but their records still leave specimen weights, mints and archaeological findspots unverified. Approximate catalogue dates may differ between scholars.",
  },
  "ajanta-caves": {
    text: "Compare the plain stupa in Cave 10 with the seated Buddha carved on the front of Cave 26's stupa. Both worship halls have a rounded end and an aisle beside the columns. Cave 10 also received later paintings, so the hall's early date cannot date everything visible inside it. Padmapani belongs to the later Cave 1 murals. The photograph preserves losses in the painted surface and shows one detail of a larger programme.",
  },
  "kushan-connections": {
    text: "Compare the deeply cut robe folds and surviving halo of Cleveland's standing Buddha from Gandhara with the sandstone, seated posture and surviving robe folds of its Mathura Buddha. The museum dates the Gandharan figure to 150–200 CE and the Mathura figure to the 200s CE. These are two workshop examples, and neither museum attribution identifies a specific excavation findspot.",
  },
  "gupta-world": {
    text: "The lyrist coin depicts a royal musician with a seated deity on the reverse. It shows how kingship was presented on a specific CNG specimen. The pillar impression reproduces Harishena's fourth-century praise inscription. The same pillar also bears older inscriptions of Ashoka and later inscriptions, including one of Jahangir. The Pune charter records the terms of a grant, while the two sculptures show different religious settings. The Udayagiri date of Gupta year 82 comes from Cave 6. The pictured Varaha relief is in Cave 5.",
  },
  "nalanda-learning": {
    text: "Temple 3 and its decorated niche show one part of Nalanda's religious architecture. The Monastery 1 photograph shows a passage to residential cells. The Monastery 6 drawing shows how cells, a verandah, a courtyard and shrines fitted together in a separate building. Both monasteries were rebuilt over time. The Archaeological Survey of India also repaired brickwork, so the surviving walls cannot all be assigned to one phase.",
  },
  "aryabhata-499": {
    text: "The gallery reproduces three pages of Hendrik Kern's 1874 printed Sanskrit edition. On pages 25, 76 and 58, the indented verses and surrounding commentary show how readers encountered both Aryabhata's rules and later explanations. The British Library catalogues a Grantha-script palm-leaf copy dated 1810 with parts of the chapters on time and the sphere. Its catalogue supplies a manuscript reference and description, while the gallery shows the separately published edition.",
  },
  "tamil-devotion": {
    text: "Ammaiyar holds cymbals in the late-thirteenth-century bronze. Sambandar holds a bowl and raises one hand in the late-eleventh-century bronze. Both show how later artists remembered the poet-saints, drawing on sacred biography. The 2025 photograph shows how the Vishnu temple associated with Andal looks today.",
  },
  "bihar-buddha-bronze": {
    text: "The first three photographs all show Met 69.222. The raised palm and folds can be read from the surface, and the linked X-rays reveal internal features. The Cleveland standing Buddha has its own dated dedication. The later seated Akshobhya has a documented Kurkihar association in Cleveland's catalogue. Neither comparison fixes a findspot or identifies a workshop for the Met bronze.",
  },
  "ellora-caves": {
    text: "The modern photographs show surviving features of four caves. Kailasa's tower and courtyard belong to the same Hindu monument. Caves 10 and 12 have different layouts within the Buddhist group, while the carved pillar from Indra Sabha comes from the Jain group. The survey plan records their positions along the cliff in the nineteenth century. Cave-specific dating comes from archaeological study and remains approximate.",
  },
  "pallava-mahabalipuram": {
    text: "Compare the assembled masonry of the Shore Temple with the Dharmaraja Ratha, carved from one mass of rock. At the Mahishasuramardini Mandapa, the cliff remains around the entrance and above the hall. The separate Olakkanesvara Temple sits on top of that same outcrop. The photographs show the surviving forms. Attribution and dating come from archaeological surveys.",
  },
  "brahmagupta-628": {
    text: "Compare verses 18.30–35 in the 1902 Sanskrit edition with the corresponding passage in Colebrooke’s 1817 translation, where the numbered rules run from 31 to 36. Colebrooke uses “cipher” to mean zero. The Sanskrit print includes Dvivedin’s commentary alongside Brahmagupta’s verses.",
  },
  "pattadakal-chalukya": {
    text: "The photographs show how the towers and porches differ across Pattadakal. Burgess’s 1874 plan documents the layout of Pattadakal’s Virupaksha Temple. The 1881 facsimile reproduces one inscription from its east porch. Fleet’s transcription and translation explain whose privileges the text records.",
  },
  "khajuraho-chandella": {
    text: "The wide photographs show the relation of the towers to the platforms and carved walls. The Ganesha detail comes from the south exterior wall of Lakshmana’s hall. Parsvanatha is a separate Jain monument in the Eastern Group. The 1892 facsimile reproduces the Lakshmana inscription, and Kielhorn’s edition supplies the text and English translation.",
  },
  "chola-temples": {
    text: "Compare the shrine tower at Gangaikondacholapuram with Thanjavur’s tower and the carved chariot steps at Darasuram. The 1891 printed translation documents an inscription from the central shrine at Thanjavur. The festival photograph records living worship in 2025 and includes later structures and lighting. The sanctuary illustration has no visible scale or phase key.",
  },
  "rani-ki-vav": {
    text: "UNESCO describes seven levels of stairs and four pavilions. The overview and fourth-level photograph show different points along the same descent. The shaft photograph shows the circular draw well beyond the rectangular tank. UNESCO identifies smooth, undecorated masonry as a sign of certain conservation repairs. The photographs show the conserved monument as it survives today.",
  },
  "hoysala-temples": {
    text: "The photographs show how carved horizontal bands wrap around buildings with different plans. At Somanathapura, short inscriptions appear on frieze ledges and on the bases of some larger sculptures. The photographer reads the name in the frieze close-up as Bhameya. For specific published attributions, use Narasimhachar’s survey and the captions on Plate XIX, where some of the stone lettering is hard to read in the scan.",
  },
  "indian-devotional-dialogues": {
    text: "The Smithsonian folio preserves how a Sultanate-period manuscript pictured Nizamuddin Auliya and his attendants. The official monument record documents later building phases at the dargah, and the 2016 qawwali photograph shows a specific modern performance. The printed Kabir song likewise records one version in circulation by 1928. Each source documents a different moment in the life of these traditions.",
  },
  "qutb-complex": {
    text: "ASI Plate I distinguishes the mosque of Aibak, Iltutmish’s additions and Alauddin Khalji’s planned enlargement. It records the survey team’s interpretation in 1921, including the dates printed in its legend. The inscription image groups the eastern gateway’s texts by position. Husain’s catalogue distinguishes the dated historical inscription from the undated inscription on the upper marble arch.",
  },
  "konark-sun-temple": {
    text: "The wheel and hub photographs document carving at two scales, with no shared wheel identification. UNESCO relates the wheel motifs to cycles of seasons and months. Swarup’s 1910 ground plan records the layout and original survey scale. Compare it with the watercolour and the modern view of the hall to distinguish a structure’s footprint from its surviving height.",
  },
  "delhi-sultanate": {
    text: "The first photograph shows a privately held coin attributed to Muhammad bin Tughluq, with no confirmed mint, issue year, metal or weight. The four catalogue plates show both faces of separately identified specimens. The British Museum recorded weights for the two silver tankas in grains. Their gram values in the captions are conversions. The Smithsonian’s gold coin S1999.18 is a separate comparison.",
  },
  "ibn-battuta-india": {
    text: "BnF Arabe 2291 is an early manuscript witness dated to 1356. The two printed pages come from the nineteenth-century Arabic–French edition and preserve separate passages on the relay post and Calicut. The modern locator marks selected places the narrative describes him visiting. It omits intermediate stops, uncertain identifications and the paths between places.",
  },
  "vijayanagara-city": {
    text: "Hazara Rama’s narrative reliefs show the role of temple patronage within the royal centre. The Virupaksha photograph shows a precinct with earlier roots and later additions. Sewell’s scaled 1900 plan shows the distribution of visible remains, including the river, palace area and a reservoir. It uses historical labels and groups structures from different periods. Abd al-Razzaq’s 1443 account describes cultivated land and water channels, and the stepped tank photograph shows one surviving part of the Royal Enclosure’s water system.",
  },
};

export const classicalAdditionalSources: Readonly<Record<string, readonly HistoricalSource[]>> = {
  "tamil-devotion": [
    {
      id: "classical-tamil-tiruppavai-text",
      title: "Andal, Tiruppavai 1 (anthology verse 474): Tamil text",
      author: "Andal",
      publisher: "Project Madurai, e-text 621",
      url: "https://projectmadurai.org/pm_etexts/utf8/pmuni0621_tam.html",
    },
    {
      id: "classical-tamil-tiruppavai-translation",
      title: "Andal, Tiruppavai 1 (anthology verse 474): English translation",
      author: "Kausalya Hart (translator)",
      publisher: "Project Madurai, e-text 621",
      url: "https://projectmadurai.org/pm_etexts/utf8/pmuni0621_eng.html",
    },
    {
      id: "classical-tamil-tiruppavai-reading",
      title: "Listen: Tiruppavai verses 1–5, read in Tamil",
      author: "Neeru Iyer (reader)",
      publisher: "LibriVox, catalogued 7 February 2010",
      url: "https://librivox.org/tiruppavai-by-andal/",
    },
    {
      id: "classical-tamil-met-performance",
      title: "Watch: Singing the Gods — Devotional Poetry in Tamil Temples",
      author: "Indira Viswanathan Peterson (performer and commentator)",
      publisher: "The Metropolitan Museum of Art",
      publicationYear: 2025,
      url: "https://www.metmuseum.org/perspectives/singing-the-gods-devotional-poetry-in-tamil-temples",
    },
  ],
  "aryabhata-499": [
    {
      id: "classical-aryabhatiya-palm-leaf-catalogue",
      title: "Aryabhatiya, palm-leaf manuscript of 1810, Mackenzie VIII 89",
      publisher: "British Library, India Office Library",
      url: "https://searcharchives.bl.uk/catalog/032-003720638",
    },
  ],
  "kushan-connections": [
    {
      id: "classical-kushan-mat-inscription",
      title: "Portrait Sculpture Inscription of Kanishka",
      url: "https://bharatshri.asi.gov.in/gallery?lang=en",
      publisher: "Archaeological Survey of India, Bharat SHRI",
    },
    {
      id: "classical-kushan-ahin-posh-hoard",
      title: "Ahinposh: coin deposit from a Buddhist stupa",
      url: "https://chre.ashmus.ox.ac.uk/hoard/18816",
      publisher: "Ashmolean Museum, Coin Hoards of the Roman Empire",
    },
    {
      id: "classical-kushan-coin-oesho",
      title: "The Art of Gandhara: gold coin of Kanishka with Oesho",
      url: "https://resources.metmuseum.org/resources/metpublications/pdf/The_Art_of_Gandhara_in_The_Metropolitan_Museum_of_Art.pdf#page=44",
      publisher: "The Metropolitan Museum of Art, catalogue no. 30, accession 99.35.3024",
    },
  ],
  "indo-greek-india": [
    {
      id: "classical-indogreek-antialkidas-lot",
      title: "Antialkidas silver tetradrachm, Triton XXV, lot 582",
      url: "https://www.cngcoins.com/Lot.aspx?BACK_URL=%2FLots.aspx%3FCONTAINER_TYPE_ID%3D3%26IS_ADVANCED%3D1%26MAX_COUNT%3D10000%26PAGE_NUM%3D200%26SEARCH_IN_CONTAINER_TYPE_ID_1%3D1%26SEARCH_IN_CONTAINER_TYPE_ID_3%3D1%26SEARCH_IN_ITEM_ADD_DATE%3D1%26TABS_TYPE%3D3%26VIEW_TYPE%3D0%26dd_ITEM_ADD_DATE%3D6%26mm_ITEM_ADD_DATE%3D1%26yyyy_ITEM_ADD_DATE%3D2025&LOT_ID=53095",
      publisher: "Classical Numismatic Group",
    },
  ],
  "chola-temples": [
    {
      id: "classical-nataraja-audio",
      title: "Listen: the Met's Nataraja audio guide and transcript",
      url: "https://www.metmuseum.org/art/collection/search/39328",
      publisher: "The Metropolitan Museum of Art",
    },
  ],
  "nalanda-learning": [
    {
      id: "classical-nalanda-dossier",
      title: "Nalanda: ASI nomination dossier, plans and archaeological context",
      url: "https://whc.unesco.org/uploads/nominations/1502.pdf",
      publisher: "Archaeological Survey of India / UNESCO",
    },
    {
      id: "classical-nalanda-conservation-report",
      title: "Nalanda excavations and conservation: Monastery 1 and Monastery 6",
      url: "https://ignca.gov.in/Asi_data/21768.pdf",
      publisher: "Archaeological Survey of India, Annual Report 1927–28, pp. 27–30",
    },
  ],
  "indian-devotional-dialogues": [
    {
      id: "classical-nizamuddin-record",
      title: "Tomb of Hazrat Nizamuddin: official monument record and building phases",
      url: "https://nmma.nic.in/nmma/builtDetail.do?refId=11700&state=07",
      publisher: "Archaeological Survey of India, NMMA",
    },
    {
      id: "classical-kabir-woven-cloth-print",
      title: "Read: Jhini Jhini Bini Chadariya in the Kabir Granthavali introduction",
      url: "https://hi.wikisource.org/wiki/%E0%A4%AA%E0%A5%83%E0%A4%B7%E0%A5%8D%E0%A4%A0%3A%E0%A4%95%E0%A4%AC%E0%A5%80%E0%A4%B0_%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%82%E0%A4%A5%E0%A4%BE%E0%A4%B5%E0%A4%B2%E0%A5%80.djvu/%E0%A5%AC%E0%A5%A9",
      publisher: "Shyamsundar Das (ed.), 1928; Hindi Wikisource, scan page 63",
    },
    {
      id: "classical-kabir-woven-cloth-performance",
      title: "Watch: Chaadar Jheeni Rang Jheeni, sung by Prahlad Singh Tipanya",
      url: "https://www.youtube.com/watch?v=Bte_-QW_WkI",
      publisher: "Ajab Shahar / The Kabir Project",
    },
    {
      id: "classical-kabir-woven-cloth-translation",
      title: "Read: lyrics and English translation of Tipanya’s version",
      url: "https://ajabshahar.com/songs/details/58/Chaadar-Jheeni-Rang-Jheeni%26title%3DChaadar-Jheeni-Rang-Jheeni",
      publisher: "Linda Hess (song translation), Ajab Shahar / The Kabir Project",
    },
  ],
  "delhi-sultanate": [
    {
      id: "classical-smithsonian-coin",
      title: "Separate comparison: gold coin S1999.18, 1325–1326",
      url: "https://asia-archive.si.edu/object/S1999.18/",
      publisher: "Smithsonian National Museum of Asian Art",
    },
  ],
  "ibn-battuta-india": [
    {
      id: "classical-travellers-reading",
      title: "Read: Ibn Battuta on cities and communication",
      url: "https://sathee.iitk.ac.in/sathee-cuet/student-corner/ncert-books/class-12/themes-in-indian-history/chapter-05-through-the-eyes-of-travellers-perceptions-of-society/",
      publisher: "IIT Kanpur SATHEE, NCERT chapter 5",
    },
  ],
  "vijayanagara-city": [
    {
      id: "classical-hazara-rama",
      title: "Hazara Rama: early fifteenth-century temple in Hampi",
      url: "https://www.incredibleindia.gov.in/en/karnataka/hampi/hazara-rama-temple",
      publisher: "Ministry of Tourism, Government of India",
    },
  ],
};

export const classicalVideoGuides: Readonly<
  Record<
    string,
    {
      site?: number;
      url?: string;
      publisher?: string;
      credit?: string;
      title: string;
      focus: string;
    }
  >
> = {
  "bihar-buddha-bronze": {
    url: "https://www.metmuseum.org/essays/3d-xray-bronze-buddha",
    title: "Inside the Bihar Buddha: 3D X-ray research",
    publisher: "The Metropolitan Museum of Art",
    credit: "The Metropolitan Museum of Art, Objects Conservation and Scientific Research",
    focus:
      "The museum's 2019 study and accompanying video examine internal casting channels in this same bronze, 69.222. Researchers interpret them as routes for molten metal into difficult parts of the robe. The moving X-ray views are modern scientific imaging, not a reconstruction of the entire historical workshop.",
  },
  "ajanta-caves": {
    site: 242,
    title: "Ajanta Caves",
    focus:
      "Compare the cliff setting, worship spaces and mural details. Separate early excavations from the later painted caves.",
  },
  "ellora-caves": {
    site: 243,
    title: "Ellora Caves",
    focus:
      "Use the heritage film to follow the cliff setting, then compare a Buddhist worship hall, a Hindu temple carved free from the surrounding rock, and a pillared Jain interior in the gallery.",
  },
  "pallava-mahabalipuram": {
    site: 249,
    title: "Mahabalipuram",
    focus:
      "Look for differences between rathas, cave sanctuaries, open-air reliefs and structural temples.",
  },
  "pattadakal-chalukya": {
    site: 239,
    title: "Pattadakal",
    focus:
      "Compare the named monuments and their tower forms; keep Lokamahadevi's commission distinct from the rest of the ensemble.",
  },
  "khajuraho-chandella": {
    site: 240,
    title: "Khajuraho",
    focus:
      "Notice the relationship between sculptural surfaces and architecture, and the site's Hindu and Jain settings.",
  },
  "chola-temples": {
    site: 250,
    title: "Great Living Chola Temples",
    focus:
      "Compare the temple architecture with the portable bronze. The film description's broad political wording should not be treated as a precise imperial boundary map or reign list.",
  },
  "qutb-complex": {
    site: 233,
    title: "Qutb Minar and its Monuments",
    focus:
      "Identify the tower, gateway and surrounding structures as separate phases rather than a single construction campaign.",
  },
  "konark-sun-temple": {
    site: 246,
    title: "Sun Temple, Konark",
    focus:
      "Place the photographed wheels within the larger surviving monument; distinguish the present remains from the complete original temple.",
  },
};

export const classicalReadingNotes: Readonly<Record<string, { title: string; text: string }>> = {
  "vijayanagara-city": {
    title: "Read the city from the river to the royal enclosure",
    text: "Find the Tungabhadra at the top of Sewell’s plan and follow the bank to Hampi. Use the Hemakuta photograph to see the Virupaksha precinct in that landscape. Then look south on the plan for the palace enclosures and the reservoir near Kamalapuram. In the stepped tank photograph, find the supply channel above the far rim. Compare it with Abd al-Razzaq’s account of water running near the palace and bazaars. His description explains what impressed him in 1443, while the excavated features show how specific parts of the system were built.",
  },
  "delhi-sultanate": {
    title: "Read the mint, date and value on a coin",
    text: "Start with Iltutmish’s silver coin, no. 36, whose surviving legend leaves the mint and exact year uncertain. Compare it with Alauddin Khalji’s no. 164, whose reverse margin names Delhi and gives the year AH 695. Both specimens contain silver and weigh close to 11 grams. Muhammad bin Tughluq’s no. 301 declares itself a tanka in circulation even though it belongs to the base-metal token series. Bahlul Lodi’s small Delhi issue shows the continuing use of base-metal coinage in the fifteenth century.",
  },
  "konark-sun-temple": {
    title: "Follow the temple axis from the dance pavilion to the lost tower",
    text: "On the ground plan, use the north arrow to find the separate pavilion at the east. Trace west through the audience hall to the sanctuary footprint. In the 2018 photograph, look past the dance pavilion to the surviving stepped roof of the hall. In the 1820 north view, look for the narrow remnant that still rose beside it. Then compare Surya’s human form in the sanctuary niche with the carved wheels that give the whole platform the form of his chariot.",
  },
  "qutb-complex": {
    title: "Follow the mosque’s expansion on the survey plan",
    text: "On ASI Plate I, start with Aibak’s inner mosque court, then follow Iltutmish’s extension and the much larger Khalji perimeter. Locate the Alai Darwaza on the south and the incomplete Alai Minar within the northern extension. In the tower photograph, compare its broad rubble core with the older Qutb Minar behind it. Then read the translation of the eastern gateway inscription, which dates the gateway’s construction to 15 Shawwal 710 AH (1311 CE).",
  },
  "indian-devotional-dialogues": {
    title: "Follow the woven-cloth song from print to performance",
    text: "Find Jhini Jhini Bini Chadariya near the bottom of the 1928 scan, where Shyamsundar Das quotes it in his introduction. Then listen to Prahlad Singh Tipanya’s Chaadar Jheeni Rang Jheeni and follow Linda Hess’s translation on Ajab Shahar. Both versions use weaving to ask how people care for the life they have received. The sung version adds a washerman and a dyer, showing how an image can travel with different lines. The qawwali photograph documents a separate Chishti performance tradition in Delhi.",
  },
  "hoysala-temples": {
    title: "Look below the carvings to find the makers",
    text: "Compare the perforated stone screens of Belur’s hall with the three shrine towers rising from Somanathapura’s platform. In the frieze close-up, look along the ledges under the birds and composite animals for short carved names. Then read Plate XIX from left to right: Narasimhachar attributes the Vishnu relief to Chaudeya, Durga slaying the buffalo demon to Mallitamma, and Sarasvati to Yalamasaya. His survey explains that names carved on the pedestals record the makers of particular images.",
  },
  "rani-ki-vav": {
    title: "Follow the descent from the corridor to the shaft",
    text: "Start with the overview and trace the route from the eastern entrance between the pavilions. In the fourth-level photograph, look for horizontal beams spanning between rows of pillars. Then use the shaft photograph and CyArk’s 3D explorer to locate the circular well beyond the tank. Compare Varaha lifting Bhudevi with Vamana standing among flanking figures. Both are forms of Vishnu carved into the walls people passed on their way down.",
  },
  "khajuraho-chandella": {
    title: "Read the wall from the platform to the tower",
    text: "Start with the Lakshmana photograph and trace the raised platform, the lower hall roofs and the tallest tower above the shrine. Then open the Ganesha photograph to see how a niche and its surrounding bands set a deity apart. At Parsvanatha, look for a comparable arrangement of horizontal sculpture below the rising tower. Read verses 42–43 in Kielhorn’s edition to see how the Lakshmana inscription identifies Yashovarman’s commission and its dedication to Vaikuntha.",
  },
  "pattadakal-chalukya": {
    title: "Follow the temple axis and read the porch record",
    text: "On Burgess’s Plate XXXIX, start at the gateway at the bottom and pass the detached Nandi pavilion before reaching the pillared hall and shrine. Then open the east-porch facsimile and Fleet’s inscription CII. Lokamahadevi confirms privileges King Vijayaditya had previously given to the singers. The plan shows where people entered the hall, and the inscription records one way the queen supported the people connected to it.",
  },
  "pallava-mahabalipuram": {
    title: "Read the rock face in the Great Relief",
    text: "Find the cleft between the two boulders, the serpent figures in the cleft, and the elephants to the right. The figure standing on one leg has been read as Arjuna seeking a weapon from Shiva or as Bhagiratha bringing the Ganges to earth. Compare how the sculptors used the outdoor rock face here with the Durga panel carved into a wall inside the mandapa.",
  },
  "ellora-caves": {
    title: "Find four caves on the 1883 survey",
    text: "Enlarge the nineteenth-century plan. Find Caves 10 and 12 near the right side, then follow the cliff past Kailasa, Cave 16, to Indra Sabha, Cave 32, at lower left. The numbers let you move between the plan and the photographs. Use UNESCO's chronology alongside the survey to see how the periods of excavation overlap.",
  },
  "bihar-buddha-bronze": {
    title: "Read the robe in the photograph and the X-ray",
    text: "Start with the close-up. Trace the folds from the chest toward the sides of the body. In the Met's X-ray sequence, look at the blue viewing level. The conservators identified ten internal gates that directed molten metal into recessed parts of the robe. At the red level, a surviving piece of the armature is visible in the upper torso. The scan also reveals cast-in repairs on the back and neck. The team used these features to infer the casting method.",
  },
  "tamil-devotion": {
    title: "Read and hear Andal's opening verse",
    text: "Tiruppavai 1 (verse 474 in this edition of the Nalayira Divya Prabandham) opens with “மார்கழித் திங்கள் மதி நிறைந்த நன்னாளால் நீராடப் போதுவீர் போதுமினோ நேரிழையீர்”. In Kausalya Hart's English translation, the girls call their companions to bathe on the full-moon day of Margazhi. Listen for that invitation at the start of Neeru Iyer's modern reading of verses 1–5. For a separate example of sung performance, follow the Met's 2025 programme with Indira Viswanathan Peterson.",
  },
  "nalanda-learning": {
    title: "Read the monastery plan and the grant",
    text: "On Plate XL, follow the line marked A–B from the entrance to the main sanctum. The cross-section above the plan shows what that line passes through, including the courtyard and well. Read it with the 1928–29 report, which distinguishes an upper occupation level associated with Devapala's period from an earlier level below. In the copper-plate translation, look for the costs covered by the endowment, from robes and medicine to manuscript copying and repairs. The grant identifies intended uses for the resources. The precise location of Balaputradeva's monastery within the surviving ruins is uncertain.",
  },
  "gupta-world": {
    title: "Read the pillar's claims and compare the copper-plate grant",
    text: "Read lines 19–23 in the digital edition alongside Fleet's translation. Harishena says that southern rulers such as Vishnugopa of Kanchi were captured and released (lines 19–20), that rulers of Aryavarta were uprooted (line 21), and that frontier rulers including those of Samatata and Kamarupa paid tribute and did homage (lines 22–23). These claims distinguish several kinds of power and leave the extent of direct administration uncertain. On Prabhavatigupta's plates, compare her genealogy (lines 1–10) with the village grant and its privileges (lines 11–18) and the date in year 13 (line 22). The charter records what she granted. How those privileges worked in practice remains uncertain.",
  },
  "kushan-connections": {
    title: "Read royal titles and divine names",
    text: "The headless king from Mat near Mathura is identified by its Brahmi inscription, which calls Kanishka Great King, King of Kings and Son of the Gods. On the Ahin Posh coin, the reverse labels the standing Buddha BODDO, a Bactrian word written in Greek-derived letters. Other issues show other deities, including a coin in The Met's catalogue with Oesho on the reverse. The Ahin Posh stupa deposit near Jalalabad also contained Roman gold coins. The association documents objects brought together at a Buddhist site, while their individual routes remain unknown.",
  },
  "ajanta-caves": {
    title: "Find the two phases on the cliff plan",
    text: "Cave numbers follow position along the cliff rather than the order of excavation. In the historic plan, look for Cave 10 near the right side of the bend, Cave 16 near the top, and Cave 26 on the left. The Archaeological Survey of India groups Caves 9 and 10 and the monasteries 8, 12, 13 and 15A with the earlier phase. Caves 1, 16 and 26 belong to later work. The nineteenth-century plan has no reliable scale or phase key in this reproduction. Use the modern archaeological descriptions for the phase assignments.",
  },
  "indo-greek-india": {
    title: "Read the king's title on both faces",
    text: "On the Apollodotus issues, look for the Greek words basileōs and sōtēros around the elephant. The corresponding words on the bull side are maharajasa and tratarasa in Prakrit, written in Kharoshthi. The two sides identify Apollodotus as king and saviour. Menander's portrait coin uses the saviour title too, with Athena on the reverse. Antialkidas instead uses a victory title, nikephorou in Greek and jayadharasa in Prakrit, with Zeus holding Nike. Read the Greek from left to right and Kharoshthi from right to left, bearing in mind that the words wrap around the coin or run along its edges.",
  },
  "chola-temples": {
    title: "Listen and look: the Nataraja's gestures",
    text: "Use the Met’s audio guide and transcript to find the drum, flame, raised foot and gesture of reassurance on the Nataraja. Then look at the modern mould from Swamimalai. In lost-wax casting, a model is encased in clay, the wax is melted out and metal fills the space it leaves. The workshop photograph illustrates how the method is practised today. Finally, read section 2 on page 8 of Hultzsch’s translation to see whose gifts Rajaraja ordered recorded. The Met image and audio have separate reuse terms.",
  },
  "aryabhata-499": {
    title: "Read the verses: calculate a circumference and picture apparent motion",
    text: "Start at the bottom of page 25 with Ganitapada II.10. In modern notation the circumference-to-diameter ratio is ((100 + 4) × 8 + 62,000) ÷ 20,000 = 3.1416. Compare it with π ≈ 3.14159265. Then read Golapada IV.9 near the top of page 76. Picture the riverbank seeming to move backward as a boat passes, and compare that view with the stars appearing to move westward. Read IV.10 alongside it to see why translators discuss how the two descriptions fit together. On page 58, verse III.10 gives the age and era count behind the conventional 499 CE date.",
  },
  "brahmagupta-628": {
    title: "Try the rules: fortunes, debts and zero",
    text: "Read the addition and multiplication rules, then try them in modern notation: 7 + (−7) = 0, 0 − 7 = −7, and (−3) × (−4) = 12. Brahmagupta also states that zero divided by zero gives zero. Modern arithmetic leaves that quotient undefined. A quotient would have to satisfy 0 × q = 0, which every q satisfies, so the equation gives no unique answer. For 7 ÷ 0, the equation 0 × q = 7 has no solution.",
  },
  "ibn-battuta-india": {
    title: "Compare a relay station with an Indian Ocean port",
    text: "Read the relay-post excerpt alongside the NCERT selection. Follow the letter from one runner to the next, then look for the goods Ibn Battuta says travelled by the same system. On the Calicut page, identify the merchant leader from Bahrain and the community that gathered at his table. Locate Delhi and Kozhikode on the map, and compare overland networks serving the sultan’s court with the maritime trading networks that converged at the port.",
  },
};
