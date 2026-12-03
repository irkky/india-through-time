import type { HistoricalEvent, HistoricalSource } from "@/types/history";
import { ancientGalleries } from "@/data/scenes/ancient-galleries";

/** Evidence notes distinguish archaeological context, comparison and later witnesses. */
const notes: Record<string, readonly [account: string, imageRequest?: string]> = {
  "dholavira-water-city": [
    "Dholavira's reservoirs and channels belong to a city adapted to seasonal water supplies on Khadir island. The photograph makes the stone construction visible; a phase-labelled plan is still needed to connect particular reservoirs to successive building episodes. The city's long occupation range cannot date every wall.",
    "Add a measured reservoir and city plan with excavation phase, north arrow, scale and publication figure number; distinguish restored masonry from excavated fabric.",
  ],
  "indus-valley-civilization": [
    "The farming-study map opens a regional window onto northwest India: villages and smaller settlements matter alongside the famous urban centres. Its selected sites are a research sample, not the full extent of the civilization. Read it alongside Harappa's excavation sequence rather than treating modern borders as ancient boundaries.",
    "Add a sourced map locating Harappa, Mohenjo-daro, Dholavira, Rakhigarhi and Lothal, with a legend separating excavated sites, modern boundaries and inferred exchange routes.",
  ],
  "rakhigarhi-cemetery": [
    "The excavation-locality photograph establishes where fieldwork took place; the pottery chart asks a different question about burial practice. Shinde and colleagues found fewer associated pots in the sampled sub-adult burials than in adult burials. Neither an age comparison nor a pot count is a direct measure of caste, occupation or the total population.",
    "Add a non-graphic measured grave plan and its pottery inventory, retaining burial identifier, orientation, scale and excavation context. Explain how disturbed deposits were classified.",
  ],
  "mohenjo-daro-urban-life": [
    "Mohenjo-daro's wells, drains and brick structures connect urban life to water management. The photograph also shows why layers matter: UNESCO dates the Buddhist stupa visible behind the Great Bath to the second century CE. That later monument must not be read as part of the Harappan city's original skyline.",
    "Add an excavated house drain or well photograph paired with a measured section, structure identifier and phase; mark modern conservation work and preserve the scale.",
  ],
  "harappan-craft-workshops": [
    "The finished carnelian and terracotta beads shown here come from Mohenjo-daro and are held by the British Museum. They provide a material comparison for the Harappa workshop account. A finished bead can show shape and surface treatment; reconstructing a production sequence additionally requires documented unfinished pieces, tools and waste from secure contexts.",
    "Add a Harappa workshop plate pairing drill or abrasive evidence, unfinished beads and waste with excavated context, catalogue references and a metric scale.",
  ],
  "indus-seals-writing": [
    "The museum photograph pairs an ancient burnt-steatite seal with a modern impression. Comparing the two reveals how a carved design reverses when impressed. The object is evidence for a material practice, but the signs remain undeciphered: the gallery supplies neither a speculative translation nor a named owner.",
    "Add a documented sealing from an excavated context, with accession, material, dimensions and a source explaining its association; distinguish it from a modern demonstration impression.",
  ],
  "harappan-weights": [
    "The Ashmolean photograph shows cubical weights from Mohenjo-daro; the cited CSMVS account concerns a separate object, IV 483. Keeping these identities apart prevents a photograph from acquiring another object's measurements. Testing a weight system requires recorded masses and a comparative sample, not estimating values from apparent size in a display.",
    "Add a museum-authorised table of accession numbers, measured masses, materials and uncertainty, paired with a scale-bearing photograph of those same objects.",
  ],
  "indus-food-farming": [
    "The crop-processing study combines charred plant remains with phytoliths, microscopic silica traces from plants. Its winter-cereal ratios compare grain, chaff and weeds across settlements and phases. These traces help investigate processing activities and household organisation; they do not directly measure crop yields or prove that every Indus settlement grew the same crops.",
    "Add a published charred-seed or phytolith plate with taxon, site, sample, phase, recovery method and scale. Retain uncertain identifications and distinguish wild plants from domesticated crops.",
  ],
  "lothal-crafts-exchange": [
    "The UNESCO Tentative List submission associates Lothal with a large basin, storage and craft activity, and interprets the basin as a dock. A photograph shows its surviving form, while its ancient function also depends on water access and excavation evidence. Tentative-list status is distinct from inscription as a World Heritage property.",
    "Add a licensed measured basin plan with inlet and outlet evidence, dated phases and reconstructed shoreline clearly separated from measured remains.",
  ],
  "late-harappan-regionalisation": [
    "The painted Cemetery H vessels document a burial assemblage at Harappa. In Gujarat, the Bhagatrav pottery plate compares profiles assigned to Sorath and Late Sorath Harappan traditions. The trench drawing shows the Sorath Harappan deposit below mixed and medieval layers, illustrating why the context of a find matters. Vessel shapes help archaeologists compare assemblages across sites. They cannot track the movement of individual people.",
  ],
  "early-iron-ganga-vindhyas": [
    "At Raja Nala-ka-tila, slag and iron objects were reported in Period II deposits below the Northern Black Polished Ware horizon. At Jhusi, excavators distinguished two parts of the pre-Northern Black Polished Ware deposits by the presence or absence of iron. A radiocarbon date normally measures an associated organic sample, such as charcoal. The date applies to ironworking only if the deposit and its association are secure. Antiquity issued a correction in December 2003.",
  ],
  "rigvedic-oral-traditions": [
    "The early nineteenth-century Schøyen manuscript records Vedic accents and corrections in red. The Devī Sūkta folio places verses 10.125.1–2 alongside commentary, showing another way the hymns were preserved in writing. Both folios are later copies of an older text. Modern recordings let us hear documented living recitation traditions. The date of a recording or manuscript tells us when that witness was made.",
  ],
  "later-vedic-societies": [
    "The Sonkh bowl comes from an archaeological tradition that overlaps the timeline's date range. The Aitareya Brahmana manuscript is a copy from about 1827 CE that shows how ritual texts were preserved in writing. The Panjal photograph shows how one community built an altar in 2011. Each source answers a different question about objects, texts or performance.",
  ],
  "early-upanishads": [
    "The two manuscript photographs show copies dated 1865 CE in their image records. The University of Pennsylvania catalogue offers another witness to the Chandogya. The banyan photograph gives a close look at the object in the seed analogy. To read the two dialogues, use the cited passages below.",
  ],
  "painted-grey-ware": [
    "Compare the shape of the Sonkh bowl with the painted motifs on the British Museum fragments. Use the map to see where the wares have been reported, then turn to the excavation reports to check how they were found. A shared map location could represent objects from different layers. Only the recorded positions of those finds can show whether they occurred together in a deposit.",
  ],
};

