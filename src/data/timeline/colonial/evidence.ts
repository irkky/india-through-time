import type { HistoricalSource } from "@/types/history";
import type { colonialSources } from "./sources";
export const colonialVisualNotes: Readonly<Record<string, string>> = {
  "colonial-bengal-famine":
    "Compare the 1769 letters, which warn of grain scarcity, with the 1772 dispatch, which looks back at collections and the pressure on surviving households. Read the opening of Anandamath as later historical fiction about the famine.",
  "colonial-regulating-act":
    "Compare the Act’s preamble and rules for electing directors with sections VII–IX on the Bengal council. Use the royal charter to identify the court’s judges and jurisdiction. Hastings’s later portrait identifies the first Governor-General named in the Act.",
  "colonial-pitt-act":
    "Find the ministers named in the opening clauses, then follow a confidential order from the Board to the Company’s Secret Committee and onward to India. Use the engraving to identify Pitt and the statute to trace how power was divided.",
  "colonial-permanent-settlement":
    "In the printed proclamation, find the people addressed and the clause that fixed their assessed revenue. Then read the Burdwan auction account to see who could retain control when estates were sold for arrears. The survey map locates the region, and the later engraving identifies Cornwallis.",
  "colonial-mysore-1799":
    "Follow the Kaveri and the fort wall on the siege plan, then see how the regimental print depicts the crossing. The modern photograph shows the surviving Water Gate. Read the treaty’s opening to identify the restored ruler and the Company’s role in the reduced kingdom.",
  "colonial-paika-1817":
    "Find where Stirling links service land with cultivation and militia duty. In Acharya’s Odia account, look for the passage on the March 1817 arrival from Ghumsar. The Barunei photograph locates Khordha’s landscape, and the statue documents later remembrance of Jagabandhu.",
  "colonial-maratha-1818":
    "Read Blacker’s map legend for frontiers and territorial transfers. Compare the terms offered to Baji Rao with the treaty reached with the Holkars. The Pune residence gives context for the Peshwa’s court, and the Koregaon obelisk shows how the battle has been commemorated.",
  "colonial-sati-1829":
    "Read how Roy’s dialogue presents opposing arguments about scripture. Find section II of the regulation for the prohibition, then sections III and IV for reporting and prosecution. The portrait identifies Roy, and the two printed pages show how reform and law were argued and recorded.",
  "colonial-education-1835":
    "Follow Macaulay’s argument for English, then find the funding priority and the provision for existing stipends in Bentinck’s resolution. Compare the subjects Roy wanted taught with the way families supported Bengali instruction at Dharail.",
  "colonial-girls-education":
    "Use the 2021 photograph to locate Bhide Wada before redevelopment. Read Mukta Salve’s essay alongside the commission’s account of the 1851 school. The essay records a pupil’s own argument, and the 1883 report gives an official retrospective account with little detail about classroom life.",
  "colonial-punjab-1849":
    "Trace the campaign region on Allen’s 1849 map, then compare the lithograph’s focus on the 24th Regiment at Chillianwala with the written annexation terms. Read clause one for the loss of sovereignty and clause three for the transfer of the Koh-i-Noor. The linked proclamation gives the Company’s public justification for annexation.",
  "colonial-railway-1853":
    "Use the timetable to trace the advertised stops and compare fares for the same journey. Find Byculla and Sion in the 1853 engravings, then look for the viaduct at Thane and the workers and scaffolding at Bhore Ghaut. The two photographs document later railway works.",
  "colonial-wood-despatch":
    "Locate the date and issuing authority on the despatch. Compare its proposals with the Calcutta act’s emphasis on examinations and degrees. The Bengal report tracks grants, schools and pupils, while the Bombay photograph shows a university building completed two decades after the policy was issued.",
  "colonial-santhal-hul":
    "Locate the Rajmahal Hills on the later district map. Compare the 1855 act’s administrative language with the colonial press’s depiction of a village search. Follow the link to Raya Soren’s account to read about the Hul through the oral history of Chotrae Desmanjhi.",
  "colonial-widow-remarriage":
    "Compare Vidyasagar’s tract and the opposition petition, then read the Act’s provisions on marriage and property. Section II continues on the next page of the linked facsimile. Ramabai’s later writing provides a perspective on widowhood across different family circumstances.",
  "colonial-awadh-1856":
    "Read the royal reply at the foot of page 292 beside Outram’s account of the takeover. Compare those exchanges with the contemporary pamphlet’s quotation from the proclamation. Use the revenue-settlement research to examine grievances beyond the court. The Residency photograph dates to the aftermath of the 1857–58 fighting.",
  "colonial-rebellion-1857":
    "Find Meerut, Delhi, Lucknow and Jhansi on the 1912 atlas map. Read the Azamgarh Proclamation’s appeal to artisans and religious figures on p. 632, then open pp. 630–632 to compare the appeals to other groups. The photographs show Zafar in custody and the Residency after the fighting.",
  "colonial-crown-1858":
    "Compare the opening of the Act with the two pages of the proclamation in the 1859 reprint. Find the pledge of impartial protection in the left column on p. 624, then see how the Amrita Bazar Patrika invoked the proclamation in its 1879 discussion of criminal jurisdiction. Open the full English transcription for searchable text.",
  "colonial-indigo-1859":
    "Follow the crop from Grant’s harvest scene to the vats in Simpson’s 1863 watercolour. Compare what those pictures show with Eden’s account of cattle seizures and Hadji Mulla’s refusal to sow. The title page of Nil Darpan shows how the Bengali play was introduced to English readers.",
  "colonial-bourne-photography":
    "Start with Bourne’s expedition account and find the equipment carried by Ladakhi porters. Compare the Manirung Pass and Benares prints with Tripe’s earlier temple tank. Then read Chintamon’s studio advertisement to see which photographs an Indian commercial studio offered.",
  "colonial-deccan-riots":
    "Locate Supa on the district map and follow the gazetteer’s account of what happened to bonds and account papers. Compare that account with the opening of the 1879 law, which names the districts where most of its provisions first applied.",
  "colonial-terminus":
    "Compare the booking hall’s pointed arches and patterned ceiling in the 1886 print and the 2019 photograph. The carving close-up shows how animal and foliage designs fill the space between arches and columns. The circa 1905 view places the finished building in Bombay’s streetscape.",
  "colonial-congress-1885":
    "Compare the group photograph with the proceedings, which count 72 representatives and list them by place. Read the opening resolutions to see which reforms they asked the colonial government to make. The separate portrait shows the first president, Womesh Chunder Bonnerjee.",
  "colonial-birsa":
    "Compare the two photographs reproduced by Sarat Chandra Roy. In the wider view, the colonial escort and the tent are visible. Read Daniel Rycroft’s discussion of the dating, then use J. J. Wood’s map to place Ranchi and Singhbhum in the wider region.",
  "colonial-bengal-partition":
    "Find Dacca on the Gazetteer map, then compare Banerjea’s account of the boycott with Rabindranath Tagore’s essay on community self-help. Abanindranath Tagore’s painting shows how an artist turned the idea of the motherland into a visual symbol.",
  "colonial-world-war-one":
    "Compare the Bain press photograph of camp cooking with the commissioned portrait of Garhwal officers and the official film. The engineers’ convoy in East Africa and the Labour Corps company in Normandy show different kinds of work. Use the archive captions to check each image’s date, place and unit.",
  "colonial-rowlatt":
    "Compare the 1918 committee’s proposal for special trials with sections 3 and 21 of the enacted law. Read Gandhi’s Allahabad speech for the meaning of the pledge and the later inquiry report for the dates of the hartals. Each document answers a different question.",
  "colonial-jallianwala":
    "Compare the open ground in the Congress inquiry’s frontispiece with the features marked on its site plan and the memorial entrance photographed in 2018. In the Hunter report, identify where the committee quotes Dyer and where it gives its own assessment.",
  "colonial-act-1919":
    "Trace the division of provincial responsibilities from the 1918 proposal to the enacted law. Use Punjab’s schedule to see who could qualify to vote in local constituencies. The photograph shows the procession after the central legislature opened in Delhi in February 1921.",
  "colonial-noncooperation":
    "Compare the case Gandhi put to Congress in September 1920 with the practical instructions in the July 1921 Bombay notice. Then read his February 1922 article alongside the Working Committee’s resolution to distinguish his argument for suspension from the committee’s decision.",
  "colonial-salt-1930":
    "Start with Gandhi’s February editorial, then follow the press photographs from the march to the April campaign. The photograph of Gandhi stooping has an uncertain exposure date. Webb Miller’s printed account takes the story to a different place and day, the Dharasana salt works on 21 May.",
  "colonial-act-1935":
    "Check the assent date and the Crown’s continuing authority on the opening page. Compare section 50 on ministerial advice with section 93 on proclamations. The photograph shows the Madras chamber in 1937. Use the later parliamentary record to establish when the governor issued the proclamation.",
  "colonial-quit-india":
    "Compare the Cabinet discussion before the arrests with the military telegram sent after the protests began. The Gandhi–Nehru photograph records the Bombay meeting, and the 2017 palace photograph identifies the detention site. The Assam memorial commemorates Kanaklata Barua, who was killed during a flag-bearing procession at Gohpur on 20 September 1942.",
  "colonial-bengal-famine-1943":
    "The price chart ends in January 1943, before the worst months of the famine. Read the January Cabinet notes and the May–June reports from Chittagong to compare official discussion with local conditions. The mortality chart counts all reported deaths and shows how they differed from the previous five-year average.",
  "colonial-transfer-1946":
    "Compare the photograph of Jinnah with the Cabinet delegation, the portrait of three delegates from other Muslim organisations and the photograph of Gandhi after his meeting. They show who was photographed during the April consultations. Use the May statement and the later party records to trace what was proposed, accepted and disputed.",
  "colonial-independence-1947":
    "Read the Act's 18 July date beside the Gazette's 17 August notification. The stamp commemorates 15 August but was issued in November. The modern photograph shows the Amritsar Town Hall entrance to the museum that preserves Partition accounts and objects.",
};
export const colonialAdditionalSources: Readonly<Record<string, readonly HistoricalSource[]>> = {
  "colonial-indigo-1859": [
    {
      id: "colonial-indigo-1859-mulla-testimony",
      title: "Hadji Mulla’s testimony, 5 June 1860",
      url: "https://ncert.nic.in/textbook/pdf/hess203.pdf#page=11",
      publisher:
        "NCERT, Ruling the Countryside, source 3, from the commission’s Minutes of Evidence, vol. II, p. 67",
    },
    {
      id: "colonial-indigo-1859-archive-guide",
      title: "National Archives: collections and commission reports",
      url: "https://nationalarchives.nic.in/index.php/en/collection-glance",
      publisher: "National Archives of India",
    },
    {
      id: "colonial-indigo-1859-simpson-watercolour",
      title: "An Indigo Factory in Bengal: original watercolour and later print",
      url: "https://nt.global.ssl.fastly.net/binaries/content/assets/website/national/pdf/abc-bulletin-autumn-2021.pdf",
      publisher: "National Trust, ABC Bulletin, Autumn 2021",
    },
  ],
  "colonial-deccan-riots": [
    {
      id: "colonial-deccan-riots-archive-guide",
      title: "National Archives: Deccan Riots Commission report (1876)",
      url: "https://nationalarchives.nic.in/index.php/en/collection-glance",
      publisher: "National Archives of India",
    },
    {
      id: "colonial-deccan-riots-vinay-lal",
      title: "Agrarian Unrest: The Deccan Riots of 1875",
      url: "https://southasia.ucla.edu/history-politics/british-india/agrarian-unrest-deccan-riots-1875/",
      publisher: "Vinay Lal, UCLA MANAS",
    },
  ],
  "colonial-quit-india": [
    {
      id: "colonial-quit-india-regional-participation",
      title: "Unsung flag martyrs: Kanaklata Barua",
      url: "https://amritkaalcms.culture.gov.in/unsung-flag-martyrs-hgt",
      publisher: "Ministry of Culture, Government of India",
    },
  ],
  "colonial-transfer-1946": [
    {
      id: "colonial-transfer-1946-jinnah-photo-catalogue",
      title: "Second Cabinet Mission meeting with the Muslim League, 16 April 1946",
      url: "https://searcharchives.bl.uk/catalog/040-003082214",
      publisher: "British Library, Photo 429(12)",
    },
    {
      id: "colonial-transfer-1946-interim-photo-catalogue",
      title: "With Muslim League representatives in the Interim Government, 26 October 1946",
      url: "https://nehruarchive.in/visuals/with-muslim-league-representatives-in-the-interim-government-26-oct-1946-e9w287",
      publisher: "The Nehru Archive",
    },
  ],
  "colonial-independence-1947": [
    {
      id: "colonial-independence-1947-statute",
      title: "Indian Independence Act 1947: original enacted text",
      url: "https://www.legislation.gov.uk/ukpga/1947/30/pdfs/ukpga_19470030_en.pdf",
      publisher: "UK legislation archive",
    },
  ],
  "colonial-act-1935": [
    {
      id: "colonial-act-1935-statute",
      title: "Government of India Act 1935: enacted text",
      url: "https://www.legislation.gov.uk/ukpga/1935/2/pdfs/ukpga_19350002_en.pdf",
      publisher: "UK legislation archive",
    },
  ],
  "colonial-crown-1858": [
    {
      id: "colonial-crown-1858-statute",
      title: "Government of India Act 1858",
      url: "https://www.legislation.gov.uk/ukpga/Vict/21-22/106/pdfs/ukpga_18580106_en.pdf",
      publisher: "UK legislation archive",
    },
  ],
  "colonial-bengal-partition": [
    {
      id: "colonial-bengal-partition-map-index",
      title: "Imperial Gazetteer maps: historical atlas index",
      url: "https://dsal.uchicago.edu/maps/gazetteer/",
      publisher: "Digital South Asia Library, University of Chicago",
    },
  ],
  "colonial-world-war-one": [
    {
      id: "colonial-world-war-one-photo-catalogue",
      title: "Indian soldier cooking in France: Bain collection",
      url: "https://www.loc.gov/item/2014697839/",
      publisher: "Library of Congress",
    },
  ],
  "colonial-salt-1930": [
    {
      id: "colonial-salt-1930-salt-chronology",
      title: "Dandi March: chronological context",
      url: "https://bhuvan-app1.nrsc.gov.in/mhrd_ncert/help/Dandi_march.pdf",
      publisher: "NRSC Bhuvan / NCERT",
    },
  ],
};
export const colonialVideoGuides: Readonly<
  Record<string, { title: string; url: string; publisher: string; focus: string }>
