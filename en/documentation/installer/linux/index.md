---
title: Install on Linux
---

# Install on Linux

PicAtlas comes in two forms for Linux. Choose the **AppImage**, unless step 2 below gives you trouble: then take the `.tar.gz` archive, which works everywhere.

| Form | For whom | What it needs |
|---|---|---|
| **AppImage** (`PicAtlas-…-linux-x86_64.AppImage`) | most people: one file, you run it, that’s all | a system component called FUSE (see below: one command to copy) |
| **Archive** (`PicAtlas-…-linux-x86_64.tar.gz`) | if the AppImage will not open, or you prefer a folder | nothing special |

## Requirements

| | Minimum | Recommended |
|---|---|---|
| System | 64-bit PC, distribution with glibc 2.36 or newer | Debian 12, Ubuntu 24.04, Fedora 38 or newer |
| Memory | 4 GB | 8 GB |
| Disk space | 0.5 GB for the app, plus data: **from 4 GB (10,000 photos) to 15–20 GB (150,000 photos)** | an SSD |
| Screen | a desktop (GNOME, KDE…); without one PicAtlas opens in the browser | |

See [Disk space and requirements](/en/documentation/installer/espace-disque/) for details.

## Does your system qualify?

- A **64-bit PC** (Intel or AMD). Raspberry Pi and other ARM processors are not supported by the desktop app: use [Docker](/en/documentation/installer/docker/) or [Home Assistant](/en/documentation/installer/home-assistant/).
- A **recent** distribution. **Ubuntu 22.04 is too old** (glibc 2.35; PicAtlas needs 2.36 or newer). To check, open a terminal and type:

```bash
ldd --version
```

The first line ends with a number such as `2.39`. If it is **2.36 or more**, you are fine.

## Option 1: the AppImage

### 1. Download

On the [Download](/en/telecharger/) page, take the Linux **AppImage**. It usually lands in `~/Downloads`.

Optional but recommended — check the file is intact:

```bash
cd ~/Downloads
sha256sum PicAtlas-*-linux-x86_64.AppImage
```

Compare with the checksum on the Download page.

### 2. Install FUSE (once)

An AppImage is an all-in-one program. To open itself it uses **FUSE**, a small system component. Depending on your distribution it is already there or not. You need nothing more than to **copy the command for your system**.

Ubuntu 24.04 and derivatives (Linux Mint 22…):

```bash
sudo apt update
sudo apt install libfuse2t64
```

Ubuntu 22.10 to 23.10, Debian 12:

```bash
sudo apt update
sudo apt install libfuse2
```

Fedora:

```bash
sudo dnf install fuse fuse-libs
```

Arch, Manjaro:

```bash
sudo pacman -S fuse2
```

The system asks for your password (nothing is shown as you type: normal).

> Not sure FUSE is installed? Go to the next step: if PicAtlas starts, it is. Otherwise a message mentions `libfuse.so.2`, and you come back here.

### 3. Make it executable and run it

```bash
chmod +x PicAtlas-*-linux-x86_64.AppImage
./PicAtlas-*-linux-x86_64.AppImage
```

Or with the file manager: right-click the file › **Properties** › **Permissions** › tick **Allow executing file as program**, then double-click it.

At first start PicAtlas opens its window (or, where the needed graphics library is missing, your browser at `http://127.0.0.1:8765`). The welcome screen guides you: see [First steps](/en/documentation/premiers-pas/).

### 4. Add it to your menu (optional)

```bash
mkdir -p ~/Applications ~/.local/share/applications
mv ~/Downloads/PicAtlas-*-linux-x86_64.AppImage ~/Applications/PicAtlas.AppImage
cat > ~/.local/share/applications/picatlas.desktop <<'EOF'
[Desktop Entry]
Type=Application
Name=PicAtlas
Comment=Your photos as travel journals
Exec=%h/Applications/PicAtlas.AppImage
Terminal=false
Categories=Graphics;Photography;Viewer;
EOF
```

## Option 2: the `.tar.gz` archive (no FUSE)

```bash
cd ~/Downloads
mkdir -p ~/PicAtlas
tar -xzf PicAtlas-*-linux-x86_64.tar.gz -C ~/PicAtlas
~/PicAtlas/picatlas/picatlas
```

## Where is my data?

In `~/.local/share/PicAtlas` (database, thumbnails, settings, logs). See [Back up and update](/en/documentation/guides/sauvegarde/). Your photos are never moved or deleted; PicAtlas only writes next to them when you rotate or retouch (retouching makes a **new** file).

## Update, uninstall

- **Update**: replace the old file (or folder) with the new version. Your data stays and is migrated at start.
- **Uninstall**: delete the AppImage (or `~/PicAtlas`) and the launcher. Delete `~/.local/share/PicAtlas` to erase all data.

## Not working?

See [Troubleshooting](/en/documentation/depannage/).
