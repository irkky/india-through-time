import type { EarlyModernRecord } from "../early-modern/records";
import type { colonialSources } from "./sources";

export type ColonialRecord = Omit<EarlyModernRecord, "sources"> & {
  sources: (keyof typeof colonialSources)[];
};

const bengalFamine: ColonialRecord = {
  id: "colonial-bengal-famine",
  start: 1770,
  exact: true,
  title: "Bengal famine: revenue and rural catastrophe",
  region: "Bengal",
  theme: "Economy",
  civilization: "India under colonial rule",
  people: [],
  diagram: "network",
  description:
    "After drought and grain shortages in 1769, famine devastated Bengal in 1770. Its effects extended into Bihar.",
  background:
    "The East India Company had held revenue rights since 1765. Reports from Bengal warned in late 1769 that grain was scarce and revenue collections were likely to fall.",
  consequence:
    "Deaths and flight left land uncultivated. A 1772 Company dispatch described assessments on people who remained to cover rents lost when neighbours died or fled.",
  evidence:
    "Compare the drought warning in the 1769 letters with the 1772 dispatch on revenue collections. Both record what Company officials reported. Bankim’s later novel shows how the famine was remembered in Bengali literature.",
  significance:
    "Crop failure reduced the grain supply, while continued revenue demands made it harder for rural households to survive and for cultivation to recover.",
  limits:
    "No comprehensive census establishes the death toll. Contemporary estimates were uneven, and Company revenue figures do not measure how many people died.",
  scope:
    "1770 marks the famine’s peak. Grain shortages were already reported in 1769, and the consequences continued afterward.",
  sources: ["rural", "famine1770", "famine1769Letters", "famine1772Dispatch"],
  locator: "Hunter, Appendices A and B; McLane, chapter 10",
  related: ["diwani-1765", "colonial-permanent-settlement"],
};

const regulatingAct: ColonialRecord = {
  id: "colonial-regulating-act",
  start: 1773,
  exact: true,
  title: "Regulating Act: parliamentary oversight of Company rule",
  region: "Bengal and British administration",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["Warren Hastings"],
  diagram: "oral",
  description:
    "In 1773, Parliament created a Governor-General and Council of four at Fort William in Bengal and named Warren Hastings as the first Governor-General.",
  background:
    "The East India Company had acquired large territorial revenues in India. A financial crisis in 1772 and parliamentary investigations into Company affairs brought its government and finances under scrutiny.",
  consequence:
    "Council decisions were made by majority vote. The Act gave Bengal conditional oversight of other presidencies in matters of war and treaties. It also authorised the Crown to establish a Supreme Court at Fort William by charter in 1774.",
  evidence:
    "The printed Act sets out the council’s voting rules and requires the Company’s directors to pass revenue and government reports to British ministers. The 1774 letters patent describe the new court’s composition and powers.",
  significance:
    "Parliament changed how the Company governed Bengal and how officials in London could scrutinise its decisions. The Company remained in charge of territorial administration.",
  limits:
    "The Act left room for disputes between the Supreme Court and the Company government over jurisdiction. Pitt’s India Act introduced a stronger system of supervision in 1784.",
  scope:
    "1773 dates the Act. The Crown issued the charter for the Supreme Court at Fort William in 1774.",
  sources: ["regulation", "regulatingStatute", "regulatingCouncil", "fortWilliamCharter", "regulatingCourt"],
  locator: "13 Geo. III c. 63, §§ I and VII–IX; Letters Patent, 1774, printed p. 2",
  related: ["colonial-pitt-act", "colonial-crown-1858"],
};

const pittAct: ColonialRecord = {
  id: "colonial-pitt-act",
  start: 1784,
  exact: true,
  title: "Pitt's India Act: Company rule under stronger state control",
  region: "Company territories",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["William Pitt the Younger"],
  diagram: "oral",
  description:
    "In 1784, Parliament authorised the Crown to appoint up to six commissioners to a Board of Control. The Board could direct the East India Company’s civil, military and revenue affairs in India.",
  background:
    "The Regulating Act of 1773 had created the Governor-General and Council in Bengal and required reporting to ministers in Britain. Pitt’s government strengthened what ministers could do with that oversight.",
  consequence:
    "The Board could revise the Company directors’ dispatches and send confidential orders on war, peace and negotiations through a Secret Committee of up to three directors. The directors continued to manage Company trade.",
  evidence:
    "The opening clauses set out who could serve on the Board. Section VI describes its powers, and sections XV–XVII explain how confidential orders travelled and limit the Board’s role in appointing Company servants.",
  significance:
    "British ministers could now direct major decisions about Company territories in India through the Company’s own governing bodies.",
  limits:
    "The Act sets out formal powers. Company records show how officials used and contested those powers in practice. Company government continued until 1858.",
  sources: ["regulation", "pittActOpening", "pittActPowers", "pittActDispatches", "pittActCommittee"],
  locator: "24 Geo. III, sess. 2, c. 25, §§ I–VI and XV–XVII; Robertson, pp. 145–149",
  related: ["colonial-regulating-act", "colonial-crown-1858"],
};

const permanentSettlement: ColonialRecord = {
  id: "colonial-permanent-settlement",
  start: 1793,
  exact: true,
  title: "Permanent Settlement: fixing revenue, changing rural power",
  region: "Bengal",
  theme: "Economy",
  civilization: "India under colonial rule",
  people: ["Charles Cornwallis"],
  diagram: "network",
  description:
    "On 22 March 1793, Cornwallis proclaimed that the land revenue assessed under the ten-year settlement would be fixed permanently. The East India Company recognised zamindars, independent talukdars and other qualifying landholders as proprietors responsible for paying that assessment.",
  background:
    "The Company had experimented with different ways of collecting land revenue after acquiring the diwani in 1765. Officials hoped a permanent assessment would make receipts more predictable and encourage proprietors to invest in agriculture.",
  consequence:
    "Revenue arrears exposed estates to public sale. At the 1797 Burdwan auction, agents and servants bought many lots on the raja’s behalf, helping him retain control despite the sales.",
  evidence:
    "The proclamation identifies who owed the fixed assessment. The Burdwan auction account shows how estate holders could use intermediaries to retain control. Read both alongside regional studies of landholding and rent.",
  significance:
    "The settlement reshaped who could hold, collect rent from and lose estates. Cultivators paid rent to landholders, and the fixed sum payable to the Company gave cultivators no equivalent guarantee about their own rents.",
  limits:
    "The proclamation records the Company’s policy. Specific rents, tenure rights and local bargaining varied. Burdwan provides a district case, and the map gives geographical context for Bengal and Bihar.",
  sources: ["permanentProclamation", "permanentBurdwan", "countryside", "permanentBanglapedia", "rural"],
  locator: "Proclamation of 22 March 1793, arts. I–III, reprinted in Dutt, pp. 93–94. NCERT, Colonialism and the Countryside, §1.1.",
  related: ["diwani-1765", "colonial-bengal-famine", "colonial-indigo-1859"],
};

const srirangapatna: ColonialRecord = {
  id: "colonial-mysore-1799",
  start: 1799,
  exact: true,
  title: "Srirangapatna: the defeat of Tipu Sultan",
  region: "Mysore, Karnataka",
  theme: "States",
  civilization: "India under colonial rule",
  people: ["Tipu Sultan", "Krishnaraja Wodeyar III"],
  diagram: "network",
  description:
    "On 4 May 1799, an army led by General George Harris, with forces sent by the Nizam of Hyderabad, captured Tipu Sultan’s capital of Srirangapatna. Tipu died during the assault, which ended the Fourth Anglo-Mysore War.",
  background:
    "The fortified capital stood on an island in the Kaveri. An earlier siege had ended with the Treaty of Srirangapatna in 1792, when Tipu ceded territory. War resumed in 1799 amid rivalry over southern India and Company concerns about Tipu’s contacts with the French.",
  consequence:
    "The Company and Hyderabad took territory from Tipu’s former dominions. A smaller Mysore kingdom was re-established under the Wodeyar dynasty. Its ruler, Krishnaraja Wodeyar III, entered a subsidiary alliance that gave the Company a military role in the state.",
  significance:
    "The capture ended Tipu’s rule and expanded Company power in southern India. The settlement used both territorial annexation and a treaty with the restored Mysore court.",
  evidence:
    "The siege plan locates the attack on the northwest angle of the fort. A later regimental print presents the conquest from a British military perspective. The subsidiary treaty records the terms imposed after the battle.",
  limits:
    "The plan and print record the attackers’ perspective. The surviving Water Gate shows part of the fort as photographed in 2008. Kate Brittlebank’s study of Tipu’s dream register provides a different source for his court and political outlook.",
  scope: "The assault took place on 4 May 1799. The treaty extract records the settlement that followed later that year.",
  sources: ["mysoreCampaign", "mysoreSiegePlan", "mysoreTreaty", "mysoreCourt", "mysore", "expansion"],
  locator: "Beatson’s 1800 campaign account, siege-plan plate facing printed p. 144. Aitchison, vol. V, no. XXVIII, p. 158.",
  related: ["colonial-maratha-1818", "colonial-crown-1858"],
};

const paikaRebellion: ColonialRecord = {
  id: "colonial-paika-1817",
  start: 1817,
  exact: true,
  title: "Paika rebellion: resistance in Odisha",
  region: "Khordha, Odisha",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Buxi Jagabandhu"],
  diagram: "network",
  description:
    "In March 1817, Kandha groups from Ghumsar entered the Banapur area of Khordha and were joined by Paikas led by Buxi Jagabandhu, the former military commander of Khordha. Rebels attacked Company offices and the uprising spread to places including Puri and Pipili.",
  background:
    "The Paikas combined cultivation with military service, and many held land in return for that service. After the Company occupied coastal Odisha in 1803 and took control of Khordha, it resumed service lands. Changes in revenue collection and the Company’s salt monopoly added to local grievances.",
  consequence:
    "Company forces suppressed the main rising in 1817. Jagabandhu and supporters continued sporadic resistance, and he surrendered in 1825.",
  evidence:
    "Andrew Stirling describes the link between service land, cultivation and militia duty. Pyarimohan Acharya’s later Odia history recounts Jagabandhu’s grievances and the rising. Akio Tanabe compares how colonial officers, regional historians and later scholars have explained participation.",
  significance:
    "The rising brought together groups with different aims, including Paikas defending service rights, Kandha participants defending local autonomy, and people aggrieved by changes to land and livelihoods. It was a major challenge to early Company rule in Odisha.",
  limits:
    "Accounts disagree about the uprising’s reach, motives and political aims. Colonial records reflect officials’ priorities, and later histories and memorials show how the event was remembered.",
  scope: "1817 marks the main rising in Khordha and nearby areas. Jagabandhu’s surrender in 1825 belongs to its aftermath.",
  sources: ["paikaDistrict", "paikaTanabe", "paikaStirling", "paikaAcharya", "paikaAftermath", "paika"],
  locator: "Stirling, printed p. 61. Acharya, 1925 edition, printed pp. 141–143. Tanabe, International Journal of Asian Studies 17(1), pp. 1–18.",
  related: ["colonial-santhal-hul", "colonial-rebellion-1857"],
};

