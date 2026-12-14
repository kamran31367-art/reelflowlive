---
title: "ReelFlow Inventory: a chemical stock app for the phone"
metaTitle: "ReelFlow Inventory: chemical stock app for Android"
metaDescription: "A practical look at ReelFlow Inventory, a free Android app for chemical stock, QR labels, stock take and daily reports."
primaryKeyword: "chemical stock app"
relatedTerms:
  - "inventory app"
  - "QR labels"
  - "stock take"
description: "A practical look at ReelFlow Inventory, a free Android app that keeps chemical stock, QR labels, stock take and daily reports on the phone."
date: 2026-12-14
draft: false
postType: "product"
categories:
  - "Productivity"
  - "Chemistry"
cover: assets/img/blog/asmer-chemicals/hero.svg
coverAlt: "ReelFlow Inventory app beside labelled chemical containers and a stock report"
coverCaption: "The phone holds the item list, the stock ledger, QR labels and the daily report."
takeaways:
  - "The item list, stock entries and daily report share one local database on the phone."
  - "QR labels connect a shelf label to the item record, so a scan opens the right item."
  - "Cloud sync is optional, and the database key is entered in the app instead of being packed into the APK."
faq:
  - q: "Is ReelFlow Inventory free?"
    a: "Yes. The Android app is free to download. The APK is published in the public GitHub releases repository, and the source code stays in a private repository."
  - q: "Does the app work without internet?"
    a: "Yes. Stock, items, reports and stock take work from the local database on the phone. Internet is needed only for optional cloud sync and for update checks."
  - q: "Where does the app keep the database key?"
    a: "The manager enters the cloud project URL and anon key in the app. The values are stored in the phone database. They are not compiled into the APK, so a shared APK does not expose them."
  - q: "How do updates work?"
    a: "Each new APK is attached to a release on GitHub with a version tag. A build that includes the update check reads the latest release, compares the tag with the installed version and offers a download link."
---

A chemical store can run on paper for years. The problem starts when two people need the same stock figure at the same time. A **chemical stock app** puts the item list, the ledger and the daily report on the phone that is already in the store.

ReelFlow Inventory is a free Android app built for that job. It is not a general shop till. It follows the way a chemical store works: an item has a code, a unit and a stock level; a movement has a type, a quantity and a date; and a report has to match the ledger.

## Why the phone is the right place

The store is not an office. A receipt is checked at the shelf, a drum is opened in the mixing area, and a stock count happens between jobs. A desktop inventory app waits in another room. A phone is already in the hand of the person who moves the stock.

The app keeps its data on the device, so a weak signal does not stop a stock entry. That matters in a basement store or a production area with thick walls. When the phone is online, an optional sync can copy the data to a cloud database for a second device or a backup.

## One item list and one ledger

Every item has a SKU, a category, a unit and a current stock figure. The item screen shows the stock position, the recent movements and the label for that item. From the same screen, the manager can open the ledger and see how the current figure was reached.

Stock entry covers the common movements: a receipt from a supplier, an issue to production, consumption, and a manual adjustment. Each movement carries a date and a note. The daily report reads those movements, so the report is a view of the ledger rather than a separate spreadsheet.

<figure>
  <img src="/assets/img/blog/asmer-chemicals/workflow.svg" alt="ReelFlow Inventory workflow from item list to QR label and daily stock report" width="1200" height="675" loading="lazy">
  <figcaption>One record moves from the item list to the label, the stock entry and the daily report.</figcaption>
</figure>

## QR labels on the shelf

A label is useful only when it points to the right record. The app stores a QR code for each item. The code carries the SKU, so a scan can open the item instead of a search box. This is the same idea behind the free [QR Code Generator](/qr-code-generator/), which makes a code for any link or text in the browser.

For a chemical store, the label also helps when the printed name is long or when two products share a similar name. The code is short and does not depend on the label text. A new label can be printed when a shelf position changes.

## Stock take without paper

A stock take usually fails at the matching step. The counter writes a number on paper, and someone else types it into a sheet later. The app keeps the count and the system figure side by side, then shows the variance. A second person can review the large differences before the period is closed.

The count sheet can be filtered by category, so a team can divide the store. Ageing and low stock alerts help set the order of work: the fast movers and the near-empty containers come first.

## Reports, alerts and closing

The daily report gives the opening figure, the receipts, the issues and the closing figure for the day. The same data feeds the item ledger, the ageing view and the closing screen. A closed period is locked, so a late entry does not silently change a report that someone already signed.

<figure>
  <img src="/assets/img/blog/asmer-chemicals/example.svg" alt="ReelFlow Inventory report example with opening stock, receipts, issues and closing stock" width="1200" height="675" loading="lazy">
  <figcaption>A daily report is built from the same movements that feed the item ledger.</figcaption>
</figure>

Excel import and export cover the boring but important parts: a first item list from a supplier sheet, a backup before a phone change, and a file for the accountant. The [Percentage Calculator](/percentage-calculator/) and the [Profit Margin and Markup Calculator](/profit-margin-markup-calculator/) are useful when those sheets turn into price work.

## Keys stay out of the APK

A shared APK can travel. If a database key is compiled into it, the key travels too. ReelFlow Inventory avoids that: the cloud URL and anon key are entered in the app by the manager and stored in the phone database. The APK can be passed to a second phone without handing over the database credentials.

Cloud sync is optional. A store can run on one phone with a local database, then turn on sync when a second device or an off-site backup is needed. The sync screen shows the current state and lets the manager change the connection.

## Install the APK and update it

The app is not on Google Play. The APK is published in the public GitHub releases repository at [github.com/kamran31367-art/asmer-chemicals-releases](https://github.com/kamran31367-art/asmer-chemicals-releases). The [download page](/asmer-chemicals/) has the current file, the system requirements and the install steps.

Android will ask for permission to install from the browser or file manager. That is normal for an APK outside Play. Version 1.0.1 includes the update check. It reads the latest GitHub release and compares the tag with the installed version. If you have version 1.0.0, install 1.0.1 by hand one time. Version 1.0.0 cannot check for updates. From 1.0.1, new updates appear inside the app.

## Who it is for

ReelFlow Inventory fits a small or medium chemical store that needs a clear stock record without a server room. It is not a full ERP, a label design studio or a replacement for a laboratory information system. It does the daily stock job well: item, movement, count, report and a label that points to the record.

If the store already has a spreadsheet, the first step is small: import the item list, check the units and the opening stock, then record one day of movements. The daily report will show whether the opening figures were right.
