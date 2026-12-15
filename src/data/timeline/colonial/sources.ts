import type { HistoricalSource } from "@/types/history";

const entries = {
  phule: [
    "Savitribai Phule and girls' education",
    "NCERT",
    "https://www.ncert.nic.in/dgs/pdf/KGBV-HistoryENGLISH.pdf",
  ],
  phuleLecture: [
    "Dnyanjyoti Savitribai Phule",
    "Hari Narake, in NCERT’s Savitribai Phule First Memorial Lecture booklet, pp. 12–13",
    "https://www.ncert.nic.in/pdf/publication/otherpublications/Memorial-Lectures-Series/FINAL%20COVER%20OF%20SAVIRTIBAI%20PHULE.pdf#page=14",
  ],
  phuleSchoolHistory: [
    "Wake up for education",
    "Jana Tschurenev and Sumeet Mhaskar, Paedagogica Historica, 2021",
    "https://doi.org/10.1080/00309230.2021.1920986",
  ],
  phuleBhideWada: [
    "Bhide Wada and the Pune memorial project",
    "The Indian Express, December 2023",
    "https://indianexpress.com/article/cities/pune/police-pmc-demolishes-bhide-wada-structure-jyotiba-phules-school-memorial-9055005/",
  ],
  phuleSalve: [
    "About the Grief of the Mangs and the Mahars",
    "Mukta Salve, Gyanodaya, 1855. Original page and Braj Ranjan Mani’s English translation via Forward Press",
    "https://www.forwardpress.in/2020/02/165-years-ago-first-female-dalit-writer-wrote-about-the-grief-of-the-mangs-and-the-mahars/",
  ],
  phuleCommission: [
    "Report of the Indian Education Commission, section 29",
    "Government of India, Calcutta, 1883, p. 24. La Trobe Collection, State Library of Victoria",
    "https://nktnce.ac.in/wp-content/uploads/2022/06/indian-education-commission_1882_hunter-commission-report-final.pdf#page=26",
  ],
  rural: ["Ruling the Countryside", "NCERT", "https://ncert.nic.in/textbook/pdf/hess203.pdf"],
  indigoCommissionMinutes: [
    "Minutes of Evidence before the Indigo Commission, 21 July 1860",
    "Indigo Commission, pp. 1–5. Ashley Eden’s evidence, including his account of cattle seizures.",
    "https://archive.org/download/minutesofevidenc00beng/minutesofevidenc00beng.pdf#page=3",
  ],
  indigoBanglapedia: [
    "Indigo Resistance Movement",
    "Nurul Hossain Choudhury, Banglapedia. The movement’s chronology, geography and tactics.",
    "https://en.banglapedia.org/index.php/Indigo_Resistance_Movement",
  ],
  indigoGrant: [
    "Rural Life in Bengal",
    "Colesworthy Grant, 1860, p. 116. Engravings of an indigo factory and workers cutting the crop.",
    "https://upload.wikimedia.org/wikipedia/commons/3/3f/Rural_life_in_Bengal_%28IA_in.gov.ignca.9351%29.pdf#page=132",
  ],
  indigoNilDarpan: [
    "Nil Darpan, or The Indigo Planting Mirror",
    "Dinabandhu Mitra, 1861 English edition, with translator credited as A Native. Digital transcription.",
    "https://www.gutenberg.org/cache/epub/54027/pg54027-images.html",
  ],
  indigoPlantations: [
    "Plantation science: improving natural indigo in colonial India",
    "Prakash Kumar, British Journal for the History of Science. Bengal’s decline and the industry’s expansion in Bihar.",
    "https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/plantation-science-improving-natural-indigo-in-colonial-india-18601913/428C51DDE5FDB86C4841FEAE9CBDD648",
  ],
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
  widowRemarriageAct: [
    "Act XV of 1856 on Hindu widow remarriage",
    "Legislative Council of India. Assent dated 25 July 1856. India Code facsimile.",
    "https://indiacode.gov.in/server/api/core/bitstreams/4637628f-61de-4205-b6dc-0c1f4eb6f87d/content",
  ],
  widowVidyasagar: [
    "Hindu Widow Marriage",
    "Ishvarchandra Vidyasagar’s Bengali tracts, translated and annotated by Brian A. Hatcher, Columbia University Press",
    "https://cup.columbia.edu/book/hindu-widow-marriage/9780231526609/",
  ],
  widowMitra: [
    "Petitions and debate on Hindu widow remarriage",
    "Subal Chandra Mitra, Isvar Chandra Vidyasagar, 1902, chapter XVI, including the 17 March 1856 counter-petition",
    "https://en.wikisource.org/wiki/Isvar_Chandra_Vidyasagar,_a_story_of_his_life_and_work/Chapter_16",
  ],
  widowKalimati: [
    "Kalimati Devi’s remarriage, 7 December 1856",
    "Subal Chandra Mitra, Isvar Chandra Vidyasagar, 1902, p. 318",
    "https://en.wikisource.org/wiki/Page:Isvar_Chandra_Vidyasagar,_a_story_of_his_life_and_work.djvu/361",
  ],
  widowNair: [
    "Family Forms, Sexualities and Reconstituted Patriarchies",
    "Janaki Nair, Women and Colonial Law, Cambridge University Press",
    "https://www.cambridge.org/core/books/women-and-colonial-law/family-forms-sexualities-and-reconstituted-patriarchies/4315CD7148686E1A1E819BF7CCF8699C",
  ],
  widowRamabai: [
    "Widowhood",
    "Pandita Ramabai Sarasvati, The High-Caste Hindu Woman, Philadelphia, 1887, chapter V",
    "https://upload.wikimedia.org/wikipedia/commons/0/0e/The_high-caste_Hindu_woman_(IA_highcastehinduwo00ramaiala).pdf#page=109",
  ],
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
  woodDespatchText: [
    "Education Despatch No. 49, 19 July 1854",
    "East India Company Court of Directors. Transcription of the General Council on Education in India reprint.",
    "https://en.wikisource.org/wiki/The_Despatch_of_1854,_on_General_Education_in_India",
  ],
  woodDespatchFramework: [
    "Wood’s Education Despatch",
    "Banglapedia, Asiatic Society of Bangladesh",
    "https://en.banglapedia.org/index.php?title=Wood%E2%80%99s_Education_Despatch",
  ],
  woodCalcuttaAct: [
    "Act to establish and incorporate a university at Calcutta, 1857",
    "Act II of 1857, reprinted in The Calcutta University Calendar, 1867–68, p. 2",
    "https://upload.wikimedia.org/wikipedia/commons/8/8a/The_Calcutta_University_Calendar_1867-68_%28IA_dli.bengal.10689.2035%29.pdf#page=18",
  ],
  woodSchoolReport: [
    "Elementary schools in Bengal",
    "A. M. Monteath, Note on the State of Education in India, 1865–66, Calcutta, 1867, §§151–156",
    "https://upload.wikimedia.org/wikipedia/commons/5/52/Note_On_The_State_Of_Education_In_India_%281865-66%29_%28IA_in.ernet.dli.2015.195832%29.pdf#page=50",
  ],
  woodLanguagePractice: [
    "Vernacular Publics: A Modern Odia Readership Imagined",
    "Pritipuspa Mishra, Language and the Making of Modern India, Cambridge University Press",
    "https://www.cambridge.org/core/books/language-and-the-making-of-modern-india/vernacular-publics-a-modern-odia-readership-imagined/BA2E7698E7A461622B18BCC258041DB0",
  ],
  woodBombayHall: [
    "University of Mumbai Convocation Hall",
    "Tata Trusts, history of the hall and its restoration",
    "https://tatatrusts.org/our-work/arts-and-culture/conservation/restoration-and-upgradation-of-the-convocation-hall-university-of-mumbai",
  ],
  educationMinute: [
    "Macaulay’s Minute on education, 2 February 1835",
    "Thomas Babington Macaulay, collected by H. Woodrow, Baptist Mission Press, 1862, p. 108",
    "https://upload.wikimedia.org/wikipedia/commons/f/fb/Macaula_y%CA%BCs_minutes_on_education_in_India%2C_written_in_the_years_1835%2C_1836_and_1837_%28IA_dli.csl.7615%29.pdf#page=110",
  ],
  educationResolution: [
    "Bentinck’s education resolution, 7 March 1835",
    "Bureau of Education, H. Sharp, ed., Selections from Educational Records, part I, 1920, document 32",
    "https://nawababdullatif.com/wp-content/uploads/2025/01/Sharp_Selections_From_Educational_Records_India_part_1_1781-1839_old_series.pdf#page=143",
  ],
  educationRoy: [
    "Rammohun Roy’s letter to Lord Amherst, 11 December 1823",
    "Rammohun Roy, English Works, edited by Jogendra Chunder Ghose, vol. II, 1901, p. 327",
    "https://rarebooksocietyofindia.org/book_archive/196174216674_10151378258591675.pdf#page=339",
  ],
  educationAdam: [
    "How families supported a village school at Dharail",
    "William Adam, second report on education in Bengal, printed in 1836, collected by James Long, 1868, p. 95",
    "https://archive.org/download/adamsreportsonve00adam/adamsreportsonve00adam.pdf#page=155",
  ],
  educationDebates: [
    "Colonial Education and India, 1781–1945, Volume I",
    "Pramod K. Nayar, ed., Routledge",
    "https://www.routledge.com/Colonial-Education-in-India-1781-1945/KNayar/p/book/9780815380610",
  ],
  punjab: [
    "Second Sikh War",
    "National Army Museum",
    "https://www.nam.ac.uk/explore/second-sikh-war",
  ],
  punjabLahoreCourt: [
    "The Boy-King, the Rebel Queen and the British Empire",
    "Priya Atwal, Royals and Rebels, Oxford University Press",
    "https://academic.oup.com/book/31929/chapter-abstract/267635895",
  ],
  punjabGrewal: [
    "The Sikh empire (1799–1849)",
    "J. S. Grewal, The Sikhs of the Punjab, Cambridge University Press",
    "https://www.cambridge.org/core/books/abs/sikhs-of-the-punjab/sikh-empire-17991849/F392B4CF5D691DA781A20C00CCF5DC2A",
  ],
  punjabAnnexationTerms: [
    "Terms imposed on Maharaja Duleep Singh, 29 March 1849",
    "C. U. Aitchison, A Collection of Treaties, Engagements, and Sunnuds, vol. II, no. LXVIII, pp. 271–272",
    "https://upload.wikimedia.org/wikipedia/commons/6/62/A_Collection_Of_Treaties%2C_Engagemnts%2C_And_Sunnuds_Vol-ii_%28IA_in.ernet.dli.2015.174283%29.pdf#page=284",
  ],
  punjabAnnexationProclamation: [
    "Annexation proclamation, 29 March 1849",
    "Governor-General of India, reprinted in Annals of India for the year 1848, pp. 81–82",
    "https://upload.wikimedia.org/wikipedia/commons/7/73/Annals_of_India_for_the_year_1848_-_An_outline_of_the_principal_events_which_have_occurred_in_the_British_dominions_in_India_from_1st_January_1848_to_the_end_of_the_second_Seikh_war_in_March_%28IA_dli.ministry.09248%29.pdf#page=104",
  ],
  railway: [
    "Chhatrapati Shivaji Maharaj Terminus",
    "Indian Railways, Google Arts & Culture",
    "https://artsandculture.google.com/partner/chhatrapati-shivaji-maharaj-terminus",
  ],
  railwayGazetteer: [
    "Railways in Greater Bombay",
    "Maharashtra State Gazetteers, Greater Bombay District, Communication",
    "https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/greater_bombay/communication.html",
  ],
  railwayOpeningPress: [
    "Opening of the First Railway in India",
    "The Illustrated London News, 4 June 1853, vol. 22, no. 625, pp. 436–438",
    "https://archive.org/details/sim_illustrated-london-news_1853-06-04_22_625/page/436/mode/1up",
  ],
  railwayPublicNotice: [
    "The 8 April 1853 notice advertising public passenger service",
    "The Times of India archive feature, quoting the original Bombay Times advertisement",
    "https://timesofindia.indiatimes.com/news/Indias-1st-train-When-Sahib-Sindh-Sultan-blew-steam/toi175yrsarticleshow/19717248.cms",
  ],
  railwayOpeningDates: [
    "Great Indian Peninsula Railway public opening dates",
    "Railway Administration Report for 1895–96, appendices, p. clxxviii. Gokhale Institute digital archive.",
    "https://dspace.gipe.ac.in/xmlui/bitstream/handle/10973/18165/GIPE-015980-Contents.pdf?isAllowed=y&sequence=2#page=195",
  ],
  railwayGuarantees: [
    "Investor returns to Indian railway companies in the age of high imperialism",
    "Journal of Institutional Economics, Cambridge University Press",
    "https://www.cambridge.org/core/journals/journal-of-institutional-economics/article/extractive-institutions-investor-returns-to-indian-railway-companies-in-the-age-of-high-imperialism/91B7BFAB12B66F7840CAAB4E39AA410A",
  ],
  railwayBoriBunder: [
    "From temporary Bori Bunder station to Victoria Terminus",
    "Chhatrapati Shivaji Terminus World Heritage nomination dossier",
    "https://whc.unesco.org/uploads/nominations/945rev.pdf#page=158",
  ],
  hulDistrictHistory: [
    "Bhognadih and the Santhal Hul",
    "Sahibganj district, Government of Jharkhand",
    "https://sahibganj.nic.in/history/",
  ],
  hulAndersen: [
    "The Santal Rebellion 1855–1856: The Call of Thakur",
    "Peter B. Andersen, Routledge, on colonial records and Santal memories",
    "https://doi.org/10.4324/b23196",
  ],
  hulCarrin: [
    "Santal indigenous knowledge, cultural heritage, and the politics of representation",
    "Marine Carrin, Modern Asian Studies, on Santal accounts and the Hul",
    "https://doi.org/10.1017/S0026749X2100024X",
  ],
  hulCommunityAccount: [
    "Chotrae Desmanjhi Reak’ Katha",
    "Raya Soren, based on Chotrae Desmanjhi’s oral history. 1986 edition, Endangered Archives Programme, EAP1300/1/6.",
    "https://eap.bl.uk/archive-file/EAP1300-1-6",
  ],
  hulParganasAct: [
    "Sonthal Parganas Act, 1855",
    "Legislative Council of India, Act XXXVII of 1855. Text via India Code.",
    "https://www.indiacode.nic.in/repealedfileopen?rfilename=A1855-37.pdf",
  ],
  hulRemembrance: [
    "Hul Diwas: remembering the Santal rebellion",
    "Abhishek Angad, The Indian Express, on commemoration and differing dates",
    "https://indianexpress.com/article/explained/explained-history/hul-diwas-remembering-the-santal-rebellion-against-the-british-8696023/",
  ],
  countryside: [
    "Colonialism and the Countryside",
    "NCERT / IIT Kanpur SATHEE",
    "https://sathee.iitk.ac.in/sathee-railway-exams/student-corner/ncert-books/class-12/themes-in-indian-history/chapter-09-colonialism-and-the-countryside-exploring-official-archives/",
  ],
  deccanRiotsGazetteer: [
    "Poona district gazetteer on the Deccan riots",
    "Gazetteer of the Bombay Presidency, vol. XVIII, part II, 1885, pp. 120–122",
    "https://upload.wikimedia.org/wikipedia/commons/b/be/Gazetteer_of_the_Bombay_Presidency_%28IA_cu31924070623685%29.pdf#page=136",
  ],
  deccanRiotsAct: [
    "Deccan Agriculturists’ Relief Act, XVII of 1879",
    "Governor General of India in Council, Act XVII, opening page, p. 5",
    "https://upload.wikimedia.org/wikipedia/commons/d/d4/The_Acts_passed_by_the_Governor_General_of_India_in_Council_in_1879.pdf#page=211",
  ],
  deccanRiotsScholarship: [
    "The Myth of the Deccan Riots of 1875",
    "Neil Charlesworth, Modern Asian Studies 6, no. 4, 1972",
    "https://doi.org/10.1017/S0026749X00004285",
  ],
  rebellion: ["Rebels and the Raj", "NCERT", "https://ncert.nic.in/textbook/pdf/lehs302.pdf"],
  rebellionProclamation: [
    "Azamgarh Proclamation, English text",
    "Delhi Gazette, 29 September 1857, reprinted by Charles Ball in The History of the Indian Mutiny, vol. II, pp. 630–632.",
    "https://archive.org/details/in.ernet.dli.2015.501808/page/n693/mode/1up",
  ],
  rebellionMukherjee: [
    "The Azimgarh Proclamation and Some Questions on the Revolt of 1857",
    "Rudrangshu Mukherjee, The Year of Blood. Authorship, audiences and grievances in the North-Western Provinces.",
    "https://doi.org/10.4324/9780203733387-2",
  ],
  rebellionBender: [
    "The 1857 Indian Uprising and the British Empire",
    "Jill C. Bender, Cambridge University Press. The outbreak, regional spread and British response.",
    "https://www.cambridge.org/core/books/1857-indian-uprising-and-the-british-empire/introduction/218060F5B244D7EFD2B829A169FD41CC",
  ],
  rebellionHazratMahal: [
    "Hazrat Mahal and the Awadh regency",
    "Royal Collection Trust. The regency for Birjis Qadr and Hazrat Mahal’s response to the transfer of power.",
    "https://www.rct.uk/collection/publications/eastern-encounters/wajid-ali-shah-receives-hazrat-mahal",
  ],
  rebellionBihar: [
    "Archival records of the uprising in Bihar",
    "Bihar State Archives. Includes 1858 correspondence on Kunwar Singh and the Shahabad estates.",
    "https://archives.bihar.gov.in/independenceday/",
  ],
  awadhParliamentaryPapers: [
    "Oude: Papers Relating to",
    "1856 parliamentary papers, pp. 291–292. Outram’s dispatch and the translated royal reply.",
    "https://upload.wikimedia.org/wikipedia/commons/0/04/Oude_Paper_Relating_To._%28IA_dli.ministry.04930%29.pdf#page=302",
  ],
  awadhProclamationExcerpt: [
    "Dacoitee in Excelsis, or The Spoliation of Oude",
    "Samuel Lucas, attributed, c. 1857, p. 143. Contemporary critique quoting the issued proclamation.",
    "https://upload.wikimedia.org/wikipedia/commons/f/f3/Dacoitee_in_excelsis%3B_or%2C_The_spoliation_of_Oude%2C_faithfully_recounted_%28IA_dacoiteeinexcels00lucarich%29.pdf#page=147",
  ],
  awadhRoyalReply: [
    "Wajid Ali Shah’s Reply to the Blue Book",
    "Charlotte Giles and Megan Eaton Robb, Library of Congress. The 1856 rebuttal and its later Urdu translation.",
    "https://blogs.loc.gov/international-collections/2021/08/highlighting-the-treasures-of-the-naqvi-collection-a-typewritten-urdu-translation-of-wajid-ali-shahs-reply-to-the-blue-book/",
  ],
  awadhMukherjee: [
    "The Rebellion in Awadh, 1857–58",
    "Rudrangshu Mukherjee, University of Oxford doctoral thesis. Land settlements and the spread of resistance.",
    "https://ora.ox.ac.uk/objects/uuid%3A0adc4519-d341-491f-ba72-955983cadfb2",
  ],
  awadhCole: [
    "Roots of North Indian Shi‘ism in Iran and Iraq",
    "Juan R. I. Cole, University of California Press. Awadh’s court and the Company’s growing influence.",
    "https://publishing.cdlib.org/ucpressebooks/public/book/roots-of-north-indian-shi-ism-in-iran-and-iraq-religion-and-state-in-awadh-1722-1859.html",
  ],
  crown: [
    "Government of the Raj 1858–1914",
    "UK Parliament",
    "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/government-of-the-raj-1858-1914/",
  ],
  crownAct1858: [
    "Government of India Act 1858, as enacted",
    "UK legislation archive, 21 & 22 Vict. c. 106. The transfer and the new governing offices.",
    "https://www.legislation.gov.uk/ukpga/Vict/21-22/106/contents/enacted",
  ],
  crownProclamationEnglish: [
    "Queen Victoria’s proclamation, full English transcription",
    "Proclamation of 1 November 1858, reprinted in George Dodd, 1859, pp. 623–624. Transcription by Project Gutenberg.",
    "https://www.gutenberg.org/cache/epub/53360/pg53360-images.html#Page_623",
  ],
  crownProclamationUrdu: [
    "The Queen’s Urdu",
    "Brannon D. Ingram, Victorian Literature and Culture. The proclamation’s translations, religious pledges and reception.",
    "https://doi.org/10.1017/S1060150323000736",
  ],
  crownPatrika1879: [
    "The Criminal Procedure Code",
    "Amrita Bazar Patrika, 8 May 1879. An Indian editorial invokes the 1858 pledge to challenge unequal jurisdiction.",
    "https://upload.wikimedia.org/wikipedia/commons/0/0d/Amrita_Bazar_Patrika_%28Weekly%29_%2808_May_1879%29.pdf#page=4",
  ],
  bourne: [
    "Views of India and the Himalayas",
    "The Metropolitan Museum of Art",
    "https://www.metmuseum.org/art/collection/search/283165",
  ],
  bourneExpeditionJournal: [
    "A Photographic Journey through the Higher Himalayas",
    "Samuel Bourne, The British Journal of Photography, 26 November 1869, p. 570. The opening instalment describes the expedition’s equipment and porters.",
    "https://archive.org/details/britishjournalof16unse/page/n586/mode/1up",
  ],
  bourneCommercialPractice: [
    "The success of Samuel Bourne in India",
    "Gary D. Sampson, History of Photography, 1992. Bourne’s commercial practice and the publication of his expedition accounts.",
    "https://architexturez.net/doc/az-cf-183504",
  ],
  bourneTripeProcess: [
    "Linnaeus Tripe: working methods",
    "Victoria and Albert Museum. Paper negatives, glass negatives and the production of prints.",
    "https://www.vam.ac.uk/articles/linnaeus-tripe-working-methods",
  ],
  bourneChintamonDirectory: [
    "Hurrichund Chintamon’s Bombay studio advertisement",
    "The Times of India Calendar and Directory, 1869, advertisements p. 82. Asiatic Society of Mumbai.",
    "https://upload.wikimedia.org/wikipedia/commons/9/96/The_Times_of_India_Calendar_and_Directory%2C_1869%2C_abridged_edition_%28IA_dli.granth.72169%29.pdf#page=350",
  ],
  bourneChintamonPortrait: [
    "Studio portrait of a group of Muslim men, Bombay",
    "British Library, Photo 1000/42(4329). A Chintamon print shown at the Paris Exhibition of 1867.",
    "https://searcharchives.bl.uk/catalog/041-003131006",
  ],
  terminus: ["Chhatrapati Shivaji Terminus", "UNESCO", "https://whc.unesco.org/en/list/945/"],
  terminusGazetteer: [
    "Greater Bombay District Gazetteer: Victoria Terminus",
    "Maharashtra State Gazetteers, Places",
    "https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/greater_bombay/places.html",
  ],
  terminusNomination: [
    "World Heritage nomination: the booking hall and its makers",
    "UNESCO nomination dossier, pp. 25–27, quoting a contemporary architectural account",
    "https://whc.unesco.org/uploads/nominations/945rev.pdf#page=52",
  ],
  terminusCraft: [
    "Stevens, Khanderao and Janardhan at Chhatrapati Shivaji Terminus",
    "Smarthistory",
    "https://smarthistory.org/shivaji-terminus-mumbai/",
  ],
  terminusRailwayArchitecture: [
    "The Image of Railway Architecture in Nineteenth-Century Bombay",
    "Shraddha Bhatawadekar on the railway company, design and imperial representation",
    "https://doi.org/10.1515/9783035626704-005",
  ],
  terminusBuildingNews: [
    "The terminus booking hall as illustrated in 1886",
    "The Building News, 22 October 1886",
    "https://commons.wikimedia.org/wiki/File:A_look_at_the_interior,_a_lithograph_from_%27The_Building_News%27,_1886.jpg",
  ],
  tribal: [
    "Tribals, Dikus and the Vision of a Golden Age",
    "NCERT / IIT Kanpur SATHEE",
    "https://sathee.iitk.ac.in/ncert-books/class-08/social-science/history-our-past-3/chapter-04-tribals-dikus-and-the-vision-of-a-golden-age/",
  ],
  birsaMartyrs: [
    "Birsa Munda in the Dictionary of Martyrs",
    "Indian Council of Historical Research and Ministry of Culture, vol. 4, pp. 76–77",
    "https://www.culture.gov.in/files/inline-documents/Martyrs_Vol_4_06_03_2019_6.pdf#page=93",
  ],
  birsaRoy: [
    "The Mundas and Their Country",
    "Sarat Chandra Roy, 1912. Central Secretariat Library scan, with photographs and a historical account.",
    "https://commons.wikimedia.org/wiki/File:The_Mundas_And_Their_Country.pdf",
  ],
  birsaPhotography: [
    "Capturing Birsa Munda: The Virtuality of a Colonial-Era Photograph",
    "Daniel J. Rycroft, Indian Folklore Research Journal 1, no. 4, 2004",
    "https://indianfolklore.org/index.php/ifrj/issue/view/67/67",
  ],
  birsaCommunity: [
    "Munda",
    "Tribal Welfare Research Institute, Jharkhand, on Munda history and community life",
    "https://www.trijharkhand.in/en/munda",
  ],
  birsaLand: [
    "Indigenous Agency: Customary Rights and Tribal Protection in Eastern India, 1830–1930",
    "Vinita Damodaran, History Workshop Journal",
    "https://academic.oup.com/hwj/article-abstract/76/1/85/2355470",
  ],
  birsaTenancy: [
    "The Chota Nagpur Tenancy Act, 1908",
    "Bengal Act VI of 1908, consolidated text, India Code",
    "https://www.indiacode.nic.in/bitstream/123456789/7796/1/the_chota_nagpur_tenancy_act%2C1908.pdf",
  ],
  nationalist: [
    "National Movement learning activities",
    "SCERT Delhi",
    "https://scert.delhi.gov.in/sites/default/files/SCERT/publication%2021-22/class-8_social_sciece_activity_english_medium.pdf",
  ],
  bengalPartitionStudy: [
    "Partition of Bengal, 1905",
    "Sufia Ahmed, Banglapedia, Asiatic Society of Bangladesh",
    "https://en.banglapedia.org/index.php?title=Partition_of_Bengal%2C_1905",
  ],
  bengalPartitionAnnulment: [
    "Annulment of Bengal Partition",
    "Banglapedia, Asiatic Society of Bangladesh",
    "https://en.banglapedia.org/index.php?title=Annulment_of_Bengal_Partition",
  ],
  bengalSwadeshiStudy: [
    "Partition of Bengal and the Swadeshi Movement",
    "Indira Gandhi National Open University, Modern India, unit 11",
    "https://egyankosh.ac.in/bitstream/123456789/19925/1/Unit-11.pdf",
  ],
  bengalPartitionDebate: [
    "House of Commons debate on the Partition of Bengal, 9 August 1905",
    "Historic Hansard, UK Parliament",
    "https://api.parliament.uk/historic-hansard/commons/1905/aug/09/adjournment-under-standing-order-no-10",
  ],
  bengalBoycottMemoir: [
    "The Boycott and ‘Swadeshi’ Movement",
    "Surendranath Banerjea, A Nation in Making (1925), chapter 19",
    "https://en.wikisource.org/wiki/A_Nation_in_Making/Chapter_19",
  ],
  bengalTagoreEssay: [
    "Our Swadeshi Samaj",
    "Rabindranath Tagore, English version in The Modern Review, April 1921",
    "https://en.wikisource.org/wiki/The_Modern_Review/Volume_29/Number_4/Our_Swadeshi_Samaj",
  ],
  bengalBharatMata: [
    "Bharat Mata, 1905",
    "Abanindranath Tagore, Victoria Memorial Hall, RBS27ANT",
    "https://museumsofindia.gov.in/repository/record/vmh_kol-RBS27ANT-16706",
  ],
  congressProceedings1885: [
    "Proceedings of the First Indian National Congress, Bombay, 28–30 December 1885",
    "Indian National Congress, second edition, Swadesamitran Press, Madras, 1905. Digital Library of India.",
    "https://archive.org/details/in.ernet.dli.2015.399248",
  ],
  congressEarlyOrganisation: [
    "The Early Organisation of the Indian National Congress, 1885–1920",
    "S. R. Mehrotra, India Quarterly",
    "https://doi.org/10.1177/097492846602200401",
  ],
  congressMcLane: [
    "Indian Nationalism and the Early Congress",
    "John R. McLane, Princeton University Press",
    "https://www.jstor.org/stable/j.ctt13x1cv8",
  ],
  congressFirstSession: [
    "The moderate phase and the first Congress session",
    "Indira Gandhi National Open University, History of India VIII",
    "https://egyankosh.ac.in/bitstream/123456789/89545/3/Unit-4.pdf#page=10",
  ],
  war: [
    "British Indian Army: Soldiers of the First World War",
    "National Army Museum / United Service Institution of India",
    "https://www.nam.ac.uk/whats-on/british-indian-army-soldiers-first-world-war",
  ],
  wwiMesopotamia: [
    "Mesopotamia campaign",
    "National Army Museum",
    "https://www.nam.ac.uk/explore/mesopotamia-campaign",
  ],
  wwiIndianLabour: [
    "Indian Labour Corps",
    "Radhika Singha, 1914-1918-online. International Encyclopedia of the First World War",
    "https://encyclopedia.1914-1918-online.net/article/indian-labour-corps/",
  ],
  wwiHomeFront: [
    "Responses to the War (India)",
    "1914-1918-online. International Encyclopedia of the First World War",
    "https://encyclopedia.1914-1918-online.net/article/responses-to-the-war-india/",
  ],
  wwiCensoredMail: [
    "Reports of the Censor of Indian Mails in France",
    "British Library, India Office Records, IOR/L/MIL/5/825–828",
    "https://searcharchives.bl.uk/catalog/038-000340714",
  ],
  amritsar: [
    "Jallianwala Bagh massacre",
    "House of Commons Library",
    "https://commonslibrary.parliament.uk/research-briefings/cdp-2019-0085/",
  ],
  amritsarCongressInquiry: [
    "Report of the commissioners appointed by the Punjab Sub-Committee, vol. I",
    "Indian National Congress, 1920, University of Toronto copy",
    "https://archive.org/details/reportofcommissi01indi",
  ],
  amritsarHunterInquiry: [
    "Disorders Inquiry Committee report, 1920",
    "Government of India, University of Michigan copy",
    "https://archive.org/details/ape9901.0001.001.umich.edu",
  ],
  amritsarTagore: [
    "Rabindranath Tagore’s letter to Viceroy Chelmsford, May 1919",
    "India of the Past, transcript of the published letter",
    "https://www.indiaofthepast.org/node/214",
  ],
  amritsarWagner: [
    "Amritsar 1919: An Empire of Fear and the Making of a Massacre",
    "Kim A. Wagner, Yale University Press",
    "https://yalebooks.yale.edu/book/9780300250718/amritsar-1919/",
  ],
  rowlattAct: [
    "Anarchical and Revolutionary Crimes Act, Act XI of 1919",
    "The Unrepealed General Acts, vol. VIII, transcribed by Victoria Institutions",
    "https://www.victoriainstitutions.com/books/read.php?book=lawsindia",
  ],
  rowlattCommittee: [
    "Sedition Committee report, 1918",
    "Government of India, Gokhale Institute of Politics and Economics catalogue",
    "https://dspace.gipe.ac.in/xmlui/handle/10973/33651",
  ],
  rowlattAllahabad: [
    "Speech at Allahabad, 11 March 1919",
    "M. K. Gandhi, Speeches and Writings, 3rd ed., 1922, Internet Archive",
    "https://archive.org/details/speechesandwriti032213mbp/page/n532/mode/1up",
  ],
  rowlattInquiry: [
    "Disorders Inquiry Committee report, 1920, p. 98",
    "Government of India, University of Michigan copy",
    "https://archive.org/details/ape9901.0001.001.umich.edu/page/n181/mode/1up",
  ],
  rowlattScholarship: [
    "The Reforms of 1919: Montagu–Chelmsford, the Rowlatt Act, Jails Commission, and the Royal Amnesty",
    "Durba Ghosh, Gentlemanly Terrorists, Cambridge University Press",
    "https://www.cambridge.org/core/books/gentlemanly-terrorists/reforms-of-1919-montaguchelmsford-the-rowlatt-act-jails-commission-and-the-royal-amnesty/D97CA2DF6D0AEBDD9AD2066DB1504C04",
  ],
  rowlattRepeal: [
    "Repeal status of Act XI of 1919",
    "Legislative Department, Government of India, obsolete laws report, p. 109",
    "https://www.legislative.gov.in/static/uploads/2025/06/e2ffa74dd0eec1ad1b2be30ae31053c6.pdf#page=122",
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
  act1935Text: [
    "Government of India Act 1935 as enacted",
    "UK Parliament, 2 August 1935, transcription at Constitution of India",
    "https://www.constitutionofindia.net/historical-constitution/government-of-india-act-1935/",
  ],
  act1935Federation: [
    "Rajya Sabha: Evolution, Powers and Position",
    "Rajya Sabha Secretariat, Rajya Sabha at Work, chapter 1, p. 1",
    "https://cms.rajyasabha.nic.in/UploadedFiles/Procedure/RajyaSabhaAtWork/English/1-20/CHAPTER1.pdf#page=1",
  ],
  act1935Madras: [
    "Origin and Growth of the Legislative Council in Tamil Nadu",
    "Rajya Sabha Secretariat, The Second Chamber, p. 229",
    "https://cms.rajyasabha.nic.in/UploadedFiles/ElectronicPublications/Chambe.pdf#page=229",
  ],
  act1935ProvincialAutonomy: [
    "Note on the Constitutional Impasse, July 1937",
    "Jawaharlal Nehru, The Nehru Archive",
    "https://nehruarchive.in/documents/note-on-the-constitutional-impasse-jul-1937-n558q9",
  ],
  act1935Bengal: [
    "Bengal Legislative Assembly",
    "Asiatic Society of Bangladesh, Banglapedia",
    "https://en.banglapedia.org/index.php/Bengal_Legislative_Assembly",
  ],
  act1935Resignations: [
    "The Congress Leaves Office, 31 October 1939",
    "Jawaharlal Nehru, The Nehru Archive",
    "https://nehruarchive.in/documents/the-congress-leaves-office-31-october-1939-64ool",
  ],
  act1935Hansard: [
    "India: Provincial Government, 22 April 1941",
    "UK Parliament, House of Lords Hansard",
    "https://api.parliament.uk/historic-hansard/lords/1941/apr/22/india-provincial-government",
  ],
  act1919Statute: [
    "Government of India Act 1919 as enacted",
    "UK Parliament, 9 & 10 Geo. 5 c. 101, 23 December 1919",
    "https://www.legislation.gov.uk/ukpga/Geo5/9-10/101/contents/enacted",
  ],
  act1919Proposals: [
    "Summary of Constitutional Reforms for India",
    "India Office, summary of the Montagu–Chelmsford proposals, 1918, pp. 12–13",
    "https://commons.wikimedia.org/wiki/File:Summary_of_constitutional_reforms_for_India_-_being_proposals_of_Secretary_of_State_Montagu_and_the_Viceroy,_Lord_Chelmsford_(IA_summaryofconstit00grea).pdf?page=16",
  ],
  act1919Rules: [
    "Punjab Legislative Council electoral qualifications",
    "Schedule II of the electoral rules, in H. N. Mitra’s 1921 compilation, pp. 229–231",
    "https://openarchive.in/docs/Collections%20of%20Statutes/The%20Govt%20Of%20India%20Act%201919%20Rules%20Thereunder%20And%20Govt%20Reports%201920%5B328p%2C1921%2CH.N.Mitra%5D.pdf#page=272",
  ],
  act1919Lords: [
    "Lord Sinha of Raipur and the Government of India Act 1919",
    "House of Lords Library, including the provincial division of subjects",
    "https://lordslibrary.parliament.uk/research-briefings/lln-2019-0153/",
  ],
  act1919Franchise: [
    "Enfranchisement, Political Participation and Political Competition: Evidence from Colonial India",
    "IZA discussion paper, Appendix Table A1 comparing provincial voter qualifications",
    "https://docs.iza.org/dp13476.pdf#page=35",
  ],
  act1919Women: [
    "Designing for Democracy",
    "Ornit Shani, How India Became Democratic, Cambridge University Press",
    "https://doi.org/10.1017/9781107705722.002",
  ],
  act1919Opening: [
    "Inauguration of the Indian Legislature in Delhi, 9 February 1921",
    "Council of State Debates, Parliament of India Digital Library",
    "https://eparlib.sansad.in/bitstream/123456789/760517/1/cosd_01_01_09-02-1921.pdf#page=7",
  ],
  gandhi: [
    "Mahatma Gandhi and the Nationalist Movement",
    "NCERT",
    "https://ncert.nic.in/textbook/pdf/lehs303.pdf",
  ],
  saltTaxEditorial: [
    "Salt Tax, Young India, 27 February 1930",
    "M. K. Gandhi, printed p. 68, University of Michigan copy",
    "https://commons.wikimedia.org/wiki/File:Gandhi_-_Young_India,_v._12,_1930.pdf?page=84",
  ],
  saltIrwinLetter: [
    "Letter to Lord Irwin, 2 March 1930",
    "M. K. Gandhi / Bucknell University, Living Gandhi Archive",
    "https://leaf.bucknell.edu/group/living-gandhi-archive/letter-lord-irwin-march-2-1930",
  ],
  saltMarchChronology: [
    "Dandi March and India’s Freedom Struggle",
    "Press Information Bureau, Government of India",
    "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2021/mar/doc202131601.pdf",
  ],
  saltAfterDandi: [
    "Post-Dandi March Events",
    "Gandhi Heritage Portal, Sabarmati Ashram Preservation and Memorial Trust",
    "https://www.gandhiheritageportal.org/post-dandi-march-events",
  ],
  saltDharasanaDispatch: [
    "Webb Miller’s dispatch from Dharasana, 22 May 1930",
    "United Press / New York Telegram, reprinted in the U.S. Congressional Record, 17 July 1930",
    "https://www.govinfo.gov/content/pkg/GPO-CRECB-1930-pt1-v73/pdf/GPO-CRECB-1930-pt1-v73-9.pdf#page=11",
  ],
  saltPhotojournalism: [
    "Salt and the National Imaginary: The Photojournalism of the Dandi Satyagraha",
    "Elisa deCourcy and Miles Taylor, South Asia: Journal of South Asian Studies / ANU repository",
    "https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/b23fce1a-ab04-477f-8d6b-a071d27b02eb/content",
  ],
  nonCooperationIgnou: [
    "Non-Cooperation and Khilafat Movements, 1919–1922",
    "Indira Gandhi National Open University, Unit 18",
    "https://egyankosh.ac.in/bitstream/123456789/20008/1/Unit-18.pdf",
  ],
  nonCooperationCalcuttaSpeech: [
    "Gandhi moves the Non-cooperation resolution at Calcutta, September 1920",
    "M. K. Gandhi, Swaraj in One Year, Ganesh & Co., 1921",
    "https://commons.wikimedia.org/wiki/File:Gandhi_-_Swaraj_in_one_year,_1921.pdf?page=7",
  ],
  nonCooperationBombayNotice: [
    "Boycott of foreign clothes, Bombay",
    "The Bombay Chronicle, 30 July 1921, p. 13",
    "https://commons.wikimedia.org/wiki/File:Boycott_of_foreign_clothes.jpg",
  ],
  nonCooperationJamia: [
    "History of Jamia Millia Islamia",
    "Jamia Millia Islamia, institutional history",
    "https://www.jmi.ac.in/About-Jamia/Profile/History/History",
  ],
  nonCooperationBardoli: [
    "Congress Working Committee resolutions at Bardoli, February 1922",
    "India in 1921–22, a report for Parliament, reproduced by the Gokhale Institute of Politics and Economics",
    "https://dspace.gipe.ac.in/xmlui/bitstream/handle/10973/21953/GIPE-000638-Contents.pdf?isAllowed=y&sequence=2#page=71",
  ],
  nonCooperationGandhiSuspension: [
    "The Crime of Chauri Chaura",
    "M. K. Gandhi, Young India, 16 February 1922",
    "https://www.gandhipedia150.in/static/data/highlighted_pdfs_output/Ahmedabad_volume22_book_174.pdf#page=3",
  ],
  quitIndiaResolution: [
    "Quit India Resolution: drafts and text adopted on 8 August 1942",
    "All-India Congress Committee, The Nehru Archive, section IV",
    "https://nehruarchive.in/documents/quit-india-resolution-5-august-1942-ljynq",
  ],
  quitIndiaSpeech: [
    "Gandhi’s Quit India speeches, 8 August 1942",
    "Mani Bhavan Gandhi Sangrahalaya",
    "https://www.gandhi-manibhavan.org/educational-resources/the-quit-india-speeches.html",
  ],
  quitIndiaCabinet: [
    "War Cabinet: possible action against Congress, 6 August 1942",
    "The National Archives, CAB 195/1, transcript p. 98",
    "https://cdn.nationalarchives.gov.uk/documents/cab_195_1_transcript.pdf#page=98",
  ],
  quitIndiaTelegram: [
    "Civil disobedience: telegram to the War Office, 17 August 1942",
    "The National Archives, WO 208/761A, source 6",
    "https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-one/#teaching-resource-source-6",
  ],
  quitIndiaHansard: [
    "India: debate on the arrests and wartime response, 11 September 1942",
    "UK Parliament, House of Commons Hansard",
    "https://api.parliament.uk/historic-hansard/commons/1942/sep/11/india-situation",
  ],
  quitIndiaRegional: [
    "Quit India Movement: local participation and repression",
    "Indira Gandhi National Open University, History of India VIII, unit 11",
    "https://www.egyankosh.ac.in/handle/123456789/89554",
  ],
  quitIndiaAruna: [
    "Aruna Asaf Ali and the flag at Gowalia Tank",
    "Press Information Bureau, Government of India",
    "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1704368&lang=2&reg=48",
  ],
  quitIndiaDetention: [
    "Aga Khan Palace and wartime detention",
    "Pune District, Government of Maharashtra",
    "https://pune.gov.in/en/tourist-place/aagakhan-palace/",
  ],
  famine: [
    "Murray to Cissel: warning about hunger in Bengal, 28 August 1943",
    "US Department of State, Office of the Historian",
    "https://history.state.gov/historicaldocuments/frus1943v04/d337",
  ],
  famine1943Inquiry: [
    "Famine Inquiry Commission: Report on Bengal, 1945",
    "Government of India, University of North Bengal Institutional Repository",
    "https://ir.nbu.ac.in/items/b5779506-b867-42a8-ac3d-72691cb8474a",
  ],
  famine1943Cabinet: [
    "Food situation in India: War Cabinet discussion, 12 January 1943",
    "The National Archives, CAB 195/2, transcript p. 57",
    "https://cdn.nationalarchives.gov.uk/documents/cab_195_2_transcript.pdf#page=57",
  ],
  famine1943Hansard: [
    "India: debate on the food situation, 4 November 1943",
    "UK Parliament, House of Commons Hansard",
    "https://api.parliament.uk/historic-hansard/commons/1943/nov/04/india-food-situation",
  ],
  famine1943Banglapedia: [
    "Famine, 1943",
    "Asiatic Society of Bangladesh, Banglapedia",
    "https://en.banglapedia.org/index.php?title=Famine,_1943",
  ],
  famine1943Sen: [
    "Ingredients of Famine Analysis: Availability and Entitlements",
    "Amartya Sen, The Quarterly Journal of Economics, 1981",
    "https://doi.org/10.2307/1882681",
  ],
  famine1943Debate: [
    "The Bengal Famine: an exchange on crop losses and food access",
    "Mark B. Tauger and Amartya Sen, The New York Review of Books, 2011",
    "https://www.nybooks.com/articles/2011/05/12/bengal-famine/",
  ],
  famine1943Demography: [
    "Making Famine History",
    "Cormac Ó Gráda, Journal of Economic Literature, 2007",
    "https://researchrepository.ucd.ie/server/api/core/bitstreams/f57a2154-08a1-44a8-b865-75d1d51a4fcb/content",
  ],
  famine1943Relief: [
    "Responses to famine and displacement in nineteenth and twentieth century India",
    "Overseas Development Institute, Humanitarian Policy Group, chapter 5",
    "https://media.odi.org/documents/9634.pdf#page=17",
  ],
  transfer: [
    "Indian independence, part two",
    "The National Archives",
    "https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-two/",
  ],
  transferMayPlan: [
    "Statement by the Cabinet Mission and the Viceroy, 16 May 1946",
    "UK Parliament, House of Lords debates",
    "https://hansard.parliament.uk/Lords/1946-05-16/debates/1c3973b1-ab17-44c5-9e82-16322708241a/IndiaStatementByTheCabinetMission",
  ],
  transferCmd6829: [
    "Cabinet Mission conference correspondence, May 1946",
    "His Majesty's Stationery Office, Cmd. 6829, digitised by the Gokhale Institute of Politics and Economics",
    "https://dspace.gipe.ac.in/xmlui/bitstream/handle/10973/52164/GIPE-039462-02.pdf?isAllowed=y&sequence=1",
  ],
  transferCongress: [
    "Congress resolution on the Cabinet Mission statement, 24 May 1946",
    "The Nehru Archive",
    "https://nehruarchive.in/documents/congress-resolution-on-the-cabinet-mission-statement-24-may-1946-lp7o7",
  ],
  transferLeague: [
    "The Muslim League withdraws from the Cabinet Mission plan, July 1946",
    "Constitution of India, Centre for Law and Policy Research",
    "https://www.constitutionofindia.net/blog/this-month-in-constitution-making-july-1946-muslim-league-walks-from-constitution-making-calls-for-direct-action/",
  ],
  transferSikhLetter: [
    "Santokh Singh's letter, 1 June 1946",
    "The National Archives, Partition of British India, source 2b",
    "https://cdn.nationalarchives.gov.uk/documents/education/partition-of-british-india.pdf#page=18",
  ],
  transferInterim: [
    "Nehru on the tasks of the Interim Government, 2 September 1946",
    "The Nehru Archive",
    "https://nehruarchive.in/documents/the-tasks-of-the-interim-government-2-september-1946-6npyo2",
  ],
  transferLeagueJoins: [
    "Nehru on the Interim Government and constitutional deadlock, 21 November 1946",
    "The Nehru Archive",
    "https://nehruarchive.in/documents/an-independent-sovereign-republic-21-november-1946-wdggq6",
  ],
  transferAssembly: [
    "First sitting of the Constituent Assembly, 9 December 1946",
    "Parliament of India, Constituent Assembly Debates",
    "https://eparlib.sansad.in/bitstream/123456789/762978/1/cad_09-12-1946.pdf",
  ],
  transferAssam: [
    "Constituent Assembly debate on grouping, 18 December 1946",
    "Constitution of India, Centre for Law and Policy Research",
    "https://www.constitutionofindia.net/debates/18-dec-1946/",
  ],
  transferScholarship: [
    "Towards Freedom–I: the Cabinet Mission and the dispute over grouping",
    "Indira Gandhi National Open University",
    "https://egyankosh.ac.in/bitstream/123456789/106095/1/MHI-109.pdf#page=281",
  ],
  partition: [
    "Partition of British India",
    "The National Archives",
    "https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/",
  ],
  partitionChronology: [
    "The Partition of India: chronology of the transfer, 1947",
    "Ian Talbot and Gurharpal Singh, Cambridge University Press",
    "https://assets.cambridge.org/97805216/72566/frontmatter/9780521672566_frontmatter.pdf#page=17",
  ],
  partitionMidnightAssembly: [
    "Constituent Assembly Debates: the midnight sitting, 14–15 August 1947",
    "Constitution of India, Centre for Law and Policy Research",
    "https://www.constitutionofindia.net/debates/14-aug-1947/",
  ],
  partitionGazette: [
    "Boundary Commission reports, Gazette of India Extraordinary, 17 August 1947",
    "Government of India, Legislative Department, notification F. 68/47-R",
    "https://upload.wikimedia.org/wikipedia/commons/8/80/Report_of_the_Bengal_Boundary_Commission_%28Radcliffe_Award%29.pdf",
  ],
  partitionSylhet: [
    "The Making and Unmaking of Assam-Bengal Borders and the Sylhet Referendum",
    "Ashfaque Hossain, Modern Asian Studies, Cambridge University Press",
    "https://www.cambridge.org/core/journals/modern-asian-studies/article/abs/making-and-unmaking-of-assambengal-borders-and-the-sylhet-referendum/A75509398FB7B75CF274CA11A399B581",
  ],
  partitionBengalMigration: [
    "The Spoils of Partition: Bengal and India, 1947–1967",
    "Joya Chatterji, Cambridge University Press, chapter 3 on refugees in West Bengal",
    "https://www.cambridge.org/core/books/spoils-of-partition/4164723F7B2A2D3370E4D0B22A066DEF/listing",
  ],
  partitionOralHistory: [
    "Survivors' oral histories of Partition",
    "The Partition Museum",
    "https://www.partitionmuseum.org/oral-history",
  ],
  partitionMuseum: [
    "How the Partition Museum was created at Amritsar Town Hall",
    "The Partition Museum",
    "https://www.partitionmuseum.org/about-us",
  ],
  partitionStamp: [
    "Commemorative postage stamp: Jai Hind 15 Aug 1947 – National Flag",
    "India Post, official stamps catalogue, issue dated 21 November 1947",
    "https://postagestamps.gov.in/Stamps_List.aspx",
  ],
} as const;

export const colonialSources = Object.fromEntries(
  Object.entries(entries).map(([key, [title, publisher, url]]) => [
    key,
    { id: `colonial-${key}`, title, publisher, url },
  ]),
) as Record<keyof typeof entries, HistoricalSource>;
