---
title: Install on Windows
---

# Install on Windows

## Requirements

| | Minimum | Recommended |
|---|---|---|
| System | Windows 10 or 11, 64-bit | Windows 11 |
| Memory | 4 GB | 8 GB |
| Processor | 64-bit, 2 cores | 4 cores or more (the first scan is faster) |
| Disk space | 0.5 GB for the app, plus data: **from 4 GB (10,000 photos) to 15–20 GB (150,000 photos)** | an internal SSD |
| Screen | 1280 × 720 | 1920 × 1080 |

See [Disk space and requirements](/en/documentation/installer/espace-disque/) for what takes the space and how to estimate it for your library. Your photos can stay on another drive or a NAS: they are never copied.

You also need **WebView2**, the Windows component that draws PicAtlas’s window. It is already on Windows 11 and most up-to-date Windows 10 (it comes with Edge). If PicAtlas opens a blank window, install “WebView2 Runtime” (free, from Microsoft).

## Two ways to install

| File | When to choose it |
|---|---|
| **Installer** (`PicAtlas-…-setup.exe`) | the simplest: installs PicAtlas, adds a Start menu shortcut and can be uninstalled cleanly |
| **Portable archive** (`PicAtlas-…-windows-x64.zip`) | to try it without installing anything, or run it from a USB stick |

## With the installer

1. On the [Download](/en/telecharger/) page, take the **Windows installer**.
2. Double-click the downloaded file.
3. **Windows shows “Windows protected your PC”.** This is expected: PicAtlas is not signed by a recognised publisher yet (signing costs money), so Windows does not know it. Click **More info**, then **Run anyway**.
4. Choose the installer language and follow the screens (the proposed folder is fine). PicAtlas installs **for you only**, without administrator rights.
5. Tick **Launch PicAtlas** at the end. The welcome screen guides you: see [First steps](/en/documentation/premiers-pas/).

To start it later: Start menu › **PicAtlas**.

> **Check the file (optional).** To be sure the file is intact, open PowerShell in the download folder and type `Get-FileHash .\PicAtlas-*-setup.exe`. Compare with the SHA-256 shown on the Download page.

## With the portable archive

1. Download the `.zip`, right-click › **Extract all…** into a folder of your choice (for example `C:\PicAtlas`).
2. Open the extracted folder and double-click **PicAtlas.exe** (same Windows warning as above the first time).

## Where is my data?

In `%LOCALAPPDATA%\PicAtlas` (paste this into the File Explorer address bar): the database, thumbnails, settings and logs. **Uninstalling PicAtlas does not delete them.** See [Back up and update](/en/documentation/guides/sauvegarde/).

Your photos are never moved or deleted. PicAtlas only writes in your photos folder when you ask: rotating a photo, or retouching it (retouching creates a **new** file next to the original).

## Photos on a NAS or network drive

PicAtlas reads any folder Windows can open: a local disk, an external drive, a **mapped network drive** (`Z:\`) or a network address (`\\nas\photos`). The NAS must be on and connected when you add the source. See [Add your photos](/en/documentation/guides/photos/).

## Update, uninstall

- **Update**: run the new installer over the old one. Your data is kept and migrated at first start.
- **Uninstall**: Settings › Apps › PicAtlas › Uninstall. To erase everything, also delete `%LOCALAPPDATA%\PicAtlas`.

## Not working?

See [Troubleshooting](/en/documentation/depannage/): blank window, Windows warning, photos not found…