const marathaDefeat: ColonialRecord = {
  id: "colonial-maratha-1818",
  start: 1817,
  end: 1818,
  exact: true,
  title: "Maratha defeat and the expansion of Company supremacy",
  region: "Western and central India",
  theme: "States",
  civilization: "India under colonial rule",
  people: ["Baji Rao II", "Pratap Singh of Satara", "John Malcolm"],
  diagram: "network",
  description:
    "The Third Anglo-Maratha War ended the Peshwa’s rule. Baji Rao II’s forces fought at Khadki near Pune in November 1817. Company forces also fought the Bhonsles at Sitabuldi near Nagpur and the Holkars at Mahidpur. Baji Rao surrendered to John Malcolm on 3 June 1818.",
  background:
    "As Governor-General Hastings mobilised against the Pindaris in central India, the Company pressured Maratha rulers to accept new terms. The Peshwa, the Bhonsles of Nagpur, the Holkars of Indore and the Scindias of Gwalior each faced different military and diplomatic choices.",
  consequence:
    "The Company abolished the office of Peshwa, took over much of its territory, and pensioned Baji Rao II, who settled at Bithur. It recognised Pratap Singh as ruler of a smaller Satara state under its protection. The Treaty of Mandsaur imposed territorial and political concessions on the Holkars.",
  evidence:
    "Valentine Blacker’s campaign map marks frontiers and territorial transfers. Henry T. Prinsep’s account describes the terms Malcolm offered Baji Rao, including a proposed annual allowance of at least eight lakh rupees. Read the Mandsaur treaty for a separate settlement with another Maratha court.",
  significance:
    "The outcome extended Company supremacy across western and central India through both direct rule and treaties that constrained surviving states. At Koregaon, the Company commemoration of the January 1818 battle later became a site of Dalit remembrance, including for the Mahar soldiers who fought there.",
  limits:
    "Company officers’ maps and accounts prioritise their own campaigns and negotiations. The Koregaon obelisk and its later commemorations show how the meaning of the battle changed over time.",
  scope: "1817–1818 covers the main campaigns and the Peshwa’s surrender. Related operations continued into 1819, the final year shown on Blacker’s map.",
  sources: ["marathaGazetteer", "marathaSurrender", "marathaPrinsep", "marathaMandsaur", "marathaKoregaon", "marathaWada", "expansion"],
  locator: "British Library IOR/L/PS/19/2. Prinsep, vol. II, printed p. 276. Treaty of Mandsaur, January 1818.",
  related: ["colonial-mysore-1799", "colonial-rebellion-1857"],
};

const satiProhibition: ColonialRecord = {
  id: "colonial-sati-1829",
  start: 1829,
  exact: true,
  title: "Sati prohibition and contested social reform",
  region: "Bengal Presidency",
  theme: "Society",
  civilization: "India under colonial rule",
  people: ["Rammohun Roy", "William Bentinck"],
  diagram: "network",
  description:
    "On 4 December 1829, Governor-General William Bentinck in Council passed Regulation XVII. It made sati, the burning or burial alive of a Hindu widow, illegal in territories directly subject to the Bengal Presidency. Aiding or abetting the practice could be prosecuted as culpable homicide.",
  background:
    "Rammohun Roy published an argument against sati in Bengali and in English translation in 1818. He used a dialogue to dispute claims that Hindu scriptures required it. Indian opponents of the ban also invoked scripture and challenged the Company’s authority to intervene.",
  consequence:
    "Separate measures extended the prohibition to Madras and Bombay in 1830. Opponents petitioned against the Bengal regulation, and supporters submitted a counter-petition. The Privy Council dismissed the appeal in 1832.",
  evidence:
    "Compare Roy’s dialogue with the printed regulation. The dialogue stages a dispute about scripture and custom. The regulation specifies what officers were to do and how courts could treat those who assisted. The petition and parliamentary record show that the ban remained contested.",
  significance:
    "The prohibition altered criminal law and made local officials responsible for preventing the practice. The controversy raised questions about women’s lives, who could interpret religious tradition, and the reach of colonial government.",
  limits:
    "Printed arguments and official records rarely preserve widows’ own words. Lata Mani’s study asks whose views shaped the debate. The date of the regulation establishes the legal change and leaves its enforcement and women’s circumstances open to further evidence.",
  scope: "4 December 1829 dates the Bengal regulation. Madras and Bombay measures followed in 1830, and the appeal was dismissed in 1832.",
  sources: ["satiRegulation", "satiRoy", "satiPetition", "satiCounterPetition", "satiAppeal", "satiMani", "reform"],
  locator: "Bengal Regulation XVII, sections II–V, printed in The General Baptist Repository and Missionary Observer, 1830, p. 280. Roy, English Works, vol. II, pp. 121–138.",
  related: ["colonial-widow-remarriage", "colonial-girls-education"],
};

const englishEducation: ColonialRecord = {
  id: "colonial-education-1835",
  start: 1835,
  exact: true,
  title: "English education and the politics of knowledge",
  region: "British India",
  theme: "Education",
  civilization: "India under colonial rule",
  people: ["Thomas Babington Macaulay", "William Bentinck", "Rammohun Roy", "William Adam"],
  diagram: "oral",
  description:
    "On 2 February 1835, Thomas Babington Macaulay argued for using Company education funds to teach European literature and science through English. On 7 March, Governor-General William Bentinck in Council issued a resolution that gave English education priority in public spending.",
  background:
    "Officials debated whether education funds should support institutions teaching Sanskrit and Arabic or be redirected to English education. Indian thinkers also shaped the debate. In 1823, Rammohun Roy wrote to Lord Amherst urging investment in mathematics, natural philosophy, chemistry and anatomy.",
  consequence:
    "The resolution redirected patronage while continuing stipends for existing professors and students at institutions supervised by the Committee of Public Instruction. It ended new student stipends at those institutions. Bengali and other forms of local instruction continued, as William Adam’s survey documents.",
  evidence:
    "Read the Minute for Macaulay’s rationale, then the resolution for the funding decision and its exceptions. Compare Roy’s proposed curriculum with Adam’s account of families pooling fees and providing space for a Bengali school at Dharail.",
  significance:
    "The resolution made language and curriculum part of how the colonial state distributed educational opportunity. Roy’s appeal and the Dharail school show how Indians pursued education through public advocacy and local support.",
  limits:
    "The Minute states Macaulay’s position. The resolution concerns government patronage, with provisions for existing institutions. Adam’s account describes one school and its supporters within a survey of Nattore, so it offers a local case.",
  scope: "1835 dates the Minute and Bentinck’s resolution. Roy’s letter dates to 1823, and Adam’s Dharail account appeared in his second report, printed in 1836.",
  sources: ["educationMinute", "educationResolution", "educationRoy", "educationAdam", "educationDebates", "education"],
  locator: "Macaulay’s Minute, 2 February 1835. Bentinck’s resolution, 7 March 1835, Sharp document 32. Roy, English Works, vol. II, p. 327. Adam’s second report, 1868 collection, p. 95.",
  related: ["colonial-sati-1829", "colonial-girls-education"],
};

const girlsEducation: ColonialRecord = {
  id: "colonial-girls-education",
  start: 1848,
  exact: true,
  title: "Girls' education: the Phules' work in Pune",
  region: "Pune, Maharashtra",
  theme: "Education",
  civilization: "India under colonial rule",
  people: ["Savitribai Phule", "Jyotirao Phule", "Mukta Salve"],
  diagram: "oral",
  description:
    "Savitribai and Jyotirao Phule began a school for girls in Pune in 1848. Bhide Wada is associated with that early work. After an interruption, their girls’ school work resumed in 1851, with Savitribai teaching and serving as headmistress in the expanding initiative.",
  background:
    "Gender and caste restricted access to schooling. Missionaries and other educators had already opened girls’ schools in western India. The Phules’ programme challenged caste exclusion as well as restrictions on girls’ education.",
  consequence:
    "In 1852 the Phules and their associates pursued a related school initiative for children from the Mahar and Mang communities. In 1855, their pupil Mukta Salve published a Marathi essay describing caste discrimination and the barriers to learning that her communities faced.",
  evidence:
    "Read Salve’s essay for a pupil’s account of caste and access to learning. Compare it with page 24 of the Education Commission report, which identifies Jyotirao in connection with the 1851 school.",
  significance:
    "The schools challenged entrenched social exclusion through access to learning. Salve’s essay shows how a pupil could use literacy to make her own arguments about caste in print.",
  limits:
    "The 1883 report looks back on the 1851 school and gives little detail about teachers or pupils. Salve’s essay offers one pupil’s perspective. The Bhide Wada photograph documents the site in 2021.",
  scope: "1848 dates the start of the Phules’ girls’ school work in Pune. The girls’ schools resumed in 1851, Salve’s essay appeared in 1855, and the commission report was printed in 1883.",
  sources: ["phule", "phuleLecture", "phuleSchoolHistory", "phuleBhideWada", "phuleSalve", "phuleCommission"],
  locator: "Hari Narake, ‘Dnyanjyoti Savitribai Phule’, pp. 12–13. Gyanodaya, 15 February and 1 March 1855. Report of the Indian Education Commission, 1883, p. 24, section 29.",
  related: ["colonial-education-1835", "colonial-widow-remarriage"],
};

const punjabAnnexation: ColonialRecord = {
  id: "colonial-punjab-1849",
  start: 1848,
  end: 1849,
  exact: true,
  title: "Anglo-Sikh war and the annexation of Punjab",
  region: "Punjab",
  theme: "States",
  civilization: "India under colonial rule",
  people: ["Duleep Singh", "Maharani Jind Kaur", "Diwan Mulraj", "Sher Singh Attariwala", "Lord Dalhousie"],
  diagram: "network",
  description:
    "A revolt at Multan in 1848 widened into the Second Anglo-Sikh War. The battle at Chillianwala on 13 January 1849 was inconclusive and costly. Company forces won a decisive victory at Gujrat on 21 February. The East India Company annexed Punjab on 29 March 1849.",
  background:
    "After the First Anglo-Sikh War, the 1846 settlements expanded British control over the Lahore court while the young Duleep Singh remained maharaja. The removal of his mother, Maharani Jind Kaur, from power deepened tensions. In April 1848 the killing of two British officers in Multan precipitated an uprising associated with Diwan Mulraj.",
  consequence:
    "The terms required Duleep Singh to give up sovereignty on behalf of himself and his successors. They provided for the confiscation of Lahore state property, the surrender of the Koh-i-Noor to Queen Victoria, and a pension. Company administration replaced the Lahore kingdom’s government.",
  evidence:
    "Use William Allen’s 1849 map to locate the campaign region. Compare the lithograph’s view of Chillianwala with the written terms from Lahore, especially the clauses on sovereignty and state property.",
  significance:
    "Annexation ended the sovereignty of the Lahore kingdom and extended direct Company rule across Punjab. The terms show how the Company used a military victory to transfer political authority and control over state property.",
  limits:
    "The lithograph follows a British officer’s sketch and focuses on one regiment’s charge. The printed terms give the official clauses, while the map represents nineteenth-century geography and political boundaries. Punjabi and civilian accounts are needed to understand how the war and annexation were experienced locally.",
  scope: "1848–1849 dates the Second Anglo-Sikh War and its settlement. Multan, Chillianwala, Gujrat and Lahore are in present-day Pakistan. The historical Punjab extended across areas now in India and Pakistan.",
  sources: ["punjab", "punjabLahoreCourt", "punjabGrewal", "punjabAnnexationTerms", "punjabAnnexationProclamation"],
  locator: "National Army Museum, Second Sikh War. C. U. Aitchison, A Collection of Treaties, Engagements, and Sunnuds, vol. II, no. LXVIII, pp. 271–272. Annexation proclamation, 29 March 1849.",
  related: [],
};

