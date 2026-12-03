require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const { empireEvents } = require("../src/data/timeline/empires/events.ts");
const { empireGalleries } = require("../src/data/scenes/empire-galleries.ts");
const { empireExhibitPresentations } = require("../src/data/scenes/empire-exhibits.ts");
const manifest = require("../docs/empires-media-manifest.json");

test("empire media files retain provenance and valid chronological scene assignments", () => {
  assert.equal(manifest.length, 52);
  assert.equal(Object.keys(empireGalleries).length, 17);
  assert.equal(
    new Set(Object.values(empireGalleries).flatMap((images) => images.map((image) => image.src)))
      .size,
    59,
  );
  for (const item of manifest) {
    const bytes = fs.readFileSync(`public${item.src}`);
    assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), item.sha256);
    assert.ok(bytes.length > 10000);
    // Check both ends to reject truncated downloads and HTML error pages.
    if (item.src.endsWith(".png")) {
      assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(bytes.subarray(-12).toString("hex"), "0000000049454e44ae426082");
    } else {
      assert.equal(bytes.readUInt16BE(0), 0xffd8);
      assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9);
    }
    for (const field of [
      "credit",
      "license",
      "licenseUrl",
      "sourceUrl",
      "downloadUrl",
      "alt",
      "caption",
    ])
      assert.ok(item[field], `${item.src}: missing ${field}`);
    assert.deepEqual(
      item.eventIds.sort(),
      Object.entries(empireGalleries)
        .filter(([, images]) => images.some((image) => image.src === item.src))
        .map(([id]) => id)
        .sort(),
    );
  }
  for (const [id, gallery] of Object.entries(empireGalleries)) {
    assert.ok(empireEvents.some((event) => event.id === id));
    const presentation = empireExhibitPresentations[`exhibit-${id}`];
    assert.equal(presentation.exhibit.gallery, gallery);
    for (const index of presentation.exhibit.stageImages)
      assert.ok(index === null || gallery[index]);
  }
  assert.match(empireGalleries["mahavira-jain-traditions"][0].caption, /15th century CE/);
  assert.match(empireGalleries["buddha-early-sangha"][0].caption, /11th century CE/);
  assert.match(empireGalleries["kalinga-war"][1].caption, /facsimile/);
  const kandaharTranscription = empireGalleries["ashoka-dhamma"][3];
  assert.match(kandaharTranscription.caption, /Modern transcription/);
  assert.equal(kandaharTranscription.license, "CC BY-SA 4.0");
  assert.match(empireGalleries["ashoka-lumbini"][1].caption, /part of the inscription/);
});

test("empire evidence links, reading passages and outstanding requests remain usable", () => {
  assert.equal(empireEvents.length, 17);
  assert.equal(
    empireEvents.reduce((sum, event) => sum + event.details.length, 0),
    119,
  );
  for (const event of empireEvents) {
    assert.ok(event.details.some((detail) => detail.title === "Visual evidence and its limits"));
    if (event.id === "mahajanapadas") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_VAISHALI_PHASE_PLAN"));
    } else if (event.id === "ganga-urban-life") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_NBPW_STRATIGRAPHIC_PLATE"));
    } else if (event.id === "magadha-rise") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_EARLY_PATALIPUTRA_PHASE_PLAN"));
    } else if (event.id === "mahavira-jain-traditions") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_JAIN_FOLIO_TRANSCRIPTION"));
    } else if (event.id === "taxila-northwest") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_BHIR_PHASE_PLAN"));
    } else if (event.id === "buddha-early-sangha") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_EARLY_BUDDHIST_SITE_SEQUENCE"));
    } else if (event.id === "early-punchmarked-money") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_CATALOGUED_COIN_PLATE"));
    } else if (event.id === "alexander-taxila") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_TAXILA_ENCOUNTER_MAP"));
    } else if (event.id === "mauryan-empire") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_MAURYAN_PHASE_MAP"));
    } else if (event.id === "mauryan-ringstone") {
      assert.equal(event.imageNeeds.length, 0);
      assert.ok(event.contentNeeds.some((need) => need.tag === "OPTIONAL_OBJECT_CONTEXT"));
    } else if (event.id === "mauryan-successors") {
      assert.equal(event.imageNeeds.length, 0);
      assert.equal(empireGalleries[event.id].length, 4);
      assert.ok(event.contentNeeds.some((need) => need.tag === "ADD_POST_MAURYAN_REGIONAL_MAP"));
    } else if (
      [
        "ashoka-rule",
        "kalinga-war",
        "ashoka-dhamma",
        "barabar-ajivikas",
        "sanchi-mauryan-core",
        "ashoka-lumbini",
      ].includes(event.id)
    ) {
      assert.equal(event.imageNeeds.length, 0);
      assert.equal(event.contentNeeds.length, 0);
    } else {
      assert.ok(event.imageNeeds.length);
    }
    for (const detail of event.details)
      for (const id of detail.sourceIds)
        assert.ok(event.sources.some((source) => source.id === id));
    assert.equal(event.media.length, empireGalleries[event.id].length);
  }
  assert.ok(
    empireEvents
      .find((event) => event.id === "sanchi-mauryan-core")
      .sources.some((source) => source.url === "https://whc.unesco.org/en/list/524/video"),
  );
});
