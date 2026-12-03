/** Explicit editorial image slots; a diagram is never silently treated as a photograph. */
export const empireImageNeeds: Readonly<Record<string, { tag: string; instruction: string }>> = {
  "kalinga-war": {
    tag: "ADD_ROCK_EDICT_XIII_PLATE",
    instruction:
      "A photograph or estampage of an identified version of Major Rock Edict XIII. Dhauli is included as site context and does not contain this passage.",
  },
  "ashoka-dhamma": {
    tag: "ADD_EDICT_SCRIPT_COMPARISON",
    instruction:
      "Verified Brahmi, Kharosthi, Greek and Aramaic inscription samples, each named and linked to a scholarly transcription; include translations separately.",
  },
  "barabar-ajivikas": {
    tag: "ADD_SUDAMA_INTERIOR_PLAN",
    instruction:
      "A measured Sudama plan and an interior photograph showing its rectangular and circular chambers. The exterior is included.",
  },
  "sanchi-mauryan-core": {
    tag: "ADD_SANCHI_CONSTRUCTION_PHASES",
    instruction:
      "A published phase drawing separating the Mauryan brick core, later enlargement and gateways. A present-day photograph is already included.",
  },
  "ashoka-lumbini": {
    tag: "ADD_LUMBINI_INSCRIPTION_DETAIL",
    instruction:
      "A legible close-up or estampage of the pillar inscription, with transcription and regnal-year reference; the overall pillar photograph is included.",
  },
  "mauryan-successors": {
    tag: "ADD_POST_MAURYAN_REGIONAL_MAP",
    instruction:
      "A dated regional map after c. 185 BCE, distinguishing different powers and contested areas rather than one successor empire.",
  },
};
