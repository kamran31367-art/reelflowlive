import fs from 'node:fs';
import path from 'node:path';
import { JSON_SCHEMA, load as loadYaml } from 'js-yaml';

const root = process.cwd();
const toolsPath = path.join(root, 'src/_data/tools.json');
const toolsData = JSON.parse(fs.readFileSync(toolsPath, 'utf8'));
const pdfConfig = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/pdfTools.json'), 'utf8'));
const utilitiesPath = path.join(root, 'src/_data/utilityTools.json');
const utilities = JSON.parse(fs.readFileSync(utilitiesPath, 'utf8'));
const force = process.argv.includes('--force');

const definitions = [
  {
    slug: 'pdf-delete-pages', name: 'PDF Delete Pages', icon: 'scissors', tone: 'rose',
    desc: 'Remove selected pages or page ranges from a PDF locally in your browser.',
    h1: 'Delete PDF Pages', lede: 'Pick the pages you do not need and download a clean copy without uploading the document.',
    title: 'PDF Delete Pages - Remove Pages Locally', description: 'Delete selected PDF pages or ranges in your browser. No upload, no account and no server-side processing.',
    metaTitle: "PDF Delete Pages | ReelFlow Toolkit",
    ogTitle: 'PDF Delete Pages - Local Page Remover', ogDescription: 'Remove unwanted PDF pages locally and keep the rest in their original order.',
    ldDescription: 'Delete selected pages from a PDF in the browser with page previews and range selection.',
    metaDescription: "Delete selected PDF pages or ranges in your browser. No upload, no account and no server-side processing.",
    primaryKeyword: "PDF Delete Pages",
    relatedTerms: ["page ranges","selected pages","delete pages"],
    guideMetaTitle: "PDF Delete Pages - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Delete selected PDF pages or ranges in your browser. No upload, no account and no server-side processing.",
    guidePrimaryKeyword: "PDF Delete Pages",
    guideRelatedTerms: ["page ranges","selected pages","delete pages"],
    faq: [
      ['Can I delete pages from a scanned PDF?', 'Yes. Scanned pages can be removed without OCR because the tool copies or edits page objects, not the text inside them.'],
      ['Can every page be deleted?', 'No. A PDF must keep at least one page. Select fewer pages or create a new document if you need an empty file.'],
      ['Will the remaining pages keep their quality?', 'Yes. Kept pages are copied as PDF page objects, so text and vectors are not re-rendered as screenshots.']
    ],
    related: [['pdf-reorder-pages', 'Arrange the pages you keep'], ['pdf-crop-pages', 'Trim the edges of a page'], ['pdf-tools', 'Merge, split or rotate PDFs']],
    guide: {
      takeaways: ['Page numbers start at 1, matching the page a reader sees.', 'Use the visual checkboxes for small edits and ranges for large documents.', 'A PDF must retain at least one page.', 'Kept pages are copied without rasterising their text or vectors.', 'Password-protected files must be unlocked before pages can be removed.'],
      faqs: [
        ['Does deleting pages reduce the quality of the pages that remain?', 'No. The kept pages are copied as PDF objects rather than rendered as images, so selectable text and vector artwork retain their quality.'],
        ['Can I delete every page?', 'No. The tool refuses to create a zero-page PDF because a useful document must retain at least one page.'],
        ['Can it remove pages from a password-protected PDF?', 'No. Unlock the document in a trusted PDF reader and save an unrestricted copy before using this browser tool.'],
        ['Are bookmarks and form fields preserved?', 'The result is assembled from the kept page objects. Bookmarks, form logic and other document-level features may not carry over, so check the downloaded file.']
      ],
      sections: [
        ['What page deletion actually changes', 'Deleting a page is a structural edit. The tool reads the page tree, works out which page numbers should survive and writes a new document containing those pages in their original relative order. It does not delete words from a page, erase a scan or redact hidden content. That distinction matters when the goal is privacy: removing a whole page is appropriate for an irrelevant appendix, but it is not a redaction method for sensitive information that remains elsewhere in the file. Always review the final document in a PDF reader before sharing it.'],
        ['Choosing pages with the preview cards', 'After you choose a PDF, the page area renders thumbnails locally. Tick the cards for the pages you want to remove. The page range field updates as you click, which makes the selection visible and easy to correct. This is the fastest method for a short report or a scan where a blank page sits between two useful sections. Select all shown is limited to the previewed cards; on very long documents, use the range field when you need pages beyond the preview. Clear selection removes every tick without reloading the file.'],
        ['Using ranges for precise control', 'The range field uses ordinary page numbers separated by commas. Enter 2 to remove only page 2, 2,4-6 to remove pages 2, 4, 5 and 6, or 8-3 to work through a descending sequence. Duplicate numbers are ignored. Empty means all pages only when no cards are selected; the tool then stops with a clear message because deleting the whole document is not useful. Read the number from the PDF reader rather than guessing from a print dialogue, because cover pages and inserts can change the visible count.'],
        ['A worked example: cleaning a report', 'Imagine a twelve-page report with a cover on page 1, an outdated notice on page 2, the main report on pages 3 to 10, a blank scan on page 11 and an appendix on page 12. Tick page 2 and page 11 in the preview, or type 2,11 in the range field. Run the tool and download the result. You should receive ten pages: the cover, the main report and the appendix. Open the first and last page to confirm that the correct material survived and that no page was skipped at a range boundary.'],
        ['Common mistakes and how to avoid them', 'The most common error is an off-by-one selection caused by counting from zero. This tool deliberately starts at 1. Another mistake is treating page deletion as redaction. A removed page may still exist in the original file, in browser downloads or in another copy; the new PDF also retains document-level resources that are not visible pages. If you need to remove confidential text from a page that must stay, use a proper redaction workflow that rewrites the underlying content. Finally, do not repeatedly edit the same downloaded copy without checking it, because each pass makes it harder to compare against the original.'],
        ['Quality, bookmarks and interactive features', 'Kept pages retain their PDF instructions, embedded fonts, images and vector paths. That is better for print quality than exporting screenshots. However, the output is rebuilt from page objects. Bookmarks that point to removed pages, internal links, form calculations, signatures and attachment relationships may be lost or become invalid. A signed contract should be edited before signing, and an interactive form should be tested after any structural change. If those features are essential, use a full PDF editor that explicitly preserves them.'],
        ['Privacy and browser memory', 'The file is opened and written inside the current browser tab. There is no document upload, no remote conversion queue and no account. That makes the tool suitable for private reports, but it also means the work is bounded by the device. A few dozen ordinary pages are comfortable; hundreds of image-heavy scans can use substantial memory. Keep the original file, close unnecessary tabs and split a very large document into smaller batches if the browser struggles. The progress indicator shows page previews and writing stages rather than a simulated timer.'],
        ['A safe deletion checklist', 'Before running the tool, confirm that you have the original PDF and that no one else is editing it. Check the selected page numbers against a reader, remove unintended duplicates and make sure at least one page remains. After downloading, open the result and inspect the first page, last page and both sides of every deleted range. Check that headings, appendix labels and page references still make sense. Rename the output clearly, such as report-clean.pdf, and keep it beside the untouched source until the new version has been reviewed.']
      ]
    }
  },
  {
    slug: 'pdf-page-numbers', name: 'PDF Page Numbers', icon: 'text', tone: '',
    desc: 'Add page numbers to all or selected PDF pages with position, font and numbering controls.',
    h1: 'Add Page Numbers to PDF', lede: 'Number a report, packet or manuscript directly in the browser and download the updated PDF.',
    title: 'Add Page Numbers to a PDF Without Uploading It', description: 'Add custom page numbers to a PDF locally. Choose the start number, position, font, size, prefix and suffix.',
    metaTitle: "PDF Page Numbers | ReelFlow Toolkit",
    ogTitle: 'PDF Page Numbers - Browser-Based Numbering', ogDescription: 'Add page numbers to selected PDF pages with custom placement and formatting.',
    ldDescription: 'Add configurable page numbers to all or selected pages of a PDF locally in the browser.',
    metaDescription: "Add custom page numbers to a PDF locally. Choose the start number, position, font, size, prefix and suffix.",
    primaryKeyword: "PDF Page Numbers",
    relatedTerms: ["page numbers","font size","number position"],
    guideMetaTitle: "PDF Page Numbers - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Add custom page numbers to a PDF locally. Choose the start number, position, font, size, prefix and suffix.",
    guidePrimaryKeyword: "PDF Page Numbers",
    guideRelatedTerms: ["page numbers","font size","number position"],
    faq: [
      ['Can I start numbering at zero?', 'Yes. Set Start at to 0. Selected pages are numbered in selection order, starting with that value.'],
      ['Can I use an Urdu or emoji font?', 'No. This tool uses built-in standard PDF fonts and supports Latin characters. Use a desktop PDF editor for complex scripts.'],
      ['Does adding numbers flatten the PDF?', 'No. Existing page content is kept and a new text layer is drawn on top.']
    ],
    related: [['pdf-header-footer', 'Add a running header or footer'], ['pdf-watermark', 'Mark pages with a label'], ['pdf-delete-pages', 'Remove unwanted pages']],
    guide: {
      takeaways: ['Numbering begins at the Start at value, not necessarily page 1.', 'An empty page range applies numbers to the whole document.', 'Built-in standard fonts support Latin text, not every script.', 'Numbers are drawn as a new text layer without flattening existing content.', 'Check the bottom margin before printing a document with tight page geometry.'],
      faqs: [
        ['Can numbering start at zero or another number?', 'Yes. Enter any whole number from 0 to 1,000,000. The first selected page receives that value and following selected pages count upward.'],
        ['Can I number only certain pages?', 'Yes. Use a range such as 1-3,7. Empty means all pages. Selected pages are numbered in the order they appear in the selection.'],
        ['Why does my language or symbol fail?', 'The tool uses built-in Helvetica, Times or Courier fonts. These support common Latin characters but not arbitrary Unicode scripts or emoji.'],
        ['Will the original text remain selectable?', 'Yes. Page numbers are added as PDF text drawing instructions, so existing text and vectors are not converted into images.']
      ],
      sections: [
        ['Why page numbers are more than decoration', 'Page numbers make a loose printout recoverable, help a reviewer cite an exact location and show whether a packet is complete. They are especially useful for reports that mix a cover, contents, sections and an appendix. Adding numbers does not change the wording of a document, but it changes how readers navigate it. Decide whether the cover should count before you begin. A formal report may hide the number on the cover while starting visible numbering on page 2; a working manuscript may number every page from 1.'],
        ['Setting the range and start value', 'Leave Pages to number empty to update the whole document. To number only part of it, enter ranges such as 1-3,7 or 5-12. The Start at field controls the first visible number. For example, selecting pages 5 to 12 with Start at 1 produces numbers 1 through 8 on those pages. This is useful when front matter uses a different sequence. The tool does not reorder pages and does not create a separate section-based numbering scheme; it simply draws sequential numbers on the pages you choose.'],
        ['Choosing a position that stays readable', 'Four placements are available: bottom centre, bottom right, top centre and top right. Bottom centre is balanced for reports, while a corner placement leaves more room for centred content. Top placement can conflict with a running title or letterhead. Preview the chosen pages in your PDF reader before sending the file. The margin is calculated from the page dimensions and font size, but unusual crop boxes or rotated pages can make a placement look different from a normal portrait sheet. If content already occupies the area, choose another corner or reduce the font size.'],
        ['Fonts, prefixes and suffixes', 'The prefix and suffix fields let you create labels such as Page 4, 4/20 or Section A - 4. Keep them short so the complete line fits the page. Helvetica is clean and neutral, Helvetica Bold is easier to spot, Times Roman suits formal documents and Courier gives a monospaced appearance. These are standard PDF fonts rather than uploaded font files. They support common Latin letters, digits and punctuation, but complex scripts, emoji and some symbols need a full editor with an embedded Unicode font. The tool reports an encoding error instead of silently replacing characters.'],
        ['A worked example for a client report', 'Open a ten-page proposal and number pages 2 to 10 so the cover remains unnumbered. Set Start at to 1, Prefix to Page , Position to bottom centre and Font size to 10. Run the tool and download the PDF. Page 2 should show Page 1 and the final page should show Page 9. This matches a contents list that treats the cover separately. If the report already has printed numbers inside the content, adding another line will duplicate them; inspect a page first rather than assuming the file is unnumbered.'],
        ['Understanding what is preserved', 'The original pages stay in the PDF and the numbers are added as text drawing instructions. That means photographs, charts, selectable text and vector logos are not flattened. It also means the numbers are ordinary visible content, not an automatic page-label field. If pages are later reordered or deleted, the drawn numbers do not update themselves. For a document that will change repeatedly, add numbering as the final structural step. Bookmarks and interactive forms are not rebuilt, but document-level objects should remain because the source document is edited directly.'],
        ['Avoiding overlap and duplicate numbering', 'A small font can still cover important content when a page has a narrow crop box. Use the page size inspector if the geometry is unusual, and test a single page before applying numbers to a large batch. Placement follows the visible page edges, including stored rotation, so a rotated scan does not require a separate rotation pass. Long prefixes and suffixes are reduced to fit the available width. Do not use the tool twice on the same output unless you intend two layers of numbers; there is no automatic detection of existing numbering. Save the first result under a new name so you can return to the clean source.'],
        ['Privacy, limits and final checks', 'All processing happens in the current tab. The PDF is not uploaded, and the numbering settings are not sent to a server. Built-in fonts keep the operation light, but very large files still require memory to open and save. Password-protected PDFs must be unlocked first. After downloading, inspect the first numbered page, the last numbered page and any page with unusual dimensions. Print preview is the final check for corner placement. Keep the original PDF until the numbered copy has been reviewed and shared.']
      ]
    }
  },
  {
    slug: 'pdf-metadata-viewer', name: 'PDF Metadata Viewer', icon: 'preview', tone: 'mint',
    desc: 'Inspect PDF title, author, subject, keywords, creator, producer and dates locally.',
    h1: 'View PDF Metadata', lede: 'See the document properties stored inside a PDF and copy a clean report without uploading the file.',
    title: 'Inspect PDF Metadata Without Uploading the File', description: 'View PDF document properties, dates, author, producer and page count locally, then copy a report.',
    metaTitle: "PDF Metadata Viewer | ReelFlow Toolkit",
    ogTitle: 'PDF Metadata Viewer - Local Document Properties', ogDescription: 'Read PDF title, author, dates, creator and producer in your browser.',
    ldDescription: 'Inspect PDF metadata and document properties locally without uploading or rewriting the file.',
    metaDescription: "View PDF document properties, dates, author, producer and page count locally, then copy a report.",
    primaryKeyword: "PDF Metadata Viewer",
    relatedTerms: ["PDF metadata","document properties","XMP metadata"],
    guideMetaTitle: "PDF Metadata Viewer - ReelFlow Toolkit",
    guideMetaDescription: "Guide: View PDF document properties, dates, author, producer and page count locally, then copy a report.",
    guidePrimaryKeyword: "PDF Metadata Viewer",
    guideRelatedTerms: ["PDF metadata","document properties","XMP metadata"],
    faq: [
      ['What metadata can this tool read?', 'It reads document information and XMP properties, including title, author, subject, keywords, creator, producer, dates, page count and file size.'],
      ['Does viewing metadata change the PDF?', 'No. The tool opens a copy in memory and creates a text report; it does not save changes to the document.'],
      ['Why are some fields empty?', 'The original PDF may not contain those properties, or its creator may have removed them.']
    ],
    related: [['pdf-metadata-cleaner', 'Remove document properties'], ['pdf-page-size-inspector', 'Inspect page dimensions'], ['pdf-delete-pages', 'Remove selected pages']],
    guide: {
      takeaways: ['Metadata is document information, not the visible page content.', 'Missing fields are normal and are shown as not set.', 'Viewing creates a report but does not rewrite the PDF.', 'Dates are displayed in ISO format to avoid timezone ambiguity.', 'Metadata inspection does not reveal hidden attachments or prove a file is safe.'],
      faqs: [
        ['What properties does the viewer show?', 'It shows file name, size, page count, title, author, subject, keywords, creator, producer, creation date and modification date from the document information dictionary and XMP metadata.'],
        ['Does opening the file alter its metadata?', 'No. The PDF is parsed in memory and a text report is produced. The original file on disk is not changed.'],
        ['Why is the author or date missing?', 'Many PDFs never had those fields, and some export tools deliberately omit them. An empty value is reported as not set.'],
        ['Can metadata viewing detect malware or hidden files?', 'No. This tool reads selected document properties. It is not an antivirus scanner and does not inspect embedded attachments, scripts or every internal object.']
      ],
      sections: [
        ['What PDF metadata is', 'A PDF can carry two kinds of information: the pages people read and the document properties software uses to describe the file. Metadata usually includes a title, author, subject, keywords, creator application, producer application and dates. It helps a document library index files and explains which workflow created a PDF. Some files also store an XMP metadata packet, which can duplicate or supplement the older information dictionary. Neither source guarantees authorship: anyone who can edit a file can also change its properties, so treat metadata as useful context rather than proof.'],
        ['Reading the report field by field', 'Choose a PDF and run View metadata. The result table starts with file name, file size and page count, then lists document information fields and readable XMP values. Title is the human-readable name, while Creator usually identifies the application or person that made the original document. Producer often names the software that exported or processed the PDF. Keywords may contain a short list of topics. When the information dictionary omits a value, the viewer checks XMP before reporting it as not set. An invalid XMP packet is reported separately instead of being treated as a missing document. Copy report turns the information into plain text for a support ticket or audit note.'],
        ['Dates, time zones and version history', 'Creation and modification dates are shown in ISO 8601 format, including a timezone when the PDF stores one. This avoids guessing whether a date uses local or universal time. The dates describe what the PDF claims, not when you downloaded it. Copying a file does not normally change its internal modification date, but exporting, optimising or editing it often does. If you need to establish when an email was sent or when a contract was signed, use the message record or signature evidence rather than metadata alone.'],
        ['A practical document audit', 'A freelancer receiving a client PDF can inspect its title and producer before renaming or merging it. An operations team can check whether a batch of invoices has consistent author and subject fields. A writer can see whether an export preserved the intended document title. For example, a proposal might show the working file name draft-final-v7.pdf as its title and an office suite as producer. That is a sign the visible filename and internal title have drifted apart. Record the report, then decide whether to clean the properties or leave them unchanged.'],
        ['Why metadata sometimes looks surprising', 'A scanned document may show the scanner software as creator and an export utility as producer. A PDF rebuilt from pages may lose its original title while retaining embedded images. Cloud services can add their own producer name, and print-to-PDF workflows often use a generic driver. None of these facts means the pages are damaged. They simply describe the last software process that wrote the document information. If two versions have the same title but different dates, compare their page counts and actual content before deciding which is newer.'],
        ['Privacy and information leakage', 'Metadata can reveal a person name, an internal project name, a software licence account or a file path. That is why a public report may need a metadata-cleaning pass before publication. Viewing the properties locally is safe because the document is not uploaded, but reading them is only the first step. The PDF Metadata Cleaner removes the document information dictionary and XMP metadata stream. It cannot make promises about names written inside visible page content, comments, attachments or hidden objects. Review those separately when confidentiality matters.'],
        ['Limits of a document-properties viewer', 'This tool does not perform OCR, validate digital signatures, scan for malware or list every object in the PDF. It reads the properties exposed by the PDF library and the browser file size. Some damaged files may open with missing values, while encrypted files are refused until unlocked. A very large document can take time to parse even though no pages are rendered. If a property is absent, do not invent it; use not set in your report. For a forensic investigation, use a specialist forensic workflow rather than a browser metadata table.'],
        ['Turning the report into a useful record', 'Copy the report immediately after inspection and paste it into the ticket, checklist or document register where it belongs. Include the file name and page count so a future reader knows which version you inspected. If you clean the metadata afterward, run the viewer again on the downloaded copy and confirm that the unwanted values are gone. Keep the original when the properties are evidence. This inspect, decide, clean and verify sequence is more reliable than assuming an export removed everything.']
      ]
    }
  },
  {
    slug: 'pdf-metadata-cleaner', name: 'PDF Metadata Cleaner', icon: 'eraser', tone: 'amber',
    desc: 'Remove PDF document properties and XMP metadata locally before sharing a file.',
    h1: 'Clean PDF Metadata', lede: 'Clear title, author, creator, producer and date properties from a PDF without uploading it.',
    title: 'Remove PDF Metadata Locally Before Sharing', description: 'Clean PDF title, author, subject, keywords, creator, producer, dates and XMP metadata in your browser.',
    metaTitle: "PDF Metadata Cleaner | ReelFlow Toolkit",
    ogTitle: 'PDF Metadata Cleaner - Local Privacy Pass', ogDescription: 'Clear document information and XMP metadata from a PDF before publishing or sharing it.',
    ldDescription: 'Remove PDF document information fields and XMP metadata locally while preserving visible pages.',
    metaDescription: "Clean PDF title, author, subject, keywords, creator, producer, dates and XMP metadata in your browser.",
    primaryKeyword: "PDF Metadata Cleaner",
    relatedTerms: ["XMP metadata","document properties","remove PDF metadata"],
    guideMetaTitle: "PDF Metadata Cleaner - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Clean PDF title, author, subject, keywords, creator, producer, dates and XMP metadata in your browser.",
    guidePrimaryKeyword: "PDF Metadata Cleaner",
    guideRelatedTerms: ["XMP metadata","document properties","remove PDF metadata"],
    faq: [
      ['What does the cleaner remove?', 'It clears the document information dictionary and removes the XMP metadata stream from the PDF catalog.'],
      ['Does it remove names visible on the page?', 'No. Visible text, images and scanned signatures are page content and are not changed.'],
      ['Can it clean embedded attachments?', 'No. Files embedded inside the PDF are not inspected or cleaned; remove them with a full PDF editor if necessary.']
    ],
    related: [['pdf-metadata-viewer', 'Verify the cleaned properties'], ['pdf-compare', 'Check pages for visual changes'], ['pdf-background', 'Add a clean presentation layer']],
    guide: {
      takeaways: ['The cleaner removes document properties and the XMP metadata stream.', 'Visible page content is not rewritten or redacted.', 'Embedded attachments and comments are outside this tool’s scope.', 'Verify the result with the metadata viewer before publishing.', 'Keep the original when metadata may be evidence.'],
      faqs: [
        ['Which metadata is removed?', 'The document information dictionary, including title, author, subject, keywords, creator, producer and dates, is cleared. The XMP metadata stream is also removed from the catalog.'],
        ['Does cleaning change the visible pages?', 'No. The visible page content is preserved. This is a document-properties cleanup, not a content edit or redaction operation.'],
        ['What about embedded files, comments or hidden layers?', 'Those objects are not inspected by this tool. Use a full PDF editor or a dedicated sanitisation workflow when attachments and hidden content matter.'],
        ['Can it process a password-protected PDF?', 'No. Unlock the file in a trusted reader and save an unrestricted copy first, then clean that copy locally.']
      ],
      sections: [
        ['Why clean PDF metadata', 'Metadata is often useful while a document is being drafted, but it can be unnecessary or revealing when the file is published. An author name, internal project title, software account or creation date may tell the public more than intended. Cleaning creates a simpler document for sharing. It does not make the visible pages anonymous, remove a photographed signature or erase information already copied elsewhere. Think of it as taking the label off a folder, not shredding the papers inside.'],
        ['What the cleaner changes', 'PDF document properties are commonly stored in an information dictionary. The cleaner removes every key from that dictionary instead of replacing values with the word empty. It also looks for an XMP metadata stream referenced by the document catalog and removes that reference and object. This gives a clean starting point without injecting a new producer name. The tool saves a new PDF and leaves the original file untouched. Because the edit is local, the document does not pass through a remote sanitisation service.'],
        ['What it deliberately leaves alone', 'Visible text, images, fonts, page dimensions and annotations are not the target of this operation. Embedded attachments, comments, form data, JavaScript, hidden optional-content layers and incremental revision history may still exist. A name typed into a signature block remains visible. If you need to publish an anonymous document, review those areas with appropriate specialist tools. Metadata cleaning is one layer of a privacy workflow, not a certificate that a PDF contains no sensitive information anywhere.'],
        ['A worked example for a public portfolio', 'A designer exports a case study from a desktop application. The PDF looks polished, but its properties reveal a client project code, the designer’s account name and a local export date. Open the file in PDF Metadata Cleaner and run the cleanup. Download the result under a public filename. Then open PDF Metadata Viewer and confirm that title, author, creator, producer and dates are no longer set. Finally, inspect the visible first and last pages and search the PDF for the client code in case it also appears in the content.'],
        ['Verifying the cleaned file', 'Do not assume that a successful download proves every property is gone. Run the metadata viewer on the output and compare the report with the original. Check that the page count is unchanged and that the file opens in more than one reader if it will be widely distributed. A PDF Compare pass can reveal accidental visual changes, although metadata-only edits should not alter rendered pages. Save the verification report with the released asset when your workflow requires an audit trail.'],
        ['Common misunderstandings', 'Cleaning metadata does not compress images, remove passwords, convert scans to text or make a PDF accessible. It also does not guarantee that a producer will stay empty after another program opens and saves the file. Some editors add fresh properties automatically. For that reason, cleaning is best done near the end of the publishing chain. If you need a stable public copy, avoid unnecessary round trips through software that rewrites metadata.'],
        ['Choosing when to keep metadata', 'Metadata can be valuable in a records system. Dates and producer information help identify exports, and an author field can support attribution. Cleaning every file by habit can make a document library harder to manage. Decide based on purpose: keep useful properties for internal records, but remove personal or internal values before public release. When metadata is evidence, preserve the original and clean only a distribution copy. This keeps the audit trail intact while limiting what the audience receives.'],
        ['Privacy, limits and a release checklist', 'The browser reads and writes the PDF locally, with no upload or account. Encrypted documents must be unlocked first. Very large or heavily object-compressed PDFs can still require significant memory. Before release, keep the source, clean the distribution copy, inspect its metadata, review attachments and comments separately, check the visible pages and rename the file clearly. If any of those checks matters for a legal or regulatory process, use a workflow approved for that process rather than treating a browser tool as formal sanitisation.']
      ]
    }
  },
  {
    slug: 'pdf-page-size-inspector', name: 'PDF Page Size Inspector', icon: 'pages', tone: '',
    desc: 'Measure PDF page width, height, rotation, media box and crop box in points, inches and millimetres.',
    h1: 'Inspect PDF Page Sizes', lede: 'Check every page’s dimensions, orientation, rotation and PDF boxes before printing or resizing.',
    title: 'Measure PDF Page Sizes and Page Boxes', description: 'Inspect PDF page dimensions, rotation, media and crop boxes in points, inches and millimetres locally.',
    metaTitle: "PDF Page Size Inspector | ReelFlow Toolkit",
    ogTitle: 'PDF Page Size Inspector - Local Measurements', ogDescription: 'Measure PDF pages in points, inches and millimetres and inspect rotation and page boxes.',
    ldDescription: 'Inspect PDF page sizes, rotations, media boxes and crop boxes locally with printable unit conversions.',
    metaDescription: "Inspect PDF page dimensions, rotation, media and crop boxes in points, inches and millimetres locally.",
    primaryKeyword: "PDF Page Size Inspector",
    relatedTerms: ["media box","crop box","page dimensions"],
    guideMetaTitle: "PDF Page Size Inspector - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Inspect PDF page dimensions, rotation, media and crop boxes in points, inches and millimetres locally.",
    guidePrimaryKeyword: "PDF Page Size Inspector",
    guideRelatedTerms: ["media box","crop box","page dimensions"],
    faq: [
      ['Which units are shown?', 'Every page is reported in PDF points, inches and millimetres. One point equals 1/72 inch.'],
      ['Why can one PDF contain different page sizes?', 'PDFs support mixed page geometry, often because they combine documents, scans or fold-out inserts.'],
      ['Does this tool change the page size?', 'No. It only reads page boxes and creates a copyable report.']
    ],
    related: [['pdf-resize-pages', 'Convert pages to a standard size'], ['pdf-crop-pages', 'Trim page margins'], ['pdf-contact-sheet', 'Build a thumbnail overview']],
    guide: {
      takeaways: ['PDF points are the native unit: 72 points equal one inch.', 'Visible size reflects page boxes and rotation.', 'Media and crop boxes can differ in real-world PDFs.', 'Mixed page sizes are valid but may complicate printing.', 'The inspector produces a report without modifying the document.'],
      faqs: [
        ['What units does the inspector use?', 'It reports points, inches and millimetres. One PDF point is 1/72 inch, which is about 0.353 millimetres.'],
        ['Why do pages in one PDF have different sizes?', 'A PDF can legally contain mixed page dimensions. Merged reports, scanned inserts and landscape plates commonly create this situation.'],
        ['What is the difference between media and crop boxes?', 'The media box defines the page surface, while the crop box defines the region normally displayed or printed. The inspector reports both.'],
        ['Can the tool resize or rotate a page?', 'No. It only reads geometry. Use PDF Resize Pages or the existing PDF rotation mode to make changes.']
      ],
      sections: [
        ['Why page geometry matters', 'A PDF can look correct on screen and still print poorly when its page size does not match the target paper or the printer’s printable area. Page geometry also affects scaling in a document viewer, the layout of a contact sheet and whether a fold-out insert will be cut off. Measuring the file before resizing prevents guesses. The inspector reads each page independently because a single PDF does not have to use one universal size.'],
        ['Points, inches and millimetres', 'PDF dimensions are stored in points, where 72 points equal one inch. A standard A4 page is about 595.28 by 841.89 points, or 210 by 297 millimetres. Letter is 612 by 792 points, or 8.5 by 11 inches. The report gives all three units so you can compare a PDF with a print dialog, a design application or a paper specification without converting manually. Decimals are retained because rounded whole numbers can hide meaningful differences.'],
        ['Visible size and rotation', 'Rotation changes the page a reader sees without necessarily swapping the underlying media box numbers. A portrait media box rotated 90 degrees can display as landscape. The Visible columns account for the page geometry exposed by the PDF library, and the Rotation column shows the stored angle. A custom UserUnit, when present, scales the physical size reported for that page. Use all three details when diagnosing a sideways or unusually large scan. If a printer ignores rotation or a print service expects an unrotated page, verify its requirements rather than assuming the on-screen dimensions are enough.'],
        ['Media box versus crop box', 'The media box describes the full page surface. The crop box describes the region intended for display and printing. They often match, but a PDF may use a larger media surface with important content inside a smaller crop area. The table shows width and height for each box. This is useful when a scanner includes extra blank edges or when a document combines material with different trim boundaries. Changing these boxes can hide content without deleting it, so do not treat cropping as redaction.'],
        ['A worked example for a print shop', 'A client sends a booklet with six A4 pages and one landscape certificate. The inspector shows 595.28 by 841.89 points for the portrait pages, a 90-degree rotation where appropriate and a different width-height pair for the certificate. The print shop can now choose mixed-media printing, scale the certificate to A4 or request a corrected export. Without the report, the operator might assume the whole file is A4 and discover the exception after printing. Copy the table into the job note so the setting follows the file.'],
        ['Finding unusual and inconsistent pages', 'Filter your attention to rows that differ from the majority. A single tiny page may be a scan of a receipt, a missing crop box or a damaged export. A page with an unexpected rotation may need to be turned upright. Check both the visible dimensions and the media/crop boxes before deciding which tool to use. The inspector does not judge whether a size is good or bad; it gives you the evidence. For a long document, copy the full report and search for the page number that differs.'],
        ['Using measurements with other PDF tools', 'PDF Resize Pages accepts standard presets or custom point dimensions and can fit or stretch the original content. PDF Crop Pages uses point margins, so the inspector helps you understand how much space is available. PDF Contact Sheet needs a target sheet size and uses the source page proportions to place thumbnails. Page numbers, headers and footers also depend on margins and orientation. Measure first, choose a deliberate transformation second, and verify the output in a reader.'],
        ['Limits, privacy and verification', 'The file is parsed locally and no pages need to be rendered, which keeps inspection relatively light. Password-protected PDFs must be unlocked. Damaged page trees may be rejected, and some specialised PDF boxes are outside this report. Measurements do not reveal printer hardware limits, bleed requirements or colour profile behaviour. After any resize or crop operation, run the inspector again on the downloaded file and compare the page count and dimensions. Keep the source until the new geometry has been checked in print preview.']
      ]
    }
  },
  {
    slug: 'pdf-to-zip', name: 'PDF to ZIP of Images', icon: 'download', tone: 'mint',
    desc: 'Render PDF pages to PNG or JPEG images and download them together in a ZIP file.',
    h1: 'PDF to ZIP of Images', lede: 'Export selected PDF pages as sharp image files, packed into one local ZIP download.',
    title: 'Convert PDF Pages to a ZIP of Images Locally', description: 'Render PDF pages to PNG or JPEG at 72-300 DPI and download a ZIP, all in your browser with no upload.',
    metaTitle: "PDF to ZIP of Images | ReelFlow Toolkit",
    ogTitle: 'PDF to ZIP of Images - Local Page Export', ogDescription: 'Turn PDF pages into PNG or JPEG files and pack them into one ZIP in your browser.',
    ldDescription: 'Render selected PDF pages to PNG or JPEG images and package them in a ZIP locally.',
    metaDescription: "Render PDF pages to PNG or JPEG at 72-300 DPI and download a ZIP, all in your browser with no upload.",
    primaryKeyword: "PDF to ZIP of Images",
    relatedTerms: ["page images","PNG or JPEG","ZIP download"],
    guideMetaTitle: "PDF to ZIP of Images - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Render PDF pages to PNG or JPEG at 72-300 DPI and download a ZIP, all in your browser with no upload.",
    guidePrimaryKeyword: "PDF to ZIP of Images",
    guideRelatedTerms: ["page images","PNG or JPEG","ZIP download"],
    faq: [
      ['Which image formats are available?', 'PNG is lossless and good for text-heavy pages; JPEG is smaller and includes a quality setting.'],
      ['Can I export only some pages?', 'Yes. Use ranges such as 1-3,7, or leave the field empty to export every page.'],
      ['Does this perform OCR?', 'No. It creates page images. Scanned text remains part of the image and is not converted into selectable text.']
    ],
    related: [['pdf-to-images', 'Download pages one by one'], ['image-converter', 'Convert the exported images'], ['pdf-grayscale', 'Create a grayscale PDF']],
    guide: {
      takeaways: ['PNG preserves detail; JPEG usually creates smaller files.', 'DPI controls the rendered pixel dimensions of each page.', 'Ranges can limit the export to the pages you need.', 'The ZIP is assembled locally with no document upload.', 'Higher resolution and long documents use more browser memory.'],
      faqs: [
        ['Should I choose PNG or JPEG?', 'PNG is lossless and usually better for pages with text, line art or sharp edges. JPEG is smaller and useful for photographic scans, but can introduce artefacts around text.'],
        ['What resolution should I use?', 'Use 72 DPI for quick screen previews, 150 DPI for balanced output, 200 DPI for clearer print work and 300 DPI for high detail. Higher DPI uses more memory and creates larger files.'],
        ['Can I export only selected pages?', 'Yes. Enter ranges such as 1-3,7. Leave the range empty to export the whole document.'],
        ['Does the ZIP contain searchable text?', 'No. The pages are rendered as images. OCR is a separate process and is not performed by this tool.']
      ],
      sections: [
        ['Why export pages as a ZIP', 'Individual PNG downloads are convenient for one or two pages, but a long report creates a noisy series of downloads and makes it easy to lose the order. A ZIP keeps every rendered page in one archive with predictable names such as page-0001.png and page-0002.png. This is useful for a slide deck, a scan review, an image-based backup or a batch of pages that will be processed in another tool. The PDF itself remains the better format for selectable text and print-quality vectors.'],
        ['Choosing PNG or JPEG', 'PNG uses lossless compression. It preserves sharp text and flat colours well, but pages with photographs can become large. JPEG is usually smaller for photographic scans and gives you a quality control from 0.5 to 1. The trade-off is visible ringing or blur around small letters when the quality is low. For contracts, diagrams and text-heavy reports, start with PNG. For scanned magazine pages or photo-heavy portfolios, try JPEG at 0.9 and inspect a detailed area before exporting the whole file.'],
        ['Understanding DPI and pixel size', 'The resolution setting maps PDF points to image pixels. At 72 DPI, one point becomes roughly one pixel, so an A4 page is about 595 by 842 pixels. At 150 DPI it is about 1240 by 1754 pixels; at 300 DPI it is about 2480 by 3508 pixels. More pixels preserve fine detail but increase memory use because the browser holds canvases and image data while building the archive. The tool checks for extremely large render areas and asks you to lower the resolution rather than silently creating an unusable image.'],
        ['Selecting pages and naming files', 'Leave Pages to export empty for the entire document. Enter 1-3,7 for pages 1, 2, 3 and 7. File names use the original PDF page numbers, padded to four digits, so lexical sorting matches reading order even beyond page 9. The output ZIP receives a name based on the source PDF. Extract the archive before opening the images in an editor that expects ordinary files. Keep the source PDF because images lose selectable text, links and document structure.'],
        ['A worked example for a presentation', 'A teacher has a six-page PDF handout and needs one image per slide. Choose 150 DPI and PNG, leave the range empty and create the ZIP. Extract the six images and place them into a presentation in numeric order. The text remains crisp at ordinary presentation sizes, while the file sizes stay manageable. If the handout contains a full-page photograph, compare one JPEG export against PNG before committing to a large batch. The right format depends on content, not only on the extension shown in the download.'],
        ['Memory and long documents', 'Rendering is sequential and the progress label identifies the current page. That avoids starting hundreds of high-resolution canvases at once, but the browser tab still needs enough memory for each page and the growing ZIP. The tool accepts PDFs up to 250 MB and up to 300 selected pages. It also refuses a page above 40 million rendered pixels, a selection above 64 million aggregate pixels or more than 256 MB of encoded images. These guards reduce runaway memory use; they do not guarantee that every smaller job fits a low-memory device. Split the range into batches, lower the DPI or close unrelated tabs when a large scanned document struggles. Save your work before running a heavy export.'],
        ['Quality checks after extraction', 'Open the first image, the last image and a page with the smallest text. Zoom to actual pixels and check that letters are legible and lines are not broken. Confirm the image count matches the selected page count. Check that the page order follows the original document and that blank pages were included intentionally. If the images look fuzzy, the DPI was too low or the source scan itself lacks detail; increasing output resolution cannot invent information that was never captured.'],
        ['Privacy, limits and the final checklist', 'The PDF is read by pdf.js in the browser and the ZIP is built with JSZip. No file is uploaded and there is no remote conversion queue. Password-protected files must be unlocked first. This tool does not OCR, repair damaged PDFs or preserve annotations as editable objects. Before downloading, choose the format, DPI and page range deliberately. After downloading, verify the archive, count the images and inspect representative pages. Keep both the PDF and the extracted folder until the images have been used successfully.']
      ]
    }
  },
  {
    slug: 'pdf-reorder-pages', name: 'PDF Reorder Pages', icon: 'pages', tone: '',
    desc: 'Rearrange PDF pages by dragging preview cards or typing an exact page order.',
    h1: 'Reorder PDF Pages', lede: 'Put scanned pages, report sections or presentation sheets in the right sequence without uploading the file.',
    title: 'Reorder PDF Pages Locally with Drag and Drop', description: 'Arrange PDF pages using preview cards or an exact page order list. Runs locally in your browser with no upload.',
    metaTitle: "PDF Reorder Pages | ReelFlow Toolkit",
    ogTitle: 'PDF Reorder Pages - Local Page Arrangement', ogDescription: 'Drag page cards or enter an exact sequence to rearrange a PDF in your browser.',
    ldDescription: 'Reorder PDF pages locally with visual drag-and-drop controls or a precise page number list.',
    metaDescription: "Arrange PDF pages using preview cards or an exact page order list. Runs locally in your browser with no upload.",
    primaryKeyword: "PDF Reorder Pages",
    relatedTerms: ["page order","drag and drop","preview cards"],
    guideMetaTitle: "PDF Reorder Pages - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Arrange PDF pages using preview cards or an exact page order list. Runs locally in your browser with no upload.",
    guidePrimaryKeyword: "PDF Reorder Pages",
    guideRelatedTerms: ["page order","drag and drop","preview cards"],
    faq: [
      ['Can I repeat or remove a page while reordering?', 'Every page must appear exactly once in the exact order list. Repeat or remove pages in a separate step.'],
      ['What happens beyond the preview limit?', 'Use the exact order field for documents longer than the rendered preview. The tool still reads every page.'],
      ['Does dragging change page quality?', 'No. Pages are copied as PDF objects, so text and vectors are not rasterised.']
    ],
    related: [['pdf-delete-pages', 'Remove pages you do not need'], ['pdf-contact-sheet', 'Review page order visually'], ['pdf-tools', 'Merge or split documents']],
    guide: {
      takeaways: ['Drag cards for short documents; use exact order for long ones.', 'Every original page must appear once in the order list.', 'Pages are copied as PDF objects without rasterisation.', 'Only the first 120 pages receive visual preview cards.', 'Bookmarks and interactive links may need review after rearrangement.'],
      faqs: [
        ['Can I type the new page order instead of dragging?', 'Yes. Enter every original page number exactly once, separated by commas. The tool validates the list before creating the PDF.'],
        ['Why are only some pages shown as cards?', 'The preview is capped at 120 pages to protect browser memory. The exact order field supports all pages in the document.'],
        ['Can I duplicate or omit a page?', 'Not in this reordering operation. Every page must appear exactly once. Use the existing split or extract workflow first if you need copies or omissions.'],
        ['Will internal links and bookmarks move correctly?', 'Page content is copied into a new document, but document-level navigation may not be rebuilt. Review links and bookmarks in the result.']
      ],
      sections: [
        ['What reordering solves', 'A scan often captures the back of a page before the next front, a combined report may arrive with its appendix in the middle, and a presentation export may use the wrong sequence. Reordering corrects the structure without editing the words or images on each page. It is a safer operation than manually moving content between documents because the original page objects stay together. The goal is a new reading order, not a redesign of the pages.'],
        ['Using the page cards', 'Choose a PDF to render the preview. Drag a card into a new position, or use its left and right buttons when dragging is inconvenient. The exact order field mirrors the card sequence as numbers, giving you a precise view of the result. On a touch screen, the arrow buttons are often easier than dragging. Work in small sections: place the cover and opening pages first, then move each section as a block. Run the tool only when the order is complete.'],
        ['Typing an exact order', 'For a four-page scan that should read 1,3,2,4, type that sequence into Exact page order. The list must contain each original page number once. Missing, duplicate, non-numeric and out-of-range entries are rejected with a specific message. The parser also understands a descending interval such as 4-1, which is useful for reversing a short stack. It does not support removal or duplication, so check the count before running a long sequence.'],
        ['Working with more than 120 pages', 'Rendering every page as a separate thumbnail can overwhelm a browser, especially when the pages contain large scans. The visual preview therefore stops after 120 cards. That is a display limit, not a document limit: the tool still loads and reorders every page. Write the complete sequence in the field for a long scanner batch. If writing hundreds of numbers is difficult, split the document at section boundaries, reorder the parts and merge them afterward with the existing PDF tools.'],
        ['A worked example for scanned notes', 'A six-page set was scanned in this order: front of sheet 1, back of sheet 1, front of sheet 2, back of sheet 2, front of sheet 3, back of sheet 3. That is already correct. Now imagine the operator scanned both sides of sheet 2 in reverse: 1,2,5,6,3,4. Drag page 3 and page 4 above cards 5 and 6, or type 1,2,3,4,5,6. Download the result and compare it with the paper stack page by page. A quick visual check catches a missing back before the notes are shared.'],
        ['What is preserved and what may change', 'Each kept page is copied as a PDF object, preserving text, vectors and image quality better than rendering screenshots. However, the output is a new page collection. Bookmarks, named destinations, form calculations and internal links may be missing or point to the wrong location. A signed document should be reordered before signing, and an interactive form should be tested after the operation. If navigation is critical, use a full editor with link-repair features and verify every target.'],
        ['Avoiding common sequencing errors', 'A page number in this tool means the page’s position in the input PDF, not a number printed in its footer. If a document already says Page 10 on its first PDF page, type 1 when referring to that page. Read long number lists aloud in groups and compare the list length with the page count. Do not alternate between dragging and typing without checking the mirrored sequence, because a final edit can overwrite a large block. Save intermediate arrangements only after reviewing them.'],
        ['Privacy, performance and final verification', 'The PDF and thumbnails stay in the current browser tab. No upload is required. Password-protected files must be unlocked first. Previewing uses memory, but pages beyond the preview are not rendered. After downloading, inspect the first page, last page and each transition where you moved a block. Look for repeated or skipped content, sideways scans and broken links. Keep the source file until the reordered copy has been reviewed, printed or presented successfully.']
      ]
    }
  },
  {
    slug: 'pdf-watermark', name: 'PDF Watermark', icon: 'text', tone: 'rose',
    desc: 'Add a diagonal or positioned text watermark to selected PDF pages locally.',
    h1: 'Watermark a PDF', lede: 'Label pages as draft, confidential or sample with custom text, angle, size and opacity.',
    title: 'Add a Text Watermark to a PDF Locally', description: 'Add a configurable text watermark to PDF pages with font, rotation, position, colour and opacity controls.',
    metaTitle: "PDF Watermark | ReelFlow Toolkit",
    ogTitle: 'PDF Watermark - Local Draft and Confidential Labels', ogDescription: 'Place custom text watermarks on selected PDF pages without uploading the document.',
    ldDescription: 'Add text watermarks to PDF pages locally with configurable placement, rotation, opacity and standard fonts.',
    metaDescription: "Add a configurable text watermark to PDF pages with font, rotation, position, colour and opacity controls.",
    primaryKeyword: "PDF Watermark",
    relatedTerms: ["text watermark","selected pages","opacity"],
    guideMetaTitle: "PDF Watermark - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Add a configurable text watermark to PDF pages with font, rotation, position, colour and opacity controls.",
    guidePrimaryKeyword: "PDF Watermark",
    guideRelatedTerms: ["text watermark","selected pages","opacity"],
    faq: [
      ['Is a watermark a security control?', 'No. A visible watermark labels a document but does not prevent copying, printing or removal by a PDF editor.'],
      ['Can I use a logo image?', 'No. This tool adds text using standard PDF fonts. Use PDF Add Signature Image for an image overlay.'],
      ['Can I watermark only selected pages?', 'Yes. Enter page ranges, or leave the range empty for the whole document.']
    ],
    related: [['pdf-header-footer', 'Add running text instead'], ['pdf-add-signature', 'Place an image on a page'], ['pdf-background', 'Add a colour or page backdrop']],
    guide: {
      takeaways: ['Watermarks are visible labels, not access controls or redaction.', 'Built-in fonts support common Latin text and punctuation.', 'Low opacity keeps the mark visible without overwhelming content.', 'An empty range applies the watermark to every page.', 'Test placement on one page before marking a large document.'],
      faqs: [
        ['Can a watermark stop someone copying the PDF?', 'No. It is visible content that a PDF editor can remove. Use permissions or access controls for sharing restrictions, and redaction for sensitive content.'],
        ['Can I add an image or logo watermark?', 'No. This tool adds text with built-in standard fonts. The signature tool is designed for placing an image overlay.'],
        ['Which scripts and symbols are supported?', 'Common Latin characters and standard punctuation are supported. Arbitrary Unicode scripts and emoji require an embedded font and a full editor.'],
        ['Can I apply the watermark to selected pages?', 'Yes. Enter a range such as 1,3-5, or leave it empty to mark every page.']
      ],
      sections: [
        ['Choosing a useful watermark', 'A watermark communicates status without changing the body text. DRAFT, CONFIDENTIAL, SAMPLE and DO NOT COPY are common choices because they are short and understandable. A date or version can help distinguish revisions. Avoid long legal paragraphs across a page: they reduce readability and can be cropped in print. The mark should support a workflow, not pretend to enforce one. Anyone with a PDF editor can remove visible content, so a watermark is not a substitute for access control or redaction.'],
        ['Setting text, font and size', 'Enter the exact label in Watermark text. Helvetica and Helvetica Bold are clear for drafts and samples; Times Roman gives a more formal appearance; Courier looks technical or administrative. Font size controls the text height in PDF points. Start around 36 to 48 for a normal A4 or Letter page, then reduce it for small pages or long labels. Built-in fonts are used instead of uploaded files. They support common Latin text but not every Unicode script, so an unsupported character produces a clear error rather than a silent replacement.'],
        ['Position and rotation', 'Diagonal placement is the default because it crosses varied page layouts without sitting only in one corner. Centre, top and bottom positions are also available. Rotation ranges from minus 180 to plus 180 degrees and applies only to Diagonal centre; zero creates a horizontal diagonal label, while the other positions stay horizontal. A large positive angle rises from left to right, while a negative angle falls. Placement follows the visible page edges, including rotation and custom page units, so the chosen corner remains meaningful on landscape pages and cropped scans. Keep the label away from important charts or signatures.'],
        ['Opacity and colour', 'Opacity ranges from 0.05 to 1. A value around 0.15 to 0.25 makes a light grey or coloured mark that does not obscure body text. Increase opacity when the pages are busy or the watermark will be printed in black and white. Colour is useful for brand consistency, but a pale yellow mark may disappear on a monochrome printer. Red can communicate warning, while neutral grey is less distracting. The watermark is drawn over existing content; it does not create a separate editable layer that readers can switch off.'],
        ['A worked example for a review copy', 'A consultant sends a ten-page proposal for internal review. Set text to DRAFT - CLIENT REVIEW, font to Helvetica Bold, size to 42, rotation to 45 degrees, position to diagonal, colour to a medium red and opacity to 0.18. Leave the range empty to mark all pages. Download the result and inspect the cover, a dense table page and a page with a signature area. If the text covers a figure caption, lower the opacity or shorten the label. Keep the clean source separate from the marked review copy.'],
        ['Understanding the limits of a visible mark', 'The operation adds text drawing instructions to the existing pages. It does not flatten the document, password-protect it, disable printing or remove metadata. It also does not detect whether a page already has a watermark. Running the tool twice will add two marks. Watermarks can be hidden by a later page overlay, cropped away or removed by specialist software. For a legal restriction or a confidentiality requirement, combine the visible label with appropriate file access controls and an organisational policy.'],
        ['Printing and accessibility considerations', 'A high-contrast watermark may interfere with selectable text and make the page harder to read for people with low vision. Keep it light and short, and preserve a clean accessible version when needed. A screen reader may encounter the watermark as additional text depending on the PDF reader. Colour alone should not carry the status; the words DRAFT or CONFIDENTIAL communicate the meaning without relying on red or grey. Check grayscale print preview because translucent colours can become darker than expected on paper.'],
        ['Privacy, memory and final checks', 'The PDF is edited in the browser and no document upload occurs. Password-protected files must be unlocked first. The operation is relatively light because it adds text rather than rendering every page, but a large file still needs memory to save. Test one representative page, then apply the range you intend. After downloading, check the first page, last page, any landscape page and a page with dense content. Rename the file clearly, such as proposal-draft-watermarked.pdf, and retain the unmarked source for future edits.']
      ]
    }
  },
  {
    slug: 'pdf-resize-pages', name: 'PDF Resize Pages', icon: 'resize', tone: '',
    desc: 'Resize PDF pages to A4, Letter, Legal, A5 or custom dimensions with fit and stretch modes.',
    h1: 'Resize PDF Pages', lede: 'Convert mixed PDF page sizes to a standard paper format or a custom canvas in your browser.',
    title: 'Resize PDF Pages to Standard or Custom Sizes', description: 'Resize PDF pages to A4, Letter, Legal, A5 or custom dimensions with fit or stretch scaling, locally.',
    metaTitle: "PDF Resize Pages | ReelFlow Toolkit",
    ogTitle: 'PDF Resize Pages - Local Paper Size Conversion', ogDescription: 'Convert PDF pages to standard paper sizes or a custom canvas without uploading the document.',
    ldDescription: 'Resize PDF pages locally to A4, Letter, Legal, A5 or custom dimensions with proportional fit or stretch modes.',
    metaDescription: "Resize PDF pages to A4, Letter, Legal, A5 or custom dimensions with fit or stretch scaling, locally.",
    primaryKeyword: "PDF Resize Pages",
    relatedTerms: ["paper size","custom dimensions","fit and stretch"],
    guideMetaTitle: "PDF Resize Pages - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Resize PDF pages to A4, Letter, Legal, A5 or custom dimensions with fit or stretch scaling, locally.",
    guidePrimaryKeyword: "PDF Resize Pages",
    guideRelatedTerms: ["paper size","custom dimensions","fit and stretch"],
    faq: [
      ['What is the difference between fit and stretch?', 'Fit preserves the original proportions and leaves margin space; stretch changes the content independently in width and height.'],
      ['Are custom dimensions in points?', 'Yes. Use 595 by 842 for roughly A4 or 612 by 792 for US Letter.'],
      ['Does resizing reduce PDF quality?', 'No. Source pages are embedded as PDF content, not rendered into low-resolution screenshots.']
    ],
    related: [['pdf-page-size-inspector', 'Measure the current pages'], ['pdf-crop-pages', 'Trim margins instead'], ['pdf-contact-sheet', 'Create a thumbnail sheet']],
    guide: {
      takeaways: ['Fit preserves proportions; stretch can distort artwork.', 'Custom width and height are measured in PDF points.', 'Resizing creates new page canvases and embeds the source page.', 'Margin adds breathing room around fitted content.', 'Check both page geometry and visual appearance after conversion.'],
      faqs: [
        ['Should I use fit or stretch?', 'Use fit to preserve proportions and avoid distortion. Stretch fills the target width and height independently and should be reserved for cases where changing proportions is intentional.'],
        ['What units are used for custom dimensions?', 'Custom width and height use PDF points. A4 is approximately 595 by 842 points; Letter is 612 by 792 points.'],
        ['Does resizing rasterise the original page?', 'No. The source page is embedded as a PDF form object, preserving text, vectors and image resolution.'],
        ['Can I resize only certain pages?', 'Yes. Leave the page range empty for all pages or enter ranges such as 1-3,8.']
      ],
      sections: [
        ['What resizing a PDF means', 'Resizing changes the page canvas, not just the zoom level in a viewer. The tool creates a destination page at the chosen dimensions and draws the source page onto it. This is useful when a file mixes A4 and Letter, when a scan uses an unusual paper size, or when a document must fit a publication template. It is different from cropping, which hides part of the existing page, and from editing, which moves individual objects.'],
        ['Choosing a standard preset', 'A4 is used in most countries outside North America; Letter is common in the United States, Canada and parts of Latin America. Legal and A5 are available for forms and small handouts. Choose the format required by the recipient or printer rather than the one that merely looks familiar. A4 and Letter are close in area but differ in width and height, so fit mode may leave a small margin even though the difference looks minor. The page size inspector can confirm the source dimensions before conversion.'],
        ['Fit versus stretch', 'Fit scales the source proportionally so it fits inside the target page. Extra space remains along one dimension, and the Margin field controls that breathing room. Stretch scales width and height independently to fill the available area. It can make circles oval, compress type or distort a face. Use stretch only when the source already has compensating distortion or when a design deliberately calls for it. For reports, contracts, scans and illustrated pages, fit is the safer default.'],
        ['Using custom dimensions and margins', 'Custom dimensions are in PDF points, where 72 points equal one inch. For a 6 by 4 inch canvas, enter 432 by 288. The width and height must be positive and stay within the render and output limits. Margin is also measured in points and reduces the area available to the source page. A 24-point margin gives one third of an inch. Very large margins can leave only a thumbnail of the original page, so check the arithmetic when converting to a small preset like A5.'],
        ['A worked example for a mixed packet', 'A packet contains six Letter pages and two A4 inserts. The printer requires US Letter. Choose Letter, Fit and a small margin such as 12 points, then run the tool on all pages. The original Letter pages should appear nearly unchanged, while the A4 inserts will scale slightly and leave a small horizontal or vertical gap. Open the result in print preview and confirm that no edge content was clipped. If the packet must have zero visible margins, use a margin of 0 and inspect printer hardware limits separately.'],
        ['Quality, rotation and interactive content', 'Embedding the source as a PDF page object avoids rasterising text and vector artwork. It does not, however, guarantee that forms, annotations, links or digital signatures continue to behave after their page is placed inside a new form object. The tool preserves the source page’s visible orientation, including stored rotation and custom page units, on the new destination canvas. A landscape source therefore remains landscape in fit mode rather than needing a separate rotation pass. Test interactive documents in more than one reader, and compare a rotated page with the original after resizing.'],
        ['Avoiding distortion and repeated conversions', 'Every resize pass introduces a new page wrapper. Repeatedly fitting an already reduced page into a smaller target can compound margins and make text unnecessarily small. Work from the original source whenever possible. Compare the result with the source at the same viewer zoom to judge scale, because a new page can look larger on screen simply because the viewer fits it to the window. For a long document, inspect a text page, an image page and the smallest page rather than assuming one setting suits everything.'],
        ['Privacy, limits and verification', 'Processing is local and no PDF is uploaded. Password-protected files must be unlocked first. Embedding pages can increase memory use, and custom dimensions that create very large canvases are refused. After downloading, run the page size inspector and confirm the target dimensions on every page. Check orientation, margins, small text and interactive features. Keep the original PDF until the resized copy has been printed or accepted by its destination system.']
      ]
    }
  },
  {
    slug: 'pdf-crop-pages', name: 'PDF Crop Pages', icon: 'crop', tone: 'amber',
    desc: 'Trim PDF page edges by entering top, right, bottom and left margins in points.',
    h1: 'Crop PDF Pages', lede: 'Remove scanner borders, extra whitespace or unwanted edges from selected PDF pages locally.',
    title: 'Crop PDF Pages by Adjusting Page Margins', description: 'Crop PDF page edges locally with top, right, bottom and left margins measured in PDF points.',
    metaTitle: "PDF Crop Pages | ReelFlow Toolkit",
    ogTitle: 'PDF Crop Pages - Local Edge Trimming', ogDescription: 'Trim scanner borders and extra whitespace from selected PDF pages without uploading the file.',
    ldDescription: 'Crop PDF pages locally by changing media and crop boxes with configurable edge margins.',
    metaDescription: "Crop PDF page edges locally with top, right, bottom and left margins measured in PDF points.",
    primaryKeyword: "PDF Crop Pages",
    relatedTerms: ["page margins","crop box","trim PDF page edges"],
    guideMetaTitle: "PDF Crop Pages - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Crop PDF page edges locally with top, right, bottom and left margins measured in PDF points.",
    guidePrimaryKeyword: "PDF Crop Pages",
    guideRelatedTerms: ["page margins","crop box","trim PDF page edges"],
    faq: [
      ['Does cropping delete the hidden content?', 'No. It changes the visible crop and media boxes; cropped-away objects can remain inside the file.'],
      ['What units are the margins?', 'Margins are in PDF points. One point equals 1/72 inch.'],
      ['Can I crop only selected pages?', 'Yes. Enter page ranges or leave the field empty to crop every page.']
    ],
    related: [['pdf-page-size-inspector', 'Measure before cropping'], ['pdf-resize-pages', 'Move content to a new canvas'], ['pdf-delete-pages', 'Remove whole pages']],
    guide: {
      takeaways: ['Crop margins are measured in PDF points.', 'An empty range crops every page.', 'Cropping changes visible boxes but is not redaction.', 'At least one point of page width and height must remain.', 'Margins follow the visible page edges, including stored rotation.'],
      faqs: [
        ['Does cropping permanently erase the hidden edges?', 'No. Cropping changes the page crop and media boxes. Hidden objects may still exist in the file and could be recovered by another tool.'],
        ['What units should I use?', 'Enter margins in PDF points. There are 72 points in an inch, so 36 points is half an inch.'],
        ['Can I crop only part of the document?', 'Yes. Enter page ranges such as 1-5,8 or leave the range empty for all pages.'],
        ['What happens if I crop too far?', 'The tool rejects margins that would leave no positive width or height, rather than producing an invalid page.']
      ],
      sections: [
        ['Cropping versus resizing', 'Cropping hides the outer part of an existing page by changing its visible boundaries. Resizing creates a new canvas and scales the original page onto it. Use crop when a scanner added a border, a scan includes extra desk space or a page has intentional outer whitespace. Use resize when the entire page must fit a different paper format. The two operations can be combined, but cropping first reduces the amount of content that later needs to scale.'],
        ['Understanding the four margins', 'Top removes space from the upper edge, right from the right edge, bottom from the lower edge and left from the left edge. All values are in PDF points and start at zero. Enter 36 for half an inch, 18 for a quarter inch or 9 for one eighth. The tool updates the media and crop boxes together, which makes the visible page match the trimmed geometry in common readers. Test a small change before removing a large border.'],
        ['A safe method for scanner borders', 'Measure the page with the page size inspector, then estimate how much blank edge the scan added. Start with 18 to 36 points on the affected sides and run the tool. Inspect the output at high zoom. If useful content is too close to an edge, reduce the margin and run again from the original. Do not repeatedly crop the same downloaded copy, because each pass removes more content and makes correction harder. Keep a consistent border around text and images rather than trimming to the exact ink boundary.'],
        ['A worked example for a photographed document', 'A phone photograph saved as a PDF page includes about half an inch of tabletop around a letter. Enter 36 for top, right, bottom and left, then crop the page. The page becomes smaller and the letter fills more of the visible area. If a corner of the letter disappears, the photograph was not perfectly aligned; use a smaller margin or correct the perspective in an image editor first. The crop tool does not straighten a skewed photo, remove shadows or recognise where the paper ends.'],
        ['Why cropping is not redaction', 'Changing page boxes controls what readers display. It does not guarantee that cropped-away text or images are deleted from the PDF object structure. A determined recipient may be able to expand the boxes or extract hidden content. Never use crop to conceal a password, account number, signature or private paragraph that must remain secure. Use a redaction workflow that removes the underlying content and then verify the sanitised file. This distinction is especially important for legal, medical and financial documents.'],
        ['Rotation and unusual page geometry', 'Margins follow the edges a reader sees, not the unrotated storage coordinates. On a page rotated 90 or 270 degrees, Top still means the visible top and Right still means the visible right, so a sideways scan can be cropped directly without a separate rotation pass. Existing crop boundaries are respected and custom UserUnit scaling is applied before the trim. A wide insert can still need different margins from portrait pages, so inspect mixed geometry and use page ranges when one global setting would not suit every page.'],
        ['Quality and interactive features', 'Cropping does not rasterise the remaining page content. Text, vectors and image resolution are preserved. However, changing boxes can hide annotations, links or form controls that sit near the removed edge. It can also change how a viewer chooses its zoom and print area. A digital signature may cover a broader region than the visible page, so edit unsigned documents before signing. After cropping, test links, form fields and print preview rather than assuming the visible page is the only affected element.'],
        ['Privacy, limits and final checks', 'The PDF is processed locally with no upload. Password-protected files must be unlocked. Margins that consume the entire width or height are rejected. Very large documents still require memory to save even though pages are not rendered. After downloading, inspect all four edges on every page size and rotation type. Check that text is not clipped and that no required footer or page number disappeared. Keep the original because hidden content remains in the cropped output and the trim cannot always be reversed.']
      ]
    }
  },
  {
    slug: 'pdf-contact-sheet', name: 'PDF Contact Sheet', icon: 'preview', tone: 'mint',
    desc: 'Create thumbnail contact sheets from PDF pages with adjustable columns, margins and labels.',
    h1: 'Create a PDF Contact Sheet', lede: 'Turn a long PDF into compact thumbnail pages for review, handoff or visual indexing.',
    title: 'Create PDF Contact Sheets with Page Thumbnails', description: 'Build PDF contact sheets locally with adjustable columns, paper size, margins, gaps and page labels.',
    metaTitle: "PDF Contact Sheet | ReelFlow Toolkit",
    ogTitle: 'PDF Contact Sheet - Local Thumbnail Builder', ogDescription: 'Arrange PDF page thumbnails into compact contact sheets with labels and layout controls.',
    ldDescription: 'Create PDF contact sheets from rendered page thumbnails locally with configurable columns and labels.',
    metaDescription: "Build PDF contact sheets locally with adjustable columns, paper size, margins, gaps and page labels.",
    primaryKeyword: "PDF Contact Sheet",
    relatedTerms: ["compact thumbnail","column count","page labels"],
    guideMetaTitle: "PDF Contact Sheet - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Build PDF contact sheets locally with adjustable columns, paper size, margins, gaps and page labels.",
    guidePrimaryKeyword: "PDF Contact Sheet",
    guideRelatedTerms: ["compact thumbnail","column count","page labels"],
    faq: [
      ['Are the thumbnails searchable?', 'No. Contact sheet pages are built from rendered images, so the original text is not selectable in the new PDF.'],
      ['Can I choose the number of columns?', 'Yes. Choose between 1 and 6 columns; rows are calculated to fit the page.'],
      ['Can I include only selected pages?', 'Yes. Use a page range, or leave it empty to include the whole document.']
    ],
    related: [['pdf-page-size-inspector', 'Check the source geometry'], ['pdf-compare', 'Compare two versions visually'], ['pdf-to-zip', 'Export individual page images']],
    guide: {
      takeaways: ['Contact sheets are visual overviews, not searchable replacements for the source.', 'Columns and gaps control thumbnail density.', 'Labels use original PDF page numbers.', 'Rendering many pages can use substantial browser memory.', 'Keep the source PDF for detailed reading and printing.'],
      faqs: [
        ['Can I search the text on a contact sheet?', 'No. Thumbnails are rendered as images. Use the original PDF when you need selectable or searchable text.'],
        ['How many columns can I use?', 'Choose 1 to 6 columns. The layout automatically creates as many rows as fit on the target paper size.'],
        ['Can labels show original page numbers?', 'Yes. Enable page labels to print the source page number below each thumbnail.'],
        ['Can I include selected pages?', 'Yes. Enter ranges such as 1-12,15 or leave the range empty to use the whole PDF.']
      ],
      sections: [
        ['What a contact sheet is for', 'A contact sheet is a compact visual index of a longer document. It helps a reviewer spot missing pages, repeated scans, blank inserts or an unexpected orientation without paging through the entire file. Designers use it for quick art approval, operations teams use it for handoff and archivists use it as a visual inventory. It is not a reading copy: thumbnails are too small for body text. Always retain the original PDF for detailed work.'],
        ['Choosing paper size and columns', 'A4 and Letter are available as the output page size. Two columns create large thumbnails that show layout well; four or five columns fit more pages per sheet; six is useful for a quick overview but makes fine detail hard to see. More columns also create more rows, so the tool calculates how many cells fit inside the margins. Start with four columns for an ordinary report. If the goal is to inspect diagrams or signatures, reduce to two or three columns instead of relying on zoom alone.'],
        ['Margins, gaps and page labels', 'Margin is the empty space around the outer edge of the sheet. Gap is the space between thumbnail cells. Both are measured in points; a 24-point margin is one third of an inch. Larger gaps make labels easier to read but reduce thumbnail size. Page labels display the original PDF page number below each image, which helps locate a page in the source. Mixed page proportions are preserved within each cell, so a landscape thumbnail may be shorter than a portrait thumbnail in the same row.'],
        ['How the thumbnails are made', 'Each source page is rendered into a canvas and embedded as an image in the new PDF. The process is sequential to avoid starting every page at once. Rendering resolution is chosen for useful screen review rather than print-quality artwork. Because the result is image-based, text is not selectable, links do not work and forms are not interactive. This is acceptable for an overview but important for accessibility: a contact sheet should not be the only copy of information that readers need.'],
        ['A worked example for document review', 'A 48-page training manual needs a two-page visual review. Choose A4, four columns, a 24-point margin, an 8-point gap and page labels. The resulting sheets show every page with its original number. The reviewer spots that page 17 is blank and page 33 appears twice. They open the source at those numbers and correct the scan. The contact sheet itself is not edited; it is the map that makes the detailed check faster. Save it beside the source with a name such as training-manual-contact-sheet.pdf.'],
        ['Memory and long documents', 'Rendering hundreds of image-heavy pages can consume more memory than a simple PDF edit. The progress indicator shows which page is being prepared. Close unrelated tabs and split a very large document into ranges if the browser becomes slow. The 250 MB file guard does not guarantee a successful render on a low-memory device. Lowering the column count does not necessarily reduce total memory because every selected source page is still rendered once; splitting the range is the more effective remedy.'],
        ['Reading the layout accurately', 'A contact sheet preserves page proportions but does not preserve exact scale. A short one-page document and a long appendix page can appear similar in cell height even though their printed dimensions differ. Use the page size inspector when physical size matters. Blank-looking cells may represent a genuinely blank page, a rendering problem or content placed outside the visible crop. Open the source before deciding. Labels count original page positions, not printed footer numbers or a custom section sequence.'],
        ['Privacy, limits and final verification', 'The source and thumbnails remain in the browser; no upload or remote rendering service is used. Password-protected PDFs must be unlocked. The tool does not OCR, repair broken PDFs or preserve interactive features. After downloading, count the thumbnails, compare the labels with the selected range and inspect a text page, an image page and any rotated page. Keep the original PDF alongside the contact sheet so readers can move from the overview to the full content.']
      ]
    }
  },
  {
    slug: 'pdf-compare', name: 'PDF Compare / Visual Diff', icon: 'contrast', tone: 'rose',
    desc: 'Compare two PDFs visually, highlight changed pixels and produce a difference report.',
    h1: 'Compare PDFs Visually', lede: 'Find pages that look different between two PDF versions and download a visual difference report.',
    title: 'Compare Two PDFs with Visual Differences', description: 'Compare PDF pages visually, highlight changed pixels and create a difference report locally with no upload.',
    metaTitle: "PDF Compare / Visual Diff | ReelFlow Toolkit",
    ogTitle: 'PDF Compare - Local Visual Difference Report', ogDescription: 'Compare two PDF versions page by page and highlight visible changes in your browser.',
    ldDescription: 'Compare two PDFs visually using local page rendering, pixel differences and a downloadable report.',
    metaDescription: "Compare PDF pages visually, highlight changed pixels and create a difference report locally with no upload.",
    primaryKeyword: "PDF Compare / Visual Diff",
    relatedTerms: ["visual diff","changed pixels","difference report"],
    guideMetaTitle: "PDF Compare / Visual Diff - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Compare PDF pages visually, highlight changed pixels and create a difference report locally with no upload.",
    guidePrimaryKeyword: "PDF Compare / Visual Diff",
    guideRelatedTerms: ["visual diff","changed pixels","difference report"],
    faq: [
      ['Does this compare text meaning?', 'No. It compares rendered page pixels, so it finds visible changes rather than semantic wording differences.'],
      ['What if the PDFs have different page counts?', 'Missing or extra pages are reported as count differences.'],
      ['Why can unchanged pages appear different?', 'Font substitution, antialiasing, annotations or rendering engines can produce small pixel differences. Adjust the threshold.']
    ],
    related: [['diff-compare', 'Compare two blocks of text'], ['pdf-page-size-inspector', 'Check geometry differences'], ['pdf-metadata-viewer', 'Inspect document properties']],
    guide: {
      takeaways: ['The tool compares rendered pixels, not the meaning of text.', 'Different page counts are reported before pixel comparison.', 'The tolerance threshold reduces noise from antialiasing.', 'Small rendering differences can still appear on unchanged content.', 'A changed-pixel result is a review prompt, not proof of an edit.'],
      faqs: [
        ['Does the comparison understand which words changed?', 'No. It compares rendered page pixels. It can show where a page looks different but does not identify the semantic meaning of the edit.'],
        ['What happens when page counts differ?', 'The report includes a page-count difference. Shared pages are still rendered for visual comparison, while extra pages have no counterpart.'],
        ['Why do unchanged pages show differences?', 'Antialiasing, font substitution, annotations and renderer versions can create small pixel differences. Raise the tolerance threshold to reduce noise.'],
        ['Can it compare scanned PDFs?', 'Yes. Scanned pages are compared as images. It does not OCR the text or judge whether two different scans have the same wording.']
      ],
      sections: [
        ['What visual comparison measures', 'The tool opens two PDFs, renders corresponding pages at a bounded resolution and compares their pixels. A page is changed when enough pixels exceed the chosen colour-difference tolerance. This is useful for spotting a replaced logo, a shifted paragraph, a missing signature or a changed chart. It does not read the sentence and explain that a price changed from ten to twelve. Think of it as a visual review aid, not an intelligent semantic diff.'],
        ['Preparing two meaningful versions', 'Choose an original and a revised copy with clear names. If one file has been printed to PDF through a different driver, even unchanged content may render with different fonts or spacing. For the cleanest comparison, use two exports from the same workflow. Check page counts first: a missing page changes every later page number, so a simple one-to-one comparison can produce misleading changes after the deletion. In that case, compare the documents in sections or reorder the revised copy before running the visual check.'],
        ['Tolerance and false positives', 'Text rendering uses antialiasing, which can place slightly different grey pixels along the same letter edge. A low threshold notices these tiny changes and may mark otherwise identical pages. Raise the tolerance when the report is noisy. A lower threshold is useful when you expect subtle changes to a line or a small graphic. No threshold is universally correct: start in the middle, inspect representative changed pages and adjust. The percentage is a signal for review, not a confidence score about the importance of the edit.'],
        ['Page count and size differences', 'The summary reports the page count for each file. If one PDF has extra pages, those pages have no counterpart in the other version and are identified as count differences. Shared pages with different visible dimensions are also marked changed, even when their rendered pixels happen to match, because the geometry itself changed. Use the page size inspector to distinguish that case from a content edit. Normalise page size, crop and rotation before a detailed pixel comparison when you want to isolate wording or artwork changes.'],
        ['Reading the difference previews', 'Changed-page previews show a visual treatment of the differences, and the summary gives page-level counts or percentages. Open the preview at a larger size when the change is small. A red or highlighted region tells you where rendered pixels differ, not why they differ. Compare the original and revised pages side by side before approving the change. Fonts, line wrapping, page numbers and annotations can shift large regions without any wording changing.'],
        ['A worked example for a revised proposal', 'A client returns a proposal with one changed fee and a replaced cover image. Upload nothing: choose both PDFs locally, set a moderate tolerance and run Compare. The cover should show a broad changed region around the artwork, while the pricing page should show a smaller region around the fee. If every page is marked, inspect the render dimensions and fonts first. Download the visual report for the review meeting, but keep the two source PDFs so the reviewer can verify the exact change in context.'],
        ['Limits for legal and accessibility review', 'Pixel comparison cannot prove that two documents are legally equivalent, that hidden metadata is unchanged or that text has the same meaning. It also does not compare tags, reading order, form behaviour or embedded attachments. A visually identical PDF can have different accessibility structure, and a visually changed PDF can differ only because of a harmless rendering update. For contracts or regulated documents, combine this tool with text review, metadata inspection and the organisation’s required approval process.'],
        ['Privacy, performance and a repeatable check', 'Both files are rendered in the current browser tab, with no upload. Password-protected PDFs must be unlocked. Rendering is capped to a bounded base dimension to control memory, which means very fine changes may not be visible. For a repeatable audit, record the file names, page counts, tolerance and changed-page list. Save the report and source versions together. If the result is unexpected, rerun from the same originals with a slightly different tolerance rather than editing one file until the comparison looks cleaner.']
      ]
    }
  },
  {
    slug: 'pdf-add-signature', name: 'PDF Add Signature Image', icon: 'text', tone: '',
    desc: 'Draw or upload a signature image and place it on selected PDF pages locally.',
    h1: 'Add a Signature Image to PDF', lede: 'Draw a signature or upload a transparent PNG, then place it on a PDF without sending the document anywhere.',
    title: 'Add a Signature Image to a PDF Locally', description: 'Draw or upload a signature and place it on selected PDF pages with size, position, opacity and margin controls.',
    metaTitle: "PDF Add Signature Image | ReelFlow Toolkit",
    ogTitle: 'PDF Add Signature Image - Browser Placement', ogDescription: 'Draw or upload a signature image and place it on a PDF locally with no upload to a server.',
    ldDescription: 'Place a drawn or uploaded signature image on selected PDF pages locally with configurable size and position.',
    metaDescription: "Draw or upload a signature and place it on selected PDF pages with size, position, opacity and margin controls.",
    primaryKeyword: "PDF Add Signature Image",
    relatedTerms: ["draw a signature","signature image","placement on each selected page"],
    guideMetaTitle: "PDF Add Signature Image - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Draw or upload a signature and place it on selected PDF pages with size, position, opacity and margin controls.",
    guidePrimaryKeyword: "PDF Add Signature Image",
    guideRelatedTerms: ["draw a signature","signature image","placement on each selected page"],
    faq: [
      ['Is this a cryptographic digital signature?', 'No. It places a visible image overlay and does not create a certificate-based digital signature.'],
      ['Can I draw directly on the page?', 'No. Draw in the signature box, then choose a position such as bottom right.'],
      ['Which image formats can I upload?', 'PNG and JPG are accepted. A transparent PNG usually gives the cleanest result.']
    ],
    related: [['pdf-watermark', 'Add a text status mark'], ['pdf-header-footer', 'Add names and dates'], ['pdf-background', 'Add a presentation backdrop']],
    guide: {
      takeaways: ['This adds a visible image, not a certificate-based digital signature.', 'Draw in the signature box or upload a PNG/JPG.', 'Width is a percentage of the PDF page width.', 'Position and margin determine placement on each selected page.', 'Use the tool only where a visible signature image is acceptable.'],
      faqs: [
        ['Is this the same as a digital signature?', 'No. It embeds a visible signature image. It does not use a cryptographic certificate, signer identity or tamper-evident signature validation.'],
        ['Can I draw directly on the PDF preview?', 'No. Draw in the signature panel first, then choose a placement such as bottom right. This keeps the signature reusable across selected pages.'],
        ['What image formats are accepted?', 'PNG and JPG are accepted. PNG with a transparent background usually produces the cleanest overlay.'],
        ['Can I place the signature on selected pages?', 'Yes. Enter a page range or leave it empty to place the image on every page.']
      ],
      sections: [
        ['Visible signature versus digital signature', 'This tool places a signature image on a PDF page. It can reproduce the appearance of a handwritten mark, but it does not create a certificate-based digital signature with signer identity, timestamp and tamper evidence. That distinction matters for contracts, tax forms and regulated submissions. Use the tool only when the recipient accepts an image signature. When a cryptographic signature is required, use an approved signing service or PDF software that supports certificates.'],
        ['Drawing a signature in the browser', 'Use a mouse, stylus or finger to draw inside the signature box. Start with a simple mark and leave a little transparent space around it; excessive whitespace makes the placed signature smaller than expected. The canvas uses pointer events and scales coordinates to its internal resolution. Clear removes the drawing so you can start again. On a touch screen, test the line with a short stroke before completing it. The drawn image is kept in the tab and is not uploaded.'],
        ['Uploading a signature image', 'Choose PNG or JPG from your device. PNG is preferable when the background is transparent because it will not cover text with a white rectangle. If you use JPG, the background becomes part of the image and may be visible on the page. Crop the image around the actual signature before placing it. The tool does not remove backgrounds automatically, trace handwriting or convert a photo into a vector. Prepare a clean image in an image editor if the scan has shadows or a coloured paper background.'],
        ['Width, position, margin and opacity', 'Width is a percentage of the visible PDF page width. Transparent margins around a PNG or drawing are trimmed before sizing, so the actual ink receives that percentage; a JPG background remains part of the image. Twenty percent is a reasonable starting point for a normal signature, but the right size depends on the available signature field. Positions include bottom right, bottom centre, bottom left, top right and centre. Margin moves the image inward from the visible page edge in PDF points. Placement accounts for stored rotation and custom page units. Opacity below 1 makes the image translucent, which can imitate some ink styles but can also make a signature too faint. Keep opacity at 1 for formal clarity unless a lighter mark is intentional.'],
        ['A worked example for an approval page', 'A one-page approval form has a blank line at the lower right. Draw a signature, set width to 18 percent, choose bottom right, use a 36-point margin and keep opacity at 1. Run the tool and download the PDF. Open the result and check that the signature sits above the line, does not cover the date field and remains legible in print preview. If the signature is too wide, return to the source PDF and reduce the width rather than trying to repair the placed image afterward.'],
        ['Selecting pages responsibly', 'An empty range places the same image on every page. That is convenient for initials or a repeated approval mark, but it can be inappropriate for a multi-page contract where only the execution page should be signed. Enter the exact page range and verify it against the document. The tool does not detect signature fields, route the document to recipients or prevent a later page from being replaced. Keep a copy of the unsigned source and a clearly named signed output so the approval state is obvious.'],
        ['Legal, privacy and security considerations', 'A signature image can be copied and reused by anyone who obtains the file. Store it carefully and do not upload it to untrusted services. This browser tool processes it locally, but the signed PDF still needs secure storage and sharing. The image does not prove who drew it, and a recipient cannot use it to verify signer identity through a certificate chain. For high-value agreements, follow the required signing workflow and retain evidence such as an audit trail, timestamp or verified account record.'],
        ['Final checks and troubleshooting', 'Placement follows the visible page edges on rotated pages, so bottom right remains the lower-right corner a reader sees. If the mark is not where you expect, confirm the selected position, range and margin instead of rotating the PDF first. If a JPG leaves a white box, replace it with a transparent PNG. If the signature is too small, increase the width percentage or reduce the margin. After downloading, inspect the selected pages at normal zoom and in print preview. Confirm that no date, label or important text is covered. Keep the unsigned original and the signature source image in a secure location.']
      ]
    }
  },
  {
    slug: 'pdf-grayscale', name: 'PDF Grayscale / Black & White', icon: 'contrast', tone: '',
    desc: 'Convert PDF pages to grayscale or thresholded black-and-white images locally.',
    h1: 'Convert PDF to Grayscale or Black & White', lede: 'Create a monochrome PDF for economical printing, archival previews or a cleaner visual style.',
    title: 'Convert PDF to Grayscale or Black and White Locally', description: 'Turn PDF pages into grayscale or high-contrast black-and-white images and download a new PDF locally.',
    metaTitle: "PDF Grayscale / Black & White | ReelFlow Toolkit",
    ogTitle: 'PDF Grayscale and Black-and-White Conversion', ogDescription: 'Convert PDF pages to grayscale or thresholded black-and-white locally without uploading the file.',
    ldDescription: 'Convert PDF pages to grayscale or thresholded black-and-white images locally and rebuild a PDF.',
    metaDescription: "Turn PDF pages into grayscale or high-contrast black-and-white images and download a new PDF locally.",
    primaryKeyword: "PDF Grayscale / Black & White",
    relatedTerms: ["grayscale","black-and-white","threshold"],
    guideMetaTitle: "PDF Grayscale / Black & White - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Turn PDF pages into grayscale or high-contrast black-and-white images and download a new PDF locally.",
    guidePrimaryKeyword: "PDF Grayscale / Black & White",
    guideRelatedTerms: ["grayscale","black-and-white","threshold"],
    faq: [
      ['Does this preserve selectable text?', 'No. Pages are rebuilt from images, so text, links, forms and vectors become part of the rendered picture.'],
      ['What does the threshold do?', 'It sets the brightness cutoff between black and white when Black & White mode is selected.'],
      ['Can I convert only some pages?', 'Yes. Use page ranges or leave the field empty for the whole document.']
    ],
    related: [['pdf-to-zip', 'Export page images instead'], ['scanned-pdf', 'Create a scanned-style PDF'], ['pdf-resize-pages', 'Adjust page size before conversion']],
    guide: {
      takeaways: ['The output is image-based and loses selectable text.', 'Grayscale preserves tonal shading; black-and-white uses a threshold.', 'Higher DPI preserves more detail but uses more memory.', 'An empty range converts every page.', 'Use the original PDF when search, links or forms matter.'],
      faqs: [
        ['Will text remain searchable or selectable?', 'No. Every page is rendered and rebuilt as an image. Use OCR afterward if you need searchable text.'],
        ['When should I choose black-and-white mode?', 'Choose it for high-contrast forms, line art or economical monochrome printing when you are willing to lose grey shading.'],
        ['What does the threshold control?', 'It sets the brightness cutoff. Pixels darker than the threshold become black and lighter pixels become white.'],
        ['Can I convert selected pages?', 'Yes. Enter ranges such as 1-3,7 or leave the range empty for all pages.']
      ],
      sections: [
        ['Why convert a PDF to monochrome', 'Grayscale removes colour while preserving the tonal differences between dark and light areas. Black-and-white conversion goes further and turns each pixel into either black or white. These outputs can reduce colour-printing costs, create a consistent visual style or prepare scans for a system that accepts monochrome images. They are not equivalent to simply selecting a printer’s grayscale option: the tool writes a new image-based PDF that looks monochrome in any viewer.'],
        ['Grayscale versus black-and-white', 'Grayscale is the safer general-purpose choice. Photographs keep their shading, pale colours become different greys and small text remains antialiased. Black-and-white mode uses a threshold and can erase faint lines, light grey labels or subtle shadows. It works well for clean forms, diagrams and high-contrast scans. Do not choose it for a colour chart or a document where grey bands carry meaning unless you have inspected the result and accept the loss.'],
        ['DPI and memory', 'The resolution setting controls how many pixels represent each PDF page. At 150 DPI, text and line art are usually clear enough for screen review and ordinary printing. At 200 or 300 DPI, fine detail improves but every canvas and image becomes much larger. The browser processes pages sequentially, yet a long document can still consume substantial memory. Split the page range or lower the DPI if a large file stalls. Increasing resolution cannot recover detail that is absent from the source scan.'],
        ['Choosing the threshold', 'Threshold is enabled only in black-and-white mode. A value around 128 is a neutral starting point. Raise it to turn more midtones white, which cleans faint noise but can erase pale text. Lower it to keep more shading black, which preserves faint marks but may make the page heavy or muddy. The best value depends on the source. Test a representative page with thin lines, grey fill and small type before converting the whole document. Grayscale mode ignores the threshold because it retains continuous tones.'],
        ['A worked example for a printable form', 'A scanned form contains pale grey instructions, black rules and a coloured header. Choose grayscale at 150 DPI first and inspect the result. If the grey instructions are still clear and the page looks clean, keep grayscale. If the printer produces poor grey shading or the form is intended as a stark black-and-white record, try black-and-white mode with a threshold around 150. Compare thin lines and signature areas. Choose the version that preserves meaning rather than the one that merely looks darker.'],
        ['What the conversion loses', 'Each page is rendered into an image and placed on a new PDF page. Selectable text becomes pixels. Links, form controls, annotations, bookmarks, digital signatures and vector precision are not preserved as interactive features. The output is therefore a visual copy, not an accessible or editable equivalent. OCR can restore a text layer later, but it may introduce recognition errors and does not rebuild forms or links. Keep the source PDF whenever searchability, accessibility or document behaviour matters.'],
        ['Handling colour meaning and accessibility', 'Colour often carries information: red may indicate an error, green may indicate success and shaded cells may distinguish categories. Grayscale preserves some luminance differences but can make categories harder to distinguish. Black-and-white can remove those differences entirely. Review charts and maps before releasing a monochrome version, and add labels or patterns where necessary. For an accessible document, preserve the original colour PDF or provide an equivalent text description rather than relying only on a converted image.'],
        ['Privacy, limits and final verification', 'The PDF is rendered and rebuilt locally, with no upload. Password-protected files must be unlocked. The output can be larger than the source when every page becomes a high-resolution image. After downloading, inspect the first page, a photographic page, a page with thin lines and the last page. Confirm page order and dimensions, and test small text at normal zoom. Keep the original because the conversion is intentionally lossy in document structure.']
      ]
    }
  },
  {
    slug: 'pdf-header-footer', name: 'PDF Header & Footer', icon: 'text', tone: 'amber',
    desc: 'Add centred running headers, footers and optional page numbers to selected PDF pages.',
    h1: 'Add Headers and Footers to PDF', lede: 'Place a document title, confidentiality note or page sequence in the margins of a PDF.',
    title: 'Add a Header and Footer to a PDF Locally', description: 'Add centred headers, footers and page numbers to PDF pages with margin, font size, colour and format controls.',
    metaTitle: "PDF Header & Footer | ReelFlow Toolkit",
    ogTitle: 'PDF Header and Footer - Local Running Text', ogDescription: 'Add document titles, confidentiality notes and page sequences to PDF margins locally.',
    ldDescription: 'Add custom headers, footers and optional page numbers to PDF pages locally with configurable placement.',
    metaDescription: "Add centred headers, footers and page numbers to PDF pages with margin, font size, colour and format controls.",
    primaryKeyword: "PDF Header & Footer",
    relatedTerms: ["running headers","footer text","page numbers"],
    guideMetaTitle: "PDF Header & Footer - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Add centred headers, footers and page numbers to PDF pages with margin, font size, colour and format controls.",
    guidePrimaryKeyword: "PDF Header & Footer",
    guideRelatedTerms: ["running headers","footer text","page numbers"],
    faq: [
      ['Can I add only a header or only a footer?', 'Yes. Leave either text field empty to skip it. Page numbers can also be switched off.'],
      ['Can I use a custom page-number format?', 'Yes. Page X, X and Page X of N are available. Selected pages are numbered from 1 in document order.'],
      ['Does this support arbitrary fonts?', 'No. It uses built-in Helvetica with common Latin characters.']
    ],
    related: [['pdf-page-numbers', 'Add numbers without other text'], ['pdf-watermark', 'Add a diagonal status label'], ['pdf-page-size-inspector', 'Check margin space']],
    guide: {
      takeaways: ['Empty header or footer text skips that element.', 'Page numbering can use Page X, X or Page X of N.', 'Selected pages are numbered from 1 in document order.', 'Built-in Helvetica supports common Latin text.', 'Check narrow margins and rotated pages before printing.'],
      faqs: [
        ['Can I add only one of the two?', 'Yes. Leave Header text or Footer text empty to omit that element. Page numbers are independently optional.'],
        ['How do page-number formats work?', 'Choose Page X, X or Page X of N. The selected pages are numbered from 1 in document order, regardless of printed footer numbers in the source.'],
        ['Can I upload a font for another language?', 'No. The tool uses standard Helvetica, which supports common Latin characters but not arbitrary scripts.'],
        ['Does it flatten the PDF?', 'No. Header and footer text is added as PDF text drawing instructions while existing page content remains intact.']
      ],
      sections: [
        ['Why use a running header and footer', 'A header identifies a document when pages are separated, printed or reviewed out of order. A footer can carry a version, confidentiality note, date or page sequence. Together they make a packet easier to navigate and administer. Unlike a watermark, these elements usually sit in the margins and are intended to remain readable. Choose short, purposeful text rather than filling the space with decorative labels that compete with the document.'],
        ['Setting the text and selected range', 'Enter the document title or section label in Header text and the note or version in Footer text. Leave a field empty to omit it. The page range determines where both elements appear and which pages participate in numbering. Empty means all pages. A range such as 2-10 can number the body while leaving the cover clean. The same selected sequence drives the total, so a report with ten selected pages shows a total of 10 even if the PDF contains additional unnumbered front matter.'],
        ['Choosing page-number formats', 'Page X prints the sequence value with the word Page, X prints only the number, and Page X of N includes the selected-page total. Selected pages always begin at 1 and count upward in document order; there is no separate Start at control. For example, selecting pages 3 to 12 produces Page 1 of 10 through Page 10 of 10 when Page X of N is chosen. The numbering is drawn as visible text, not stored as an automatic PDF page-label scheme. If pages are later moved or deleted, the printed numbers do not update themselves. Add running text near the end of the editing workflow.'],
        ['Font size, margin and colour', 'Built-in Helvetica is used for both running lines. Font size controls their text height, and long lines are reduced automatically to fit the visible page width. Nine or ten points is readable on ordinary paper without dominating the page. Margin moves the centred text inward from the visible page edge in PDF points. A 24- to 36-point margin usually leaves a comfortable gap. Colour can match a brand or create a subtle grey note, but ensure sufficient contrast for print. Dark text is safer than pale grey when the document may be photocopied or printed in monochrome.'],
        ['A worked example for a policy manual', 'A twelve-page policy manual has a cover and contents page that should remain clean. Set Header text to Operations Policy, Footer text to Controlled copy - v2.1, range to 3-12, format to Page X of N, font size to 9 and margin to 28. The centred body pages show Page 1 of 10 through Page 10 of 10, with the footer note separated from the number by a vertical bar. Inspect a page with a table near the bottom and a landscape appendix. If the footer overlaps content, adjust the margin or omit the note on the unusual page.'],
        ['Rotation, existing content and duplicate labels', 'A page with tight margins may already contain a printed footer or letterhead. Adding another line can overlap it or duplicate a page number. Inspect the source before applying a global range. Placement follows the visible page edges, including rotation and custom page units, so the header remains across the top a reader sees. Running the tool twice adds two independent text layers; it does not detect existing headers or update an earlier sequence. Work from the original file.'],
        ['Preservation and accessibility', 'The existing pages remain in place and the new text is drawn on top. This preserves selectable body text, images and vectors better than rebuilding the PDF from screenshots. The added text is ordinary visible content; its reading order and tag structure may not be ideal for screen readers. For an accessible policy or form, verify the result with accessibility software and the organisation’s document standard. Do not rely on a visually neat footer as proof that the PDF is accessible.'],
        ['Privacy, limits and final checks', 'Processing happens locally, with no PDF upload. Password-protected files must be unlocked. Standard fonts support Latin text but not every script or symbol. After downloading, inspect the first selected page, last selected page, any unselected cover and every unusual page size. Check print preview for clipping and overlap. Keep the original until the running text has been reviewed, especially if the document contains signatures, forms or links near the margins.']
      ]
    }
  },
  {
    slug: 'pdf-background', name: 'PDF Background', icon: 'pages', tone: 'mint',
    desc: 'Add a coloured margin around selected PDF pages or place the original content inside a same-size coloured canvas.',
    h1: 'Add a PDF Background', lede: 'Expand pages with a coloured border or keep the visible page size and fit the original content inside a coloured margin.',
    title: 'Add a Colour Background or Border to a PDF', description: 'Add coloured margins around PDF pages locally. Expand the canvas or keep the original size with fit mode.',
    metaTitle: "PDF Background | ReelFlow Toolkit",
    ogTitle: 'PDF Background - Local Colour Layer', ogDescription: 'Add a coloured border or fitted margin around PDF pages without uploading the document.',
    ldDescription: 'Add solid colour margins to selected PDF pages locally with expand or fit sizing.',
    metaDescription: "Add coloured margins around PDF pages locally. Expand the canvas or keep the original size with fit mode.",
    primaryKeyword: "PDF Background",
    relatedTerms: ["coloured margin","background settings","coloured canvas"],
    guideMetaTitle: "PDF Background - ReelFlow Toolkit",
    guideMetaDescription: "Guide: Add coloured margins around PDF pages locally. Expand the canvas or keep the original size with fit mode.",
    guidePrimaryKeyword: "PDF Background",
    guideRelatedTerms: ["coloured margin","background settings","coloured canvas"],
    faq: [
      ['Does a background cover the original content?', 'No. The colour is painted first, then the original visible page is placed inside the coloured margin.'],
      ['What is the difference between Expand and Fit?', 'Expand makes the page larger and adds a border. Fit keeps the visible page size and scales the original content inside a coloured margin.'],
      ['Can I choose selected pages?', 'Yes. Enter page ranges or leave the field empty for the whole PDF.']
    ],
    related: [['pdf-watermark', 'Add a visible status label'], ['pdf-resize-pages', 'Change the page canvas'], ['pdf-header-footer', 'Add running text']],
    guide: {
      takeaways: ['The colour layer is painted before the original page.', 'Expand adds a border around a larger page.', 'Fit keeps the visible page size and creates an inner coloured margin.', 'Border or margin width is measured in PDF points.', 'A background is decorative and does not redact or protect the PDF.'],
      faqs: [
        ['Will the background hide the original content?', 'No. The tool paints the colour first and draws the original visible page inside the margin, so existing content remains visible on top.'],
        ['What is Fit mode?', 'Fit keeps the visible page dimensions and scales the original content proportionally inside a coloured margin. Expand instead increases the page dimensions and preserves the original content size inside a border.'],
        ['Can I apply it to selected pages?', 'Yes. Use page ranges such as 1,4-6 or leave the range empty for every page.'],
        ['Does adding a background remove the white page?', 'The background is placed behind the existing PDF page. Content that has its own opaque white areas will still appear white.']
      ],
      sections: [
        ['What a PDF background changes', 'This tool adds a coloured margin around the original visible page. Expand creates a larger page and places the original content at its existing visible size inside a coloured border. Fit keeps the original visible page dimensions and scales the content proportionally inside a coloured margin. It does not replace the white areas of a scan or recolour the original artwork. Think of it as a new presentation frame rather than a full-page fill behind opaque page content.'],
        ['Expand versus Fit', 'Expand adds the chosen border width on all four sides, so the destination page becomes wider and taller while the original visible content keeps its size. This is useful when you want a frame without shrinking anything. Fit keeps the destination page at the original visible width and height, then scales the content down uniformly to leave the chosen margin. Choose Expand for a larger presentation canvas and Fit when the output must retain the source paper size. The source crop, rotation and custom page units are preserved in both modes.'],
        ['Colour and margin width', 'Use the colour picker to choose a solid margin colour. Light tints work well around dark text, while strong colours can reduce contrast or make a document harder to print. Border or margin width is measured in PDF points and applies on all four sides. A 12-point margin is about one sixth of an inch; 24 points is one third. In Fit mode, a wide margin leaves less room for the original content, so check that small text remains legible. In Expand mode, a wide border increases the final paper dimensions and may affect printing.'],
        ['A worked example for a presentation', 'A five-page workshop handout needs a subtle blue frame. Choose Expand, a medium blue and an 18-point border, then apply it to all pages. The result should look framed without changing the content size. If the handout must stay on its original paper size, choose Fit instead and inspect how much the content shrinks. Review a page with small type, a page with a large image and a rotated page. The colour appears around the visible source page; opaque white areas inside a scan remain white.'],
        ['Understanding white and transparent content', 'A PDF page does not always have an explicit white rectangle. Some pages contain only text and images on an implied transparent canvas, while scanned pages usually contain a full-page white image. This tool does not remove either kind of background. It creates a new coloured canvas and places the original visible page inside it. Opaque white areas therefore remain white, and only the margin or border shows the new colour. If the frame seems absent, check the chosen mode and width rather than assuming the source transparency changed.'],
        ['Printing, contrast and accessibility', 'An added margin uses space and can increase the paper area in Expand mode. Light colours may disappear on a monochrome printer, while dark margins can distract from the document. Keep body text high contrast and provide a clean version for printing when needed. Fit mode can reduce content size, so check small text in print preview. A decorative margin does not improve accessibility or reading order. If the PDF is intended for screen readers, preserve a version without unnecessary visual effects and verify the document’s tags separately.'],
        ['Limits and common mistakes', 'The tool adds a coloured margin but does not remove white image backgrounds, make a scanned page transparent or replace every shaded area. It does not watermark the document, encrypt it or redact information. Running it again adds another frame rather than changing the first colour. If you need a different colour or width, return to the original PDF. Forms, annotations, links and digital signatures may not behave the same after a page is embedded in a new document, so test interactive files after conversion.'],
        ['Privacy, limits and final verification', 'The PDF is processed locally with no upload. Password-protected files must be unlocked. The operation creates new page content and may increase file size modestly, especially when pages contain complex objects. After downloading, inspect a text page, an image page, a rotated page and the last page. Confirm the destination dimensions, check that Fit mode has not made text too small and review the margin in print preview. Keep the original clean PDF for editing, accessibility and everyday sharing.']
      ]
    }
  }
];

