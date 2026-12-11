require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("../docs/early-modern-researched-media-manifest.json");
const legacy = require("../docs/early-modern-media-manifest.json");
const { assertGalleryCatalog, assertImageFile, galleryImage } = require("./helpers/media.cjs");
const { earlyModernEvents } = require("../src/data/timeline/early-modern/events.ts");
const { earlyModernGalleries } = require("../src/data/scenes/early-modern-galleries.ts");
const { earlyModernExhibitPresentations } = require("../src/data/scenes/early-modern-exhibits.ts");

test("Early modern media downloads are complete, credited and assigned to valid scenes", () => {
  assertGalleryCatalog(earlyModernGalleries, manifest, legacy, "early-modern");
  for (const item of manifest) {
    const bytes = fs.readFileSync(`public${item.src}`);
    assertImageFile(bytes, item.src);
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
      Object.entries(earlyModernGalleries)
        .filter(([, images]) => images.some((i) => i.src === item.src))
        .map(([id]) => id)
        .sort(),
    );
  }
  for (const [id, gallery] of Object.entries(earlyModernGalleries)) {
    assert.ok(earlyModernEvents.some((event) => event.id === id));
    const exhibit = earlyModernExhibitPresentations[`exhibit-${id}`].exhibit;
    assert.equal(exhibit.gallery, gallery);
    for (const index of exhibit.stageImages) assert.ok(index === null || gallery[index]);
  }
});