> = {
  "colonial-railway-1853": {
    title: "Mountain Railways of India",
    url: "https://whc.unesco.org/en/list/944/video/",
    publisher: "UNESCO World Heritage Centre / credited producers",
    focus:
      "Modern heritage footage of later mountain railways. Compare engineering and terrain with the earlier Bombay-Thane line; this is not footage of the 1853 opening.",
  },
  "colonial-terminus": {
    title: "Chhatrapati Shivaji Terminus",
    url: "https://whc.unesco.org/en/list/945/video/",
    publisher: "UNESCO World Heritage Centre / NHK and TBS",
    focus:
      "Modern films of the surviving terminus explain its architecture and railway setting. Keep the modern recording separate from the construction period beginning in 1878.",
  },
  "colonial-world-war-one": {
    title: "With the Indian Troops at the Front, Part I",
    url: "https://film.iwmcollections.org.uk/record/1955",
    publisher: "Imperial War Museums, IWM 202-1",
    focus:
      "Official film made in rear areas in France in November-December 1915 and released in January 1916. Observe workshops, food and demonstrations; these selected scenes are not footage of the 1914 arrival or a complete record of frontline combat.",
  },
  "colonial-bourne-photography": {
    title: "Panorama of Calcutta, India, From the River Ganges (1899)",
    url: "https://www.bfi.org.uk/features/exploring-india-film-1899-1947",
    publisher: "British Film Institute",
    focus:
      "Compare still photography with this later 1899 moving panorama, linked on the BFI page. Despite its inherited title, the BFI identifies the location as Varanasi. A catalogue title can preserve an error; this is not footage of Bourne's expedition.",
  },
  "colonial-crown-1858": {
    title: "Scenes at His Excellency the Viceroy's Garden Party at Belvedere (1926)",
    url: "https://www.britishcouncil.in/india-on-film/",
    publisher: "British Council / British Film Institute",
    focus:
      "Choose the 1926 Belvedere garden-party film on the publisher's page. Commissioned by Lord Irwin, it records an elite ceremonial gathering decades after 1858; it does not depict the transfer to Crown government or everyday life across India.",
  },
  "colonial-independence-1947": {
    title: "Mahatma Gandhi Noa Khali March (1947)",
    url: "https://www.britishcouncil.in/india-on-film/",
    publisher: "British Council / British Film Institute; filmmaker Kanu Gandhi",
    focus:
      "Choose Kanu Gandhi's 1947 Noakhali film on the publisher's page. It follows peace work in a region now in Bangladesh, directly relevant to the history of communal violence and Partition. It is not footage of the independence ceremony or a generic refugee column.",
  },
};
export const colonialReadingNotes: Readonly<
  Record<
    string,
    { title: string; text: string; sourceKeys?: readonly (keyof typeof colonialSources)[] }
  >
