import type { EarlyModernRecord } from "../early-modern/records";
import type { HistoricalSource } from "@/types/history";

// New evidence moments complement, rather than copy, the Colonial Era milestones.
type Row = [
  string,
  number,
  number | null,
  string,
  string,
  string[],
  string,
  string,
  string,
  string,
  string,
];
const rows: Row[] = [
  [
    "vedaranyam",
    1930,
    null,
    "Vedaranyam: salt resistance on the Tamil coast",
    "Tiruchirappalli to Vedaranyam",
    ["C. Rajagopalachari", "Sardar Vedaratnam"],
    "The Vedaranyam salt march of April 1930 carried civil disobedience to the Tamil coast under Rajagopalachari's leadership.",
    "The campaign challenged the colonial salt monopoly through a regional march, local support and the making of prohibited salt.",
    "This was a distinct regional campaign, not a stop on Gandhi's Dandi route. Route maps require separately verified stopping places.",
    "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?8219=",
    "Ministry of Culture: Vedaranyam March",
  ],
  [
    "khudai-khidmatgar",
    1931,
    null,
    "Khudai Khidmatgars: a closer Congress association",
    "North-West Frontier Province, then British India",
    ["Abdul Ghaffar Khan", "Jawaharlal Nehru"],
    "Nehru's letter of 12 August 1931 welcomed a closer association with the Khudai Khidmatgars of the Frontier Province.",
    "The archive connects this message to the Congress Working Committee decision of 4 August. It documents cooperation with an existing regional movement.",
    "1931 dates this documented association, not the movement's founding. The province is now in Pakistan; its history belongs to the undivided Indian struggle.",
    "https://nehruarchive.in/documents/message-to-the-khudai-khidmatgars-12-august-1931-9pvzk",
    "Nehru Archive: Message to the Khudai Khidmatgars",
  ],
  [
    "gaidinliu",
    1932,
    1947,
    "Gaidinliu: resistance and imprisonment in the northeast",
    "Naga hills and northeastern prisons",
    ["Rani Gaidinliu"],
    "Gaidinliu was imprisoned by the British in 1932 and released in 1947.",
    "Her resistance and long imprisonment bring the northeastern hills into the history of anti-colonial struggle.",
    "The span dates imprisonment, not uninterrupted military campaigning. Local religious and political aims need their own context rather than being absorbed into a single national narrative.",
    "https://nehruarchive.in/people/rani-gaidinliu",
    "Nehru Archive: Rani Gaidinliu",
  ],
  [
    "lahore-resolution",
    1940,
    null,
    "Lahore Resolution: a competing constitutional future",
    "Lahore, then British India",
    ["Muhammad Ali Jinnah", "A. K. Fazlul Huq"],
    "The Muslim League's Lahore resolution of March 1940 sought a new constitutional arrangement for Muslim-majority regions in northwestern and eastern India.",
    "The resolution rejected the federation envisaged under the 1935 Act and demanded safeguards for minorities. Ambedkar reproduced its text in his analysis of the Pakistan question.",
    "Its language did not specify the final 1947 borders. Do not treat the resolution as proof that Partition's eventual form was already inevitable or universally supported.",
    "https://www.mea.gov.in/Images/CPV/Volume8.pdf",
    "Ambedkar, Writings and Speeches, volume 8: Pakistan or the Partition of India",
  ],
  [
    "congress-radio",
    1942,
    null,
    "Congress Radio: underground voices during Quit India",
    "Bombay",
    ["Usha Mehta", "Nanik Motwane", "Ram Manohar Lohia"],
    "Usha Mehta and colleagues organised clandestine Congress Radio broadcasts during the Quit India movement in 1942.",
    "Moving transmitters and volunteer news networks helped circulate reports beyond official broadcasting. Police traced the operation in November and arrested organisers.",
    "Accounts distinguish preparation from first broadcasts differently; this entry uses the verified year instead of asserting a disputed first day. Film scenes are not documentary evidence.",
    "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?5176=",
    "Ministry of Culture: Secret Congress Radio Station",
  ],
  [
    "tebhaga",
    1946,
    1947,
    "Tebhaga: sharecroppers demand two-thirds",
    "Bengal",
    [],
    "In September 1946 the Bengal Kisan Sabha called for sharecroppers to retain two-thirds of the crop in the Tebhaga movement.",
    "Crop shares and control over harvested grain connected political freedom to agrarian livelihoods. The campaign continued into the final year of British rule.",
    "The cited Kisan Sabha history is a later organisational account with its own political standpoint. Compare it with cultivators' testimony and land-revenue records.",
    "https://kisansabha.org/aiks/resources/conference-documents/twenty-second-national-conference-of-the-all-india-kisan-sabha/",
    "All India Kisan Sabha: retrospective presidential address",
  ],
  [
    "vaikom",
    1924,
    1925,
    "Vaikom: freedom of movement and caste exclusion",
    "Vaikom, Travancore",
    [],
    "The Vaikom satyagraha challenged caste restrictions on access to roads near the temple in 1924–1925.",
    "Social equality was a distinct arena of struggle within the wider age of anti-colonial mobilisation.",
    "Road access and entry into the temple were different demands and outcomes. Do not describe the settlement as the end of caste exclusion.",
    "https://vaikommunicipality.lsgkerala.gov.in/en/history",
    "Vaikom Municipality: history",
  ],
  [
    "kakori",
    1925,
    null,
    "Kakori: revolutionary action and prosecution",
    "Near Lucknow",
    ["Ram Prasad Bismil", "Ashfaqulla Khan"],
    "Revolutionaries seized government money from a train near Kakori on 9 August 1925.",
    "The action and subsequent prosecutions became an important episode in revolutionary opposition to British rule.",
    "A newspaper report reveals contemporary framing; court records and participants' writings are needed to reconstruct individual roles.",
    "https://artsandculture.google.com/asset/newspaper-report-from-the-statesman-on-the-kakori-conspiracy-courtesy-nehru-memorial-museum-and-library/CgFh_mu4eTWzNA",
    "Nehru Memorial Museum and Library: Statesman report",
  ],
  [
    "mahad",
    1927,
    null,
    "Mahad: equal access to public water",
    "Mahad, Maharashtra",
    ["B. R. Ambedkar"],
    "Ambedkar led the Mahad satyagraha for access to the Chavdar tank on 20 March 1927.",
    "The struggle asserted civic equality against untouchability and exclusion from public resources.",
    "Dalit political demands cannot be treated as automatically identical to Congress priorities. Later dioramas are commemorations, not eyewitness images.",
    "https://museumsofindia.gov.in/repository/record/avm_pun-diorama-01-674",
    "Museums of India: Chavdar Tale Satyagraha",
  ],
  [
    "bardoli",
    1928,
    null,
    "Bardoli: organised refusal of increased revenue",
    "Bardoli, Gujarat",
    ["Vallabhbhai Patel"],
    "The Bardoli campaign of 1928 opposed increased land-revenue assessments through organised non-payment.",
    "Patel's leadership depended on village coordination and sustained participation by cultivators.",
    "Official debates present the government's assessment policy; compare them with farmers' accounts and local evidence.",
    "https://api.parliament.uk/historic-hansard/commons/1928/jul/09/no-tax-campaign-bardoli-taluki",
    "Hansard: No-Tax Campaign, Bardoli Taluki",
  ],
  [
    "nehru-report",
    1928,
    null,
    "Nehru Report: drafting a constitutional alternative",
    "All-Parties Conference",
    ["Motilal Nehru"],
    "The 1928 Nehru Report proposed a constitutional framework for India with dominion status and rights guarantees.",
    "Indian political actors sought to formulate their own answer to constitutional reform.",
    "This was a proposal, not an enacted constitution, and it did not command universal political agreement.",
    "https://www.constitutionofindia.net/historical-constitution/nehru-report-motilal-nehru1928/",
    "CLPR Constitution of India: Nehru Report",
  ],
  [
    "purna-swaraj",
    1929,
    1930,
    "Purna Swaraj: the demand for complete independence",
    "Lahore and across India",
    ["Jawaharlal Nehru"],
    "Congress adopted complete independence as its goal at Lahore in 1929; the public independence pledge followed on 26 January 1930.",
    "The shift moved beyond demands for dominion status.",
    "The political declaration did not make India legally independent in 1930. It belongs before, and helps explain, the Salt campaign.",
    "https://www.constitutionofindia.net/historical-constitution/declaration-of-purna-swaraj-indian-national-congress-1930/",
    "CLPR Constitution of India: Declaration of Purna Swaraj",
  ],
  [
    "chittagong",
    1930,
    null,
    "Chittagong: an armed challenge to colonial authority",
    "Chittagong, then Bengal",
    ["Surya Sen"],
    "Revolutionaries attempted to seize the police and auxiliary-force armouries at Chittagong on 18 April 1930.",
    "Armed revolutionary networks pursued a different strategy from mass civil disobedience.",
    "Chittagong is now in Bangladesh; its inclusion reflects the historical geography of the Indian freedom struggle.",
    "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?2556=",
    "Ministry of Culture: Chittagong armoury raid",
  ],
  [
    "bhagat-singh",
    1931,
    null,
    "Bhagat Singh, Rajguru and Sukhdev: execution and remembrance",
    "Lahore",
    ["Bhagat Singh", "Shivaram Rajguru", "Sukhdev Thapar"],
    "Bhagat Singh, Rajguru and Sukhdev were executed at Lahore on 23 March 1931.",
    "Their prosecution and deaths became central to the memory of revolutionary anti-colonial struggle.",
    "Distinguish the execution date from earlier actions and trials. Their political writings deserve attention alongside martyrdom narratives.",
    "https://culture.gov.in/files/inline-documents/Martyrs_Vol_1_Part_II_06_03_2019.pdf",
    "Ministry of Culture: Dictionary of Martyrs, volume I part II",
  ],
  [
    "karachi",
    1931,
    null,
    "Karachi Resolution: political freedom and social rights",
    "Karachi",
    ["Jawaharlal Nehru"],
    "The Karachi Resolution joined the demand for freedom to civil liberties, equal citizenship and economic rights in 1931.",
    "Its programme included labour protections, adult suffrage and free primary education.",
    "A political commitment is not proof that these rights were already realised. Compare the resolution with later constitutional provisions.",
    "https://www.constitutionofindia.net/historical-constitution/karachi-resolution-1931-jawaharlal-nehru/",
    "CLPR Constitution of India: Karachi Resolution",
  ],
  [
    "round-table",
    1931,
    null,
    "Round Table negotiations: India's future debated",
    "London; Indian constitutional negotiations",
    ["Mahatma Gandhi", "Sarojini Naidu"],
    "Gandhi travelled to Britain in 1931 for the Round Table Conference; a contemporary photograph records his arrival with Sarojini Naidu.",
    "Negotiation and public campaigning continued alongside civil disobedience in India.",
    "An arrival photograph is evidence of people and occasion, not of agreement over constitutional proposals.",
    "https://www.loc.gov/item/95510099/",
    "Library of Congress: Gandhi arrives in England",
  ],
  [
    "poona-pact",
    1932,
    null,
    "Poona Pact: representation under intense pressure",
    "Poona, now Pune",
    ["B. R. Ambedkar", "Mahatma Gandhi"],
    "The Poona Pact of September 1932 replaced separate electorates for the Depressed Classes with reserved seats in joint electorates.",
    "Negotiations followed the Communal Award and Gandhi's fast; Ambedkar sought political safeguards for oppressed communities.",
    "Do not present the settlement as an uncomplicated consensus. Its pressures and consequences remain central to Dalit political history.",
    "https://www.constitutionofindia.net/historical-constitution/poona-pact-1932-b-r-ambedkar-and-m-k-gandhi/",
    "CLPR Constitution of India: Poona Pact",
  ],
  [
    "rani-regiment",
    1943,
    1945,
    "Rani of Jhansi Regiment: women in the INA",
    "Southeast Asia and the struggle for Indian independence",
    ["Subhas Chandra Bose", "Lakshmi Sahgal"],
    "The Rani of Jhansi Regiment organised women within the Indian National Army during 1943–1945.",
    "The INA sought Indian independence through armed struggle with Japanese support during the Second World War.",
    "Training, nursing and combat experience must be distinguished. The regiment's history cannot be reduced to a claim that every member fought in battle.",
    "https://biblioasia.nlb.gov.sg/all-sections/vol-14-issue-1-apr-jun-2018-warrior-women-rani-jhansi-regiment/",
    "National Library Board Singapore: Warrior Women",
  ],
  [
    "ina-trials",
    1945,
    1946,
    "INA trials: defence, relief and public mobilisation",
    "Delhi and across India",
    ["Jawaharlal Nehru"],
    "Trials of INA personnel generated defence and relief campaigns in 1945–1946.",
    "Nehru's correspondence records legal concerns and efforts to support former INA personnel.",
    "Letters show particular interventions, not the views of every defendant or a complete explanation of Britain's withdrawal.",
    "https://nehruarchive.in/selectedworks/volume-15-series-1",
    "Nehru Archive: Selected Works, first series volume 15",
  ],
  [
    "naval-uprising",
    1946,
    null,
    "Naval uprising: ratings challenge colonial service conditions",
    "Bombay and other naval establishments",
    [],
    "Royal Indian Navy ratings rebelled in February 1946 amid grievances over treatment and service conditions.",
    "Wartime experience and the political climate brought military discontent into the public struggle against colonial rule.",
    "The uprising had distinct local trajectories. Avoid treating it as the sole cause of independence or assuming unanimous political support.",
    "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?25150=",
    "Ministry of Culture: Royal Indian Navy revolt",
  ],
  [
    "objectives",
    1946,
    null,
    "Objectives Resolution: defining the future republic",
    "Constituent Assembly, New Delhi",
    ["Jawaharlal Nehru"],
    "Nehru introduced the Objectives Resolution in the Constituent Assembly on 13 December 1946.",
    "The proposal set out principles of sovereignty, justice, equality and protections for minorities.",
    "Introduction, adoption and the coming into force of the Constitution are different milestones; this entry dates the introduction only.",
    "https://www.constitutionofindia.net/debates/13-dec-1946/",
    "Constituent Assembly Debates, 13 December 1946",
  ],
];
export const independenceSources: Record<string, HistoricalSource> = {
  ...Object.fromEntries(
    rows.map((r) => [r[0], { id: `independence-source-${r[0]}`, title: r[10], url: r[9] }]),
  ),
  ghadar: {
    id: "independence-source-ghadar",
    title: "Ministry of Culture: The First Issue of Ghadar",
    url: "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?20170=",
  },
  "ghadar-scholarship": {
    id: "independence-source-ghadar-scholarship",
    title: "Echoes of Mutiny: Race, Surveillance, and Indian Anticolonialism in North America",
    publisher: "Seema Sohi, Oxford University Press",
    url: "https://academic.oup.com/book/26108",
  },
  "ghadar-diaspora": {
    id: "independence-source-ghadar-diaspora",
    title: "The Ghadar Party",
    publisher: "South Asian American Digital Archive",
    url: "https://www.saada.org/explore/publications/tides/articles/the-ghadar-party",
  },
  "ghadar-print": {
    id: "independence-source-ghadar-print",
    title: "Ghadar di Gunj, San Francisco, 1916",
    publisher: "Hindustan Gadar Office, University of Toronto copy",
    url: "https://archive.org/details/ghadaradgjades02hinduoft",
  },
  "home-rule": {
    id: "independence-source-home-rule",
    title: "INFLIBNET: Home Rule Movement",
    url: "https://ebooks.inflibnet.ac.in/icp01/chapter/home-rule-movement/",
  },
  "home-rule-ignou": {
    id: "independence-source-home-rule-ignou",
    title: "Home Rule Leagues and the national movement",
    publisher: "Indira Gandhi National Open University",
    url: "https://www.egyankosh.ac.in/bitstream/123456789/62820/1/Block-3.pdf#page=50",
  },
  "home-rule-tilak-speech": {
    id: "independence-source-home-rule-tilak-speech",
    title: "Home Rule Speech at Belgaum, 1 May 1916",
    publisher: "Bal Gangadhar Tilak, His Writings and Speeches, 3rd ed., 1922, p. 104",
    url: "https://archive.org/details/balgangadhartila00tilauoft/page/n113/mode/1up",
  },
  "home-rule-besant-address": {
    id: "independence-source-home-rule-besant-address",
    title: "The Case for India, presidential address, 26 December 1917",
    publisher: "Annie Besant, 1918 Los Angeles edition, University of California copy",
    url: "https://archive.org/details/caseforindiapres00besarich",
  },
  "home-rule-montagu": {
    id: "independence-source-home-rule-montagu",
    title: "Montagu restates the declaration of 20 August 1917",
    publisher: "UK Parliament, Hansard, 6 August 1918",
    url: "https://hansard.parliament.uk/commons/1918-08-06/debates/b94e1801-49cb-45fa-a6c0-5f015582fb6b/MrMontaguSStatement",
  },
  lucknow: {
    id: "independence-source-lucknow",
    title: "Negotiating the Lucknow Pact",
    publisher: "Hugh F. Owen, The Journal of Asian Studies, 1972",
    url: "https://www.cambridge.org/core/journals/journal-of-asian-studies/article/abs/negotiating-the-lucknow-pact/B122E842D9859C1C145A20A156CE5B36",
  },
  "lucknow-scheme": {
    id: "independence-source-lucknow-scheme",
    title: "Scheme of Reforms adopted at Lucknow in December 1916",
    publisher: "A. Berriedale Keith, ed., Speeches & Documents on Indian Policy, vol. II, 1922, pp. 124–129",
    url: "https://indiaofthepast.org/sites/indiaofthepast.org/files/pdf/1900-20/lucknowpact.pdf",
  },
  "lucknow-league-address": {
    id: "independence-source-lucknow-league-address",
    title: "Muhammad Ali Jinnah’s presidential address to the Muslim League, December 1916",
    publisher: "Frances W. Pritchett’s annotated transcription from Jinnah’s collected speeches",
    url: "https://franpritchett.com/00islamlinks/txt_jinnah_lucknow_1916.html",
  },
  "lucknow-congress-session": {
    id: "independence-source-lucknow-congress-session",
    title: "31st Congress session at Lucknow",
    publisher: "Indian National Congress, archive of plenary sessions",
    url: "https://inc.in/congress-sandesh/archives/synopsis-of-plenary-sessions-from-1885-to-2018",
  },
  champaran: {
    id: "independence-source-champaran",
    title: "Courtroom, Motihari",
    publisher: "Gandhi Heritage Portal",
    url: "https://gandhiheritageportal.org/gandhi_heritage_site/writeup/OQ%3D%3D",
  },
  "champaran-court-statement": {
    id: "independence-source-champaran-court-statement",
    title: "Indigo Labour in Behar: the Motihari order and Gandhi’s court statement",
    publisher: "Mahatma Gandhi: His Life, Writings and Speeches, Ganesh & Co., 1917, appendix VI",
    url: "https://en.wikisource.org/wiki/Mahatma_Gandhi,_his_life,_writings_and_speeches/Indigo_Labour_in_Behar_(Champaran_Enquiry)",
  },
  "champaran-committee": {
    id: "independence-source-champaran-committee",
    title: "The Champaran Agrarian Enquiry Committee and the Agrarian Act",
    publisher: "Rajendra Prasad, Satyagraha in Champaran, chapters 17 and 19",
    url: "https://www.mkgandhi.org/ebks/satyagraha-in-champaran.pdf#page=191",
  },
  "champaran-scholarship": {
    id: "independence-source-champaran-scholarship",
    title: "Champaran and Gandhi: Planters, Peasants and Gandhian Politics",
    publisher: "Jacques Pouchepadass, Oxford University Press, 1999",
    url: "https://books.google.com/books/about/Champaran_and_Gandhi.html?id=FYmGAAAAIAAJ",
  },
  "champaran-centenary": {
    id: "independence-source-champaran-centenary",
    title: "Hundred years of Champaran Satyagraha",
    publisher: "Press Information Bureau, Government of India, 2017",
    url: "https://www.pib.gov.in/newsite/printrelease.aspx?lang=2&reg=48&relid=160650",
  },
  "champaran-newspaper": {
    id: "independence-source-champaran-newspaper",
    title: "Champaran Enquiry Sequel, 12 January 1919",
    publisher: "Amrita Bazar Patrika, p. 2, British Library Endangered Archives Programme",
    url: "https://commons.wikimedia.org/wiki/File:Amrita_Bazar_Patrika_(Bi_Weekly)_(12_January_1919).pdf?page=2",
  },
  ahmedabad: {
    id: "independence-source-ahmedabad",
    title: "Chronology of 1918",
    publisher: "GandhiServe",
    url: "https://www.gandhiserve.net/about-mahatma-gandhi/chronologies/chronology-1918/",
  },
  "ahmedabad-gandhi-account": {
    id: "independence-source-ahmedabad-gandhi-account",
    title: "The Ahmedabad Mill Hands",
    publisher: "M. K. Gandhi, Speeches and Writings, 3rd ed., G. A. Natesan & Co., 1922, pp. 420–426",
    url: "https://commons.wikimedia.org/wiki/File:Speeches_And_Writings_MKGandhi.djvu?page=511",
  },
  "ahmedabad-strike-leaflet": {
    id: "independence-source-ahmedabad-strike-leaflet",
    title: "Ahmedabad Mill-hands’ Strike, Leaflet No. 5, 2 March 1918",
    publisher: "Digital Archives of the National Law School of India University, from the Collected Works of Mahatma Gandhi",
    url: "https://dans.nls.ac.in/items/a06a5a6e-9f4d-4e85-8615-3cd7ff216efd",
  },
  "ahmedabad-police-abstract": {
    id: "independence-source-ahmedabad-police-abstract",
    title: "Bombay Police Abstract on the Ahmedabad wage dispute, February–March 1918",
    publisher: "Maharashtra State Gazetteers, Source Material for a History of the Freedom Movement in India, vol. III, part I",
    url: "https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/VOL-III-PART-I/1918.pdf#page=2",
  },
  "ahmedabad-arbitration": {
    id: "independence-source-ahmedabad-arbitration",
    title: "Three Experiments in Satyagraha",
    publisher: "Ramachandra Guha, Gandhi: The Years That Changed the World, pp. 54–58",
    url: "https://cdn.penguin.co.uk/dam-assets/books/9780141044231/9780141044231-sample.pdf#page=78",
  },
  "ahmedabad-union-chronicle": {
    id: "independence-source-ahmedabad-union-chronicle",
    title: "Six Decades of Textile Labour Association, Ahmedabad",
    publisher: "Textile Labour Association chronicle, Archives of Indian Labour, appendix A",
    url: "https://indianlabourarchives.org/jspui/bitstream/20.500.14121/1794/1/Six%20Decades%20of%20Textile%20Labour%20Association%2C%20Ahmedabad%20%281917-1977%29.pdf#page=59",
  },
  kheda: {
    id: "independence-source-kheda",
    title: "Peasant Agitations in Kheda",
    publisher: "David Hardiman, University of Warwick",
    url: "https://warwick.ac.uk/fac/arts/history/people/staff_index/dhardiman/peasant_agitations_in_kheda.pdf",
  },
  "kheda-pledge": {
    id: "independence-source-kheda-pledge",
    title: "The Vow of Passive Resistance, Nadiad, 22 March 1918",
    publisher: "Speeches and Writings of M. K. Gandhi, 3rd ed., 1922, pp. 199–200",
    url: "https://commons.wikimedia.org/wiki/File:Speeches_And_Writings_MKGandhi.djvu?page=289",
  },
  "kheda-settlement": {
    id: "independence-source-kheda-settlement",
    title: "Letter to the People of Kheda, 6 June 1918",
    publisher: "M. K. Gandhi and Vallabhbhai Patel, Collected Works of Mahatma Gandhi",
    url: "https://www.gandhipedia150.in/static/data/highlighted_pdfs_output/Delhi_volume14_book_291.pdf#page=1",
  },
  "kheda-nadiad-chronology": {
    id: "independence-source-kheda-nadiad-chronology",
    title: "Kheda, March 1918",
    publisher: "Gandhi Heritage Portal",
    url: "https://www.gandhiheritageportal.org/eventcontentdetail/MjQ%3D/Mg%3D%3D",
  },
  "chauri-chaura": {
    id: "independence-source-chauri-chaura",
    title: "Gorakhpur district: Chauri Chaura",
    url: "https://gorakhpur.nic.in/tourist-place/shaheed-smarak-chaurichaura/",
  },
  "chauri-chaura-appeal": {
    id: "independence-source-chauri-chaura-appeal",
    title: "Chauri Chaura case: original court records and Hindi translation",
    publisher: "Allahabad High Court, Criminal Appeal No. 51 of 1923",
    url: "https://www.allahabadhighcourt.in/jo.htm",
  },
  "chauri-chaura-bardoli": {
    id: "independence-source-chauri-chaura-bardoli",
    title: "Congress Working Committee resolutions at Bardoli",
    publisher: "Reprinted in Government of India, India in 1921–22, pp. 343–344",
    url: "https://ir.nbu.ac.in/bitstreams/adfcc3c6-f2fb-4ec0-827a-5a13e2a80c3c/download#page=366",
  },
  "chauri-chaura-gandhi": {
    id: "independence-source-chauri-chaura-gandhi",
    title: "The Crime of Chauri Chaura",
    publisher: "M. K. Gandhi, Young India, 16 February 1922",
    url: "https://www.gandhipedia150.in/static/data/highlighted_pdfs_output/Ahmedabad_volume22_book_174.pdf#page=3",
  },
  "chauri-chaura-hansard": {
    id: "independence-source-chauri-chaura-hansard",
    title: "Death Sentences (Appeals), 4 June 1923",
    publisher: "UK Parliament, House of Commons Hansard",
    url: "https://hansard.parliament.uk/commons/1923-06-04/debates/5c9b8a08-b2b8-42dd-917c-bd2a56ecc3ff/DeathSentences%28Appeals%29",
  },
  "chauri-chaura-memory": {
    id: "independence-source-chauri-chaura-memory",
    title: "Event, Metaphor, Memory: Chauri Chaura 1922–1992",
    publisher: "Shahid Amin, University of California Press",
    url: "https://www.ucpress.edu/book/9780520087804/event-metaphor-memory",
  },
  "swaraj-party": {
    id: "independence-source-swaraj-party",
    title: "Publications Division: Swaraj Party",
    url: "https://www.publicationsdivision.nic.in/catalog/view/theme/default/images/new_ngm_final/timeline/pages/page11.html",
  },
  "swaraj-party-elections": {
    id: "independence-source-swaraj-party-elections",
    title: "India in 1923–24: election results and the second Legislative Assembly",
    publisher: "Government of India, 1924, pp. 266–267 and 273–281",
    url: "https://gsl.lbsnaa.gov.in/opac-tmpl/bootstrap/Books/118367.pdf#page=332",
  },
  "swaraj-party-manifesto": {
    id: "independence-source-swaraj-party-manifesto",
    title: "India: debate quoting the Swarajya Party’s election manifesto",
    publisher: "UK Parliament, House of Lords Hansard, 26 February 1924",
    url: "https://api.parliament.uk/historic-hansard/lords/1924/feb/26/india",
  },
  "swaraj-party-nehrus-motion": {
    id: "independence-source-swaraj-party-nehrus-motion",
    title: "Legislative Assembly Debates, 14 March 1925",
    publisher: "Government of India Press / Parliament Digital Library",
    url: "https://eparlib.sansad.in/bitstream/123456789/761470/1/clad_02_02_14-03-1925.pdf#page=4",
  },
  "swaraj-party-bengal": {
    id: "independence-source-swaraj-party-bengal",
    title: "Bengal Pact, 1923",
    publisher: "Banglapedia, Asiatic Society of Bangladesh",
    url: "https://en.banglapedia.org/index.php?title=Bengal_Pact%2C_1923",
  },
};
const related: Record<string, string[]> = {
  vedaranyam: ["colonial-salt-1930"],
  "khudai-khidmatgar": ["freedom-round-table"],
  "lahore-resolution": ["colonial-transfer-1946", "colonial-independence-1947"],
  "congress-radio": ["colonial-quit-india"],
  tebhaga: ["freedom-karachi"],
  vaikom: ["freedom-mahad"],
  "purna-swaraj": ["colonial-salt-1930"],
  karachi: ["freedom-poona-pact"],
  "rani-regiment": ["freedom-ina-trials"],
  "ina-trials": ["freedom-naval-uprising"],
  objectives: ["colonial-independence-1947"],
};
const connections: Record<string, string> = {
  vedaranyam:
    "Read alongside Dandi to see how a shared grievance produced separate regional campaigns and relied on local organisers.",
  "khudai-khidmatgar":
    "The letter makes an organisational connection visible, while leaving space to study the movement's own leadership and priorities.",
  gaidinliu:
    "The imprisonment span crosses several national campaigns. Their dates should not obscure the different experience of resistance in the hills.",
  "lahore-resolution":
    "Read this alongside the Lucknow Pact and the 1946 negotiations to examine changing positions on representation and the future state.",
  "congress-radio":
    "Broadcasting reveals the technical and organisational work that sustained communication after the arrest of national leaders.",
  tebhaga:
    "The demand gives concrete agrarian meaning to debates about economic freedom; political independence did not itself settle tenancy disputes.",
  vaikom:
    "Opening access to roads challenged caste exclusion but did not mean that temple entry or social equality had been secured everywhere.",
  kakori:
    "The case connects revolutionary funding, prosecution and public memory; a court label should not substitute for participants' own political arguments.",
  mahad:
    "Access to water makes equal citizenship tangible. The later Poona Pact raises a different question: how oppressed communities would be represented politically.",
  bardoli:
    "Read against Kheda to compare two revenue struggles without assuming identical grievances, participants or settlements.",
  "nehru-report":
    "The proposal is a useful contrast with the subsequent demand for complete independence and with later constitutional negotiations.",
  "purna-swaraj":
    "The January pledge preceded the Salt campaign. Its date must remain distinct from the transfer of power in August 1947.",
  chittagong:
    "Its timing alongside the Salt campaign shows different strategies operating simultaneously rather than one uniform national method.",
  "bhagat-singh":
    "Public remembrance preserved the three names together; political ideas and writings add depth beyond the moment of execution.",
  karachi:
    "The resolution treated freedom as more than a change of rulers, connecting the future state to education, work and civil rights.",
  "round-table":
    "The journey illustrates a diplomatic dimension of the struggle. Photographs document presence; conference records are needed to assess negotiation.",
  "poona-pact":
    "Representation remained a central question after the agreement. Joint electorates and reserved seats describe different parts of the settlement.",
  "rani-regiment":
    "The regiment broadens the account of women's participation beyond marches and boycotts, while requiring care over individual roles and experiences.",
  "ina-trials":
    "Legal defence and relief connected returning personnel with public politics. Neither trial publicity nor military discontent alone explains independence.",
  "naval-uprising":
    "The episode belongs alongside INA mobilisation and constitutional negotiations as part of the turbulent final years of colonial rule.",
  objectives:
    "The proposal links the freedom struggle to constitution-making. The republic and the Constitution's commencement belong to a later chapter.",
};
const imageSubjects: Record<string, string> = {
  vaikom: "A contemporary road-access notice or dated satyagraha photograph",
  kakori: "The 1925 newspaper report or a trial document, with archive accession",
  mahad:
    "A 1927 Mahad document or dated Chavdar tank photograph; label later dioramas as commemorations",
  bardoli: "A 1928 revenue assessment notice or village campaign document",
  "nehru-report": "The title page and a rights provision from the 1928 Nehru Report",
  "purna-swaraj":
    "A January 1930 independence pledge leaflet or verified Lahore-session photograph",
  vedaranyam: "A 1930 march photograph or salt-law prosecution record from Vedaranyam",
  chittagong: "An April 1930 report or securely identified revolutionary group photograph",
  "bhagat-singh": "A dated prison letter or authenticated portrait with archive provenance",
  karachi: "A scan of the March 1931 Karachi Resolution on rights and economic policy",
  "poona-pact":
    "A 1932 Poona Pact document or securely dated Ambedkar photograph; do not use the undated Commons portrait without resolving its conflicting dates",
  gaidinliu:
    "A dated archival portrait or imprisonment record; label post-independence photographs explicitly",
  "lahore-resolution": "The March 1940 resolution text or a verified session photograph",
  "congress-radio":
    "An authenticated Congress Radio bulletin or trial document; no film still presented as history",
  "rani-regiment":
    "A dated Rani of Jhansi Regiment training photograph identifying location and participants",
  "ina-trials": "A verified 1945-46 Red Fort trial or defence-committee photograph",
  "naval-uprising":
    "A February 1946 Bombay naval-strike photograph or contemporary ratings' demands",
  tebhaga:
    "A 1946-47 sharecroppers' leaflet, crop-share document or securely identified Bengal photograph",
  objectives: "The Constituent Assembly debate page for 13 December 1946",
};
type IndependenceRecord = Omit<EarlyModernRecord, "sources"> & {
  image: string;
  sources: string[];
};