test("Early modern evidence preserves chronology, later-image dates and specific acquisition gaps", () => {
  assert.equal(
    earlyModernEvents.reduce((sum, event) => sum + event.details.length, 0),
    220,
  );
  assert.equal(
    earlyModernEvents.flatMap((event) => event.media).filter((media) => media.kind === "video")
      .length,
    4,
  );
  for (const event of earlyModernEvents) {
    if (event.id === "calicut-1498") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_CALICUT_1498"));
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src),
        [
          "calicut-cantino-malabar-1502.jpg",
          "calicut-abd-al-razzaq-1857.jpg",
          "calicut-voyage-journal-1898.jpg",
          "calicut-kappad-beach-2017.jpg",
        ].map((name) => `/assets/images/early-modern/researched/${name}`),
      );
    } else if (event.id === "deccan-sultanate-cultures") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_DECCAN_SULTANATE_CULTURES"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "gol-gumbaz.jpg",
          "deccan-solanki-raga-met-1972-285-1.jpg",
          "deccan-golconda-kalamkari-rumal-met-28-159-2.jpg",
          "deccan-bidar-bidri-basin-cma-2020-205.jpg",
        ],
      );
    } else if (event.id === "vernacular-devotion") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "RESEARCH_PLACEHOLDER_VERNACULAR_DEVOTION"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "devotion-mirabai-prem-ambodh.jpg",
          "devotion-ramcharitmanas-janak-de-1824-25.jpg",
          "devotion-tukaram-abhangs-1873.jpg",
          "devotion-majuli-gayan-bayan-2014.jpg",
        ],
      );
    } else if (event.id === "vijayanagara-krishnadevaraya") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some(
          (need) => need.tag === "RESEARCH_PLACEHOLDER_VIJAYANAGARA_KRISHNADEVARAYA",
        ),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "krishna-temple.jpg",
          "krishna-tank.jpg",
          "krishnadevaraya-krishna-temple-inscription.jpg",
          "krishnadevaraya-raichur-fort-2015.jpg",
          "krishnadevaraya-paes-merchants-irrigation-1900.jpg",
        ],
      );
    } else if (event.id === "goa-1510") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(event.contentNeeds.some((need) => need.tag === "RESEARCH_PLACEHOLDER_GOA_1510"));
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "goa-albuquerque-letter-december-1510.jpg",
          "goa-meio-manuel-gold-coin.jpg",
          "goa-linschoten-mandovi-harbour-1596.jpg",
          "bom-jesus.jpg",
        ],
      );
    } else if (event.id === "nanak-kartarpur") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "RESEARCH_PLACEHOLDER_NANAK_KARTARPUR"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "kartarpur.jpg",
          "kartarpur-b40-nanak-ajita-mardana.jpg",
          "kartarpur-langar-amritsar-2007.jpg",
        ],
      );
    } else if (event.id === "panipat-1526") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_PANIPAT_1526"));
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "panipat-baburnama-deo-gujarati.jpg",
          "panipat-babur-memoir-beveridge-472.jpg",
          "panipat-ibrahim-lodi-tomb-2019.jpg",
          "panipat-kabuli-bagh-mosque-2009.jpg",
        ],
      );
    } else if (event.id === "humayun-restoration") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_HUMAYUN_RESTORATION"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "sher-shah-tomb.jpg",
          "humayun-nama-gulbadan-chausa-136.jpg",
          "humayun-tahmasp-chehel-sotun-detail.jpg",
          "humayun-lahore-arrival-akbarnama.jpg",
        ],
      );
    } else if (event.id === "sur-currency") {
      assert.deepEqual(event.imageNeeds, []);
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "sher-shah-sharifabad-rupiya-bm-526.jpg",
          "sher-shah-satgaon-silver-nashik.jpg",
          "sher-shah-narnul-copper-paisa.jpg",
          "akbar-ahmadabad-ilahi-47-rupee.jpg",
        ],
      );
    } else if (event.id === "akbar-consolidation") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_AKBAR_CONSOLIDATION"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "panch-mahal.jpg",
          "akbar-alliance-man-singh-met-1982-174.jpg",
          "akbar-sarnal-akbarnama-va-is2-106-107.jpg",
          "akbar-lion-calf-govardhan-met-55-121-10-22.jpg",
        ],
      );
    } else if (event.id === "goa-printing") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(
        event.contentNeeds.some((need) => need.tag === "RESEARCH_PLACEHOLDER_GOA_PRINTING"),
      );
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "goa-printing-orta-coloquios-1563.jpg",
          "goa-printing-thambiran-vanakkam-kollam-1578.jpg",
          "goa-printing-arte-da-lingoa-canarim-rachol-1640.jpg",
        ],
      );
    } else if (event.id === "panipat-1556") {
      assert.deepEqual(event.imageNeeds, []);
      assert.ok(event.contentNeeds.some((need) => need.tag === "MAP_PLACEHOLDER_PANIPAT_1556"));
      assert.deepEqual(
        earlyModernGalleries[event.id].map((image) => image.src.split("/").at(-1)),
        [
          "panipat-1556-defeat-of-hemu-ngv-as24-1976.jpg",
          "panipat-1556-hemu-capture-chester-beatty-in-03-18.jpg",
          "panipat-1556-kalanaur-throne-platform-1917.jpg",
        ],
      );
    } else {
      assert.ok(event.imageNeeds.length || earlyModernGalleries[event.id]?.length, event.id);
      for (const need of event.imageNeeds) {
        assert.match(need.tag, /^ADD_[A-Z0-9_]+_EVIDENCE$/);
        assert.ok(need.instruction.trim(), need.tag);
      }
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
  const diwani = earlyModernEvents.find((event) => event.id === "diwani-1765");
  assert.equal(diwani.dateStart.year, 1765);
  const diwaniIllustration = galleryImage(earlyModernGalleries, "diwani-1765", "diwani-west.jpg");
  assert.match(diwaniIllustration.caption, /1818/);
  assert.equal(diwaniIllustration.category, "Illustration");
  assert.match(
    galleryImage(earlyModernGalleries, "mughal-succession-war", "met-454817.jpg").caption,
    /before the succession war/,
  );
  assert.match(
    galleryImage(earlyModernGalleries, "nanak-kartarpur", "kartarpur.jpg").caption,
    /present-day Pakistan/,
  );
  assert.match(
    galleryImage(earlyModernGalleries, "chand-bibi-defence", "met-453975.jpg").caption,
    /later remembered image/,
  );
  assert.match(
    galleryImage(earlyModernGalleries, "shivaji-coronation", "shivaji-portrait.jpg").caption,
    /1680-1687/,
  );
  assert.match(
    galleryImage(earlyModernGalleries, "adi-granth-1604", "adi-granth-british-library-or-2748.jpg")
      .caption,
    /later witness to the scripture compiled in 1604/,
  );
  assert.match(
    galleryImage(earlyModernGalleries, "saraighat-1671", "saraighat-assam-map-gait-1906.jpg")
      .caption,
    /different place/,
  );
});
