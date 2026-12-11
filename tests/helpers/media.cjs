const assert = require("node:assert/strict");

function assertGalleryCatalog(galleries, researched, legacy, era) {
  const paths = Object.entries(galleries).flatMap(([eventId, gallery]) => {
    const assets = gallery.map((image) => image.src);
    assert.ok(assets.length, `${eventId}: empty gallery`);
    assert.equal(new Set(assets).size, assets.length, `${eventId}: duplicate gallery paths`);
    return assets;
  });
  const catalogued = [
    ...researched.map((item) => item.src),
    ...legacy.map((item) => `/assets/images/${era}/${item.filename}`),
  ];
  assert.equal(new Set(catalogued).size, catalogued.length, `${era}: duplicate catalogue paths`);
  assert.deepEqual(new Set(paths), new Set(catalogued), `${era}: gallery and catalogue coverage`);
}

function assertImageFile(bytes, src) {
  if (src.endsWith(".png")) {
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", src);
    assert.equal(bytes.subarray(-8, -4).toString(), "IEND", src);
  } else if (src.endsWith(".webp")) {
    assert.equal(bytes.subarray(0, 4).toString(), "RIFF", src);
    assert.equal(bytes.subarray(8, 12).toString(), "WEBP", src);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, src);
  } else {
    assert.match(src, /\.jpe?g$/i, "Expected a supported image format");
    assert.equal(bytes.readUInt16BE(0), 0xffd8, src);
    assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, src);
  }
}

function galleryImage(galleries, eventId, filename) {
  const image = galleries[eventId]?.find((item) => item.src.endsWith(`/${filename}`));
  assert.ok(image, `${eventId}: missing ${filename}`);
  return image;
}

function mediaRightsCategory(image) {
  const { license, licenseUrl, sourceUrl, src } = image;
  assert.ok(license && image.credit, `${src}: missing licence or credit`);
  assert.equal(new URL(sourceUrl).protocol, "https:", src);
  const terms = new URL(licenseUrl);
  assert.equal(terms.protocol, "https:", src);

  if (
    /^(?:No (?:known copyright )?restrictions|Government report, reproduction permitted)$/i.test(
      license,
    )
  ) {
    return "uncertain";
  }
  const cc = /\bCC (BY(?:-[A-Z]{2})*) ([\d.]+)\b/.exec(license);
  if (cc) {
    const [, code, version] = cc;
    assert.equal(terms.hostname, "creativecommons.org", src);
    assert.equal(
      terms.pathname.replace(/\/$/, ""),
      `/licenses/${code.toLowerCase()}/${version}`,
      src,
    );
    return /-NC\b|-ND\b/.test(code) ? "restricted" : "reusable";
  }
  if (/^Public domain in /i.test(license)) return "restricted";
  if (/^Open Government Licence v3\.0$/.test(license)) {
    assert.equal(terms.hostname, "www.nationalarchives.gov.uk", src);
    assert.equal(terms.pathname, "/doc/open-government-licence/version/3/", src);
  } else if (license === "GODL-India") {
    assert.equal(terms.hostname, "data.gov.in", src);
  } else {
    assert.match(
      license,
      /^(?:Public[- ]domain\b|CC0 1\.0\b)/i,
      `${src}: unrecognized rights terms`,
    );
  }
  return "reusable";
}

function assertGalleryRights(galleries, expected) {
  const categories = { reusable: new Set(), restricted: new Set(), uncertain: new Set() };
  for (const image of Object.values(galleries).flat()) {
    categories[mediaRightsCategory(image)].add(image.src.split("/").at(-1));
  }
  // These assertions track recorded rights. Uncertain entries still require source verification.
  for (const category of ["restricted", "uncertain"]) {
    assert.deepEqual(
      categories[category],
      new Set(expected[category]),
      `${category} rights review`,
    );
  }
  assert.ok(categories.reusable.size, "Expected gallery assets with documented reuse terms");
}

module.exports = { assertGalleryCatalog, assertImageFile, galleryImage, assertGalleryRights };
