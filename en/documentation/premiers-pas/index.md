---
title: First steps
---

# First steps

This page takes you from installation to your first travel journal. Allow **5 minutes of setup**, then the time to read your photos (a few minutes for a few thousand photos, up to several hours for a very large library: you can browse the first journals meanwhile).

## Before you start

- PicAtlas is installed: [Windows](/en/documentation/installer/windows/), [Linux](/en/documentation/installer/linux/), [Docker](/en/documentation/installer/docker/) or [Home Assistant](/en/documentation/installer/home-assistant/).
- You know where your photos are (a PC folder, an external drive, a NAS).
- **Your photos are never moved or deleted.** PicAtlas reads them where they are.

## 1. Welcome: language

At first start PicAtlas shows its welcome screen. Choose your **language** at the top (French or English), then click **Turn my photos into travel journals**.

## 2. Your photos

Click **New source** and choose the **folder that holds your photos** (its subfolders are read too). Name it if you like and save: **reading starts right away**, a bar shows progress.

- On **Windows** you browse your drives; a network share is a drive letter (`Z:\`) or an address (`\\nas\photos`).
- In **Docker** choose `/photos`; on **Home Assistant**, a folder under `/media/…`.
- Do not worry about software thumbnail or backup folders (`@eaDir`, `.picasaoriginals`…): PicAtlas ignores them.

You can also choose here **theme analysis** (recognising “beach”, “hike”, “meal”…) and **face recognition**. Both are optional and download a model once; they run in the background without blocking anything. See [Disk space](/en/documentation/installer/espace-disque/) for what they take.

## 3. Your usual places

PicAtlas finds trips by looking for photos taken **far from home**, so it needs to know where you live.

- While reading, it suggests places from your photos (where you took the most). Click the one that is **your home** and choose **Home**: this is **mandatory**.
- You can also add your parents’ house (**Family and friends**), your workplace (**Work**), or a place to **hide**.
- These places stay private: they are never published.

Details: [Set your usual places](/en/documentation/guides/lieux/).

## 4. The splitting

The last screen offers trip-detection settings. **Defaults suit almost everyone**: keep them; you can adjust later (☰ menu › Configuration › Trip detection), with a preview of what would change.

Click **See my journals**.

## 5. Your first journals

PicAtlas computes trips and steps and the **home page** opens. A bar at the top tracks four milestones: **Photos**, **Journals**, **Themes**, **People**. You can already:

- open **Explore › Trips**: the globe and your trips;
- click a trip, then a step, to see photos and the map together;
- start the **slideshow** (Space).

The tutorial on the home page shows the screens one by one; reopen it any time from the ☰ menu.

## What next?

- [Name the people](/en/documentation/guides/personnes/) and group your loved ones into circles;
- [Make a book](/en/documentation/guides/livre/) from a trip;
- [Back up](/en/documentation/guides/sauvegarde/) your work;
- the [keyboard shortcuts](/en/documentation/reference/raccourcis/).

A problem? [Troubleshooting](/en/documentation/depannage/).
