import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tools = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/tools.json'), 'utf8')).tools;
const utilities = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/utilityTools.json'), 'utf8'));
const chemistryConfig = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/chemistryTools.json'), 'utf8'));
const physicsConfig = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/physicsTools.json'), 'utf8'));
const mathConfig = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/mathTools.json'), 'utf8'));
const pdfConfig = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/pdfTools.json'), 'utf8'));
const pdfSlugs = new Set(Object.keys(pdfConfig));
const chemistrySlugs = new Set(Object.keys(chemistryConfig));
const physicsSlugs = new Set(Object.keys(physicsConfig));
const mathSlugs = new Set(Object.keys(mathConfig));
const pdfAssets = process.argv.includes('--pdf-assets');
const chemistryAssets = process.argv.includes('--chemistry-assets');
const physicsAssets = process.argv.includes('--physics-assets');
const mathAssets = process.argv.includes('--math-assets');
const relatedPath = path.join(root, 'src/_data/relatedTools.json');
const related = JSON.parse(fs.readFileSync(relatedPath, 'utf8'));
const existingPrimary = new Set(Object.values(related).map((items) => items[0]?.href).filter(Boolean));
const missing = tools.filter((tool) => !existingPrimary.has(tool.url));
const forceAssets = process.argv.includes('--force-assets');
const assetTools = mathAssets ? tools.filter((tool) => mathSlugs.has(tool.slug)) : physicsAssets ? tools.filter((tool) => physicsSlugs.has(tool.slug)) : chemistryAssets ? tools.filter((tool) => chemistrySlugs.has(tool.slug)) : pdfAssets ? tools.filter((tool) => pdfSlugs.has(tool.slug)) : forceAssets ? tools.filter((tool) => Array.isArray(related[tool.slug])) : missing;

const palettes = {
  Tailwind: ['#0f172a', '#155e75', '#22d3ee', '#a78bfa'],
  Developer: ['#0f172a', '#1e3a8a', '#60a5fa', '#34d399'],
  Image: ['#111827', '#4c1d95', '#c084fc', '#fb7185'],
  Mail: ['#0f172a', '#164e63', '#22d3ee', '#fbbf24'],
  Text: ['#111827', '#3730a3', '#818cf8', '#f0abfc'],
  'Video & Audio': ['#0f172a', '#7f1d1d', '#fb7185', '#f59e0b'],
  Converters: ['#111827', '#065f46', '#34d399', '#fbbf24'],
  Chemistry: ['#052e2b', '#115e59', '#5eead4', '#fbbf24'],
  Physics: ['#111827', '#1e1b4b', '#818cf8', '#22d3ee'],
  Math: ['#0f172a', '#312e81', '#a5b4fc', '#fbbf24'],
  Misc: ['#0f172a', '#92400e', '#fbbf24', '#fb7185']
};

