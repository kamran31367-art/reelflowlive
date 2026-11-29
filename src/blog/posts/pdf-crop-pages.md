---
title: "Crop PDF Pages by Adjusting Page Margins"
metaTitle: "PDF Crop Pages - ReelFlow Toolkit"
metaDescription: "Guide: Crop PDF page edges locally with top, right, bottom and left margins measured in PDF points."
primaryKeyword: "PDF Crop Pages"
relatedTerms:
  - "page margins"
  - "crop boxes"
  - "trim PDF page edges"
description: "Crop PDF page edges locally with top, right, bottom and left margins measured in PDF points."
date: 2026-11-28
categories:
  - "PDF"
  - "Workflow"
cover: assets/img/blog/pdf-crop-pages/hero.svg
coverAlt: "PDF Crop Pages guide cover with a local PDF workflow illustration"
coverCaption: "A practical browser workflow for pdf crop pages, with examples and limits."
takeaways:
  - "Crop margins are measured in PDF points."
  - "An empty range crops every page."
  - "Cropping changes visible boxes but is not redaction."
  - "At least one point of page width and height must remain."
  - "Margins follow the visible page edges, including stored rotation."
faq:
  - q: "Does cropping permanently erase the hidden edges?"
    a: "No. Cropping changes the page crop and media boxes. Hidden objects may still exist in the file and could be recovered by another tool."
  - q: "What units should I use?"
    a: "Enter margins in PDF points. There are 72 points in an inch, so 36 points is half an inch."
  - q: "Can I crop only part of the document?"
    a: "Yes. Enter page ranges such as 1-5,8 or leave the range empty for all pages."
  - q: "What happens if I crop too far?"
    a: "The tool rejects margins that would leave no positive width or height, rather than producing an invalid page."
---

Remove scanner borders, extra whitespace or unwanted edges from selected PDF pages locally. This guide explains the controls, a practical workflow and the limits that matter before you share the result. The [PDF Crop Pages tool](/pdf-crop-pages/) opens the document in your browser, performs the work locally and returns a download or copyable report. There is no document upload, remote conversion queue or account. Keep the original file until you have checked the output in a PDF reader and, where relevant, in print preview.

## Cropping versus resizing

Cropping hides the outer part of an existing page by changing its visible boundaries. Resizing creates a new canvas and scales the original page onto it. Use crop when a scanner added a border, a scan includes extra desk space or a page has intentional outer whitespace. Use resize when the entire page must fit a different paper format. The two operations can be combined, but cropping first reduces the amount of content that later needs to scale.

## Understanding the four margins

Top removes space from the upper edge, right from the right edge, bottom from the lower edge and left from the left edge. All values are in PDF points and start at zero. Enter 36 for half an inch, 18 for a quarter inch or 9 for one eighth. The tool updates the media and crop boxes together, which makes the visible page match the trimmed geometry in common readers. Test a small change before removing a large border.

<figure>
  <img src="/assets/img/blog/pdf-crop-pages/workflow.svg" alt="Workflow for PDF Crop Pages: local input, browser processing and downloadable output" width="1200" height="675" loading="lazy">
  <figcaption>The document stays in the browser from input through the final download.</figcaption>
</figure>

## A safe method for scanner borders

Measure the page with the page size inspector, then estimate how much blank edge the scan added. Start with 18 to 36 points on the affected sides and run the tool. Inspect the output at high zoom. If useful content is too close to an edge, reduce the margin and run again from the original. Do not repeatedly crop the same downloaded copy, because each pass removes more content and makes correction harder. Keep a consistent border around text and images rather than trimming to the exact ink boundary.

## A worked example for a photographed document

A phone photograph saved as a PDF page includes about half an inch of tabletop around a letter. Enter 36 for top, right, bottom and left, then crop the page. The page becomes smaller and the letter fills more of the visible area. If a corner of the letter disappears, the photograph was not perfectly aligned; use a smaller margin or correct the perspective in an image editor first. The crop tool does not straighten a skewed photo, remove shadows or recognise where the paper ends.

## Why cropping is not redaction

Changing page boxes controls what readers display. It does not guarantee that cropped-away text or images are deleted from the PDF object structure. A determined recipient may be able to expand the boxes or extract hidden content. Never use crop to conceal a password, account number, signature or private paragraph that must remain secure. Use a redaction workflow that removes the underlying content and then verify the sanitised file. This distinction is especially important for legal, medical and financial documents.

<figure>
  <img src="/assets/img/blog/pdf-crop-pages/example.svg" alt="Worked example settings and expected result for PDF Crop Pages" width="1200" height="675" loading="lazy">
  <figcaption>Choose deliberate settings, run the operation, then verify representative pages.</figcaption>
</figure>

## Rotation and unusual page geometry

Margins follow the edges a reader sees, not the unrotated storage coordinates. On a page rotated 90 or 270 degrees, Top still means the visible top and Right still means the visible right, so a sideways scan can be cropped directly without a separate rotation pass. Existing crop boundaries are respected and custom UserUnit scaling is applied before the trim. A wide insert can still need different margins from portrait pages, so inspect mixed geometry and use page ranges when one global setting would not suit every page.

## Quality and interactive features

Cropping does not rasterise the remaining page content. Text, vectors and image resolution are preserved. However, changing boxes can hide annotations, links or form controls that sit near the removed edge. It can also change how a viewer chooses its zoom and print area. A digital signature may cover a broader region than the visible page, so edit unsigned documents before signing. After cropping, test links, form fields and print preview rather than assuming the visible page is the only affected element.

## Privacy, limits and final checks

The PDF is processed locally with no upload. Password-protected files must be unlocked. Margins that consume the entire width or height are rejected. Very large documents still require memory to save even though pages are not rendered. After downloading, inspect all four edges on every page size and rotation type. Check that text is not clipped and that no required footer or page number disappeared. Keep the original because hidden content remains in the cropped output and the trim cannot always be reversed.

## A repeatable preflight and postflight check

Start by confirming the file name, page count and purpose. Unlock a protected PDF in a trusted reader, keep an untouched copy and choose the smallest page range that completes the job. Review every control before running PDF Crop Pages; a clear error is safer than guessing. After the run, open the downloaded file, inspect its first and last pages and test each changed page type. Use the related tools only when they solve a separate need. Record the output name and any limitations, then keep the source and result together until the workflow is accepted.

## Choosing the output and keeping a clean source

The final file should have a name that describes its state, such as reviewed, cleaned, resized or numbered, rather than another vague copy of the original. Place it beside the source only when that arrangement will not confuse later users; otherwise, move it into a clearly labelled output folder. Check the downloaded file size as well as its appearance, because a surprisingly large result can signal unnecessary rendering while an unexpectedly small result can indicate missing pages. If the operation is part of a repeatable team process, write down the exact crop pages settings, page range and verification result. That short record lets another person reproduce the decision without guessing. Never treat the browser result as a replacement for a required backup, and never overwrite the only original while experimenting.
