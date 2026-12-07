import type { HistoricalSource } from "@/types/history";

const entries = {
  phule: [
    "Savitribai Phule and girls' education",
    "NCERT",
    "https://www.ncert.nic.in/dgs/pdf/KGBV-HistoryENGLISH.pdf",
  ],
  rural: ["Ruling the Countryside", "NCERT", "https://ncert.nic.in/textbook/pdf/hess203.pdf"],
  permanentProclamation: [
    "Permanent Settlement proclamation, 22 March 1793, articles I–III",
    "East India Company, reprinted in Romesh Chunder Dutt, The Economic History of India Under Early British Rule, 6th ed., pp. 93–94",
    "https://upload.wikimedia.org/wikipedia/commons/4/4a/The_economic_history_of_India_under_early_British_rule%2C_from_the_rise_of_the_British_power_in_1757_to_the_accession_of_Queen_Victoria_in_1837_%28IA_economichistoryo00dutt%29.pdf#page=123",
  ],
  permanentBurdwan: [
    "Burdwan under the Decennial and Permanent Settlements",
    "John R. McLane, Land and Local Kingship in Eighteenth-Century Bengal, Cambridge University Press",
    "https://www.cambridge.org/core/books/abs/land-and-local-kingship-in-eighteenthcentury-bengal/burdwan-under-the-decennial-and-permanent-settlements/69FC188E81365C2BCBDACD4DBDA311B7",
  ],
  permanentBanglapedia: [
    "The Permanent Settlement",
    "Banglapedia, Asiatic Society of Bangladesh",
    "https://en.banglapedia.org/index.php?title=Permanent_Settlement,_The",
  ],
  famine1770: [
    "The famine of 1770",
    "John R. McLane, Land and Local Kingship in Eighteenth-Century Bengal, Cambridge University Press",
    "https://www.cambridge.org/core/books/abs/land-and-local-kingship-in-eighteenthcentury-bengal/famine-of-1770/932B785B5186FD79ADB4EC5FF5127F85",
  ],
  famine1769Letters: [
    "General Letters from Bengal, September–November 1769",
    "East India Company, excerpted in William Wilson Hunter, The Annals of Rural Bengal, Appendix B",
    "https://en.wikisource.org/wiki/Page:The_Annals_of_Rural_Bengal_Vol_1.djvu/421",
  ],
  famine1772Dispatch: [
    "Fort William to the Court of Directors, 3 November 1772",
    "Warren Hastings and Council, reproduced in William Wilson Hunter, The Annals of Rural Bengal, Appendix A",
    "https://en.wikisource.org/wiki/Page:The_Annals_of_Rural_Bengal_Vol_1.djvu/401",
  ],
  expansion: [
    "From Trade to Territory",
    "NCERT",
    "https://www.ncert.nic.in/textbook/pdf/hess202.pdf",
  ],
  regulation: [
    "Parliament and the East India Company",
    "UK Parliament",
    "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/parliament-and-the-east-india-company/",
  ],
  regulatingStatute: [
    "Regulating Act, 13 Geo. III c. 63, preamble and opening clauses",
    "Parliament of Great Britain, The Statutes at Large, vol. XI, 1774, p. 814",
    "https://en.wikisource.org/wiki/Page:Ruffhead_-_The_Statutes_at_Large_-_vol_11.djvu/856",
  ],
  regulatingCouncil: [
    "Regulating Act, sections VII–IX on the Governor-General and Council",
    "Parliament of Great Britain, The Statutes at Large, vol. XI, 1774, p. 816",
    "https://en.wikisource.org/wiki/Page:Ruffhead_-_The_Statutes_at_Large_-_vol_11.djvu/858",
  ],
  fortWilliamCharter: [
    "Letters Patent Establishing a Supreme Court of Judicature at Fort William, 1774",
    "Crown of Great Britain, London printing, p. 2",
    "https://en.wikisource.org/wiki/Page:Letters_Patent,_Establishing_a_Supreme_Court_of_Judicature,_at_Fort-William,_in_Bengal.pdf/13",
  ],
  regulatingCourt: [
    "Sovereignty, custom and natural law: the Calcutta Supreme Court, 1774–1781",
    "Robert Travers, Ideology and Empire in Eighteenth-Century India, Cambridge University Press",
    "https://www.cambridge.org/core/books/abs/ideology-and-empire-in-eighteenthcentury-india/sovereignty-custom-and-natural-law-the-calcutta-supreme-court-17741781/C202382FA172C05F3EAC42F852A209F9",
  ],
  pittActOpening: [
    "Pitt’s India Act, 24 Geo. III, sess. 2, c. 25, opening clauses",
    "Parliament of Great Britain, excerpted in C. Grant Robertson, 1904, p. 145",
    "https://upload.wikimedia.org/wikipedia/commons/0/00/Select_statutes%2C_cases%2C_and_documents_to_illustrate_English_constitutional_history%2C_1660-1832%3B_with_a_supplement_from_1832-1894%3B_%28IA_selectstatutesca00robeiala%29.pdf#page=169",
  ],
  pittActPowers: [
    "Pitt’s India Act, section VI on the Board’s powers",
    "Parliament of Great Britain, excerpted in C. Grant Robertson, 1904, p. 146",
    "https://upload.wikimedia.org/wikipedia/commons/0/00/Select_statutes%2C_cases%2C_and_documents_to_illustrate_English_constitutional_history%2C_1660-1832%3B_with_a_supplement_from_1832-1894%3B_%28IA_selectstatutesca00robeiala%29.pdf#page=170",
  ],
  pittActDispatches: [
    "Pitt’s India Act, clauses on confidential dispatches and Company appointments",
    "Parliament of Great Britain, excerpted in C. Grant Robertson, 1904, p. 149",
    "https://upload.wikimedia.org/wikipedia/commons/0/00/Select_statutes%2C_cases%2C_and_documents_to_illustrate_English_constitutional_history%2C_1660-1832%3B_with_a_supplement_from_1832-1894%3B_%28IA_selectstatutesca00robeiala%29.pdf#page=173",
  ],
  pittActCommittee: [
    "The Secret Committee of the East India Company, II",
    "C. H. Philips, Bulletin of the School of Oriental and African Studies",
    "https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies/article/abs/secret-committee-of-the-east-india-company-ii/BBF639A3B1521F1C7544B2F948FC836C",
  ],
  mysore: [
    "Storming of Seringapatam, 4 May 1799",
    "National Army Museum",
    "https://collection.nam.ac.uk/detail.php?acc=1971-02-33-550-1",
  ],
  mysoreCampaign: [
    "Seringapatam 1799",
    "Macquarie University, Lachlan and Elizabeth Macquarie Archive",
    "https://www.mq.edu.au/macquarie-archive/seringapatam/intro.html",
  ],
  mysoreSiegePlan: [
    "Plan of the attack on the northwest angle of Seringapatam",
    "Plate published in Alexander Beatson’s 1800 campaign account, Central Archaeological Library copy digitised by IGNCA",
    "https://ignca.gov.in/Asi_data/17084.pdf#page=178",
  ],
  mysoreTreaty: [
    "Subsidiary Treaty with the Rajah of Mysore, 1799",
    "C. U. Aitchison, compiler, A Collection of Treaties, Engagements, and Sunnuds, vol. V, 1864, no. XXVIII, p. 158",
    "https://upload.wikimedia.org/wikipedia/commons/0/0e/A_Collection_Of_Treaties%2C_Engagements_And_Sunnuds_Vol._5_%28IA_in.ernet.dli.2015.32438%29.pdf#page=173",
  ],
  mysoreCourt: [
    "The historical and textual contexts of Tipu Sultan’s dream register",
    "Kate Brittlebank, Journal of the Royal Asiatic Society",
    "https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/abs/accessing-the-unseen-realm-the-historical-and-textual-contexts-of-tipu-sultans-dream-register1/61DA055DDDA05B3C9CB7635EEE2DA28E",
  ],
  paika: [
    "Paika Rebellion of Odisha",
    "Press Information Bureau, Government of India",
    "https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=168762",
  ],
  paikaDistrict: [
    "Paik Rebellion",
    "Khordha District Administration, Government of Odisha",
    "https://khordha.odisha.gov.in/en/about-district/paik-rebellion",
  ],
  paikaTanabe: [
    "Genealogies of the Paika Rebellion: Heterogeneities and Linkages",
    "Akio Tanabe, International Journal of Asian Studies",
    "https://www.cambridge.org/core/journals/international-journal-of-asian-studies/article/genealogies-of-the-paika-rebellion-heterogeneities-and-linkages/4F1D10668F4ED9EE67FA01845047B201",
  ],
  paikaStirling: [
    "Service lands and the Paika militia",
    "Andrew Stirling, An Account of Orissa Proper or Cuttack, p. 61, Asiatic Society of Mumbai copy",
    "https://upload.wikimedia.org/wikipedia/commons/4/4e/An_Account%2C_Geographical%2C_Statistical_and_Historical_of_Orissa_Proper_or_Cuttack_%28IA_dli.granth.90433%29.pdf#page=65",
  ],
  paikaAcharya: [
    "The rising of 1817 in Odia historical writing",
    "Pyarimohan Acharya, Odishara Itihasa, 1925 edition, p. 142",
    "https://upload.wikimedia.org/wikipedia/commons/4/49/Odishara_Itihas.pdf#page=164",
  ],
  paikaAftermath: [
    "Early colonial transformation in Odisha",
    "Akio Tanabe, Caste and Equality in India, Routledge",
    "https://www.taylorfrancis.com/chapters/oa-mono/10.4324/9781003173519-4/early-colonial-transformation-akio-tanabe",
  ],
  marathaGazetteer: [
    "The Third Maratha War and the end of the Peshwa’s rule",
    "Maharashtra State Gazetteers Department",
    "https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/History%20Part/History_III/chapter_5.pdf#page=32",
  ],
  marathaSurrender: [
    "John Malcolm’s correspondence on Baji Rao’s pursuit and surrender",
    "British Library, India Office Records, IOR/L/PS/19/2",
    "https://searcharchives.bl.uk/catalog/040-000564193",
  ],
  marathaPrinsep: [
    "Malcolm’s proposed conditions for Baji Rao II",
    "Henry T. Prinsep, History of the Political and Military Transactions in India, 1825, vol. II, p. 276",
    "https://upload.wikimedia.org/wikipedia/commons/3/37/Political_And_Military_Transactions_In_India_Vol.2_%28IA_in.ernet.dli.2015.195878%29.pdf#page=289",
  ],
  marathaMandsaur: [
    "Treaty of Mandsaur, 1818",
    "East India Company and Malhar Rao Holkar, printed in C. U. Aitchison’s treaty collection",
    "https://gsl.lbsnaa.gov.in/opac-tmpl/bootstrap/Books/116098.pdf#page=54",
  ],
  marathaKoregaon: [
    "Politics, caste and the remembrance of the Raj: The Obelisk at Koregaon",
    "Shraddha Kumbhojkar, Sites of Imperial Memory, Manchester University Press",
    "https://doi.org/10.7765/9781526111890.00010",
  ],
  marathaWada: [
    "Vishrambaug Wada",
    "Incredible India, Ministry of Tourism, Government of India",
    "https://www.incredibleindia.gov.in/en/maharashtra/pune/vishrambaug-wada",
  ],
  reform: ["Women, Caste and Reform", "NCERT", "https://ncert.nic.in/textbook/pdf/hess207.pdf"],
  satiRegulation: [
    "Bengal Regulation XVII of 1829, prohibition and enforcement",
    "Governor-General in Council, reprinted in The General Baptist Repository and Missionary Observer, 1830, pp. 279–280",
    "https://biblicalstudies.org.uk/pdf/general-baptist-repository/general-baptist-repository_1830.pdf#page=288",
  ],
  satiRoy: [
    "A Conference Between an Advocate for, and an Opponent of, the Practice of Burning Widows Alive",
    "Rammohun Roy, 1818, English translation reprinted in Jogendra Chunder Ghose, ed., English Works, vol. II, 1901",
    "https://rarebooksocietyofindia.org/book_archive/196174216674_10151378258591675.pdf#page=135",
  ],
  satiPetition: [
    "Petition against the Bengal regulation, 14 January 1830",
    "Petitioners in Calcutta, transcribed by George Mason University’s Women in World History project",
    "https://chnm.gmu.edu/wwh/p/104.html",
  ],
  satiCounterPetition: [
    "House of Lords discussion of the petition supporting prohibition, 1 July 1831",
    "Historic Hansard, UK Parliament",
    "https://api.parliament.uk/historic-hansard/lords/1831/jul/01/suttees",
  ],
  satiAppeal: [
    "The 1830 measures and the 1832 appeal",
    "Demetrius Charles Boulger, Lord William Bentinck, digitised by IGNCA",
    "https://ignca.gov.in/Asi_data/14162.pdf#page=94",
  ],
  satiMani: [
    "Contentious Traditions: The Debate on Sati in Colonial India",
    "Lata Mani, University of California Press",
    "https://www.ucpress.edu/book/9780520214071/contentious-traditions",
  ],
  education: [
    "Civilising the Native, Educating the Nation",
    "NCERT",
    "https://ncert.nic.in/textbook/pdf/hess206.pdf",
  ],
  punjab: [
    "Second Sikh War",
    "National Army Museum",
    "https://www.nam.ac.uk/explore/second-sikh-war",
  ],
  railway: [
    "Chhatrapati Shivaji Maharaj Terminus",
    "Indian Railways, Google Arts & Culture",
    "https://artsandculture.google.com/partner/chhatrapati-shivaji-maharaj-terminus",
  ],
  countryside: [
    "Colonialism and the Countryside",
    "NCERT / IIT Kanpur SATHEE",
    "https://sathee.iitk.ac.in/sathee-railway-exams/student-corner/ncert-books/class-12/themes-in-indian-history/chapter-09-colonialism-and-the-countryside-exploring-official-archives/",
  ],
  rebellion: ["Rebels and the Raj", "NCERT", "https://ncert.nic.in/textbook/pdf/lehs302.pdf"],
  crown: [
    "Government of the Raj 1858–1914",
    "UK Parliament",
    "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/government-of-the-raj-1858-1914/",
  ],
  bourne: [
    "Views of India and the Himalayas",
    "The Metropolitan Museum of Art",
    "https://www.metmuseum.org/art/collection/search/283165",
  ],
  terminus: ["Chhatrapati Shivaji Terminus", "UNESCO", "https://whc.unesco.org/en/list/945/"],
  tribal: [
    "Tribals, Dikus and the Vision of a Golden Age",
    "NCERT / IIT Kanpur SATHEE",
    "https://sathee.iitk.ac.in/ncert-books/class-08/social-science/history-our-past-3/chapter-04-tribals-dikus-and-the-vision-of-a-golden-age/",
  ],
  nationalist: [
    "National Movement learning activities",
    "SCERT Delhi",
    "https://scert.delhi.gov.in/sites/default/files/SCERT/publication%2021-22/class-8_social_sciece_activity_english_medium.pdf",
  ],
  war: [
    "British Indian Army: Soldiers of the First World War",
    "National Army Museum / United Service Institution of India",
    "https://www.nam.ac.uk/whats-on/british-indian-army-soldiers-first-world-war",
  ],
  amritsar: [
    "Jallianwala Bagh massacre",
    "House of Commons Library",
    "https://commonslibrary.parliament.uk/research-briefings/cdp-2019-0085/",
  ],
  dissent: [
    "Loyalty and dissent",
    "The National Archives",
    "https://www.nationalarchives.gov.uk/education/resources/loyalty-dissent/",
  ],
  constitution: [
    "The Raj and independence 1914–47",
    "UK Parliament",
    "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/the-raj-and-independence-1914-47/",
  ],
  gandhi: [
    "Mahatma Gandhi and the Nationalist Movement",
    "NCERT",
    "https://ncert.nic.in/textbook/pdf/lehs303.pdf",
  ],
  famine: [
    "Food situation in India, 1943",
    "US Department of State, Office of the Historian",
    "https://history.state.gov/historicaldocuments/frus1943v04/d337",
  ],
  transfer: [
    "Indian independence, part two",
    "The National Archives",
    "https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-two/",
  ],
  partition: [
    "Partition of British India",
    "The National Archives",
    "https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/",
  ],
} as const;

export const colonialSources = Object.fromEntries(
  Object.entries(entries).map(([key, [title, publisher, url]]) => [
    key,
    { id: `colonial-${key}`, title, publisher, url },
  ]),
) as Record<keyof typeof entries, HistoricalSource>;