const externals = {
  Tailwind: [
    { name: 'Tailwind CSS gradient documentation', href: 'https://tailwindcss.com/docs/gradient-color', note: 'Official gradient utilities and syntax reference.' },
    { name: 'Tailwind CSS box shadow documentation', href: 'https://tailwindcss.com/docs/box-shadow', note: 'Official shadow utility reference.' },
    { name: 'Tailwind CSS grid documentation', href: 'https://tailwindcss.com/docs/grid-template-columns', note: 'Official grid template reference.' }
  ],
  Developer: [
    { name: 'MDN Web JavaScript reference', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', note: 'Browser APIs and JavaScript language reference.' },
    { name: 'JSON Schema specification', href: 'https://json-schema.org/', note: 'Formal schema vocabulary and validation guidance.' },
    { name: 'RFC 3339 date and time standard', href: 'https://www.rfc-editor.org/rfc/rfc3339', note: 'Canonical internet date and time format.' }
  ],
  Image: [
    { name: 'MDN Canvas API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API', note: 'Browser image drawing and pixel-processing reference.' },
    { name: 'W3C PNG specification', href: 'https://www.w3.org/TR/png-3/', note: 'Formal PNG format specification.' },
    { name: 'Google WebP documentation', href: 'https://developers.google.com/speed/webp', note: 'WebP format and browser support guidance.' }
  ],
  Mail: [
    { name: 'RFC 5322 message format', href: 'https://www.rfc-editor.org/rfc/rfc5322', note: 'Formal email message syntax reference.' },
    { name: 'MDN mailto URL reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/URL/mailto', note: 'Browser mailto URL behavior and parameters.' },
    { name: 'MDN FileReader API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/FileReader', note: 'Local file-reading API used by browser tools.' }
  ],
  Text: [
    { name: 'MDN Encoding API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Encoding_API', note: 'UTF-8 and text encoding reference.' },
    { name: 'Unicode standard', href: 'https://www.unicode.org/standard/standard.html', note: 'Character encoding and Unicode reference.' },
    { name: 'Markdown Guide', href: 'https://www.markdownguide.org/', note: 'Markdown syntax and formatting reference.' }
  ],
  'Video & Audio': [
    { name: 'MDN MediaRecorder API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder', note: 'Browser media recording reference.' },
    { name: 'MDN Web Audio API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API', note: 'Browser audio processing reference.' },
    { name: 'W3C Media Source Extensions', href: 'https://www.w3.org/TR/media-source/', note: 'Media playback and streaming reference.' }
  ],
  Converters: [
    { name: 'PDF reference architecture', href: 'https://www.adobe.com/devnet/acrobat/pdfs/pdf_reference_archives/PDFReference.pdf', note: 'Formal PDF format reference.' },
    { name: 'MDN FileReader API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/FileReader', note: 'Local browser file-reading reference.' },
    { name: 'RFC 4180 CSV format', href: 'https://www.rfc-editor.org/rfc/rfc4180', note: 'Common CSV interchange format reference.' }
  ],
  Chemistry: [
    { name: 'PubChem Periodic Table', href: 'https://pubchem.ncbi.nlm.nih.gov/periodic-table/', note: 'Element reference data from the U.S. National Library of Medicine.' },
    { name: 'NIST Chemistry WebBook', href: 'https://webbook.nist.gov/chemistry/', note: 'Thermochemical and physical-property reference data.' },
    { name: 'IUPAC Periodic Table of the Elements', href: 'https://iupac.org/what-we-do/periodic-table-of-elements/', note: 'Standard atomic weights and periodic-table reference.' }
  ],
  Physics: [
    { name: 'NIST SI Units reference', href: 'https://www.nist.gov/pml/owm/si-units', note: 'Official SI unit definitions and conversion guidance.' },
    { name: 'BIPM SI Brochure', href: 'https://www.bipm.org/en/publications/si-brochure', note: 'The international reference for the International System of Units.' },
    { name: 'OpenStax science textbooks', href: 'https://openstax.org/subjects/science', note: 'Open educational physics and mechanics textbooks.' }
  ],
  Math: [
    { name: 'Wolfram MathWorld', href: 'https://mathworld.wolfram.com/', note: 'Mathematics definitions, formulas and worked reference topics.' },
    { name: 'OpenStax math textbooks', href: 'https://openstax.org/subjects/math', note: 'Open educational textbooks for arithmetic, algebra and statistics.' },
    { name: 'NIST Digital Library of Mathematical Functions', href: 'https://dlmf.nist.gov/', note: 'Authoritative reference for mathematical functions, formulas and notation.' }
  ],
  Misc: [
    { name: 'RFC 5545 calendar format', href: 'https://www.rfc-editor.org/rfc/rfc5545', note: 'iCalendar data format reference.' },
    { name: 'MDN localStorage reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage', note: 'Browser local-storage behavior reference.' },
    { name: 'WAI-ARIA Authoring Practices', href: 'https://www.w3.org/WAI/ARIA/apg/', note: 'Accessible interaction-pattern guidance.' }
  ]
};

const pdfExternals = [
  { name: 'Adobe PDF reference architecture', href: 'https://www.adobe.com/devnet/acrobat/pdfs/pdf_reference_archives/PDFReference.pdf', note: 'Formal PDF objects, page boxes, rotation and rendering reference.' },
  { name: 'MDN Canvas API reference', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API', note: 'Browser rendering, image export and pixel-processing reference.' },
  { name: 'PDF.js documentation', href: 'https://mozilla.github.io/pdf.js/', note: 'PDF.js page rendering, viewport and worker guidance.' }
];

const pdfRelatedOrder = {
  'pdf-delete-pages': ['pdf-reorder-pages', 'pdf-crop-pages', 'pdf-page-numbers', 'pdf-contact-sheet'],
  'pdf-page-numbers': ['pdf-header-footer', 'pdf-watermark', 'pdf-page-size-inspector', 'pdf-crop-pages'],
  'pdf-metadata-viewer': ['pdf-metadata-cleaner', 'pdf-compare', 'pdf-page-size-inspector', 'pdf-tools'],
  'pdf-metadata-cleaner': ['pdf-metadata-viewer', 'pdf-compare', 'pdf-delete-pages', 'pdf-tools'],
  'pdf-page-size-inspector': ['pdf-resize-pages', 'pdf-crop-pages', 'pdf-background', 'pdf-contact-sheet'],
  'pdf-to-zip': ['pdf-to-images', 'image-converter', 'pdf-grayscale', 'pdf-contact-sheet'],
  'pdf-reorder-pages': ['pdf-delete-pages', 'pdf-contact-sheet', 'pdf-compare', 'pdf-page-numbers'],
  'pdf-watermark': ['pdf-header-footer', 'pdf-add-signature', 'pdf-background', 'pdf-page-numbers'],
  'pdf-resize-pages': ['pdf-page-size-inspector', 'pdf-crop-pages', 'pdf-background', 'pdf-contact-sheet'],
  'pdf-crop-pages': ['pdf-page-size-inspector', 'pdf-resize-pages', 'pdf-delete-pages', 'pdf-background'],
  'pdf-contact-sheet': ['pdf-reorder-pages', 'pdf-compare', 'pdf-to-zip', 'pdf-page-size-inspector'],
  'pdf-compare': ['pdf-page-size-inspector', 'pdf-metadata-viewer', 'pdf-reorder-pages', 'pdf-resize-pages'],
  'pdf-add-signature': ['pdf-watermark', 'pdf-header-footer', 'pdf-background', 'pdf-grayscale'],
  'pdf-grayscale': ['pdf-to-zip', 'image-converter', 'pdf-resize-pages', 'pdf-compare'],
  'pdf-header-footer': ['pdf-page-numbers', 'pdf-watermark', 'pdf-page-size-inspector', 'pdf-add-signature'],
  'pdf-background': ['pdf-watermark', 'pdf-resize-pages', 'pdf-crop-pages', 'pdf-add-signature']
};

const pdfExampleNotes = {
  'pdf-delete-pages': 'Remove pages 2 and 11; keep the remaining ten pages in order.',
  'pdf-page-numbers': 'Number pages 2-10 as Page 1 through Page 9 at bottom centre.',
  'pdf-metadata-viewer': 'Read document properties and XMP, then copy the local report.',
  'pdf-metadata-cleaner': 'Clear document properties and XMP while preserving visible pages.',
  'pdf-page-size-inspector': 'Report visible dimensions, rotation, boxes and unit conversions.',
  'pdf-to-zip': 'Render selected pages to PNG images and package them in one ZIP.',
  'pdf-reorder-pages': 'Use 1,3,2,4 to swap the middle two pages exactly once each.',
  'pdf-watermark': 'Place CONFIDENTIAL diagonally at low opacity across selected pages.',
  'pdf-resize-pages': 'Fit mixed source pages onto Letter while preserving proportions.',
  'pdf-crop-pages': 'Trim visible edges with separate top, right, bottom and left margins.',
  'pdf-contact-sheet': 'Arrange numbered thumbnails into a compact visual review sheet.',
  'pdf-compare': 'Mark changed pixels and any visible page-size difference for review.',
  'pdf-add-signature': 'Trim transparent space and place the ink at bottom right.',
  'pdf-grayscale': 'Render each page and rebuild it as a grayscale or thresholded image.',
  'pdf-header-footer': 'Centre a header and footer with Page X of N on selected pages.',
  'pdf-background': 'Expand with a border or fit the original content inside a margin.'
};

const escapeXml = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

const wrap = (value, maxChars, maxLines = 3) => {
  const words = String(value ?? '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= maxChars) line += ' ' + word;
    else {
      lines.push(line);
      line = word;
    }
    if (lines.length === maxLines - 1 && line.length > maxChars) break;
  }
  if (line && lines.length < maxLines) lines.push(line);
  const consumed = lines.join(' ').length;
  if (consumed < words.join(' ').length && lines.length) lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;:]?$/, '') + '…';
  return lines;
};