const bombayThaneRailway: ColonialRecord = {
  id: "colonial-railway-1853",
  start: 1853,
  exact: true,
  title: "Bombay to Thane: passenger rail begins",
  region: "Mumbai and Thane",
  theme: "Technology",
  civilization: "India under colonial rule",
  people: [],
  diagram: "network",
  description:
    "On 16 April 1853, the Great Indian Peninsula Railway ran its ceremonial opening train from Bori Bunder in Bombay to Thane, about 34 kilometres away. Regular public service began on Monday, 18 April.",
  background:
    "The railway was built by a private company under a colonial system that guaranteed returns to investors. The line began at a temporary terminus at Bori Bunder and crossed low ground around Sion. Railway construction connected the port with its inland markets.",
  consequence:
    "The extension from Thane to Kalyan opened on 1 May 1854. It required viaducts across Thane Creek and tunnels inland. As the network expanded, railways changed how people travelled and how goods moved between inland markets and Bombay’s port.",
  evidence:
    "Compare the three fare classes and advertised stops in the timetable with the June 1853 engravings of the line. The later photographs show the infrastructure that helped carry the railway beyond the original route.",
  significance:
    "The opening introduced scheduled passenger rail on the Bombay–Thane route. The timetable shows what passengers could plan around: departures, intermediate stops and different fares for the same trip.",
  limits:
    "This milestone concerns regular public passenger service. Earlier experimental and industrial lines had operated elsewhere. The timetable is a modern rendition of a period notice. The press engravings and later photographs show different kinds of evidence for the route and its expansion.",
  scope: "16 April 1853 dates the inaugural run. The published notice advertised regular services from 18 April. Victoria Terminus, now Chhatrapati Shivaji Maharaj Terminus, was built decades after the temporary Bori Bunder station.",
  sources: ["railwayGazetteer", "railwayOpeningPress", "railwayPublicNotice", "railwayOpeningDates", "railwayGuarantees", "railwayBoriBunder", "railway"],
  locator: "The Illustrated London News, 4 June 1853, vol. 22, no. 625, pp. 436–438. Bombay Times passenger notice, 8 April 1853. Maharashtra State Gazetteers, Greater Bombay District, Communication.",
  related: ["colonial-terminus"],
};

const woodDespatch: ColonialRecord = {
  id: "colonial-wood-despatch",
  start: 1854,
  exact: true,
  title: "Wood's Despatch: an educational framework",
  region: "British India",
  theme: "Education",
  civilization: "India under colonial rule",
  people: ["Charles Wood"],
  diagram: "oral",
  description:
    "On 19 July 1854, the East India Company’s Court of Directors sent Despatch No. 49 to the Governor-General of India in Council. Associated with Charles Wood, president of the Board of Control, it proposed a system from elementary schools to universities, with education departments, inspection, teacher training and grants for eligible schools.",
  background:
    "The despatch carried forward the colonial aim of spreading European knowledge. It gave Indian languages a role in broadening elementary instruction and relied on English for advanced study of European literature and science. It also called for support for girls’ education, which Indian educators and philanthropists were already pursuing.",
  consequence:
    "Universities were incorporated at Calcutta, Bombay and Madras in 1857. The Calcutta act placed examinations and degrees at the centre of the new institution. In Bengal, a later government report recorded a mix of grants, model vernacular schools and support for existing local schools.",
  evidence:
    "Read the despatch for the proposals, then look at Calcutta’s incorporation act for powers the legislature actually granted. Compare both with the 1867 report’s account of elementary schools in Bengal.",
  significance:
    "Government gained new ways to shape schooling through inspection, funding and examinations. The despatch’s distinction between languages of instruction mattered in practice. In Odisha, the shortage of Odia-speaking teachers and suitable textbooks became part of a dispute over which language schools should use.",
  limits:
    "The despatch records policy intentions. The Bengal figures cover specific schools and districts reported to officials. Access and teaching conditions varied by region and community, and the university photograph shows later building work in Bombay.",
  scope: "19 July 1854 dates the despatch. The university acts followed in 1857. The 1867 report looks back on early implementation, and Bombay’s Convocation Hall was completed in 1874.",
  sources: ["education", "woodDespatchText", "woodDespatchFramework", "woodCalcuttaAct", "woodSchoolReport", "woodLanguagePractice", "woodBombayHall"],
  locator: "Despatch No. 49, 19 July 1854. Act II of 1857, 24 January, in The Calcutta University Calendar, 1867–68, p. 2. A. M. Monteath, Note on the State of Education in India, §§151–156.",
  related: ["colonial-education-1835", "colonial-girls-education"],
};

const santhalHul: ColonialRecord = {
  id: "colonial-santhal-hul",
  start: 1855,
  end: 1856,
  exact: true,
  title: "Santhal Hul: land, debt and self-rule",
  region: "Damin-i-Koh and neighbouring eastern districts",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Sidhu Murmu", "Kanhu Murmu", "Chand Murmu", "Bhairab Murmu"],
  diagram: "network",
  description:
    "In 1855, Santal communities rose against moneylenders, zamindars and East India Company authority. Sidhu and Kanhu Murmu and their brothers Chand and Bhairab helped lead the Hul, or uprising. The gathering at Bhognadih in present-day Jharkhand is commemorated on 30 June.",
  background:
    "Company officials encouraged Santal families to settle and cultivate land in the Damin-i-Koh near the Rajmahal Hills. As cultivation expanded, revenue demands, high-interest debts and pressure from landlords put families’ control of that land at risk.",
  consequence:
    "Company forces suppressed the uprising by early 1856. Act XXXVII received assent on 22 December 1855, during the suppression. It removed specified tracts from much of the ordinary Bengal legal system and placed them under specially appointed officers in the district that became the Santal Parganas.",
  evidence:
    "Read the act for the changes in colonial administration and the later map for the district’s geography. Raya Soren’s account based on Chotrae Desmanjhi’s oral history brings a Santal perspective from Bhognadih into the record.",
  significance:
    "The Hul confronted the institutions that controlled land, credit and justice. Its leaders asserted Santal political authority, and Santal accounts also give religious meaning to their call to rise. The revolt remains part of public memory through Hul Diwas.",
  limits:
    "The illustrated newspaper and the act reflect British institutions and use colonial language. The story told by Chotrae Desmanjhi was recorded later and preserves a local perspective. Sources differ on the exact opening date and the scale of casualties.",
  scope: "1855–1856 covers the uprising and its suppression. The act was passed in December 1855. The 1905 map shows the later district and its railways.",
  sources: ["countryside", "hulDistrictHistory", "hulAndersen", "hulCarrin", "hulCommunityAccount", "hulParganasAct", "hulRemembrance"],
  locator: "Act XXXVII of 1855, preamble, clauses I–II and schedule. Endangered Archives Programme, EAP1300/1/6. NCERT, Colonialism and the Countryside, discussion of Santal settlement and the Hul.",
  related: ["colonial-paika-1817", "colonial-rebellion-1857"],
};

const widowRemarriage: ColonialRecord = {
  id: "colonial-widow-remarriage",
  start: 1856,
  exact: true,
  title: "Widow remarriage: law and social opposition",
  region: "British India",
  theme: "Society",
  civilization: "India under colonial rule",
  people: ["Ishwarchandra Vidyasagar", "Radhakanta Deb", "Kalimati Devi", "Pandita Ramabai"],
  diagram: "network",
  description:
    "Act XV of 1856 received the Governor-General’s assent on 25 July. It removed a Hindu woman’s previous marriage or betrothal to a deceased person as a ground for invalidating her new marriage or treating its children as illegitimate.",
  background:
    "Custom varied across caste communities and regions. In Bengal, Ishwarchandra Vidyasagar published two Bengali tracts in 1855 and petitioned for a change in the law, drawing on Sanskrit texts as well as the hardships of widowhood. Radhakanta Deb and other petitioners opposed the bill on grounds of religious law and established custom.",
  consequence:
    "Section II ended specified maintenance and inheritance interests in a late husband’s estate upon remarriage. Section V preserved other property rights subject to the Act’s exceptions. Kalimati Devi’s marriage to Sris Chandra Vidyaratna in Calcutta on 7 December 1856 was an early public example under the Act.",
  evidence:
    "Compare Vidyasagar’s Bengali tract with the March 1856 counter-petition reprinted by Subal Chandra Mitra. Read sections I, II and V together, then turn to Pandita Ramabai’s later account of how age and family circumstances shaped the treatment of high-caste widows.",
  significance:
    "The Act changed what courts would recognise. The estate provisions show how the decision to remarry could affect a widow’s material support, while family and community pressure continued to shape her choices.",
  limits:
    "Petitions document organised public positions. The Act records legal rules, and one public marriage gives only a local example. Ramabai’s account was published in 1887 and focuses on high-caste Hindu women.",
  scope: "1856 dates the Act and Kalimati Devi’s remarriage. Vidyasagar’s Bengali tracts first appeared in 1855. The gallery includes an 1884 edition of his work and a 1902 reprint of the opposition petition.",
  sources: ["reform", "widowRemarriageAct", "widowVidyasagar", "widowMitra", "widowKalimati", "widowNair", "widowRamabai"],
  locator: "Act XV of 1856, preamble and sections I, II and V. Subal Chandra Mitra, Isvar Chandra Vidyasagar, 1902, chapter XVI, pp. 309 and 318. Pandita Ramabai, The High-Caste Hindu Woman, 1887, chapter V, p. 70.",
  related: ["colonial-sati-1829", "colonial-girls-education"],
};

