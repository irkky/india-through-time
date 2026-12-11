require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("../docs/colonial-researched-media-manifest.json");
const legacy = require("../docs/colonial-media-manifest.json");
const { assertGalleryCatalog, galleryImage } = require("./helpers/media.cjs");
const { colonialEvents } = require("../src/data/timeline/colonial/events.ts");
const { colonialGalleries } = require("../src/data/scenes/colonial-galleries.ts");
const { colonialExhibitPresentations } = require("../src/data/scenes/colonial-exhibits.ts");

test("Colonial media downloads are complete, credited and assigned to valid scenes", () => {
  assertGalleryCatalog(colonialGalleries, manifest, legacy, "colonial");
  for (const item of manifest) {
    const bytes = fs.readFileSync(`public${item.src}`);
    assert.equal(bytes.readUInt16BE(0), 0xffd8);
    assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, `Complete JPEG: ${item.src}`);
    assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), item.sha256);
    for (const key of [
      "alt",
      "caption",
      "credit",
      "license",
      "licenseUrl",
      "sourceUrl",
      "downloadUrl",
      "captureDate",
    ])
      assert.ok(item[key], `${item.filename}: ${key}`);
    assert.deepEqual(
      [...item.eventIds].sort(),
      Object.entries(colonialGalleries)
        .filter(([, images]) => images.some((i) => i.src === item.src))
        .map(([id]) => id)
        .sort(),
    );
  }
  for (const [id, gallery] of Object.entries(colonialGalleries)) {
    assert.ok(colonialEvents.some((event) => event.id === id));
    const exhibit = colonialExhibitPresentations[`exhibit-${id}`].exhibit;
    assert.equal(exhibit.gallery, gallery);
    for (const index of exhibit.stageImages) assert.ok(index === null || gallery[index]);
  }
});

test("Colonial evidence preserves chronology, later-image dates and specific acquisition gaps", () => {
  assert.equal(
    colonialEvents.flatMap((event) => event.media).filter((media) => media.kind === "video").length,
    6,
  );
  for (const event of colonialEvents) {
    assert.ok(event.details.length >= 4, `${event.id}: incomplete evidence notes`);
    assert.ok(event.imageNeeds.length || colonialGalleries[event.id]?.length, event.id);
    for (const need of event.imageNeeds) {
      assert.match(need.tag, /^ADD_[A-Z0-9_]+_EVIDENCE$/);
      assert.ok(need.instruction.trim(), need.tag);
    }
    assert.ok(event.details.some((detail) => detail.title === "Explore the visual evidence"));
    assert.equal(new Set(event.sources.map((source) => source.id)).size, event.sources.length);
    for (const detail of event.details)
      for (const id of detail.sourceIds)
        assert.ok(
          event.sources.some((source) => source.id === id),
          `${event.id}: ${id}`,
        );
    for (const media of event.media.filter((item) => item.kind === "video")) {
      assert.match(media.license, /External viewing link only/);
      assert.ok(event.sources.some((source) => source.url === media.sourceUrl));
    }
  }
  const act = colonialEvents.find((e) => e.id === "colonial-act-1935");
  assert.equal(act.dateStart.year, 1935);
  const electionEvidence = act.imageNeeds.find(
    (need) => need.tag === "ADD_COLONIAL_ACT_1935_EVIDENCE",
  );
  assert.match(electionEvidence?.instruction ?? "", /1937.*(?:polling|ballot|electoral)/i);
  assert.match(
    galleryImage(colonialGalleries, act.id, "act-1935-royal-assent.jpg").caption,
    /2 August 1935/,
  );
  assert.match(
    galleryImage(colonialGalleries, "colonial-independence-1947", "independence-act.jpg").caption,
    /1947/,
  );
  assert.match(
    galleryImage(colonialGalleries, "colonial-indigo-1859", "indigo-factory.jpg").caption,
    /1863/,
  );
  assert.match(
    galleryImage(colonialGalleries, "colonial-salt-1930", "salt-protest.jpg").caption,
    /uncertain|unresolved|conflict/i,
  );
  assert.match(
    colonialEvents
      .find((e) => e.id === "colonial-world-war-one")
      .media.find((m) => m.kind === "video").caption,
    /1915/,
  );
});
