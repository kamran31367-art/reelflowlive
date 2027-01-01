(function () {
  'use strict';

  var lib = (typeof window !== 'undefined' && window.PDFLib) ? window.PDFLib : null;

  if (typeof window !== 'undefined') {
    window.PDF_SUITE_INTERNAL = {
      parseRangeSequence: typeof parseRangeSequence === 'function' ? parseRangeSequence : undefined,
      parseRanges: typeof parseRanges === 'function' ? parseRanges : undefined,
      pageGeometry: typeof pageGeometry === 'function' ? pageGeometry : undefined,
      visualToPagePoint: typeof visualToPagePoint === 'function' ? visualToPagePoint : undefined,
      rotatedBounds: typeof rotatedBounds === 'function' ? rotatedBounds : undefined
    };
  }

  var root = (typeof document !== 'undefined' && document && typeof document.getElementById === 'function') ? document.getElementById('pdfSuite') : null;
  if (!root) return;

  var configNode = document.getElementById('pdfSuiteConfig');
  if (!configNode) return;
  var config;
  try {
    config = JSON.parse(configNode.textContent);
  } catch (error) {
    return;
  }

  var lib = window.PDFLib || null;
  var pdfjs = window.pdfjsLib || null;
  var JSZip = window.JSZip || null;
  var needsPdfLib = config.libraries.indexOf('pdflib') !== -1;
  var needsPdfJs = config.libraries.indexOf('pdfjs') !== -1;
  var needsZip = config.libraries.indexOf('jszip') !== -1;
  var WORKER_SRC = '/assets/js/vendor/pdfjs/pdf.worker.min.js';
  var MAX_PREVIEW_PAGES = 120;
  var MAX_FILE_BYTES = 250 * 1024 * 1024;
  var MAX_ZIP_PAGES = 300;
  var MAX_ZIP_TOTAL_PIXELS = 64000000;
  var MAX_ZIP_TOTAL_BYTES = 256 * 1024 * 1024;
  var MAX_SIGNATURE_BYTES = 20 * 1024 * 1024;

  var el = {
    dropzone: document.getElementById('pdfDropzone'),
    file: document.getElementById('pdfFile'),
    fileName: document.getElementById('pdfFileName'),
    secondInput: document.getElementById('pdfSecondInput'),
    secondDropzone: document.getElementById('pdfSecondDropzone'),
    secondFile: document.getElementById('pdfSecondFile'),
    secondName: document.getElementById('pdfSecondName'),
    options: document.getElementById('pdfOptions'),
    signaturePanel: document.getElementById('pdfSignaturePanel'),
    signatureCanvas: document.getElementById('pdfSignatureCanvas'),
    signatureUpload: document.getElementById('pdfSignatureUpload'),
    signatureClear: document.getElementById('pdfSignatureClear'),
    signatureFile: document.getElementById('pdfSignatureFile'),
    signatureHint: document.getElementById('pdfSignatureHint'),
    hint: document.getElementById('pdfHint'),
    progress: document.getElementById('pdfProgress'),
    progressFill: document.getElementById('pdfProgressFill'),
    progressLabel: document.getElementById('pdfProgressLabel'),
    pages: document.getElementById('pdfPages'),
    size: document.getElementById('pdfSize'),
    error: document.getElementById('pdfError'),
    run: document.getElementById('pdfRun'),
    download: document.getElementById('pdfDownload'),
    copy: document.getElementById('pdfCopy'),
    result: document.getElementById('pdfResult')
  };

  var state = {
    primary: null,
    second: null,
    busy: false,
    result: null,
    report: '',
    selected: new Set(),
    order: [],
    previewNode: null,
    signatureDirty: false,
    drawing: false,
    loadToken: 0,
    previewToken: 0,
    signatureToken: 0
  };

  var fields = {};
  var controls = [];

  if ((needsPdfLib && !lib) || (needsPdfJs && !pdfjs) || (needsZip && !JSZip)) {
    showError('A required browser library could not load. Reload the page and try again.');
    el.run.disabled = true;
    return;
  }

  if (pdfjs) pdfjs.GlobalWorkerOptions.workerSrc = WORKER_SRC;

  buildFields();
  wireDropzone(el.dropzone, el.file, 'primary');
  if (config.secondInput) {
    el.secondInput.hidden = false;
    wireDropzone(el.secondDropzone, el.secondFile, 'second');
  }
  if (config.signature) {
    el.signaturePanel.hidden = false;
    setupSignature();
  }
  el.run.addEventListener('click', runOperation);
  el.download.addEventListener('click', function () {
    if (!state.result || !state.result.blob) return;
    CT.downloadBlob(state.result.blob, state.result.name);
  });
  el.copy.addEventListener('click', function () {
    if (state.report) CT.copy(state.report, 'Report copied');
  });
  syncRun();

  function buildFields() {
    config.fields.forEach(function (field) {
      var wrap = document.createElement('div');
      wrap.className = 'field';
      var id = 'pdfOption-' + field.id;
      var input;
      if (field.type === 'checkbox') {
        wrap.className = 'field check-row';
        input = document.createElement('input');
        input.id = id;
        input.type = 'checkbox';
        input.checked = !!field.value;
        var label = document.createElement('label');
        label.htmlFor = id;
        label.textContent = field.label;
        wrap.appendChild(input);
        wrap.appendChild(label);
      } else {
        var fieldLabel = document.createElement('label');
        fieldLabel.htmlFor = id;
        fieldLabel.textContent = field.label;
        wrap.appendChild(fieldLabel);
        input = document.createElement(field.type === 'select' ? 'select' : 'input');
        input.id = id;
        if (field.type === 'select') {
          field.options.forEach(function (option) {
            var item = document.createElement('option');
            item.value = String(option.value);
            item.textContent = option.label;
            input.appendChild(item);
          });
          input.value = String(field.value);
        } else {
          input.type = field.type;
          if (field.value !== undefined) input.value = String(field.value);
          if (field.placeholder) input.placeholder = field.placeholder;
          if (field.min !== undefined) input.min = String(field.min);
          if (field.max !== undefined) input.max = String(field.max);
          if (field.step !== undefined) input.step = String(field.step);
          if (field.maxlength) input.maxLength = field.maxlength;
          input.autocomplete = 'off';
          input.spellcheck = false;
        }
        wrap.appendChild(input);
      }
      if (field.hint) {
        var hint = document.createElement('p');
        hint.className = 'field-hint';
        hint.id = id + '-hint';
        hint.textContent = field.hint;
        input.setAttribute('aria-describedby', hint.id);
        wrap.appendChild(hint);
      }
      fields[field.id] = input;
      controls.push(input);
      el.options.appendChild(wrap);
      input.addEventListener('input', function () { resetResult(); });
      input.addEventListener('change', function () { resetResult(); });
    });
    var preset = fields.preset;
    if (preset) {
      controls.push(fields.customWidth, fields.customHeight);
      preset.addEventListener('change', function () {
        var custom = preset.value === 'custom';
        fields.customWidth.disabled = !custom;
        fields.customHeight.disabled = !custom;
      });
      preset.dispatchEvent(new Event('change'));
    }
    var format = fields.format;
    if (format) {
      controls.push(fields.quality);
      format.addEventListener('change', function () {
        fields.quality.disabled = format.value !== 'jpeg';
      });
      format.dispatchEvent(new Event('change'));
    }
    var mode = fields.mode;
    if (mode && fields.threshold && mode.options && mode.options[1] && mode.options[1].value === 'blackwhite') {
      mode.addEventListener('change', updateFieldAvailability);
    }
    if (fields.rotation && fields.text && fields.position) {
      fields.position.addEventListener('change', updateFieldAvailability);
    }
    if (fields.showPageNumbers && fields.numberFormat) {
      fields.showPageNumbers.addEventListener('change', updateFieldAvailability);
    }
    updateFieldAvailability();
  }

  function updateFieldAvailability() {
    if (fields.preset) {
      var custom = fields.preset.value === 'custom';
      fields.customWidth.disabled = state.busy || !custom;
      fields.customHeight.disabled = state.busy || !custom;
    }
    if (fields.format) fields.quality.disabled = state.busy || fields.format.value !== 'jpeg';
    if (fields.mode && fields.threshold && fields.mode.options && fields.mode.options[1] && fields.mode.options[1].value === 'blackwhite') {
      fields.threshold.disabled = state.busy || fields.mode.value !== 'blackwhite';
    }
    if (fields.rotation && fields.text && fields.position) {
      fields.rotation.disabled = state.busy || fields.position.value !== 'diagonal';
    }
    if (fields.showPageNumbers && fields.numberFormat) {
      fields.numberFormat.disabled = state.busy || !fields.showPageNumbers.checked;
    }
  }

  function wireDropzone(zone, input, slot) {
    zone.addEventListener('click', function () { if (!state.busy) input.click(); });
    zone.addEventListener('keydown', function (event) {
      if ((event.key === 'Enter' || event.key === ' ') && !state.busy) {
        event.preventDefault();
        input.click();
      }
    });
    zone.addEventListener('dragover', function (event) {
      event.preventDefault();
      if (!state.busy) zone.classList.add('dragover');
    });
    zone.addEventListener('dragleave', function () { zone.classList.remove('dragover'); });
    zone.addEventListener('drop', function (event) {
      event.preventDefault();
      zone.classList.remove('dragover');
      if (!state.busy && event.dataTransfer.files.length) loadFile(event.dataTransfer.files[0], slot);
    });
    input.addEventListener('change', function () {
      if (input.files.length) loadFile(input.files[0], slot);
      input.value = '';
    });
  }

  function value(id) {
    var field = fields[id];
    if (!field) return '';
    return field.type === 'checkbox' ? field.checked : field.value;
  }

  function numberValue(id, min, max) {
    var raw = value(id);
    var number = Number(raw);
    if (raw === '' || !Number.isFinite(number)) throw new Error('Enter a valid number for ' + readable(id) + '.');
    if (min !== undefined && number < min) throw new Error(readable(id) + ' must be at least ' + min + '.');
    if (max !== undefined && number > max) throw new Error(readable(id) + ' must be at most ' + max + '.');
    return number;
  }

  function readable(id) {
    var field = config.fields.filter(function (item) { return item.id === id; })[0];
    return field ? field.label.toLowerCase() : id;
  }

  function integerValue(id, min, max) {
    var number = numberValue(id, min, max);
    if (Math.floor(number) !== number) throw new Error(readable(id) + ' must be a whole number.');
    return number;
  }

  function setError(message) {
    el.error.textContent = message || '';
    el.error.hidden = !message;
  }

  function setHint(message) {
    el.hint.textContent = message || 'Waiting for input';
  }

  function showProgress(value, label) {
    var percent = Math.max(0, Math.min(100, value));
    el.progress.hidden = false;
    el.progressLabel.hidden = false;
    el.progressLabel.textContent = label || '';
    el.progressFill.style.width = percent + '%';
    el.progress.setAttribute('aria-valuenow', String(Math.round(percent)));
    el.progress.setAttribute('aria-valuetext', (label ? label + ': ' : '') + Math.round(percent) + '%');
  }

  function hideProgress() {
    el.progress.hidden = true;
    el.progressLabel.hidden = true;
    el.progressFill.style.width = '0%';
    el.progress.setAttribute('aria-valuenow', '0');
    el.progress.setAttribute('aria-valuetext', 'Not running');
    el.progressLabel.textContent = '';
  }

  function setBusy(next) {
    state.busy = next;
    root.setAttribute('aria-busy', next ? 'true' : 'false');
    controls.forEach(function (control) { control.disabled = next; });
    if (!next) updateFieldAvailability();
    el.file.disabled = next;
    el.secondFile.disabled = next;
    el.signatureFile.disabled = next;
    el.signatureUpload.disabled = next;
    el.signatureClear.disabled = next;
    el.run.textContent = next ? 'Working…' : config.runLabel;
    syncRun();
  }

  function syncRun() {
    var ready = !!state.primary && (!config.secondInput || !!state.second);
    el.run.disabled = state.busy || !ready;
    el.download.disabled = state.busy || !state.result || !state.result.blob;
    el.copy.disabled = state.busy || !state.report;
  }

  function emptyResult() {
    var empty = document.createElement('p');
    empty.className = 'empty-muted';
    empty.textContent = 'Your preview and result will appear here.';
    return empty;
  }

  function resetMeta() {
    state.result = null;
    state.report = '';
    el.pages.textContent = '—';
    el.size.textContent = '—';
    el.copy.hidden = true;
    syncRun();
  }

  function resetResult() {
    resetMeta();
    setError('');
    setHint(state.primary ? 'Ready to run' : 'Waiting for input');
    el.result.replaceChildren(state.previewNode || emptyResult());
  }

  function publish(blob, name, pageCount, summary, extra) {
    state.result = { blob: blob, name: name };
    state.report = '';
    el.pages.textContent = pageCount === null ? 'Report' : String(pageCount) + (pageCount === 1 ? ' page' : ' pages');
    el.size.textContent = CT.fmtBytes(blob.size);
    el.copy.hidden = true;
    setHint(summary || 'Ready to download');
    var box = document.createElement('div');
    var title = document.createElement('b');
    title.textContent = summary || 'Result ready';
    var detail = document.createElement('p');
    detail.className = 'field-hint';
    detail.textContent = name + ' · ' + CT.fmtBytes(blob.size);
    box.appendChild(title);
    box.appendChild(detail);
    if (extra) box.appendChild(extra);
    el.result.replaceChildren(box);
    syncRun();
    CT.toast(summary || 'Result ready');
  }

  function publishReport(text, pageCount, summary, table) {
    state.result = null;
    state.report = text;
    el.pages.textContent = pageCount + (pageCount === 1 ? ' page inspected' : ' pages inspected');
    el.size.textContent = 'No file created';
    el.copy.hidden = false;
    setHint(summary || 'Report ready to copy');
    el.result.replaceChildren(table);
    syncRun();
    CT.toast(summary || 'Report ready');
  }

  function describeError(error) {
    var message = error && error.message ? error.message : String(error || 'Unknown error');
    message = String(message).trim().replace(/[.!?]+$/, '');
    var name = error && error.name ? error.name : '';
    if (/password|encrypt/i.test(name + ' ' + message)) return 'the PDF is password protected; unlock it in a reader first';
    if (/invalid pdf|no pdf header|parse|header|corrupt|xref|stream/i.test(message)) return 'the file is not a readable PDF (' + message + ')';
    if (/winansi|cannot encode|failed to encode|encoding|unicode|character/i.test(message)) return 'the text contains characters the built-in PDF font cannot encode; use standard Latin characters';
    if (/memory|allocation|canvas|maximum/i.test(message)) return 'the browser ran out of working memory; use fewer pages, a lower resolution or a smaller file';
    return message;
  }

  function fileStem(name) {
    return String(name || 'document').replace(/\.pdf$/i, '').replace(/[^a-z0-9._-]+/gi, '-').replace(/^-+|-+$/g, '') || 'document';
  }

  function outputName(suffix) {
    return fileStem(state.primary.file.name) + '-' + suffix;
  }

  function pageUserUnit(page) {
    var unit = page.node.lookupMaybe(lib.PDFName.of('UserUnit'));
    var value = unit && typeof unit.asNumber === 'function' ? unit.asNumber() : 1;
    return Number.isFinite(value) && value > 0 ? value : 1;
  }

  function pageGeometry(page) {
    var crop = page.getCropBox();
    var rotation = ((page.getRotation().angle % 360) + 360) % 360;
    var unit = pageUserUnit(page);
    var width = crop.width * unit;
    var height = crop.height * unit;
    return {
      crop: crop,
      rotation: rotation,
      unit: unit,
      width: width,
      height: height,
      visibleWidth: rotation % 180 === 90 ? height : width,
      visibleHeight: rotation % 180 === 90 ? width : height
    };
  }

  function visualToPagePoint(page, x, y) {
    var geometry = pageGeometry(page);
    var unit = geometry.unit;
    var left = geometry.crop.x;
    var right = geometry.crop.x + geometry.crop.width;
    var bottom = geometry.crop.y;
    var top = geometry.crop.y + geometry.crop.height;
    if (geometry.rotation === 90) return { x: right - y / unit, y: bottom + x / unit };
    if (geometry.rotation === 180) return { x: right - x / unit, y: top - y / unit };
    if (geometry.rotation === 270) return { x: bottom + y / unit, y: top - x / unit };
    return { x: left + x / unit, y: bottom + y / unit };
  }

  function rotatedBounds(width, height, angle) {
    var radians = angle * Math.PI / 180;
    var cosine = Math.cos(radians);
    var sine = Math.sin(radians);
    var points = [[0, 0], [width, 0], [0, height], [width, height]].map(function (point) {
      return [point[0] * cosine - point[1] * sine, point[0] * sine + point[1] * cosine];
    });
    var minX = Math.min.apply(null, points.map(function (point) { return point[0]; }));
    var maxX = Math.max.apply(null, points.map(function (point) { return point[0]; }));
    var minY = Math.min.apply(null, points.map(function (point) { return point[1]; }));
    var maxY = Math.max.apply(null, points.map(function (point) { return point[1]; }));
    return { minX: minX, minY: minY, width: maxX - minX, height: maxY - minY };
  }

  function visibleTextWidth(page, font, text, size) {
    return font.widthOfTextAtSize(text, size / pageGeometry(page).unit) * pageGeometry(page).unit;
  }

  function drawVisibleText(page, text, x, y, options) {
    var geometry = pageGeometry(page);
    var visualRotation = options.visualRotation || 0;
    var width = visibleTextWidth(page, options.font, text, options.size);
    var height = options.font.heightAtSize(options.size / geometry.unit) * geometry.unit;
    var bounds = rotatedBounds(width, height, visualRotation);
    var origin = visualToPagePoint(page, x - bounds.minX, y - bounds.minY);
    page.drawText(text, {
      x: origin.x,
      y: origin.y,
      size: options.size / geometry.unit,
      font: options.font,
      color: options.color,
      opacity: options.opacity,
      rotate: lib.degrees(visualRotation + geometry.rotation)
    });
    return { width: bounds.width, height: bounds.height };
  }

  function drawVisibleImage(page, image, x, y, width, height, options) {
    var geometry = pageGeometry(page);
    var visualRotation = options && options.visualRotation || 0;
    var bounds = rotatedBounds(width, height, visualRotation);
    var origin = visualToPagePoint(page, x - bounds.minX, y - bounds.minY);
    page.drawImage(image, {
      x: origin.x,
      y: origin.y,
      width: width / geometry.unit,
      height: height / geometry.unit,
      opacity: options && options.opacity !== undefined ? options.opacity : 1,
      rotate: lib.degrees(visualRotation + geometry.rotation)
    });
  }

  function drawVisibleEmbeddedPage(page, embeddedPage, x, y, width, height, options) {
    var geometry = pageGeometry(page);
    var visualRotation = options && options.visualRotation || 0;
    var bounds = rotatedBounds(width, height, visualRotation);
    var origin = visualToPagePoint(page, x - bounds.minX, y - bounds.minY);
    page.drawPage(embeddedPage, {
      x: origin.x,
      y: origin.y,
      width: width / geometry.unit,
      height: height / geometry.unit,
      opacity: options && options.opacity !== undefined ? options.opacity : 1,
      rotate: lib.degrees(visualRotation + geometry.rotation)
    });
  }

  function embedVisiblePage(out, page) {
    var crop = page.getCropBox();
    return out.embedPage(page, {
      left: crop.x,
      bottom: crop.y,
      right: crop.x + crop.width,
      top: crop.y + crop.height
    }).then(function (embedded) {
      return { embedded: embedded, geometry: pageGeometry(page) };
    });
  }

  function drawEmbeddedVisiblePage(page, embeddedPage, x, y, width, height, stretch) {
    var geometry = embeddedPage.geometry;
    var quarterTurn = geometry.rotation % 180 === 90;
    var scale = Math.min(width / geometry.visibleWidth, height / geometry.visibleHeight);
    var scaleX = scale;
    var scaleY = scale;
    if (stretch) {
      scaleX = (quarterTurn ? height : width) / (embeddedPage.embedded.width * geometry.unit);
      scaleY = (quarterTurn ? width : height) / (embeddedPage.embedded.height * geometry.unit);
    }
    var embeddedWidth = embeddedPage.embedded.width * geometry.unit * scaleX;
    var embeddedHeight = embeddedPage.embedded.height * geometry.unit * scaleY;
    var drawnWidth = quarterTurn ? embeddedHeight : embeddedWidth;
    var drawnHeight = quarterTurn ? embeddedWidth : embeddedHeight;
    drawVisibleEmbeddedPage(page, embeddedPage.embedded, x + (width - drawnWidth) / 2, y + (height - drawnHeight) / 2, embeddedWidth, embeddedHeight, {
      visualRotation: -geometry.rotation
    });
  }

  function readBytes(file) {
    if (file.arrayBuffer) return file.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(new Error('The file could not be read from disk.')); };
      reader.readAsArrayBuffer(file);
    });
  }

  function loadPdfLib(bytes) {
    return lib.PDFDocument.load(bytes, { ignoreEncryption: false, updateMetadata: false, throwOnInvalidObject: false });
  }

  function destroyRecord(record) {
    if (!record) return;
    if (record.loadingTask && record.loadingTask.destroy) {
      record.loadingTask.destroy().catch(function () {});
    }
  }

  function getPdfJs(record) {
    if (record.pdfDoc) return Promise.resolve(record.pdfDoc);
    if (!pdfjs) return Promise.reject(new Error('The PDF rendering library is unavailable.'));
    try {
      var copy = new Uint8Array(record.bytes);
      record.loadingTask = pdfjs.getDocument({ data: copy, isEvalSupported: false, useSystemFonts: true });
      return record.loadingTask.promise.then(function (doc) {
        record.pdfDoc = doc;
        return doc;
      });
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function validatePdfFile(file) {
    if (!file || (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf')) throw new Error('Choose a PDF file.');
    if (file.size > MAX_FILE_BYTES) throw new Error('This file is larger than 250 MB. Split it into smaller PDFs before using a browser tool.');
    if (!file.size) throw new Error('The selected file is empty.');
  }

  function loadFile(file, slot) {
    try {
      validatePdfFile(file);
    } catch (error) {
      setError(describeError(error) + '.');
      return;
    }
    var token = ++state.loadToken;
    state.previewToken++;
    state.previewNode = null;
    el.result.replaceChildren(emptyResult());
    setError('');
    resetResult();
    if (slot === 'primary') {
      destroyRecord(state.primary);
      state.primary = null;
      state.second = null;
      state.selected.clear();
      state.order = [];
      if (fields.range) fields.range.value = '';
      if (fields.order) fields.order.value = '';
      if (config.secondInput) {
        destroyRecord(state.second);
        el.secondName.textContent = 'No second file chosen';
      }
    } else {
      destroyRecord(state.second);
      state.second = null;
    }
    var nameEl = slot === 'primary' ? el.fileName : el.secondName;
    nameEl.textContent = file.name + ' · reading…';
    setBusy(true);
    setHint('Reading ' + file.name);
    showProgress(6, 'Opening PDF locally');
    readBytes(file).then(function (buffer) {
      var bytes = new Uint8Array(buffer);
      var header = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(1024, bytes.length)));
      if (header.indexOf('%PDF-') === -1) throw new Error('The file does not contain a valid PDF header.');
      if (token !== state.loadToken) return null;
      var record = { file: file, bytes: bytes, doc: null, pdfDoc: null, loadingTask: null, count: 0 };
      var opened = needsPdfLib ? loadPdfLib(bytes).then(function (doc) {
        record.doc = doc;
        record.count = doc.getPageCount();
      }) : getPdfJs(record).then(function (doc) {
        record.count = doc.numPages;
      });
      return opened.then(function () {
        if (token !== state.loadToken) return null;
        if (!record.count) throw new Error('The PDF has no pages.');
        state[slot] = record;
        if (slot === 'primary') {
          if (record.doc) state.order = record.doc.getPageIndices();
          nameEl.textContent = file.name + ' · ' + record.count + (record.count === 1 ? ' page' : ' pages') + ' · ' + CT.fmtBytes(file.size);
          el.result.replaceChildren(emptyResult());
          if (config.preview && needsPdfJs) return renderInputPreview(record);
        } else {
          nameEl.textContent = file.name + ' · ' + record.count + (record.count === 1 ? ' page' : ' pages') + ' · ' + CT.fmtBytes(file.size);
        }
        return null;
      });
    }).then(function () {
      if (token !== state.loadToken) return;
      showProgress(100, 'Ready');
      setHint('Ready to run');
      syncRun();
    }).catch(function (error) {
      if (token !== state.loadToken) return;
      state[slot] = null;
      nameEl.textContent = file.name + ' · could not open';
      setError('Could not open ' + file.name + ': ' + describeError(error) + '.');
      setHint('Failed to open PDF');
      el.result.replaceChildren(emptyResult());
    }).then(function () {
      if (token !== state.loadToken) return;
      hideProgress();
      setBusy(false);
    });
  }

  function parseRangeSequence(text, pageCount) {
    var tokens = String(text || '').split(',').map(function (part) { return part.trim(); });
    var pages = [];
    var invalid = [];
    tokens.forEach(function (token) {
      if (!token) return;
      var match = token.match(/^(\d+)\s*(?:[-\u2013]\s*(\d+))?$/);
      if (!match) {
        invalid.push(token + ' is not a page number or range');
        return;
      }
      var from = Number(match[1]);
      var to = match[2] ? Number(match[2]) : from;
      if (from < 1 || to < 1 || from > pageCount || to > pageCount) {
        invalid.push(token + ' is outside this ' + pageCount + '-page document');
        return;
      }
      var step = from <= to ? 1 : -1;
      for (var page = from; ; page += step) {
        pages.push(page - 1);
        if (page === to) break;
      }
    });
    if (invalid.length) throw new Error('Invalid page selection: ' + invalid.join('; ') + '.');
    return pages;
  }

  function parseRanges(text, pageCount) {
    return Array.from(new Set(parseRangeSequence(text, pageCount)));
  }

  function selectedIndices(record, emptyMeansAll) {
    var text = String(value('range') || '').trim();
    var indices = text ? parseRanges(text, record.count) : (emptyMeansAll === false ? [] : Array.from({ length: record.count }, function (_, index) { return index; }));
    return indices;
  }

  function parseExactOrder(text, pageCount) {
    var order = parseRangeSequence(text, pageCount);
    if (order.length !== pageCount || new Set(order).size !== pageCount) {
      throw new Error('The page order must contain every page from 1 to ' + pageCount + ' exactly once.');
    }
    return order;
  }

  function freshDocument(record) {
    return loadPdfLib(new Uint8Array(record.bytes));
  }

  function pdfBlob(bytes) {
    return new Blob([bytes], { type: 'application/pdf' });
  }

  function saveDocument(doc) {
    return doc.save({ useObjectStreams: true, updateMetadata: false });
  }

  function yieldUI() {
    return new Promise(function (resolve) { setTimeout(resolve, 0); });
  }

  function canvasBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error('The browser could not encode the page image. Try a lower resolution.'));
      }, type || 'image/png', quality);
    });
  }

  function signatureCanvasBlob() {
    var source = el.signatureCanvas;
    var context = source.getContext('2d', { willReadFrequently: true });
    var pixels = context.getImageData(0, 0, source.width, source.height).data;
    var left = source.width;
    var top = source.height;
    var right = 0;
    var bottom = 0;
    for (var y = 0; y < source.height; y++) {
      for (var x = 0; x < source.width; x++) {
        if (pixels[(y * source.width + x) * 4 + 3] === 0) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x + 1);
        bottom = Math.max(bottom, y + 1);
      }
    }
    if (right <= left || bottom <= top) return Promise.reject(new Error('Draw a signature or upload a PNG/JPG first.'));
    var trimmed = document.createElement('canvas');
    trimmed.width = right - left;
    trimmed.height = bottom - top;
    trimmed.getContext('2d').drawImage(source, left, top, trimmed.width, trimmed.height, 0, 0, trimmed.width, trimmed.height);
    return canvasBlob(trimmed, 'image/png');
  }

  var renderFrameDepth = 0;
  var renderFrameTimers = new Map();
  var renderFrameId = 0;
  var nativeRequestFrame = null;
  var nativeCancelFrame = null;

  function retainRenderFrames() {
    if (renderFrameDepth++ === 0) {
      nativeRequestFrame = window.requestAnimationFrame;
      nativeCancelFrame = window.cancelAnimationFrame;
      window.requestAnimationFrame = function (callback) {
        if (document.visibilityState !== 'hidden') return nativeRequestFrame.call(window, callback);
        var id = --renderFrameId;
        renderFrameTimers.set(id, window.setTimeout(function () {
          renderFrameTimers.delete(id);
          callback(performance.now());
        }, 0));
        return id;
      };
      window.cancelAnimationFrame = function (id) {
        if (!renderFrameTimers.has(id)) return nativeCancelFrame.call(window, id);
        window.clearTimeout(renderFrameTimers.get(id));
        renderFrameTimers.delete(id);
      };
    }
  }

  function releaseRenderFrames() {
    renderFrameDepth--;
    if (renderFrameDepth) return;
    window.requestAnimationFrame = nativeRequestFrame;
    window.cancelAnimationFrame = nativeCancelFrame;
    renderFrameTimers.forEach(function (timer) { window.clearTimeout(timer); });
    renderFrameTimers.clear();
    nativeRequestFrame = null;
    nativeCancelFrame = null;
  }

  function renderConnectedCanvas(page, context, viewport) {
    var canvas = context.canvas;
    var host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-100000px;top:0;pointer-events:none;contain:layout style;';
    host.appendChild(canvas);
    document.body.appendChild(host);
    retainRenderFrames();
    var rendering;
    try {
      rendering = page.render({ canvasContext: context, viewport: viewport }).promise;
    } catch (error) {
      host.remove();
      releaseRenderFrames();
      throw error;
    }
    return rendering.then(function () {
      host.remove();
      releaseRenderFrames();
    }, function (error) {
      host.remove();
      releaseRenderFrames();
      throw error;
    });
  }

  function renderPage(record, pageNumber, scale, maxWidth) {
    return getPdfJs(record).then(function (pdfDoc) {
      return pdfDoc.getPage(pageNumber);
    }).then(function (page) {
      var base = page.getViewport({ scale: 1 });
      var actualScale = scale;
      if (maxWidth && base.width * actualScale > maxWidth) actualScale = maxWidth / base.width;
      var viewport = page.getViewport({ scale: actualScale });
      if (viewport.width * viewport.height > 40000000) throw new Error('This page is too large to render safely in this tab. Choose a lower resolution or split the PDF.');
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.ceil(viewport.width));
      canvas.height = Math.max(1, Math.ceil(viewport.height));
      var context = canvas.getContext('2d', { willReadFrequently: true });
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      return renderConnectedCanvas(page, context, viewport).then(function () { return canvas; });
    });
  }

  function renderInputPreview(record) {
    var previewToken = ++state.previewToken;
    var wrapper = document.createElement('div');
    var count = Math.min(record.count, MAX_PREVIEW_PAGES);
    var note = document.createElement('p');
    note.className = 'field-hint';
    note.textContent = record.count > count
      ? 'Showing the first ' + count + ' pages. Use the page order or range field to include the remaining pages.'
      : record.count + (record.count === 1 ? ' page ready.' : ' pages ready.');
    wrapper.appendChild(note);

    if (config.preview === 'delete') {
      var tools = document.createElement('div');
      tools.className = 'pdf-preview-tools';
      var all = document.createElement('button');
      all.type = 'button';
      all.className = 'btn btn-sm';
      all.textContent = 'Select all shown';
      var none = document.createElement('button');
      none.type = 'button';
      none.className = 'btn btn-ghost btn-sm';
      none.textContent = 'Clear selection';
      tools.appendChild(all);
      tools.appendChild(none);
      wrapper.appendChild(tools);
      all.addEventListener('click', function () {
        if (state.busy) return;
        for (var i = 0; i < Math.min(record.count, MAX_PREVIEW_PAGES); i++) state.selected.add(i);
        if (fields.range) fields.range.value = Array.from(state.selected).sort(function (a, b) { return a - b; }).map(function (page) { return page + 1; }).join(',');
        Array.prototype.forEach.call(grid.querySelectorAll('input[type="checkbox"]'), function (checkbox, position) {
          checkbox.checked = state.selected.has(position);
          checkbox.closest('.pdf-page-card').classList.add('selected');
        });
        resetResult();
      });
      none.addEventListener('click', function () {
        if (state.busy) return;
        state.selected.clear();
        if (fields.range) fields.range.value = '';
        Array.prototype.forEach.call(grid.querySelectorAll('input[type="checkbox"]'), function (checkbox) {
          checkbox.checked = false;
          checkbox.closest('.pdf-page-card').classList.remove('selected');
        });
        resetResult();
      });
    } else if (config.preview === 'reorder' && fields.order) {
      var orderHint = document.createElement('p');
      orderHint.className = 'field-hint';
      orderHint.textContent = 'Drag cards or use the arrows. The exact order field accepts every page, including pages not shown here.';
      wrapper.appendChild(orderHint);
    }

    var grid = document.createElement('div');
    grid.className = 'pdf-page-grid';
    wrapper.appendChild(grid);
    state.previewNode = wrapper;
    el.result.replaceChildren(wrapper);

    var chain = Promise.resolve();
    for (var index = 0; index < count; index++) {
      (function (pageIndex) {
        chain = chain.then(function () {
          if (previewToken !== state.previewToken || state.primary !== record) return null;
          return renderPage(record, pageIndex + 1, 0.3, 210).then(function (canvas) {
            if (previewToken !== state.previewToken || state.primary !== record) return null;
            if (config.preview === 'delete') return addDeleteCard(grid, canvas, pageIndex, record);
            return addOrderCard(grid, canvas, pageIndex, record);
          }).then(function () {
            if (previewToken !== state.previewToken || state.primary !== record) return null;
            showProgress(12 + Math.round((pageIndex / Math.max(count, 1)) * 76), 'Rendering page previews ' + (pageIndex + 1) + ' of ' + count);
            return yieldUI();
          });
        });
      })(index);
    }
    return chain;
  }

  function addDeleteCard(grid, canvas, pageIndex, record) {
    if (state.primary !== record) return;
    var card = document.createElement('div');
    card.className = 'pdf-page-card';
    var image = document.createElement('img');
    image.src = canvas.toDataURL('image/jpeg', 0.76);
    image.alt = 'Page ' + (pageIndex + 1) + ' preview';
    var label = document.createElement('label');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = state.selected.has(pageIndex);
    var text = document.createElement('span');
    text.textContent = 'Page ' + (pageIndex + 1);
    label.appendChild(checkbox);
    label.appendChild(text);
    checkbox.addEventListener('change', function () {
      if (state.busy || state.primary !== record) return;
      if (checkbox.checked) state.selected.add(pageIndex);
      else state.selected.delete(pageIndex);
      card.classList.toggle('selected', checkbox.checked);
      var pages = Array.from(state.selected).sort(function (a, b) { return a - b; }).map(function (page) { return page + 1; });
      if (fields.range) fields.range.value = pages.join(',');
      resetResult();
    });
    card.appendChild(image);
    card.appendChild(label);
    grid.appendChild(card);
  }

  function addOrderCard(grid, canvas, pageIndex, record) {
    if (state.primary !== record) return;
    var orderPosition = state.order.indexOf(pageIndex);
    var card = document.createElement('div');
    card.className = 'pdf-page-card';
    card.draggable = true;
    card.dataset.position = String(orderPosition);
    var image = document.createElement('img');
    image.src = canvas.toDataURL('image/jpeg', 0.76);
    image.alt = 'Original page ' + (pageIndex + 1);
    var label = document.createElement('span');
    label.textContent = 'Page ' + (pageIndex + 1);
    var actions = document.createElement('div');
    actions.className = 'pdf-order-actions';
    var up = document.createElement('button');
    up.type = 'button';
    up.className = 'btn btn-ghost btn-sm';
    var upGlyph = document.createElement('span');
    upGlyph.setAttribute('aria-hidden', 'true');
    upGlyph.textContent = '←';
    up.appendChild(upGlyph);
    up.setAttribute('aria-label', 'Move page ' + (pageIndex + 1) + ' earlier');
    up.disabled = orderPosition === 0;
    var down = document.createElement('button');
    down.type = 'button';
    down.className = 'btn btn-ghost btn-sm';
    var downGlyph = document.createElement('span');
    downGlyph.setAttribute('aria-hidden', 'true');
    downGlyph.textContent = '→';
    down.appendChild(downGlyph);
    down.setAttribute('aria-label', 'Move page ' + (pageIndex + 1) + ' later');
    down.disabled = orderPosition === Math.min(record.count, MAX_PREVIEW_PAGES) - 1;
    up.addEventListener('click', function () { moveOrder(orderPosition, -1, record); });
    down.addEventListener('click', function () { moveOrder(orderPosition, 1, record); });
    card.addEventListener('dragstart', function (event) {
      if (state.busy || state.primary !== record) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData('text/plain', String(orderPosition));
      event.dataTransfer.effectAllowed = 'move';
      card.classList.add('dragging');
    });
    card.addEventListener('dragend', function () { card.classList.remove('dragging'); });
    card.addEventListener('dragover', function (event) { event.preventDefault(); });
    card.addEventListener('drop', function (event) {
      event.preventDefault();
      var from = Number(event.dataTransfer.getData('text/plain'));
      if (Number.isInteger(from)) moveOrder(from, orderPosition - from, record);
    });
    actions.appendChild(up);
    actions.appendChild(down);
    card.appendChild(image);
    card.appendChild(label);
    card.appendChild(actions);
    grid.appendChild(card);
  }

  function moveOrder(from, delta, record) {
    if (state.busy || state.primary !== record) return;
    var to = from + delta;
    if (from < 0 || to < 0 || from >= state.order.length || to >= state.order.length || from === to) return;
    var moved = state.order.splice(from, 1)[0];
    state.order.splice(to, 0, moved);
    if (fields.order) fields.order.value = state.order.map(function (page) { return page + 1; }).join(',');
    setBusy(true);
    setHint('Updating page previews');
    return renderInputPreview(record).then(function () {
      hideProgress();
      setHint('Ready to run');
      setBusy(false);
    }).catch(function (error) {
      hideProgress();
      setError(describeError(error) + '.');
      setBusy(false);
    });
  }

  function setupSignature() {
    var canvas = el.signatureCanvas;
    var context = canvas.getContext('2d');
    context.lineWidth = 5;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = '#0f172a';

    function point(event) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.addEventListener('pointerdown', function (event) {
      if (state.busy) return;
      event.preventDefault();
      canvas.setPointerCapture(event.pointerId);
      state.drawing = true;
      state.signatureToken++;
      var p = point(event);
      context.beginPath();
      context.moveTo(p.x, p.y);
      context.lineTo(p.x + 0.1, p.y + 0.1);
      context.stroke();
      state.signatureDirty = true;
      el.signatureHint.textContent = 'Signature captured locally. Place it on the selected pages.';
      resetResult();
    });
    canvas.addEventListener('pointermove', function (event) {
      if (!state.drawing || state.busy) return;
      event.preventDefault();
      var p = point(event);
      context.lineTo(p.x, p.y);
      context.stroke();
    });
    canvas.addEventListener('pointerup', function (event) {
      state.drawing = false;
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointercancel', function () { state.drawing = false; });
    el.signatureClear.addEventListener('click', function () {
      if (state.busy) return;
      state.signatureToken++;
      context.clearRect(0, 0, canvas.width, canvas.height);
      state.signatureDirty = false;
      el.signatureHint.textContent = 'Draw with a mouse, pen or finger. A transparent PNG is created locally.';
      resetResult();
    });
    el.signatureUpload.addEventListener('click', function () { if (!state.busy) el.signatureFile.click(); });
    el.signatureFile.addEventListener('change', function () {
      var file = el.signatureFile.files[0];
      el.signatureFile.value = '';
      if (!file || state.busy) return;
      if (!/\.(png|jpe?g)$/i.test(file.name) && file.type !== 'image/png' && file.type !== 'image/jpeg') {
        setError('Choose a PNG or JPG signature image.');
        return;
      }
      if (file.size > MAX_SIGNATURE_BYTES) {
        setError('Signature images must be 20 MB or smaller.');
        return;
      }
      var token = ++state.signatureToken;
      var url = URL.createObjectURL(file);
      var image = new Image();
      image.onload = function () {
        URL.revokeObjectURL(url);
        if (token !== state.signatureToken || state.busy) return;
        if (!image.naturalWidth || !image.naturalHeight) {
          setError('The signature image has no readable dimensions.');
          return;
        }
        context.clearRect(0, 0, canvas.width, canvas.height);
        var scale = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
        var width = image.naturalWidth * scale;
        var height = image.naturalHeight * scale;
        context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        state.signatureDirty = true;
        el.signatureHint.textContent = file.name + ' loaded locally. Place it on the selected pages.';
        resetResult();
      };
      image.onerror = function () {
        URL.revokeObjectURL(url);
        if (token !== state.signatureToken || state.busy) return;
        setError('The signature image could not be decoded. Try a PNG or JPG file.');
      };
      image.src = url;
    });
  }

  function runTask(stage, task) {
    if (state.busy) return Promise.resolve();
    setError('');
    resetResult();
    setBusy(true);
    setHint(stage);
    showProgress(4, stage);
    return Promise.resolve().then(task).then(function () {
      showProgress(100, 'Done');
      setHint('Ready');
    }).catch(function (error) {
      resetMeta();
      setError('Could not ' + stage.toLowerCase() + ': ' + describeError(error) + '.');
      setHint('Failed');
      el.result.replaceChildren(state.previewNode || emptyResult());
    }).then(function () {
      hideProgress();
      setBusy(false);
    });
  }

  function runOperation() {
    if (state.busy || !state.primary) return;
    var slug = document.body.getAttribute('data-page') || '';
    var path = window.location.pathname;
    var match = path.match(/^\/([^/]+)\//);
    var operation = match ? match[1] : '';
    var tasks = {
      'pdf-delete-pages': function () { return runTask('Delete pages', deletePages); },
      'pdf-page-numbers': function () { return runTask('Add page numbers', addPageNumbers); },
      'pdf-metadata-viewer': function () { return runTask('Read metadata', viewMetadata); },
      'pdf-metadata-cleaner': function () { return runTask('Clean metadata', cleanMetadata); },
      'pdf-page-size-inspector': function () { return runTask('Inspect page sizes', inspectPageSizes); },
      'pdf-to-zip': function () { return runTask('Create image ZIP', createImageZip); },
      'pdf-reorder-pages': function () { return runTask('Reorder pages', reorderPages); },
      'pdf-watermark': function () { return runTask('Add watermark', addWatermark); },
      'pdf-resize-pages': function () { return runTask('Resize pages', resizePages); },
      'pdf-crop-pages': function () { return runTask('Crop pages', cropPages); },
      'pdf-contact-sheet': function () { return runTask('Create contact sheet', createContactSheet); },
      'pdf-compare': function () { return runTask('Compare PDFs', comparePdfs); },
      'pdf-add-signature': function () { return runTask('Place signature', addSignature); },
      'pdf-grayscale': function () { return runTask('Convert to grayscale', convertGrayscale); },
      'pdf-header-footer': function () { return runTask('Add header and footer', addHeaderFooter); },
      'pdf-background': function () { return runTask('Add background', addBackground); }
    };
    if (tasks[operation]) tasks[operation]();
  }

  function deletePages() {
    var record = state.primary;
    var text = String(value('range') || '').trim();
    var remove = text ? parseRanges(text, record.count) : Array.from(state.selected);
    if (!remove.length) throw new Error('Select at least one page to delete.');
    if (remove.length === record.count) throw new Error('A PDF must keep at least one page. Remove fewer pages.');
    var removeSet = new Set(remove);
    var keep = record.doc.getPageIndices().filter(function (index) { return !removeSet.has(index); });
    return Promise.all([freshDocument(record), lib.PDFDocument.create()]).then(function (documents) {
      var source = documents[0];
      var out = documents[1];
      showProgress(35, 'Copying ' + keep.length + ' kept pages');
      return out.copyPages(source, keep).then(function (pages) {
        pages.forEach(function (page) { out.addPage(page); });
        showProgress(88, 'Writing the PDF');
        return saveDocument(out);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('pages-removed.pdf'), keep.length, 'Deleted ' + remove.length + (remove.length === 1 ? ' page' : ' pages'));
    });
  }

  function standardFont(doc, name) {
    var fonts = {
      Helvetica: lib.StandardFonts.Helvetica,
      HelveticaBold: lib.StandardFonts.HelveticaBold,
      TimesRoman: lib.StandardFonts.TimesRoman,
      TimesRomanBold: lib.StandardFonts.TimesRomanBold,
      Courier: lib.StandardFonts.Courier,
      CourierBold: lib.StandardFonts.CourierBold
    };
    if (!fonts[name]) throw new Error('Choose a supported built-in font.');
    return doc.embedFont(fonts[name]);
  }

  function safePdfText(font, text) {
    var source = String(text);
    try {
      font.encodeText(source);
      return source;
    } catch (error) {
      var safe = '';
      for (var character of source) {
        try {
          font.encodeText(character);
          safe += character;
        } catch (characterError) {
          safe += '?';
        }
      }
      return safe || '(unnamed file)';
    }
  }

  function cleanSingleLine(text, label) {
    var result = String(text || '').replace(/[\r\n]+/g, ' ');
    if (!result.trim()) throw new Error(label + ' cannot be empty.');
    return result;
  }

  function rgb(hex) {
    var match = String(hex || '').match(/^#([0-9a-f]{6})$/i);
    if (!match) throw new Error('Choose a valid six-digit colour.');
    var number = parseInt(match[1], 16);
    return lib.rgb(((number >> 16) & 255) / 255, ((number >> 8) & 255) / 255, (number & 255) / 255);
  }

  function addPageNumbers() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to number.');
    var start = integerValue('start', 0, 1000000);
    var prefix = String(value('prefix') || '');
    var suffix = String(value('suffix') || '');
    var position = value('position');
    var fontSize = numberValue('fontSize', 6, 72);
    var color = rgb(value('color'));
    return freshDocument(record).then(function (doc) {
      return standardFont(doc, value('font')).then(function (font) {
        font.encodeText(prefix + suffix + '0123456789');
        indices.forEach(function (index, orderIndex) {
          var page = doc.getPage(index);
          var geometry = pageGeometry(page);
          var text = prefix + (start + orderIndex) + suffix;
          font.encodeText(text);
          var size = Math.min(fontSize, geometry.visibleHeight * 0.8);
          var textWidth = visibleTextWidth(page, font, text, size);
          var margin = Math.min(Math.max(18, size * 1.5), geometry.visibleWidth / 4, geometry.visibleHeight / 4);
          var maxWidth = Math.max(12, geometry.visibleWidth - margin * 2);
          if (textWidth > maxWidth) {
            size *= maxWidth / textWidth;
            textWidth = visibleTextWidth(page, font, text, size);
          }
          var top = position.indexOf('top-') === 0;
          var right = position.indexOf('-right') !== -1;
          var left = position.indexOf('-left') !== -1;
          var x = right ? geometry.visibleWidth - margin - textWidth : left ? margin : Math.max(margin, (geometry.visibleWidth - textWidth) / 2);
          var y = top ? Math.max(margin, geometry.visibleHeight - margin - size) : margin;
          drawVisibleText(page, text, x, y, { font: font, size: size, color: color });
        });
        showProgress(88, 'Writing the PDF');
        return saveDocument(doc);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('numbered.pdf'), record.count, 'Added numbers to ' + indices.length + (indices.length === 1 ? ' page' : 'pages'));
    });
  }

  function formatDate(date) {
    if (!date || Number.isNaN(date.getTime())) return '(not set)';
    return date.toISOString();
  }

  function makeTable(headers, rows) {
    var table = document.createElement('table');
    var thead = document.createElement('thead');
    var headRow = document.createElement('tr');
    headers.forEach(function (header) {
      var th = document.createElement('th');
      th.textContent = header;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    var tbody = document.createElement('tbody');
    rows.forEach(function (row) {
      var tr = document.createElement('tr');
      row.forEach(function (cell) {
        var td = document.createElement('td');
        td.textContent = String(cell);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    return table;
  }

  function readXmpMetadata(doc) {
    var metadataRef = doc.catalog.get(lib.PDFName.of('Metadata'));
    if (!metadataRef) return {};
    var stream = metadataRef instanceof lib.PDFRef ? doc.context.lookup(metadataRef) : metadataRef;
    if (!stream || typeof stream.getContents !== 'function') return {};
    var xml = new TextDecoder('utf-8').decode(stream.getContents()).replace(/^\uFEFF/, '');
    var parsed = new DOMParser().parseFromString(xml, 'application/xml');
    if (parsed.getElementsByTagName('parsererror').length) return { error: 'The XMP packet is not valid XML.' };
    function read(namespace, localName) {
      var elements = parsed.getElementsByTagNameNS(namespace, localName);
      if (!elements.length) return '';
      return Array.from(elements).map(function (element) {
        return Array.from(element.children).filter(function (child) {
          return child.namespaceURI === 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
        }).map(function (child) { return child.textContent.trim(); }).filter(Boolean).join(', ') || element.textContent.trim();
      }).filter(Boolean).join(', ');
    }
    var dc = 'http://purl.org/dc/elements/1.1/';
    var pdf = 'http://ns.adobe.com/pdf/1.3/';
    var xmp = 'http://ns.adobe.com/xap/1.0/';
    var values = {
      title: read(dc, 'title'),
      creator: read(dc, 'creator'),
      description: read(dc, 'description'),
      subject: read(dc, 'subject'),
      keywords: read(pdf, 'Keywords'),
      creatorTool: read(xmp, 'CreatorTool'),
      producer: read(pdf, 'Producer'),
      createDate: read(xmp, 'CreateDate'),
      modifyDate: read(xmp, 'ModifyDate'),
      metadataDate: read(xmp, 'MetadataDate')
    };
    Object.keys(values).forEach(function (key) { if (!values[key]) delete values[key]; });
    return values;
  }

  function viewMetadata() {
    var record = state.primary;
    return Promise.resolve().then(function () {
      var doc = record.doc;
      var rows = [
        ['File name', record.file.name],
        ['File size', CT.fmtBytes(record.file.size)],
        ['Pages', doc.getPageCount()],
        ['Title', doc.getTitle() || '(not set)'],
        ['Author', doc.getAuthor() || '(not set)'],
        ['Subject', doc.getSubject() || '(not set)'],
        ['Keywords', doc.getKeywords() || '(not set)'],
        ['Creator', doc.getCreator() || '(not set)'],
        ['Producer', doc.getProducer() || '(not set)'],
        ['Creation date', formatDate(doc.getCreationDate())],
        ['Modification date', formatDate(doc.getModificationDate())]
      ];
      var xmp = readXmpMetadata(doc);
      if (xmp.error) rows.push(['XMP status', xmp.error]);
      var xmpLabels = {
        title: 'XMP title',
        creator: 'XMP creator',
        description: 'XMP description',
        subject: 'XMP subject',
        keywords: 'XMP keywords',
        creatorTool: 'XMP creator tool',
        producer: 'XMP producer',
        createDate: 'XMP create date',
        modifyDate: 'XMP modify date',
        metadataDate: 'XMP metadata date'
      };
      Object.keys(xmpLabels).forEach(function (key) {
        if (xmp[key]) rows.push([xmpLabels[key], xmp[key]]);
      });
      var text = rows.map(function (row) { return row[0] + ': ' + row[1]; }).join('\n');
      publishReport(text, doc.getPageCount(), 'Metadata read locally', makeTable(['Property', 'Value'], rows));
    });
  }

  function cleanMetadata() {
    var record = state.primary;
    return freshDocument(record).then(function (doc) {
      var info = doc.getInfoDict();
      info.keys().forEach(function (key) { info.delete(key); });
      var metadataName = lib.PDFName.of('Metadata');
      var metadataRef = doc.catalog.get(metadataName);
      if (metadataRef instanceof lib.PDFRef) doc.context.delete(metadataRef);
      doc.catalog.delete(metadataName);
      showProgress(88, 'Writing the cleaned PDF');
      return saveDocument(doc);
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('metadata-cleaned.pdf'), record.count, 'Document information metadata cleared');
    });
  }

  function boxText(box) {
    return Number(box.width).toFixed(2) + ' × ' + Number(box.height).toFixed(2) + ' pt';
  }

  function inspectPageSizes() {
    var record = state.primary;
    return Promise.resolve().then(function () {
      var rows = [];
      var lines = [];
      record.doc.getPages().forEach(function (page, index) {
        var geometry = pageGeometry(page);
        var width = geometry.visibleWidth;
        var height = geometry.visibleHeight;
        var media = page.getMediaBox();
        var crop = page.getCropBox();
        var row = [
          index + 1,
          width.toFixed(2) + ' × ' + height.toFixed(2) + ' pt',
          (width / 72).toFixed(2) + ' × ' + (height / 72).toFixed(2) + ' in',
          (width * 25.4 / 72).toFixed(1) + ' × ' + (height * 25.4 / 72).toFixed(1) + ' mm',
          geometry.rotation + '°',
          geometry.unit,
          boxText(media),
          boxText(crop)
        ];
        rows.push(row);
        lines.push('Page ' + (index + 1) + ': visible ' + row[1] + '; ' + row[2] + '; ' + row[3] + '; rotation ' + row[4] + '; user unit ' + row[5] + '; media ' + row[6] + '; crop ' + row[7]);
      });
      publishReport(lines.join('\n'), rows.length, 'Page measurements inspected', makeTable(['Page', 'Visible (pt)', 'Visible (in)', 'Visible (mm)', 'Rotation', 'User unit', 'Media box', 'Crop box'], rows));
    });
  }

  function createImageZip() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to export.');
    if (indices.length > MAX_ZIP_PAGES) throw new Error('This export exceeds the 300-page browser safety limit. Export smaller page ranges.');
    var dpi = integerValue('dpi', 72, 600);
    var format = value('format');
    var quality = numberValue('quality', 0.5, 1);
    var extension = format === 'jpeg' ? 'jpg' : 'png';
    return getPdfJs(record).then(function (pdfDoc) {
      var totalPixels = 0;
      return Promise.all(indices.map(function (index) {
        return pdfDoc.getPage(index + 1).then(function (page) {
          var viewport = page.getViewport({ scale: dpi / 72 });
          var pixels = Math.ceil(viewport.width) * Math.ceil(viewport.height);
          if (pixels > 40000000) throw new Error('Page ' + (index + 1) + ' is too large to render safely at this resolution. Choose a lower DPI or split the PDF.');
          totalPixels += pixels;
          if (totalPixels > MAX_ZIP_TOTAL_PIXELS) throw new Error('This export exceeds the 64-million-pixel browser safety limit. Choose a lower DPI or export fewer pages.');
        });
      }));
    }).then(function () {
      var zip = new JSZip();
      var totalBytes = 0;
      var chain = Promise.resolve();
      indices.forEach(function (index, position) {
        chain = chain.then(function () {
          showProgress(10 + Math.round((position / indices.length) * 70), 'Rendering page ' + (index + 1) + ' of ' + record.count);
          return renderPage(record, index + 1, dpi / 72).then(function (canvas) {
            return canvasBlob(canvas, format === 'jpeg' ? 'image/jpeg' : 'image/png', quality);
          }).then(function (blob) {
            totalBytes += blob.size;
            if (totalBytes > MAX_ZIP_TOTAL_BYTES) throw new Error('The encoded images exceed the 256 MB browser safety limit. Choose JPEG, lower DPI or export fewer pages.');
            zip.file('page-' + String(index + 1).padStart(4, '0') + '.' + extension, blob);
            return yieldUI();
          });
        });
      });
      return chain.then(function () {
        showProgress(86, 'Packing image files');
        return zip.generateAsync({ type: 'blob', compression: 'STORE' }, function (metadata) {
          showProgress(86 + Math.round(metadata.percent * 0.13), 'Packing ZIP ' + Math.round(metadata.percent) + '%');
        });
      });
    }).then(function (blob) {
      publish(blob, outputName('pages.zip'), indices.length, 'Exported ' + indices.length + (indices.length === 1 ? ' page' : ' pages') + ' as ' + extension.toUpperCase());
    });
  }

  function reorderPages() {
    var record = state.primary;
    var text = String(value('order') || '').trim();
    var order = text ? parseExactOrder(text, record.count) : state.order.slice();
    if (order.length !== record.count) throw new Error('The page order is incomplete. Reload the PDF.');
    return Promise.all([freshDocument(record), lib.PDFDocument.create()]).then(function (documents) {
      var source = documents[0];
      var out = documents[1];
      showProgress(35, 'Copying pages in the new order');
      return out.copyPages(source, order).then(function (pages) {
        pages.forEach(function (page) { out.addPage(page); });
        showProgress(88, 'Writing the PDF');
        return saveDocument(out);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('reordered.pdf'), order.length, 'Saved a new order for ' + order.length + (order.length === 1 ? ' page' : ' pages'));
    });
  }

  function addWatermark() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to mark.');
    var text = cleanSingleLine(value('text'), 'Watermark text');
    if (text.length > 100) throw new Error('Watermark text must be 100 characters or fewer.');
    var opacity = numberValue('opacity', 0.05, 1);
    var fontSize = numberValue('fontSize', 8, 160);
    var rotation = numberValue('rotation', -180, 180);
    var position = value('position');
    var color = rgb(value('color'));
    return freshDocument(record).then(function (doc) {
      return standardFont(doc, value('font')).then(function (font) {
        font.encodeText(text);
        indices.forEach(function (index) {
          var page = doc.getPage(index);
          var geometry = pageGeometry(page);
          var size = fontSize;
          var rotate = position === 'diagonal' ? rotation : 0;
          var textWidth = visibleTextWidth(page, font, text, size);
          var edge = Math.min(24, geometry.visibleWidth / 4, geometry.visibleHeight / 4);
          var maxWidth = Math.max(12, geometry.visibleWidth - edge * 2);
          var maxHeight = Math.max(12, geometry.visibleHeight - edge * 2);
          if (textWidth > maxWidth) {
            size *= maxWidth / textWidth;
            textWidth = visibleTextWidth(page, font, text, size);
          }
          var textHeight = font.heightAtSize(size / geometry.unit) * geometry.unit;
          var bounds = rotatedBounds(textWidth, textHeight, rotate);
          var fit = Math.min(1, maxWidth / bounds.width, maxHeight / bounds.height);
          if (fit < 1) {
            size *= fit;
            textWidth = visibleTextWidth(page, font, text, size);
            textHeight = font.heightAtSize(size / geometry.unit) * geometry.unit;
            bounds = rotatedBounds(textWidth, textHeight, rotate);
          }
          var x = (geometry.visibleWidth - bounds.width) / 2;
          var y = (geometry.visibleHeight - bounds.height) / 2;
          if (position === 'top') y = Math.max(edge, geometry.visibleHeight - edge - bounds.height);
          if (position === 'bottom') y = edge;
          drawVisibleText(page, text, x, y, { font: font, size: size, color: color, opacity: opacity, visualRotation: rotate });
        });
        showProgress(88, 'Writing the PDF');
        return saveDocument(doc);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('watermarked.pdf'), record.count, 'Watermarked ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }

  function pageDimensions(preset) {
    var sizes = {
      a4: [595.28, 841.89],
      letter: [612, 792],
      legal: [612, 1008],
      a5: [419.53, 595.28]
    };
    if (preset === 'custom') return [numberValue('customWidth', 36, 5000), numberValue('customHeight', 36, 5000)];
    if (!sizes[preset]) throw new Error('Choose a supported page size.');
    return sizes[preset];
  }

  function resizePages() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to resize.');
    var dimensions = pageDimensions(value('preset'));
    var scaleMode = value('scaleMode');
    var margin = numberValue('margin', 0, 500);
    if (dimensions[0] <= margin * 2 || dimensions[1] <= margin * 2) throw new Error('The margin leaves no usable page area. Reduce the margin.');
    return freshDocument(record).then(function (source) {
      var outPromise = lib.PDFDocument.create();
      var chain = outPromise;
      indices.forEach(function (index, position) {
        chain = chain.then(function (out) {
          showProgress(15 + Math.round((position / indices.length) * 68), 'Resizing page ' + (index + 1));
          return embedVisiblePage(out, source.getPage(index)).then(function (embeddedPage) {
            var page = out.addPage(dimensions);
            var availableWidth = dimensions[0] - margin * 2;
            var availableHeight = dimensions[1] - margin * 2;
            var scaleX = availableWidth / embeddedPage.geometry.visibleWidth;
            var scaleY = availableHeight / embeddedPage.geometry.visibleHeight;
            var stretch = scaleMode === 'stretch';
            var width = embeddedPage.geometry.visibleWidth * (stretch ? scaleX : Math.min(scaleX, scaleY));
            var height = embeddedPage.geometry.visibleHeight * (stretch ? scaleY : Math.min(scaleX, scaleY));
            drawEmbeddedVisiblePage(page, embeddedPage, margin + (availableWidth - width) / 2, margin + (availableHeight - height) / 2, width, height, stretch);
            return out;
          });
        });
      });
      return chain.then(function (out) {
        showProgress(88, 'Writing the PDF');
        return saveDocument(out);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('resized.pdf'), indices.length, 'Resized ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }

  function cropPages() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to crop.');
    var top = numberValue('top', 0, 2000);
    var right = numberValue('right', 0, 2000);
    var bottom = numberValue('bottom', 0, 2000);
    var left = numberValue('left', 0, 2000);
    return freshDocument(record).then(function (doc) {
      indices.forEach(function (index) {
        var page = doc.getPage(index);
        var geometry = pageGeometry(page);
        var width = geometry.visibleWidth - left - right;
        var height = geometry.visibleHeight - top - bottom;
        if (width < 18 || height < 18) throw new Error('The crop margins remove too much of page ' + (index + 1) + '.');
        var corners = [
          visualToPagePoint(page, left, bottom),
          visualToPagePoint(page, left + width, bottom),
          visualToPagePoint(page, left, bottom + height),
          visualToPagePoint(page, left + width, bottom + height)
        ];
        var minX = Math.min.apply(null, corners.map(function (point) { return point.x; }));
        var maxX = Math.max.apply(null, corners.map(function (point) { return point.x; }));
        var minY = Math.min.apply(null, corners.map(function (point) { return point.y; }));
        var maxY = Math.max.apply(null, corners.map(function (point) { return point.y; }));
        page.setCropBox(minX, minY, maxX - minX, maxY - minY);
        page.setMediaBox(minX, minY, maxX - minX, maxY - minY);
      });
      showProgress(88, 'Writing the PDF');
      return saveDocument(doc);
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('cropped.pdf'), record.count, 'Cropped ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }

  function contactSheetDimensions(key) {
    var sizes = {
      a4: [595.28, 841.89],
      letter: [612, 792],
      'a4-landscape': [841.89, 595.28]
    };
    if (!sizes[key]) throw new Error('Choose a supported sheet size.');
    return sizes[key];
  }

  function createContactSheet() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page for the contact sheet.');
    var dimensions = contactSheetDimensions(value('pageSize'));
    var columns = integerValue('columns', 1, 6);
    var margin = numberValue('margin', 12, 120);
    var gap = numberValue('gap', 4, 80);
    var labels = value('showLabels');
    var labelHeight = labels ? 20 : 0;
    var cellWidth = (dimensions[0] - margin * 2 - gap * (columns - 1)) / columns;
    var cellHeight = cellWidth * 1.32 + labelHeight;
    var rows = Math.floor((dimensions[1] - margin * 2 + gap) / (cellHeight + gap));
    if (cellWidth < 30 || rows < 1) throw new Error('These columns and margins leave too little room on the sheet.');
    var perSheet = columns * rows;
    var sheetCount = Math.ceil(indices.length / perSheet);
    return getPdfJs(record).then(function () { return lib.PDFDocument.create(); }).then(function (out) {
      return standardFont(out, 'Helvetica').then(function (font) {
        var chain = Promise.resolve();
        indices.forEach(function (index, position) {
          chain = chain.then(function () {
            var sheetIndex = Math.floor(position / perSheet);
            var cell = position % perSheet;
            var row = Math.floor(cell / columns);
            var column = cell % columns;
            var pageNumber = sheetIndex + 1;
            var page = out.getPageCount() < pageNumber ? out.addPage(dimensions) : out.getPage(pageNumber - 1);
            showProgress(8 + Math.round((position / indices.length) * 78), 'Placing page ' + (index + 1) + ' on sheet ' + pageNumber);
            return renderPage(record, index + 1, 1, 700).then(function (canvas) {
              return canvasBlob(canvas, 'image/jpeg', 0.86);
            }).then(function (blob) {
              return blob.arrayBuffer();
            }).then(function (bytes) {
              return out.embedJpg(bytes);
            }).then(function (image) {
              var availableWidth = cellWidth - 8;
              var availableHeight = cellHeight - labelHeight - 8;
              var scale = Math.min(availableWidth / image.width, availableHeight / image.height);
              var width = image.width * scale;
              var height = image.height * scale;
              var x = margin + column * (cellWidth + gap) + (cellWidth - width) / 2;
              var y = dimensions[1] - margin - row * (cellHeight + gap) - cellHeight + labelHeight + (availableHeight - height) / 2;
              page.drawImage(image, { x: x, y: y, width: width, height: height });
              if (labels) {
                var label = 'Page ' + (index + 1);
                var size = 10;
                var textWidth = font.widthOfTextAtSize(label, size);
                page.drawText(label, { x: margin + column * (cellWidth + gap) + (cellWidth - textWidth) / 2, y: dimensions[1] - margin - row * (cellHeight + gap) - 15, size: size, font: font, color: lib.rgb(0.29, 0.37, 0.46) });
              }
              return yieldUI();
            });
          });
        });
        return chain.then(function () {
          showProgress(88, 'Writing the contact sheet');
          return saveDocument(out);
        });
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('contact-sheet.pdf'), sheetCount, 'Created ' + sheetCount + (sheetCount === 1 ? ' contact sheet' : ' contact sheets'));
    });
  }

  function missingPageCanvas(width, height, label) {
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#475569';
    context.font = '20px sans-serif';
    context.textAlign = 'center';
    context.fillText(label, width / 2, height / 2);
    return canvas;
  }

  function comparePdfs() {
    var first = state.primary;
    var second = state.second;
    var threshold = integerValue('threshold', 1, 255);
    var pageCount = Math.max(first.count, second.count);
    var changed = [];
    var geometryChanges = [];
    var previews = [];
    return Promise.all([getPdfJs(first), getPdfJs(second), lib.PDFDocument.create()]).then(function (results) {
      var out = results[2];
      return standardFont(out, 'Helvetica').then(function (font) {
        var summaryPage = out.addPage([595.28, 841.89]);
        var chain = Promise.resolve();
        for (var index = 0; index < pageCount; index++) {
          (function (pageIndex) {
            chain = chain.then(function () {
              showProgress(5 + Math.round((pageIndex / pageCount) * 83), 'Comparing page ' + (pageIndex + 1) + ' of ' + pageCount);
              var firstPage = pageIndex < first.count ? first.pdfDoc.getPage(pageIndex + 1) : Promise.resolve(null);
              var secondPage = pageIndex < second.count ? second.pdfDoc.getPage(pageIndex + 1) : Promise.resolve(null);
              return Promise.all([firstPage, secondPage]).then(function (pages) {
                var firstViewport = pages[0] ? pages[0].getViewport({ scale: 1 }) : { width: 612, height: 792 };
                var secondViewport = pages[1] ? pages[1].getViewport({ scale: 1 }) : { width: 612, height: 792 };
                var geometryChanged = !pages[0] || !pages[1] || Math.abs(firstViewport.width - secondViewport.width) > 0.01 || Math.abs(firstViewport.height - secondViewport.height) > 0.01;
                if (geometryChanged) geometryChanges.push(pageIndex + 1);
                var maxBase = Math.max(firstViewport.width, secondViewport.width, firstViewport.height, secondViewport.height);
                var scale = Math.min(1, 900 / maxBase);
                var width = Math.ceil(Math.max(firstViewport.width, secondViewport.width) * scale);
                var height = Math.ceil(Math.max(firstViewport.height, secondViewport.height) * scale);
                function draw(sourcePage, viewport) {
                  var canvas = document.createElement('canvas');
                  canvas.width = width;
                  canvas.height = height;
                  var context = canvas.getContext('2d', { willReadFrequently: true });
                  context.fillStyle = '#ffffff';
                  context.fillRect(0, 0, width, height);
                  if (!sourcePage) {
                    context.fillStyle = '#64748b';
                    context.font = '18px sans-serif';
                    context.textAlign = 'center';
                    context.fillText('Page missing', width / 2, height / 2);
                    return Promise.resolve(canvas);
                  }
                  var scaled = sourcePage.getViewport({ scale: scale });
                  return renderConnectedCanvas(sourcePage, context, scaled).then(function () { return canvas; });
                }
                return Promise.all([draw(pages[0], firstViewport), draw(pages[1], secondViewport)]).then(function (canvases) {
                  var contextA = canvases[0].getContext('2d', { willReadFrequently: true });
                  var contextB = canvases[1].getContext('2d', { willReadFrequently: true });
                  var dataA = contextA.getImageData(0, 0, width, height).data;
                  var dataB = contextB.getImageData(0, 0, width, height).data;
                  var diffCanvas = document.createElement('canvas');
                  diffCanvas.width = width;
                  diffCanvas.height = height;
                  var diffContext = diffCanvas.getContext('2d');
                  var diff = diffContext.createImageData(width, height);
                  var changedPixels = 0;
                  for (var pixel = 0; pixel < dataA.length; pixel += 4) {
                    var difference = Math.max(Math.abs(dataA[pixel] - dataB[pixel]), Math.abs(dataA[pixel + 1] - dataB[pixel + 1]), Math.abs(dataA[pixel + 2] - dataB[pixel + 2]));
                    if (difference > threshold) {
                      changedPixels++;
                      diff.data[pixel] = 220;
                      diff.data[pixel + 1] = 38;
                      diff.data[pixel + 2] = 38;
                    } else {
                      var gray = Math.round((dataA[pixel] + dataA[pixel + 1] + dataA[pixel + 2]) / 3);
                      diff.data[pixel] = Math.min(255, gray + 35);
                      diff.data[pixel + 1] = Math.min(255, gray + 35);
                      diff.data[pixel + 2] = Math.min(255, gray + 35);
                    }
                    diff.data[pixel + 3] = 255;
                  }
                  diffContext.putImageData(diff, 0, 0);
                  var percent = changedPixels / (width * height) * 100;
                  var pageChanged = changedPixels > 0 || geometryChanged;
                  if (pageChanged) {
                    var reason = !pages[0] ? 'Page missing from original' : !pages[1] ? 'Page missing from revised' : geometryChanged ? 'Page size changed' : percent.toFixed(2) + '% pixels changed';
                    changed.push(pageIndex + 1);
                    if (previews.length < 8) previews.push({ page: pageIndex + 1, percent: percent, reason: reason, url: diffCanvas.toDataURL('image/jpeg', 0.82) });
                    return Promise.all([canvasBlob(canvases[0], 'image/jpeg', 0.85), canvasBlob(canvases[1], 'image/jpeg', 0.85), canvasBlob(diffCanvas, 'image/jpeg', 0.85)]).then(function (blobs) {
                      return Promise.all(blobs.map(function (blob) { return blob.arrayBuffer(); }));
                    }).then(function (buffers) {
                      return Promise.all([out.embedJpg(buffers[0]), out.embedJpg(buffers[1]), out.embedJpg(buffers[2])]);
                    }).then(function (images) {
                      var page = out.addPage([841.89, 595.28]);
                      var title = 'Page ' + (pageIndex + 1) + ' · ' + reason;
                      page.drawText(title, { x: 28, y: 552, size: 15, font: font });
                      var panelWidth = 250;
                      var panelHeight = 390;
                      images.forEach(function (image, imageIndex) {
                        var scaleFit = Math.min(panelWidth / image.width, panelHeight / image.height);
                        var drawWidth = image.width * scaleFit;
                        var drawHeight = image.height * scaleFit;
                        var x = 28 + imageIndex * 272 + (panelWidth - drawWidth) / 2;
                        page.drawImage(image, { x: x, y: 70 + (panelHeight - drawHeight) / 2, width: drawWidth, height: drawHeight });
                      });
                      page.drawText('Original', { x: 28, y: 44, size: 11, font: font });
                      page.drawText('Revised', { x: 300, y: 44, size: 11, font: font });
                      page.drawText('Visual differences', { x: 572, y: 44, size: 11, font: font });
                    });
                  }
                  return null;
                }).then(function () { return yieldUI(); });
              });
            });
          })(index);
        }
        return chain.then(function () {
          var lines = [
            'Visual PDF comparison',
            'Original: ' + first.file.name,
            'Revised: ' + second.file.name,
            'Original pages: ' + first.count,
            'Revised pages: ' + second.count,
            'Threshold: ' + threshold,
            'Changed pages: ' + (changed.length ? changed.join(', ') : 'none'),
            'Page size or count changes: ' + (geometryChanges.length ? geometryChanges.join(', ') : 'none')
          ];
          lines.forEach(function (line, lineIndex) {
            summaryPage.drawText(safePdfText(font, line), { x: 42, y: 770 - lineIndex * 30, size: lineIndex === 0 ? 20 : 12, font: font });
          });
          showProgress(92, 'Writing the comparison report');
          return saveDocument(out);
        }).then(function (bytes) {
          var extra = document.createElement('div');
          var chips = document.createElement('div');
          chips.className = 'pdf-diff-summary';
          [first.count + ' original pages', second.count + ' revised pages', changed.length + ' changed pages', 'threshold ' + threshold].forEach(function (text) {
            var chip = document.createElement('span');
            chip.className = 'utility-chip';
            chip.textContent = text;
            chips.appendChild(chip);
          });
          extra.appendChild(chips);
          if (!previews.length) {
            var same = document.createElement('p');
            same.className = 'field-hint';
            same.textContent = 'No visual or page-size differences were found at this threshold.';
            extra.appendChild(same);
          } else {
            var grid = document.createElement('div');
            grid.className = 'pdf-diff-grid';
            previews.forEach(function (preview) {
              var card = document.createElement('div');
              card.className = 'pdf-diff-card';
              var title = document.createElement('b');
              title.textContent = 'Page ' + preview.page;
              var image = document.createElement('img');
              image.src = preview.url;
              image.alt = 'Visual differences on page ' + preview.page;
              var detail = document.createElement('small');
              detail.textContent = preview.reason;
              card.appendChild(title);
              card.appendChild(image);
              card.appendChild(detail);
              grid.appendChild(card);
            });
            extra.appendChild(grid);
          }
          publish(pdfBlob(bytes), outputName('visual-compare.pdf'), changed.length + 1, changed.length ? 'Found visual or page-size changes on ' + changed.length + (changed.length === 1 ? ' page' : ' pages') : 'No visual or page-size differences found', extra);
        });
      });
    });
  }

  function addSignature() {
    var record = state.primary;
    if (!state.signatureDirty) throw new Error('Draw a signature or upload a PNG/JPG first.');
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to sign.');
    var widthPercent = numberValue('widthPercent', 5, 70);
    var position = value('position');
    var opacity = numberValue('opacity', 0.1, 1);
    var margin = numberValue('margin', 0, 300);
    return signatureCanvasBlob().then(function (blob) {
      return blob.arrayBuffer();
    }).then(function (bytes) {
      return freshDocument(record).then(function (doc) {
        return doc.embedPng(bytes).then(function (image) {
          indices.forEach(function (index) {
            var page = doc.getPage(index);
            var geometry = pageGeometry(page);
            var width = geometry.visibleWidth * widthPercent / 100;
            var height = width * image.height / image.width;
            var maxHeight = geometry.visibleHeight * 0.35;
            if (height > maxHeight) {
              height = maxHeight;
              width = height * image.width / image.height;
            }
            var edgeMargin = Math.min(margin, geometry.visibleWidth / 4, geometry.visibleHeight / 4);
            var x = edgeMargin;
            var y = edgeMargin;
            if (position === 'bottom-right') x = geometry.visibleWidth - edgeMargin - width;
            if (position === 'bottom-center') x = (geometry.visibleWidth - width) / 2;
            if (position === 'bottom-left') x = edgeMargin;
            if (position === 'top-right') {
              x = geometry.visibleWidth - edgeMargin - width;
              y = geometry.visibleHeight - edgeMargin - height;
            }
            if (position === 'center') {
              x = (geometry.visibleWidth - width) / 2;
              y = (geometry.visibleHeight - height) / 2;
            }
            drawVisibleImage(page, image, x, y, width, height, { opacity: opacity });
          });
          showProgress(88, 'Writing the PDF');
          return saveDocument(doc);
        });
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('signed.pdf'), record.count, 'Placed the signature on ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }

  function convertGrayscale() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to convert.');
    var dpi = integerValue('dpi', 50, 600);
    var mode = value('mode');
    var threshold = integerValue('threshold', 1, 254);
    var pdfDoc;
    return getPdfJs(record).then(function (doc) {
      pdfDoc = doc;
      return lib.PDFDocument.create();
    }).then(function (out) {
      var chain = Promise.resolve();
      indices.forEach(function (index, position) {
        chain = chain.then(function () {
          showProgress(8 + Math.round((position / indices.length) * 78), 'Converting page ' + (index + 1));
          return pdfDoc.getPage(index + 1).then(function (sourcePage) {
            var viewport = sourcePage.getViewport({ scale: 1 });
            var page = out.addPage([viewport.width, viewport.height]);
            return renderPage(record, index + 1, dpi / 72).then(function (canvas) {
              var context = canvas.getContext('2d', { willReadFrequently: true });
              var imageData = context.getImageData(0, 0, canvas.width, canvas.height);
              var data = imageData.data;
              for (var pixel = 0; pixel < data.length; pixel += 4) {
                var gray = Math.round(data[pixel] * 0.2126 + data[pixel + 1] * 0.7152 + data[pixel + 2] * 0.0722);
                if (mode === 'blackwhite') gray = gray >= threshold ? 255 : 0;
                data[pixel] = gray;
                data[pixel + 1] = gray;
                data[pixel + 2] = gray;
              }
              context.putImageData(imageData, 0, 0);
              return canvasBlob(canvas, mode === 'blackwhite' ? 'image/png' : 'image/jpeg', 0.9);
            }).then(function (blob) {
              return blob.arrayBuffer();
            }).then(function (bytes) {
              var embed = mode === 'blackwhite' ? out.embedPng(bytes) : out.embedJpg(bytes);
              return embed.then(function (image) {
                page.drawImage(image, { x: 0, y: 0, width: viewport.width, height: viewport.height });
                return yieldUI();
              });
            });
          });
        });
      });
      return chain.then(function () {
        showProgress(88, 'Writing the image-based PDF');
        return saveDocument(out);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName(mode === 'blackwhite' ? 'black-white.pdf' : 'grayscale.pdf'), indices.length, 'Converted ' + indices.length + (indices.length === 1 ? ' page' : ' pages') + ' to ' + (mode === 'blackwhite' ? 'black and white' : 'grayscale'));
    });
  }

  function addHeaderFooter() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to update.');
    var header = String(value('headerText') || '').replace(/[\r\n]+/g, ' ');
    var footer = String(value('footerText') || '').replace(/[\r\n]+/g, ' ');
    var numbers = value('showPageNumbers');
    if (!header.trim() && !footer.trim() && !numbers) throw new Error('Enter a header, a footer or turn on page numbers.');
    var format = value('numberFormat');
    var fontSize = numberValue('fontSize', 6, 36);
    var margin = numberValue('margin', 6, 250);
    var color = rgb(value('color'));
    return freshDocument(record).then(function (doc) {
      return standardFont(doc, 'Helvetica').then(function (font) {
        font.encodeText(header + footer + 'Page of 0123456789');
        indices.forEach(function (index, orderIndex) {
          var page = doc.getPage(index);
          var geometry = pageGeometry(page);
          var number = orderIndex + 1;
          var numberText = format === 'number' ? String(number) : format === 'page' ? 'Page ' + number : 'Page ' + number + ' of ' + indices.length;
          var footerLine = [footer.trim(), numbers ? numberText : ''].filter(Boolean).join(' | ');
          var edge = Math.min(margin, geometry.visibleWidth / 4, geometry.visibleHeight / 4);
          var lineSize = Math.min(fontSize, geometry.visibleHeight * 0.8);
          var drawLine = function (text, y) {
            if (!text) return;
            font.encodeText(text);
            var size = lineSize;
            var textWidth = visibleTextWidth(page, font, text, size);
            var maxWidth = Math.max(12, geometry.visibleWidth - edge * 2);
            if (textWidth > maxWidth) size *= maxWidth / textWidth;
            drawVisibleText(page, text, (geometry.visibleWidth - visibleTextWidth(page, font, text, size)) / 2, Math.max(0, Math.min(y, geometry.visibleHeight - size)), { font: font, size: size, color: color });
          };
          drawLine(header, Math.max(0, geometry.visibleHeight - edge - lineSize));
          drawLine(footerLine, edge);
        });
        showProgress(88, 'Writing the PDF');
        return saveDocument(doc);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('header-footer.pdf'), record.count, 'Updated headers and footers on ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }

  function addBackground() {
    var record = state.primary;
    var indices = selectedIndices(record, true);
    if (!indices.length) throw new Error('Select at least one page to update.');
    var color = rgb(value('color'));
    var mode = value('mode');
    var border = numberValue('border', 0, 300);
    return freshDocument(record).then(function (source) {
      var chain = lib.PDFDocument.create();
      indices.forEach(function (index, position) {
        chain = chain.then(function (out) {
          showProgress(12 + Math.round((position / indices.length) * 70), 'Painting background on page ' + (index + 1));
          return embedVisiblePage(out, source.getPage(index)).then(function (embeddedPage) {
            var expand = mode === 'expand';
            var visibleWidth = embeddedPage.geometry.visibleWidth;
            var visibleHeight = embeddedPage.geometry.visibleHeight;
            var pageWidth = expand ? visibleWidth + border * 2 : visibleWidth;
            var pageHeight = expand ? visibleHeight + border * 2 : visibleHeight;
            if (pageWidth <= border * 2 || pageHeight <= border * 2) throw new Error('The margin leaves no visible page area. Reduce it.');
            var page = out.addPage([pageWidth, pageHeight]);
            page.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: color });
            var contentWidth = expand ? visibleWidth : pageWidth - border * 2;
            var contentHeight = expand ? visibleHeight : pageHeight - border * 2;
            drawEmbeddedVisiblePage(page, embeddedPage, (pageWidth - contentWidth) / 2, (pageHeight - contentHeight) / 2, contentWidth, contentHeight, false);
            return out;
          });
        });
      });
      return chain.then(function (out) {
        showProgress(88, 'Writing the PDF');
        return saveDocument(out);
      });
    }).then(function (bytes) {
      publish(pdfBlob(bytes), outputName('background.pdf'), indices.length, 'Added backgrounds to ' + indices.length + (indices.length === 1 ? ' page' : ' pages'));
    });
  }
})();
