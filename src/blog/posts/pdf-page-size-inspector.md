---
title: "Measure PDF Page Sizes and Page Boxes"
metaTitle: "PDF Page Size Inspector - ReelFlow Toolkit"
metaDescription: "Guide: Inspect PDF page dimensions, rotation, media and crop boxes in points, inches and millimetres locally."
primaryKeyword: "PDF Page Size Inspector"
relatedTerms:
  - "media box"
  - "crop box"
  - "page dimensions"
description: "Inspect PDF page dimensions, rotation, media and crop boxes in points, inches and millimetres locally."
date: 2026-11-28
categories:
  - "PDF"
  - "Workflow"
cover: assets/img/blog/pdf-page-size-inspector/hero.svg
coverAlt: "PDF Page Size Inspector guide cover with a local PDF workflow illustration"
coverCaption: "A practical browser workflow for pdf page size inspector, with examples and limits."
takeaways:
  - "PDF points are the native unit: 72 points equal one inch."
  - "Visible size reflects page boxes and rotation."
  - "Media and crop boxes can differ in real-world PDFs."
  - "Mixed page sizes are valid but may complicate printing."
  - "The inspector produces a report without modifying the document."
faq:
  - q: "What units does the inspector use?"
    a: "It reports points, inches and millimetres. One PDF point is 1/72 inch, which is about 0.353 millimetres."
  - q: "Why do pages in one PDF have different sizes?"
    a: "A PDF can legally contain mixed page dimensions. Merged reports, scanned inserts and landscape plates commonly create this situation."
  - q: "What is the difference between media and crop boxes?"
    a: "The media box defines the page surface, while the crop box defines the region normally displayed or printed. The inspector reports both."
  - q: "Can the tool resize or rotate a page?"
    a: "No. It only reads geometry. Use PDF Resize Pages or the existing PDF rotation mode to make changes."
---

Check every page’s dimensions, orientation, rotation and PDF boxes before printing or resizing. This guide explains the controls, a practical workflow and the limits that matter before you share the result. The [PDF Page Size Inspector tool](/pdf-page-size-inspector/) opens the document in your browser, performs the work locally and returns a download or copyable report. There is no document upload, remote conversion queue or account. Keep the original file until you have checked the output in a PDF reader and, where relevant, in print preview.

## Why page geometry matters

A PDF can look correct on screen and still print poorly when its page size does not match the target paper or the printer’s printable area. Page geometry also affects scaling in a document viewer, the layout of a contact sheet and whether a fold-out insert will be cut off. Measuring the file before resizing prevents guesses. The inspector reads each page independently because a single PDF does not have to use one universal size.

## Points, inches and millimetres

PDF dimensions are stored in points, where 72 points equal one inch. A standard A4 page is about 595.28 by 841.89 points, or 210 by 297 millimetres. Letter is 612 by 792 points, or 8.5 by 11 inches. The report gives all three units so you can compare a PDF with a print dialog, a design application or a paper specification without converting manually. Decimals are retained because rounded whole numbers can hide meaningful differences.

<figure>
  <img src="/assets/img/blog/pdf-page-size-inspector/workflow.svg" alt="Workflow for PDF Page Size Inspector: local input, browser processing and downloadable output" width="1200" height="675" loading="lazy">
  <figcaption>The document stays in the browser from input through the final download.</figcaption>
</figure>

## Visible size and rotation

Rotation changes the page a reader sees without necessarily swapping the underlying media box numbers. A portrait media box rotated 90 degrees can display as landscape. The Visible columns account for the page geometry exposed by the PDF library, and the Rotation column shows the stored angle. A custom UserUnit, when present, scales the physical size reported for that page. Use all three details when diagnosing a sideways or unusually large scan. If a printer ignores rotation or a print service expects an unrotated page, verify its requirements rather than assuming the on-screen dimensions are enough.

## Media box versus crop box

The media box describes the full page surface. The crop box describes the region intended for display and printing. They often match, but a PDF may use a larger media surface with important content inside a smaller crop area. The table shows width and height for each box. This is useful when a scanner includes extra blank edges or when a document combines material with different trim boundaries. Changing these boxes can hide content without deleting it, so do not treat cropping as redaction.

## A worked example for a print shop

A client sends a booklet with six A4 pages and one landscape certificate. The inspector shows 595.28 by 841.89 points for the portrait pages, a 90-degree rotation where appropriate and a different width-height pair for the certificate. The print shop can now choose mixed-media printing, scale the certificate to A4 or request a corrected export. Without the report, the operator might assume the whole file is A4 and discover the exception after printing. Copy the table into the job note so the setting follows the file.

<figure>
  <img src="/assets/img/blog/pdf-page-size-inspector/example.svg" alt="Worked example settings and expected result for PDF Page Size Inspector" width="1200" height="675" loading="lazy">
  <figcaption>Choose deliberate settings, run the operation, then verify representative pages.</figcaption>
</figure>

## Finding unusual and inconsistent pages

Filter your attention to rows that differ from the majority. A single tiny page may be a scan of a receipt, a missing crop box or a damaged export. A page with an unexpected rotation may need to be turned upright. Check both the visible dimensions and the media/crop boxes before deciding which tool to use. The inspector does not judge whether a size is good or bad; it gives you the evidence. For a long document, copy the full report and search for the page number that differs.

## Using measurements with other PDF tools

PDF Resize Pages accepts standard presets or custom point dimensions and can fit or stretch the original content. PDF Crop Pages uses point margins, so the inspector helps you understand how much space is available. PDF Contact Sheet needs a target sheet size and uses the source page proportions to place thumbnails. Page numbers, headers and footers also depend on margins and orientation. Measure first, choose a deliberate transformation second, and verify the output in a reader.

## Limits, privacy and verification

The file is parsed locally and no pages need to be rendered, which keeps inspection relatively light. Password-protected PDFs must be unlocked. Damaged page trees may be rejected, and some specialised PDF boxes are outside this report. Measurements do not reveal printer hardware limits, bleed requirements or colour profile behaviour. After any resize or crop operation, run the inspector again on the downloaded file and compare the page count and dimensions. Keep the source until the new geometry has been checked in print preview.

## A repeatable preflight and postflight check

Start by confirming the file name, page count and purpose. Unlock a protected PDF in a trusted reader, keep an untouched copy and choose the smallest page range that completes the job. Review every control before running PDF Page Size Inspector; a clear error is safer than guessing. After the run, open the downloaded file, inspect its first and last pages and test each changed page type. Use the related tools only when they solve a separate need. Record the output name and any limitations, then keep the source and result together until the workflow is accepted.

## Choosing the output and keeping a clean source

The final file should have a name that describes its state, such as reviewed, cleaned, resized or numbered, rather than another vague copy of the original. Place it beside the source only when that arrangement will not confuse later users; otherwise, move it into a clearly labelled output folder. Check the downloaded file size as well as its appearance, because a surprisingly large result can signal unnecessary rendering while an unexpectedly small result can indicate missing pages. If the operation is part of a repeatable team process, write down the exact inspect page sizes settings, page range and verification result. That short record lets another person reproduce the decision without guessing. Never treat the browser result as a replacement for a required backup, and never overwrite the only original while experimenting.
