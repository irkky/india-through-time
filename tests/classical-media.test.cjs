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
  assert.equal(manifest.length, 73);
  assert.equal(Object.keys(classicalGalleries).length, 21);
  assert.equal(
    new Set(Object.values(classicalGalleries).flatMap((g) => g.map((i) => i.src))).size,
    75,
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
    90,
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
    } else if (event.id === "nalanda-learning") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "nalanda-temple.jpg",
          "nalanda-stucco.jpg",
          "nalanda-monastery-1-cells.jpg",
          "nalanda-monastery-6-excavation-plan.jpg",
          "nalanda-devapala-charter-seal.jpg",
        ],
      );
      const reading = event.details.find(
        (detail) => detail.title === "Read the monastery plan and the grant",
      );
      assert.ok(reading?.sourceIds.includes("classical-nalanda-devapala"));
    } else if (event.id === "aryabhata-499") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "aryabhatiya-kern-circumference-verse.jpg",
          "aryabhatiya-kern-moving-boat-verse.jpg",
          "aryabhatiya-kern-chronology-verse.jpg",
        ],
      );
      assert.ok(
        classicalGalleries[event.id].every(
          (image) =>
            image.category === "Illustration" && image.caption.includes("1874 Sanskrit edition"),
        ),
      );
    } else if (event.id === "tamil-devotion") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "karaikkal-ammaiyar.jpg",
          "tamil-devotion-sambandar-met.jpg",
          "tamil-devotion-srivilliputhur-gopuram.jpg",
        ],
      );
      const reading = event.details.find(
        (detail) => detail.title === "Read and hear Andal's opening verse",
      );
      for (const id of ["text", "translation", "reading"]) {
        assert.ok(reading?.sourceIds.includes(`classical-tamil-tiruppavai-${id}`));
      }
    } else if (event.id === "bihar-buddha-bronze") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "met-38965.jpg",
          "bihar-buddha-profile.jpg",
          "bihar-buddha-met-robe-and-gesture.jpg",
          "bihar-buddha-comparison-cleveland-591.jpg",
          "bihar-buddha-kurkihar-akshobhya.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_BIHAR_BUDDHA_BRONZE");
    } else if (event.id === "ellora-caves") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "ellora-exterior.jpg",
          "ellora-kailasa.jpg",
          "ellora-cave-10-buddhist-chaitya.jpg",
          "ellora-cave-12-buddhist-monastery.jpg",
          "ellora-cave-32-jain-interior.jpg",
          "ellora-1883-general-plan.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_ELLORA_CAVES");
    } else if (event.id === "pallava-mahabalipuram") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "shore-temple.jpg",
          "mahabalipuram-dharmaraja-ratha.jpg",
          "mahabalipuram-mahishasuramardini-mandapa.jpg",
          "mahabalipuram-mahishasuramardini-panel.jpg",
          "mahabalipuram-great-relief.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_PALLAVA_MAHABALIPURAM");
    } else if (event.id === "brahmagupta-628") {
      assert.equal(event.imageNeeds.length, 0);
      const gallery = classicalGalleries[event.id];
      assert.deepEqual(
        gallery.map((image) => image.src.split("/").at(-1)),
        [
          "brahmagupta-dvivedin-addition-subtraction.jpg",
          "brahmagupta-dvivedin-multiplication-division.jpg",
          "brahmagupta-colebrooke-algorithm.jpg",
          "brahmagupta-colebrooke-division.jpg",
        ],
      );
      assert.ok(gallery.every((image) => image.category === "Illustration"));
      const reading = event.details.find(
        (detail) => detail.title === "Try the rules: fortunes, debts and zero",
      );
      assert.ok(reading?.sourceIds.includes("classical-brahmagupta-colebrooke"));
    } else if (event.id === "pattadakal-chalukya") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "pattadakal-virupaksha.jpg",
          "pattadakal-mallikarjuna-kasivisvanatha.jpg",
          "pattadakal-galaganatha.jpg",
          "pattadakal-burgess-virupaksha-plan.jpg",
          "pattadakal-lokamahadevi-singers-inscription.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_PATTADAKAL_CHALUKYA");
    } else if (event.id === "khajuraho-chandella") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "khajuraho-kandariya.jpg",
          "khajuraho-lakshmana-temple.jpg",
          "khajuraho-lakshmana-ganesha-south-niche.jpg",
          "khajuraho-parsvanatha-jain-temple.jpg",
          "khajuraho-yashovarman-inscription.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_KHAJURAHO_CHANDELLA");
    } else if (event.id === "chola-temples") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "met-39328.jpg",
          "thanjavur-festival.jpg",
          "thanjavur-temple.jpg",
          "chola-gangaikondacholapuram-brihadisvara.jpg",
          "chola-darasuram-airavatesvara-chariot.jpg",
          "chola-thanjavur-rajaraja-gifts-translation.jpg",
          "chola-swamimalai-lost-wax-mould.jpg",
        ],
      );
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
  const ibnBattuta = classicalEvents.find((event) => event.id === "ibn-battuta-india");
  assert.equal(classicalGalleries["ibn-battuta-india"], undefined);
  assert.ok(ibnBattuta.imageNeeds[0].instruction.includes("copy"));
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