const supplements: Record<string, readonly HistoricalSource[]> = {
  "early-iron-ganga-vindhyas": [
    {
      id: "tewari-correction",
      title: "Tewari: December 2003 correction notice",
      publisher: "Antiquity",
      url: "https://www.antiquity.ac.uk/projgall/tewari/",
    },
  ],
  "rigvedic-oral-traditions": [
    {
      id: "schoyen-2097",
      title: "Rigveda-Samhita, MS 2097: manuscript catalogue",
      publisher: "The Schøyen Collection",
      url: "https://www.schoyencollection.com/23-religions/living-religions/23-16-hinduism/veda/rigveda-samhita-ms-2097",
    },
    {
      id: "vedic-film",
      title: "Watch: Tradition of Vedic chanting",
      publisher: "UNESCO Intangible Cultural Heritage",
      url: "https://ich.unesco.org/en/video/41576",
    },
    {
      id: "vedic-recitation",
      title: "Listen and read: Rigveda, Shakala Samhita, Maharashtra tradition",
      publisher: "IGNCA Vedic Heritage Portal",
      url: "https://vedicheritage.gov.in/samhitas/rigveda/shakala-samhita/maharashtra-tradition/",
    },
  ],
  "later-vedic-societies": [
    {
      id: "ignca-shatapatha",
      title: "Read: Shatapatha Brahmana, texts and editions",
      publisher: "IGNCA Vedic Heritage Portal",
      url: "https://vedicheritage.gov.in/brahmanas/shatapatha-brahmana/",
    },
    {
      id: "schoyen-2164",
      title: "Aitareya Brahmana, MS 2164: manuscript catalogue",
      publisher: "The Schøyen Collection",
      url: "https://www.schoyencollection.com/23-religions/living-religions/23-16-hinduism/brahmanas/aitereya-brahmana-ms-2164",
    },
    {
      id: "witzel-panjal-2011",
      title: "Report on the Atiratra ritual held in Kerala in April 2011",
      author: "Michael Witzel",
      publisher: "Harvard University, South Asia Initiative",
      url: "https://mittalsouthasiainstitute.harvard.edu/wp-content/uploads/2012/08/KERALA-report-Witzel.pdf",
    },
  ],
  "early-upanishads": [
    {
      id: "penn-chandogya",
      title: "Explore: Chandogya manuscript, Ms. Coll. 390, Item 1146",
      publisher: "University of Pennsylvania Libraries / OPenn",
      url: "https://openn.library.upenn.edu/Data/0002/html/mscoll390_item1146.html",
    },
  ],
};

