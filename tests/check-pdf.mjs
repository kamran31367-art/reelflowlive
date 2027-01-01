import assert from 'node:assert/strict';
import fs from 'node:fs';

global.window = global;
global.self = global;

const pdfLibCode = fs.readFileSync(new URL('../src/assets/js/vendor/pdf-lib.min.js', import.meta.url), 'utf8');
eval(pdfLibCode);
const pdfLib = global.PDFLib;

const pdfSuiteCode = fs.readFileSync(new URL('../src/assets/js/tools/pdfsuite.js', import.meta.url), 'utf8');
eval(pdfSuiteCode);
const helpers = global.window.PDF_SUITE_INTERNAL;

const multipagePath = new URL('../tests/pdf-suite-multipage.pdf', import.meta.url);
const passwordPath = new URL('../tests/pdf-suite-password.pdf', import.meta.url);
const geometry90Path = new URL('../tests/pdf-suite-geometry-90.pdf', import.meta.url);

let checks = 0;
function test(name, callback) {
  const result = callback();
  if (result && typeof result.then === 'function') {
    return result.then(function () {
      checks += 1;
      console.log('PASS  ' + name);
    });
  }
  checks += 1;
  console.log('PASS  ' + name);
}

function loadPdf(path) {
  const bytes = fs.readFileSync(path);
  return pdfLib.PDFDocument.load(bytes);
}

async function main() {
  await test('pdf-lib loads and exposes PDFDocument', async function () {
    assert.equal(typeof pdfLib, 'object');
    assert.equal(typeof pdfLib.PDFDocument, 'function');
    assert.equal(typeof pdfLib.PDFDocument.load, 'function');
    assert.equal(typeof pdfLib.PDFDocument.create, 'function');
  });

  await test('pdfsuite helpers are exposed for unit testing', function () {
    assert.equal(typeof helpers, 'object');
    assert.equal(typeof helpers.parseRanges, 'function');
    assert.equal(typeof helpers.parseRangeSequence, 'function');
    assert.equal(typeof helpers.pageGeometry, 'function');
    assert.equal(typeof helpers.visualToPagePoint, 'function');
    assert.equal(typeof helpers.rotatedBounds, 'function');
  });

  await test('multipage sample has 4 pages', async function () {
    const doc = await loadPdf(multipagePath);
    assert.equal(doc.getPageCount(), 4);
  });

  await test('parseRanges selects and deduplicates pages in input order', function () {
    assert.deepEqual(helpers.parseRanges('1-2,4', 4), [0, 1, 3]);
    assert.deepEqual(helpers.parseRanges('1,1,2', 4), [0, 1]);
    assert.deepEqual(helpers.parseRanges('', 4), []);
    assert.deepEqual(helpers.parseRanges('4-2', 4), [3, 2, 1]);
  });

  await test('parseRangeSequence supports reversed ranges', function () {
    assert.deepEqual(helpers.parseRangeSequence('3-1', 5), [2, 1, 0]);
  });

  await test('parseRanges rejects out-of-range, zero and non-numeric tokens', function () {
    assert.throws(function () { helpers.parseRanges('0', 4); }, /outside this/);
    assert.throws(function () { helpers.parseRanges('abc', 4); }, /not a page number/);
    assert.throws(function () { helpers.parseRanges('1-10', 4); }, /outside this/);
    assert.throws(function () { helpers.parseRanges('1.5', 4); }, /not a page number/);
  });

  await test('pageGeometry reports crop, rotation and visible dimensions', async function () {
    const doc = await loadPdf(multipagePath);
    const page = doc.getPages()[0];
    const geometry = helpers.pageGeometry(page);
    assert.equal(geometry.rotation, 0);
    assert.equal(geometry.width, 612);
    assert.equal(geometry.height, 792);
    assert.equal(geometry.visibleWidth, 612);
    assert.equal(geometry.visibleHeight, 792);
    assert.equal(geometry.unit, 1);
  });

  await test('pageGeometry swaps visible dimensions for a 90-degree page', async function () {
    const doc = await loadPdf(geometry90Path);
    const page = doc.getPages()[0];
    const geometry = helpers.pageGeometry(page);
    assert.equal(geometry.rotation, 90);
    assert.equal(geometry.visibleWidth, geometry.height);
    assert.equal(geometry.visibleHeight, geometry.width);
  });

  await test('visualToPagePoint maps visual coordinates for an unrotated page', async function () {
    const doc = await loadPdf(multipagePath);
    const page = doc.getPages()[0];
    const point = helpers.visualToPagePoint(page, 10, 20);
    assert.equal(point.x, 10);
    assert.equal(point.y, 20);
  });

  await test('rotatedBounds returns axis-aligned bounds for a rotated box', function () {
    const bounds = helpers.rotatedBounds(10, 20, 0);
    assert.equal(bounds.width, 10);
    assert.equal(bounds.height, 20);
    const rotated = helpers.rotatedBounds(10, 20, 90);
    assert.ok(Math.abs(rotated.width - 20) < 1e-9);
    assert.ok(Math.abs(rotated.height - 10) < 1e-9);
  });

  await test('merge copies all pages from two documents', async function () {
    const first = await loadPdf(multipagePath);
    const second = await loadPdf(multipagePath);
    const out = await pdfLib.PDFDocument.create();
    const firstPages = await out.copyPages(first, first.getPageIndices());
    firstPages.forEach(function (page) { out.addPage(page); });
    const secondPages = await out.copyPages(second, second.getPageIndices());
    secondPages.forEach(function (page) { out.addPage(page); });
    const bytes = await out.save();
    const merged = await pdfLib.PDFDocument.load(bytes);
    assert.equal(merged.getPageCount(), 8);
  });

  await test('extract keeps only the selected pages in order', async function () {
    const source = await loadPdf(multipagePath);
    const indices = helpers.parseRanges('1,3', source.getPageCount());
    const out = await pdfLib.PDFDocument.create();
    const copied = await out.copyPages(source, indices);
    copied.forEach(function (page) { out.addPage(page); });
    const bytes = await out.save();
    const extracted = await pdfLib.PDFDocument.load(bytes);
    assert.equal(extracted.getPageCount(), 2);
  });

  await test('rotate updates the stored rotation angle', async function () {
    const source = await loadPdf(multipagePath);
    const fresh = await pdfLib.PDFDocument.load(fs.readFileSync(multipagePath));
    const page = fresh.getPages()[0];
    page.setRotation(pdfLib.degrees((page.getRotation().angle + 90) % 360));
    const bytes = await fresh.save();
    const rotated = await pdfLib.PDFDocument.load(bytes);
    assert.equal(rotated.getPages()[0].getRotation().angle, 90);
  });

  await test('password-protected PDF is rejected on load', async function () {
    const bytes = fs.readFileSync(passwordPath);
    await assert.rejects(function () {
      return pdfLib.PDFDocument.load(bytes, { ignoreEncryption: false, updateMetadata: false, throwOnInvalidObject: false });
    });
  });

  await test('invalid bytes are rejected on load', async function () {
    const bytes = Buffer.from('not a pdf');
    await assert.rejects(function () {
      return pdfLib.PDFDocument.load(bytes);
    });
  });

  await test('empty PDF bytes are rejected on load', async function () {
    const bytes = Buffer.from('');
    await assert.rejects(function () {
      return pdfLib.PDFDocument.load(bytes);
    });
  });

  console.log('\n' + checks + ' PDF checks passed');
}

main().catch(function (error) {
  console.error('FAIL  ' + (error && error.message ? error.message : error));
  process.exit(1);
});