const awadhAnnexation: ColonialRecord = {
  id: "colonial-awadh-1856",
  start: 1856,
  exact: true,
  title: "Awadh annexation: grievances before rebellion",
  region: "Awadh, present-day Uttar Pradesh",
  theme: "States",
  civilization: "India under colonial rule",
  people: ["Wajid Ali Shah", "James Outram", "Lord Dalhousie"],
  diagram: "network",
  description:
    "On 7 February 1856 the East India Company took over the government of Awadh. Wajid Ali Shah had refused to sign the treaty put before him by the British Resident, James Outram. Governor-General Lord Dalhousie’s administration justified annexation by alleging misgovernment. A published reply in the king’s name challenged the charges and the Company’s reading of its treaty obligations.",
  background:
    "Under the 1801 treaty, Awadh ceded extensive territory to the Company and became more dependent on its military support. The kingdom retained its own ruler, court and administration in Lucknow until 1856. The annexation displaced Wajid Ali Shah, who left for Calcutta, and disrupted court patronage and employment.",
  consequence:
    "The Company’s first revenue settlement of 1856–57 bypassed many taluqdars, or estate holders, by dealing directly with village proprietors. Loss of villages and heavy assessments fuelled disaffection in parts of the countryside. Many Bengal Army sepoys came from Awadh and had family ties to those communities.",
  evidence:
    "Compare Outram’s report of taking charge with the translated reply from the king printed beneath it. A contemporary critic quotes the proclamation’s claim to permanent rule. The earlier rupee shows the authority under which coinage was issued in Lucknow before annexation.",
  significance:
    "The removal of the king, changes to land revenue and the close ties between sepoys and villages help explain how the rebellion of 1857 spread through Awadh.",
  limits:
    "Official correspondence and the court’s rebuttal present competing accounts of the takeover. Neither gives a district-by-district picture of how rural households experienced it. Beato’s gateway photograph records the aftermath of the later fighting in Lucknow.",
  scope: "1856 dates the annexation. The first revenue settlement continued into 1857, and the fighting in Awadh extended into 1858.",
  sources: ["rebellion", "awadhParliamentaryPapers", "awadhProclamationExcerpt", "awadhRoyalReply", "awadhMukherjee", "awadhCole"],
  locator: "Oude: Papers Relating to, 1856, pp. 291–292, Outram’s 7 February dispatch and sub-enclosure A. Dacoitee in Excelsis, p. 143, quotes the proclamation.",
  related: ["colonial-rebellion-1857"],
};

const rebellion1857: ColonialRecord = {
  id: "colonial-rebellion-1857",
  start: 1857,
  end: 1858,
  exact: true,
  title: "1857: soldiers and civilians challenge Company rule",
  region: "North and central India",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Bahadur Shah Zafar", "Begum Hazrat Mahal", "Lakshmibai", "Nana Sahib", "Kunwar Singh"],
  diagram: "network",
  description:
    "Bengal Army sepoys rebelled at Meerut on 10 May 1857 and entered Delhi the next day. They sought the support of Mughal emperor Bahadur Shah Zafar, who became the symbolic head of the rebellion. Some soldiers were joined by townspeople and villagers, and distinct centres of resistance formed across northern and central India.",
  background:
    "Reports that new rifle cartridges were greased with cow and pig fat sharpened fears of religious interference. Service grievances, the annexation of states and disputes over land revenue also fed resistance. In Awadh, Begum Hazrat Mahal acted as regent for Birjis Qadr. Other centres included Kanpur under Nana Sahib, Jhansi under Lakshmibai and the Shahabad district of Bihar, where Kunwar Singh led resistance.",
  consequence:
    "British forces retook Delhi in September 1857 and Lucknow in March 1858. The fighting and reprisals killed civilians as well as combatants. Bahadur Shah Zafar was tried and exiled to Rangoon. Parliament transferred the Company’s governing powers to the British Crown in 1858.",
  evidence:
    "The Azamgarh Proclamation appealed to different groups, including landholders, merchants, artisans and religious figures. The gallery shows a page from the nineteenth-century English reprint. Compare its promises with the atlas map’s choice of centres and the photographs of Zafar in custody and the damaged Lucknow Residency.",
  significance:
    "A military revolt became a wider challenge to Company rule where soldiers and civilians found common cause. Alliances and aims varied across regions, and some Indian rulers and troops supported the British. The uprising and its suppression reshaped who governed British India.",
  limits:
    "The proclamation offers one rebel appeal, and its authorship is debated. The 1912 atlas follows a military focus. The two photographs document captivity and damage after fighting, leaving much of civilian participation outside the frame.",
  scope: "1857–1858 covers the main phase of the rebellion and the transfer to Crown rule. Some resistance and suppression continued into 1859.",
  sources: ["rebellion", "rebellionProclamation", "rebellionMukherjee", "rebellionBender", "rebellionHazratMahal", "rebellionBihar"],
  locator: "Charles Ball, The History of the Indian Mutiny, vol. II, pp. 630–632. English text published in the Delhi Gazette on 29 September 1857. Getty accession 2007.26.204.1. Wellcome image 574503i.",
  related: ["colonial-awadh-1856", "colonial-crown-1858", "colonial-santhal-hul"],
};

const crownTransfer: ColonialRecord = {
  id: "colonial-crown-1858",
  start: 1858,
  exact: true,
  title: "Crown rule replaces Company government",
  region: "British India and princely states",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["Queen Victoria", "Lord Canning", "Begum Hazrat Mahal"],
  diagram: "oral",
  description:
    "The Government of India Act received royal assent on 2 August 1858. It transferred the East India Company’s governing powers to the British Crown. In Britain, a secretary of state exercised those powers with a fifteen-member Council of India. Lord Canning remained governor-general and was named the first viceroy.",
  background:
    "The uprising of 1857–58 prompted Parliament to reorganise imperial government. The statute transferred power. On 1 November 1858, the proclamation published at Allahabad (now Prayagraj) announced the change to India’s princes, chiefs and people. Authorities distributed the proclamation in several languages.",
  consequence:
    "The Crown pledged to honour existing treaties with Indian princes and to refrain from interference in its subjects’ religious belief and worship. It offered clemency after the uprising on specified terms. Princely states continued alongside directly administered territories. In Awadh, Begum Hazrat Mahal challenged the proclamation and asked why the Crown had not restored the kingdom.",
  evidence:
    "Read the Act’s opening transfer clauses alongside the proclamation’s promises about treaties, worship and the law. Follow the English text across both pages of the 1859 reprint. In 1879, the Amrita Bazar Patrika cited the proclamation to challenge unequal criminal jurisdiction for Indians and Europeans.",
  significance:
    "The transfer put Company territories under direct Crown government. It also gave Indian readers public pledges they could cite when challenging colonial policy.",
  limits:
    "The royal pledges describe what the government promised. They leave open how officials treated people in practice. Hazrat Mahal’s response and the later newspaper editorial give two distinct Indian critiques. The photographs document colonial Calcutta and belong to the period around the transfer.",
  scope: "1858 dates the Act and the proclamation. The cited reprint appeared in 1859 and the newspaper editorial in 1879.",
  sources: ["crown", "crownAct1858", "crownProclamationEnglish", "crownProclamationUrdu", "rebellionHazratMahal", "crownPatrika1879"],
  locator: "21 & 22 Vict. c. 106, sections I–III and VII. Proclamation of 1 November 1858, reprinted in George Dodd, pp. 623–624. Amrita Bazar Patrika, 8 May 1879, The Criminal Procedure Code.",
  related: ["colonial-rebellion-1857", "colonial-act-1919"],
};

const indigoRevolt: ColonialRecord = {
  id: "colonial-indigo-1859",
  start: 1859,
  end: 1860,
  exact: true,
  title: "Indigo revolt: cultivators refuse coercive production",
  region: "Bengal",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Hadji Mulla", "Dinabandhu Mitra", "Harishchandra Mukherjee", "Ashley Eden"],
  diagram: "network",
  description:
    "In 1859, indigo cultivators in Bengal began refusing to sow for European planters. Nadia and Jessore were among the first districts affected. The movement spread through collective refusals and boycotts, with confrontations in some areas.",
  background:
    "Export demand made indigo valuable to planters. On land cultivated by ryots, or tenant cultivators, advances committed households to delivering the crop at prices set by planters. Low returns, recurring debts and pressure to sow on land suited to food crops fuelled resistance. Some village headmen and landlords backed the cultivators, and Bengali publicists drew wider attention to their grievances.",
  consequence:
    "The Bengal government appointed the Indigo Commission in 1860. The inquiry criticised coercion and concluded that cultivators could refuse future indigo contracts while remaining bound by existing ones. Production contracted sharply in Bengal over the following years, while indigo cultivation expanded in Bihar.",
  evidence:
    "Compare Grant’s engraving of the harvest with the commission’s record of Ashley Eden describing the seizure of cattle from cultivators who refused to sow. Read Hadji Mulla’s June 1860 testimony in the NCERT excerpt, then consider how Dinabandhu Mitra’s Nil Darpan brought the effects on rural households to a wider audience.",
  significance:
    "Collective refusal challenged the planters’ ability to dictate what cultivators grew. It also forced a public inquiry into the contracts and coercion behind the export trade.",
  limits:
    "Eden spoke as a colonial magistrate. Hadji Mulla’s testimony records one cultivator’s answers in the commission’s published proceedings. Nil Darpan is a drama. Grant’s engraving and Simpson’s later factory watercolour show work and equipment, leaving the conflict over land, prices and debt outside the frame.",
  scope: "1859–1860 dates the main phase covered here and the commission inquiry. Resistance continued in parts of Bengal into the early 1860s. Gandhi’s Champaran campaign took place in Bihar in 1917.",
  sources: ["rural", "indigoCommissionMinutes", "indigoBanglapedia", "indigoGrant", "indigoNilDarpan", "indigoPlantations"],
  locator: "Minutes of Evidence before the Indigo Commission, 21 July 1860, p. 4. NCERT, Ruling the Countryside, source 3, reproduces Hadji Mulla’s testimony from the Minutes of Evidence, vol. II, p. 67. Colesworthy Grant, Rural Life in Bengal, p. 116. Nil Darpan, 1861 English edition.",
  related: ["colonial-permanent-settlement", "colonial-deccan-riots"],
};

