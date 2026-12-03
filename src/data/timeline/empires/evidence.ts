import type { HistoricalEvent, HistoricalSource } from "@/types/history";
import { empireGalleries } from "@/data/scenes/empire-galleries";

const notes: Readonly<Record<string, string>> = {
  mahajanapadas:
    "Use the map to locate the political centres, then compare the photographs of Rajgir and Vaishali. Shading on the map shows estimated regions. The surviving masonry belongs to sites with long histories, so the views alone cannot date the walls or show how decisions were made.",
  "ganga-urban-life":
    "The Sonkh sherd shows the polished surface, while the Rajghat photograph places an excavated city in its river setting. The findspot map brings together discoveries from several centuries, including phases outside this record's date range. Use the local excavation reports to check which finds occurred together and which activities they can document.",
  "magadha-rise":
    "Begin with Rajgir's hill setting, then use the early survey to locate remains in Patna. Compare the excavated timbers at Bulandi Bagh with the later Mauryan pillar at Kumrahar. These finds document structures at separate locations. The date and sequence of the pre-Mauryan capital still depend on stratigraphy and a comparison with textual accounts.",
  "mahavira-jain-traditions":
    "The three works show how later Jain communities pictured preaching, meditation and monastic care for living beings. The painted assembly represents Mahavira. The marble figure is identified as probably Mahavira. The Patan palm leaf recounts his birth in its text and depicts the Jain monk Gautama in its illustration. Each object dates centuries after the period on the timeline.",
  "taxila-northwest":
    "The modern and archival views both show Bhir Mound. Compare the foundations and irregular spaces, keeping excavation, exposure and conservation in mind. The separate coin plate documents a buried group of objects. The architecture and coins can answer different questions about the settlement and its connections.",
  "buddha-early-sangha":
    "Compare three kinds of evidence. The sculpture is an eleventh-century interpretation of the sermon made in Bihar, probably Nalanda. The Met identifies the teaching gesture and records the sculptor Vijaka in the base inscription. The Sarnath photograph shows the later building history of the place associated with the sermon. The Gandhara fragments show Buddhist literature copied in another region and language, centuries after the timeline event.",
  "early-punchmarked-money":
    "Compare the Gandhara bent bar's overall shape with the clipped outline of the Cleveland coin and the two faces of the photographed Magadha karshapana. The Cleveland catalogue gives dimensions for its own object. The 3.51-gram measurement cited in this section belongs to a separate British Museum coin. Catalogue attributions, photographs and documented hoard associations answer different questions about early money.",
  "alexander-taxila":
    "Use the Bhir photograph for the setting of the visit, Cunningham's map for a historical proposal about the route, and the medallion for imagery associated with the later campaign at the Hydaspes. None gives an eyewitness view of the meeting. The Taxila visit, the proposed Indus crossing and the battle at the Jhelum should be located separately.",
  "mauryan-empire":
    "Compare the displayed shaft with the archival excavation view and the measured plan of Kumrahar. The plan maps the early excavation's interpretation of the column positions, while the purpose of the hall is still debated. The carved capital comes from a separate findspot at Bulandi Bagh. The monastery-hospital at Kumrahar belongs to a later phase.",
  "mauryan-ringstone":
    "Start with the complete photograph of the fragment, then inspect the cropped view of the same carved band. The two intact ring stones have separate accession numbers and show how other makers arranged similar forms. The third–second-century BCE date overlaps dynastic change. The object's findspot, workshop and function remain uncertain.",
  "ashoka-rule":
    "Compare the lion capital, the surviving shaft and the numbered impression from Sarnath. The capital was the sculpted top of the monument. The shaft carried the royal inscription and later writing. The Delhi–Topra impressions record a different set of messages on another pillar. Use the named transcriptions to distinguish surviving letters from what editors restore.",
  "kalinga-war":
    "The Girnar plate specifically reproduces Major Rock Edict XIII in Brahmi, while the existing Dhauli photograph shows a different edict site. The facsimile's broken areas and line numbers belong to an editorial record. Compare versions and translations rather than treating every Ashokan inscription as a copy of the Kalinga-war passage.",
  "ashoka-dhamma":
    "Shahbazgarhi's published plate identifies Edicts VII and XII in Kharosthi; Lumbini provides a photographed Brahmi comparison. These are different texts as well as different scripts. Their visual contrast cannot be used as a line-for-line translation exercise. Greek and Aramaic examples remain a separate, explicitly tagged research need.",
  "barabar-ajivikas":
    "The archival exterior and modern interior detail show different aspects of Sudama. The close-up reveals worked curved surfaces but cannot establish the dimensions of the rectangular and circular chambers. Surface scratches are not automatically ancient writing; identify the dedicatory inscription separately before drawing conclusions about patrons and beneficiaries.",
  "sanchi-mauryan-core":
    "The site photograph and UNESCO film show an accumulated monument. Distinguish the early brick stupa and pillar from the enlarged stone-covered structure and later carved gateways. Present-day footage is useful for orientation, but a phase drawing is still needed to assign individual features to their construction periods.",
  "ashoka-lumbini":
    "The whole pillar and close-up now complement one another. The photograph shows part of the inscription on a curved surface, so not every line is fully visible. In the cited translation the royal visit is dated by twenty years since consecration; that reference must remain separate from disputed dates for the Buddha's birth.",
  "mauryan-successors":
    "Sanchi provides a visual bridge into the next chapter: its enlarged stupa and gateways demonstrate a longer building history than the Mauryan dynasty. This is continuity at a specific religious site, not evidence for a single successor kingdom or uniform political conditions across the subcontinent in 185 BCE.",
};