const textLines = (value, x, y, maxChars, maxLines, size, fill, anchor = 'start') => wrap(value, maxChars, maxLines)
  .map((line, index) => `<text x="${x}" y="${y + index * (size + 10)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${escapeXml(line)}</text>`)
  .join('');

const coverSvg = (tool, category) => {
  const [dark, mid, bright, accent] = palettes[category] || palettes.Misc;
  const titleSize = tool.name.length > 34 ? 54 : tool.name.length > 24 ? 64 : 74;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(tool.name)} guide</title>
  <desc id="desc">ReelFlow Toolkit guide cover for ${escapeXml(tool.name)}.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bright}"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="${accent}" stop-opacity=".8"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" rx="36" fill="url(#bg)"/>
  <circle cx="1040" cy="120" r="250" fill="url(#glow)"/>
  <circle cx="160" cy="590" r="230" fill="url(#glow)" opacity=".55"/>
  <path d="M850 80 L1120 350 L850 620 L580 350 Z" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/>
  <path d="M920 80 L1120 280 L920 480 L720 280 Z" fill="#ffffff" fill-opacity=".06" stroke="#ffffff" stroke-opacity=".18" stroke-width="2"/>
  <rect x="72" y="64" width="250" height="46" rx="23" fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".2"/>
  <text x="197" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#ffffff" letter-spacing="2">${escapeXml(category.toUpperCase())}</text>
  ${textLines(tool.name, 72, 250, 30, 3, titleSize, '#ffffff')}
  <text x="76" y="520" font-family="Arial, sans-serif" font-size="25" fill="#ffffff" fill-opacity=".78">A practical ReelFlow Toolkit guide</text>
  <text x="76" y="560" font-family="Arial, sans-serif" font-size="20" fill="#ffffff" fill-opacity=".58">Browser workflow · examples · limits · checklist</text>