function yamlString(value) {
  return JSON.stringify(String(value));
}

function writeIfChanged(filePath, content) {
  if (fs.existsSync(filePath) && fs.readFileSync(filePath, 'utf8') === content) return false;
  fs.writeFileSync(filePath, content);
  return true;
}

function writeGeneratedFile(filePath, content) {
  if (!force && fs.existsSync(filePath)) return false;
  return writeIfChanged(filePath, content);
}

function readPostFrontmatter(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, 'utf8');
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? loadYaml(match[1], { schema: JSON_SCHEMA }) : null;
}

function guideMarkdown(tool, existing = null) {
  const config = pdfConfig[tool.slug];
  const intro = `${tool.lede} This guide explains the controls, a practical workflow and the limits that matter before you share the result. The [${tool.name} tool](/${tool.slug}/) opens the document in your browser, performs the work locally and returns a download or copyable report. There is no document upload, remote conversion queue or account. Keep the original file until you have checked the output in a PDF reader and, where relevant, in print preview.`;
  const sections = [...tool.guide.sections, [
    'A repeatable preflight and postflight check',
    `Start by confirming the file name, page count and purpose. Unlock a protected PDF in a trusted reader, keep an untouched copy and choose the smallest page range that completes the job. Review every control before running ${tool.name}; a clear error is safer than guessing. After the run, open the downloaded file, inspect its first and last pages and test each changed page type. Use the related tools only when they solve a separate need. Record the output name and any limitations, then keep the source and result together until the workflow is accepted.`
  ], [
    'Choosing the output and keeping a clean source',
    `The final file should have a name that describes its state, such as reviewed, cleaned, resized or numbered, rather than another vague copy of the original. Place it beside the source only when that arrangement will not confuse later users; otherwise, move it into a clearly labelled output folder. Check the downloaded file size as well as its appearance, because a surprisingly large result can signal unnecessary rendering while an unexpectedly small result can indicate missing pages. If the operation is part of a repeatable team process, write down the exact ${config.runLabel.toLowerCase()} settings, page range and verification result. That short record lets another person reproduce the decision without guessing. Never treat the browser result as a replacement for a required backup, and never overwrite the only original while experimenting.`
  ]];
  const sectionMarkdown = sections.map(([heading, text], index) => {
    let figure = '';
    if (index === 1) {
      figure = `\n\n<figure>\n  <img src="/assets/img/blog/${tool.slug}/workflow.svg" alt="Workflow for ${tool.name}: local input, browser processing and downloadable output" width="1200" height="675" loading="lazy">\n  <figcaption>The document stays in the browser from input through the final download.</figcaption>\n</figure>`;
    }
    if (index === 4) {
      figure = `\n\n<figure>\n  <img src="/assets/img/blog/${tool.slug}/example.svg" alt="Worked example settings and expected result for ${tool.name}" width="1200" height="675" loading="lazy">\n  <figcaption>Choose deliberate settings, run the operation, then verify representative pages.</figcaption>\n</figure>`;
    }
    return `## ${heading}\n\n${text}${figure}`;
  }).join('\n\n');
  const categories = existing?.categories?.length ? existing.categories : ['PDF', 'Workflow'];
  const relatedTerms = existing?.relatedTerms || tool.guideRelatedTerms;
  if (!Array.isArray(relatedTerms) || relatedTerms.length < 2 || relatedTerms.length > 4) {
    throw new Error('PDF guide ' + tool.slug + ' must define 2-4 relatedTerms');
  }
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(existing?.title || tool.title)}`,
    `description: ${JSON.stringify(existing?.description || tool.guideDescription || tool.description)}`,
    `metaTitle: ${JSON.stringify(existing?.metaTitle || tool.guideMetaTitle)}`,
    `metaDescription: ${JSON.stringify(existing?.metaDescription || tool.guideMetaDescription)}`,
    `primaryKeyword: ${JSON.stringify(existing?.primaryKeyword || tool.guidePrimaryKeyword)}`,
    'relatedTerms:',
    ...relatedTerms.map((term) => `  - ${JSON.stringify(term)}`),
    `date: ${existing?.date || '2026-11-28'}`,
    'categories:',
    ...categories.map((category) => `  - ${JSON.stringify(category)}`),
    `cover: assets/img/blog/${tool.slug}/hero.svg`,
    `coverAlt: ${JSON.stringify(tool.name + ' guide cover with a local PDF workflow illustration')}`,
    `coverCaption: ${JSON.stringify('A practical browser workflow for ' + tool.name.toLowerCase() + ', with examples and limits.')}`,
    'takeaways:',
    ...tool.guide.takeaways.map((item) => `  - ${JSON.stringify(item)}`),
    'faq:',
    ...tool.guide.faqs.flatMap(([q, a]) => [`  - q: ${JSON.stringify(q)}`, `    a: ${JSON.stringify(a)}`]),
    '---'
  ].join('\n');
  return `${frontmatter}\n\n${intro}\n\n${sectionMarkdown}\n`;
}

function cmsBlock(tool) {
  const lines = [
    `  - name: page-${tool.slug}`,
    `    label: ${yamlString('Tool page: ' + tool.name)}`,
    `    type: file`,
    `    path: src/_data/toolpages/${tool.slug}.json`,
    '    fields:',
    '      - name: metaTitle',
    '        label: SEO title (maximum 60 characters)',
    '        type: string',
    '        required: true',
    '        options:',
    '          maxlength: 60',
    '      - name: description',
    '        label: SEO description (40-160 characters)',
    '        type: text',
    '        required: true',
    '        options:',
    '          maxlength: 160',
    '      - name: primaryKeyword',
    '        label: Primary keyword',
    '        type: string',
    '        required: true',
    '      - name: relatedTerms',
    '        label: Related terms (2-4)',
    '        type: string',
    '        list: true',
    '        required: true',
    '      - name: ogTitle',
    '        label: Social share title',
    '        type: string',
    '      - name: ogDescription',
    '        label: Social share description',
    '        type: text',
    '      - name: ldDescription',
    '        label: Structured data description',
    '        type: text',
    '      - name: breadcrumb',
    '        label: Breadcrumb label',
    '        type: string',
    '      - name: kicker',
    '        label: Kicker',
    '        type: string',
    '      - name: h1',
    '        label: Page heading',
    '        type: string',
    '      - name: lede',
    '        label: Intro paragraph',
    '        type: text',
    '      - name: faq',
    '        label: FAQ items',
    '        type: object',
    '        list: true',
    '        fields:',
    '          - name: q',
    '            label: Question',
    '            type: string',
    '          - name: a',
    '            label: Answer',
    '            type: text',
    '      - name: related',
    '        label: Next tools',
    '        type: object',
    '        list: true',
    '        fields:',
    '          - name: slug',
    '            label: Tool slug',
    '            type: string',
    '          - name: letter',
    '            label: Letter tile',
    '            type: string',
    '          - name: tone',
    '            label: Tile colour',
    '            type: select',
    '            options:',
    '              values:',
    '                - name: ""',
    '                  label: Blue (default)',
    '                - name: mint',
    '                  label: Mint',
    '                - name: amber',
    '                  label: Amber',
    '                - name: rose',
    '                  label: Rose',
    '          - name: note',
    '            label: Note',
    '            type: string',
    ''
  ];
  return lines.join('\n');
}

let generatedFiles = 0;
for (const tool of definitions) {
  const registryIndex = toolsData.tools.findIndex((item) => item.slug === tool.slug);
  const existingTool = registryIndex === -1 ? null : toolsData.tools[registryIndex];
  const pagePath = path.join(root, 'src/_data/toolpages', tool.slug + '.json');
  const postPath = path.join(root, 'src/blog/posts', tool.slug + '.md');
  const existingPage = fs.existsSync(pagePath) ? JSON.parse(fs.readFileSync(pagePath, 'utf8')) : null;
  const existingPost = readPostFrontmatter(postPath);
  const relatedTerms = existingTool?.relatedTerms || existingPage?.relatedTerms || tool.relatedTerms;
  if (!Array.isArray(relatedTerms) || relatedTerms.length < 2 || relatedTerms.length > 4) {
    throw new Error('PDF tool ' + tool.slug + ' must define 2-4 relatedTerms');
  }
  const record = {
    slug: tool.slug,
    url: '/' + tool.slug + '/',
    name: tool.name,
    footerName: tool.name,
    desc: tool.desc,
    tags: existingTool?.tags || [...relatedTerms],
    primaryKeyword: existingTool?.primaryKeyword || existingPage?.primaryKeyword || tool.primaryKeyword,
    relatedTerms: [...relatedTerms],
    icon: tool.icon,
    tone: tool.tone,
    category: existingTool?.category || 'PDF'
  };
  if (registryIndex === -1) toolsData.tools.push(record);
  else Object.assign(toolsData.tools[registryIndex], record);

  const wrapper = `---\nlayout: layouts/base.njk\ncontentKey: ${tool.slug}\nldType: tool\ncontentType: tool\npermalink: /${tool.slug}/\nsitemap: true\nmainClass: wrap\npageScript: tools/pdfsuite.js\n---\n{% include "partials/pdf-suite.njk" %}\n`;
  if (writeGeneratedFile(path.join(root, 'src', tool.slug + '.njk'), wrapper)) generatedFiles += 1;

  const page = {
    metaTitle: existingPage?.metaTitle || tool.metaTitle,
    description: existingPage?.description || tool.metaDescription || tool.description,
    primaryKeyword: existingPage?.primaryKeyword || tool.primaryKeyword,
    relatedTerms: existingPage?.relatedTerms || tool.relatedTerms,
    ogTitle: existingPage?.ogTitle || tool.ogTitle,
    ogDescription: existingPage?.ogDescription || tool.ogDescription,
    ldDescription: existingPage?.ldDescription || tool.ldDescription,
    breadcrumb: tool.name,
    kicker: 'PDF tool',
    h1: tool.h1,
    lede: tool.lede,
    faq: tool.faq.map(([q, a]) => ({ q, a })),
    related: tool.related.map(([slug, note], index) => ({ slug, letter: tool.name.charAt(index), tone: ['mint', 'rose', 'amber'][index], note }))
  };
  if (writeGeneratedFile(pagePath, JSON.stringify(page, null, 2) + '\n')) generatedFiles += 1;
  if (writeGeneratedFile(postPath, guideMarkdown(tool, existingPost))) generatedFiles += 1;

  Object.assign(utilities[tool.slug] || (utilities[tool.slug] = {}), {
    engine: 'pdfsuite',
    operation: tool.slug,
    inputTitle: pdfConfig[tool.slug].inputLabel,
    outputTitle: pdfConfig[tool.slug].resultKind === 'report' ? 'Copyable local report' : pdfConfig[tool.slug].outputName,
    actionLabel: pdfConfig[tool.slug].runLabel,
    fields: pdfConfig[tool.slug].fields
  });
}

writeIfChanged(toolsPath, JSON.stringify(toolsData, null, 2) + '\n');
writeIfChanged(utilitiesPath, JSON.stringify(utilities, null, 2) + '\n');

const cmsPath = path.join(root, '.pages.yml');
let cms = fs.readFileSync(cmsPath, 'utf8');
for (const tool of definitions) {
  const marker = `  - name: page-${tool.slug}\n`;
  const replacement = cmsBlock(tool);
  const start = cms.indexOf(marker);
  if (start === -1) {
    const insertionPoint = cms.indexOf('  - name: posts\n');
    if (insertionPoint === -1) throw new Error('Pages CMS posts section is missing.');
    cms = cms.slice(0, insertionPoint) + replacement + cms.slice(insertionPoint);
    continue;
  }
  const next = cms.indexOf('\n  - name: ', start + marker.length);
  const end = next === -1 ? cms.length : next + 1;
  cms = cms.slice(0, start) + replacement + cms.slice(end);
}
writeIfChanged(cmsPath, cms);

const count = String(toolsData.tools.length);
const sitePath = path.join(root, 'src/_data/site.json');
const site = JSON.parse(fs.readFileSync(sitePath, 'utf8'));
site.badges.tools = count + ' free tools';
writeIfChanged(sitePath, JSON.stringify(site, null, 2) + '\n');

const homePath = path.join(root, 'src/_data/home.json');
const home = JSON.parse(fs.readFileSync(homePath, 'utf8'));
home.toolsTitle = count + ' tools to start';
for (const key of ['ogDescription']) {
  home[key] = home[key].replace(/\b\d+ free tools\b/g, count + ' free tools');
}
writeIfChanged(homePath, JSON.stringify(home, null, 2) + '\n');

const readmePath = path.join(root, 'README.md');
const readme = fs.readFileSync(readmePath, 'utf8')
  .replace(/\b(?:all )?\d+ (?:free )?tools\b/g, (match) => match.replace(/\d+/, count))
  .replace(/\b\d+ tool pages\b/g, count + ' tool pages')
  .replace(/\b\d+ in total\b/g, count + ' in total');
writeIfChanged(readmePath, readme);

console.log(`Registered ${definitions.length} PDF tools. Total tools: ${toolsData.tools.length}.`);
console.log(`${force ? 'Updated' : 'Created'} ${generatedFiles} generated PDF page, copy or guide files.`);
