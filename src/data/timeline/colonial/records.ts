import type { EarlyModernRecord } from "../early-modern/records";
import type { colonialSources } from "./sources";

// Each row keeps the dated claim, context, consequence and evidence caveat together.
type Row = [
  id: string,
  start: number,
  end: number | null,
  title: string,
  region: string,
  theme: string,
  source: keyof typeof colonialSources,
  description: string,
  background: string,
  consequence: string,
  limits: string,
  image: string,
];
const rows: Row[] = [
  [
    "colonial-indigo-1859",
    1859,
    1860,
    "Indigo revolt: cultivators refuse coercive production",
    "Bengal",
    "Resistance",
    "rural",
    "Indigo cultivators resisted planters in Bengal in 1859–1860.",
    "Loans and coercion constrained farmers' choice of crops.",
    "Collective refusal and public criticism challenged plantation power.",
    "The movement's chronology is distinct from Gandhi's later Champaran campaign.",
    "An Indigo Commission page or dated factory plan, with local context.",
  ],
  [
    "colonial-bourne-photography",
    1863,
    1870,
    "Photography: framing India for colonial audiences",
    "Indian cities and the Himalayas",
    "Culture",
    "bourne",
    "Samuel Bourne produced architectural and landscape photographs during his years in India.",
    "Studios distributed selected views to collectors and distant audiences.",
    "Photographs became influential records of places and imperial ways of seeing.",
    "A composed view records a particular moment and perspective, not an entire society. The gallery object's own date controls its caption.",
    "A public-domain Bourne photograph with its catalogue date and object reference.",
  ],
  [
    "colonial-deccan-riots",
    1875,
    null,
    "Deccan riots: debt and agrarian protest",
    "Western Deccan",
    "Resistance",
    "countryside",
    "Cultivators attacked moneylenders' records during the Deccan disturbances of 1875.",
    "Credit and changing agricultural markets intensified disputes over debt.",
    "The colonial state investigated the unrest through commissions and reports.",
    "Official enquiries are evidence of both rural conditions and the government's priorities.",
    "A translated debt bond or Deccan Riots Commission extract; no invented price chart.",
  ],
  [
    "colonial-terminus",
    1878,
    1888,
    "Bombay's terminus: Indian craft in imperial infrastructure",
    "Mumbai, Maharashtra",
    "Architecture",
    "terminus",
    "The Victoria Terminus building, now Chhatrapati Shivaji Maharaj Terminus, was constructed over a decade from 1878.",
    "F. W. Stevens's design combined Gothic forms with Indian architectural references.",
    "Indian craftspeople helped create a landmark of the expanding port and railway city.",
    "Building dates differ from the opening of the earlier Bombay–Thane passenger line.",
    "A licensed exterior photograph naming its photographer and capture date.",
  ],
  [
    "colonial-congress-1885",
    1885,
    null,
    "Indian National Congress: a new political platform",
    "Bombay and wider India",
    "Politics",
    "nationalist",
    "The Indian National Congress was founded in 1885.",
    "Political associations and educated public debate had been expanding.",
    "An organised platform developed for demands directed at colonial government.",
    "Early membership did not represent all communities or the later mass movement in its entirety.",
    "A verified first-session photograph with participant identification and reuse licence.",
  ],
  [
    "colonial-birsa",
    1895,
    1900,
    "Birsa Munda: land, community and resistance",
    "Chhotanagpur",
    "Resistance",
    "tribal",
    "Birsa Munda's movement challenged colonial and outsider domination in the late 1890s.",
    "Land alienation, labour demands and threats to community life shaped discontent.",
    "The movement linked religious renewal with resistance to exploitative authority.",
    "The range covers mobilisation through Birsa's death, not an uninterrupted battle or all Munda history.",
    "A verified archival record or clearly dated memorial, with community-informed interpretation.",
  ],
  [
    "colonial-bengal-partition",
    1905,
    null,
    "Partition of Bengal and the Swadeshi response",
    "Bengal",
    "Politics",
    "nationalist",
    "The colonial partition of Bengal in 1905 provoked opposition and the Swadeshi movement.",
    "Administrative claims intersected with the politics of colonial control.",
    "Boycott and support for indigenous production connected economic action with political protest.",
    "Regional and community responses varied; do not confuse this partition with 1947.",
    "A dated 1905 administrative map and a Swadeshi publication with translation.",
  ],
  [
    "colonial-world-war-one",
    1914,
    1918,
    "Indian soldiers and labour in the First World War",
    "India and overseas theatres",
    "War",
    "war",
    "Indian soldiers and non-combatants served across several theatres during the First World War.",
    "The colonial army drew recruits from the subcontinent into an imperial conflict.",
    "Service, casualties and wartime demands affected families and political expectations at home.",
    "Recruitment figures differ by inclusion of labourers and other categories; experience was not uniform.",
    "A licensed Indian unit photograph identifying theatre, date and military or labour role.",
  ],
  [
    "colonial-rowlatt",
    1919,
    null,
    "Rowlatt legislation: emergency powers in peacetime",
    "British India",
    "Government",
    "dissent",
    "The Rowlatt legislation extended repressive powers in 1919 and triggered widespread protest.",
    "Wartime restrictions collided with expectations of political change.",
    "Repression and dissent intensified the legitimacy crisis of British rule.",
    "Read legal powers alongside accounts of their use; a statute alone does not show every local experience.",
    "A dated Act extract and an Indian protest leaflet.",
  ],
  [
    "colonial-jallianwala",
    1919,
    null,
    "Jallianwala Bagh: colonial violence at Amritsar",
    "Amritsar, Punjab",
    "Resistance",
    "amritsar",
    "On 13 April 1919 troops under Reginald Dyer fired on a gathering at Jallianwala Bagh.",
    "The crowd included protesters and people attending the Baisakhi period's gatherings.",
    "The massacre provoked outrage and became a defining indictment of colonial coercion.",
    "Casualty estimates differ. Later memorial photographs must not be presented as images of the shooting.",
    "A licensed memorial photograph or a Hunter inquiry document with date and provenance.",
  ],
  [
    "colonial-act-1919",
    1919,
    null,
    "Government of India Act: limited political participation",
    "British India",
    "Government",
    "constitution",
    "The 1919 Act introduced a restricted system of power-sharing and representation.",
    "British officials retained substantial authority despite reform promises.",
    "Provincial dyarchy divided responsibilities without granting full self-government.",
    "Limited elections were not universal adult suffrage or independence.",
    "A sourced diagram of reserved and transferred provincial subjects.",
  ],
  [
    "colonial-noncooperation",
    1920,
    1922,
    "Non-cooperation: withdrawing support from colonial institutions",
    "Across India",
    "Resistance",
    "gandhi",
    "Non-cooperation mobilised boycotts of colonial institutions and goods in the early 1920s.",
    "Gandhi sought to turn everyday participation into pressure against British rule.",
    "The campaign broadened political mobilisation; Gandhi suspended it after Chauri Chaura in 1922.",
    "Participants brought varied local grievances and did not all share one programme.",
    "A dated boycott notice or local participant account with attribution.",
  ],
  [
    "colonial-salt-1930",
    1930,
    null,
    "Salt protest: an everyday necessity becomes political",
    "Gujarat and wider India",
    "Resistance",
    "gandhi",
    "Gandhi's march to Dandi in 1930 challenged the colonial salt monopoly.",
    "Salt linked taxation and government control to ordinary households.",
    "Civil disobedience spread through varied regional actions.",
    "The march was one part of a broader movement involving many organisers and communities.",
    "A verified Salt March photograph identifying the date and location.",
  ],
  [
    "colonial-act-1935",
    1935,
    null,
    "Government of India Act: provincial autonomy with imperial limits",
    "British India",
    "Government",
    "constitution",
    "The 1935 Act provided a new constitutional framework including provincial autonomy.",
    "Debates over representation continued under colonial control.",
    "The framework shaped the provincial elections and ministries of 1937.",
    "The proposed all-India federation did not come into operation; autonomy was not sovereignty.",
    "An Act facsimile and a sourced provincial institutions diagram.",
  ],
  [
    "colonial-quit-india",
    1942,
    null,
    "Quit India: mass protest and wartime repression",
    "Across India",
    "Resistance",
    "gandhi",
    "The Quit India movement demanded an end to British rule in 1942.",
    "Wartime politics intensified the conflict over who could decide India's future.",
    "Arrests of leaders were followed by protests and varied local resistance.",
    "Regional trajectories differed, and repression limited what survives in official records.",
    "A dated local protest record and a participant testimony with consent and citation.",
  ],
  [
    "colonial-bengal-famine-1943",
    1943,
    null,
    "Bengal famine: wartime hunger and failures of relief",
    "Bengal",
    "Society",
    "famine",
    "A catastrophic famine struck Bengal in 1943 during the Second World War.",
    "Contemporary diplomatic correspondence recorded acute food distress and obstacles to relief and shipping.",
    "The documents reveal urgent warnings about suffering and administrative incapacity.",
    "One diplomatic report cannot settle the full causal debate or mortality total. Add modern demographic and economic scholarship before plotting numbers.",
    "A sensitively captioned, licensed famine document or photograph; identify creator and context.",
  ],
  [
    "colonial-transfer-1946",
    1946,
    null,
    "Negotiating the transfer of power",
    "British India",
    "Politics",
    "transfer",
    "British and Indian leaders negotiated the constitutional transfer of power in 1946.",
    "Mass politics, wartime upheaval and competing constitutional demands shaped negotiations.",
    "Disagreement over the future union preceded the final partition settlement.",
    "Official British memoranda must be read alongside Indian political positions and public experience.",
    "A Cabinet Mission document with archive identifier and explanatory caption.",
  ],
  [
    "colonial-independence-1947",
    1947,
    null,
    "British rule ends: independence and Partition",
    "Indian subcontinent",
    "Politics",
    "partition",
    "British rule ended in August 1947 as India and Pakistan became independent dominions.",
    "The transfer was accompanied by territorial partition and disputed boundaries.",
    "Independence coincided with mass displacement, communal violence and enduring family ruptures.",
    "Neither a single migration total nor one community's experience captures Partition. Princely-state integration requires its own chronology.",
    "A dated boundary document and responsibly sourced survivor testimony; avoid unverified migration images.",
  ],
];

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