</svg>`;
};

const workflowSvg = (tool, config, category) => {
  const [dark, mid, bright, accent] = palettes[category] || palettes.Misc;
  const input = config?.inputTitle || 'Your input';
  const output = config?.outputTitle || 'Your result';
  const resultKind = pdfConfig[tool.slug]?.resultKind;
  const nextStep = category === 'Chemistry' || category === 'Physics' || category === 'Math' ? 'copy or download the report' : resultKind === 'report' ? 'review and copy the report' : resultKind === 'zip' ? 'download the ZIP' : 'review and download the PDF';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(tool.name)} workflow</title>
  <desc id="desc">Input, browser processing and output workflow for ${escapeXml(tool.name)}.</desc>
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
  <rect width="1200" height="675" rx="32" fill="url(#bg)"/>
  <text x="70" y="82" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${bright}" letter-spacing="2">WORKFLOW</text>
  ${textLines(tool.name, 70, 145, 46, 2, 48, '#ffffff')}
  <g font-family="Arial, sans-serif">
    <rect x="70" y="270" width="300" height="190" rx="24" fill="#ffffff" fill-opacity=".08" stroke="#ffffff" stroke-opacity=".18"/>
    <rect x="450" y="270" width="300" height="190" rx="24" fill="${bright}" fill-opacity=".16" stroke="${bright}" stroke-opacity=".7"/>
    <rect x="830" y="270" width="300" height="190" rx="24" fill="#ffffff" fill-opacity=".08" stroke="#ffffff" stroke-opacity=".18"/>
    <text x="105" y="315" font-size="18" font-weight="700" fill="${accent}">01 · INPUT</text>
    ${textLines(input, 105, 365, 18, 3, 28, '#ffffff')}
    <text x="485" y="315" font-size="18" font-weight="700" fill="${accent}">02 · PROCESS</text>
    ${textLines('Local browser processing', 485, 365, 18, 3, 28, '#ffffff')}
    <text x="865" y="315" font-size="18" font-weight="700" fill="${accent}">03 · OUTPUT</text>
    ${textLines(output, 865, 365, 18, 3, 28, '#ffffff')}
    <path d="M382 365 H438 M420 347 L438 365 L420 383" fill="none" stroke="${bright}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M762 365 H818 M800 347 L818 365 L800 383" fill="none" stroke="${bright}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${textLines((config?.actionLabel || 'Run the tool') + ' · ' + nextStep, 70, 570, 90, 2, 20, '#ffffff').replaceAll('fill="#ffffff"', 'fill="#ffffff" fill-opacity=".68"')}
</svg>`;
};

