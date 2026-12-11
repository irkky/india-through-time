require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { colonialEvents } = require("../src/data/timeline/colonial/events.ts");
const { colonialIndiaEra } = require("../src/data/timeline/colonial-india.ts");
const { colonialGalleries } = require("../src/data/scenes/colonial-galleries.ts");
const { assertGalleryRights, assertImageFile, galleryImage } = require("./helpers/media.cjs");
const { compileHistory } = require("../src/lib/content/compile.ts");
const { indianHistoryTimeline } = require("../src/data/timeline/indian-history.ts");
const { scenePresentations } = require("../src/data/scenes/scene-presentations.ts");
const { filterHistory, emptyHistoryFilters } = require("../src/lib/history-explorer.ts");
test("colonial chronology, citations, regional ranges and twentieth-century filters", () => {
  const model = compileHistory(indianHistoryTimeline, scenePresentations);
  assert.equal(colonialEvents.length, 36);
  assert.equal(colonialIndiaEra.periods.flatMap((p) => p.events).length, 36);
  assert.equal(
    model.events.filter((e) => e.node.era.id === "colonial-era-british-rule").at(-1).id,
    "colonial-independence-1947",
  );
  const results = filterHistory(model.events, {
    ...emptyHistoryFilters,
    era: "colonial-era-british-rule",
    century: "CE-20",
  });
  assert.ok(results.some((e) => e.id === "colonial-independence-1947"));
  assert.ok(!results.some((e) => e.id === "colonial-birsa"));
  for (const e of colonialEvents) {
    assert.ok(e.details.length >= 4);
    assert.ok(e.sources.length);
    assert.ok(e.imageNeeds.length || colonialGalleries[e.id]?.length);
  }
  assert.equal(
    filterHistory(model.events, { ...emptyHistoryFilters, query: "Savitribai" }).length,
    1,
  );
});
test("colonial photographs have local JPEGs, dates and reuse credits", () => {
  for (const images of Object.values(colonialGalleries))
    for (const image of images) {
      assertImageFile(fs.readFileSync("public" + image.src), image.src);
    }
  assertGalleryRights(colonialGalleries, {
    restricted: [],
    uncertain: [
      "railway-1853-thane-smaller-viaduct.jpg",
      "bhore-ghaut.jpg",
      "bengal-famine-calcutta-rice-prices.jpg",
      "bengal-famine-chittagong-relief-1943.jpg",
      "bengal-famine-reported-mortality-1943-44.jpg",
    ],
  });
  assert.match(
    galleryImage(colonialGalleries, "colonial-crown-1858", "met-287614.jpg").caption,
    /not a portrait/,
  );
});