const resources: Readonly<
  Record<
    string,
    readonly { source: HistoricalSource; title: string; text: string; locator: string }[]
  >
> = {
  "mahavira-jain-traditions": [
    {
      source: {
        id: "acaranga-jacobi-1884",
        title: "Acaranga Sutra I.4.1: Righteousness",
        author: "Hermann Jacobi (translator)",
        publicationYear: 1884,
        publisher: "Sacred Books of the East 22 / Internet Sacred Text Archive",
        url: "https://original.sacred-texts.com/jai/sbe22/sbe2220.htm",
      },
      title: "Read a passage: restraint toward living beings",
      text: "The Acaranga Sutra says that “all breathing, existing, living, sentient creatures should not be slain, nor treated with violence” (Book I, Lecture 4, Lesson 1, paragraph 1, p. 36, Hermann Jacobi's public-domain 1884 translation). The passage states a principle of non-violence. Compare it with how monastic and lay vows put restraint into practice.",
      locator: "Book I, lecture 4, lesson 1, paragraphs 1-3; pp. 36-37",
    },
  ],
  "buddha-early-sangha": [
    {
      source: {
        id: "sn5611-thanissaro",
        title: "SN 56.11: Setting the Wheel of Dhamma in Motion",
        author: "Thanissaro Bhikkhu (translator)",
        publisher: "Access to Insight",
        url: "https://accesstoinsight.org/tipitaka/sn/sn56/sn56.011.than.html",
      },
      title: "Read a discourse: SN 56.11",
      text: "This discourse situates the teaching at the Deer Park near Varanasi and sets out the middle way and Four Noble Truths. Open the named translation to read its sequence in context. It is a transmitted canonical account, not a contemporary recording; the eleventh-century sculpture is a separate visual interpretation of the sermon.",
      locator: "Samyutta Nikaya 56.11; opening setting, middle way and four truths",
    },
    {
      source: {
        id: "sn5611-sujato",
        title: "SN 56.11: Rolling Forth the Wheel of Dhamma",
        author: "Bhikkhu Sujato (translator)",
        publisher: "SuttaCentral",
        url: "https://suttacentral.net/sn56.11/en/sujato?lang=en",
      },
      title: "Compare the middle way in translation",
      text: "In Bhikkhu Sujato's English translation, the discourse identifies the middle way with the noble eightfold path. Read the opening alongside Thanissaro Bhikkhu's rendering and look for differences in how the translators name the eight practices. Sujato's Linked Discourses edition is released under CC0 1.0.",
      locator:
        "SN 56.11, opening paragraphs and the eightfold path; Sujato's Linked Discourses edition",
    },
  ],
  "mauryan-empire": [
    {
      source: {
        id: "bihar-kumhrar",
        title: "Kumhrar Park: excavated Pataliputra remains",
        publisher: "Department of Tourism, Government of Bihar",
        url: "https://tourism.bihar.gov.in/en/destinations/patna/kumrahar-puratav-park",
      },
      title: "Read the site in phases",
      text: "The official site account identifies an eighty-pillared hall and separately dates Arogya Vihar, the monastery-hospital, to the fourth-fifth centuries CE. Its descriptions differ over the hall's precise function. Treat the surviving pillar as architectural evidence and keep later buildings separate from the Mauryan account.",
      locator: "Site description: pillared hall and Arogya Vihar",
    },
  ],
  "sanchi-mauryan-core": [
    {
      source: {
        id: "unesco-sanchi-film",
        title: "Watch: Buddhist Monuments at Sanchi",
        publisher: "UNESCO / NHK",
        url: "https://whc.unesco.org/en/list/524/video",
      },
      title: "Watch the monument in its landscape",
      text: "UNESCO's NHK heritage film provides a modern view of the site. Look for the stupa, enclosure and gateways, while keeping their different building phases in mind. The film remains on the publisher's site because its footage is all rights reserved; no local copy or automatic playback is supplied.",
      locator: "UNESCO/NHK Videos on Heritage: Sanchi",
    },
  ],
};

