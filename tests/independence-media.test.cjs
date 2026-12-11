require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("../docs/independence-researched-media-manifest.json");
const legacy = require("../docs/independence-media-manifest.json");
const { assertGalleryCatalog, galleryImage } = require("./helpers/media.cjs");
const { independenceEvents } = require("../src/data/timeline/independence/events.ts");
const { independenceGalleries } = require("../src/data/scenes/independence-galleries.ts");
const { independenceExhibitPresentations } = require("../src/data/scenes/independence-exhibits.ts");

test("Independence media downloads are complete, credited and assigned to valid scenes", () => {
  assertGalleryCatalog(independenceGalleries, manifest, legacy, "independence");
  for (const item of manifest) {
    const bytes = fs.readFileSync(`public${item.src}`);
    if (item.src.endsWith(".png")) {
      assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(bytes.subarray(-8, -4).toString(), "IEND");
    } else {
      assert.equal(bytes.readUInt16BE(0), 0xffd8);
      assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, `Complete JPEG: ${item.src}`);
    }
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
      Object.entries(independenceGalleries)
        .filter(([, images]) => images.some((i) => i.src === item.src))
        .map(([id]) => id)
        .sort(),
    );
  }
  for (const [id, gallery] of Object.entries(independenceGalleries)) {
    assert.ok(independenceEvents.some((event) => event.id === id));
    const exhibit = independenceExhibitPresentations[`exhibit-${id}`].exhibit;
    assert.equal(exhibit.gallery, gallery);
    for (const index of exhibit.stageImages) assert.ok(index === null || gallery[index]);
  }
});

test("Independence evidence preserves chronology, later-image dates and specific acquisition gaps", () => {
  assert.equal(
    independenceEvents.flatMap((event) => event.media).filter((media) => media.kind === "video")
      .length,
    5,
  );
  for (const event of independenceEvents) {
    assert.ok(event.details.length >= 4, `${event.id}: incomplete evidence notes`);
    assert.ok(event.imageNeeds.length || independenceGalleries[event.id]?.length, event.id);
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
  assert.equal(independenceEvents.find((e) => e.id === "freedom-objectives").dateStart.year, 1946);
  assert.match(
    galleryImage(independenceGalleries, "freedom-ghadar", "ghadar-1913.jpg").caption,
    /23 December 1913/,
  );
  assert.match(
    galleryImage(independenceGalleries, "freedom-gaidinliu", "gaidinliu-stamp.jpg").caption,
    /1996.*commemoration/,
  );
  assert.match(
    galleryImage(independenceGalleries, "freedom-gaidinliu", "gaidinliu-hutton-portrait.png")
      .caption,
    /tentatively.*1932.*disagree/,
  );
  const prisonEvidence = independenceEvents
    .find((e) => e.id === "freedom-gaidinliu")
    .imageNeeds.find((need) => need.tag === "ADD_FREEDOM_GAIDINLIU_EVIDENCE");
  assert.match(prisonEvidence?.instruction ?? "", /prison register|release order/i);
  assert.match(
    galleryImage(independenceGalleries, "freedom-bhagat-singh", "bhagat-singh.jpg").caption,
    /1929/,
  );
  assert.match(
    independenceEvents.find((e) => e.id === "freedom-karachi").media.find((m) => m.kind === "video")
      .caption,
    /1936/,
  );
});
