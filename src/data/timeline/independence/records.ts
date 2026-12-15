import type { EarlyModernRecord } from "../early-modern/records";
import type { HistoricalSource } from "@/types/history";

export const independenceSources: Record<string, HistoricalSource> = {
  objectives: {
    id: "independence-source-objectives",
    title: "Constituent Assembly debate and text of the motion, 13 December 1946",
    publisher: "Constitution of India, Centre for Law and Policy Research",
    url: "https://www.constitutionofindia.net/debates/13-dec-1946/",
  },
  "objectives-sansad": {
    id: "independence-source-objectives-sansad",
    title: "Official Constituent Assembly Debates, 13 December 1946",
    publisher: "Digital Sansad, Constituent Assembly Debates, vol. I",
    url: "https://sansad.in/uploads/const_Assmbly_Debates_Volume1_13_December1946_bc6b8c0756.pdf",
  },
  "objectives-ambedkar": {
    id: "independence-source-objectives-ambedkar",
    title: "B. R. Ambedkar on rights, remedies and postponement, 17 December 1946",
    publisher: "Constitution of India, Constituent Assembly Debates",
    url: "https://www.constitutionofindia.net/debates/17-dec-1946/",
  },
  "objectives-mehta-jaipal": {
    id: "independence-source-objectives-mehta-jaipal",
    title: "Hansa Mehta and Jaipal Singh speak on the Resolution, 19 December 1946",
    publisher: "Constitution of India, Constituent Assembly Debates",
    url: "https://www.constitutionofindia.net/debates/19-dec-1946/",
  },
  "objectives-adoption": {
    id: "independence-source-objectives-adoption",
    title: "Official record of the adoption of the Objectives Resolution, 22 January 1947",
    publisher: "Digital Sansad, Constituent Assembly Debates, vol. II",
    url: "https://sansad.in/uploads/const_Assmbly_Debates_Volume2_22_January1947_f652fddc32.pdf",
  },
  "objectives-assembly": {
    id: "independence-source-objectives-assembly",
    title: "The Constituent Assembly and Constitution Hall",
    publisher: "Digital Sansad, Parliament of India",
    url: "https://sansad.in/ls/about/constituent-assembly?id=2",
  },
  "objectives-nehru": {
    id: "independence-source-objectives-nehru",
    title: "On the urgency of passing the Resolution, 22 January 1947",
    publisher: "Jawaharlal Nehru, The Nehru Archive",
    url: "https://nehruarchive.in/documents/on-the-urgency-to-pass-the-resolution-on-aims-and-objects-of-the-constituent-assembly-22-january-1947-l5g427",
  },
  "objectives-popular-sovereignty": {
    id: "independence-source-objectives-popular-sovereignty",
    title: "The Founding of India and Popular Sovereignty",
    publisher: "Cambridge University Press, When the People Rule",
    url: "https://www.cambridge.org/core/books/when-the-people-rule/founding-of-india-and-popular-sovereignty/1522B7B934AC8FEF521B8D99D19B5902",
  },
  "objectives-constitution": {
    id: "independence-source-objectives-constitution",
    title: "Constitution of India, original 1949 Gazette edition",
    publisher: "Constituent Assembly of India, Gazette of India Extraordinary",
    url: "https://archive.org/details/TheConstitutionOfIndia1949",
  },
  tebhaga: {
    id: "independence-source-tebhaga",
    title: "Presidential address to the 22nd Kisan Sabha conference, 1979",
    publisher: "Z. A. Ahmad, All India Kisan Sabha",
    url: "https://kisansabha.org/aiks/resources/conference-documents/twenty-second-national-conference-of-the-all-india-kisan-sabha/",
  },
  "tebhaga-floud": {
    id: "independence-source-tebhaga-floud",
    title: "Bengal Land Revenue Commission report and minutes of dissent",
    publisher: "British Library, India Office Records, IOR/V/26/310/1",
    url: "https://searcharchives.bl.uk/catalog/040-000143009",
  },
  "tebhaga-banglapedia": {
    id: "independence-source-tebhaga-banglapedia",
    title: "Tebhaga Movement",
    publisher: "Sirajul Islam, Banglapedia, Asiatic Society of Bangladesh",
    url: "https://en.banglapedia.org/index.php/Tebhaga_Movement",
  },
  "tebhaga-bill": {
    id: "independence-source-tebhaga-bill",
    title: "February 1947 labour report on the Bengal Bargadars Temporary Regulation Bill",
    publisher: "International Labour Office, Indian Labour Archives",
    url: "https://indianlabourarchives.org/jspui/bitstream/20.500.14121/112/26/218%20February%201947.pdf#page=52",
  },
  "tebhaga-dinajpur": {
    id: "independence-source-tebhaga-dinajpur",
    title: "Tebhaga Movement of Dinajpur and the Reaction of Santal Peasants",
    publisher: "Raiganj University Journal of History, vol. 1",
    url: "https://dl3ei8j1uehvu.cloudfront.net/wp-content/uploads/2024/08/09131542/Raiganj-University-Journal-of-History-Vol-1_2019.pdf#page=84",
  },
  "tebhaga-khanpur": {
    id: "independence-source-tebhaga-khanpur",
    title: "Khanpur: the events of 20 February 1947",
    publisher: "Dakshin Dinajpur district administration, Government of West Bengal",
    url: "https://ddinajpur.nic.in/places-of-interest/",
  },
  "tebhaga-oral-history": {
    id: "independence-source-tebhaga-oral-history",
    title: "Unclaimed Harvest: An Oral History of the Tebhaga Women’s Movement",
    publisher: "Kavita Panjabi, Zubaan",
    url: "https://zubaanbooks.com/shop/unclaimed-harvest-panjabi/",
  },
  "tebhaga-hore": {
    id: "independence-source-tebhaga-hore",
    title: "An artist’s account of Tebhaga: Somnath Hore’s drawings and diary",
    publisher: "Indian History Collective",
    url: "https://indianhistorycollective.com/an-artists-account-of-the-tebhaga-movement-in-pictures-and-prosetebhagamovement-jotedarsupse-harikantacaste-peasantbread-harvestmoon-bengals/",
  },
  "tebhaga-1950-act": {
    id: "independence-source-tebhaga-1950-act",
    title: "West Bengal Bargadars Act, 1950",
    publisher: "West Bengal Legislature, India Code",
    url: "https://www.indiacode.nic.in/bitstream/123456789/14369/1/act2.pdf",
  },
  "naval-uprising": {
    id: "independence-source-naval-uprising",
    title: "Royal Indian Navy revolt",
    publisher: "Ministry of Culture, Government of India",
    url: "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?25150=",
  },
  "naval-uprising-demands": {
    id: "independence-source-naval-uprising-demands",
    title: "Royal Indian Navy: statement to the Commons, 22 February 1946",
    publisher: "UK Parliament, Hansard, cols. 1441–1443",
    url: "https://api.parliament.uk/historic-hansard/commons/1946/feb/22/royal-indian-navy-mutiny",
  },
  "naval-uprising-response": {
    id: "independence-source-naval-uprising-response",
    title: "Naval and civilian disturbances: statement to the Lords, 26 February 1946",
    publisher: "UK Parliament, Hansard, cols. 875–877",
    url: "https://api.parliament.uk/historic-hansard/lords/1946/feb/26/discipline-in-royal-indian-navy",
  },
  "naval-uprising-navy-history": {
    id: "independence-source-naval-uprising-navy-history",
    title: "Under Two Ensigns: The Royal Indian Navy Mutiny, February 1946",
    publisher: "Satyindra Singh, Indian Navy, chapter 4",
    url: "https://indiannavy.gov.in/sites/default/files/Under%20_Two_Ensigns_The_Indian_Navy_1945-1950.pdf#page=87",
  },
  "naval-uprising-dutt": {
    id: "independence-source-naval-uprising-dutt",
    title: "B. C. Dutt recalls the uprising, 26 January 1970",
    publisher: "University of Cambridge, Centre of South Asian Studies, interview 237",
    url: "https://www.s-asian.cam.ac.uk/archive/audio/collection/b-c-dutt/",
  },
  "naval-uprising-nehru": {
    id: "independence-source-naval-uprising-nehru",
    title: "The Armed Forces and National Freedom, 26 February 1946",
    publisher: "Jawaharlal Nehru, The Nehru Archive",
    url: "https://nehruarchive.in/documents/the-armed-forces-and-national-freedom-26-february-1946-qdjy2",
  },
  "naval-uprising-davies": {
    id: "independence-source-naval-uprising-davies",
    title: "Identity and the assemblages of protest: the spatial politics of the 1946 uprising",
    publisher: "Andrew Davies, Geoforum",
    url: "https://www.sciencedirect.com/science/article/pii/S0016718513000717",
  },
  "naval-uprising-meyer": {
    id: "independence-source-naval-uprising-meyer",
    title: "The Royal Indian Navy Mutiny of 1946: Nationalist Competition and Civil-Military Relations",
    publisher: "John M. Meyer, The Journal of Imperial and Commonwealth History",
    url: "https://doi.org/10.1080/03086534.2016.1262645",
  },
  "ina-trials": {
    id: "independence-source-ina-trials",
    title: "Selected Works of Jawaharlal Nehru, first series, volume 15",
    publisher: "The Nehru Archive",
    url: "https://nehruarchive.in/selectedworks/volume-15-series-1",
  },
  "ina-trials-defence": {
    id: "independence-source-ina-trials-defence",
    title: "Note on the I.N.A. Defence Committee, 2 November 1945",
    publisher: "Jawaharlal Nehru, The Nehru Archive",
    url: "https://nehruarchive.in/documents/note-on-the-i-n-a-defence-committee-2-november-1945-onp13n",
  },
  "ina-trials-proceedings": {
    id: "independence-source-ina-trials-proceedings",
    title: "Two Historic Trials in Red Fort, 1946",
    publisher: "Moti Ram, published account of the general court-martial, University of North Bengal",
    url: "https://ir.nbu.ac.in/items/76143b81-5efb-42f8-abb6-106fadf1b268",
  },
  "ina-trials-law": {
    id: "independence-source-ina-trials-law",
    title: "The “Right to Wage War” against Empire",
    publisher: "Mithi Mukherjee, Law & Social Inquiry",
    url: "https://doi.org/10.1017/lsi.2019.12",
  },
  "ina-trials-bombay-relief": {
    id: "independence-source-ina-trials-bombay-relief",
    title: "To J. Leon D’Souza about local relief, 1 November 1945",
    publisher: "Jawaharlal Nehru, The Nehru Archive",
    url: "https://nehruarchive.in/documents/to-j-leon-d-souza-1-november-1945-v913e1",
  },
  "ina-trials-relief": {
    id: "independence-source-ina-trials-relief",
    title: "Need for Relief, 23 July 1946",
    publisher: "Joint appeal by Jawaharlal Nehru and Vallabhbhai Patel, The Nehru Archive",
    url: "https://nehruarchive.in/documents/need-for-relief-23-july-1946-146ej",
  },
  "ina-trials-protests": {
    id: "independence-source-ina-trials-protests",
    title: "Written answers on the INA and protests in India, 3 December 1945",
    publisher: "UK Parliament, House of Commons Hansard",
    url: "https://hansard.parliament.uk/commons/1945-12-03/debates/00a6f0e8-aec5-4481-bbdd-a98a6bcda8d5/WrittenAnswers",
  },
  "ina-trials-release": {
    id: "independence-source-ina-trials-release",
    title: "On the Release of the I.N.A. Officers, 5 January 1946",
    publisher: "Jawaharlal Nehru, The Nehru Archive",
    url: "https://nehruarchive.in/documents/on-the-release-of-the-i-n-a-officers-5-january-1946-gozddx",
  },
  "ina-trials-mobilisation": {
    id: "independence-source-ina-trials-mobilisation",
    title: "Sentiments and Patriotism: The Indian National Army, General Elections and the Congress’s Appropriation of the INA Legacy",
    publisher: "William Kuracina, Modern Asian Studies",
    url: "https://www.cambridge.org/core/journals/modern-asian-studies/article/abs/sentiments-and-patriotism-the-indian-national-army-general-elections-and-the-congresss-appropriation-of-the-ina-legacy/5078B65021CF091F03535E193281814A",
  },
  "ina-trials-salimgarh": {
    id: "independence-source-ina-trials-salimgarh",
    title: "Salimgarh Fort and the INA detention barracks",
    publisher: "Press Information Bureau, Government of India",
    url: "https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=39632",
  },
  "rani-regiment": {
    id: "independence-source-rani-regiment",
    title: "Warrior Women: The Rani of Jhansi Regiment",
    publisher: "BiblioAsia, National Library Board Singapore",
    url: "https://biblioasia.nlb.gov.sg/all-sections/vol-14-issue-1-apr-jun-2018-warrior-women-rani-jhansi-regiment/",
  },
  "rani-regiment-recruitment": {
    id: "independence-source-rani-regiment-recruitment",
    title: "Recruiting the All-Female Rani of Jhansi Regiment",
    publisher: "Vera Hildebrand, South East Asia Research, 2013",
    url: "https://doi.org/10.5367/sear.2013.0178",
  },
  "rani-regiment-camp": {
    id: "independence-source-rani-regiment-camp",
    title: "Location of the Waterloo Street training camp",
    publisher: "Vera Hildebrand, South East Asia Research, p. 637, note 93",
    url: "https://files01.core.ac.uk/download/19162204.pdf#page=12",
  },
  "rani-regiment-wartime-voices": {
    id: "independence-source-rani-regiment-wartime-voices",
    title: "Performing anti-colonial military identities in the Rani of Jhansi Regiment, 1943–1945",
    publisher: "Shompa Lahiri, Gender & History",
    url: "https://doi.org/10.1111/1468-0424.12677",
  },
  "rani-regiment-sahgal-papers": {
    id: "independence-source-rani-regiment-sahgal-papers",
    title: "Lakshmi Sahgal Papers",
    publisher: "Archives of Contemporary India, Ashoka University",
    url: "https://archives.ashoka.edu.in/paper_details/70",
  },
  "rani-regiment-asha-diary": {
    id: "independence-source-rani-regiment-asha-diary",
    title: "The War Diary of Asha-san: From Tokyo to Netaji’s Indian National Army",
    publisher: "Bharati Sahay Choudhry, translated by Tanvi Srivastava, LBSNAA Library catalogue",
    url: "https://gsl.lbsnaa.gov.in/cgi-bin/koha/opac-detail.pl?biblionumber=354076",
  },
  "rani-regiment-patna-2017": {
    id: "independence-source-rani-regiment-patna-2017",
    title: "President of India honours freedom fighters in Patna, 17 April 2017",
    publisher: "Rashtrapati Bhavan",
    url: "https://presidentofindia.nic.in/pranab-mukherjee/press_releases/president-india-honours-freedom-fighters-occasion-centenary-mahatma",
  },
  "congress-radio": {
    id: "independence-source-congress-radio",
    title: "Dr. Usha Mehta",
    publisher: "Brihanmumbai Municipal Corporation, Legacy of D Ward",
    url: "https://portal.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/84_Legacy%20of%20D%20Ward_Article_Dr.%20Usha%20Mehta.pdf",
  },
  "congress-radio-oral-history": {
    id: "independence-source-congress-radio-oral-history",
    title: "Listen to Usha Mehta’s interview, 30 October 1969",
    publisher: "Uma Shanker, interviewer, Centre of South Asian Studies, University of Cambridge, interview 107",
    url: "https://www.s-asian.cam.ac.uk/archive/audio/collection/usha-mehta/",
  },
  "congress-radio-research": {
    id: "independence-source-congress-radio-research",
    title: "Broadcasting the ‘(anti)colonial sublime’: Radio SEAC, Congress Radio, and the Second World War in South Asia",
    publisher: "Isabel Huacuja Alonso, Modern Asian Studies, Cambridge University Press",
    url: "https://doi.org/10.1017/S0026749X2200049X",
  },
  "congress-radio-book": {
    id: "independence-source-congress-radio-book",
    title: "Congress Radio: Usha Mehta and the Underground Radio Station of 1942",
    publisher: "Usha Thakkar, Penguin",
    url: "https://www.penguin.co.in/book/congress-radio/",
  },
  "congress-radio-bulletin": {
    id: "independence-source-congress-radio-bulletin",
    title: "Congress Radio bulletins dated 9 and 10 November 1942",
    publisher: "Reproduced from Usha Thakkar’s book in The Indian Express",
    url: "https://indianexpress.com/article/explained/explained-history/ae-watan-mere-watan-the-story-of-usha-mehta-and-congress-radio-9225440/lite/",
  },
  "congress-radio-records": {
    id: "independence-source-congress-radio-records",
    title: "Secret Congress Broadcasts and Storming Railway Tracks During Quit India Movement",
    publisher: "Syamalendu Sengupta and Gautam Chatterjee, eds., documents from the National Archives of India",
    url: "https://search.worldcat.org/title/19851494",
  },
  "lahore-resolution": {
    id: "independence-source-lahore-resolution",
    title: "Pakistan or the Partition of India",
    publisher: "B. R. Ambedkar, Writings and Speeches, vol. 8, Ministry of External Affairs",
    url: "https://www.mea.gov.in/Images/CPV/Volume8.pdf",
  },
  "lahore-proceedings": {
    id: "independence-source-lahore-proceedings",
    title: "Twenty-Seventh Session, Lahore, March 1940",
    publisher: "Syed Sharifuddin Pirzada, ed., Foundations of Pakistan, vol. II, pp. 311–312, National Institute of Historical and Cultural Research",
    url: "https://www.nihcr.edu.pk/Downloads/PDF%20Books/Foundations_of_Pakistan_Vol.II.pdf#page=350",
  },
  "lahore-banglapedia": {
    id: "independence-source-lahore-banglapedia",
    title: "Lahore Resolution",
    publisher: "Asiatic Society of Bangladesh, Banglapedia",
    url: "https://en.banglapedia.org/index.php?title=Lahore_Resolution",
  },
  "lahore-azad-conference": {
    id: "independence-source-lahore-azad-conference",
    title: "The Azad Muslim Conference’s response, April 1940",
    publisher: "Resolution reproduced in B. R. Ambedkar, Writings and Speeches, vol. 8",
    url: "https://www.mea.gov.in/Images/CPV/Volume8.pdf#page=225",
  },
  "lahore-hansard": {
    id: "independence-source-lahore-hansard",
    title: "Government of India Act 1935: proclamations under section 93, 18 April 1940",
    publisher: "UK Parliament, House of Commons Hansard",
    url: "https://api.parliament.uk/historic-hansard/commons/1940/apr/18/government-of-india-act-1935",
  },
  "lahore-diplomatic-report": {
    id: "independence-source-lahore-diplomatic-report",
    title: "William Phillips reports a conversation with Jinnah, 7 April 1943",
    publisher: "U.S. Department of State, Foreign Relations of the United States, 1943, vol. IV, document 235",
    url: "https://history.state.gov/historicaldocuments/frus1943v04/d235",
  },
  "lahore-cabinet-mission": {
    id: "independence-source-lahore-cabinet-mission",
    title: "Statement by the Cabinet Mission, 16 May 1946",
    publisher: "UK Parliament, House of Lords Hansard",
    url: "https://api.parliament.uk/historic-hansard/lords/1946/may/16/india-statement-by-the-cabinet-mission",
  },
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
  vaikom: {
    id: "independence-source-vaikom",
    title: "Vaikom Municipality: history",
    url: "https://vaikommunicipality.lsgkerala.gov.in/en/history",
  },
  "vaikom-kerala-history": {
    id: "independence-source-vaikom-kerala-history",
    title: "Vaikkom Satyagraham",
    publisher: "Information and Public Relations Department, Government of Kerala",
    url: "https://prd.kerala.gov.in/sites/default/files/inline-files/VAIKKOM%20SATYAGRAHAM%20ENGLISH____________New.pdf",
  },
  "vaikom-scholarship": {
    id: "independence-source-vaikom-scholarship",
    title: "Gandhian Nonviolent Struggle and Untouchability in South India",
    publisher: "Mary Elizabeth King, Oxford University Press",
    url: "https://academic.oup.com/book/5656",
  },
  "vaikom-gandhi": {
    id: "independence-source-vaikom-gandhi",
    title: "Vaikom Satyagraha",
    publisher: "M. K. Gandhi, Young India, 1 May 1924, in the Collected Works",
    url: "https://www.gandhipedia150.in/static/data/highlighted_pdfs_output/satyagraha_volume23_book_382.pdf#page=5",
  },
  "vaikom-periyar": {
    id: "independence-source-vaikom-periyar",
    title: "Periyar and the Vaikom Satyagraha",
    publisher: "Cambridge Companion to Periyar",
    url: "https://www.cambridge.org/core/books/abs/cambridge-companion-to-periyar/periyar-and-the-vaikom-satyagraha/F80945D5236763E61A9047A9A842143D",
  },
  "vaikom-proclamation": {
    id: "independence-source-vaikom-proclamation",
    title: "Temple Entry Proclamation, 12 November 1936",
    publisher: "Travancore Devaswom Archives",
    url: "https://490kdbtemples.org/wp-content/uploads/2016/11/the-travancore-temple-entry-proclamation-12-11-1936.pdf#page=1",
  },
  kakori: {
    id: "independence-source-kakori",
    title: "The Statesman report on the Kakori train robbery, 11 August 1925",
    publisher: "The Statesman / Nehru Memorial Museum and Library / Partition Museum",
    url: "https://artsandculture.google.com/asset/newspaper-report-from-the-statesman-on-the-kakori-conspiracy-courtesy-nehru-memorial-museum-and-library/CgFh_mu4eTWzNA",
  },
  "kakori-court-history": {
    id: "independence-source-kakori-court-history",
    title: "History of the Court in Avadh from 1856",
    publisher: "H. K. Ghose, Allahabad High Court",
    url: "https://www.allahabadhighcourt.in/event/HistoryOfTheCourtInAvadhFrom1856HKGhose.html",
  },
  "kakori-trial-report": {
    id: "independence-source-kakori-trial-report",
    title: "The Kakori Conspiracy Case",
    publisher: "The Indian Quarterly Register, January–June 1927, vol. I",
    url: "https://archive.org/details/dli.csl.6274/page/n106/mode/1up",
  },
  "kakori-ashfaqulla": {
    id: "independence-source-kakori-ashfaqulla",
    title: "Dictionary of Martyrs: Ashfaqullah Khan and the supplementary case",
    publisher: "Indian Council of Historical Research / Ministry of Culture",
    url: "https://culture.gov.in/files/inline-documents/Martyrs_Vol_2_Part_I_06_03_2019_3.pdf#page=52",
  },
  "kakori-executions": {
    id: "independence-source-kakori-executions",
    title: "Hanged for Patriotism: The Kakori Martyrs",
    publisher: "National Book Trust, India",
    url: "https://www.nbtindia.gov.in/writereaddata/freebooks/pdf/Hanged%20for%20Petriotism.pdf#page=41",
  },
  "kakori-bismil-memoir": {
    id: "independence-source-kakori-bismil-memoir",
    title: "A Glimpse of My Life: Autobiography of the Indian Revolutionary Ram Prasad ‘Bismil’",
    publisher: "Translated by Awadhesh Tripathi, Vintage Books",
    url: "https://www.penguin.co.in/book/a-glimpse-of-my-life/",
  },
  mahad: {
    id: "independence-source-mahad",
    title: "Museums of India: Chavdar Tale Satyagraha",
    url: "https://museumsofindia.gov.in/repository/record/avm_pun-diorama-01-674",
  },
  "mahad-campaign": {
    id: "independence-source-mahad-campaign",
    title: "Mahad Satyagraha: Right to Access Public Water, 1927",
    publisher: "Supreme Court of India, centenary of Dr. B. R. Ambedkar’s enrolment as an advocate",
    url: "https://www.sci.gov.in/centenary-of-dr-b-r-ambedkars-enrolment-as-an-advocate/",
  },
  "mahad-chronicle": {
    id: "independence-source-mahad-chronicle",
    title: "Mahad Conference: report by The Bombay Chronicle",
    publisher: "Reprinted in Dr. Babasaheb Ambedkar: Writings and Speeches, vol. 17, part I",
    url: "https://www.mea.gov.in/Images/attach/amb/Volume_17_01.pdf#page=49",
  },
  "mahad-judgment": {
    id: "independence-source-mahad-judgment",
    title: "Narhari Damodar Vaidya v. Bhimrao Ramji Ambedkar, 17 March 1937",
    publisher: "Bombay High Court, Bombay Law Reporter, vol. XXXIX, pp. 1295–1299",
    url: "https://api.sci.gov.in/AMB/pdf/BLR%201937.pdf",
  },
  "mahad-more": {
    id: "independence-source-mahad-more",
    title: "Mahad: The Making of the First Dalit Revolt, with R. B. More’s account",
    publisher: "Anand Teltumbde, Routledge",
    url: "https://www.routledge.com/MAHAD-The-Making-of-the-First-Dalit-Revolt/Teltumbde/p/book/9781032364926",
  },
  "mahad-organising": {
    id: "independence-source-mahad-organising",
    title: "Caste Radicalism and the Making of a New Political Subject",
    publisher: "Anupama Rao, The Caste Question, University of California Press",
    url: "https://content.ucpress.edu/chapters/11115.ch01.pdf#page=40",
  },
  bardoli: {
    id: "independence-source-bardoli",
    title: "Hansard: No-Tax Campaign, Bardoli Taluki",
    publisher: "UK Parliament, House of Commons, 9 July 1928",
    url: "https://api.parliament.uk/historic-hansard/commons/1928/jul/09/no-tax-campaign-bardoli-taluki",
  },
  "bardoli-campaign": {
    id: "independence-source-bardoli-campaign",
    title: "The Story of Bardoli: the February resolution, women’s participation and settlement documents",
    publisher: "Mahadev Desai, Navajivan Publishing House, December 1957 reprint of the 1929 book",
    url: "https://commons.wikimedia.org/wiki/File:The_Story_of_Bardoli,_by_Mahadev_Desai,_Navajivan_Trust,_1929.pdf",
  },
  "bardoli-reassessment": {
    id: "independence-source-bardoli-reassessment",
    title: "Vallabhbhai Patel: His Role and Style in Indian Politics, 1928–1947",
    publisher: "Rani Dhavan Shankardass, SOAS, University of London",
    url: "https://eprints.soas.ac.uk/33867/1/11010657.pdf#page=89",
  },
  "bardoli-inquiry": {
    id: "independence-source-bardoli-inquiry",
    title: "Report of the Special Enquiry into the Second Revision Settlement of the Bardoli and Chorasi Talukas",
    publisher: "Bombay Government, 1929 / British Library, IOR/V/27/314/209",
    url: "https://searcharchives.bl.uk/catalog/040-000150668",
  },
  "bardoli-organisation": {
    id: "independence-source-bardoli-organisation",
    title: "Bardoli peasants campaign against the Government of Bombay, 1928",
    publisher: "Global Nonviolent Action Database, Swarthmore College",
    url: "https://nvdatabase.swarthmore.edu/content/bardoli-peasants-campaign-against-government-bombay-1928",
  },
  "nehru-report": {
    id: "independence-source-nehru-report",
    title: "CLPR Constitution of India: Nehru Report",
    url: "https://www.constitutionofindia.net/historical-constitution/nehru-report-motilal-nehru1928/",
  },
  "nehru-report-facsimile": {
    id: "independence-source-nehru-report-facsimile",
    title: "All Parties Conference 1928: Report of the Committee",
    publisher: "All India Congress Committee, Allahabad / Central Secretariat Library, AS-001020",
    url: "https://archive.org/details/dli.csl.6152",
  },
  "nehru-report-circular": {
    id: "independence-source-nehru-report-circular",
    title: "Circular to Political Organisations, 18 January 1928",
    publisher: "Jawaharlal Nehru / The Nehru Archive",
    url: "https://nehruarchive.in/documents/circular-to-political-organisations-18-january-1928-kzdd2",
  },
  "nehru-report-debate": {
    id: "independence-source-nehru-report-debate",
    title: "On Independence, 27 December 1928",
    publisher: "Jawaharlal Nehru / The Nehru Archive",
    url: "https://nehruarchive.in/documents/on-independence-27-december-1928-wd1vg",
  },
  "nehru-report-negotiations": {
    id: "independence-source-nehru-report-negotiations",
    title: "Constitutional Reforms 1921–1935",
    publisher: "Indira Gandhi National Open University",
    url: "https://egyankosh.ac.in/bitstream/123456789/62823/3/Block-6.pdf#page=8",
  },
  "purna-swaraj": {
    id: "independence-source-purna-swaraj",
    title: "CLPR Constitution of India: Declaration of Purna Swaraj",
    url: "https://www.constitutionofindia.net/historical-constitution/declaration-of-purna-swaraj-indian-national-congress-1930/",
  },
  "purna-swaraj-lahore": {
    id: "independence-source-purna-swaraj-lahore",
    title: "Concluding Address at the Lahore Congress, 1 January 1930",
    publisher: "Jawaharlal Nehru / The Nehru Archive",
    url: "https://nehruarchive.in/documents/concluding-address-1-january-1930-nxnod",
  },
  "purna-swaraj-pledge": {
    id: "independence-source-purna-swaraj-pledge",
    title: "The Independence Pledge, issued 17 January 1930",
    publisher: "Congress Working Committee / The Nehru Archive",
    url: "https://nehruarchive.in/documents/the-independence-pledge-17-january-1930-vy59j",
  },
  "purna-swaraj-circular": {
    id: "independence-source-purna-swaraj-circular",
    title: "Circular to Provincial Congress Committees, 17 January 1930",
    publisher: "Jawaharlal Nehru / The Nehru Archive",
    url: "https://nehruarchive.in/documents/circular-to-p-c-cs-17-january-1930-llnvk",
  },
  "purna-swaraj-young-india": {
    id: "independence-source-purna-swaraj-young-india",
    title: "Independence Day, Young India, 16 January 1930",
    publisher: "M. K. Gandhi, printed p. 20",
    url: "https://commons.wikimedia.org/wiki/File:Gandhi_-_Young_India,_v._12,_1930.pdf?page=28",
  },
  "purna-swaraj-observance": {
    id: "independence-source-purna-swaraj-observance",
    title: "The Independence Day Celebration, The Indian Annual Register",
    publisher: "Central Secretariat Library, January–June 1930, printed p. 23",
    url: "https://ocrdigitalfile.nvli.in/cslrepository/3902/RB491-ocr.pdf#page=24",
  },
  "purna-swaraj-constitution": {
    id: "independence-source-purna-swaraj-constitution",
    title: "Article 394: commencement of the Constitution",
    publisher: "Constitution of India, original manuscript via CLPR",
    url: "https://www.constitutionofindia.net/wp-content/uploads/2023/03/Original-Manuscript-of-the-Constitution-of-India_New1.pdf#page=187",
  },
  vedaranyam: {
    id: "independence-source-vedaranyam",
    title: "Ministry of Culture: Vedaranyam March",
    url: "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?8219=",
  },
  "vedaranyam-tamil": {
    id: "independence-source-vedaranyam-tamil",
    title: "The Vedaranyam Salt Satyagraha",
    publisher: "Tamil Nadu Textbook and Educational Services Corporation",
    url: "https://www.textbookcorp.tn.gov.in/Books/12/Std12-Hist-EM.pdf#page=135",
  },
  "vedaranyam-history": {
    id: "independence-source-vedaranyam-history",
    title: "Vedaranyam Salt Satyagraha",
    publisher: "South Indian History Congress",
    url: "https://journal.southindianhistorycongress.org/journals/articles/2016/SIHC_2016_V36_066.pdf#page=5",
  },
  "vedaranyam-press": {
    id: "independence-source-vedaranyam-press",
    title: "The National Tamil Press on Salt Satyagraha at Vedaranyam, 1930–1931",
    publisher: "V. Venkatraman, Research Journal of Humanities and Social Sciences",
    url: "https://rjhssonline.com/AbstractView.aspx?PID=2021-12-1-8",
  },
  chittagong: {
    id: "independence-source-chittagong",
    title: "Ministry of Culture: Chittagong armoury raid",
    url: "https://cmsadmin.amritmahotsav.nic.in/district-reopsitory-detail.htm?2556=",
  },
  "chittagong-martyrs": {
    id: "independence-source-chittagong-martyrs",
    title: "Surjya Sen, Dictionary of Martyrs, vol. 4",
    publisher: "Ministry of Culture and Indian Council of Historical Research",
    url: "https://www.culture.gov.in/files/publications_documents/Martyrs_Vol_4_06_03_2019_6.pdf#page=431",
  },
  "chittagong-context": {
    id: "independence-source-chittagong-context",
    title: "Nationalism: The Later War Years – II",
    publisher: "Indira Gandhi National Open University",
    url: "https://egyankosh.ac.in/bitstream/123456789/20043/3/Unit-24.pdf#page=8",
  },
  "chittagong-kalpana": {
    id: "independence-source-chittagong-kalpana",
    title: "Datta, Kalpana",
    publisher: "Banglapedia, Asiatic Society of Bangladesh",
    url: "https://en.banglapedia.org/index.php?title=Datta,_Kalpana",
  },
  "chittagong-pritilata": {
    id: "independence-source-chittagong-pritilata",
    title: "Waddedar, Pritilata",
    publisher: "Banglapedia, Asiatic Society of Bangladesh",
    url: "https://en.banglapedia.org/index.php?title=Waddedar,_Pritilata",
  },
  "bhagat-singh": {
    id: "independence-source-bhagat-singh",
    title: "Ministry of Culture: Dictionary of Martyrs, volume I part II",
    url: "https://culture.gov.in/files/inline-documents/Martyrs_Vol_1_Part_II_06_03_2019.pdf",
  },
  "bhagat-singh-case": {
    id: "independence-source-bhagat-singh-case",
    title: "Lahore Conspiracy Case collection",
    publisher: "Prime Ministers’ Museum and Library manuscript finding aid",
    url: "https://pmml.nic.in/downloadNmmlManuscripts#page=69",
  },
  "bhagat-singh-tribune": {
    id: "independence-source-bhagat-singh-tribune",
    title: "From The Tribune archives: Bhagat Singh, Rajguru and Sukhdev executed",
    publisher: "The Tribune, Lahore front page of 25 March 1931",
    url: "https://www.tribuneindia.com/news/archive/nation/from-the-tribune-archives-bhagat-singh-rajguru-and-sukhdev-executed-212278/",
  },
  "bhagat-singh-writings": {
    id: "independence-source-bhagat-singh-writings",
    title: "To Young Political Workers, 2 February 1931",
    publisher: "Bhagat Singh / Marxists Internet Archive transcription",
    url: "https://www.marxists.org/archive/bhagat-singh/1931/02/02.htm",
  },
  "bhagat-singh-memorial": {
    id: "independence-source-bhagat-singh-memorial",
    title: "The National Martyrs Memorial, Hussainiwala Border",
    publisher: "District Ferozepur, Government of Punjab",
    url: "https://ferozepur.nic.in/tourist-place/the-national-martyrs-memorial-hussainiwala-border/",
  },
  karachi: {
    id: "independence-source-karachi",
    title: "CLPR Constitution of India: Karachi Resolution",
    url: "https://www.constitutionofindia.net/historical-constitution/karachi-resolution-1931-jawaharlal-nehru/",
  },
  "karachi-march-text": {
    id: "independence-source-karachi-march-text",
    title: "Resolution on Fundamental Rights, 31 March 1931",
    publisher: "Indian National Congress / The Nehru Archive",
    url: "https://nehruarchive.in/documents/resolution-on-fundamental-rights-31-march-1931-llwk7",
  },
  "karachi-gandhi-speech": {
    id: "independence-source-karachi-gandhi-speech",
    title: "Gandhi’s speech moving the resolution on fundamental rights",
    publisher: "The Collected Works of Mahatma Gandhi / Gandhipedia",
    url: "https://www.gandhipedia150.in/static/data/highlighted_pdfs_output/Round%20Table%20Conference_volume45_book_415.pdf#page=1",
  },
  "karachi-session": {
    id: "independence-source-karachi-session",
    title: "Synopsis of the 45th Congress session at Karachi",
    publisher: "Indian National Congress, Congress Sandesh",
    url: "https://cftest.inc.in/congress-sandesh/archives/synopsis-of-plenary-sessions-from-1885-to-2018",
  },
  "karachi-revision": {
    id: "independence-source-karachi-revision",
    title: "Fundamental Rights and Economic Programme, as revised in August 1931",
    publisher: "National Planning Committee report, appendix / Hansraj College",
    url: "https://www.hansrajcollege.ac.in/hCPanel/uploads/elearning/elearning_document/National_Planning_Committee_Report.pdf#page=7",
  },
  "karachi-gazette": {
    id: "independence-source-karachi-gazette",
    title: "The Constitution of India as published on 26 November 1949",
    publisher: "Gazette of India Extraordinary / Internet Archive",
    url: "https://archive.org/details/TheConstitutionOfIndia1949",
  },
  "khudai-khidmatgar": {
    id: "independence-source-khudai-khidmatgar",
    title: "Nehru Archive: Message to the Khudai Khidmatgars",
    url: "https://nehruarchive.in/documents/message-to-the-khudai-khidmatgars-12-august-1931-9pvzk",
  },
  "khudai-frontier-congress": {
    id: "independence-source-khudai-frontier-congress",
    title: "Nehru to Mahatma Gandhi, 1 October 1931",
    publisher: "The Nehru Archive",
    url: "https://nehruarchive.in/documents/to-mahatma-gandhi-1-october-1931-pk4py",
  },
  "khudai-nonviolence": {
    id: "independence-source-khudai-nonviolence",
    title: "History Writing of the Pashtun Nonviolent Movement",
    publisher: "Sruti Bala, Peace & Change / University of Amsterdam repository",
    url: "https://pure.uva.nl/ws/files/1218911/121307_Bala_KK_Peace_Change_2013_publishedversion.pdf",
  },
  "khudai-oral-history": {
    id: "independence-source-khudai-oral-history",
    title: "The Pathan Unarmed: Opposition and Memory in the North West Frontier",
    publisher: "Mukulika Banerjee, Oxford University Press",
    url: "https://oup.com.pk/academic-generalbooks/the-pathan-unarmed.html",
  },
  "khudai-peshawar": {
    id: "independence-source-khudai-peshawar",
    title: "Qissa Khwani Bazaar and the Civil Disobedience movement in Peshawar",
    publisher: "Government of India, Ministry of Home Affairs",
    url: "https://www.mha.gov.in/sites/default/files/MovementSSSPensionSch_170415.pdf#page=22",
  },
  "khudai-utmanzai-photo": {
    id: "independence-source-khudai-utmanzai-photo",
    title: "Abdul Ghaffar Khan with Khudai Khidmatgar volunteers from Utmanzai, c. 1930",
    publisher: "British Library, Isemonger Collection, Photo 534(60), catalogue only",
    url: "https://searcharchives.bl.uk/catalog/040-003098704",
  },
  "round-table": {
    id: "independence-source-round-table",
    title: "Library of Congress: Gandhi arrives in England",
    url: "https://www.loc.gov/item/95510099/",
  },
  "round-table-sessions": {
    id: "independence-source-round-table-sessions",
    title: "Round Table Conferences, 1930–1932",
    publisher: "South Asian Britain: Connecting Histories",
    url: "https://southasianbritain.org/events/round-table-conferences-1930-1932/",
  },
  "round-table-second-session": {
    id: "independence-source-round-table-second-session",
    title: "Day-by-day chronology of the Second Round Table Conference",
    publisher: "University of Nottingham, Conferencing the International",
    url: "https://www.nottingham.ac.uk/research/groups/conferencing-the-international/timeline/rtc2.aspx",
  },
  "round-table-official-papers": {
    id: "independence-source-round-table-official-papers",
    title: "Official proceedings from all three sessions and the Joint Select Committee",
    publisher: "University of Nottingham, Conferencing the International",
    url: "https://www.nottingham.ac.uk/research/groups/conferencing-the-international/representations/official-documents.aspx",
  },
  "round-table-ambedkar-safeguards": {
    id: "independence-source-round-table-ambedkar-safeguards",
    title: "Ambedkar and Srinivasan’s first memorandum on political safeguards, 1930",
    publisher: "Centre for Law and Policy Research, Constitution of India",
    url: "https://www.constitutionofindia.net/historical-constitution/a-scheme-of-political-safeguards-for-the-protection-of-the-depressed-classes-in-the-future-constitution-of-a-self-governing-india-a-memorandum-by-dr-ambedkar-and-rao-bahadur-r-srinivasan-1930/",
  },
  "round-table-federal-outcome": {
    id: "independence-source-round-table-federal-outcome",
    title: "The federal scheme under the Government of India Act of 1935",
    publisher: "Rajya Sabha Secretariat, Rajya Sabha at Work, chapter 1",
    url: "https://cms.rajyasabha.nic.in/UploadedFiles/Procedure/RajyaSabhaAtWork/English/1-20/CHAPTER1.pdf#page=1",
  },
  "poona-pact": {
    id: "independence-source-poona-pact",
    title: "CLPR Constitution of India: Poona Pact",
    url: "https://www.constitutionofindia.net/historical-constitution/poona-pact-1932-b-r-ambedkar-and-m-k-gandhi/",
  },
  "poona-pact-register": {
    id: "independence-source-poona-pact-register",
    title: "Poona agreement, confirmation and British acceptance, September 1932",
    publisher: "The Indian Annual Register, July–December 1932, vol. II, pp. 252–255",
    url: "https://archive.org/details/HindSwaraj.iar.10973.17795",
  },
  "poona-pact-representation": {
    id: "independence-source-poona-pact-representation",
    title: "The Poona Pact, Indian National Congress and the representation of Dalits in colonial India",
    publisher: "International Journal of Asian Studies, Cambridge University Press",
    url: "https://www.cambridge.org/core/journals/international-journal-of-asian-studies/article/poona-pact-indian-national-congress-and-the-descriptive-and-substantive-representation-of-dalits-in-colonial-india/C0A2334CEAF6C10CEDE652CA240663E3",
  },
  "poona-pact-museum": {
    id: "independence-source-poona-pact-museum",
    title: "Photograph of the negotiators at Yerwada, 24 September 1932",
    publisher: "Museums of India, item P0019-441",
    url: "https://museumsofindia.gov.in/repository/record/avm_pun-P0019-441",
  },
  "poona-pact-correspondence": {
    id: "independence-source-poona-pact-correspondence",
    title: "Poona Pact and correspondence with Gandhi and Ambedkar",
    publisher: "British Library, India Office Records, IOR/L/PO/6/77",
    url: "https://searcharchives.bl.uk/catalog/040-000117095",
  },
  gaidinliu: {
    id: "independence-source-gaidinliu",
    title: "Nehru Archive: Rani Gaidinliu",
    url: "https://nehruarchive.in/people/rani-gaidinliu",
  },
  "gaidinliu-museum": {
    id: "independence-source-gaidinliu-museum",
    title: "Afterlives of Captured Objects: the Gaidinliu Collection",
    publisher: "Pitt Rivers Museum, University of Oxford",
    url: "https://www.prm.ox.ac.uk/event/afterlives-of-captured-objects",
  },
  "gaidinliu-notebooks": {
    id: "independence-source-gaidinliu-notebooks",
    title: "Lines that speak: The Gaidinliu notebooks as language, prophecy, and textuality",
    publisher: "Arkotong Longkumer, HAU: Journal of Ethnographic Theory, 6(2), pp. 123–147",
    url: "https://www.research.ed.ac.uk/en/publications/lines-that-speak-the-gaidinliu-notebooks-as-language-prophecy-and/",
  },
  "gaidinliu-nehru-public-1937": {
    id: "independence-source-gaidinliu-nehru-public-1937",
    title: "In the Surma Valley, 9 December 1937",
    publisher: "The Nehru Archive",
    url: "https://nehruarchive.in/documents/in-the-surma-valley-9-december-1937-j99525",
  },
  "gaidinliu-bardoloi-1939": {
    id: "independence-source-gaidinliu-bardoloi-1939",
    title: "Nehru to Gopi Nath Bardoloi, 18 April 1939",
    publisher: "The Nehru Archive",
    url: "https://nehruarchive.in/documents/to-gopi-nath-bardoloi-18-april-1939-kzoexq",
  },
  "gaidinliu-hydari-1947": {
    id: "independence-source-gaidinliu-hydari-1947",
    title: "Nehru to Akbar Hydari, 6 June 1947",
    publisher: "The Nehru Archive",
    url: "https://nehruarchive.in/documents/to-akbar-hydari-6-june-1947-3nq6d6",
  },
  "gaidinliu-biography": {
    id: "independence-source-gaidinliu-biography",
    title: "Background note on Rani Gaidinliu",
    publisher: "Ministry of Culture, Press Information Bureau",
    url: "https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=126289",
  },
  "gaidinliu-sentencing": {
    id: "independence-source-gaidinliu-sentencing",
    title: "Rani Gaidinliu: Daughter of the Hills",
    publisher: "Employment News, Government of India",
    url: "https://employmentnews.gov.in/VOL.%2028%20Rani%20Gaidinliu-%20Daughter%20of%20the%20Hills.pdf#page=2",
  },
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

const vaikom: IndependenceRecord = {
  id: "freedom-vaikom",
  start: 1924,
  end: 1925,
  exact: true,
  title: "Vaikom: freedom of movement and caste exclusion",
  region: "Vaikom, Travancore",
  people: [
    "T. K. Madhavan",
    "K. Kelappan",
    "K. P. Kesava Menon",
    "George Joseph",
    "E. V. Ramasamy (Periyar)",
    "Mahatma Gandhi",
  ],
  civilization: "Travancore social movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 30 March 1924, Kunjappi, Bahuleyan and Govinda Panicker approached a road near Vaikom’s Shiva temple that caste rules barred some people from using. Police arrested the three volunteers, and successive groups continued the nonviolent protest.",
  background:
    "T. K. Madhavan helped bring the issue before Congress at Kakinada in 1923. The Kerala Congress anti-untouchability committee then organised the Vaikom campaign. Local organisers sustained the protest through arrests and restrictions. E. V. Ramasamy, later known as Periyar, joined from the Madras Presidency, and Akali Sikh volunteers from Punjab ran a community kitchen. In November 1924 a march of caste-Hindu supporters also brought a petition to the Regent Maharani.",
  consequence:
    "Gandhi visited Vaikom in March 1925 and held talks with campaigners, officials and defenders of the restrictions. The campaign ended on 23 November after a compromise opened approaches on three sides while restrictions remained near the eastern approach. Travancore’s separate Temple Entry Proclamation of 12 November 1936 opened state-controlled temples to Hindus previously excluded by caste.",
  evidence:
    "The Malayalam map places Vaikom in the Kottayam division. The photographs record different participants and moments, including Akali volunteers and Gandhi’s later visit to Cochin. The 24 April Young India page quotes a letter from K. P. Kesava Menon in jail and shows how Gandhi argued for petitioning alongside protest. Mary Elizabeth King compares the negotiations and the limits of the settlement.",
  significance:
    "Vaikom made freedom to use public roads a concrete civil-rights demand against caste exclusion. Compare it with the later Mahad campaign, which challenged barriers to public water.",
  limits:
    "The settlement concerned routes around one temple. Access to the shrine itself and the broader abolition of caste discrimination were separate questions. The 1924 map shows the region at division scale, so it cannot identify which temple lanes were restricted.",
  scope:
    "The organised protest ran from 30 March 1924 to 23 November 1925. The 1936 proclamation belongs to the later history of temple entry.",
  sources: [
    "vaikom",
    "vaikom-kerala-history",
    "vaikom-scholarship",
    "vaikom-gandhi",
    "vaikom-periyar",
    "vaikom-proclamation",
  ],
  locator:
    "Vaikkom Satyagraham, campaign chronology and settlement. King, chapters 3–5. Young India, 24 April and 1 May 1924. Temple Entry Proclamation, 12 November 1936.",
  related: ["freedom-mahad"],
  image:
    "A reuse-cleared 1925 Travancore road-opening order, or the Vaikom Satyagraha Ashram’s 23 November 1925 statement ending the protest. Include the archive reference, original date, a Malayalam transcription if applicable and a checked translation.",
};

const kakori: IndependenceRecord = {
  id: "freedom-kakori",
  start: 1925,
  exact: true,
  title: "Kakori: revolutionary action and prosecution",
  region: "Near Lucknow",
  people: ["Ram Prasad Bismil", "Ashfaqulla Khan", "Rajendra Nath Lahiri", "Roshan Singh"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 9 August 1925, members of the Hindustan Republican Association seized government money from a passenger train near Kakori to fund their revolutionary organisation. A passenger, Ahmad Ali, was shot and killed.",
  background:
    "The Hindustan Republican Association advocated a republic independent of British rule. The subsequent investigation reached beyond the people on the train. Prosecutors brought conspiracy charges that covered several incidents, including a separate robbery at Bamrauli in 1924.",
  consequence:
    "The principal Lucknow judgment was delivered on 6 April 1927. Ashfaqulla Khan was sentenced in a supplementary trial. Rajendra Nath Lahiri was executed on 17 December 1927. Ram Prasad Bismil, Ashfaqulla Khan and Roshan Singh were executed on 19 December. Other defendants received prison sentences or were acquitted.",
  evidence:
    "The Statesman reported the death and robbery two days after the incident. The Indian Quarterly Register later described the principal verdict and the scope of the prosecution. Bismil’s prison autobiography gives a participant’s account of the revolutionary movement and his own imprisonment.",
  significance:
    "The Kakori case shows how a revolutionary group sought funds and how the colonial government used a wider conspiracy prosecution in response. The four executions became a lasting focus of public remembrance.",
  limits:
    "Early news reports reflect what editors knew when they went to press. Later memorials group four men executed in the wider case. Individual findings differed, and Roshan Singh’s conviction included the Bamrauli robbery.",
  scope:
    "The timeline anchors the train robbery on 9 August 1925. The principal and supplementary proceedings and the executions belong to 1927.",
  sources: [
    "kakori",
    "kakori-court-history",
    "kakori-trial-report",
    "kakori-ashfaqulla",
    "kakori-executions",
    "kakori-bismil-memoir",
  ],
  locator:
    "The Statesman, 11 August 1925. The Indian Quarterly Register, vol. I, pp. 95–96. Dictionary of Martyrs, vol. 2, part I, entry for Ashfaqullah Khan.",
  related: ["freedom-bhagat-singh"],
  image:
    "A reuse-cleared scan of the original 1927 Sessions judgment, supplementary verdict or Oudh Chief Court appeal. Include the court, date, archive reference and page locator.",
};

const mahad: IndependenceRecord = {
  id: "freedom-mahad",
  start: 1927,
  exact: true,
  title: "Mahad: equal access to public water",
  region: "Mahad, Maharashtra",
  people: ["B. R. Ambedkar", "R. B. More", "Surendranath Tipnis", "S. K. Bole"],
  civilization: "Dalit rights and representation",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 20 March 1927, B. R. Ambedkar and other participants at a conference in Mahad went to Chavdar Tank and drank its water. Their action asserted the right of Dalits to use a public water source from which they had been excluded.",
  background:
    "S. K. Bole’s 1923 resolution in the Bombay Legislative Council called for access to public facilities. Mahad Municipality adopted an opening resolution in 1924. Local caste opposition kept access restricted in practice. R. B. More helped organise the Kolaba district conference on 19–20 March 1927, with support from local allies including Surendranath Tipnis.",
  consequence:
    "Dalit participants faced attacks after the March action. The municipality withdrew its opening resolution in August 1927. In December an interim injunction prevented a second visit to the tank. The conference went ahead, and participants burned a copy of the Manusmriti in protest against caste hierarchy. On 17 March 1937, the Bombay High Court dismissed the appeal seeking to exclude Dalits from the tank, finding that the claimed longstanding custom had not been proved.",
  evidence:
    "The Bombay Chronicle reported the March conference. The reception committee portrait and a Marathi flyer for the December mobilisation show the people and practical work behind the two gatherings. The Bombay High Court judgment records how judges assessed the claim to exclusive access.",
  significance:
    "Mahad turned access to public water into a demand for civic equality, backed by Dalit-led organisation. Vaikom offers a comparison in access to public roads, while the later Poona Pact concerns political representation.",
  limits:
    "The 1937 ruling was specific to the claim to exclude people from Chavdar Tank. Read the 1927 sources for the campaign, the 2017 photograph for the site and the relief for later public memory.",
  scope:
    "The timeline anchors the water action on 20 March 1927. The second conference followed in December 1927 and the High Court appeal ended on 17 March 1937.",
  sources: ["mahad", "mahad-campaign", "mahad-chronicle", "mahad-judgment", "mahad-more", "mahad-organising"],
  locator:
    "Writings and Speeches, vol. 17, part I, Mahad Satyagraha. Rao, chapter 1, figure 4. Bombay Law Reporter, vol. XXXIX, pp. 1295–1299.",
  related: ["freedom-vaikom", "freedom-poona-pact"],
  image:
    "A reuse-cleared facsimile of the 1924 Mahad municipal resolution, its 4 August 1927 revocation, or the December 1927 interim injunction. Include the archive reference, date and a checked transcription or translation.",
};

const bardoli: IndependenceRecord = {
  id: "freedom-bardoli",
  start: 1928,
  exact: true,
  title: "Bardoli: organised refusal of increased revenue",
  region: "Bardoli, Gujarat",
  people: ["Vallabhbhai Patel", "Kalyanji Mehta", "Kunverji Mehta", "Mithuben Petit", "Mahadev Desai"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 12 February 1928, a conference of Bardoli cultivators resolved to refuse the revised land-revenue assessment until the government accepted payment at the previous rates or agreed to an impartial inquiry. Vallabhbhai Patel led the campaign at the cultivators’ invitation.",
  background:
    "The Bombay government had raised the total assessment for Bardoli taluka by about 22 percent in 1927. The increase varied by village. Local organisers including Kalyanji and Kunverji Mehta helped build support after petitions failed. Volunteer camps and a daily bulletin linked the villages, and women took part in meetings and campaign work. Mithuben Petit supported organising among women. Officials seized property and forfeited land to enforce payment.",
  consequence:
    "The August 1928 settlement opened the way for the release of prisoners and the return of forfeited land. The Bombay government formally instituted an inquiry on 18 October. In 1929, R. S. Broomfield and R. M. Maxwell recommended a net increase of about 6 percent over the old Bardoli assessment. The neighbouring Chorasi taluka had a separate calculation.",
  evidence:
    "Mahadev Desai reproduces the February resolution and the August settlement correspondence and describes how women participated. His account gives the campaign’s perspective. The July Hansard debate gives the administration’s defence of its assessment and collection policy. The 1929 inquiry findings belong to the later reassessment.",
  significance:
    "Village organisation sustained the refusal long enough to secure a review of the assessment. Kheda offers a comparison with an earlier campaign focused on suspending collection after crop losses.",
  limits:
    "The percentages refer to aggregate assessments. Changes varied with village classification and land type, and cultivators, landholders and agricultural labourers had different stakes in the dispute.",
  scope:
    "The timeline anchors the February–August 1928 campaign. The 1927 assessment and the 1929 inquiry frame the dispute and its outcome.",
  sources: ["bardoli", "bardoli-campaign", "bardoli-reassessment", "bardoli-inquiry", "bardoli-organisation"],
  locator:
    "Desai, December 1957 reprint, pp. 36, 138, 219 and 230–232. Hansard, 9 July 1928, cols. 1822–1825. Broomfield–Maxwell inquiry, 1929.",
  related: ["freedom-kheda"],
  image:
    "A reuse-cleared individual assessment or forfeiture notice from a named Bardoli village, or a dated issue of the Satyagraha Patrika. Include the archive reference, date, village or issue number and a checked transcription or translation.",
};

const nehruReport: IndependenceRecord = {
  id: "freedom-nehru-report",
  start: 1928,
  exact: true,
  title: "Nehru Report: drafting a constitutional alternative",
  region: "All-Parties Conference",
  people: ["Motilal Nehru", "M. A. Ansari", "Jawaharlal Nehru", "Muhammad Ali Jinnah"],
  civilization: "Indian freedom movements",
  theme: "Government",
  diagram: "oral",
  description:
    "In 1928, a committee chaired by Motilal Nehru proposed a constitution for a self-governing Indian dominion. It set out fundamental rights and a two-chamber parliament, with voting in lower-house elections open to people of either sex aged 21 or older, subject to legal disqualifications.",
  background:
    "As political organisations organised a boycott of the Simon Commission, the All-Parties Conference pursued an Indian-authored constitutional proposal. The conference appointed its drafting committee at Bombay on 19 May. The committee sent its report to conference president M. A. Ansari in August, and delegates discussed it at Lucknow later that month.",
  consequence:
    "At the December All-Parties Convention in Calcutta, Muhammad Ali Jinnah pressed for one-third Muslim representation in the central legislature and for powers left unassigned by the constitution to belong to the provinces. At the separate Calcutta Congress session, Jawaharlal Nehru argued for complete independence. Congress gave Britain until the end of 1929 to accept the report’s constitutional scheme. The report remained a proposal.",
  evidence:
    "Read the 1928 committee report for its proposed guarantees, including freedom of conscience, expression and peaceful assembly, and equality before the law. Then compare its separate recommendations on joint electorates and reserved seats. The December speeches and amendments show which parts of the plan remained disputed.",
  significance:
    "The report put concrete choices about rights, voting and the division of power into a draft Indians could debate. The following year’s demand for complete independence shifted the focus to where sovereignty should lie.",
  limits:
    "The committee’s proposals were one position in a wider negotiation. The draft constitution, the recommendations on representation and the amendments argued at Calcutta each record a different stage of that process.",
  scope:
    "1928 dates the committee report and the debates it prompted that year. The December Congress session and the All-Parties Convention were separate proceedings.",
  sources: ["nehru-report", "nehru-report-facsimile", "nehru-report-circular", "nehru-report-debate", "nehru-report-negotiations"],
  locator:
    "Central Secretariat Library copy, cover, letter to M. A. Ansari, and printed pp. 101–104 and 123. The Nehru Archive, 18 January and 27 December 1928.",
  related: ["freedom-lucknow", "freedom-purna-swaraj"],
  image:
    "A reuse-cleared page of the committee’s draft on rights or representation, or a page from the December 1928 Calcutta All-Parties Convention proceedings showing the proposed amendments. Include the archive reference, date, page and reuse terms.",
};

const purnaSwaraj: IndependenceRecord = {
  id: "freedom-purna-swaraj",
  start: 1929,
  end: 1930,
  exact: true,
  title: "Purna Swaraj: the demand for complete independence",
  region: "Lahore and across India",
  people: ["Jawaharlal Nehru", "Mahatma Gandhi"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "At its December 1929 session in Lahore, the Indian National Congress, presided over by Jawaharlal Nehru, adopted complete independence as its goal. The Congress Working Committee then called for people to affirm a public independence pledge on 26 January 1930.",
  background:
    "The 1928 Nehru Report had proposed self-government within the British Commonwealth. Viceroy Lord Irwin raised dominion status as an eventual goal in 1929. With no agreement on granting it, Congress committed to complete independence at Lahore, called on its members to withdraw from colonial legislatures and authorised preparations for civil disobedience.",
  consequence:
    "Congress sought to turn its resolution into a commitment people could make at public meetings. The January observance preceded the Salt Satyagraha that began in March 1930. Independent India later chose 26 January 1950 for the main provisions of its Constitution to take effect, honouring the date of the pledge.",
  evidence:
    "A January circular asked provincial Congress committees to organise meetings for the pledge. Gandhi’s instructions in Young India suggested flag hoisting, house-to-house visits and local leaflets. The pledge linked independence to grievances over land revenue, the salt tax and the decline of village industries, and called for nonviolent civil disobedience.",
  significance:
    "Reading and affirming a common pledge gave towns and villages a way to take part in Congress’s demand for complete independence before the civil disobedience campaign began.",
  limits:
    "Congress accounts report meetings across India from the organisers’ perspective. Local accounts are needed to assess participation in each place. The pledge expressed a political goal. The transfer of power followed in August 1947, and the Constitution came into force in January 1950.",
  scope:
    "The event spans the December 1929 Lahore decision and the public observance on 26 January 1930.",
  sources: [
    "purna-swaraj",
    "purna-swaraj-lahore",
    "purna-swaraj-pledge",
    "purna-swaraj-circular",
    "purna-swaraj-young-india",
    "purna-swaraj-observance",
    "purna-swaraj-constitution",
  ],
  locator:
    "Nehru’s Lahore closing address, 1 January 1930. Young India, 16 January, p. 20. Congress pledge and circular, 17 January. Indian Annual Register, January–June 1930, p. 23. Constitution, Article 394.",
  related: ["freedom-nehru-report", "colonial-salt-1930", "colonial-independence-1947"],
  image:
    "A reuse-cleared local-language pledge leaflet distributed for 26 January 1930, or a documented photograph of that day’s public reading. Include the locality, language, issuing body or photographer, archive reference and reuse terms.",
};

const vedaranyam: IndependenceRecord = {
  id: "freedom-vedaranyam",
  start: 1930,
  exact: true,
  title: "Vedaranyam: salt resistance on the Tamil coast",
  region: "Tiruchirappalli to Vedaranyam",
  people: ["C. Rajagopalachari", "Sardar Vedaratnam", "T. S. S. Rajan", "Rukmini Lakshmipathi"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "C. Rajagopalachari led a salt march from Tiruchirappalli on 13 April 1930. Volunteers reached Vedaranyam on 28 April, and Rajagopalachari challenged the salt law at the coastal salt swamp on 30 April.",
  background:
    "The volunteers started from T. S. S. Rajan’s house. Local residents in the Cauvery delta helped sustain the march with food and shelter, even after the Thanjavur collector warned against assisting the volunteers. Sardar Vedaratnam helped organise the campaign at Vedaranyam.",
  consequence:
    "The authorities arrested Rajagopalachari. Other volunteers continued to challenge the salt law. Rukmini Lakshmipathi participated in the campaign and was imprisoned.",
  evidence:
    "Compare the march photograph with Tamil press coverage and regional histories. The 1911 Andhra Patrika portrait introduces Lakshmipathi before her campaigning years. The later images show public commemoration and the coast’s salt-producing landscape.",
  significance:
    "Organisers took a national protest into a Tamil-speaking region through local Congress networks, village hospitality and a coastal site where salt could be collected.",
  limits:
    "Sources differ on the precise late-April sequence. The 30 April breach follows the Tamil Nadu textbook and South Indian History Congress account. Modern salt pans provide geographical context for the region.",
  scope: "April 1930 dates the march and the challenge to the salt law at Vedaranyam.",
  sources: ["vedaranyam", "vedaranyam-tamil", "vedaranyam-history", "vedaranyam-press"],
  locator:
    "Tamil Nadu history textbook, p. 127. South Indian History Congress, Vedaranyam Salt Satyagraha, PDF p. 5. Venkatraman, pp. 43–47.",
  related: ["colonial-salt-1930"],
  image:
    "A reuse-cleared Vedaranyam salt-law prosecution record or a dated Tamil-language circular from the march. Include its archive reference, date, locality and a checked transcription or translation.",
};

const chittagong: IndependenceRecord = {
  id: "freedom-chittagong",
  start: 1930,
  exact: true,
  title: "Chittagong: an armed challenge to colonial authority",
  region: "Chittagong, then Bengal",
  people: ["Surya Sen", "Kalpana Datta", "Pritilata Waddedar"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 18 April 1930, a revolutionary group led by Surya Sen attacked colonial armouries at Chittagong. Fighting with government forces at Jalalabad Hill followed on 22 April.",
  background:
    "Surya Sen was a teacher and organiser in the Bengal Presidency. His group pursued armed resistance while other independence campaigns were mobilising through nonviolent civil disobedience.",
  consequence:
    "Some members of the group remained underground. Pritilata Waddedar and Kalpana Datta became associated with the subsequent movement. The Pahartali European Club attack took place in 1932. Colonial authorities arrested Sen and Datta in 1933. Sen was executed in 1934, and Datta received a sentence of transportation for life.",
  evidence:
    "The surviving portraits identify people associated with the movement. The July 1932 Bengal police notice records the authorities’ search for Waddedar. Compare the police description with Banglapedia’s biographical accounts to distinguish surveillance from later historical interpretation.",
  significance:
    "The episode shows how revolutionary networks and mass civil disobedience coexisted within the wider struggle against British rule.",
  limits:
    "The gallery material covers individuals and later surveillance. The 18 April raid, the fighting at Jalalabad and the 1932 events belong to separate moments.",
  scope: "18 April 1930 anchors the event in Chittagong, now Chattogram, Bangladesh. Later events provide context.",
  sources: ["chittagong", "chittagong-martyrs", "chittagong-context", "chittagong-kalpana", "chittagong-pritilata"],
  locator:
    "Dictionary of Martyrs, vol. 4, p. 414. IGNOU, Unit 24, PDF p. 8. Banglapedia entries on Kalpana Datta and Pritilata Waddedar.",
  related: ["colonial-salt-1930", "freedom-bhagat-singh"],
  image:
    "A reuse-cleared contemporary April 1930 newspaper report or an archive-catalogued photograph of the Chittagong group, with a date and identification of the people or place shown.",
};

const bhagatSingh: IndependenceRecord = {
  id: "freedom-bhagat-singh",
  start: 1931,
  exact: true,
  title: "Bhagat Singh, Rajguru and Sukhdev: execution and remembrance",
  region: "Lahore",
  people: ["Bhagat Singh", "Shivaram Rajguru", "Sukhdev Thapar"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "Colonial authorities executed Bhagat Singh, Shivaram Rajguru and Sukhdev Thapar at Lahore Central Jail on 23 March 1931 after convictions in the Lahore Conspiracy Case.",
  background:
    "The case concerned revolutionary activity including the killing of police officer J. P. Saunders in Lahore in 1928. An ordinance established a special tribunal in 1930. The tribunal returned its judgment in October and the petition for leave to appeal failed.",
  consequence:
    "The Tribune’s Lahore edition of 25 March 1931 named all three men in its front-page headline. The National Martyrs Memorial at Hussainiwala commemorates them together, and the anniversary is observed as Shaheedi Diwas.",
  evidence:
    "Read the newspaper for what was reported shortly after the execution. Compare the press account with the legal records listed by the Prime Ministers’ Museum and Library and with Bhagat Singh’s own writing. His February 1931 address discussed workers, peasants and social change.",
  significance:
    "Public remembrance kept the three names together. The court record and political writings help readers examine the prosecution and the ideas that animated the movement.",
  limits:
    "The 1929 portrait shows Bhagat Singh alone. The newspaper reports the executions from the press’s perspective. The Hussainiwala statues record later commemoration.",
  scope: "23 March 1931 dates the executions. Earlier proceedings and later commemoration provide context.",
  sources: ["bhagat-singh", "bhagat-singh-case", "bhagat-singh-tribune", "bhagat-singh-writings", "bhagat-singh-memorial"],
  locator:
    "PMML finding aid, Lahore Conspiracy Case collection. The Tribune, 25 March 1931, p. 1. Bhagat Singh, To Young Political Workers, 2 February 1931.",
  related: ["freedom-chittagong", "freedom-karachi"],
  image:
    "A reuse-cleared original Lahore Conspiracy Case judgment page or prison letter, and separately catalogued primary material for Rajguru and Sukhdev. The PMML finding aid lists Sukhdev’s annotated copies of the proceedings.",
};

const karachi: IndependenceRecord = {
  id: "freedom-karachi",
  start: 1931,
  exact: true,
  title: "Karachi Resolution: political freedom and social rights",
  region: "Karachi",
  people: ["Jawaharlal Nehru", "Mahatma Gandhi", "Vallabhbhai Patel"],
  civilization: "Indian freedom movements",
  theme: "Government",
  diagram: "oral",
  description:
    "On 31 March 1931 the Indian National Congress adopted a resolution at Karachi linking political independence to civil liberties, equal citizenship and economic security.",
  background:
    "Vallabhbhai Patel presided over the session, held after the Gandhi–Irwin Pact and the executions of Bhagat Singh, Rajguru and Sukhdev. Jawaharlal Nehru drafted the rights resolution, and Gandhi revised it and moved it in the open session.",
  consequence:
    "Congress proposed freedom of speech, press and association, equal access to public places, adult suffrage and free primary education. Its economic programme called for a living wage, limited working hours, union rights and maternity leave. It also proposed reducing land revenue and rent, ending the salt duty and placing key industries and mineral resources under state control.",
  evidence:
    "Read the March text for the wording adopted at Karachi. It authorised the All India Congress Committee to revise the programme, and a later National Planning Committee appendix prints the version revised in August 1931. The 1949 Gazette pages show later constitutional provisions on public access, employment, working conditions and maternity relief.",
  significance:
    "The resolution gave the demand for independence a social and economic programme. The 1949 Constitution offers a comparison between judicially enforceable fundamental rights and directive principles that guide lawmaking.",
  limits:
    "The March resolution set out commitments for a future government. Some themes recur in the Constitution through differently worded provisions. The March text, August revision and 1949 Gazette belong to different stages.",
  scope: "31 March 1931 anchors the adoption at the Karachi session. The August revision and the 1949 Gazette provide later context.",
  sources: [
    "karachi",
    "karachi-march-text",
    "karachi-gandhi-speech",
    "karachi-session",
    "karachi-revision",
    "karachi-gazette",
  ],
  locator:
    "Report of the 45th Session, pp. 139–141, transcribed by The Nehru Archive. National Planning Committee report, appendix, PDF p. 7. Gazette of India Extraordinary, 26 November 1949, Constitution pp. 8, 19–20.",
  related: ["freedom-bhagat-singh", "freedom-poona-pact"],
  image:
    "A reuse-cleared facsimile of the March 1931 resolution, preferably Report of the 45th Session, pp. 139–141, or the AICC copy in PMML file G75/1931. Record the edition, page, archive reference and reuse terms.",
};

const khudaiKhidmatgar: IndependenceRecord = {
  id: "freedom-khudai-khidmatgar",
  start: 1931,
  exact: true,
  title: "Khudai Khidmatgars: a closer Congress association",
  region: "North-West Frontier Province, then British India",
  people: ["Abdul Ghaffar Khan", "Jawaharlal Nehru"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 4 August 1931, the Congress Working Committee resolved that the Khudai Khidmatgars would become the Congress volunteer organisation in the North-West Frontier Province. On 12 August, Jawaharlal Nehru wrote to Abdul Ghaffar Khan welcoming closer cooperation.",
  background:
    "Abdul Ghaffar Khan founded the Khudai Khidmatgars, or Servants of God, in 1929. The Pashtun movement combined social reform, including education and sanitation work, with disciplined nonviolent resistance. On 23 April 1930, after arrests of protest leaders, colonial troops opened fire on demonstrators in Peshawar’s Qissa Khwani Bazaar.",
  consequence:
    "The alliance brought the movement’s volunteer network into the Frontier Congress. The reorganisation drew disagreement within the province. Nehru’s October correspondence discusses friction between the existing Frontier Congress committee and the Afghan Jirga, the body whose volunteer wing had been the Khudai Khidmatgars.",
  evidence:
    "Read Nehru’s August message alongside his October letter to Gandhi for the welcome and the organisational disputes that followed. The April 1930 newspaper clipping records early overseas coverage of the Peshawar shooting. The gallery also shows the leaders in 1940 and the bazaar in 2006.",
  significance:
    "The association connected a locally led Pashtun reform movement to the wider independence campaign. Its volunteers brought their own traditions of community service and practices of nonviolent protest to that partnership.",
  limits:
    "Congress correspondence records leadership decisions. For the experience of volunteers, read Mukulika Banerjee’s interviews with former members as later recollections. The newspaper’s early casualty figures and labels reflect its immediate reporting and should be read alongside other accounts.",
  scope:
    "August 1931 anchors the Congress association. The movement was founded in 1929 and took part in civil disobedience in 1930. Its centre in the former North-West Frontier Province is now in Khyber Pakhtunkhwa, Pakistan.",
  sources: [
    "khudai-khidmatgar",
    "khudai-frontier-congress",
    "khudai-nonviolence",
    "khudai-oral-history",
    "khudai-peshawar",
    "khudai-utmanzai-photo",
  ],
  locator:
    "Selected Works of Jawaharlal Nehru, First Series, vol. 5, p. 225 and pp. 133–136. The August message is identified as AICC file P-17/1931, p. 195.",
  related: ["freedom-round-table", "colonial-salt-1930"],
  image:
    "Add a reuse-cleared scan of the British Library’s circa-1930 Utmanzai volunteers photograph, Photo 534(60), or a facsimile of Nehru’s August message, AICC file P-17/1931, p. 195. Record archive credit and reuse terms.",
};

const roundTable: IndependenceRecord = {
  id: "freedom-round-table",
  start: 1931,
  exact: true,
  title: "Round Table negotiations: India's future debated",
  region: "London; Indian constitutional negotiations",
  people: [
    "Mahatma Gandhi",
    "Sarojini Naidu",
    "B. R. Ambedkar",
    "R. Srinivasan",
    "Begum Jahanara Shah Nawaz",
    "Ramsay MacDonald",
  ],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "The Second Round Table Conference met in London from 7 September to 1 December 1931. Gandhi attended on behalf of the Indian National Congress. Delegates debated a federation linking British Indian provinces and princely states, as well as who would be represented in its legislatures.",
  background:
    "The British government convened three sessions from 1930 to 1932 after the Simon Commission. Congress stayed away from the first session during civil disobedience. The Gandhi–Irwin Pact of 5 March 1931 suspended the campaign and opened the way for Congress to participate in the second session.",
  consequence:
    "The Minorities Committee ended the second session without agreement on representation. Britain convened a third session in 1932 without Congress. The talks and subsequent reviews informed the Government of India Act of 1935. The federation proposed under that Act never came into operation.",
  evidence:
    "The Federal Structure Committee’s agenda lists questions about legislatures, finances and courts. In a separate memorandum, B. R. Ambedkar and R. Srinivasan called for separate electorates for communities then officially termed the Depressed Classes. A memorandum presented by Sarojini Naidu and Begum Jahanara Shah Nawaz pressed for equal political status and adult suffrage on behalf of three women’s organisations.",
  significance:
    "Delegates were debating both who would exercise power and who would have a voice in choosing representatives. The dispute over separate electorates for the Depressed Classes continued into the 1932 Communal Award and the Poona Pact.",
  limits:
    "Photographs document the journey and the committee setting. The agenda records topics for discussion, and the memoranda record particular groups’ proposals. The women’s organisations’ memorandum represents its signatories. Radhabai Subbarayan submitted a separate memorandum on women’s representation.",
  scope:
    "1931 anchors the second session. The first session ran from November 1930 to January 1931, and the third from November to December 1932. The gallery’s proceedings were printed in 1932.",
  sources: [
    "round-table",
    "round-table-sessions",
    "round-table-second-session",
    "round-table-official-papers",
    "round-table-ambedkar-safeguards",
    "round-table-federal-outcome",
  ],
  locator:
    "Indian Round Table Conference (Second Session), Government of India edition, 1932, vol. I, preliminary Note, and vol. III, appendices VII and XIII–XIV, pp. 1409–1411 and 1422–1426.",
  related: ["freedom-karachi", "freedom-poona-pact", "colonial-act-1935"],
  image:
    "Add a dated, reuse-cleared photograph or delegate list from the third session, 17 November–24 December 1932. Record the session, archive reference, creator and reuse terms.",
};

const poonaPact: IndependenceRecord = {
  id: "freedom-poona-pact",
  start: 1932,
  exact: true,
  title: "Poona Pact: representation under intense pressure",
  region: "Poona, now Pune",
  people: ["B. R. Ambedkar", "Mahatma Gandhi", "Madan Mohan Malaviya", "Tej Bahadur Sapru", "M. R. Jayakar"],
  civilization: "Dalit rights and representation",
  theme: "Government",
  diagram: "oral",
  description:
    "On 24 September 1932, Dalit and caste Hindu representatives reached an agreement at Poona. The pact switched from the separate electorates offered in the Communal Award to reserved seats in joint electorates, with a preliminary vote to shortlist candidates.",
  background:
    "The British government’s August Communal Award provided separate electorates for communities then officially termed the Depressed Classes. Ambedkar sought to give Dalit voters an independent choice of representatives. Gandhi argued that a separate electorate would divide Hindu society. His fast began in Yerwada Jail on 20 September and put intense pressure on the negotiations.",
  consequence:
    "The pact raised the provincial allocation from 71 seats under the Award to 148. For each reserved seat, eligible voters from the Depressed Classes would shortlist four candidates, and the joint electorate would choose among them. The pact also proposed reserving 18 per cent of British India’s general-electorate seats in the central legislature. Gandhi ended his fast after the British government announced its acceptance on 26 September.",
  evidence:
    "Read the pact’s nine clauses for the seat totals, voting procedure and commitments on public employment and education. The Fifth Schedule of the 1935 Act shows how the provincial primary was written into law. At Yerwada, the September 1932 photograph records the negotiators, while the earlier postcard illustrates the prison setting.",
  significance:
    "The settlement increased the number of reserved seats while giving the joint electorate the final choice of representatives. Who could select a candidate, and to whom an elected member would be accountable, remained central questions in Dalit politics. Ambedkar renewed his case against joint electorates in 1947.",
  limits:
    "The agreement’s ten-year provision concerned the primary-election procedure. The clause on reserved seats set a separate condition, requiring mutual agreement for a change. The photographs show people and places. The text and correspondence record the terms and the conditions under which they were agreed.",
  scope:
    "24 September 1932 dates the agreement at Poona. The gallery places it between a circa-1910 postcard and the provincial election rules published under the Government of India Act of 1935.",
  sources: [
    "poona-pact",
    "poona-pact-register",
    "poona-pact-representation",
    "poona-pact-museum",
    "poona-pact-correspondence",
  ],
  locator:
    "Poona Pact, clauses 1–9, and The Indian Annual Register, July–December 1932, vol. II, pp. 252–255. Government of India Act 1935, Fifth Schedule, paragraphs 6–7.",
  related: ["freedom-round-table", "freedom-mahad", "colonial-act-1935"],
  image:
    "Add a reuse-cleared facsimile of the signed 24 September 1932 agreement or a dated copy of the British acceptance telegram. Record the archive reference, date and reuse terms. Consult British Library file IOR/L/PO/6/77 for related correspondence.",
};

const gaidinliu: IndependenceRecord = {
  id: "freedom-gaidinliu",
  start: 1932,
  end: 1947,
  exact: true,
  title: "Gaidinliu: resistance and imprisonment in the northeast",
  region: "Naga hills and northeastern prisons",
  people: ["Rani Gaidinliu", "Haipou Jadonang", "Jawaharlal Nehru"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "After British authorities executed Haipou Jadonang in 1931, Gaidinliu continued the movement he had led among Zeliangrong Naga communities. Colonial forces arrested her at Poilwa in October 1932. The Political Agent’s court sentenced her to life imprisonment, and she was released in 1947.",
  background:
    "Born in 1915 into a Rongmei Naga family in Manipur, Gaidinliu joined Jadonang while still young. Their movement combined Indigenous religious reform, associated with the Heraka tradition, with a challenge to colonial authority. Mobilisation extended across villages in the hills of Manipur, the Naga Hills and North Cachar.",
  consequence:
    "Gaidinliu was held in several northeastern prisons. Nehru wrote publicly about her case in 1937, asked Assam premier Gopinath Bardoloi to check the official account in 1939, and urged Akbar Hydari to grant her full freedom in June 1947.",
  evidence:
    "Read Nehru’s published account and letters for the campaign to secure her release. At Hangrum in 1932, colonial officers seized notebooks associated with Gaidinliu’s prophetic visions. The Pitt Rivers Museum and Arkotong Longkumer document their seizure, the significance of the notebooks to followers, and the later return of digital copies to Naga communities.",
  significance:
    "Gaidinliu’s leadership connects the independence struggle with the aims of an Indigenous movement in the northeastern hills. Religious practice and local aspirations for self-rule shaped its resistance, and followers preserved its memory through oral accounts and material objects.",
  limits:
    "The 1932–1947 span follows her arrest and years of detention. Nehru’s June 1947 letter reports what he had heard about her earlier circumstances and asks for full freedom. The letter is evidence of that request. A prison register or release order would establish the precise custody dates.",
  scope:
    "The principal dates are the October 1932 arrest and the release commonly dated to 1947. Jadonang’s execution in 1931 provides background. The 1996 postage stamp documents later remembrance.",
  sources: [
    "gaidinliu",
    "gaidinliu-museum",
    "gaidinliu-notebooks",
    "gaidinliu-nehru-public-1937",
    "gaidinliu-bardoloi-1939",
    "gaidinliu-hydari-1947",
    "gaidinliu-biography",
    "gaidinliu-sentencing",
  ],
  locator:
    "Selected Works of Jawaharlal Nehru, First Series, vol. 8, pp. 501–502 and vol. 9, p. 647. Second Series, vol. 3, p. 423. Pitt Rivers Museum, Gaidinliu notebooks, 1928.69.1570.",
  related: ["freedom-khudai-khidmatgar", "colonial-independence-1947"],
  image:
    "Add a reuse-cleared scan of the colonial court judgment, a prison register entry or the 1947 release order. Include archival reference, date, repository, reuse terms and transcription or translation where needed.",
};

const lahoreResolution: IndependenceRecord = {
  id: "freedom-lahore-resolution",
  start: 1940,
  exact: true,
  title: "Lahore Resolution: a competing constitutional future",
  region: "Lahore, then British India",
  people: ["Muhammad Ali Jinnah", "A. K. Fazlul Huq", "Choudhury Khaliquzzaman"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "At the All-India Muslim League’s March 1940 session in Lahore, Bengal premier A. K. Fazlul Huq moved a resolution calling for Muslim-majority areas in northwestern and eastern British India to be grouped into independent states. Choudhury Khaliquzzaman seconded it.",
  background:
    "The 1937 elections reshaped provincial politics, and Britain’s decision to bring India into the Second World War reopened the dispute over who could speak for India. At Lahore, the League under Muhammad Ali Jinnah rejected the federation proposed by the Government of India Act 1935 and argued that a new constitution required Muslim consent.",
  consequence:
    "The League made the Lahore proposal part of its constitution at Madras in 1941. In April 1946 a convention of League legislators in Delhi called for a sovereign independent state in the singular. In May, the Cabinet Mission proposed a different arrangement: a limited Indian Union with groups of provinces. The borders drawn in 1947 followed later negotiations and boundary awards.",
  evidence:
    "The March 1940 text uses the plural ‘independent states’ and describes their constituent units as autonomous and sovereign. It calls for safeguards both for minorities within the proposed regions and for Muslims and other minorities elsewhere. The Commons debate records how a British MP quoted the proposal soon afterwards.",
  significance:
    "The League put the constitutional status of Muslim-majority regions at the centre of negotiations over Britain’s withdrawal. The Azad Muslim Conference, meeting in Delhi in April 1940, affirmed a united India. Its resolution records an organised Muslim response to the League’s proposal.",
  limits:
    "The text leaves exact boundaries and the relationship among the proposed units open. It does not use the name Pakistan. The published proceedings give the wording of the proposal, and the surviving sources show different interpretations of what it would mean in practice.",
  scope:
    "The League met at Lahore on 22–24 March 1940. Fazlul Huq moved the resolution on 23 March, the date commemorated in Pakistan. Banglapedia dates adoption to 24 March.",
  sources: [
    "lahore-resolution",
    "lahore-proceedings",
    "lahore-banglapedia",
    "lahore-azad-conference",
    "lahore-hansard",
    "lahore-diplomatic-report",
    "lahore-cabinet-mission",
  ],
  locator:
    "Foundations of Pakistan, vol. II, pp. 311–312. Ambedkar, Writings and Speeches, vol. 8, printed p. 200 for the Azad Muslim Conference. British Library photograph Photo 429(6).",
  related: ["freedom-lucknow", "colonial-act-1935", "colonial-transfer-1946", "colonial-independence-1947"],
  image:
    "Add a reuse-cleared original programme, signed resolution or photograph of the open session on 22–24 March 1940. Record the archive reference, event date, caption and reuse terms. The linked published proceedings reproduce the text.",
};

const congressRadio: IndependenceRecord = {
  id: "freedom-congress-radio",
  start: 1942,
  exact: true,
  title: "Congress Radio: underground voices during Quit India",
  region: "Bombay",
  people: ["Usha Mehta", "V. M. Khakar", "Chandrakant Jhaveri", "Nanik Motwane", "Ram Manohar Lohia"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "Usha Mehta and her colleagues ran an underground shortwave station in Bombay during Quit India. Congress Radio aired news, speeches and appeals in Hindustani and English from late August or early September until November 1942.",
  background:
    "After the August arrests of Congress leaders, wartime censorship restricted news of the movement. A local network found rooms, raised funds and kept the station on air as it moved. Nanik Motwane’s Chicago Radio business supplied components, and socialist leader Ram Manohar Lohia helped with funding and logistics.",
  consequence:
    "On 12 November 1942 police raided the station at Parekh Wadi, arrested Usha Mehta and Chandrakant Jhaveri, and seized equipment. A special court heard the case in 1943 and sentenced Mehta to four years in prison. Other defendants received different verdicts and sentences.",
  evidence:
    "Use the dated November bulletin reproductions and police monitoring records discussed in Isabel Huacuja Alonso’s study to see what was broadcast. Mehta’s Cambridge interview of 1969 gives a participant’s account of why they set up the station and what happened afterwards.",
  significance:
    "The station gave organisers a way to circulate news and appeals outside official wartime broadcasting. Announcers relied on technicians, fundraisers and people who lent rooms. Their work connected a national political message to a small, local broadcasting network.",
  limits:
    "Sources give different dates for the first broadcast, partly because they count early transmissions and announced programming differently. The dated address list names selected sites. The station’s advertised reach and the surviving reports do not establish how many people heard it.",
  scope:
    "The 1942 entry covers the broadcasting period and the 12 November raid. The trial followed in 1943. Mehta’s audio interview was recorded on 30 October 1969.",
  sources: [
    "congress-radio",
    "congress-radio-oral-history",
    "congress-radio-research",
    "congress-radio-book",
    "congress-radio-bulletin",
    "congress-radio-records",
  ],
  locator:
    "Centre of South Asian Studies oral history no. 107. Modern Asian Studies, vol. 57, pp. 1636 and 1642–1646. Special Criminal Court, Case No. 7 of 1943, reproduced in Sengupta and Chatterjee.",
  related: ["colonial-quit-india"],
  image:
    "Acquire a reuse-cleared facsimile of the 9–10 November 1942 bulletins, a dated police monitoring sheet or a page from Special Criminal Court Case No. 7 of 1943. Record the repository, shelfmark, date and reuse terms.",
};

const raniRegiment: IndependenceRecord = {
  id: "freedom-rani-regiment",
  start: 1943,
  end: 1945,
  exact: true,
  title: "Rani of Jhansi Regiment: women in the INA",
  region: "Southeast Asia and the struggle for Indian independence",
  people: ["Lakshmi Sahgal", "Subhas Chandra Bose", "Janaki Thevar", "Protima Pal", "Bharati Sahay Choudhry", "Rama Khandwala"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "The Indian National Army began organising the all-women Rani of Jhansi Regiment in Singapore in 1943. Physician Lakshmi Swaminadhan, later known as Lakshmi Sahgal, led the unit. The training camp on Waterloo Street formally opened on 22 October 1943.",
  background:
    "The INA pursued Indian independence with Japanese support during the Second World War. The regiment took its name from Lakshmibai, who resisted British rule in 1857–58. Volunteers came from Indian communities in Singapore, Malaya and Burma. They included students and women from plantation communities, with different access to schooling and military roles.",
  consequence:
    "Recruits received military instruction, while some trained in nursing and served in hospitals near war zones in Burma. Some remained in reserve. The retreat from Burma and the collapse of Japan’s wartime position ended the INA campaign in 1945. Former recruits returned home or went on to other lives across South and Southeast Asia.",
  evidence:
    "A January 1944 issue of the INA newspaper Young India printed a broadcast by recruit Protima Pal. The speech shows how she presented women’s military service to wartime audiences. Compare it with Bharati Sahay Choudhry’s diary and Rama Khandwala’s later documentary interview for distinct personal experiences.",
  significance:
    "The regiment brought women of the Indian diaspora into an independence campaign as recruits, officers and medical workers. Their accounts show how decisions to enlist could change women’s roles in their families and communities, even as opportunities varied by education and posting.",
  limits:
    "Accounts differ on how many joined and on what should count as combat. Training, a posting in Burma and assignments in hospitals describe different experiences. Wartime publicity and the most visible postwar accounts reveal only part of what rank-and-file members did.",
  scope:
    "The 1943–1945 span covers recruitment, training and wartime service. The Waterloo Street camp opened on 22 October 1943. The Patna ceremony and the Singapore site photograph document later commemoration and reuse of the site.",
  sources: [
    "rani-regiment",
    "rani-regiment-recruitment",
    "rani-regiment-camp",
    "rani-regiment-wartime-voices",
    "rani-regiment-sahgal-papers",
    "rani-regiment-asha-diary",
    "rani-regiment-patna-2017",
  ],
  locator:
    "Hildebrand, South East Asia Research, p. 637, note 93. Young India, 23 January 1944, cited by Shompa Lahiri. Ashoka University, Lakshmi Sahgal collection, LS Photographs No. 121.",
  related: ["colonial-rebellion-1857", "freedom-ina-trials"],
  image:
    "Obtain reuse permission for Ashoka University’s LS Photographs No. 121 or an independently identified 1943–45 photograph of recruitment or training. Record the creator, participants, date, location, repository and reuse terms.",
};

const inaTrials: IndependenceRecord = {
  id: "freedom-ina-trials",
  start: 1945,
  end: 1946,
  exact: true,
  title: "INA trials: defence, relief and public mobilisation",
  region: "Delhi and across India",
  people: ["Shah Nawaz Khan", "Prem Kumar Sahgal", "Gurbaksh Singh Dhillon", "Bhulabhai Desai", "Jawaharlal Nehru"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 5 November 1945 a British Indian Army court-martial opened at Delhi’s Red Fort. It tried INA officers Shah Nawaz Khan, Prem Kumar Sahgal and Gurbaksh Singh Dhillon together. The central charge against all three was waging war against the King.",
  background:
    "After the war, British authorities brought captured INA personnel back to India and selected some for prosecution. Congress formed an INA Defence Committee in September. Bhulabhai Desai led the defence and argued that the officers had fought as soldiers of the Provisional Government of Free India, with a right to wage war against colonial rule.",
  consequence:
    "The court found all three guilty of waging war and sentenced them to transportation for life. Commander-in-Chief Claude Auchinleck remitted that penalty in early January 1946. Dismissal from the army and forfeiture of arrears of pay and allowances stood. Other INA proceedings continued.",
  evidence:
    "The published court-martial account distinguishes the charges, arguments and findings. Nehru’s November note separates courtroom defence from proposals to support former personnel. His July 1946 appeal with Vallabhbhai Patel describes continued fundraising for those returning from detention and their dependants.",
  significance:
    "The trial became a public dispute over military allegiance and the legitimacy of colonial rule. Rallies and fundraising reached beyond Delhi. Parliament recorded fatal police firing during protests in Madura, now Madurai, and Calcutta in November 1945. Local committees also organised material assistance for former personnel and families.",
  limits:
    "The three defendants’ outcome applies to the first joint trial. Other cases had different charges and outcomes. Defence papers and official reports record different perspectives, and the trial’s public impact was one part of a wider postwar political crisis.",
  scope:
    "The first joint trial opened on 5 November 1945. The transportation sentences were remitted in early January 1946. The span also includes subsequent proceedings and relief work.",
  sources: [
    "ina-trials",
    "ina-trials-defence",
    "ina-trials-proceedings",
    "ina-trials-law",
    "ina-trials-bombay-relief",
    "ina-trials-relief",
    "ina-trials-protests",
    "ina-trials-release",
    "ina-trials-mobilisation",
    "ina-trials-salimgarh",
  ],
  locator:
    "General court-martial at the Red Fort, beginning 5 November 1945, in Moti Ram’s 1946 account. Selected Works of Jawaharlal Nehru, first series, vols. 14–15, committee note and July relief appeal.",
  related: ["freedom-rani-regiment", "freedom-naval-uprising", "colonial-transfer-1946"],
  image:
    "Obtain a reuse-cleared, dated photograph of the first Red Fort court-martial or the 1945 INA Defence Committee, such as a record from the Kulwant Roy collection. Ashoka University’s LS Photographs No. 21 is a separate lead for a photograph of the three officers being honoured. Record the venue, people, date, creator, archive reference and reuse terms.",
};

const navalUprising: IndependenceRecord = {
  id: "freedom-naval-uprising",
  start: 1946,
  exact: true,
  title: "Naval uprising: ratings challenge colonial service conditions",
  region: "Bombay and other naval establishments",
  people: ["Balai Chandra Dutt", "M. S. Khan", "Madan Singh", "Vallabhbhai Patel", "Muhammad Ali Jinnah"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 18 February 1946, Royal Indian Navy ratings at HMIS Talwar, a signals school on shore in Bombay, refused duty. Ratings were sailors below commissioned officer rank. The strike spread to Castle Barracks, ships in Bombay harbour and naval establishments in other ports.",
  background:
    "The Navy had recruited heavily during the war. Complaints about poor food, racial discrimination and officers’ treatment met uncertainty about jobs and discharge after the war. The demands presented to the naval authorities included faster demobilisation, better food and the same pay and family allowances as in the Royal Navy. The ratings also called for a national political leader to take part in talks.",
  consequence:
    "At Karachi, naval ratings aboard HMIS Hindustan were involved in a separate armed confrontation. In Bombay, workers and students rallied in support, and a general strike on 22 February coincided with fatal street violence. Vallabhbhai Patel and Muhammad Ali Jinnah urged the ratings to end the action. The naval strike committee called it off on 23 February. An official inquiry followed, and some ratings were discharged.",
  evidence:
    "The 22 February Commons statement records several demands the naval delegates presented. Compare it with Talwar rating B. C. Dutt’s 1970 recollections of the strike and surrender, Nehru’s speech on 26 February calling for an open inquiry, and the Indian Navy’s later account of the inquiry.",
  significance:
    "The uprising connected a workplace dispute inside the colonial armed forces with public mobilisation in the streets. The support organised by trade unionists and Communists, and the appeals to surrender from Congress and League leaders, reveal different views about how to press for freedom.",
  limits:
    "Participation and outcomes varied by port and establishment. Official reports and later accounts count casualties and participants differently. The effect on British withdrawal is debated and belongs alongside INA mobilisation, wider postwar unrest and constitutional negotiations.",
  scope:
    "18–23 February 1946 dates the main action, from the refusal of duty at Talwar to the strike committee’s decision to end it. The reading material includes the wider disturbances and subsequent inquiry.",
  sources: [
    "naval-uprising",
    "naval-uprising-demands",
    "naval-uprising-response",
    "naval-uprising-navy-history",
    "naval-uprising-dutt",
    "naval-uprising-nehru",
    "naval-uprising-davies",
    "naval-uprising-meyer",
  ],
  locator:
    "Hansard, 22 and 26 February 1946; Under Two Ensigns, chapter 4; Cambridge Centre of South Asian Studies interview 237.",
  related: ["freedom-ina-trials", "colonial-transfer-1946"],
  image:
    "Obtain a reuse-cleared February 1946 photograph of the ratings’ action or a facsimile of their written demands. The Nehru Archive and TimesContent catalogue period photographs. Record venue, date, original caption, creator, reference and reuse terms.",
};

const tebhaga: IndependenceRecord = {
  id: "freedom-tebhaga",
  start: 1946,
  end: 1947,
  exact: true,
  title: "Tebhaga: sharecroppers demand two-thirds",
  region: "Bengal",
  people: ["Somnath Hore"],
  civilization: "Indian freedom movements",
  theme: "Resistance",
  diagram: "network",
  description:
    "In the 1946–47 harvest season, sharecroppers in undivided Bengal demanded two-thirds of the crop they cultivated, leaving one-third for the landholder. Under the customary half-share arrangement, many cultivators had to hand over half.",
  background:
    "Sharecroppers, known as bargadars or adhiars, cultivated land held by others in exchange for a share of the produce. The Bengal Land Revenue Commission had recommended changing the division in 1940. After the wartime famine, the Bengal Provincial Kisan Sabha issued a call in September 1946 for action in the coming harvest. Cultivators in places such as Atwari in Dinajpur took the paddy to their own threshing yards to control how it was measured and divided.",
  consequence:
    "The campaign spread through districts including Dinajpur, Rangpur, Jalpaiguri and the 24 Parganas. Some cultivators won local concessions, while elsewhere landholders resisted and police made arrests or opened fire, including at Khanpur in Dinajpur on 20 February 1947. A January 1947 bill proposed two-thirds where the owner did not supply specified inputs and half where the owner did. The bill did not become law. Partition and repression disrupted the campaign, and later tenancy laws addressed the issue separately.",
  evidence:
    "Compare the 1947 International Labour Office summary of the draft bill with Somnath Hore’s Rangpur sketches and diary from December 1946. Kavita Panjabi’s oral histories record women’s experiences of collective harvesting, village organising and resistance. The Kisan Sabha’s 1979 address recalls the campaign from the organisers’ perspective.",
  significance:
    "Who held the grain before division mattered as much as the fraction demanded. By taking the harvest to their own yards, cultivators challenged landholders’ control over weighing and distribution. Women and Santal and Rajbanshi cultivators were among the people who organised and sustained the campaign in parts of northern Bengal.",
  limits:
    "The campaign took different forms from district to district. A draft law, an oral history and a local settlement each record a different part of the story. Later actions in East Bengal and later land reforms in West Bengal have their own dates and outcomes.",
  scope:
    "1946–47 marks the main campaign in undivided Bengal. The 1940 inquiry precedes it, and the 1950 West Bengal statute belongs to its post-Partition aftermath.",
  sources: [
    "tebhaga",
    "tebhaga-floud",
    "tebhaga-banglapedia",
    "tebhaga-bill",
    "tebhaga-dinajpur",
    "tebhaga-khanpur",
    "tebhaga-oral-history",
    "tebhaga-hore",
    "tebhaga-1950-act",
  ],
  locator:
    "Land Revenue Commission vol. 1; Calcutta Gazette Extraordinary, 22 January 1947, part IV-A, pp. 37–40, summarised by the International Labour Office; Somnath Hore, December 1946; West Bengal Act II of 1950.",
  related: ["freedom-karachi", "colonial-bengal-famine-1943", "colonial-independence-1947"],
  image:
    "Obtain a reuse-cleared photograph of the 1946–47 campaign or a dated Tebhaga leaflet, crop-sharing record, or Somnath Hore field sketch. Include the district or village, date, creator, archive reference and reuse terms, plus a translation for any Bengali document.",
};

const objectivesResolution: IndependenceRecord = {
  id: "freedom-objectives",
  start: 1946,
  exact: true,
  title: "Objectives Resolution: defining the future republic",
  region: "Constituent Assembly, New Delhi",
  people: ["Jawaharlal Nehru", "Rajendra Prasad", "M. R. Jayakar", "B. R. Ambedkar", "Hansa Mehta", "Jaipal Singh Munda"],
  civilization: "Indian freedom movements",
  theme: "Government",
  diagram: "oral",
  description:
    "On 13 December 1946, Jawaharlal Nehru moved the Objectives Resolution in the Constituent Assembly. The motion set out the aims of an independent, sovereign republic whose authority would come from the people.",
  background:
    "The Assembly met for the first time on 9 December under arrangements proposed by the Cabinet Mission. The Muslim League stayed away. Nehru’s motion envisaged a union with autonomous units and proposed social, economic and political justice, equality, freedoms of belief and expression, and safeguards for minorities and disadvantaged communities and areas.",
  consequence:
    "The Assembly deferred a decision in December after debate about proceeding without the Muslim League and representatives of the princely states. It adopted the Resolution on 22 January 1947, with the members present standing in support. Its principles informed the Constitution’s Preamble, adopted with the Constitution on 26 November 1949. Most provisions came into force on 26 January 1950.",
  evidence:
    "Read the eight clauses in the 13 December proceedings. On 17 December, B. R. Ambedkar asked how people would obtain redress when rights were violated. On 19 December, Hansa Mehta stressed equality of opportunity for women and Jaipal Singh Munda drew attention to Adivasi representation. The 22 January record shows how the Assembly adopted the motion.",
  significance:
    "The Resolution set a public agenda for constitution-making by locating authority in the people and linking independence with political equality and social justice. The debates show how members pressed for those principles to shape enforceable rights and representation.",
  limits:
    "The vote records agreement among those present. The Resolution stated aims for the coming Constitution. Decisions about Union powers, representation and the enforcement of rights continued as the Assembly drafted and debated the constitutional text.",
  scope:
    "The timeline dates the introduction on 13 December 1946. The discussion follows the vote on 22 January 1947 and distinguishes it from the adoption of the Constitution in 1949 and its principal commencement in 1950.",
  sources: [
    "objectives",
    "objectives-sansad",
    "objectives-ambedkar",
    "objectives-mehta-jaipal",
    "objectives-adoption",
    "objectives-assembly",
    "objectives-nehru",
    "objectives-popular-sovereignty",
    "objectives-constitution",
  ],
  locator:
    "Constituent Assembly Debates, vols. I–II, sittings of 13, 17 and 19 December 1946 and 22 January 1947. Constitution of India, original Preamble and Article 394.",
  related: ["colonial-transfer-1946", "colonial-independence-1947", "republic-constitution-adopted"],
  image:
    "Add a reuse-cleared facsimile of the eight-clause motion or the photograph catalogued by The Nehru Archive for 13 December 1946. Record the holding archive, page or accession, date, creator and rights statement.",
};

export const independenceRecords: readonly IndependenceRecord[] = [
  ghadar,
  homeRule,
  lucknowPact,
  champaran,
  ahmedabad,
  kheda,
  chauriChaura,
  swarajParty,
  vaikom,
  kakori,
  mahad,
  bardoli,
  nehruReport,
  purnaSwaraj,
  vedaranyam,
  chittagong,
  bhagatSingh,
  karachi,
  khudaiKhidmatgar,
  roundTable,
  poonaPact,
  gaidinliu,
  lahoreResolution,
  congressRadio,
  raniRegiment,
  inaTrials,
  navalUprising,
  tebhaga,
  objectivesResolution,
];