> = {
  "colonial-salt-1930": {
    title: "How the salt campaign was reported",
    text: "Gandhi presented salt as a household necessity in Young India. The Meurisse images show what a French press agency chose to distribute. At Dharasana, Webb Miller described beatings by police and distinguished some of his own observations from official and volunteer accounts. Read the full dispatch for that distinction.",
    sourceKeys: ["saltTaxEditorial", "saltDharasanaDispatch", "saltPhotojournalism"],
  },
  "colonial-act-1935": {
    title: "Madras in 1937 and 1939",
    text: "In July 1937 Nehru explained why Congress had sought assurances on governors’ powers before taking office. After the Madras ministry resigned, the governor issued a section 93 proclamation on 30 October 1939. The House of Lords record of April 1941 dates that proclamation and records parliamentary consideration of its extension. Read Nehru’s note as the case made by a participant and Hansard as a record of how Parliament handled the proclamation.",
    sourceKeys: ["act1935ProvincialAutonomy", "act1935Madras", "act1935Text", "act1935Hansard"],
  },
  "colonial-bengal-famine-1943": {
    title: "Warnings, relief and the limits of death records",
    text: "Read Wallace Murray’s 28 August warning alongside the November parliamentary debate and the 1945 inquiry. A warning about shipping, a statement about relief and a district report record different stages of the response. Use the inquiry’s discussion of missing registrations alongside later estimates before citing a death toll.",
    sourceKeys: ["famine", "famine1943Hansard", "famine1943Inquiry", "famine1943Demography"],
  },
  "colonial-transfer-1946": {
    title: "Why provincial grouping mattered",
    text: "Section C paired Assam with Bengal. Read the Mission's procedure for drawing up group constitutions alongside the objections raised in the Assembly on 18 December. Compare those objections with Santokh Singh's June letter about Sikh representation in Punjab. The two sources show how the same proposal raised different regional concerns.",
    sourceKeys: ["transferMayPlan", "transferAssam", "transferSikhLetter"],
  },
  "colonial-independence-1947": {
    title: "Compare official dates with family memories",
    text: "Read the midnight Assembly proceedings alongside the Gazette notice to distinguish the transfer of power from publication of the boundary awards. Then compare Sahib Singh Virdi's account of his family's journey from Punjab with Ila Banerjee's account of leaving Mymensingh in 1950. Listen for what shaped each family's decision and when they could leave.",
    sourceKeys: ["partitionMidnightAssembly", "partitionGazette", "partitionOralHistory", "partitionBengalMigration"],
  },
  "colonial-quit-india": {
    title: "Compare a national resolution with local action",
    text: "Start with the text Congress adopted in Bombay on 8 August. Then compare the military telegram’s reports of troop patrols at Ahmedabad and shutdowns in Bengal. The IGNOU regional study follows local action beyond the telegram’s date, including the parallel administrations at Tamluk and Satara.",
    sourceKeys: ["quitIndiaResolution", "quitIndiaTelegram", "quitIndiaRegional"],
  },
  "colonial-deccan-riots": {
    title: "Read the records from both sides of a debt dispute",
    text: "Compare the gazetteer with the district magistrate’s account of Supa quoted in NCERT, then ask what each official document tells you about the cultivators’ reasons for destroying records. The National Archives guide points to the commission report, where a named witness’s deposition could add a different perspective.",
  },
  "colonial-indigo-1859": {
    title: "Who speaks in the commission record?",
    text: "Eden describes cases he encountered as an official and answers questions from the commission. In a separate hearing on 5 June 1860, Hadji Mulla gave his own reasons for refusing to sow. NCERT reproduces part of that exchange in source 3 of Ruling the Countryside.",
  },
  "colonial-terminus": {
    title: "Look past the architect’s name",
    text: "The period account quoted in the UNESCO nomination names an assistant engineer, a works supervisor, contractors and contributors from the Bombay School of Art. Read it alongside the images to see which details can be connected to named people and which can only be attributed to a workshop or trade.",
    sourceKeys: ["terminusNomination"],
  },
  "colonial-congress-1885": {
    title: "Read across the register and the resolutions",
    text: "The published register shows where the delegates came from. The first three resolutions show cooperation across those places: G. Subramania Iyer of Madras proposed an inquiry into Indian administration, and K. T. Telang of Bombay moved the resolution on legislative councils, which Dadabhai Naoroji supported.",
    sourceKeys: ["congressProceedings1885"],
  },
  "colonial-birsa": {
    title: "Read the photographs alongside Munda accounts",
    text: "Roy published the images in 1912, after Birsa’s death. Rycroft considers evidence that the photographs could belong to the earlier arrest in 1895. He also discusses how Mundari songs and later commemorations preserve other perspectives on Birsa and his followers.",
    sourceKeys: ["birsaRoy", "birsaPhotography", "birsaCommunity"],
  },
  "colonial-bengal-partition": {
    title: "Compare the map, the boycott and the painting",
    text: "The map records a colonial administrative decision. Banerjea explains why boycott appealed to organisers, Rabindranath Tagore argues for local initiative, and Abanindranath Tagore gives the motherland a visual form. Read Banglapedia alongside these sources for responses from eastern Bengal.",
  },
};
export const colonialAdditionalImageNeeds: Readonly<Record<string, string>> = {};
