---
title: Disk space and minimum requirements
---

# Disk space and minimum requirements

Before installing PicAtlas, check two things: that your machine is powerful enough, and that you have enough **disk space**. This page covers both, for every installation type.

## Minimum configuration, by installation type

| | Windows | Linux (AppImage) | Docker | Home Assistant |
|---|---|---|---|---|
| **System** | Windows 10 or 11, 64-bit | recent 64-bit distribution (glibc 2.36+: Debian 12, Ubuntu 24.04, Fedora 38…) | Docker 24+ with Compose, on Linux, Windows or macOS | Home Assistant OS or Supervised, **with add-ons** |
| **Processor** | Intel or AMD 64-bit, 4 cores recommended | Intel or AMD 64-bit, 4 cores recommended | amd64 or arm64 | arm64 (Raspberry Pi 4 or 5) or amd64 |
| **Memory** | 4 GB (8 GB recommended) | 4 GB (8 GB recommended) | 4 GB, **6 GB recommended** for the container | **8 GB** (Raspberry Pi 4, 8 GB) |
| **App footprint** | 0.5 GB | 0.5 GB | 3 GB (image and container) | 4 GB (the image is built on the machine) |
| **Screen** | yes (window) | yes, or browser | no: use a browser | no: browser |
| **Network** | only for maps, place names and model downloads | same | same | same |

A GPU is not needed. Internet is only needed for map backgrounds, place-name data and, the first time you use face recognition or theme analysis, to download their models. Your photos never leave your machine.

## Where PicAtlas keeps its files

| Installation | Data folder |
|---|---|
| Windows | `%LOCALAPPDATA%\PicAtlas` |
| Linux | `~/.local/share/PicAtlas` |
| Docker | volume `picatlas-data` (mounted on `/data`) |
| Home Assistant | the add-on’s storage (`/data/storage`) |

**Your photos are never copied**: PicAtlas reads them where they are. The data folder only holds what PicAtlas builds.

## What is stored, and how big

| Content | What it is for | Size measured on a 150,000-photo library |
|---|---|---|
| **The database** (`db/photos.db`) | your photo list, trips and steps, **all your corrections** (names, stories, hearts, covers), people and circles, albums, books and creations | **0.25 GB** |
| **Database backups** (`db/backups`) | a safety copy made before heavy operations | **1 to 3 GB** (10 kept) |
| **Thumbnails** (`thumbnails`) | the small images shown everywhere, so originals (often on a slow NAS) are not re-read | **about 10 GB** (~70 MB per thousand photos) |
| **Face thumbnails** | the portraits of the People page | 1.2 GB |
| **Book and creation previews** | pages already rendered | 0.3 to 0.5 GB |
| **Image analysis** (`cache/embeddings.db`) | each analysed photo’s “fingerprint”, used for themes, faces and near-duplicates | **1.5 GB** (25,000 photos analysed); about 9 GB if all photos are analysed |
| **Themes model** (`cache/models`) | the AI model that recognises themes (downloaded once) | 1.5 GB |
| **Face models** (`models`) | face detection and recognition (downloaded once) | 0.3 GB |
| **Geographic data** (`geo`) | town outlines, place names, relief… for visited countries | 1 GB (France only: 0.5 GB) |
| **Place search index** | to search places by name | 0.15 GB |
| **Settings, logs, GPX tracks** | | a few MB |

### How much should I plan?

| Your library | Space to plan |
|---|---|
| 10,000 photos | 4 GB |
| 50,000 photos | 8 GB |
| 150,000 photos | **15 to 20 GB** |
| 500,000 photos | 40 to 50 GB |

These are **orders of magnitude**, extrapolated from one real measurement (150,000 photos, several cameras) with the default analysis of a sample of photos. Analysing **all** photos adds several GB. Thumbnails dominate.

**Advice**: put the data folder on a **fast disk** (SSD), preferably internal, and **never on a network share** (the database would be slow and could be corrupted). Your photos can stay on the NAS.

### Saving space

- **Thumbnails** can be deleted safely (`thumbnails` folder): PicAtlas rebuilds them on demand, with slow display meanwhile.
- Old **database backups** (`db/backups`) can go once you have checked everything is fine.
- Turning off **face analysis** or **theme analysis** (Configuration) avoids their models and fingerprints.

Conversely, **never delete `db/photos.db`**: it is the only file that holds your work. See [Back up and update](/en/documentation/guides/sauvegarde/).

## Example machines

- **A recent laptop, 8 GB, 512 GB SSD**: perfect up to several hundred thousand photos.
- **A Raspberry Pi 4 (8 GB) with an SSD** (Home Assistant or Docker): enough, but the first face and theme analysis is slow (not measured on a Pi: expect a long time for a large library). Avoid an SD card alone: too slow and fragile for the database.
- **A NAS**: run PicAtlas in Docker, with the data on an SSD volume if possible.