const colonialPhotography: ColonialRecord = {
  id: "colonial-bourne-photography",
  start: 1863,
  end: 1870,
  exact: false,
  title: "Photography: framing India for colonial audiences",
  region: "Indian cities and the Himalayas",
  theme: "Culture",
  civilization: "India under colonial rule",
  people: ["Samuel Bourne", "Linnaeus Tripe", "Hurrichund Chintamon"],
  diagram: "network",
  description:
    "Samuel Bourne arrived in India in 1863 and made landscape and architectural photographs for the commercial market. He undertook three Himalayan expeditions and also photographed cities such as Benares, now Varanasi. Studios sold prints that could travel far beyond the places they depicted.",
  background:
    "The 1866 expedition relied on Ladakhi porters who carried cameras, glass plates, chemicals, tents and supplies. Bourne used wet collodion, which required preparing and developing the plates before they dried. An earlier government photographer, Linnaeus Tripe, used a waxed paper negative for his 1858 view of the Teppa-kulam in Madurai.",
  consequence:
    "Commercial and government photography helped shape how distant audiences saw India. Indian photographers also marketed their own work. Hurrichund Chintamon’s 1869 Bombay advertisement offered card-mounted portraits of Indian princes, views of Bombay and photographic enlargements.",
  evidence:
    "Read Bourne’s account of packing for the journey, then compare the small figures in the Manirung Pass print with the scale and viewpoint of his Benares panorama. Chintamon’s advertisement reveals what a commercial studio offered to customers.",
  significance:
    "Reading a print alongside the records of its production and sale brings porters, photographic processes and studio audiences into the history of the image.",
  limits:
    "The opening instalment gives Bourne’s perspective on expedition labour and describes the Ladakhi porters collectively. Studio advertisements establish what a business offered, while sales and sitters’ experiences require other records.",
  scope: "1863–1870 is an approximate window for Bourne’s Indian practice and the publication of his expedition accounts. Tripe’s 1858 print is included as an earlier comparison.",
  sources: ["bourne", "bourneExpeditionJournal", "bourneCommercialPractice", "bourneTripeProcess", "bourneChintamonDirectory", "bourneChintamonPortrait"],
  locator: "The British Journal of Photography, vol. 16, 26 November 1869, p. 570. The Times of India Calendar and Directory, 1869, advertisements p. 82. The Met 2005.100.499 (99) and 2005.100.381.1.4. LACMA M.90.24.60.",
  related: [],
};

const deccanRiots: ColonialRecord = {
  id: "colonial-deccan-riots",
  start: 1875,
  exact: true,
  title: "Deccan riots: debt and agrarian protest",
  region: "Western Deccan",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: [],
  diagram: "network",
  description:
    "On 12 May 1875, cultivators gathered in the market village of Supa, then in Poona district. They targeted lenders’ shops and houses, seized account books and debt bonds, and burned records. Similar protests spread across parts of Poona and Ahmednagar districts.",
  background:
    "Cultivators borrowed to meet land revenue payments and farm expenses. British demand for Indian cotton rose during the American Civil War. After the war, prices fell and credit became harder to obtain. Disputes over interest, accounting and court enforcement sharpened conflicts between borrowers and lenders.",
  consequence:
    "The Bombay government appointed a commission, which reported in 1876. The Deccan Agriculturists’ Relief Act of 1879 changed how courts handled certain debt suits and provided safeguards for some agricultural borrowers.",
  evidence:
    "Locate Supa on the 1885 map of Poona. The district gazetteer describes what happened to the debt records and where disturbances spread. The opening page of Act XVII shows the areas where most of its provisions first applied.",
  significance:
    "Account books and debt bonds could be used to press a claim in court. Destroying them was a way for cultivators to challenge debts and the power those documents gave creditors.",
  limits:
    "The gazetteer presents a colonial official account. Historians differ on the relative weight of land revenue, falling cotton prices and changing credit relations. The statute explains what legislators enacted. Its effects on borrowers have to be traced through court and village records.",
  scope: "The protests began at Supa on 12 May 1875. The inquiry and 1879 law are shown as later responses.",
  sources: ["countryside", "deccanRiotsGazetteer", "deccanRiotsAct", "deccanRiotsScholarship"],
  locator: "Bombay Presidency Gazetteer, vol. XVIII, part II (1885), map and pp. 120–122. Deccan Agriculturists’ Relief Act, XVII of 1879, section 1.",
  related: ["colonial-indigo-1859"],
};

const victoriaTerminus: ColonialRecord = {
  id: "colonial-terminus",
  start: 1878,
  end: 1888,
  exact: true,
  title: "Bombay's terminus: Indian craft in imperial infrastructure",
  region: "Mumbai, Maharashtra",
  theme: "Architecture",
  civilization: "India under colonial rule",
  people: ["Frederick William Stevens", "Sitaram Khanderao", "Madherao Janardhan"],
  diagram: "town",
  description:
    "Work began in 1878 on a new terminus and headquarters for the Great Indian Peninsular Railway. The building was named Victoria Terminus during the 1887 Golden Jubilee. The Bombay district gazetteer records completion in May 1888. Today it is Chhatrapati Shivaji Maharaj Terminus.",
  background:
    "The new complex took shape at Bori Bunder, where Bombay’s earlier railway terminal had served passengers since 1853. Frederick William Stevens’s design combined pointed arches and ribbed vaulting in the Victorian Gothic tradition with forms and ornament drawn from Indian architecture.",
  consequence:
    "The terminus linked the growing port city with railway routes into the interior and housed the company’s administrative offices. UNESCO inscribed the building on the World Heritage List in 2004.",
  evidence:
    "The 1886 interior print and a modern photograph show how the booking hall’s pointed arches, patterned vaults and carved column capitals framed an everyday railway service. A contemporary account names assistant engineer Sitaram Khanderao, supervisor Madherao Janardhan and the Bombay School of Art’s role in decorative work.",
  significance:
    "The building’s scale expressed the railway company’s and the colonial government’s ambitions. Its carved stone, decorative metalwork and patterned interiors also record the work of Indian craftspeople, supervisors and designers.",
  limits:
    "The 1886 print is an architectural illustration. The later photographs show the finished building and its subsequent use. Published records identify some contributors by name, while individual carvings usually lack secure personal attributions.",
  scope:
    "1878–1888 covers the main building programme. The 1887 jubilee naming and the gazetteer’s May 1888 completion date mark different milestones. The Bombay–Thane inaugural train left the earlier Bori Bunder station in 1853.",
  sources: ["terminus", "terminusGazetteer", "terminusNomination", "terminusCraft", "terminusRailwayArchitecture", "terminusBuildingNews"],
  locator:
    "Maharashtra State Gazetteers, Greater Bombay District, Victoria Terminus. UNESCO nomination dossier, pp. 25–27. The Building News, 22 October 1886.",
  related: ["colonial-railway-1853"],
};

const firstCongress: ColonialRecord = {
  id: "colonial-congress-1885",
  start: 1885,
  exact: true,
  title: "Indian National Congress: a new political platform",
  region: "Bombay and wider India",
  theme: "Politics",
  civilization: "India under colonial rule",
  people: ["Womesh Chunder Bonnerjee", "Dadabhai Naoroji", "Allan Octavian Hume"],
  diagram: "network",
  description:
    "The first Indian National Congress opened on 28 December 1885 at Gokuldas Tejpal Sanskrit College in Bombay. Womesh Chunder Bonnerjee presided. Seventy-two delegates took part, and the published proceedings date the session to 28–30 December.",
  background:
    "Regional associations, including the Poona Sarvajanik Sabha, the Indian Association in Bengal and the Madras Mahajana Sabha, had already organised meetings and petitions. Indian political organisers and retired civil servant Allan Octavian Hume helped bring delegates from different regions together.",
  consequence:
    "The session adopted nine resolutions. They called for an inquiry into Indian administration, a greater elected presence in legislative councils and civil service examinations in India as well as Britain. Delegates agreed to meet next in Calcutta in December 1886.",
  evidence:
    "The published proceedings record who attended and what the delegates proposed. Bonnerjee’s portrait identifies the presiding officer, and the group photograph shows how the gathering was presented visually.",
  significance:
    "The Congress gave political workers from different regions a recurring forum for drafting shared demands and pressing them through resolutions, petitions and public debate.",
  limits:
    "Early delegates came mainly from educated professional and commercial circles. The roster records participants and where they came from. Identifying individuals in the group photograph requires a separate key, and the session’s composition differs from that of the mass movement that developed later.",
  scope: "The event dates follow the published first-session proceedings, 28–30 December 1885.",
  sources: ["congressProceedings1885", "congressEarlyOrganisation", "congressMcLane", "congressFirstSession", "nationalist"],
  locator: "Proceedings of the First Indian National Congress, Bombay, 28–30 December 1885. Second edition, Madras, 1905.",
  related: ["colonial-bengal-partition"],
};

const birsaMunda: ColonialRecord = {
  id: "colonial-birsa",
  start: 1895,
  end: 1900,
  exact: false,
  title: "Birsa Munda: land, community and resistance",
  region: "Chhotanagpur",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Birsa Munda"],
  diagram: "network",
  description:
    "Birsa Munda organised followers in Chhotanagpur in the 1890s. Colonial authorities arrested him in 1895 and released him in 1897. Mobilisation intensified into the Ulgulan, or Great Tumult, in late 1899. On 9 January 1900, colonial forces fired on a gathering at Sail Rakab Hill near Dombari. Birsa was captured again and died in Ranchi jail on 9 June 1900.",
  background:
    "Munda founding lineages held customary claims to village land through khuntkatti tenure. Land alienation, rent and demands for unpaid labour put those claims and rural livelihoods under pressure. Birsa’s religious teachings called for community renewal and became part of a movement for Munda self-rule.",
  consequence:
    "Colonial authorities suppressed the uprising. Subsequent surveys and tenancy reforms addressed a longer history of land disputes in Chhotanagpur. The Chota Nagpur Tenancy Act of 1908 gave legal recognition to specified customary tenures and restricted some transfers.",
  evidence:
    "Sarat Chandra Roy’s 1912 book preserves early photographs of Birsa Munda. The photographs document custody and its representation, while J. J. Wood’s 1902 map locates Ranchi and Singhbhum in the wider region.",
  significance:
    "The Ulgulan shows how struggles over land and labour could draw strength from religious renewal and a political claim to govern one’s own community. Birsa’s followers carried that claim beyond the life of the uprising through songs and remembrance.",
  limits:
    "Sources differ on the circumstances of the photographs and the number killed at Sail Rakab. Roy’s book and colonial records provide particular accounts. Recorded Mundari songs and community histories preserve other perspectives on the movement.",
  scope: "1895–1900 covers Birsa’s mobilisation and death. The uprising intensified in 1899–1900, and the 1908 law belongs to the later history of land tenure.",
  sources: ["tribal", "birsaMartyrs", "birsaRoy", "birsaPhotography", "birsaCommunity", "birsaLand", "birsaTenancy"],
  locator: "Sarat Chandra Roy, The Mundas and Their Country (1912), plates near pp. 72 and 342 and historical account pp. 324–343. Dictionary of Martyrs, vol. 4, pp. 76–77.",
  related: ["colonial-santhal-hul"],
};

