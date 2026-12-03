require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("../docs/classical-researched-media-manifest.json");
const { classicalEvents } = require("../src/data/timeline/classical/events.ts");
const { classicalGalleries } = require("../src/data/scenes/classical-galleries.ts");
const { classicalExhibitPresentations } = require("../src/data/scenes/classical-exhibits.ts");

test("Classical media downloads are complete, credited and assigned to valid scenes", () => {
  assert.equal(manifest.length, 38);
  assert.equal(Object.keys(classicalGalleries).length, 19);
  assert.equal(
    new Set(Object.values(classicalGalleries).flatMap((g) => g.map((i) => i.src))).size,
    40,
  );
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
      Object.entries(classicalGalleries)
        .filter(([, images]) => images.some((i) => i.src === item.src))
        .map(([id]) => id)
        .sort(),
    );
  }
  for (const [id, gallery] of Object.entries(classicalGalleries)) {
    assert.ok(classicalEvents.some((event) => event.id === id));
    const exhibit = classicalExhibitPresentations[`exhibit-${id}`].exhibit;
    assert.equal(exhibit.gallery, gallery);
    for (const index of exhibit.stageImages) assert.ok(index === null || gallery[index]);
  }
});

test("Classical evidence separates later imagery, external recordings and missing manuscripts", () => {
  assert.equal(
    classicalEvents.reduce((sum, event) => sum + event.details.length, 0),
    83,
  );
  assert.equal(
    classicalEvents.flatMap((event) => event.media).filter((media) => media.kind === "video")
      .length,
    9,
  );
  for (const event of classicalEvents) {
    if (event.id === "indo-greek-india") {
      assert.equal(event.imageNeeds.length, 0);
      assert.equal(classicalGalleries[event.id].length, 4);
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_INDO_GREEK_INDIA");
    } else if (event.id === "ajanta-caves") {
      assert.equal(event.imageNeeds.length, 0);
      assert.equal(classicalGalleries[event.id].length, 5);
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_AJANTA_CAVES");
    } else if (event.id === "kushan-connections") {
      assert.equal(event.imageNeeds.length, 0);
      assert.equal(classicalGalleries[event.id].length, 5);
      assert.equal(
        classicalGalleries[event.id][1].sourceUrl,
        "https://www.clevelandart.org/art/1972.43",
      );
    } else if (event.id === "gupta-world") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "samudragupta-coin.jpg",
          "gupta-prayaga-prashasti-facsimile.jpg",
          "gupta-udayagiri-varaha.jpg",
          "gupta-prabhavatigupta-pune-plates.jpg",
          "gupta-sarnath-standing-buddha.jpg",
        ],
      );
      const reading = event.details.find((detail) => detail.title.startsWith("Read the pillar"));
      assert.ok(reading?.sourceIds.includes("classical-gupta-prashasti-translation"));
    } else {
      assert.equal(event.imageNeeds.length, 1);
      assert.match(event.imageNeeds[0].tag, /^ADD_[A-Z_]+$/);
    }
    assert.ok(event.details.some((detail) => detail.title === "Visual evidence and its limits"));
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
  for (const id of ["aryabhata-499", "brahmagupta-628", "ibn-battuta-india"]) {
    assert.equal(classicalGalleries[id], undefined);
    assert.ok(
      classicalEvents.find((event) => event.id === id).imageNeeds[0].instruction.includes("copy"),
    );
  }
  assert.match(classicalGalleries["tamil-devotion"][0].caption, /late thirteenth century/);
  assert.match(classicalGalleries["delhi-sultanate"][0].caption, /not verified/);
  assert.match(classicalGalleries["konark-sun-temple"][1].caption, /same wheel/);
  assert.ok(
    classicalGalleries["chola-temples"].some(
      (image) => image.category === "Illustration" && /No scale/.test(image.caption),
    ),
  );
  assert.ok(
    classicalEvents
      .find((event) => event.id === "bihar-buddha-bronze")
      .sources.some(
        (source) => source.url === "https://www.metmuseum.org/essays/3d-xray-bronze-buddha",
      ),
  );
});
