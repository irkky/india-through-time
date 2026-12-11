// Optional production-browser regression. Requires Node 22+ and installed Chrome/Chromium.
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const { setTimeout: delay } = require("node:timers/promises");
require("./register-typescript.cjs");
const { classicalEvents } = require("../src/data/timeline/classical/events.ts");
const { classicalGalleries } = require("../src/data/scenes/classical-galleries.ts");
const { earlyModernEvents } = require("../src/data/timeline/early-modern/events.ts");
const { earlyModernGalleries } = require("../src/data/scenes/early-modern-galleries.ts");
const { colonialEvents } = require("../src/data/timeline/colonial/events.ts");
const { colonialGalleries } = require("../src/data/scenes/colonial-galleries.ts");
const { independenceEvents } = require("../src/data/timeline/independence/events.ts");
const { independenceGalleries } = require("../src/data/scenes/independence-galleries.ts");
const { postIndependenceEvents } = require("../src/data/timeline/post-independence/events.ts");
const { postIndependenceGalleries } = require("../src/data/scenes/post-independence-galleries.ts");
const { prehistoryGalleries } = require("../src/data/scenes/prehistory-galleries.ts");
const {
  lowerPalaeolithicGallery,
  middlePalaeolithicGallery,
} = require("../src/data/scenes/palaeolithic-gallery.ts");
const { ancientGalleries } = require("../src/data/scenes/ancient-galleries.ts");
const { empireGalleries } = require("../src/data/scenes/empire-galleries.ts");
const { empireEvents } = require("../src/data/timeline/empires/events.ts");
const totalEvents =
  56 +
  classicalEvents.length +
  earlyModernEvents.length +
  colonialEvents.length +
  independenceEvents.length +
  postIndependenceEvents.length;
const distinctGalleryImages = new Set(
  [
    lowerPalaeolithicGallery,
    middlePalaeolithicGallery,
    ...Object.values(prehistoryGalleries),
    ...Object.values(ancientGalleries),
    ...Object.values(empireGalleries),
    ...Object.values(classicalGalleries),
    ...Object.values(earlyModernGalleries),
    ...Object.values(colonialGalleries),
    ...Object.values(independenceGalleries),
    ...Object.values(postIndependenceGalleries),
  ]
    .flat()
    .map((image) => image.src),
).size;