const bengalPartition: ColonialRecord = {
  id: "colonial-bengal-partition",
  start: 1905,
  exact: true,
  title: "Partition of Bengal and the Swadeshi response",
  region: "Bengal",
  theme: "Politics",
  civilization: "India under colonial rule",
  people: ["George Curzon", "Surendranath Banerjea", "Rabindranath Tagore", "Abanindranath Tagore"],
  diagram: "network",
  description:
    "The Government of India announced Bengal’s partition on 19 July 1905 and put it into effect on 16 October. The reorganisation joined eastern and northern Bengal districts with Assam in a new province, Eastern Bengal and Assam, with its capital at Dacca, now Dhaka.",
  background:
    "Curzon’s government argued that the existing province was too large to administer effectively. Opponents saw the division of Bengali-speaking districts as a bid to weaken political organisation. Some Muslim leaders in eastern Bengal supported the new province, expecting greater access to public offices and education. Other Muslims opposed the division.",
  consequence:
    "A Calcutta Town Hall meeting on 7 August endorsed a boycott of British goods. Swadeshi organisers promoted Indian-made goods, local enterprise and national education. The government announced the reversal at the Delhi Durbar in December 1911. In 1912 the Bengali districts were reunited, while Bihar and Orissa formed a separate province and Assam was administered separately.",
  evidence:
    "The Gazetteer map shows the new province. Surendranath Banerjea’s memoir recalls how organisers debated the boycott. Rabindranath Tagore’s essay on community self-help and Abanindranath Tagore’s Bharat Mata show how writing and visual art expressed different strands of Swadeshi.",
  significance:
    "The campaign connected political protest with decisions about what to buy, how to organise schools and how to support Indian enterprises. Songs, public ceremonies and art gave the movement ways to reach people beyond formal petitions.",
  limits:
    "Participation differed by district, class and community. Banerjea’s memoir gives an organiser’s later recollection. The Gazetteer shows administrative boundaries inside British India. The 1947 division of Bengal belongs to a separate event.",
  scope: "1905 dates the partition and the first phase of the Swadeshi response. Annulment was announced in 1911 and the new arrangements took effect in 1912.",
  sources: ["bengalPartitionStudy", "bengalPartitionAnnulment", "bengalSwadeshiStudy", "bengalPartitionDebate", "bengalBoycottMemoir", "bengalTagoreEssay", "bengalBharatMata", "nationalist"],
  locator: "Government of India resolution of 19 July 1905. Hansard, 9 August 1905. A Nation in Making (1925), chs. 18–19. Victoria Memorial Hall RBS27ANT.",
  related: ["colonial-congress-1885"],
};

const indianFirstWorldWar: ColonialRecord = {
  id: "colonial-world-war-one",
  start: 1914,
  end: 1918,
  exact: true,
  title: "Indian soldiers and labour in the First World War",
  region: "India and overseas theatres",
  theme: "War",
  civilization: "India under colonial rule",
  people: [],
  diagram: "network",
  description:
    "Indian Army formations began arriving in France in September 1914. Soldiers and non-combatants from British India served in several theatres, including Mesopotamia and East Africa. British and Indian forces entered Baghdad in March 1917, and Indian Labour Corps units began arriving in France in June that year.",
  background:
    "The colonial government used existing army recruitment networks and sought additional workers as the war expanded. Recruitment practices varied by region, and pressure intensified in some districts. At home, families faced casualties, rising prices and demands for war loans.",
  consequence:
    "Indian Labour Corps workers loaded supplies, built infrastructure, salvaged materials and worked in forestry camps in France. Some companies remained overseas after the November 1918 armistice, with work and demobilisation continuing into 1919.",
  evidence:
    "The gallery shows camp cooking, an officers’ portrait, an engineers’ convoy, troops in Baghdad and a labour company in Normandy. The British Library’s censorship reports record selected correspondence to and from Indian troops in France and England.",
  significance:
    "Military service and labour tied households across India to an imperial war. Comparing what soldiers and labourers did shows how campaigns depended on transport and supply, and how wartime demands reshaped life at home.",
  limits:
    "Recruitment totals vary with the dates and categories counted, including whether they cover men raised or men deployed. Official photographs reflect what their makers chose to record. Censors selected and often translated the correspondence they reported.",
  scope:
    "1914–1918 covers the war years. Some Indian Labour Corps companies continued working in France into 1919.",
  sources: ["war", "wwiMesopotamia", "wwiIndianLabour", "wwiHomeFront", "wwiCensoredMail"],
  locator: "British Library Photo 24/(242) and IOR/L/MIL/5/825–828. IWM Q 15609 and Q 8497. National Army Museum 1965-10-221-85.",
  related: ["colonial-rowlatt"],
};

const rowlattLegislation: ColonialRecord = {
  id: "colonial-rowlatt",
  start: 1919,
  exact: true,
  title: "Rowlatt legislation: emergency powers in peacetime",
  region: "British India",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["Mahatma Gandhi", "Sidney Rowlatt"],
  diagram: "oral",
  description:
    "The Imperial Legislative Council passed the bill that became the Anarchical and Revolutionary Crimes Act on 18 March 1919. The Governor-General assented on 21 March. The Act authorised special trials without juries and preventive restrictions, including detention, under specified conditions.",
  background:
    "The 1918 Sedition Committee, chaired by Sidney Rowlatt, recommended emergency procedures as wartime powers under the Defence of India Act approached expiry. Indian members opposed the legislation in the council. Gandhi and the Satyagraha Sabha organised a campaign of nonviolent resistance.",
  consequence:
    "Gandhi called for a hartal on 6 April, with work stoppages, fasting and public meetings. Delhi and some other places observed a hartal on 30 March, before the wider mobilisation. The Act was repealed in 1922.",
  evidence:
    "Section 3 of Act XI sets out how special trial provisions could be activated by notification. Gandhi’s Allahabad speech explains the pledge, and the 1920 Disorders Inquiry Committee report records the two hartal dates.",
  significance:
    "The protests took opposition to emergency powers beyond the legislative council. Shop closures, stoppages and meetings let people in different towns take part in a common campaign.",
  limits:
    "The statute records what the government could authorise. Local records are needed to establish which powers officials used. Gandhi’s speech describes the movement’s aims, while the inquiry report gives a colonial account of how the protests unfolded.",
  scope: "1919 dates the legislation and protests. The Special Laws Repeal Act repealed the statute in 1922.",
  sources: ["rowlattAct", "rowlattCommittee", "rowlattAllahabad", "rowlattInquiry", "rowlattScholarship", "rowlattRepeal", "dissent"],
  locator: "Act XI of 1919, sections 3 and 21. Sedition Committee report, p. 201. Disorders Inquiry Committee report, p. 98.",
  related: ["colonial-jallianwala", "colonial-noncooperation"],
};

const jallianwalaBagh: ColonialRecord = {
  id: "colonial-jallianwala",
  start: 1919,
  exact: true,
  title: "Jallianwala Bagh: colonial violence at Amritsar",
  region: "Amritsar, Punjab",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Reginald Dyer", "Saifuddin Kitchlew", "Satyapal", "Rabindranath Tagore"],
  diagram: "network",
  description:
    "On 13 April 1919, Vaisakhi, troops under Brigadier-General Reginald Dyer fired without warning on an unarmed gathering at Jallianwala Bagh. The crowd included people attending a public meeting and visitors in Amritsar for the festival.",
  background:
    "On 10 April, colonial authorities arrested and removed local leaders Saifuddin Kitchlew and Satyapal amid opposition to the Rowlatt Act. Confrontations then broke out in Amritsar. On 13 April, Dyer issued a ban on public meetings that was announced in parts of the city.",
  consequence:
    "Hundreds were killed and many more were wounded. Rabindranath Tagore wrote to Viceroy Chelmsford in May asking to give up his knighthood in protest. The official Hunter Committee and the Indian National Congress conducted separate inquiries, with reports published in 1920.",
  evidence:
    "The Congress inquiry published a photograph and a measured plan of the Bagh. The Hunter report records its assessment of Dyer’s actions. The modern entrance photograph documents a later stage in the site’s commemoration.",
  significance:
    "The massacre deepened opposition to colonial rule. Demands for redress over the violence in Punjab became part of the case for Non-Cooperation in 1920.",
  limits:
    "British authorities recorded 379 deaths. Indian inquiries and later historians have offered higher estimates, and the exact toll remains uncertain. The historic photograph depicts the grounds after the massacre. The plan records physical features of the site.",
  scope: "The massacre took place on 13 April 1919. The two inquiries published their findings in 1920.",
  sources: ["amritsar", "amritsarCongressInquiry", "amritsarHunterInquiry", "amritsarTagore", "amritsarWagner"],
  locator: "Congress Punjab inquiry, vol. I, frontispiece and site plan. Disorders Inquiry Committee report, pp. 44–47.",
  related: ["colonial-rowlatt", "colonial-noncooperation"],
};

const governmentOfIndiaAct1919: ColonialRecord = {
  id: "colonial-act-1919",
  start: 1919,
  exact: true,
  title: "Government of India Act: limited political participation",
  region: "British India",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["Edwin Montagu", "Lord Chelmsford", "Satyendra Prasanna Sinha"],
  diagram: "oral",
  description:
    "The Government of India Act received royal assent on 23 December 1919. It enlarged provincial legislative councils, introduced dyarchy in the governor’s provinces and created two chambers at the centre, the Council of State and the Legislative Assembly.",
  background:
    "In August 1917 the British government announced a policy of gradually developing responsible government within the empire. Edwin Montagu and Viceroy Chelmsford proposed reforms in 1918. Satyendra Prasanna Sinha introduced the bill in the House of Lords in December 1919.",
  consequence:
    "Under provincial dyarchy, governors and their executive councils kept charge of reserved subjects such as police and land revenue. Ministers administered transferred subjects such as education, agriculture and public health, with governors able to override their advice. Elections under the new rules took place in 1920, and the central legislature was formally opened in Delhi on 9 February 1921.",
  evidence:
    "The Act and the rules made under it answer different questions. Sections 1 and 4 set out how provincial subjects could be transferred and how ministers would serve. Sections 17–19 establish the central chambers. Punjab’s rules show how residence, property, tax and community qualifications shaped eligibility to vote.",
  significance:
    "The new councils widened opportunities to question officials, debate budgets and contest elections. At the centre, the Governor-General could still override some legislative decisions. The reforms made the councils another arena for Indian politics alongside mobilisation outside them.",
  limits:
    "The electorate remained small. Qualifications varied by province and constituency, separate electorates continued, and women were initially excluded from the franchise. Provincial councils could later move to remove the sex disqualification. Local electoral rolls can show who actually qualified under those rules.",
  scope:
    "1919 dates royal assent. The electoral rules and first elections followed in 1920, with the formal central opening in 1921.",
  sources: [
    "constitution",
    "act1919Statute",
    "act1919Proposals",
    "act1919Rules",
    "act1919Lords",
    "act1919Franchise",
    "act1919Women",
    "act1919Opening",
  ],
  locator:
    "9 & 10 Geo. 5 c. 101, sections 1, 4, 17–19, 23 and 25–26. Punjab Legislative Council electoral rules, Schedule II, printed p. 230.",
  related: ["freedom-lucknow", "colonial-noncooperation", "colonial-act-1935"],
  image:
    "A reuse-cleared 1920 provincial electoral roll or polling notice with its constituency, date and archive reference. A register that names voters would show how the published qualifications worked locally.",
};