const readableFieldValue = (field) => {
  if (field.type === 'checkbox') return field.value ? 'Enabled' : 'Disabled';
  if (field.type === 'select') {
    return field.options?.find((option) => String(option.value) === String(field.value))?.label || String(field.value ?? '');
  }
  return String(field.value ?? '');
};

const exampleSvg = (tool, config, category) => {
  const [dark, mid, bright, accent] = palettes[category] || palettes.Misc;
  const fields = (config?.fields || []).map((field) => ({ ...field, displayValue: readableFieldValue(field) }))
    .filter((field) => field.displayValue !== '').slice(0, 4);
  const chips = fields.map((field, index) => {
    const fullLabel = `${field.label}: ${field.displayValue}`;
    const label = fullLabel.length > 46 ? fullLabel.slice(0, 43).trimEnd() + '…' : fullLabel;
    const x = 70 + (index % 2) * 540;
    const y = 300 + Math.floor(index / 2) * 92;
    return `<g><rect x="${x}" y="${y}" width="500" height="70" rx="18" fill="#ffffff" fill-opacity=".08" stroke="#ffffff" stroke-opacity=".16"/><text x="${x + 22}" y="${y + 43}" font-family="Arial, sans-serif" font-size="21" fill="#ffffff">${escapeXml(label)}</text></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(tool.name)} worked example</title>
  <desc id="desc">Example inputs and report layout for ${escapeXml(tool.name)}.</desc>
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
  <rect width="1200" height="675" rx="32" fill="url(#bg)"/>
  <text x="70" y="82" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${bright}" letter-spacing="2">WORKED EXAMPLE</text>
  ${textLines(tool.name, 70, 145, 46, 2, 48, '#ffffff')}
  ${textLines(tool.desc, 70, 235, 82, 2, 24, '#ffffff', 'start').replaceAll('fill="#ffffff"', 'fill="#ffffff" fill-opacity=".72"')}
  ${chips}
  <rect x="70" y="520" width="1060" height="92" rx="22" fill="${bright}" fill-opacity=".14" stroke="${bright}" stroke-opacity=".5"/>
  <text x="96" y="558" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="${accent}">RESULT PANE</text>
  ${textLines(config?.outputTitle || 'Review the generated result', 96, 590, 70, 1, 24, '#ffffff')}
</svg>`;
};

const pdfPage = (x, y, width, height, label, opacity = 1) => `<g opacity="${opacity}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="#ffffff" fill-opacity=".92"/><path d="M${x + 22} ${y + 44} H${x + width - 22} M${x + 22} ${y + 66} H${x + width - 38} M${x + 22} ${y + 88} H${x + width - 28}" stroke="#334155" stroke-width="7" stroke-linecap="round"/><text x="${x + 22}" y="${y + height - 20}" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#475569">${escapeXml(label)}</text></g>`;

const pdfScene = (slug) => {
  if (slug === 'pdf-delete-pages') return `${pdfPage(120, 285, 170, 220, '1')}${pdfPage(315, 285, 170, 220, '2')}${pdfPage(510, 285, 170, 220, '3')}<path d="M522 302 L622 402 M622 302 L522 402" stroke="#fb7185" stroke-width="12" stroke-linecap="round"/><path d="M725 395 H810 M790 375 L810 395 L790 415" fill="none" stroke="#34d399" stroke-width="6"/>${pdfPage(850, 285, 170, 220, '1 · 3')}`;
  if (slug === 'pdf-page-numbers') return `${pdfPage(390, 245, 260, 300, '')}<rect x="435" y="485" width="170" height="38" rx="10" fill="#dbeafe"/><text x="520" y="511" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#1e3a8a">Page 1</text><path d="M680 505 H770" stroke="#60a5fa" stroke-width="5"/><text x="790" y="513" font-family="Arial, sans-serif" font-size="24" fill="#ffffff">Bottom centre</text>`;
  if (slug === 'pdf-metadata-viewer') return `<rect x="225" y="260" width="750" height="300" rx="20" fill="#ffffff" fill-opacity=".94"/><text x="270" y="315" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#0f172a">Document properties + XMP</text>${['Title: Proposal', 'Author: Not set', 'Producer: Office suite', 'Pages: 12'].map((row, index) => `<text x="270" y="${365 + index * 45}" font-family="Arial, sans-serif" font-size="22" fill="#475569">${row}</text>`).join('')}`;
  if (slug === 'pdf-metadata-cleaner') return `<rect x="240" y="260" width="720" height="300" rx="20" fill="#ffffff" fill-opacity=".94"/><text x="280" y="315" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#0f172a">After cleaning</text>${['Title: Not set', 'Author: Not set', 'XMP: Removed', 'Visible pages: Preserved'].map((row, index) => `<text x="280" y="${365 + index * 45}" font-family="Arial, sans-serif" font-size="22" fill="#475569">${row}</text>`).join('')}`;
  if (slug === 'pdf-page-size-inspector') return `${pdfPage(410, 235, 250, 330, 'Page 1')}<path d="M410 215 H660 M410 202 V228 M660 202 V228 M695 235 V565 M682 235 H708 M682 565 H708" fill="none" stroke="#60a5fa" stroke-width="4"/><text x="535" y="195" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#ffffff">595 pt</text><text x="740" y="410" font-family="Arial, sans-serif" font-size="22" fill="#ffffff">842 pt</text>`;
  if (slug === 'pdf-to-zip') return `${pdfPage(100, 290, 170, 220, 'PDF')}<path d="M300 400 H370" stroke="#34d399" stroke-width="6"/>${[0, 1, 2].map((index) => `<rect x="${400 + index * 125}" y="300" width="100" height="200" rx="10" fill="#ffffff" fill-opacity=".92"/><text x="${450 + index * 125}" y="490" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">${index + 1}.png</text>`).join('')}<path d="M790 400 H850" stroke="#34d399" stroke-width="6"/><path d="M880 320 H1030 V500 H880 Z M880 320 L915 285 H1065 V465 H1030" fill="#fbbf24" fill-opacity=".85"/><text x="975" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#78350f">ZIP</text>`;
  if (slug === 'pdf-reorder-pages') return `${['1', '3', '2', '4'].map((label, index) => pdfPage(170 + index * 220, 300, 150, 200, label)).join('')}<path d="M475 270 C540 220 620 220 685 270" fill="none" stroke="#60a5fa" stroke-width="5"/><text x="580" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#ffffff">1,3,2,4</text>`;
  if (slug === 'pdf-watermark') return `${pdfPage(385, 235, 280, 330, '')}<text x="525" y="410" transform="rotate(-30 525 410)" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="#64748b" opacity=".45">CONFIDENTIAL</text>`;
  if (slug === 'pdf-resize-pages') return `${pdfPage(130, 280, 210, 270, 'Mixed')}<path d="M385 415 H475" stroke="#34d399" stroke-width="6"/>${pdfPage(520, 265, 230, 300, 'Letter')}<path d="M805 415 H875" stroke="#34d399" stroke-width="6"/><text x="935" y="410" font-family="Arial, sans-serif" font-size="24" fill="#ffffff">Fit</text>`;
  if (slug === 'pdf-crop-pages') return `<rect x="160" y="260" width="360" height="300" rx="12" fill="#ffffff" fill-opacity=".35" stroke="#fb7185" stroke-width="4" stroke-dasharray="10 8"/><rect x="210" y="295" width="260" height="230" rx="10" fill="#ffffff" fill-opacity=".94"/><text x="340" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#475569">Trimmed page</text><path d="M565 410 H665" stroke="#34d399" stroke-width="6"/>${pdfPage(720, 280, 230, 300, 'Visible crop')}`;
  if (slug === 'pdf-contact-sheet') return `<rect x="250" y="240" width="700" height="340" rx="18" fill="#ffffff" fill-opacity=".94"/>${Array.from({ length: 12 }, (_, index) => `<rect x="${280 + (index % 4) * 160}" y="${265 + Math.floor(index / 4) * 100}" width="125" height="75" rx="7" fill="#dbeafe" stroke="#60a5fa"/><text x="${342 + (index % 4) * 160}" y="${335 + Math.floor(index / 4) * 100}" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#1e3a8a">${index + 1}</text>`).join('')}`;
  if (slug === 'pdf-compare') return `${pdfPage(145, 270, 260, 300, 'Original')}${pdfPage(610, 270, 260, 300, 'Revised')}<rect x="700" y="345" width="120" height="80" rx="8" fill="none" stroke="#fb7185" stroke-width="6"/><path d="M445 420 H575" stroke="#fb7185" stroke-width="5"/><text x="510" y="395" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#ffffff">Compare</text>`;
  if (slug === 'pdf-add-signature') return `${pdfPage(370, 235, 290, 330, 'Approval')}<path d="M490 485 C510 450 525 510 545 470 S580 505 610 462" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/><path d="M455 505 H625" stroke="#64748b" stroke-width="3"/>`;
  if (slug === 'pdf-grayscale') return `${pdfPage(375, 235, 280, 330, 'Colour source')}<circle cx="1010" cy="330" r="52" fill="#fb7185"/><circle cx="1010" cy="450" r="52" fill="#94a3b8"/><path d="M690 400 H880" stroke="#34d399" stroke-width="6"/>${pdfPage(520, 260, 150, 280, 'Gray', 0.55)}`;
  if (slug === 'pdf-header-footer') return `${pdfPage(365, 235, 300, 330, '')}<text x="515" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#334155">Operations Policy</text><text x="515" y="535" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#334155">Controlled copy | Page 1 of 10</text>`;
  if (slug === 'pdf-background') return `<rect x="320" y="235" width="410" height="330" rx="20" fill="#34d399" fill-opacity=".8"/><rect x="355" y="270" width="340" height="260" rx="12" fill="#ffffff" fill-opacity=".95"/><text x="525" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#475569">Original page</text><path d="M310 400 H250 M270 380 L250 400 L270 420 M790 400 H850 M830 380 L850 400 L830 420" fill="none" stroke="#fbbf24" stroke-width="5"/>`;
  return '';
};

const pdfExampleSvg = (tool) => {
  const [dark, mid, bright, accent] = palettes.Converters;
  const note = pdfExampleNotes[tool.slug] || 'Choose deliberate settings and verify the downloaded result.';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(tool.name)} worked example</title>
  <desc id="desc">${escapeXml(note)}</desc>
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
  <rect width="1200" height="675" rx="32" fill="url(#bg)"/>
  <text x="70" y="82" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${bright}" letter-spacing="2">WORKED EXAMPLE</text>
  ${textLines(tool.name, 70, 145, 46, 2, 48, '#ffffff')}
  ${pdfScene(tool.slug)}
  <rect x="70" y="600" width="1060" height="48" rx="16" fill="${bright}" fill-opacity=".14" stroke="${bright}" stroke-opacity=".5"/>
  <text x="96" y="631" font-family="Arial, sans-serif" font-size="20" fill="${accent}">${escapeXml(note)}</text>
</svg>`;
};

const choosePdfRelated = (tool) => {
  const bySlug = new Map(tools.map((item) => [item.slug, item]));
  const candidates = [...new Set([...(pdfRelatedOrder[tool.slug] || []), 'pdf-tools', ...Object.keys(pdfRelatedOrder)])];
  const picks = candidates.filter((slug) => slug !== tool.slug && bySlug.has(slug)).slice(0, 6)
    .map((slug) => ({ name: bySlug.get(slug).name, href: bySlug.get(slug).url, note: bySlug.get(slug).desc }));
  return [
    { name: tool.name, href: tool.url, note: 'Start here for this guide.' },
    ...picks,
    ...pdfExternals.map((item) => ({ ...item, external: true }))
  ];
};

const chooseRelated = (tool, index) => {
  const category = tool.category || 'Misc';
  const same = tools.filter((item) => item.slug !== tool.slug && item.category === category);
  const others = tools.filter((item) => item.slug !== tool.slug && item.category !== category);
  const rotated = [...same.slice(index % Math.max(same.length, 1)), ...same.slice(0, index % Math.max(same.length, 1))];
  const otherRotated = [...others.slice(index % Math.max(others.length, 1)), ...others.slice(0, index % Math.max(others.length, 1))];
  const picks = [];
  for (const item of [...rotated, ...otherRotated]) {
    if (picks.length === 6) break;
    if (!picks.some((pick) => pick.url === item.url)) picks.push(item);
  }
  return [
    { name: tool.name, href: tool.url, note: 'Start here for this guide.' },
    ...picks.map((item) => ({ name: item.name, href: item.url, note: item.desc.length > 105 ? item.desc.slice(0, 102).trimEnd() + '…' : item.desc })),
    ...(externals[category] || externals.Misc).map((item) => ({ ...item, external: true }))
  ];
};

for (const tool of assetTools) {
  const slug = tool.slug;
  const category = tool.category || 'Misc';
  const config = utilities[slug] || chemistryConfig[slug] || physicsConfig[slug] || mathConfig[slug] || pdfConfig[slug];
  const dir = path.join(root, 'src/assets/img/blog', slug);
  fs.mkdirSync(dir, { recursive: true });
  const cleanSvg = (svg) => svg.replace(/[ \t]+$/gm, '');
  fs.writeFileSync(path.join(dir, 'hero.svg'), cleanSvg(coverSvg(tool, category)));
  fs.writeFileSync(path.join(dir, 'workflow.svg'), cleanSvg(workflowSvg(tool, config, category)));
  fs.writeFileSync(path.join(dir, 'example.svg'), cleanSvg(pdfSlugs.has(slug) ? pdfExampleSvg(tool) : exampleSvg(tool, config, category)));
  if (pdfSlugs.has(slug)) related[slug] = choosePdfRelated(tool);
  else if (mathAssets || !related[slug]) {
    const stableIndex = tools.filter((item) => item.category === category).findIndex((item) => item.slug === slug);
    related[slug] = chooseRelated(tool, stableIndex);
  }
}

fs.writeFileSync(relatedPath, JSON.stringify(related, null, 2) + '\n');
console.log(`${mathAssets ? 'Refreshed Math' : physicsAssets ? 'Refreshed Physics' : chemistryAssets ? 'Refreshed Chemistry' : pdfAssets ? 'Refreshed PDF' : forceAssets ? 'Refreshed' : 'Prepared'} ${assetTools.length} guide asset sets and related-tool lists.`);
console.log(`Related post keys: ${Object.keys(related).length}.`);