const links: Record<string, string[]> = {
  "colonial-indigo-1859": ["colonial-permanent-settlement", "colonial-deccan-riots"],
  "colonial-rowlatt": ["colonial-jallianwala", "colonial-noncooperation"],
  "colonial-salt-1930": ["colonial-noncooperation", "colonial-quit-india"],
  "colonial-transfer-1946": ["colonial-act-1935", "colonial-independence-1947"],
};
const people: Record<string, string[]> = {
  "colonial-birsa": ["Birsa Munda"],
  "colonial-bourne-photography": ["Samuel Bourne"],
  "colonial-jallianwala": ["Reginald Dyer"],
  "colonial-noncooperation": ["Mahatma Gandhi"],
  "colonial-salt-1930": ["Mahatma Gandhi"],
  "colonial-quit-india": ["Mahatma Gandhi"],
};
const condensedRecords: ColonialRecord[] = rows.map(
  ([
    id,
    start,
    end,
    title,
    region,
    theme,
    source,
    description,
    background,
    consequence,
    limits,
    image,
  ]) => ({
    id,
    start,
    ...(end === null ? {} : { end }),
    exact: id !== "colonial-bourne-photography" && id !== "colonial-birsa",
    title,
    region,
    theme,
    civilization:
      theme === "Resistance" ? "Indian resistance and communities" : "India under colonial rule",
    people: people[id] ?? [],
    diagram:
      theme === "Education" || theme === "Government"
        ? "oral"
        : theme === "Architecture"
          ? "town"
          : "network",
    description,
    background,
    consequence,
    evidence: limits,
    significance: consequence,
    limits,
    sources: [source],
    locator: title,
    related: links[id] ?? [],
    image,
    research: `Add a translated primary document and regional scholarship for ${title}; include author, date, archive reference and disagreements.`,
  }),
);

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
  ...condensedRecords,
];