const nonCooperation: ColonialRecord = {
  id: "colonial-noncooperation",
  start: 1920,
  end: 1922,
  exact: true,
  title: "Non-cooperation: withdrawing support from colonial institutions",
  region: "Across India",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Mahatma Gandhi", "Muhammad Ali Jauhar", "Shaukat Ali", "Lala Lajpat Rai", "Chittaranjan Das"],
  diagram: "network",
  description:
    "At its special session in Calcutta in September 1920, the Indian National Congress adopted a programme of nonviolent Non-cooperation. It reaffirmed the programme at Nagpur in December. The campaign asked people to surrender official honours and boycott legislative councils, government-supported schools and colleges, law courts and foreign cloth.",
  background:
    "The campaign linked the demand for swaraj, or self-rule, with demands for redress after the 1919 violence in Punjab and with the Khilafat campaign over the postwar treatment of the Ottoman caliphate. Gandhi worked with Khilafat leaders including Muhammad Ali and Shaukat Ali. Nagpur also approved changes to make Congress organisation more accessible at the local level.",
  consequence:
    "Boycotts spurred efforts to build alternatives, including Jamia Millia Islamia, founded at Aligarh in October 1920. Following the deaths at Chauri Chaura on 4 February 1922, the Congress Working Committee met at Bardoli on 11–12 February and suspended mass civil disobedience. It called for continued work on activities such as hand-spinning and national education.",
  evidence:
    "Gandhi’s Calcutta speech shows how he argued for the programme while Congress was debating it. The July 1921 Bombay newspaper notice records what local organisers asked people to bring and wear at a cloth boycott event. Gandhi’s February 1922 article explains his case for suspension.",
  significance:
    "The campaign gave students, lawyers, traders and households ways to participate through everyday choices. People also brought local aims to it. In Awadh, peasant organising linked the call for swaraj to demands over rents and forced labour.",
  limits:
    "Congress resolutions describe intended action, while notices show what organisers asked people to do. Participation and motives varied by place. A Bombay notice can document one event’s arrangements, while local school or association records can show what changed for particular participants.",
  scope:
    "1920–1922 covers the Congress adoption and mobilisation through the suspension of mass civil disobedience in February 1922.",
  sources: [
    "gandhi",
    "nonCooperationIgnou",
    "nonCooperationCalcuttaSpeech",
    "nonCooperationBombayNotice",
    "nonCooperationJamia",
    "nonCooperationBardoli",
    "nonCooperationGandhiSuspension",
  ],
  locator:
    "Swaraj in One Year, 1921, first printed page. The Bombay Chronicle, 30 July 1921, p. 13. Young India, 16 February 1922.",
  related: ["colonial-jallianwala", "colonial-act-1919", "freedom-chauri-chaura", "freedom-swaraj-party"],
  image:
    "A reuse-cleared 1920–1922 student withdrawal letter, national school admission register or district volunteer record, with the place, date and archive reference.",
};

const saltProtest: ColonialRecord = {
  id: "colonial-salt-1930",
  start: 1930,
  exact: true,
  title: "Salt protest: an everyday necessity becomes political",
  region: "Gujarat and wider India",
  people: ["Mahatma Gandhi", "Sarojini Naidu", "Abbas Tyabji"],
  civilization: "Indian resistance and communities",
  theme: "Resistance",
  diagram: "network",
  description:
    "On 12 March 1930, Gandhi left Sabarmati Ashram with 78 selected marchers. On 6 April at Dandi, he defied the colonial salt law by collecting natural salt from the shore. The action brought the demand for independence into a dispute over something every household needed.",
  background:
    "The colonial salt monopoly restricted the independent manufacture and collection of salt. In Young India on 27 February, Gandhi argued that the tax fell heavily on poor households. In his 2 March letter to Viceroy Lord Irwin, he set out broader grievances and gave notice of his intention to break the salt law.",
  consequence:
    "After Dandi, people made, collected and sold salt in defiance of the law in different parts of India. The Vedaranyam march was a separate campaign on the Tamil coast. In Gujarat, the Dharasana action went ahead after Gandhi and Abbas Tyabji were arrested. Sarojini Naidu helped lead the volunteers, and United Press correspondent Webb Miller reported police beatings at the salt works on 21 May.",
  evidence:
    "Gandhi’s February editorial explains his choice of salt as a focus for protest. The press photographs show how the campaign was pictured, while Miller’s dispatch records what he witnessed at Dharasana. Each source describes a different stage of the movement.",
  significance:
    "Salt gave people a direct way to challenge colonial authority. Local organisers adapted the protest to their own circumstances, and reporting from Dharasana brought police repression to international attention.",
  limits:
    "The chronology dates the breach at Dandi to 6 April. The surviving April photograph of Gandhi stooping has conflicting day-level identification. Press photographs and dispatches show selected people and places, and local records are needed to understand participation elsewhere.",
  scope:
    "1930 covers the preparations, the March–April Dandi march and later regional actions including Dharasana in May.",
  sources: [
    "gandhi",
    "saltTaxEditorial",
    "saltIrwinLetter",
    "saltMarchChronology",
    "saltAfterDandi",
    "saltDharasanaDispatch",
    "saltPhotojournalism",
  ],
  locator:
    "Young India, 27 February 1930, p. 68. Letter to Irwin, 2 March. Gandhi Heritage Portal post-Dandi chronology. U.S. Congressional Record, 17 July 1930, pp. 218–219.",
  related: [
    "freedom-purna-swaraj",
    "freedom-vedaranyam",
    "colonial-noncooperation",
    "colonial-quit-india",
  ],
  image:
    "A reuse-cleared photograph or district record of a separate local salt action, such as a named Wadala volunteer camp or women’s salt-making group in Bombay. Include the exact locality, date, archive reference and reuse terms.",
};

const governmentOfIndiaAct1935: ColonialRecord = {
  id: "colonial-act-1935",
  start: 1935,
  exact: true,
  title: "Government of India Act: provincial autonomy with imperial limits",
  region: "British India",
  theme: "Government",
  civilization: "India under colonial rule",
  people: ["Jawaharlal Nehru", "C. Rajagopalachari", "A. K. Fazlul Huq"],
  diagram: "oral",
  description:
    "The Act received royal assent on 2 August 1935. Its provincial provisions took effect on 1 April 1937, replacing dyarchy with ministries drawn from provincial legislatures. Crown-appointed governors retained discretion in specified matters.",
  background:
    "Under the 1919 reforms, provincial dyarchy divided subjects between ministers and the governor’s executive council. The 1935 Act followed the Round Table negotiations. It proposed a federation of British Indian provinces and acceding princely states, but the required accessions never brought the federation into operation.",
  consequence:
    "The 1937 elections led to Congress ministries in several provinces, including Madras, where C. Rajagopalachari took office. In Bengal, A. K. Fazlul Huq led a coalition of his Krishak Praja Party and the Muslim League. Congress ministries resigned in 1939 after the Viceroy committed India to the war without consulting Indian elected leaders. Governors then invoked section 93 in seven provinces, including Madras.",
  evidence:
    "Sections 50–52 set out ministerial advice and governors’ special responsibilities, including responding to grave threats to peace and safeguarding minority interests. Under section 93 a proclamation required the Governor-General’s concurrence and could transfer specified provincial powers to the governor. The Act expressly protected High Court powers from such a takeover.",
  significance:
    "The reforms gave elected Indian politicians greater scope to govern in the provinces. The formation of ministries in 1937 and the return to direct governor’s rule in several provinces in 1939 show how much power shifted and how easily that shift could be reversed.",
  limits:
    "The franchise expanded but still depended on qualifications set by law and electoral rules. Separate electorates and reserved seats remained. The statute establishes what officers could do, while election records and provincial proceedings show how the arrangements worked locally.",
  scope:
    "1935 dates royal assent. The provincial provisions commenced in 1937, and the section 93 proclamations discussed here followed in 1939.",
  sources: [
    "constitution",
    "act1935Text",
    "act1935Federation",
    "act1935ProvincialAutonomy",
    "act1935Madras",
    "act1935Bengal",
    "act1935Resignations",
    "act1935Hansard",
  ],
  locator:
    "Government of India Act 1935, Part II §5, Part III §§49–52, 61 and 93, and the Fifth and Sixth Schedules. The gallery uses printed pages 1, 35 and 61.",
  related: ["colonial-act-1919", "freedom-round-table", "freedom-poona-pact", "colonial-transfer-1946"],
  image:
    "A reuse-cleared 1937 provincial polling notice, ballot form or marked electoral register from a named constituency. Include the province, date, archive reference and reuse terms so readers can see how eligibility worked locally.",
};

const quitIndia: ColonialRecord = {
  id: "colonial-quit-india",
  start: 1942,
  exact: true,
  title: "Quit India: mass protest and wartime repression",
  region: "Across India",
  theme: "Resistance",
  civilization: "Indian resistance and communities",
  people: ["Mahatma Gandhi", "Jawaharlal Nehru", "Abul Kalam Azad", "Aruna Asaf Ali", "Kanaklata Barua"],
  diagram: "network",
  description:
    "On 8 August 1942 the All-India Congress Committee in Bombay demanded an end to British rule and authorised a mass nonviolent struggle under Gandhi. Colonial authorities detained Gandhi and other Congress leaders early on 9 August. Aruna Asaf Ali raised the flag at Bombay’s Gowalia Tank Maidan.",
  background:
    "The Cripps Mission had failed to reach agreement on India’s wartime government and postwar constitution. The Congress Working Committee called for British withdrawal at Wardha on 14 July. The August resolution linked immediate independence to India’s ability to defend itself and contribute to the Allied war effort.",
  consequence:
    "Strikes, processions and student protests spread after the arrests. Some groups attacked government property and disrupted transport or communications. Colonial authorities used mass detention, police firing and troops. Local organisers sustained underground networks and set up parallel administrations in places such as Tamluk in Bengal and Satara in Maharashtra.",
  evidence:
    "The 6 August War Cabinet notes record proposals discussed before the arrests. A 17 August military telegram reports uneven conditions across provinces after the resolution. The Congress text and Gandhi’s speech record the announced nonviolent programme. The authorities’ reports describe events from the standpoint of maintaining wartime order.",
  significance:
    "The movement continued after the arrest of its national leadership. Workers, students and local organisers took different approaches in different places. Reading the accounts together shows how a national demand for independence played out in local struggles over colonial authority.",
  limits:
    "The resolution describes Congress policy. It cannot establish what every local group did. A military report focused on disruption cannot by itself establish total casualties, who participated or why. Regional studies and district records help recover local experiences.",
  scope:
    "The entry dates the Bombay resolution to 8 August 1942 and the arrests to 9 August. The regional campaigns discussed here continued beyond those opening days.",
  sources: [
    "gandhi",
    "quitIndiaResolution",
    "quitIndiaSpeech",
    "quitIndiaCabinet",
    "quitIndiaTelegram",
    "quitIndiaHansard",
    "quitIndiaRegional",
    "quitIndiaAruna",
    "quitIndiaDetention",
  ],
  locator:
    "AICC resolution of 8 August 1942, section IV in the Nehru Archive. The National Archives, CAB 195/1, transcript p. 98, and WO 208/761A, telegram 068293.",
  related: ["colonial-act-1935", "freedom-lahore-resolution", "freedom-congress-radio", "colonial-transfer-1946"],
  image:
    "A reuse-cleared photograph, contemporary leaflet or participant account from a named local protest, ideally the 20 September 1942 Gohpur procession or a Tamluk or Satara action. Include the locality, date, repository, creator and reuse terms.",
};