export function enrichAncientEvent(event: HistoricalEvent): HistoricalEvent {
  const note = notes[event.id];
  if (!note) return event;
  const gallery = ancientGalleries[event.id] ?? [];
  const visualSources: HistoricalSource[] = Array.from(
    new Map(gallery.map((image) => [image.sourceUrl, image])).values(),
  ).map((image, index) => ({
    id: `${event.id}-visual-${index + 1}`,
    title: `${image.credit}: visual evidence and provenance`,
    url: image.sourceUrl,
  }));
  const extra = supplements[event.id] ?? [];
  const sources = [...event.sources, ...visualSources, ...extra];
  const viewing =
    event.id === "rigvedic-oral-traditions"
      ? [
          {
            title: "Watch and listen: a living tradition",
            text: "Use the video guide to play UNESCO's film about the living tradition of Vedic chanting, or open its source directly. The IGNCA portal also documents the identified Maharashtra tradition of the Shakala Samhita. These resources concern modern transmission; they are not sound recordings from ancient India. Playback and availability remain managed by the publishers.",
            sourceIds: ["vedic-film", "vedic-recitation"],
          },
        ]
      : [];
  return {
    ...event,
    sources,
    details: [
      {
        title: "Reading the evidence",
        text: note[0],
        sourceIds: sources
          .filter((source) => !["vedic-film", "vedic-recitation"].includes(source.id))
          .map((source) => source.id),
      },
      ...viewing,
      ...(event.id === "later-vedic-societies"
        ? [
            {
              title: "Read a royal consecration formula",
              text: "In Shatapatha Brahmana 5.3.3.12, the ritual speaker presents the ruler to the people and adds, “Soma is the king of us Brahmans!” (Julius Eggeling, 1894, p. 72, public-domain translation.) The formula distinguishes the ruler's authority from the ritual standing claimed for Brahmins. It is an instruction for a ceremony.",
              sourceIds: ["eggeling-shatapatha-royal-consecration", "ignca-shatapatha"],
            },
          ]
        : []),
      ...(event.id === "early-upanishads"
        ? [
            {
              title: "Shvetaketu and the banyan seed",
              text: "Chandogya Upanishad 6.12.1–3. Shvetaketu splits a tiny seed and says he can see nothing inside. His father asks him to consider “that subtile essence which you do not perceive there” and connects it to the self. F. Max Müller, public-domain translation, 1879, p. 104.",
              sourceIds: ["muller-chandogya-seed"],
            },
            {
              title: "Maitreyi's question about wealth",
              text: "Brihadaranyaka Upanishad 2.4.1–5. When Yajnavalkya proposes dividing his property, Maitreyi asks whether wealth could make her immortal: “should I be immortal by it?” He answers that wealth cannot give immortality. She asks to be taught what he knows, and the dialogue turns to the self. F. Max Müller, public-domain translation, 1884, pp. 108–110.",
              sourceIds: ["muller-brihadaranyaka-maitreyi"],
            },
          ]
        : []),
    ],
    imageNeeds: note[1]
      ? [{ tag: `IMAGE_${event.id.replaceAll("-", "_").toUpperCase()}`, instruction: note[1] }]
      : undefined,
    contentNeeds: event.contentNeeds
      ?.filter(
        (need) => !["ADD_SITE_PHOTO", "ADD_WEIGHT_PHOTO", "OPTIONAL_MANUSCRIPT"].includes(need.tag),
      )
      .map((need) =>
        need.tag === "ADD_POTTERY_PLATE"
          ? {
              ...need,
              instruction:
                "The Sonkh museum photograph is included. Add an excavated pottery plate with layer, accession and metric scale to supply the missing archaeological context.",
            }
          : need,
      ),
    media: gallery.length
      ? gallery.map((image, index) => ({
          id: `${event.id}-gallery-${index + 1}`,
          kind: "image" as const,
          alt: image.alt,
          caption: image.caption,
          credit: image.credit,
          license: image.license,
          sourceUrl: image.sourceUrl,
          historicalContext: image.caption,
        }))
      : event.media,
  };
}
