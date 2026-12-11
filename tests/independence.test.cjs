require("../scripts/register-typescript.cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { independenceEvents } = require("../src/data/timeline/independence/events.ts");
const { independenceIndiaEra } = require("../src/data/timeline/independence-india.ts");
const { independenceGalleries } = require("../src/data/scenes/independence-galleries.ts");
const { assertGalleryRights, assertImageFile, galleryImage } = require("./helpers/media.cjs");
const { compileHistory } = require("../src/lib/content/compile.ts");
const { indianHistoryTimeline } = require("../src/data/timeline/indian-history.ts");
const { scenePresentations } = require("../src/data/scenes/scene-presentations.ts");
const { filterHistory, emptyHistoryFilters } = require("../src/lib/history-explorer.ts");

test("independence evidence, chronology, filters and shared milestones", () => {
  const model = compileHistory(indianHistoryTimeline, scenePresentations);
  assert.equal(independenceEvents.length, 29);
  assert.equal(independenceIndiaEra.periods.flatMap((p) => p.events).length, 29);
  const matches = filterHistory(model.events, {
    ...emptyHistoryFilters,
    era: "indian-independence-movement",
    century: "CE-20",
  });
  assert.equal(matches.length, 29);
  assert.ok(filterHistory(matches, { ...emptyHistoryFilters, query: "Ambedkar" }).length >= 2);
  for (const event of independenceEvents) {
    assert.ok(event.details.length >= 4);
    assert.notEqual(event.details[0].text, event.details[1].text);
    assert.ok(event.sources.length && event.citations.length);
    assert.ok(event.imageNeeds.length || independenceGalleries[event.id]?.length);
    for (const need of event.contentNeeds) {
      assert.match(need.tag, /^[A-Z][A-Z0-9_]*$/, event.id);
      assert.ok(need.instruction.trim(), need.tag);
    }
  }
  const at = (id) => model.events.findIndex((e) => e.id === id);
  assert.ok(at("freedom-purna-swaraj") < at("colonial-salt-1930"));
  assert.ok(at("freedom-bhagat-singh") < at("freedom-karachi"));
  assert.ok(at("freedom-naval-uprising") < at("freedom-tebhaga"));
  assert.ok(at("freedom-tebhaga") < at("freedom-objectives"));
  assert.equal(model.events.filter((e) => e.id === "colonial-independence-1947").length, 1);
  assert.equal(independenceEvents.find((e) => e.id === "freedom-kheda").dateStart.year, 1918);
});

test("independence photographs retain local files, provenance and temporal context", () => {
  for (const gallery of Object.values(independenceGalleries))
    for (const image of gallery) {
      assertImageFile(fs.readFileSync("public" + image.src), image.src);
    }
  assertGalleryRights(independenceGalleries, {
    restricted: [
      "khudai-peshawar-daily-iowan-1930.jpg",
      "gaidinliu-hutton-portrait.png",
      "gaidinliu-jadonang-house-kambiron.png",
      "purna-swaraj-nehru-portrait-1929.jpg",
      "chittagong-pritilata-portrait.jpg",
    ],
    uncertain: ["ghadar-har-dayal-young-india-1916.jpg"],
  });
  assert.match(
    galleryImage(independenceGalleries, "freedom-khudai-khidmatgar", "ghaffar-khan-gandhi-1940.jpg")
      .caption,
    /not an image of the 1931/,
  );
  assert.match(
    galleryImage(independenceGalleries, "freedom-round-table", "gandhi-naidu-1931.jpg").caption,
    /departure photograph/,
  );
});