const bengalFamine1943: ColonialRecord = {
  id: "colonial-bengal-famine-1943",
  start: 1943,
  exact: true,
  title: "Bengal famine: wartime hunger and failures of relief",
  region: "Bengal",
  theme: "Society",
  civilization: "India under colonial rule",
  people: [],
  diagram: "network",
  description:
    "In 1943, soaring rice prices and failures of food distribution left people across wartime Bengal unable to secure enough food. Rural labourers, fishers and artisans were particularly exposed. Some people left their villages for Calcutta and other towns in search of food and work.",
  background:
    "The Japanese occupation of Burma cut off Burmese rice supplies. A cyclone and crop disease damaged Bengal’s late-1942 rice harvest. Wartime inflation and British military measures that removed rice stocks and boats from some coastal districts disrupted markets, transport and livelihoods. The size of the regional food shortfall remains debated.",
  consequence:
    "Public authorities and voluntary organisations opened relief kitchens and provided medical care, with uneven coverage across districts. In late October 1943, Viceroy Archibald Wavell brought in the army to assist with relief and distribution. The next rice harvest eased the food crisis, while malaria, cholera and other diseases continued to kill in 1944.",
  evidence:
    "The 1945 Famine Inquiry Commission published rice-price records, district reports and a chart of reported monthly deaths. The August 1943 U.S. diplomatic memorandum records a warning about starvation in Calcutta and a request to look into rice supplies. Read it as evidence of what officials knew and discussed at the time.",
  significance:
    "Amartya Sen emphasised the loss of purchasing power and access to food. Other researchers give crop losses and reduced supplies greater weight. The district evidence shows how these pressures interacted with uneven relief and why people in the same province faced very different risks.",
  limits:
    "The 1945 inquiry estimated about 1.5 million deaths from famine and the epidemics that followed. Later demographic estimates are often higher. Records missed deaths, especially in rural areas, and researchers use different time windows and estimates of normal mortality.",
  scope:
    "1943 dates the main period of starvation. The evidence follows the late-1942 crop and war disruptions, continuing deaths in 1944 and the official report published in 1945.",
  sources: [
    "famine",
    "famine1943Inquiry",
    "famine1943Cabinet",
    "famine1943Hansard",
    "famine1943Banglapedia",
    "famine1943Sen",
    "famine1943Debate",
    "famine1943Demography",
    "famine1943Relief",
  ],
  locator:
    "Famine Inquiry Commission, Report on Bengal, pp. 41, 108–115 and Appendix IV, p. 218. The National Archives, CAB 195/2, transcript p. 57. Foreign Relations of the United States, 1943, vol. IV, document 337.",
  related: ["colonial-quit-india", "colonial-transfer-1946"],
  image:
    "A reuse-cleared photograph of a documented relief kitchen, ration shop or medical team in a named Bengal locality during 1943–44. Include the original caption, date, creator, archive reference and reuse terms.",
};

const cabinetMission: ColonialRecord = {
  id: "colonial-transfer-1946",
  start: 1946,
  exact: true,
  title: "Negotiating the transfer of power",
  region: "British India",
  theme: "Politics",
  civilization: "India under colonial rule",
  people: ["Abul Kalam Azad", "Jawaharlal Nehru", "Muhammad Ali Jinnah", "Frederick Pethick-Lawrence", "Stafford Cripps", "A. V. Alexander", "Archibald Wavell"],
  diagram: "network",
  description:
    "On 16 May 1946, the British Cabinet Mission and Viceroy Wavell proposed an Indian Union with limited central powers, a Constituent Assembly and an interim government.",
  background:
    "After wartime upheaval and the 1945–46 elections, the Mission consulted Indian parties and delegations. The Muslim League sought Pakistan, while Congress favoured Indian unity with a stronger centre. Talks at Simla ended without agreement. The Mission's May plan assigned foreign affairs, defence and communications to the Union and placed British Indian provinces in three sections to frame provincial and possible group constitutions.",
  consequence:
    "The League initially accepted the plan and withdrew its acceptance in July as disagreements over grouping and the interim administration persisted. The Interim Government took office on 2 September under the Viceroy, with Nehru as vice-president of the Executive Council. League nominees joined in October. The Constituent Assembly first sat on 9 December, with the League staying away.",
  evidence:
    "Read paragraphs 15 and 19 of the May statement for the Union's powers and the procedure for grouping. Compare Congress's response and the League's July withdrawal with Santokh Singh's letter on Sikh concerns and the December debate over Assam's place in the proposed eastern group.",
  significance:
    "The talks shaped both the transfer of administrative responsibility and the forum in which India drafted its constitution. Disagreement about when a province could leave its group put provincial autonomy and minority safeguards at the centre of the dispute over a united India.",
  limits:
    "The 1946 proposal and the June 1947 Partition plan belong to different stages. Official records and photographs record particular meetings and positions. Understanding public experience also requires local accounts of the communal violence of 1946, including in Calcutta, Noakhali and Bihar.",
  scope:
    "1946 covers the Mission's consultations, the May plan, the Interim Government and the opening of the Constituent Assembly. The separate June 1947 plan and August transfer are covered in the independence and Partition record.",
  sources: [
    "transfer",
    "transferMayPlan",
    "transferCmd6829",
    "transferCongress",
    "transferLeague",
    "transferSikhLetter",
    "transferInterim",
    "transferLeagueJoins",
    "transferAssembly",
    "transferAssam",
    "transferScholarship",
  ],
  locator: "May statement, paras. 15 and 19; Cmd. 6829; Nehru, 2 September and 21 November 1946; Assembly debates, 9 and 18 December 1946.",
  related: ["colonial-act-1935", "freedom-lahore-resolution", "freedom-ina-trials", "colonial-independence-1947"],
  image:
    "A legible facsimile of the 16 May Cabinet Mission statement (Cmd. 6821), preferably a page showing paragraphs 15 or 19. Include the archive reference, page number and reuse terms.",
};

const independencePartition: ColonialRecord = {
  id: "colonial-independence-1947",
  start: 1947,
  exact: true,
  title: "British rule ends: independence and Partition",
  region: "Indian subcontinent",
  theme: "Politics",
  civilization: "India under colonial rule",
  people: ["Jawaharlal Nehru", "Muhammad Ali Jinnah", "Louis Mountbatten", "Cyril Radcliffe"],
  diagram: "network",
  description:
    "British rule ended in August 1947. India and Pakistan became independent dominions, and Partition divided Punjab and Bengal. The boundary awards were published on 17 August, after the independence ceremonies.",
  background:
    "After the Cabinet Mission's plan for a united India failed, the 3 June 1947 plan set out a route to Partition. The Indian Independence Act received royal assent on 18 July and designated 15 August as the appointed day for both dominions. Jinnah and Mountbatten addressed Pakistan's Constituent Assembly in Karachi on 14 August. In New Delhi, Nehru addressed India's Constituent Assembly as it met on the night of 14–15 August.",
  consequence:
    "Communal violence and fear uprooted millions. Across the Punjab border, Muslims fled toward Pakistan while Hindus and Sikhs fled toward India. Both countries faced urgent demands for evacuation, shelter and resettlement. In Bengal, cross-border migration continued in successive waves for years. Families lost homes, livelihoods and relatives, and some were separated for decades.",
  evidence:
    "Read sections 1–4 of the Act beside the Gazette notification of 17 August. The Act set the date and allowed provisional boundaries. The reports record the awards chaired by Cyril Radcliffe, including a separate decision on Sylhet and adjoining areas. After a July referendum, most of Sylhet joined East Bengal in Pakistan, while part stayed in Assam. Compare those official records with survivor interviews held by the Partition Museum.",
  significance:
    "Decades of struggle for self-government culminated in independence. At the same time, the division of provinces and the movement of people made borders, citizenship and resettlement immediate concerns for both new states.",
  limits:
    "The Act and boundary reports can date legal decisions. Estimates of deaths and displacement vary by region, time span and source. Individual testimonies recover experiences that official files often omit. Under section 7 of the Act, British Crown suzerainty over princely states lapsed. Their accession and integration followed separate processes.",
  scope:
    "1947 dates the transfer of power and publication of the boundary awards. The regional discussion follows displacement and resettlement beyond August, especially in Bengal.",
  sources: [
    "partition",
    "partitionChronology",
    "partitionMidnightAssembly",
    "partitionGazette",
    "partitionSylhet",
    "partitionBengalMigration",
    "partitionOralHistory",
    "partitionMuseum",
    "partitionStamp",
  ],
  locator:
    "Indian Independence Act, sections 1–4 and 7. Constituent Assembly, 14 August 1947, vol. V. Gazette of India Extraordinary, 17 August 1947, notification F. 68/47-R.",
  related: ["colonial-transfer-1946", "freedom-lahore-resolution", "freedom-objectives", "republic-constitution-adopted"],
  image:
    "A dated photograph of a Partition refugee camp or a family object brought across the border, with a named archive or family provenance, an original caption or catalogue reference, and explicit permission for website reuse.",
};

export const colonialRecords: readonly ColonialRecord[] = [
  bengalFamine,
  regulatingAct,
  pittAct,
  permanentSettlement,
  srirangapatna,
  paikaRebellion,
  marathaDefeat,
  satiProhibition,
  englishEducation,
  girlsEducation,
  punjabAnnexation,
  bombayThaneRailway,
  woodDespatch,
  santhalHul,
  widowRemarriage,
  awadhAnnexation,
  rebellion1857,
  crownTransfer,
  indigoRevolt,
  colonialPhotography,
  deccanRiots,
  victoriaTerminus,
  firstCongress,
  birsaMunda,
  bengalPartition,
  indianFirstWorldWar,
  rowlattLegislation,
  jallianwalaBagh,
  governmentOfIndiaAct1919,
  nonCooperation,
  saltProtest,
  governmentOfIndiaAct1935,
  quitIndia,
  bengalFamine1943,
  cabinetMission,
  independencePartition,
];
