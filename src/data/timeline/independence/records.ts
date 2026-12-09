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
    "chauri-chaura",
    1922,
    null,
    "Chauri Chaura: violence and the suspension of a campaign",
    "Gorakhpur district, Uttar Pradesh",
    ["Mahatma Gandhi"],
    "On 4 February 1922, a confrontation at Chauri Chaura culminated in protesters burning a police station and killing policemen.",
    "Police firing preceded the attack. Gandhi halted the national Non-cooperation campaign in February, insisting on nonviolence.",
    "Sources differ on casualty totals; no single total is asserted here. Separate the incident, the suspension decision and subsequent trials.",
    "https://gorakhpur.nic.in/tourist-place/shaheed-smarak-chaurichaura/",
    "Gorakhpur district: Chauri Chaura",
  ],
  [
    "swaraj-party",
    1923,
    null,
    "Swarajists: contesting colonial councils",
    "Indian legislative councils",
    ["Chittaranjan Das", "Motilal Nehru"],
    "The Swaraj Party offered council participation as a political strategy after the suspension of Non-cooperation.",
    "Congress permitted Swarajist candidates to contest the November 1923 elections, opening a different arena for anti-colonial politics.",
    "Participation in restricted colonial councils was not universal democracy. The strategy coexisted with work outside the legislatures.",
    "https://www.publicationsdivision.nic.in/catalog/view/theme/default/images/new_ngm_final/timeline/pages/page11.html",
    "Publications Division: Swaraj Party",
  ],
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
    "lucknow",
    1916,
    null,
    "Lucknow Pact: cooperation and representation",
    "Lucknow",
    ["Muhammad Ali Jinnah", "Bal Gangadhar Tilak"],
    "Congress and the Muslim League reached an agreement at Lucknow in December 1916.",
    "Negotiation brought constitutional demands and questions of political representation together.",
    "The agreement was a political coalition, not proof that all differences had disappeared. Its representative arrangements remained contested.",
    "https://www.cambridge.org/core/journals/journal-of-asian-studies/article/abs/negotiating-the-lucknow-pact/B122E842D9859C1C145A20A156CE5B36",
    "Journal of Asian Studies: Negotiating the Lucknow Pact",
  ],
  [
    "champaran",
    1917,
    null,
    "Champaran: investigation becomes resistance",
    "Champaran, Bihar",
    ["Mahatma Gandhi", "Rajkumar Shukla"],
    "Gandhi investigated the grievances of indigo cultivators in Champaran in 1917 after approaches from local activists.",
    "Peasants' testimony brought coercive plantation arrangements into public debate.",
    "Local organisers and cultivators were agents of the campaign. Gandhi's arrival was not the beginning of their grievances.",
    "https://www.gandhiheritageportal.org/chronology/event-chronology-listing/MTA%3D",
    "Gandhi Heritage Portal: event chronology",
  ],
  [
    "kheda",
    1918,
    null,
    "Kheda: a campaign for revenue relief",
    "Kheda, Gujarat",
    ["Mahatma Gandhi", "Vallabhbhai Patel"],
    "Peasants in Kheda withheld revenue during the 1918 satyagraha, seeking relief amid agricultural distress.",
    "Local initiative and organised support linked rural demands with new forms of political mobilisation.",
    "Use 1918 for the campaign. Preparations began earlier; short textbook summaries sometimes conflate those stages.",
    "https://warwick.ac.uk/fac/arts/history/people/staff_index/dhardiman/peasant_agitations_in_kheda.pdf",
    "David Hardiman, University of Warwick: peasant agitations in Kheda",
  ],
  [
    "ahmedabad",
    1918,
    null,
    "Ahmedabad: mill workers and the wage dispute",
    "Ahmedabad, Gujarat",
    ["Mahatma Gandhi"],
    "Gandhi intervened in the Ahmedabad textile workers' dispute in 1918.",
    "Industrial labour brought wage bargaining and collective action into the developing satyagraha repertoire.",
    "Workers' aims were rooted in livelihoods; do not reduce labour history to the biography of a national leader.",
    "https://www.gandhiserve.net/about-mahatma-gandhi/chronologies/chronology-1918/",
    "GandhiServe: chronology of 1918",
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
};
const related: Record<string, string[]> = {
  "chauri-chaura": ["colonial-noncooperation", "freedom-swaraj-party"],
  "swaraj-party": ["freedom-nehru-report"],
  vedaranyam: ["colonial-salt-1930"],
  "khudai-khidmatgar": ["freedom-round-table"],
  "lahore-resolution": ["colonial-transfer-1946", "colonial-independence-1947"],
  "congress-radio": ["colonial-quit-india"],
  tebhaga: ["freedom-karachi"],
  lucknow: ["colonial-congress-1885"],
  champaran: ["colonial-indigo-1859"],
  kheda: ["freedom-bardoli"],
  vaikom: ["freedom-mahad"],
  "purna-swaraj": ["colonial-salt-1930"],
  karachi: ["freedom-poona-pact"],
  "rani-regiment": ["freedom-ina-trials"],
  "ina-trials": ["freedom-naval-uprising"],
  objectives: ["colonial-independence-1947"],
};
const connections: Record<string, string> = {
  "chauri-chaura":
    "Suspension sharpened disagreement about political methods; the next year's Swarajist strategy redirected some Congress activity into councils.",
  "swaraj-party":
    "Council politics adds a constitutional strand to a timeline otherwise dominated by street protest and revolutionary action.",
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
  lucknow:
    "The pact provides a point of comparison for later disputes about minority safeguards, separate electorates and constitutional proposals.",
  champaran:
    "Local agrarian investigation became part of the developing practice of satyagraha in India. Read it alongside the earlier indigo resistance.",
  kheda:
    "Revenue resistance linked household survival to political organisation; Bardoli offers a later Gujarat comparison, not the same campaign repeated.",
  ahmedabad:
    "The dispute places industrial workers and employers within a history often told through rural campaigns and national political meetings.",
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
  lucknow: "The 1916 Congress-League agreement or a securely identified session photograph",
  champaran: "A 1917 inquiry document, tenant petition or contemporary district photograph",
  kheda: "A 1918 revenue petition or documented campaign photograph",
  ahmedabad: "A 1918 textile strike bulletin or securely dated mill-workers photograph",
  "chauri-chaura":
    "A contemporary case record; a modern memorial photograph must carry its modern date",
  "swaraj-party": "A 1923 election leaflet or council record identifying the Swarajists",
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
  ...condensedRecords,
];
