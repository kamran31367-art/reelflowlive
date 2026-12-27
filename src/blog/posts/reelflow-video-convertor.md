---
title: "ReelFlow Video Convertor: convert and trim video on your PC"
metaTitle: "ReelFlow Video Convertor - Windows video converter"
metaDescription: "A practical look at ReelFlow Video Convertor, a free Windows app for converting, trimming, cropping and joining video and audio files."
primaryKeyword: "video converter"
relatedTerms:
  - "convert video"
  - "trim video"
  - "video to mp4"
description: "A practical look at ReelFlow Video Convertor, a free Windows app that converts, trims, crops and joins video and audio files on your PC."
date: 2026-12-27
draft: false
postType: "product"
categories:
  - "Video"
  - "Productivity"
cover: assets/img/blog/reelflow-video-convertor/hero.svg
coverAlt: "ReelFlow Video Convertor window with a list of video clips and a settings panel"
coverCaption: "Add your clips, pick a format or profile, and convert. Everything runs on your PC."
takeaways:
  - "Conversion runs locally with FFmpeg. Your files do not leave your PC."
  - "Ready-made profiles cover common social, device and web targets."
  - "Trim, crop and rotate are built into each row, so you can fix a clip before converting."
  - "A batch queue runs several clips at once, with a join option at the end."
  - "The app works with the ReelFlow Live export tree when ReelFlow Live is installed."
faq:
  - q: "Is ReelFlow Video Convertor free?"
    a: "Yes. The Windows app is free to download from the GitHub releases page."
  - q: "Does the app upload my files?"
    a: "No. All conversion happens on your PC with FFmpeg. Nothing is sent to a server."
  - q: "What formats are supported?"
    a: "Common video and audio formats such as MP4, MKV, MOV, WebM, MP3 and AAC, plus ready-made profiles for social media, devices and web."
  - q: "Does it need internet?"
    a: "Only on first run, to download FFmpeg and other tools. After that it works offline."
  - q: "How do updates work?"
    a: "The app checks GitHub releases for a newer version and shows a download link when one exists."
---

A large video file is awkward to share, slow to upload and often the wrong format for the place it is going. A **video converter** fixes that on your own machine, without sending the file anywhere.

ReelFlow Video Convertor is a free Windows app built for that job. It converts video and audio files, trims and crops them, and joins several clips into one. Everything runs locally, so a big file never has to leave your PC.

## Why local conversion matters

Uploading a gigabyte to a web converter takes time, and the file is then on someone else's server. A local tool reads the file from disk, converts it with FFmpeg and writes the result next to the source. The file stays where you put it.

That also means the work continues without a connection. Once FFmpeg is installed, the app converts offline. This is useful on a slow link, in an office with restricted internet or on a laptop away from Wi-Fi.

## Add clips, pick a format, convert

The main screen is a queue. You add one or more video files, and each becomes a row with its name, length, size and resolution. A settings panel on the right holds the output format or profile and the quality options.

The flow is simple:

1. Add your clips with the Add Video(s) button or by dragging them in.
2. Pick a format from Common Video Formats, or a ready profile from Ready Profiles.
3. Set quality: codec, rate (CRF, bitrate or target size), frame rate, resolution scale, and audio codec, bitrate, sample rate and channels.
4. Click Convert Now.

The app shows progress per clip and an overall status. A batch runs several clips at once, and you can stop it at any time.

## Trim, crop and rotate before converting

Each row has small tools: rotate, trim and crop. You can cut a section out of a clip, crop the frame to remove black bars, and rotate a phone video to the right orientation, all before the conversion starts.

For longer edits, the cut tool splits a video into pieces at set intervals. You can keep the tail, merge the last piece or skip it. The cut pieces are named in order, so they are easy to find afterwards.

## Join several files into one

When you have many short clips, the Join All Files option combines the finished outputs into a single file. The app writes a small list file and runs the join, then shows the result. This is handy for assembling a long video from short takes.

## Batch queue and resume

The queue keeps your clips between sessions. If a conversion is interrupted, the app marks it as interrupted and offers to resume. Failed or cancelled clips can be retried without re-adding them.

A status bar at the bottom shows the current path and progress. The app can also shut down the PC when a long batch finishes, with a 60-second countdown you can cancel.

## Output folder

By default the app writes the converted files next to a sensible folder. You can pick any folder. If ReelFlow Live is installed on the same PC, the app detects it and uses the ReelFlow Live export tree, so converted files land in `Downloads/ReelFlow Live/2_Exports/ReelFlow Video Convertor/Videos` (or Audio, or Projects). This keeps your conversions organised in the same place as the rest of your ReelFlow work.

## Hardware acceleration

When your GPU supports it, the app uses hardware encoding for speed. If the hardware path fails, it falls back to the CPU automatically, so a conversion still finishes. You do not have to choose between fast and reliable.

## System requirements

- Windows 10 or 11 (64-bit)
- 4 GB RAM minimum, 8 GB recommended
- About 200 MB free disk space for the app, plus space for your media
- Internet connection only for the first-run tool download

## Install and update

The app is not on the Microsoft Store. The installer is published on the GitHub releases page at [github.com/kamran31367-art/reelflow-downloads](https://github.com/kamran31367-art/reelflow-downloads). The [download page](/reelflow-video-convertor/) has the system requirements and install steps.

On first run the app downloads FFmpeg and other tools it needs. Keep the window open until that finishes. After that, the app works offline.

The app checks GitHub releases for a newer version and shows a download link when one exists. New versions are published on the same releases page, so updating is a matter of downloading the new installer and running it.

## Who it is for

ReelFlow Video Convertor fits anyone who needs to change a video's format, shrink a large file, trim a clip, or join several takes. It is not a full non-linear editor with a timeline, colour grading or effects. It does the everyday conversion job well, on your own machine, without uploading anything.
EOF