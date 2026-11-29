---
title: "Add a Header and Footer to a PDF Locally"
metaTitle: "PDF Header & Footer - ReelFlow Toolkit"
metaDescription: "Guide: Add centred headers, footers and page numbers to PDF pages with margin, font size, colour and format controls."
primaryKeyword: "PDF Header & Footer"
relatedTerms:
  - "running headers"
  - "footer text"
  - "page numbers"
description: "Add centred headers, footers and page numbers to PDF pages with margin, font size, colour and format controls."
date: 2026-11-28
categories:
  - "PDF"
  - "Workflow"
cover: assets/img/blog/pdf-header-footer/hero.svg
coverAlt: "PDF Header & Footer guide cover with a local PDF workflow illustration"
coverCaption: "A practical browser workflow for pdf header & footer, with examples and limits."
takeaways:
  - "Empty header or footer text skips that element."
  - "Page numbering can use Page X, X or Page X of N."
  - "Selected pages are numbered from 1 in document order."
  - "Built-in Helvetica supports common Latin text."
  - "Check narrow margins and rotated pages before printing."
faq:
  - q: "Can I add only one of the two?"
    a: "Yes. Leave Header text or Footer text empty to omit that element. Page numbers are independently optional."
  - q: "How do page-number formats work?"
    a: "Choose Page X, X or Page X of N. The selected pages are numbered from 1 in document order, regardless of printed footer numbers in the source."
  - q: "Can I upload a font for another language?"
    a: "No. The tool uses standard Helvetica, which supports common Latin characters but not arbitrary scripts."
  - q: "Does it flatten the PDF?"
    a: "No. Header and footer text is added as PDF text drawing instructions while existing page content remains intact."
---

Place a document title, confidentiality note or page sequence in the margins of a PDF. This guide explains the controls, a practical workflow and the limits that matter before you share the result. The [PDF Header & Footer tool](/pdf-header-footer/) opens the document in your browser, performs the work locally and returns a download or copyable report. There is no document upload, remote conversion queue or account. Keep the original file until you have checked the output in a PDF reader and, where relevant, in print preview.

## Why use a running header and footer

A header identifies a document when pages are separated, printed or reviewed out of order. A footer can carry a version, confidentiality note, date or page sequence. Together they make a packet easier to navigate and administer. Unlike a watermark, these elements usually sit in the margins and are intended to remain readable. Choose short, purposeful text rather than filling the space with decorative labels that compete with the document.

## Setting the text and selected range

Enter the document title or section label in Header text and the note or version in Footer text. Leave a field empty to omit it. The page range determines where both elements appear and which pages participate in numbering. Empty means all pages. A range such as 2-10 can number the body while leaving the cover clean. The same selected sequence drives the total, so a report with ten selected pages shows a total of 10 even if the PDF contains additional unnumbered front matter.

<figure>
  <img src="/assets/img/blog/pdf-header-footer/workflow.svg" alt="Workflow for PDF Header & Footer: local input, browser processing and downloadable output" width="1200" height="675" loading="lazy">
  <figcaption>The document stays in the browser from input through the final download.</figcaption>
</figure>

## Choosing page-number formats

Page X prints the sequence value with the word Page, X prints only the number, and Page X of N includes the selected-page total. Selected pages always begin at 1 and count upward in document order; there is no separate Start at control. For example, selecting pages 3 to 12 produces Page 1 of 10 through Page 10 of 10 when Page X of N is chosen. The numbering is drawn as visible text, not stored as an automatic PDF page-label scheme. If pages are later moved or deleted, the printed numbers do not update themselves. Add running text near the end of the editing workflow.

## Font size, margin and colour

Built-in Helvetica is used for both running lines. Font size controls their text height, and long lines are reduced automatically to fit the visible page width. Nine or ten points is readable on ordinary paper without dominating the page. Margin moves the centred text inward from the visible page edge in PDF points. A 24- to 36-point margin usually leaves a comfortable gap. Colour can match a brand or create a subtle grey note, but ensure sufficient contrast for print. Dark text is safer than pale grey when the document may be photocopied or printed in monochrome.

## A worked example for a policy manual

A twelve-page policy manual has a cover and contents page that should remain clean. Set Header text to Operations Policy, Footer text to Controlled copy - v2.1, range to 3-12, format to Page X of N, font size to 9 and margin to 28. The centred body pages show Page 1 of 10 through Page 10 of 10, with the footer note separated from the number by a vertical bar. Inspect a page with a table near the bottom and a landscape appendix. If the footer overlaps content, adjust the margin or omit the note on the unusual page.

<figure>
  <img src="/assets/img/blog/pdf-header-footer/example.svg" alt="Worked example settings and expected result for PDF Header & Footer" width="1200" height="675" loading="lazy">
  <figcaption>Choose deliberate settings, run the operation, then verify representative pages.</figcaption>
</figure>

## Rotation, existing content and duplicate labels

A page with tight margins may already contain a printed footer or letterhead. Adding another line can overlap it or duplicate a page number. Inspect the source before applying a global range. Placement follows the visible page edges, including rotation and custom page units, so the header remains across the top a reader sees. Running the tool twice adds two independent text layers; it does not detect existing headers or update an earlier sequence. Work from the original file.

## Preservation and accessibility

The existing pages remain in place and the new text is drawn on top. This preserves selectable body text, images and vectors better than rebuilding the PDF from screenshots. The added text is ordinary visible content; its reading order and tag structure may not be ideal for screen readers. For an accessible policy or form, verify the result with accessibility software and the organisation’s document standard. Do not rely on a visually neat footer as proof that the PDF is accessible.

## Privacy, limits and final checks

Processing happens locally, with no PDF upload. Password-protected files must be unlocked. Standard fonts support Latin text but not every script or symbol. After downloading, inspect the first selected page, last selected page, any unselected cover and every unusual page size. Check print preview for clipping and overlap. Keep the original until the running text has been reviewed, especially if the document contains signatures, forms or links near the margins.

## A repeatable preflight and postflight check

Start by confirming the file name, page count and purpose. Unlock a protected PDF in a trusted reader, keep an untouched copy and choose the smallest page range that completes the job. Review every control before running PDF Header & Footer; a clear error is safer than guessing. After the run, open the downloaded file, inspect its first and last pages and test each changed page type. Use the related tools only when they solve a separate need. Record the output name and any limitations, then keep the source and result together until the workflow is accepted.

## Choosing the output and keeping a clean source

The final file should have a name that describes its state, such as reviewed, cleaned, resized or numbered, rather than another vague copy of the original. Place it beside the source only when that arrangement will not confuse later users; otherwise, move it into a clearly labelled output folder. Check the downloaded file size as well as its appearance, because a surprisingly large result can signal unnecessary rendering while an unexpectedly small result can indicate missing pages. If the operation is part of a repeatable team process, write down the exact add header and footer settings, page range and verification result. That short record lets another person reproduce the decision without guessing. Never treat the browser result as a replacement for a required backup, and never overwrite the only original while experimenting.
