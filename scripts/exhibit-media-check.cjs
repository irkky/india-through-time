const assert = require("node:assert/strict");
const { compileHistory } = require("../src/lib/content/compile.ts");
const { indianHistoryTimeline } = require("../src/data/timeline/indian-history.ts");
const { scenePresentations } = require("../src/data/scenes/scene-presentations.ts");
const events = new Map(
  compileHistory(indianHistoryTimeline, scenePresentations).events.map((event) => [
    event.id,
    event,
  ]),
);

module.exports = async function checkExhibitMedia({
  base,
  send,
  evaluate,
  waitFor,
  click,
  navigate,
  active,
  screenshot,
  errors,
}) {
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  const widths = process.env.INDIAN_HISTORY_BROWSER_WIDTHS?.split(",").map(Number);
  for (const width of widths ?? [1440, 390, 320]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: width === 320 ? 640 : 900,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
    await send("Page.navigate", { url: base });
    await waitFor(
      "document.querySelector('.journey-start-button') && document.querySelectorAll('.journey-select option').length > 18",
    );
    await waitFor("document.querySelector('.visual-scene[data-scene-state=active]') !== null");
    await click(".journey-start-button");
    await waitFor(
      "document.querySelector('.historical-experience-layer').getAttribute('aria-hidden') === 'false'",
    );
    const eventIds = await evaluate(
      `Array.from(document.querySelectorAll('.visual-scene')).map(scene => scene.dataset.timelinePointId)`,
    );
    assert.equal(eventIds.length, 252);
    let galleryCount = 0;
    let sourceOnlyVideoCount = 0;
    const testedEmbedEras = new Set();
    for (const [eventIndex, id] of eventIds.entries()) {
      await navigate(id);
      const selector = '.visual-scene[aria-hidden="false"]';
      await click(`${selector} .exhibit-point:last-child`);
      await waitFor(`${active}.querySelector('.inline-exhibit-video') !== null`);
      assert.equal(
        await evaluate(`${active}.querySelector('.exhibit-figure-header span').textContent`),
        "Video guide",
      );
      assert.equal(
        await evaluate(
          `${active}.querySelector('.exhibit-figure-header').textContent.includes('Teaching diagram')`,
        ),
        false,
      );
      assert.ok(
        await evaluate(`${active}.querySelector('.inline-exhibit-video > a').href.length > 0`),
      );
      const hasLoadButton = await evaluate(
        `${active}.querySelector('.inline-video-prompt button') !== null`,
      );
      const eraId = await evaluate(`${active}.dataset.eraId`);
      if (hasLoadButton) {
        assert.match(
          await evaluate(`${active}.querySelector('.inline-exhibit-video > a').textContent`),
          /Watch on YouTube/,
        );
      } else {
        sourceOnlyVideoCount += 1;
        assert.match(
          await evaluate(`${active}.querySelector('.inline-exhibit-video > a').textContent`),
          /Open video source/,
        );
      }
      assert.equal(
        await evaluate(
          `(()=>{const e=${active}.querySelector('.story-exhibit');const v=${active}.querySelector('.inline-exhibit-video').getBoundingClientRect();return e.scrollWidth<=e.clientWidth+1 && v.left>=-1 && v.right<=innerWidth+1 && v.width>0 && v.height>0})()`,
        ),
        true,
        `${id} at ${width}: inline video fits horizontally`,
      );
      if (eventIndex !== 0 && hasLoadButton && !testedEmbedEras.has(eraId)) {
        await click(`${selector} .inline-video-prompt button`);
        await waitFor(`${active}.querySelector('.inline-exhibit-video iframe') !== null`);
        assert.match(
          await evaluate(`${active}.querySelector('.inline-exhibit-video iframe').src`),
          /youtube-nocookie\.com\/embed\//,
        );
        await click(`${selector} .exhibit-point:first-child`);
        await waitFor(`${active}.querySelector('.inline-exhibit-video iframe') === null`);
        await click(`${selector} .exhibit-point:last-child`);
        await waitFor(`${active}.querySelector('.inline-video-prompt button') !== null`);
        testedEmbedEras.add(eraId);
      }
      if (eventIndex === 0) {
        await screenshot(`inline-video-${id}-${width}`);
        await click(`${selector} .inline-video-prompt button`);
        await waitFor(`${active}.querySelector('.inline-exhibit-video iframe') !== null`);
        assert.match(
          await evaluate(`${active}.querySelector('.inline-exhibit-video iframe').src`),
          /youtube-nocookie\.com\/embed\//,
        );
        await navigate(eventIds[1]);
        await waitFor("document.querySelector('.inline-exhibit-video iframe') === null");
        await navigate(id);
        await click(`${selector} .exhibit-point:last-child`);
        await waitFor(`${active}.querySelector('.inline-video-prompt button') !== null`);
        await click(`${selector} .gallery-jump`);
        await waitFor("document.querySelector('.exhibit-dialog[open]') !== null");
        assert.equal(
          await evaluate("document.querySelector('.exhibit-dialog[open] .image-spaces') === null"),
          true,
        );
        await click(".exhibit-dialog[open] .history-dialog-header button");
        await waitFor("document.querySelector('.exhibit-dialog[open]') === null");
        await click(`${selector} .inline-video-prompt button`);
        await waitFor(`${active}.querySelector('.inline-exhibit-video iframe') !== null`);
        await evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
        await waitFor("document.querySelector('.inline-exhibit-video iframe') === null");
        await navigate(id);
        await click(`${selector} .exhibit-point:last-child`);
        await waitFor(`${active}.querySelector('.inline-video-prompt button') !== null`);
        testedEmbedEras.add(eraId);
      }
      const hasControls = await evaluate(
        `${active}.querySelector('.exhibit-media-controls') !== null`,
      );
      const record = events.get(id);
      const videos = record.node.event.videos;
      const count = record.exhibit?.gallery?.length ?? 0;
      assert.equal(hasControls, count > 0 || videos.length > 1);
      if (videos.length > 1) {
        for (let i = 0; i < videos.length; i++) {
          await waitFor(
            `${active}.querySelector('.inline-exhibit-video > a').href === ${JSON.stringify(videos[i].watchUrl)}`,
          );
          assert.equal(
            await evaluate(
              `${active}.querySelector('.exhibit-media-controls [role=status]').textContent`,
            ),
            `Video ${i + 1} of ${videos.length}`,
          );
          await click(`${selector} [aria-label="Next video"]`);
        }
        await click(`${selector} [aria-label="Previous video"]`);
        await waitFor(
          `${active}.querySelector('.inline-exhibit-video > a').href === ${JSON.stringify(videos.at(-1).watchUrl)}`,
        );
        await click(`${selector} [aria-label="Next video"]`);
      }
      if (count > 0) {
        galleryCount += 1;
        assert.ok(count > 0);
        assert.equal(
          await evaluate(
            `${active}.querySelector('.exhibit-media-controls [role=status]').textContent`,
          ),
          videos.length > 1 ? `Video 1 of ${videos.length}` : "Video",
        );
        assert.deepEqual(
          await evaluate(
            `Array.from(${active}.querySelectorAll('.exhibit-media-controls button')).map(button=>button.getAttribute('aria-label') ?? button.textContent.trim())`,
          ),
          videos.length > 1 ? ["Previous video", "Next video", "View images"] : ["View images"],
        );
        await click(`${selector} .exhibit-media-controls button:last-child`);
        await waitFor(
          `(()=>{const img=${active}.querySelector('.exhibit-drawing img');return img?.complete && img.naturalWidth>0})()`,
        );
        const status = await evaluate(
          `${active}.querySelector('.exhibit-media-controls [role=status]').textContent`,
        );
        assert.equal(status, count > 1 ? `Image 1 of ${count}` : "Image");
        assert.equal(
          await evaluate(
            `${active}.querySelector('.exhibit-media-controls button:last-child').textContent.trim()`,
          ),
          "Watch video",
        );
        assert.equal(
          await evaluate(
            `${active}.querySelector('.exhibit-point:last-child').getAttribute('aria-pressed')`,
          ),
          "true",
        );
        const geometry = await evaluate(
          `(()=>{const e=${active}.querySelector('.story-exhibit');const r=e.querySelector('.exhibit-media-controls').getBoundingClientRect();return {overflowX:e.scrollWidth-e.clientWidth, overflowY:e.scrollHeight-e.clientHeight,left:r.left,right:r.right,bottom:r.bottom,width:innerWidth,height:innerHeight,exhibitHeight:e.clientHeight,copyHeight:e.querySelector('.story-copy').offsetHeight}})()`,
        );
        assert.ok(
          geometry.overflowX <= 1 &&
            geometry.overflowY <= 2 &&
            geometry.left >= 0 &&
            geometry.right <= geometry.width &&
            geometry.bottom <= geometry.height,
          `${id} at ${width}: controls fit ${JSON.stringify(geometry)}`,
        );
        if (count > 1) await click(`${selector} [aria-label="Next image"]`);
        if (count > 1)
          await waitFor(
            `${active}.querySelector('.exhibit-media-controls [role=status]').textContent !== ${JSON.stringify(status)}`,
          );
        await waitFor(
          `(()=>{const img=${active}.querySelector('.exhibit-drawing img');return img?.complete && img.naturalWidth>0})()`,
        );
        if (id === "sandhav-coastal-occupation") {
          assert.equal(count, 3);
          assert.match(
            await evaluate(`${active}.querySelector('.exhibit-drawing img').getAttribute('src')`),
            /sandhav-excavation\.jpg/,
          );
          await click(`${selector} [aria-label="Next image"]`);
          await waitFor(
            `${active}.querySelector('.exhibit-media-controls [role=status]').textContent === "Image 3 of 3"`,
          );
          assert.match(
            await evaluate(`${active}.querySelector('.exhibit-drawing img').getAttribute('src')`),
            /sandhav-location-map\.png/,
          );
          await click(`${selector} [aria-label="Next image"]`);
          await waitFor(
            `${active}.querySelector('.exhibit-media-controls [role=status]').textContent === "Image 1 of 3"`,
          );
          assert.match(
            await evaluate(`${active}.querySelector('.exhibit-drawing img').getAttribute('src')`),
            /sandhav-stone-tools\.png/,
          );
          await click(`${selector} [aria-label="Next image"]`);
          await waitFor(
            `${active}.querySelector('.exhibit-media-controls [role=status]').textContent === "Image 2 of 3"`,
          );
          await evaluate(`${active}.querySelector('.exhibit-drawing img').decode()`);
          await evaluate(
            "new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))",
          );
          await screenshot(`sandhav-gallery-${width}`);
          await click(`${selector} .gallery-jump`);
          await waitFor("document.querySelector('.exhibit-dialog[open]') !== null");
          assert.equal(
            await evaluate(
              "document.querySelectorAll('.exhibit-dialog[open] .gallery-choices button').length",
            ),
            3,
          );
          assert.equal(
            await evaluate(
              "document.querySelector('.exhibit-dialog[open] .image-spaces') === null",
            ),
            true,
          );
          await click(".exhibit-dialog[open] .history-dialog-header button");
          await waitFor("document.querySelector('.exhibit-dialog[open]') === null");
        }
        if (count > 1) await click(`${selector} [aria-label="Previous image"]`);
        await waitFor(
          `${active}.querySelector('.exhibit-media-controls [role=status]').textContent === ${JSON.stringify(status)}`,
        );
        if (["lower-palaeolithic-scaffold", "attirampakkam-middle-palaeolithic"].includes(id)) {
          assert.equal(count, 6);
        }
        await click(`${selector} .exhibit-media-controls button:last-child`);
        await waitFor(`${active}.querySelector('.inline-exhibit-video') !== null`);
        assert.equal(
          await evaluate(
            `${active}.querySelector('.exhibit-media-controls button:last-child').textContent.trim()`,
          ),
          "View images",
        );
      } else {
        assert.equal(
          await evaluate(`${active}.querySelector('.exhibit-drawing img') === null`),
          true,
        );
      }
    }
    assert.equal(galleryCount, 172);
    assert.equal(sourceOnlyVideoCount, 2);
    assert.equal(testedEmbedEras.size, 8);
    console.log(
      `PASS: all 252 events show their assigned video; arrows, image navigation and View images/Watch video toggles verified for all ${galleryCount} gallery events at ${width}px.`,
    );
  }
  assert.deepEqual(errors, []);
};