const ghadar: IndependenceRecord = {
  id: "freedom-ghadar",
  start: 1913,
  exact: true,
  title: "Ghadar: print and an overseas movement for Indian freedom",
  region: "Indian diaspora and Punjab",
  people: ["Sohan Singh Bhakna", "Har Dayal", "Kartar Singh Sarabha"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "The Hindustani Association of the Pacific Coast began publishing Ghadar from the Yugantar Ashram in San Francisco. The first Urdu issue appeared on 1 November 1913, followed by a Punjabi edition in Gurmukhi script on 9 December.",
  background:
    "Indian migrants on the Pacific Coast organised amid racial discrimination and immigration restrictions. Farmworkers, students and other supporters helped sustain the press. Sohan Singh Bhakna served as president, Har Dayal contributed early writing, and Kartar Singh Sarabha helped run the printing operation.",
  consequence:
    "Readers and supporters carried the paper to India and other diaspora communities despite colonial restrictions on its circulation. During the First World War, some members returned to India and took part in an unsuccessful attempt to organise an uprising in 1915. Arrests and prosecutions followed.",
  evidence:
    "Compare the early Punjabi front page and the March 1914 Urdu issue with the illustration from the 1916 poetry anthology Ghadar di Gunj. The pages show how the movement used a weekly newspaper and collected verse to reach readers.",
  significance:
    "Printing outside British India gave organisers room to argue openly for Indian independence. Their work connected opposition to British rule with migrant experiences of racial exclusion in North America.",
  limits:
    "The party’s publications present its own arguments and priorities. They give evidence of how organisers addressed readers, while the extent of readership and support requires other records. The later Urdu issue and the 1916 anthology have separate publication dates.",
  scope:
    "1913 dates the newspaper’s launch. The gallery also includes material published in 1914 and 1916.",
  sources: ["ghadar", "ghadar-scholarship", "ghadar-diaspora", "ghadar-print"],
  locator:
    "Ghadar, Punjabi edition, 23 December 1913, and Urdu edition, vol. 1, no. 22. Ghadar di Gunj, 1916.",
  related: ["colonial-world-war-one"],
  image:
    "A dated, reuse-cleared facsimile of the first Urdu issue of 1 November 1913, with an archive reference and a checked transcription or translation.",
};

const homeRule: IndependenceRecord = {
  id: "freedom-home-rule",
  start: 1916,
  end: 1917,
  exact: true,
  title: "Home Rule: organising for Indian self-government",
  region: "Madras and other Indian centres",
  people: ["Annie Besant", "Bal Gangadhar Tilak", "Jawaharlal Nehru"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "Bal Gangadhar Tilak launched his Home Rule League at Belgaum in April 1916. Annie Besant launched a separate league from Madras in September. Both sought Indian self-government within the British Empire.",
  background:
    "During the First World War, the leagues used local branches, public meetings and pamphlets to keep the constitutional campaign active between Congress sessions. Besant advocated Home Rule in New India and Commonweal. In Allahabad, Nehru reported that the league office had opened a public reading room and book depot.",
  consequence:
    "The Madras government interned Besant, B. P. Wadia and George Arundale in June 1917. Protests followed, and the three were released in September. Besant presided over the December Congress session in Calcutta, becoming the first woman to hold that office.",
  evidence:
    "Tilak’s May 1916 Belgaum speech explains what swaraj meant in this campaign. Besant’s published plea and her December 1917 Congress address show how she made the case for self-government. Nehru’s letter describes the practical work of a local league office.",
  significance:
    "The leagues made campaigning for self-government a year-round activity. In August 1917, Edwin Montagu announced a British policy of progressively developing responsible government in India. The declaration set a direction while leaving the timing and extent of change to British authorities.",
  limits:
    "Speeches and pamphlets document what leaders argued for. Branch records are needed to establish who participated in different places. The Home Rule demand belongs to an earlier phase than the Congress commitment to complete independence in 1929.",
  scope:
    "1916–1917 covers the launch of both leagues, the internments and Besant’s Calcutta Congress presidency.",
  sources: [
    "home-rule",
    "home-rule-ignou",
    "home-rule-tilak-speech",
    "home-rule-besant-address",
    "home-rule-montagu",
  ],
  locator:
    "Tilak, Home Rule Speech at Belgaum, 1 May 1916, 1922 edition, p. 104. Besant, Calcutta presidential address, 26 December 1917.",
  related: ["freedom-lucknow", "freedom-purna-swaraj"],
  image:
    "A reuse-cleared 1916–1917 issue of New India or a dated leaflet issued by a local Home Rule League branch. Include its date, publisher and archive reference.",
};

const lucknowPact: IndependenceRecord = {
  id: "freedom-lucknow",
  start: 1916,
  exact: true,
  title: "Lucknow Pact: cooperation and representation",
  region: "Lucknow",
  people: ["Muhammad Ali Jinnah", "Bal Gangadhar Tilak", "Ambica Charan Mazumdar"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "In December 1916 the Indian National Congress and the All-India Muslim League adopted a joint scheme of constitutional reforms at their separate sessions in Lucknow. They called for elected majorities in the legislative councils and agreed on safeguards for representation.",
  background:
    "The agreement followed several years of negotiation. Ambica Charan Mazumdar presided over the Congress session and Muhammad Ali Jinnah presided over the League session. Congress accepted separate Muslim electorates in the joint scheme, under which Muslim voters would elect representatives to designated seats.",
  consequence:
    "The two organisations could now press a common set of demands for more elected representation and greater Indian control of government. The scheme was a proposal. The Government of India Act of 1919 introduced a different set of reforms.",
  evidence:
    "The scheme proposed that four-fifths of provincial council members be elected. Within the elected Indian membership, the proposed Muslim shares varied by province: one-half in Punjab, 40 per cent in Bengal and 30 per cent in the United Provinces. It also provided for certain measures introduced by non-official members that affected a community to be halted if three-quarters of that community’s members in the council opposed them.",
  significance:
    "The pact made legislative reform a shared demand of Congress and the League. Its province-by-province terms show how different political interests shaped the bargain over minority representation.",
  limits:
    "The scheme called for a broad franchise and left eligibility rules unspecified. Jinnah’s address gives a negotiator’s case for the agreement. Provincial responses differed, and the proposed shares remained contested.",
  scope:
    "December 1916 dates the adoption of the joint scheme at Lucknow.",
  sources: ["lucknow", "lucknow-scheme", "lucknow-league-address", "lucknow-congress-session"],
  locator:
    "Keith’s 1922 documentary edition, vol. II, pp. 124–129, especially p. 125. Jinnah’s December 1916 address in the 1918 edition of his collected speeches.",
  related: ["colonial-congress-1885", "freedom-home-rule", "colonial-act-1919"],
  image:
    "A reuse-cleared photograph of either December 1916 Lucknow session, with the session, date, photographer and archive reference identified.",
};

const champaran: IndependenceRecord = {
  id: "freedom-champaran",
  start: 1917,
  exact: true,
  title: "Champaran: investigation becomes resistance",
  region: "Champaran, Bihar",
  people: [
    "Mahatma Gandhi",
    "Rajkumar Shukla",
    "Brajkishore Prasad",
    "Rajendra Prasad",
    "Anugrah Narayan Sinha",
  ],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "At Rajkumar Shukla’s urging, Gandhi went to Champaran in April 1917 to investigate indigo tenants’ grievances. When the district authorities ordered him to leave, he stayed and explained his decision in the Motihari court. The prosecution was withdrawn and the inquiry continued.",
  background:
    "Under tinkathia, tenants could be compelled to grow indigo on three-twentieths of their holdings. As indigo became less profitable, some planters demanded payments or increased rents in exchange for release from cultivation obligations. Cultivators had already been resisting these practices before Gandhi arrived.",
  consequence:
    "The provincial government appointed an agrarian inquiry committee in June 1917 and made Gandhi a member. Its October report recommended ending tinkathia and addressing related charges. The Champaran Agrarian Act of 1918 gave legal effect to reforms arising from the inquiry.",
  evidence:
    "The printed Motihari statement records Gandhi’s reasons for staying and his willingness to accept the court’s penalty. At Motihari and Bettiah, cultivators gave accounts that Gandhi and local lawyers helped record. Those statements and the official committee’s report document different stages of the campaign.",
  significance:
    "Tenants and local organisers turned grievances from individual estates into a public case for reform. Champaran became an early example of satyagraha in India that combined civil disobedience with detailed fact-finding.",
  limits:
    "The court statement gives Gandhi’s account of his decision. To understand what cultivators experienced under different landlords, read the recorded tenant statements alongside the committee’s recommendations and the later law.",
  scope:
    "1917 dates the investigation, Motihari prosecution and committee report. The legislation followed in 1918.",
  sources: [
    "champaran",
    "champaran-court-statement",
    "champaran-committee",
    "champaran-scholarship",
    "champaran-centenary",
    "champaran-newspaper",
  ],
  locator:
    "Ganesh & Co., 1917, appendix VI. Rajendra Prasad, Satyagraha in Champaran, chapters 17 and 19.",
  related: ["colonial-indigo-1859", "freedom-kheda"],
  image:
    "A reuse-cleared 1917 tenant statement from the Champaran Satyagraha Papers, with the village, date, archive reference and an accompanying transcription or translation.",
};

const ahmedabad: IndependenceRecord = {
  id: "freedom-ahmedabad",
  start: 1918,
  exact: true,
  title: "Ahmedabad: mill workers and the wage dispute",
  region: "Ahmedabad, Gujarat",
  people: [
    "Mahatma Gandhi",
    "Anasuya Sarabhai",
    "Ambalal Sarabhai",
    "Anandshankar Dhruva",
  ],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "In February 1918 Ahmedabad’s textile weavers organised for higher wages after mill owners moved to end a plague bonus while prices remained high. Anasuya Sarabhai represented the workers, her brother Ambalal represented the mill owners, and Gandhi helped investigate and negotiate the wage claim.",
  background:
    "The owners offered a 20 per cent wage increase. The weavers backed a 35 per cent demand after their representatives examined wages and living costs. An initial effort at arbitration broke down and owners locked weavers out. Workers continued their meetings and held to the demand when the lockout was lifted.",
  consequence:
    "Gandhi began fasting on 15 March. On 18 March both sides accepted arbitration by Anandshankar Dhruva, and Gandhi ended the fast. The agreement provided for an interim increase of 27½ per cent from the third day back at work. Dhruva’s August award fixed the increase at 35 per cent.",
  evidence:
    "The strike leaflets record how organisers explained the workers’ pledge. Gandhi’s published account identifies the Sarabhais’ roles. The Bombay Police Abstract records the interim pay terms, while the August award determined the final increase.",
  significance:
    "The dispute brought collective wage bargaining into the practice of satyagraha. Organising among Ahmedabad’s textile workers continued after the settlement, and the Textile Labour Association dates its formal founding to 1920.",
  limits:
    "Gandhi’s account describes the campaign from an organiser’s perspective, and the police reports reflect official observers. Workers’ own accounts and wage records would help show how the lockout and award affected individual households.",
  scope:
    "1918 covers the February–March dispute and the August arbitration award.",
  sources: [
    "ahmedabad",
    "ahmedabad-gandhi-account",
    "ahmedabad-strike-leaflet",
    "ahmedabad-police-abstract",
    "ahmedabad-arbitration",
    "ahmedabad-union-chronicle",
  ],
  locator:
    "Gandhi, Speeches and Writings, 3rd ed., pp. 421–426. Bombay Police Abstract, 28 March 1918, para. 386.",
  related: ["freedom-champaran", "freedom-kheda"],
  image:
    "A reuse-cleared original Gujarati strike leaflet, identifiable photograph of the 1918 weavers’ meetings, or mill wage record showing the award. Include the date, archive reference and creator.",
};

const kheda: IndependenceRecord = {
  id: "freedom-kheda",
  start: 1918,
  exact: true,
  title: "Kheda: a campaign for revenue relief",
  region: "Kheda, Gujarat",
  people: [
    "Mahatma Gandhi",
    "Vallabhbhai Patel",
    "Mohanlal Pandya",
    "Shankarlal Parikh",
  ],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "After heavy rains damaged the 1917 harvest, cultivators in Kheda sought to postpone land revenue collection. At Nadiad on 22 March 1918, participants pledged to withhold payment. Gandhi and Vallabhbhai Patel helped organise the campaign.",
  background:
    "Local organisers Mohanlal Pandya and Shankarlal Parikh pressed the case before the satyagraha began. The Gujarat Sabha investigated crop conditions. The dispute turned on how officials assessed harvests and whether yields fell below the four-anna threshold, about one-quarter of normal, for full suspension that year.",
  consequence:
    "In early June the collector confirmed that instructions to suspend collection from cultivators judged unable to pay applied across the district. Gandhi and Patel announced the end of the campaign on 6 June and urged those who could afford to pay to do so.",
  evidence:
    "The March pledge explains why cultivators who could pay agreed to withhold payment alongside poorer households. The June notice describes the collector’s clarification and argues that earlier instructions for hardship relief should have been communicated to villagers.",
  significance:
    "Local petitioning and village organising turned a dispute about crop assessments into a coordinated campaign. Kheda was an early test of rural satyagraha in Gujarat and helped establish Patel as an organiser.",
  limits:
    "The relief deferred collection for people officials deemed unable to pay. Revenue remained due from those judged able to pay. Participation and enforcement varied by village, and the pledge and June notice give the campaigners’ perspective.",
  scope:
    "The organised satyagraha ran from March to June 1918. Village petitions and inquiries began after the poor harvest in 1917.",
  sources: ["kheda", "kheda-pledge", "kheda-settlement", "kheda-nadiad-chronology"],
  locator:
    "Speeches and Writings of M. K. Gandhi, 3rd ed., pp. 199–200 and 217–219. David Hardiman, Peasant Agitations in Kheda, pp. 125–129 and 148–149.",
  related: ["freedom-bardoli", "freedom-ahmedabad"],
  image:
    "A reuse-cleared original signed village petition or a 1918 assessment or suspension register naming the village and households. Include the date, archive reference and a transcription or translation.",
};

const chauriChaura: IndependenceRecord = {
  id: "freedom-chauri-chaura",
  start: 1922,
  exact: true,
  title: "Chauri Chaura: violence and the suspension of a campaign",
  region: "Gorakhpur district, Uttar Pradesh",
  people: ["Mahatma Gandhi"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 4 February 1922, police fired on a crowd during a confrontation at Chauri Chaura. Members of the crowd set fire to the police station, killing policemen and village watchmen. Gandhi pressed for the suspension of planned mass civil disobedience.",
  background:
    "An earlier clash between police and volunteers at Mundera bazaar helped bring volunteers from neighbouring villages to Dumri Khurd. On 4 February they marched towards Chaura police station. The Allahabad High Court examined differing accounts of what the marchers intended and how the confrontation escalated.",
  consequence:
    "The Congress Working Committee suspended planned mass civil disobedience at Bardoli on 12 February and curtailed several protest activities. Its resolutions continued constructive work such as recruiting Congress members and promoting hand-spinning. On 30 April 1923, the Allahabad High Court upheld 19 death sentences on appeal.",
  evidence:
    "The 1922 government report describes the attack from the colonial administration’s perspective. The 1923 order names Lal Mohammad and records the decision in his individual appeal. Gandhi’s Young India article explains his defence of suspension, and Shahid Amin’s study traces how villagers and public commemorations later remembered the incident.",
  significance:
    "A local confrontation changed the course of a national campaign and sharpened disagreement over Congress strategy. The following year, Swarajists pursued seats in colonial legislative councils.",
  limits:
    "Published accounts differ on casualty totals and on how they describe the crowd. The appeal record weighs evidence for criminal liability. Read it alongside local testimony and distinguish the deaths on 4 February from sentences and executions in 1923.",
  scope:
    "The main date is 4 February 1922. The Congress decision followed on 12 February 1922 and the High Court appeal was decided on 30 April 1923.",
  sources: [
    "chauri-chaura",
    "chauri-chaura-appeal",
    "chauri-chaura-bardoli",
    "chauri-chaura-gandhi",
    "chauri-chaura-hansard",
    "chauri-chaura-memory",
  ],
  locator:
    "Criminal Appeal No. 51 of 1923, 30 April 1923. Bardoli resolutions, pp. 343–344 of India in 1921–22. Young India, 16 February 1922. House of Commons, 4 June 1923.",
  related: ["colonial-noncooperation", "freedom-swaraj-party"],
  image:
    "A reuse-cleared local volunteer’s letter, statement or petition linked to the Dumri Khurd gathering or the Chauri Chaura trial. Include the author, date, archive reference and a transcription or translation.",
};

const swarajParty: IndependenceRecord = {
  id: "freedom-swaraj-party",
  start: 1923,
  exact: true,
  title: "Swarajists: contesting colonial councils",
  region: "Indian legislative councils",
  people: ["Chittaranjan Das", "Motilal Nehru"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "Chittaranjan Das and Motilal Nehru formed the Swaraj Party in early 1923. Congress permitted council entry in September, and Swarajists won a substantial bloc in the November elections on a programme of challenging colonial government from inside the legislatures.",
  background:
    "After mass civil disobedience was suspended in 1922, Congress members disagreed on what to do next. At the Gaya session, Das advocated entering the councils to press for self-government from within. Supporters of the existing boycott, known as No-Changers, favoured continuing constructive work outside the councils. Congress’s September compromise allowed candidates to stand while that work continued.",
  consequence:
    "Motilal Nehru led the party in the Central Legislative Assembly and Das led its group in the Bengal Legislative Council. In February 1924, the Assembly passed Nehru’s amendment calling for a constitutional revision towards responsible government. Swarajists and their allies also voted against government spending demands. In Bengal, Das sought Muslim members’ cooperation through a separate provincial agreement on representation.",
  evidence:
    "Compare the Government of India’s account of the 1923 elections with the manifesto excerpts read in the House of Lords. The 1924 report records budget votes. In a later debate on 14 March 1925, Motilal Nehru explained why he moved to omit the Executive Council’s spending demand as a motion of censure.",
  significance:
    "The Swarajists used debates, amendments and budget votes to make colonial policy contested public business. Their strategy brought constitutional demands into the legislatures while other Congress workers organised outside them.",
  limits:
    "The franchise was restricted and the colonial executive retained powers to override some votes. Election gains show where the party gained representation within those rules. The manifesto states the party’s aims and the debate records show how members acted on them.",
  scope:
    "The anchor year is 1923, covering the party’s formation and first elections. The 1924 and 1925 records show how its elected members used their seats.",
  sources: [
    "swaraj-party",
    "swaraj-party-elections",
    "swaraj-party-manifesto",
    "swaraj-party-nehrus-motion",
    "swaraj-party-bengal",
  ],
  locator:
    "India in 1923–24, pp. 266–267 and 273–281. House of Lords, 26 February 1924. Legislative Assembly, 14 March 1925, Demand No. 28.",
  related: ["colonial-act-1919", "freedom-chauri-chaura", "freedom-nehru-report"],
  image:
    "A reuse-cleared original Swaraj Party election leaflet, locally circulated candidate appeal or polling notice from 1923. Include the constituency, language, date, archive reference and a transcription or translation.",
};

const condensedRecords: IndependenceRecord[] = rows.map(
  ([key, start, end, title, region, people, description, background, limits]) => ({
    id: `freedom-${key}`,
    start,
    ...(end === null ? {} : { end }),
    exact: true,
    title,
    region,
    people,
    civilization:
      key === "mahad" || key === "poona-pact"
        ? "Dalit rights and representation"
        : key === "vaikom"
          ? "Travancore social movements"
          : "Indian freedom movements",
    theme: ["karachi", "objectives", "nehru-report", "poona-pact"].includes(key)
      ? "Government"
      : "Resistance",
    diagram: ["karachi", "objectives", "nehru-report", "poona-pact"].includes(key)
      ? ("oral" as const)
      : ("network" as const),
    description,
    background,
    consequence: connections[key] ?? background,
    evidence: limits,
    significance: connections[key] ?? background,
    limits,
    sources: [key],
    locator: title,
    related: related[key] ?? [],
    image: `${imageSubjects[key] ?? `A securely dated document for ${title}`}. Supply creator, archive accession, date, original caption, source URL and reuse terms. Label later memorials explicitly.`,
    research: `Add regional testimony and a translated contemporary document for ${title}; distinguish contemporary evidence from later remembrance.`,
  }),
);

export const independenceRecords: readonly IndependenceRecord[] = [
  ghadar,
  homeRule,
  lucknowPact,
  champaran,
  ahmedabad,
  kheda,
  chauriChaura,
  swarajParty,
  ...condensedRecords,
];