async function main() {
  const base = process.argv[2] || "http://localhost:3000";
  assert.equal((await fetch(base)).status, 200, "Start the production server first.");
  const chrome =
    process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  assert.ok(fs.existsSync(chrome), "Set CHROME_PATH to an installed Chrome/Chromium executable.");
  assert.ok(globalThis.WebSocket, "Browser checks require Node 22 or newer.");
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "prehistory-browser-"));
  const browser = spawn(
    chrome,
    [
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
    ],
    { windowsHide: true, stdio: "ignore" },
  );
  let launchError;
  browser.on("error", (error) => {
    launchError = error;
  });
  let socket;
  let send;
  const artifactDir = path.resolve(".browser-artifacts");
  fs.mkdirSync(artifactDir, { recursive: true });
  try {
    const portFile = path.join(profile, "DevToolsActivePort");
    let port;
    for (let tries = 0; !port; tries++) {
      if (launchError) throw launchError;
      if (tries > 100) throw Error("Chrome debugging endpoint did not start.");
      try {
        const candidate = fs.readFileSync(portFile, "utf8").split("\n")[0].trim();
        if (/^\d+$/.test(candidate)) port = candidate;
      } catch (error) {
        if (!["ENOENT", "EBUSY"].includes(error.code)) throw error;
      }
      if (port) break;
      await delay(100);
    }
    const page = await (
      await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
        method: "PUT",
      })
    ).json();
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });
    let id = 0;
    const pending = new Map();
    const errors = [];
    socket.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (message.method === "Runtime.exceptionThrown")
        errors.push(
          message.params.exceptionDetails.exception?.description ??
            message.params.exceptionDetails.text,
        );
      if (
        message.method === "Runtime.consoleAPICalled" &&
        ["error", "warning", "warn"].includes(message.params.type)
      ) {
        const description = message.params.args
          .map((arg) => arg.description ?? arg.value ?? "")
          .join(" ");
        if (/hydrat|server rendered HTML|didn't match|GSAP target .*not found/i.test(description))
          errors.push(description);
      }
      if (message.id) {
        pending.get(message.id)?.(message);
        pending.delete(message.id);
      }
    });
    send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const requestId = ++id;
        const timeout = setTimeout(() => {
          pending.delete(requestId);
          reject(Error(`CDP timeout: ${method} ${params.expression ?? ""}`));
        }, 30000);
        pending.set(requestId, (message) => {
          clearTimeout(timeout);
          if (message.error) reject(Error(message.error.message));
          else resolve(message.result);
        });
        socket.send(JSON.stringify({ id: requestId, method, params }));
      });
    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (result.exceptionDetails) throw Error(result.exceptionDetails.text);
      return result.result.value;
    };
    const waitFor = async (expression) => {
      for (let attempt = 0; attempt < 100; attempt++) {
        if (await evaluate(expression)) return;
        await delay(80);
      }
      const page = await evaluate(
        "({url:location.href, target:document.querySelector(':target')?.id, ready:document.readyState})",
      );
      throw Error(`Browser condition failed: ${expression} (${JSON.stringify(page)})`);
    };
    const click = async (selector) =>
      evaluate(
        `(()=>{const target=document.querySelector(${JSON.stringify(selector)});target.focus({preventScroll:true});target.click();})()`,
      );
    const active = `document.querySelector('.visual-scene[aria-hidden="false"]')`;
    const navigate = async (eventId) => {
      await evaluate(
        `(()=>{const select=document.querySelectorAll('.journey-select')[1];select.value=${JSON.stringify(eventId)};select.dispatchEvent(new Event('change',{bubbles:true}));})()`,
      );
      await waitFor(`${active}?.dataset.timelinePointId === ${JSON.stringify(eventId)}`);
      await waitFor(`${active}?.querySelector('.story-exhibit') !== null`);
    };
    const checkGalleryDelivery = async (assetPath, expectedMode) => {
      await waitFor(
        `(() => {
          const image = ${active}?.querySelector('.gallery-image-surface img');
          return image?.complete && image.naturalWidth > 0;
        })()`,
      );
      const { displayed, original, origin } = await evaluate(`(() => {
        const scene = ${active};
        const image = scene.querySelector('.gallery-image-surface img');
        const full = [...scene.querySelectorAll('.gallery-links a')]
          .find(link => link.textContent.includes('Open full image'));
        return { displayed: image.currentSrc || image.src, original: full?.href, origin: location.origin };
      })()`);
      const expected = new URL(assetPath, origin);
      assert.equal(original, expected.href, `Full-image link for ${assetPath}`);
      const delivery = new URL(displayed);
      if (delivery.pathname === "/_next/image") {
        assert.notEqual(expectedMode, "static", assetPath);
        assert.equal(delivery.origin, origin, assetPath);
        assert.equal(delivery.searchParams.get("url"), assetPath, assetPath);
      } else {
        assert.ok(expectedMode !== "optimized" || /\.(gif|svg)$/i.test(assetPath), assetPath);
        assert.equal(delivery.href, expected.href, `Displayed image for ${assetPath}`);
      }
    };
    const screenshot = async (name) => {
      const result = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(artifactDir, `${name}.png`), Buffer.from(result.data, "base64"));
    };
    await send("Runtime.enable");
    if (process.env.BROWSER_IMAGE_LOADING_ONLY) {
      await send("Page.bringToFront");
      await send("Emulation.setFocusEmulationEnabled", { enabled: true });
      const scene = '.visual-scene[aria-hidden="false"] ';
      const pendingImages = [];
      socket.addEventListener("message", ({ data }) => {
        const msg = JSON.parse(data);
        if (msg.method === "Fetch.requestPaused") pendingImages.push(msg.params.requestId);
      });
      await send("Page.navigate", { url: base + "/#event=lower-palaeolithic-scaffold" });
      await waitFor(
        "document.querySelector('.historical-experience-layer')?.getAttribute('aria-hidden') === 'false'",
      );
      await send("Fetch.enable", { patterns: [{ urlPattern: "*dholavira-water-system*" }] });
      await navigate("dholavira-water-city");
      await click(scene + ".exhibit-point:first-child");
      await waitFor(active + "?.querySelector('.enlarge-image') != null");
      assert.ok(
        await evaluate(
          "!document.querySelector('link[rel=preload][href*=dholavira-water-system]')",
        ),
      );
      assert.equal(pendingImages.length, 0);
      await evaluate(
        active + ".querySelector('[aria-label=\"Previous image\"]').focus({preventScroll:true})",
      );
      for (let i = 0; i < 100 && !pendingImages.length; i++) await delay(50);
      assert.ok(pendingImages.length, "Focusing Previous image starts the adjacent image request");
      await click(scene + '[aria-label="Previous image"]');
      await waitFor(
        active + ".querySelector('.exhibit-image-feedback')?.textContent.includes('Loading')",
      );
      assert.ok(pendingImages.length);
      await send("Fetch.failRequest", { requestId: pendingImages.shift(), errorReason: "Failed" });
      await waitFor(active + ".querySelector('.exhibit-image-feedback button') != null");
      await send("Fetch.disable");
      await click(scene + ".exhibit-image-feedback button");
      await waitFor(
        active +
          ".querySelector('.exhibit-drawing img')?.naturalWidth > 0 && !" +
          active +
          ".querySelector('.exhibit-image-feedback')",
      );
      await click(scene + '[aria-label="Next image"]');
      await click(scene + '[aria-label="Previous image"]');
      await waitFor(
        active +
          ".querySelector('.exhibit-drawing img')?.src.includes('water-system') && !!" +
          active +
          ".querySelector('.enlarge-image')",
      );
      assert.deepEqual(errors, []);
      console.log(
        "PASS on-demand image preparation, pending state, failed download, retry and rapid navigation",
      );
      return;
    }
    if (process.env.BROWSER_EVIDENCE_HEADER_ONLY) {
      for (const [width, height] of [
        [412, 924],
        [320, 640],
        [1440, 900],
      ]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });
        await send("Page.navigate", { url: base + "/#event=maratha-expansion" });
        await waitFor(active + "?.dataset.timelinePointId === 'maratha-expansion'");
        await waitFor(active + "?.querySelector('.gallery-jump') != null");
        await click('.visual-scene[aria-hidden="false"] .gallery-jump');
        await waitFor("!!document.querySelector('.exhibit-dialog[open]')");
        const actions = await evaluate(`(() => {
          const row = document.querySelector('.exhibit-dialog[open] .record-actions');
          const bounds = row.getBoundingClientRect();
          return Array.from(row.querySelectorAll('button, a'), el => {
            const rect = el.getBoundingClientRect(), style = getComputedStyle(el);
            return { height: rect.height, top: rect.top, border: style.borderTopWidth,
              radius: style.borderRadius, decoration: style.textDecorationLine,
              fits: rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 };
          });
        })()`);
        assert.equal(actions.length, 3);
        for (const action of actions) {
          assert.ok(action.fits);
          assert.equal(action.border, "1px");
          assert.equal(action.radius, actions[0].radius);
          assert.equal(action.decoration, "none");
          assert.equal(action.height, actions[0].height);
          if (width < 761) assert.ok(action.height >= 44);
          else assert.equal(action.top, actions[0].top);
        }
        for (const scroll of [0, 900]) {
          await evaluate("document.querySelector('.exhibit-dialog[open]').scrollTop=" + scroll);
          const fits = await evaluate(`(()=>{
            const dialog=document.querySelector('.exhibit-dialog[open]');
            const button=dialog.querySelector('header button');
            const title=dialog.querySelector('header h2').getBoundingClientRect();
            const r=button.getBoundingClientRect();
            return title.right <= r.left && button.scrollWidth <= button.clientWidth+1 &&
              button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
          })()`);
          assert.ok(fits, `Close beside title at ${width}x${height}, scroll ${scroll}`);
        }
        const back = ".exhibit-dialog[open] .evidence-back";
        const button = `document.querySelector('${back}')`;
        const before = await evaluate(`(() => {
          const b = ${button};
          b.scrollIntoView({block:'center'});
          return { scroll: b.closest('dialog').scrollTop, height: b.getBoundingClientRect().height,
            radius: getComputedStyle(b).borderRadius, arrow: b.querySelector('[aria-hidden=true]').textContent };
        })()`);
        assert.equal(before.arrow, "↑");
        assert.equal(before.radius, actions[0].radius);
        if (width < 761) assert.ok(before.height >= 44);
        await click(back);
        await waitFor(
          `document.activeElement.matches('.evidence-sections') && ${button}.closest('dialog').scrollTop < ${before.scroll}`,
        );
        await click(".exhibit-dialog[open] header button");
        await waitFor("!document.querySelector('.exhibit-dialog[open]')");
        console.log("PASS evidence header at " + width + "x" + height);
      }
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_LEARNING_ONLY) {
      for (const width of [1440, 390]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 844,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });
        await send("Emulation.setEmulatedMedia", {
          features: [{ name: "prefers-reduced-motion", value: "reduce" }],
        });
        await send("Page.navigate", { url: base });
        await waitFor("!!document.querySelector('.opening-chapters')");
        await click(".opening-chapters");
        for (const id of ["dholavira-water-city", "indus-food-farming"]) {
          const record = "#read-" + id;
          await waitFor(
            "!!document.querySelector(" +
              JSON.stringify(record + " .save-event:not(:disabled)") +
              ")",
          );
          await click(record + " summary");
          await click(record + " .save-event");
          await waitFor(
            "document.querySelector(" +
              JSON.stringify(record + " .save-event") +
              ").getAttribute('aria-pressed') === 'true'",
          );
        }
        await waitFor(
          "document.querySelector('.saved-collection summary')?.textContent.includes('(2)')",
        );
        assert.equal(await evaluate("document.querySelectorAll('.era-orientation p').length"), 8);
        await click(".saved-collection summary");
        await click(".saved-collection li a");
        await waitFor("document.querySelector('details:target')?.open === true");
        await click("details:target .record-actions a[href^='/#event=']");
        await waitFor(
          active +
            "?.dataset.timelinePointId != null && document.querySelector('.historical-experience-layer')?.getAttribute('aria-hidden')==='false'",
        );
        await click(".era-help");
        await waitFor("document.querySelector('#active-era-guide').matches(':popover-open')");
        await click("#active-era-guide button");
        await click(".journey-toolbar > button");
        await click(".saved-collection summary");
        await waitFor("document.querySelectorAll('.saved-collection li').length===2");
        await click(".saved-collection li:last-child div button");
        await waitFor(active + "?.dataset.timelinePointId === 'indus-food-farming'");
        await click(".journey-toolbar > button");
        await click(".saved-collection li button[aria-label^=Remove]");
        await click(".saved-collection li button[aria-label^=Remove]");
        await waitFor(
          "document.querySelector('.saved-collection summary').textContent.includes('(0)')",
        );
        console.log("PASS: era guides and saved collection at " + width + "px");
      }
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_READING_ONLY) {
      for (const [width, height] of [
        [320, 640],
        [390, 844],
        [1440, 900],
      ]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });
        await send("Emulation.setEmulatedMedia", {
          features: [
            { name: "prefers-reduced-motion", value: width === 390 ? "no-preference" : "reduce" },
          ],
        });
        await send("Page.navigate", { url: "about:blank" });
        await send("Page.navigate", { url: base + "/#event=sandhav-coastal-occupation" });
        await waitFor(active + "?.dataset.timelinePointId === 'sandhav-coastal-occupation'");
        if (width === 390) await delay(1000);
        const scene = '.visual-scene[aria-hidden="false"] ';
        await click(scene + ".exhibit-point:last-child");
        await evaluate("window.dispatchEvent(new Event('touchstart'))");
        await send("Input.dispatchKeyEvent", {
          type: "keyDown",
          key: "Tab",
          code: "Tab",
          windowsVirtualKeyCode: 9,
        });
        const manual =
          active +
          ".querySelector('.exhibit-point:last-child').getAttribute('aria-pressed') === 'true'";
        assert.ok(await evaluate(manual), "Manual stage survives touch and keyboard focus");
        const before = await evaluate("scrollY");
        await send("Input.dispatchMouseEvent", {
          type: "mouseWheel",
          x: 4,
          y: 220,
          deltaX: 0,
          deltaY: 24,
        });
        await waitFor("scrollY !== " + before);
        await waitFor(
          active +
            ".querySelectorAll('.exhibit-point')[" +
            active +
            ".querySelector('.story-exhibit').dataset.storyStep].getAttribute('aria-pressed') === 'true'",
        );
        await click(scene + ".exhibit-point:first-child");
        await click(scene + '[aria-label="Next image"]');
        const caption = active + ".querySelector('figcaption.story-copy > span')";
        const explanation = active + ".querySelector('.exhibit-insight p')";
        for (const [area, node] of [
          ["figcaption.story-copy", caption],
          [".exhibit-insight", explanation],
        ]) {
          const clipped = await evaluate(
            `(el=> !el.clientHeight || el.scrollHeight>el.clientHeight+1 || el.scrollWidth>el.clientWidth+1)(${node})`,
          );
          const button = scene + area + " .reading-trigger";
          assert.equal(
            await evaluate("!!document.querySelector(" + JSON.stringify(button) + ")"),
            clipped,
          );
          if (clipped) {
            await click(button);
            await waitFor(
              "document.querySelector('.reading-dialog[open] > p')?.textContent === " +
                node +
                ".textContent",
            );
            await click(".reading-dialog .history-dialog-header button");
            await waitFor("!document.querySelector('.reading-dialog')");
          }
        }
        const openViewer = async (selector) => {
          await click(selector);
          await waitFor("document.querySelector('.zoom-viewport img')?.naturalWidth > 0");
          await click('.reading-dialog [aria-label="Zoom in"]');
          await waitFor(
            "document.querySelector('.zoom-viewport').scrollWidth > document.querySelector('.zoom-viewport').clientWidth",
          );
          await click(".zoom-caption summary");
          await waitFor("!!document.querySelector('.zoom-caption[open] .reading-credit')");
          await click(".zoom-tools button:last-child");
          await waitFor("document.querySelector('.zoom-tools output').textContent === '100%'");
          await click(".reading-dialog .history-dialog-header button");
          await waitFor("!document.querySelector('.reading-dialog')");
          assert.ok(
            await evaluate(
              "document.activeElement === document.querySelector(" + JSON.stringify(selector) + ")",
            ),
          );
        };
        await openViewer(scene + ".enlarge-image");
        await click(scene + ".gallery-jump");
        await openViewer(".exhibit-dialog[open] .enlarge-image");
        await click(".exhibit-dialog[open] .history-dialog-header button");
        if (width < 600) {
          assert.ok(
            await evaluate("document.querySelector('.journey-selects').offsetHeight === 0"),
          );
          await screenshot("compact-navigation-" + width);
          await click(".journey-toolbar > button");
          await click(".mobile-event-picker summary");
          await waitFor("document.querySelector('.mobile-event-picker').open");
          await waitFor("document.querySelector('.mobile-event-picker select').offsetHeight > 0");
          await evaluate(
            "(()=>{const el=document.querySelector('.mobile-event-picker select');el.value='dholavira-water-city';el.dispatchEvent(new Event('change',{bubbles:true}));})()",
          );
          await waitFor(active + "?.dataset.timelinePointId === 'dholavira-water-city'");
          await click('.journey-steps [aria-label="Next event"]');
          await waitFor(active + "?.dataset.timelinePointId !== 'dholavira-water-city'");
        }
        console.log("PASS reading, stages, zoom and navigation at " + width + "x" + height);
      }
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_JOURNEY_UX_ONLY) {
      const id = "sandhav-coastal-occupation";
      const record = "#read-" + id;
      for (const width of [1440, 390]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 850,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });
        await send("Emulation.setEmulatedMedia", {
          features: [{ name: "prefers-reduced-motion", value: "reduce" }],
        });
        await send("Page.navigate", { url: base });
        await waitFor("!!document.querySelector('.opening-chapters')");
        const finalHref = await evaluate("document.querySelector('.ending-event').href");
        await click(".opening-chapters");
        await waitFor("document.querySelectorAll('#chapter-index li').length === 8");
        await waitFor("!!document.querySelector('.history-reader .save-event:not(:disabled)')");
        await waitFor(
          "Array.from(document.querySelectorAll('#chapter-index li a:first-of-type')).every(a=>document.getElementById(a.hash.slice(1)))",
        );
        await send("Page.navigate", { url: finalHref });
        await waitFor("document.querySelector('details:target')?.open === true");
        await send("Page.navigate", { url: base + "/#event=" + id });
        await waitFor(active + "?.dataset.timelinePointId === " + JSON.stringify(id));
        await click(".date-help-button");
        await waitFor("document.querySelector('#journey-dates').matches(':popover-open')");
        await click("#journey-dates button");
        if (width < 761) {
          await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
          const point = await evaluate(
            "(()=>{const r=document.querySelector('.journey-toolbar > button').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()",
          );
          await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] });
          await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          await waitFor("!!document.querySelector('dialog[open] input[type=search]')");
          assert.equal(
            await evaluate("document.activeElement.matches('input[type=search]')"),
            false,
          );
          await click('[aria-label="Close explorer"]');
        }
        await click(".journey-toolbar > button");
        await waitFor("document.activeElement.matches('input[type=search]')");
        if (width < 761)
          assert.equal(
            await evaluate("document.querySelector('.mobile-event-picker').open"),
            false,
          );
        await click(".history-dialog-switch button:last-child");
        await waitFor(
          "document.querySelector('.history-dialog-switch button:last-child').getAttribute('aria-pressed') === 'true'",
        );
        const search = async (value) => {
          await evaluate(
            `(()=>{const el=document.querySelector('input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
          );
          await waitFor("!!document.querySelector('.history-event-result')");
          return evaluate(
            "Array.from(document.querySelectorAll('.history-event-result strong'),e=>e.textContent)",
          );
        };
        await search("Sandhav");
        await waitFor(
          "document.querySelector('.match-excerpt mark')?.textContent.toLowerCase().includes('sandhav')",
        );
        await click(".search-clear");
        assert.ok(await evaluate("document.querySelector('.filter-chips button') !== null"));
        if (width < 761) {
          assert.ok(
            await evaluate("document.querySelector('.advanced-filters').offsetHeight === 0"),
          );
          await click(".filter-disclosure");
          await waitFor("document.querySelector('.advanced-filters').offsetHeight > 0");
        }
        await click(".filter-chips button");
        assert.deepEqual(await search("paleolithic"), await search("palaeolithic"));
        await click(".history-reset");
        const ranked = await search("Dholavira");
        assert.match(ranked[0], /Dholavira/i);
        await click(".history-dialog[open] .history-dialog-header button");
        await click('.visual-scene[aria-hidden="false"] [aria-label="Next image"]');
        const caption = await evaluate(active + ".querySelector('figcaption strong').textContent");
        await click('.visual-scene[aria-hidden="false"] .image-credit-link');
        await waitFor(
          "document.querySelector('.exhibit-dialog[open] .gallery-selected h4')?.textContent === " +
            JSON.stringify(caption),
        );
        if (width < 761)
          assert.ok(
            await evaluate(
              "document.querySelector('.exhibit-dialog[open] .gallery-selected').getBoundingClientRect().bottom <= document.querySelector('.exhibit-dialog[open] .gallery-choices').getBoundingClientRect().top",
            ),
          );
        for (const n of [2, 3, 1]) {
          await click(".evidence-sections button:nth-child(" + n + ")");
          await waitFor("document.activeElement.id.endsWith('-section-" + (n - 1) + "')");
        }
        await evaluate("document.querySelector('.exhibit-dialog[open]').scrollTop=1e7");
        assert.ok(
          await evaluate(
            "(()=>{const d=document.querySelector('.exhibit-dialog[open]');const h=d.querySelector('header').getBoundingClientRect();return h.top>=d.getBoundingClientRect().top-2 && h.bottom<d.getBoundingClientRect().bottom})()",
          ),
        );
        await click(".evidence-back");
        await waitFor("document.activeElement.classList.contains('evidence-sections')");
        await click(".exhibit-dialog[open] .evidence-read-link");
        await waitFor("document.querySelector(" + JSON.stringify(record) + ")?.open === true");
        await waitFor("document.querySelector('details:target .record-breadcrumb a') !== null");
        await click("details:target .record-continuation a");
        await waitFor(
          "document.querySelector('details:target')?.open && !location.hash.endsWith('sandhav-coastal-occupation')",
        );
        await send("Page.navigate", { url: base + "/read#read-" + id });
        await waitFor("document.querySelector(" + JSON.stringify(record) + ")?.matches(':target')");
        await click(record + " a[href^='/#event=']");
        await waitFor(active + "?.dataset.timelinePointId === " + JSON.stringify(id));
        await waitFor("localStorage.getItem('history-last-event') === " + JSON.stringify(id));
        await send("Page.navigate", { url: "about:blank" });
        await send("Page.navigate", { url: base + "/" });
        await waitFor(
          "document.querySelector('.journey-resume')?.textContent.includes('Toolmaking near the coast')",
        );
        await send("Input.dispatchMouseEvent", {
          type: "mouseWheel",
          x: 10,
          y: 120,
          deltaX: 0,
          deltaY: 500,
        });
        await waitFor("document.querySelector('.opening-start-layer').inert");
        await send("Input.dispatchMouseEvent", {
          type: "mouseWheel",
          x: 10,
          y: 120,
          deltaX: 0,
          deltaY: -650,
        });
        await waitFor("scrollY===0 && !document.querySelector('.opening-start-layer').inert");
        assert.ok(
          await evaluate(
            "(()=>{const b=document.querySelector('.journey-resume'); const r=b.getBoundingClientRect(); return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})()",
          ),
        );
        await click(".journey-resume");
        await waitFor(active + "?.dataset.timelinePointId === " + JSON.stringify(id));
        await send("Page.navigate", { url: base + "/#event=brahmagupta-628" });
        await waitFor(active + "?.dataset.timelinePointId === 'brahmagupta-628'");
        const scene = '.visual-scene[aria-hidden="false"] ';
        await navigate("indus-seals-writing");
        await click(scene + ".exhibit-point:first-child");
        await click(scene + ".enlarge-image");
        for (const n of [2, 3]) {
          await click(".image-comparison button:nth-child(" + n + ")");
          await waitFor("document.querySelector('.zoom-viewport svg[role=img] image') !== null");
          assert.match(
            await evaluate("document.querySelector('.zoom-viewport svg[role=img]').ariaLabel"),
            n === 2 ? /Ancient seal/ : /Modern impression/,
          );
        }
        await click(".image-comparison button:first-child");
        await waitFor("document.querySelector('.zoom-viewport img')?.naturalWidth > 0");
        await click(".reading-dialog .history-dialog-header button");
        await navigate("republic-maratha-unesco");
        await click(scene + ".exhibit-point:first-child");
        await waitFor(active + ".querySelector('figcaption strong')?.textContent.includes('2018')");
        await click(scene + ".gallery-jump");
        await waitFor(
          "document.querySelector('.exhibit-dialog[open] .gallery-selected img')?.naturalWidth > 0",
        );
        assert.equal(
          await evaluate(
            "document.querySelector('.exhibit-dialog[open] .gallery-choices') === null",
          ),
          true,
        );
        await send("Browser.grantPermissions", {
          origin: new URL(base).origin,
          permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
        });
        await send("Page.bringToFront");
        await send("Emulation.setFocusEmulationEnabled", { enabled: true });
        await click(".exhibit-dialog[open] .copy-event");
        await waitFor(
          "document.querySelector('.exhibit-dialog[open] .copy-feedback')?.textContent === 'Event link copied.'",
        );
        const deepLink = base + "/#event=republic-maratha-unesco";
        assert.equal(await evaluate("navigator.clipboard.readText()"), deepLink);
        await click(".exhibit-dialog[open] .history-dialog-header button");
        await click('[aria-label="Finish timeline"]');
        await waitFor(
          "document.activeElement.id==='journey-ending' && document.querySelector('.ending-event').getBoundingClientRect().bottom <= innerHeight + 1",
        );
        await click(".ending-event");
        await waitFor(
          "document.querySelector('details:target .save-event:not(:disabled)') !== null",
        );
        await click("details:target .copy-event");
        await waitFor(
          "document.querySelector('details:target .copy-feedback')?.textContent === 'Event link copied.'",
        );
        assert.equal(await evaluate("navigator.clipboard.readText()"), deepLink);
        // Exercise the manual-copy path on a page without the Clipboard API.
        await evaluate(
          "Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}); true",
        );
        await click("details:target .copy-event");
        await waitFor(
          "document.querySelector('details:target .copy-fallback')?.value === " +
            JSON.stringify(deepLink),
        );
        await evaluate("delete navigator.clipboard");
        assert.equal(
          await evaluate(
            "document.querySelector('details:target').textContent.split('2025 dates recognition').length - 1",
          ),
          1,
        );
        console.log(
          "PASS: evidence, reader round trip, resume, shared link, dates and ranked search at " +
            width +
            "px",
        );
      }
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_DEEP_TIME_ONLY) {
      const scene = "document.querySelector('[data-opening-scene-id=deep-time]')";
      for (const [width, height] of [
        [1440, 850],
        [320, 568],
        [360, 800],
        [390, 844],
        [430, 932],
      ]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });
        await send("Page.navigate", { url: base });
        await waitFor(`${scene}?.querySelector('.opening-deep-landscape')`);
        await delay(1100);
        const stops = [
          [0, ".opening-start-layer"],
          ...[
            [0.08, "india-title"],
            [0.17, "journey-through-time"],
            [0.28, "before-cities"],
            [0.38, "before-kingdoms"],
            [0.48, "before-written-history"],
            [0.525, "deep-time"],
            [0.59, "deep-time"],
            [0.655, "deep-time"],
            [0.72, "story-begins"],
            [0.84, "first-artifact"],
            [0.925, "prehistoric-handoff"],
          ].map(([fraction, id]) => [fraction, `[data-opening-scene-id="${id}"]`]),
          [1.02, ".historical-experience-layer"],
        ];
        for (const [fraction, selector] of [...stops, ...stops.slice(0, -1).reverse()]) {
          const deltaY = await evaluate(`Math.round(innerHeight * 7 * ${fraction}) - scrollY`);
          if (deltaY)
            await send("Input.dispatchMouseEvent", {
              type: "mouseWheel",
              x: 8,
              y: 250,
              deltaX: 0,
              deltaY,
            });
          await waitFor(`Math.abs(scrollY - Math.round(innerHeight * 7 * ${fraction})) < 3`);
          await waitFor(
            `Number(getComputedStyle(document.querySelector(${JSON.stringify(selector)})).opacity) > 0.05`,
          );
          if (selector.includes("deep-time")) {
            assert.ok(
              await evaluate(`(() => {
              const art = document.querySelector('.opening-deep-landscape').getBoundingClientRect();
              const frame = document.querySelector('.opening-cinematic').getBoundingClientRect();
              return art.left <= frame.left && art.right >= frame.right &&
                art.top <= frame.top && art.bottom >= frame.bottom;
            })()`),
              `Landscape covers every corner at ${width}px, progress ${fraction}`,
            );
          }
          if (width < 640 && selector.startsWith("[data-opening-scene-id")) {
            const layout = await evaluate(`(() => {
              const section = document.querySelector(${JSON.stringify(selector)});
              const frame = section.getBoundingClientRect();
              const copy = section.querySelector('.opening-text-shell').getBoundingClientRect();
              const art = section.querySelector('.opening-visual').getBoundingClientRect();
              const circle = section.querySelector('.opening-atmosphere-mark, .opening-india-tricolour');
              return {
                textFits: copy.left >= frame.left && copy.right <= frame.right,
                dx: (copy.left + copy.right - frame.left - frame.right) / 2,
                dy: (copy.top + copy.bottom - frame.top - frame.bottom) / 2,
                circleFits: !circle || (art.left >= frame.left && art.right <= frame.right &&
                  Math.abs(art.width - art.height) < 2),
              };
            })()`);
            assert.ok(
              layout.textFits &&
                layout.circleFits &&
                Math.abs(layout.dx) < 2 &&
                Math.abs(layout.dy) < 2,
              `${selector} at ${width}×${height}: ${JSON.stringify(layout)}`,
            );
          }
        }
        const frames = [];
        for (const fraction of [0.57, 0.61, 0.57]) {
          await evaluate(`window.scrollTo(0, Math.round(innerHeight * 7 * ${fraction}))`);
          await delay(650);
          assert.ok(await evaluate(`Number(getComputedStyle(${scene}).opacity) > 0.8`));
          frames.push(
            await evaluate(
              `getComputedStyle(${scene}.querySelector('.opening-visual-shell')).transform`,
            ),
          );
        }
        assert.notEqual(frames[0], frames[1]);
        assert.equal(frames[0], frames[2]);
        await screenshot(`deep-time-landscape-${width}`);
        for (const fraction of [0.71, 0.74, 0.71]) {
          await evaluate(`window.scrollTo(0, Math.round(innerHeight * 7 * ${fraction}))`);
          await delay(650);
          assert.ok(
            await evaluate(`(() => {
            const scene = document.querySelector('[data-opening-scene-id="story-begins"]');
            const pin = scene.querySelector('.opening-site-map circle:last-child').getBoundingClientRect();
            return Number(getComputedStyle(scene).opacity) > 0.8 && pin.width > 0 &&
              pin.left >= 0 && pin.right <= innerWidth && pin.top >= 0 && pin.bottom <= innerHeight;
          })()`),
          );
        }
        await screenshot(`attirampakkam-map-${width}`);
        console.log(`PASS: deep-time landscape visible and movement reversible at ${width}px`);
      }
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_METRICS_ONLY) {
      await send("Emulation.setDeviceMetricsOverride", {
        width: 1363,
        height: 936,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await send("Page.navigate", { url: base });
      await waitFor(
        `document.querySelector('.journey-start-button') && document.querySelectorAll('.visual-scene').length > 0`,
      );
      const response = await fetch(base);
      const html = await response.text();
      const metrics = await evaluate(`({
        domElements: document.getElementsByTagName('*').length,
        visualScenes: document.querySelectorAll('.visual-scene').length,
        storyExhibits: document.querySelectorAll('.story-exhibit').length,
        sceneLayers: document.querySelectorAll('.scene-layer').length,
        readers: document.querySelectorAll('.history-reader').length,
        readerEvents: document.querySelectorAll('.history-reader details').length
      })`);
      console.log(
        JSON.stringify(
          {
            htmlBytes: Buffer.byteLength(html),
            ...metrics,
          },
          null,
          2,
        ),
      );
      assert.deepEqual(errors, []);
      return;
    }
    if (process.env.BROWSER_HANDOFF_ONLY) {
      await require("./handoff-regression.cjs")({
        base,
        send,
        evaluate,
        waitFor,
        click,
        navigate,
        active,
        screenshot,
        errors,
      });
      return;
    }
    if (process.env.BROWSER_EXHIBIT_MEDIA_ONLY) {
      await require("./exhibit-media-check.cjs")({
        base,
        send,
        evaluate,
        waitFor,
        click,
        navigate,
        active,
        screenshot,
        errors,
      });
      return;
    }
    if (process.env.BROWSER_VIEWPORT_ONLY) {
      await require("./mobile-viewport-check.cjs")({
        base,
        send,
        evaluate,
        waitFor,
        screenshot,
        errors,
      });
      return;
    }
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    const galleryDeliveryMode = process.env.BROWSER_GALLERY_DELIVERY_ONLY;
    if (galleryDeliveryMode) {
      assert.match(galleryDeliveryMode, /^(?:static|optimized)$/);
      const eventId = "lower-palaeolithic-scaffold";
      await send("Page.navigate", { url: `${base.replace(/\/$/, "")}/#event=${eventId}` });
      await waitFor(
        "document.querySelector('.historical-experience-layer')?.getAttribute('aria-hidden') === 'false'",
      );
      await click('.visual-scene[aria-hidden="false"] .gallery-jump');
      for (const [index, image] of lowerPalaeolithicGallery.entries()) {
        const button = `.visual-scene[aria-hidden="false"] .gallery-choices button:nth-child(${index + 1})`;
        await click(button);
        await waitFor(
          `document.querySelector(${JSON.stringify(button)})?.getAttribute('aria-pressed') === 'true'`,
        );
        await checkGalleryDelivery(image.src, galleryDeliveryMode);
      }
      assert.deepEqual(errors, []);
      console.log(`PASS: ${galleryDeliveryMode} gallery image delivery and full-image links`);
      return;
    }
    const requestedWidths = process.env.INDIAN_HISTORY_BROWSER_WIDTHS?.split(",")
      .map(Number)
      .filter((width) => Number.isInteger(width) && width > 0);
    const viewportWidths = requestedWidths?.length ? requestedWidths : [1440, 768, 390];
    for (const width of process.env.BROWSER_MOTION_ONLY ? [] : viewportWidths) {
      await send("Emulation.setDeviceMetricsOverride", {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: width < 600,
      });
      await send("Page.navigate", { url: base });
      await waitFor(
        `document.querySelector('.journey-start-button') && document.querySelectorAll('.journey-select option').length > 18`,
      );
      await waitFor("document.querySelector('.visual-scene[data-scene-state=active]') !== null");
      await click(".journey-start-button");
      await waitFor(
        `document.querySelector('.historical-experience-layer').getAttribute('aria-hidden') === 'false'`,
      );
      const ids = await evaluate(
        `Array.from(document.querySelectorAll('[data-era-id="prehistoric-india"]')).map(e=>e.dataset.timelinePointId)`,
      );
      assert.equal(ids.length, 24);
      for (const eventId of ids) {
        await navigate(eventId);
        assert.equal(await evaluate(`${active}.querySelectorAll('.exhibit-point').length`), 3);
        assert.deepEqual(
          await evaluate(
            `Array.from(${active}.querySelectorAll('.exhibit-point')).map(button=>button.textContent.trim().replace(/^0\\d/, '').trim())`,
          ),
          ["What happened", "Why it matters", "Evidence & limits"],
        );
        assert.equal(
          await evaluate(
            `(()=>{const e=${active}.querySelector('.story-exhibit');return e.scrollHeight<=e.clientHeight+2})()`,
          ),
          true,
          `Scene fits viewport: ${eventId} at ${width}`,
        );
        assert.equal(
          await evaluate(
            `Array.from(document.querySelectorAll('.visual-scene')).filter(e=>e!==${active}).every(e=>e.inert)`,
          ),
          true,
        );
      }
      await navigate("lower-palaeolithic-scaffold");
      await click('.visual-scene[aria-hidden="false"] .exhibit-point:last-child');
      await waitFor(`${active}.querySelector('.exhibit-insight p').textContent.includes('1.51')`);
      await screenshot(`lower-palaeolithic-${width}`);
      for (const [eventId, gallery] of [
        ["lower-palaeolithic-scaffold", lowerPalaeolithicGallery],
        ["attirampakkam-middle-palaeolithic", middlePalaeolithicGallery],
        ...Object.entries(prehistoryGalleries),
        ...Object.entries(ancientGalleries),
        ...Object.entries(empireGalleries),
        ...Object.entries(classicalGalleries),
        ...Object.entries(earlyModernGalleries),
        ...Object.entries(colonialGalleries),
        ...Object.entries(independenceGalleries),
        ...Object.entries(postIndependenceGalleries),
      ]) {
        const count = gallery.length;
        await navigate(eventId);
        await click('.visual-scene[aria-hidden="false"] .gallery-jump');
        assert.equal(
          await evaluate(
            `(()=>{const dialog=document.querySelector('.exhibit-dialog[open]');const r=dialog.getBoundingClientRect();const viewport=visualViewport;return r.left >= (viewport?.offsetLeft ?? 0) - 1 && r.right <= (viewport?.offsetLeft ?? 0) + (viewport?.width ?? innerWidth) + 1 && dialog.scrollWidth <= dialog.clientWidth + 1})()`,
          ),
          true,
          `Evidence dialog fits visible viewport: ${eventId} at ${width}`,
        );
        assert.equal(
          await evaluate(`${active}.querySelectorAll('.gallery-choices button').length`),
          count > 1 ? count : 0,
        );
        for (let index = 0; index < count; index++) {
          if (count > 1) {
            await click(
              `.visual-scene[aria-hidden="false"] .gallery-choices button:nth-child(${index + 1})`,
            );
            await waitFor(
              `${active}.querySelector('.gallery-choices button:nth-child(${index + 1})').getAttribute('aria-pressed') === 'true'`,
            );
          }
          await evaluate(
            `${active}.querySelector('.gallery-image-surface').scrollIntoView({block:'center',inline:'nearest'})`,
          );
          await checkGalleryDelivery(gallery[index].src);
        }
        assert.equal(
          await evaluate(
            `${active}.querySelector('.prehistory-exhibit').scrollWidth <= ${active}.querySelector('.prehistory-exhibit').clientWidth + 1`,
          ),
          true,
        );
        await evaluate(`${active}.querySelector('.gallery-image-surface img').decode()`);
        await evaluate(
          `${active}.querySelector(".gallery-image-surface").scrollIntoView({block:"center"})`,
        );
        await delay(200);
        await screenshot(`gallery-${eventId}-${width}`);
        await click(".exhibit-dialog[open] .history-dialog-header button");
        await waitFor("!document.querySelector('.exhibit-dialog[open]')");
      }
      await navigate("attirampakkam-middle-palaeolithic");
      await click('.visual-scene[aria-hidden="false"] .exhibit-point:last-child');
      await waitFor(
        `${active}.querySelector('.exhibit-insight h3').textContent === 'Dating & limits'`,
      );
      assert.ok(
        await evaluate(`${active}.querySelector('.exhibit-insight p').textContent.includes('385')`),
      );
      await screenshot(`exhibit-${width}`);
      await click('.visual-scene[aria-hidden="false"] .gallery-jump');
      await waitFor("!!document.querySelector('.exhibit-dialog[open]')");
      assert.equal(await evaluate("!!document.querySelector('dialog[open]')"), true);
      assert.ok(
        await evaluate(
          "document.querySelector('.history-source-list a').href.includes('29388951')",
        ),
      );
      await send("Input.dispatchKeyEvent", {
        type: "keyDown",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
      await send("Input.dispatchKeyEvent", {
        type: "keyUp",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
      await waitFor("!document.querySelector('dialog[open]')");
      assert.equal(
        await evaluate("document.activeElement.classList.contains('gallery-jump')"),
        true,
      );
      await click(".journey-toolbar > .journey-button:not(.journey-button-accent)");
      await evaluate(
        "(()=>{const input=document.querySelector('input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'Lahuradewa');input.dispatchEvent(new Event('input',{bubbles:true}));})()",
      );
      await waitFor("document.querySelectorAll('.history-event-result').length === 1");
      await screenshot(`explorer-${width}`);
      await click(".history-event-result");
      await waitFor(`${active}?.dataset.timelinePointId === 'lahuradewa-rice-use'`);
      await click('[aria-label="Next event"]');
      await waitFor(`${active}?.dataset.timelinePointId === 'mehrgarh-aceramic-cemetery'`);
      assert.equal(await evaluate("document.documentElement.scrollWidth > innerWidth"), false);
      const ancientIds = await evaluate(
        `Array.from(document.querySelectorAll('[data-era-id="ancient-india-early-transitions"]')).map(e=>e.dataset.timelinePointId)`,
      );
      assert.equal(ancientIds.length, 15);
      for (const eventId of ancientIds) {
        await navigate(eventId);
        assert.equal(
          await evaluate(
            `(()=>{const e=${active}.querySelector('.story-exhibit');return e.scrollHeight<=e.clientHeight+2 && e.scrollWidth<=e.clientWidth+2})()`,
          ),
          true,
          `Ancient scene fits: ${eventId} at ${width}`,
        );
        await click('.visual-scene[aria-hidden="false"] .exhibit-point:last-child');
        assert.ok(
          await evaluate(`${active}.querySelector('.exhibit-insight p').textContent.length > 50`),
        );
        await click('.visual-scene[aria-hidden="false"] .gallery-jump');
        await waitFor("!!document.querySelector('.exhibit-dialog[open] .event-details')");
        if (["indus-seals-writing", "rakhigarhi-cemetery"].includes(eventId)) {
          await evaluate(
            "document.querySelector('.exhibit-dialog[open] .gallery-image-surface').scrollIntoView({block:'center',inline:'nearest'})",
          );
          await waitFor(
            `(()=>{const img=document.querySelector('.exhibit-dialog[open] .gallery-image-surface img');return img?.complete && img.naturalWidth>0})()`,
          );
          await screenshot(`ancient-gallery-${eventId}-${width}`);
        }
        assert.ok(
          await evaluate(
            `document.querySelectorAll('.exhibit-dialog[open] .history-source-list a').length > 0`,
          ),
        );
        await click(".exhibit-dialog[open] .history-dialog-header button");
        await waitFor("!document.querySelector('.exhibit-dialog[open]')");
      }
      const empireIds = await evaluate(
        `Array.from(document.querySelectorAll('[data-era-id="second-urbanization-empires"]')).map(e=>e.dataset.timelinePointId)`,
      );
      assert.equal(empireIds.length, 17);
      for (const eventId of empireIds) {
        await navigate(eventId);
        assert.ok(
          await evaluate(
            `(()=>{const e=${active}.querySelector('.story-exhibit');return e.scrollHeight<=e.clientHeight+2 && e.scrollWidth<=e.clientWidth+2})()`,
          ),
          `Empire scene fits: ${eventId} at ${width}`,
        );
        for (const step of [2, 3, 1]) {
          await click(`.visual-scene[aria-hidden="false"] .exhibit-point:nth-child(${step})`);
          assert.ok(
            await evaluate(`${active}.querySelector('.exhibit-insight p').textContent.length > 30`),
          );
          if (step === 2 && Boolean(empireGalleries[eventId]?.length)) {
            await waitFor(
              `(()=>{const i=${active}.querySelector('.exhibit-drawing img');return i?.complete && i.naturalWidth>0})()`,
            );
            await screenshot(`empire-photo-${eventId}-${width}`);
          } else if (step === 2) {
            assert.ok(
              await evaluate(
                `${active}.querySelector('.image-space-compact h3')?.textContent === 'Visual evidence under review'`,
              ),
            );
            if (eventId === "mahajanapadas") await screenshot(`empire-placeholder-${width}`);
          }
        }
        await click('.visual-scene[aria-hidden="false"] .gallery-jump');
        await waitFor("!!document.querySelector('.exhibit-dialog[open] .event-details')");
        assert.ok(
          await evaluate(
            "document.querySelectorAll('.exhibit-dialog[open] .history-source-list a').length > 0",
          ),
        );
        assert.ok(
          await evaluate(
            "document.querySelectorAll('.exhibit-dialog[open] .event-details section').length >= 3",
          ),
        );
        assert.ok(
          await evaluate(
            "!!document.querySelector('.exhibit-dialog[open] .image-spaces[aria-label=\"Visual evidence status\"]')",
          ),
        );
        if (Boolean(empireGalleries[eventId]?.length)) {
          await waitFor(
            "(()=>{const i=document.querySelector('.exhibit-dialog[open] .gallery-image-surface img');return i?.complete && i.naturalWidth>0})()",
          );
          await screenshot(`empire-gallery-${eventId}-${width}`);
        }
        await click(".exhibit-dialog[open] .history-dialog-header button");
        if (
          [
            "mahajanapadas",
            "early-punchmarked-money",
            "kalinga-war",
            "sanchi-mauryan-core",
          ].includes(eventId)
        )
          await screenshot(`empire-${eventId}-${width}`);
      }
      for (const record of [
        ...classicalEvents,
        ...earlyModernEvents,
        ...colonialEvents,
        ...independenceEvents,
        ...postIndependenceEvents,
      ]) {
        await navigate(record.id);
        for (let step = 1; step <= 3; step++) {
          await click(`.visual-scene[aria-hidden="false"] .exhibit-point:nth-child(${step})`);
          assert.ok(
            await evaluate(
              `(()=>{const e=${active}.querySelector('.story-exhibit');return e.scrollHeight<=e.clientHeight+2 && e.scrollWidth<=e.clientWidth+2})()`,
            ),
            `${record.id} stage ${step} fits at ${width}`,
          );
          if (
            step === 2 &&
            (classicalGalleries[record.id] ||
              earlyModernGalleries[record.id] ||
              colonialGalleries[record.id] ||
              independenceGalleries[record.id] ||
              postIndependenceGalleries[record.id])
          ) {
            await waitFor(
              `(()=>{const i=${active}.querySelector('.exhibit-drawing img');return i?.complete && i.naturalWidth>0})()`,
            );
            await screenshot(`classical-photo-${record.id}-${width}`);
          } else if (step === 2) {
            assert.ok(
              await evaluate(
                `${active}.querySelector('.image-space-compact h3')?.textContent === 'Visual evidence under review'`,
              ),
            );
          }
        }
        await click('.visual-scene[aria-hidden="false"] .gallery-jump');
        await waitFor("!!document.querySelector('.exhibit-dialog[open] .event-details')");
        assert.equal(
          await evaluate(
            "document.querySelectorAll('.exhibit-dialog[open] .event-details section').length",
          ),
          record.details.length,
        );
        assert.ok(
          await evaluate(
            "document.querySelectorAll('.exhibit-dialog[open] .history-source-list a').length > 0",
          ),
        );
        await click(".exhibit-dialog[open] .history-dialog-header button");
      }
      await navigate("brahmagupta-628");
      assert.ok(
        await evaluate(
          `(()=>{const c=document.querySelector('.era-navigation');const a=c.querySelector('[aria-current=true]');const cr=c.getBoundingClientRect(),ar=a.getBoundingClientRect();return ar.left>=cr.left-1 && ar.right<=cr.right+1;})()`,
        ),
        "Active era is fully visible without moving the story",
      );
      await click(".journey-toolbar > .journey-button:not(.journey-button-accent)");
      await click(".history-reset");
      const selectFilter = async (label, value) => {
        await evaluate(
          `(()=>{const label=[...document.querySelectorAll('.history-search-controls label')].find(e=>e.textContent.trim().startsWith(${JSON.stringify(label)}));const s=label.querySelector('select');s.value=${JSON.stringify(value)};s.dispatchEvent(new Event('change',{bubbles:true}));})()`,
        );
      };
      await selectFilter("Era", "classical-medieval-eras");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${classicalEvents.length}`,
      );
      await selectFilter("Civilization", "Gupta");
      await selectFilter("Century", "CE-4");
      await waitFor("document.querySelectorAll('.history-event-result').length === 1");
      await screenshot(`classical-filters-${width}`);
      await selectFilter("Century", "CE-15");
      await waitFor("document.querySelectorAll('.history-event-result').length === 0");
      await click(".history-reset");
      await evaluate(
        "(()=>{const input=document.querySelector('input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'Brahmagupta');input.dispatchEvent(new Event('input',{bubbles:true}));})()",
      );
      await waitFor("document.querySelectorAll('.history-event-result').length === 1");
      await click(".history-event-result");
      await waitFor(`${active}?.dataset.timelinePointId === 'brahmagupta-628'`);
      await click('.visual-scene[aria-hidden="false"] .gallery-jump');
      await waitFor("!!document.querySelector('.exhibit-dialog[open]')");
      assert.ok(
        await evaluate("document.querySelectorAll('.history-contemporaries button').length > 0"),
      );
      const contemporaryTitle = await evaluate(
        "document.querySelector('.history-contemporaries button').childNodes[0].textContent",
      );
      await click(".history-contemporaries button");
      await waitFor(
        `${active}?.querySelector('h2').textContent === ${JSON.stringify(contemporaryTitle)}`,
      );
      assert.equal(await evaluate("document.documentElement.scrollWidth > innerWidth"), false);
      await navigate("diwani-1765");
      assert.ok(
        await evaluate(
          `(()=>{const c=document.querySelector('.era-navigation');const a=c.querySelector('[aria-current=true]');const cr=c.getBoundingClientRect(),ar=a.getBoundingClientRect();return ar.left>=cr.left-1 && ar.right<=cr.right+1;})()`,
        ),
        "Early modern era remains visible",
      );
      await click(".journey-toolbar > .journey-button:not(.journey-button-accent)");
      await click(".history-reset");
      await selectFilter("Era", "early-modern-india");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${earlyModernEvents.length}`,
      );
      assert.equal(
        await evaluate("document.querySelector('.history-reader-link').getAttribute('href')"),
        "/read#early-modern-reader",
      );
      await selectFilter("Century", "CE-18");
      await selectFilter("Civilization", "Travancore");
      await waitFor("document.querySelectorAll('.history-event-result').length === 1");
      await screenshot(`early-modern-filters-${width}`);
      await click(".history-event-result");
      await waitFor(`${active}?.dataset.timelinePointId === 'colachel-1741'`);
      await navigate("colonial-crown-1858");
      await click('.visual-scene[aria-hidden="false"] .gallery-jump');
      await waitFor("!!document.querySelector('.exhibit-dialog[open]')");
      assert.equal(
        await evaluate(
          "document.querySelectorAll('.exhibit-dialog[open] .gallery-choices button').length",
        ),
        colonialGalleries["colonial-crown-1858"].length,
      );
      for (let photo = 1; photo <= colonialGalleries["colonial-crown-1858"].length; photo++) {
        await click(`.exhibit-dialog[open] .gallery-choices button:nth-child(${photo})`);
        await evaluate(
          "document.querySelector('.exhibit-dialog[open] .gallery-selected').scrollIntoView({block:'center'})",
        );
        await waitFor(
          "(()=>{const img=document.querySelector('.exhibit-dialog[open] .gallery-selected img');return img?.complete&&img.naturalWidth>0})()",
        );
      }
      await send("Input.dispatchKeyEvent", {
        type: "keyDown",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
      await send("Input.dispatchKeyEvent", {
        type: "keyUp",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });

      await click(".journey-toolbar > .journey-button:not(.journey-button-accent)");
      await click(".history-reset");
      await selectFilter("Era", "colonial-era-british-rule");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${colonialEvents.length}`,
      );
      assert.equal(
        await evaluate("document.querySelector('.history-reader-link').getAttribute('href')"),
        "/read#colonial-reader",
      );
      await selectFilter("Century", "CE-20");
      await screenshot(`colonial-filters-${width}`);
      await click(".history-reset");
      await selectFilter("Era", "indian-independence-movement");
      await selectFilter("Century", "CE-20");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${independenceEvents.length}`,
      );
      assert.equal(
        await evaluate("document.querySelector('.history-reader-link').getAttribute('href')"),
        "/read#independence-reader",
      );
      await screenshot(`independence-filters-${width}`);
      await click(".history-reset");
      await selectFilter("Era", "post-independence-present");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${postIndependenceEvents.length}`,
      );
      assert.equal(
        await evaluate("document.querySelector('.history-reader-link').getAttribute('href')"),
        "/read#post-independence-reader",
      );
      await selectFilter("Century", "CE-21");
      await waitFor(
        `document.querySelectorAll('.history-event-result').length === ${postIndependenceEvents.filter((e) => e.dateStart.year >= 2001).length}`,
      );
      await screenshot(`post-independence-filters-${width}`);
      await click(".history-dialog:not(.exhibit-dialog) .history-dialog-header button");
      await navigate("freedom-round-table");
      await screenshot(`independence-photo-${width}`);

      await navigate("indus-seals-writing");
      await click('.visual-scene[aria-hidden="false"] .exhibit-point:nth-child(2)');
      await waitFor(
        `(()=>{const img=${active}.querySelector('.exhibit-drawing img');return img?.complete && img.naturalWidth>0})()`,
      );
      await screenshot(`ancient-seal-${width}`);
      await navigate("dholavira-water-city");
      await screenshot(`ancient-water-${width}`);
      await navigate("early-upanishads");
      await screenshot(`ancient-oral-${width}`);
      await click('.visual-scene[aria-hidden="false"] .gallery-jump');
      await waitFor("!!document.querySelector('.exhibit-dialog[open]')");
      assert.ok(
        await evaluate(
          "document.querySelector('.history-evidence').textContent.includes('Date scope:')",
        ),
      );
      await click(".exhibit-dialog[open] .history-dialog-header button");
      console.log(`Verified ${totalEvents} exhibits and chapter filters at ${width}px.`);
    }
    console.log("Checking motion, chapter transitions and static readers.");
    await send("Page.navigate", { url: `${base}/#event=inamgaon-settlement` });
    await waitFor(`${active}?.dataset.timelinePointId === 'inamgaon-settlement'`);
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
    });
    await send("Page.navigate", { url: `${base}/?motion=normal#event=burzahom-neolithic` });
    await waitFor(`${active}?.dataset.timelinePointId === 'burzahom-neolithic'`);
    await delay(1100);
    await screenshot("normal-motion");
    // Exercise a real scroll interval in both directions under normal motion.
    await navigate("attirampakkam-middle-palaeolithic");
    await delay(1300);
    const firstY = await evaluate("scrollY");
    await navigate("lower-palaeolithic-scaffold");
    await delay(1300);
    const openingY = await evaluate("scrollY");
    for (const fraction of [0.25, 0.36, 0.4, 0.45, 0.56, 0.45]) {
      await evaluate(`window.scrollTo(0, ${openingY + (firstY - openingY) * fraction})`);
      await delay(600);
      if (fraction === 0.56) {
        assert.equal(
          await evaluate(`${active}.dataset.timelinePointId`),
          "attirampakkam-middle-palaeolithic",
        );
      } else if (fraction > 0.35) {
        assert.equal(
          await evaluate(`${active}.dataset.timelinePointId`),
          "lower-palaeolithic-scaffold",
        );
        assert.ok(
          await evaluate(
            `${active}.querySelector('.inline-exhibit-video') !== null && Number(getComputedStyle(${active}).opacity) === 1`,
          ),
          "Opening video holds at full opacity",
        );
      } else {
        assert.equal(
          await evaluate(`${active}.querySelector('.story-exhibit').dataset.storyStep`),
          "1",
        );
      }
    }
    await navigate("singi-talav-acheulian");
    await delay(1300);
    const secondY = await evaluate("scrollY");
    assert.ok(secondY > firstY);
    for (const [fraction, step] of [
      [0.05, "1"],
      [0.23, "2"],
      [0.05, "1"],
    ]) {
      await evaluate(`window.scrollTo(0, ${firstY + (secondY - firstY) * fraction})`);
      await delay(500);
      assert.equal(
        await evaluate(`${active}.querySelector('.story-exhibit').dataset.storyStep`),
        step,
        "Story stages follow forward and reverse scrolling",
      );
    }
    const journeyYears = [];
    for (const fraction of [0.35, 0.5, 0.65, 0.5, 0.35]) {
      await evaluate(`window.scrollTo(0, ${firstY + (secondY - firstY) * fraction})`);
      await delay(400);
      journeyYears.push(
        await evaluate("document.querySelector('[data-journey-year]').textContent"),
      );
      const opacity = await evaluate(
        `Array.from(document.querySelectorAll('.visual-scene')).map(e => Number(getComputedStyle(e).opacity))`,
      );
      assert.ok(opacity.every((value) => value >= 0 && value <= 1));
      assert.ok(
        opacity.reduce((sum, value) => sum + value, 0) > 0.95,
        "No blank frame at a crossfade",
      );
      assert.equal(
        await evaluate("document.querySelectorAll('.visual-scene[aria-hidden=false]').length"),
        1,
      );
      if (fraction === 0.5)
        assert.ok(
          opacity.filter((value) => value > 0.05 && value < 0.95).length === 2,
          "Both scenes participate in the midpoint crossfade",
        );
      assert.ok(
        await evaluate(
          `Array.from(document.querySelectorAll('.visual-scene')).some(e=>Number(getComputedStyle(e).opacity)>.01 && e.querySelector('.story-copy') && Number(getComputedStyle(e.querySelector('.story-copy')).opacity)>.01)`,
        ),
        "At least one adjacent scene keeps readable story text",
      );
    }
    assert.equal(new Set(journeyYears).size, 3, "Year counter changes within a scroll interval");
    assert.equal(journeyYears[0], journeyYears[4], "Scrolling back restores the earlier year");
    assert.equal(journeyYears[1], journeyYears[3]);
    await screenshot("scroll-transition");
    // Cross a real chapter boundary, including the final handoff to the next era.
    for (const pair of [
      ["harappa-kot-diji-phase", "indus-valley-civilization"],
      ["early-upanishads", "mahajanapadas"],
      ["early-punchmarked-money", "alexander-taxila"],
      ["kalinga-war", "ashoka-dhamma"],
      ["ashoka-lumbini", "mauryan-successors"],
      ["indo-greek-india", "kushan-connections"],
      ["aryabhata-499", "tamil-devotion"],
      ["ibn-battuta-india", "vijayanagara-city"],
      ["vijayanagara-city", "calicut-1498"],
      ["humayun-restoration", "akbar-consolidation"],
      ["adi-granth-1604", "jahangir-court"],
      ["mughal-succession-war", "aurangzeb-reign"],
      ["chand-bibi-memory", "regional-successor-states"],
      ["buxar-1764", "diwani-1765"],
      ["diwani-1765", "colonial-bengal-famine"],
      ["colonial-awadh-1856", "colonial-rebellion-1857"],
      ["colonial-transfer-1946", "freedom-naval-uprising"],
      ["freedom-bhagat-singh", "freedom-karachi"],
      ["freedom-objectives", "colonial-independence-1947"],
      ["colonial-independence-1947", "republic-gandhi-1948"],
      ["republic-constitution-adopted", "republic-republic"],
      ["republic-emergency", "republic-election-1977"],
      ["republic-spadex", "republic-maratha-unesco"],
    ]) {
      await navigate(pair[0]);
      await delay(1200);
      const start = await evaluate("scrollY");
      await navigate(pair[1]);
      await delay(1200);
      const end = await evaluate("scrollY");
      assert.ok(end > start);
      for (const fraction of [0.25, 0.5, 0.75, 0.5, 0.25]) {
        await evaluate(`window.scrollTo(0, ${start + (end - start) * fraction})`);
        await delay(400);
        assert.equal(
          await evaluate("document.querySelectorAll('.visual-scene[aria-hidden=false]').length"),
          1,
        );
        assert.ok(
          await evaluate(
            "Array.from(document.querySelectorAll('.visual-scene')).reduce((sum,e)=>sum+Number(getComputedStyle(e).opacity),0)>.95",
          ),
        );
      }
    }
    await evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
    await delay(600);
    await send("Page.reload");
    await waitFor(`document.querySelectorAll('.visual-scene').length === ${totalEvents}`);
    await waitFor("document.querySelectorAll('.story-exhibit').length <= 5");
    await send("Page.navigate", { url: `${base}/read` });
    await waitFor("document.querySelectorAll('#prehistory-reader details').length === 24");
    await waitFor("document.querySelectorAll('#ancient-reader details').length === 15");
    await waitFor("document.querySelectorAll('#empires-reader details').length === 17");
    await delay(1200);
    await evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
    await delay(600);
    assert.equal(await evaluate("document.querySelectorAll('.history-reader').length"), 8);
    assert.deepEqual(errors, []);
    await send("Emulation.setScriptExecutionDisabled", { value: true });
    await send("Page.navigate", { url: `${base}/read` });
    await waitFor("document.querySelectorAll('#prehistory-reader details').length === 24");
    await waitFor("document.querySelectorAll('#ancient-reader details').length === 15");
    await waitFor("document.querySelectorAll('#empires-reader details').length === 17");
    await waitFor(
      `document.querySelectorAll('#classical-reader details').length === ${classicalEvents.length}`,
    );
    assert.equal(
      await evaluate(
        "document.querySelectorAll('#classical-reader .event-details section').length",
      ),
      classicalEvents.reduce((total, event) => total + event.details.length, 0),
    );
    await waitFor(
      `document.querySelectorAll('#early-modern-reader details').length === ${earlyModernEvents.length}`,
    );
    assert.equal(
      await evaluate(
        "document.querySelectorAll('#early-modern-reader .event-details section').length",
      ),
      earlyModernEvents.reduce((sum, event) => sum + event.details.length, 0),
    );
    assert.equal(
      await evaluate("document.querySelectorAll('#empires-reader .event-details section').length"),
      empireEvents.reduce((total, event) => total + event.details.length, 0),
    );
    assert.equal(
      await evaluate(
        "document.querySelectorAll('#empires-reader .image-spaces .content-need-tag').length",
      ),
      0,
    );
    assert.ok(
      await evaluate(
        "document.querySelectorAll('#empires-reader [aria-label=\"Visual evidence status\"]').length > 0",
      ),
    );
    await waitFor(
      `document.querySelectorAll("#colonial-reader details").length === ${colonialEvents.length}`,
    );
    assert.equal(
      await evaluate('document.querySelectorAll("#colonial-reader .event-details section").length'),
      colonialEvents.reduce((sum, event) => sum + event.details.length, 0),
    );
    await waitFor(
      `document.querySelectorAll("#independence-reader details").length === ${independenceEvents.length}`,
    );
    assert.equal(
      await evaluate(
        'document.querySelectorAll("#independence-reader .event-details section").length',
      ),
      independenceEvents.reduce((sum, event) => sum + event.details.length, 0),
    );
    await waitFor(
      `document.querySelectorAll('#post-independence-reader details').length === ${postIndependenceEvents.length}`,
    );
    assert.equal(
      await evaluate(
        "document.querySelectorAll('#post-independence-reader .event-details section').length",
      ),
      postIndependenceEvents.reduce((sum, event) => sum + event.details.length, 0),
    );
    console.log(
      process.env.BROWSER_MOTION_ONLY
        ? "PASS: motion and chapter transitions; forward/reverse crossfades; no hydration/runtime exceptions; all eight readers without JavaScript."
        : `PASS: all ${totalEvents} exhibits on desktop/tablet/mobile; ${distinctGalleryImages} distinct gallery images; evidence tags; combined era/community/century filters; people search; sources; keyboard focus; contemporary navigation; shared links; BCE/CE and chapter transitions; forward/reverse crossfades; reduced motion; no hydration/runtime exceptions; all eight readers without JavaScript.`,
    );
    console.log(`Screenshots: ${artifactDir}`);
  } finally {
    if (send && socket?.readyState === WebSocket.OPEN) await send("Browser.close").catch(() => {});
    socket?.close();
    browser.kill();
    // Only delete the unique profile created by this invocation, inside the OS temp directory.
    const resolved = path.resolve(profile);
    if (
      path.dirname(resolved) === path.resolve(os.tmpdir()) &&
      path.basename(resolved).startsWith("prehistory-browser-")
    ) {
      await delay(500);
      try {
        fs.rmSync(resolved, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
      } catch (error) {
        if (error.code !== "EBUSY") throw error;
        console.warn(
          `Chrome profile cleanup deferred because a Crashpad file is still locked: ${resolved}`,
        );
      }
    }
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
