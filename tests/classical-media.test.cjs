require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("../docs/classical-researched-media-manifest.json");
const legacy = require("../docs/classical-media-manifest.json");
const { assertGalleryCatalog } = require("./helpers/media.cjs");
const { classicalEvents } = require("../src/data/timeline/classical/events.ts");
const { classicalGalleries } = require("../src/data/scenes/classical-galleries.ts");
const { classicalExhibitPresentations } = require("../src/data/scenes/classical-exhibits.ts");

test("Classical media downloads are complete, credited and assigned to valid scenes", () => {
  assertGalleryCatalog(classicalGalleries, manifest, legacy, "classical");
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
      "captureDate",
    ])
      assert.ok(item[key], `${item.filename}: ${key}`);
    if (item.filename === "ibn-battuta-delhi-malabar-places.jpg") {
      assert.match(item.modifications, /^Original locator compiled with Natural Earth/);
      assert.match(item.credit, /^India Through Time,/);
      assert.match(item.captureDate, /^Modern editorial map prepared \d{4}-\d{2}-\d{2}$/);
    } else {
      assert.ok(item.downloadUrl, `${item.filename}: downloadUrl`);
    }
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
    97,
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
    } else if (event.id === "rani-ki-vav") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "rani-ki-vav.jpg",
          "rani-ki-vav-fourth-level.jpg",
          "rani-ki-vav-western-well-shaft.jpg",
          "rani-ki-vav-varaha-relief.jpg",
          "rani-ki-vav-vamana-niche.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_RANI_KI_VAV");
    } else if (event.id === "hoysala-temples") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "hoysaleswara.jpg",
          "hoysala-belur-channakeshava.jpg",
          "hoysala-somanathapura-keshava.jpg",
          "hoysala-somanathapura-inscribed-friezes.jpg",
          "hoysala-somanathapura-signed-images-plate-xix.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_HOYSALA_TEMPLES");
    } else if (event.id === "indian-devotional-dialogues") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "nizamuddin-shrine.jpg",
          "nizamuddin-khamsa-folio.jpg",
          "kabir-granthavali-woven-cloth.jpg",
          "nizamuddin-dargah-qawwali.jpg",
        ],
      );
    } else if (event.id === "qutb-complex") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "qutb-alai.jpg",
          "qutb-quwwat-ul-islam-courtyard.jpg",
          "qutb-asi-phased-plan-1921.jpg",
          "qutb-alai-darwaza-eastern-inscription.jpg",
          "qutb-unfinished-alai-minar.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_QUTB_COMPLEX");
    } else if (event.id === "konark-sun-temple") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "konark-wheel.jpg",
          "konark-detail.jpg",
          "konark-jagamohana-from-dance-hall.jpg",
          "konark-surya-south-niche.jpg",
          "konark-swarup-ground-plan-1910.jpg",
          "konark-north-view-watercolour-1820.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_KONARK_SUN_TEMPLE");
    } else if (event.id === "delhi-sultanate") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "tughluq-coin.jpg",
          "delhi-iltutmish-silver-tanka-bmc36.jpg",
          "delhi-alauddin-khalji-silver-tanka-bmc164.jpg",
          "delhi-muhammad-tughluq-token-bmc301.jpg",
          "delhi-bahlul-lodi-base-metal-coin-bmc483.jpg",
        ],
      );
      assert.equal(event.contentNeeds[0]?.tag, "MAP_PLACEHOLDER_DELHI_SULTANATE");
    } else if (event.id === "ibn-battuta-india") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "ibn-battuta-rihla-bnf-arabe-2291.jpg",
          "ibn-battuta-delhi-malabar-places.jpg",
          "ibn-battuta-relay-post-rihla-1855.jpg",
          "ibn-battuta-calicut-rihla-1858.jpg",
        ],
      );
      assert.match(classicalGalleries[event.id][0].caption, /Arabe 2291/);
      assert.equal(classicalGalleries[event.id][1].category, "Map");
    } else if (event.id === "vijayanagara-city") {
      assert.equal(event.imageNeeds.length, 0);
      assert.deepEqual(
        classicalGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "hampi-reliefs.jpg",
          "hampi-hemakuta-virupaksha-landscape.jpg",
          "hampi-sewell-city-plan-1900.jpg",
          "hampi-royal-enclosure-stepped-tank.jpg",
          "hampi-abd-al-razzaq-bazaars-1857.jpg",
        ],
      );
      assert.equal(classicalGalleries[event.id][2].category, "Map");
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