const pending: Readonly<Record<string, readonly [string, string]>> = {
  "kalinga-war": [
    "ADD_EDICT_XIII_VERSION_COMPARISON",
    "The Girnar Edict XIII facsimile is included. Add a line-aligned transcription and scholarly comparison with another identified version, retaining damaged readings and identifying the translator and edition.",
  ],
  "ashoka-dhamma": [
    "ADD_GREEK_ARAMAIC_EDICT_EVIDENCE",
    "Brahmi and Kharosthi examples are included. Add securely sourced, rights-cleared Greek and Aramaic examples with their actual site, text, edition and translation; do not imply they reproduce the same passage.",
  ],
  "barabar-ajivikas": [
    "ADD_SUDAMA_MEASURED_PLAN",
    "Sudama's exterior and an interior surface detail are included. Add a measured two-chamber plan, dimensions and dedication location, with publication reference and scale; identify later alterations separately.",
  ],
  "ashoka-lumbini": [
    "ADD_LUMBINI_LINE_ALIGNMENT",
    "The overall pillar and inscription detail are included. Add a complete line-by-line transcription aligned to an uncropped record, including regnal dating and uncertain readings; do not infer missing edges from this photograph.",
  ],
};

export function enrichEmpireEvent(event: HistoricalEvent): HistoricalEvent {
  const gallery = empireGalleries[event.id] ?? [];
  const visualSources: HistoricalSource[] = Array.from(
    new Map(gallery.map((image) => [image.sourceUrl, image])).values(),
  ).map((image, index) => ({
    id: `${event.id}-visual-${index + 1}`,
    title: `${image.credit}: image record and provenance`,
    url: image.sourceUrl,
  }));
  const reading = resources[event.id] ?? [];
  const sources = [...event.sources, ...visualSources, ...reading.map((item) => item.source)];
  const request = pending[event.id];
  return {
    ...event,
    sources,
    details: [
      ...(event.details ?? []),
      {
        title: "Visual evidence and its limits",
        text: notes[event.id]!,
        sourceIds: [...event.sources, ...visualSources, ...reading.map((item) => item.source)].map(
          (source) => source.id,
        ),
      },
      ...reading.map((item) => ({
        title: item.title,
        text: item.text,
        sourceIds: [item.source.id],
      })),
    ],
    citations: [
      ...(event.citations ?? []),
      ...reading.map((item) => ({ sourceId: item.source.id, locator: item.locator })),
    ],
    imageNeeds: request ? [{ tag: request[0], instruction: request[1] }] : event.imageNeeds,
    contentNeeds: request ? [{ tag: request[0], instruction: request[1] }] : event.contentNeeds,
    media: gallery.map((image, index) => ({
      id: `${event.id}-gallery-${index + 1}`,
      kind: image.category === "Illustration" ? ("illustration" as const) : ("image" as const),
      alt: image.alt,
      caption: image.caption,
      credit: image.credit,
      license: image.license,
      sourceUrl: image.sourceUrl,
      historicalContext: image.caption,
    })),
  };
}
