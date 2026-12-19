---
title: Troubleshooting
---

# Troubleshooting

Find your problem in the list. PicAtlas logs are in the `logs` folder of your data (see [Disk space](/en/documentation/installer/espace-disque/) for its location): `carnets.log` for the server, `desktop.log` for the desktop app.

## Installation

### Windows shows “Windows protected your PC”

Expected: PicAtlas is not signed yet. Click **More info** then **Run anyway**.

### The PicAtlas window is blank or does not open (Windows)

You probably lack **WebView2**, the component that draws the window. Install “WebView2 Runtime” (free, from Microsoft) and restart PicAtlas. Otherwise open `http://127.0.0.1:8765` in your browser while PicAtlas runs.

### Linux: “libfuse.so.2” or “FUSE” in the error

The AppImage needs FUSE. Install it (one command per distribution: see [Install on Linux](/en/documentation/installer/linux/)) or use the `.tar.gz` archive, which does not need it.

### Linux: “GLIBC_2.36 not found” or a library error

Your distribution is too old (for example Ubuntu 22.04). Use Debian 12, Ubuntu 24.04 or newer, or install PicAtlas with Docker.

### Linux: “QT cannot be loaded”, “libxkbfile.so.1”, or the window closes at once

This is a defect of **version 0.3.0** on recent distributions (Ubuntu 24.04 for example) and under WSL: its window does not open. It is fixed in the next version. Meanwhile, use PicAtlas without its window: add `server` to the command, then open `http://127.0.0.1:8765` in your browser.

```bash
./PicAtlas-*-linux-x86_64.AppImage server
```

Everything else works the same. Ctrl+C in the terminal stops PicAtlas.

### Linux: nothing shows, or only the browser

Without a compatible graphics library PicAtlas opens in your browser at `http://127.0.0.1:8765`: this is normal and complete.

### Docker: the container stops immediately

Run `docker compose logs picatlas`. Common causes: `secrets/picatlas_password` is missing, empty or under 8 characters; `PHOTOS_DIR` is not set in `.env`.

### Podman: “Image picatlas:0.3.0 denied”

After `podman load`, the image may appear as `localhost/picatlas:0.3.0-server-amd64`. Add the tag expected by the Compose file:

```bash
podman tag localhost/picatlas:0.3.0-server-amd64 picatlas:0.3.0
```

### Docker: the page does not open from another device

In `.env`, `PICATLAS_BIND` must be `0.0.0.0` (not `127.0.0.1`), then `docker compose up -d`. Also check the machine’s firewall for port 8765.

### Docker: “bad host name” or page refused

The address you type must be accepted: by default any name is (with a password). If you set `PICATLAS_ALLOWED_HOSTS`, add the name or address you use.

### Docker HTTPS: the certificate does not arrive

See “If the certificate does not arrive” in [Install with Docker](/en/documentation/installer/docker/): domain name, ports 80 and 443, delay.

### Home Assistant: PicAtlas is not in “Local add-ons”

Check the folder is `addons/picatlas/` with `config.yaml` **directly inside** (not `addons/picatlas/picatlas/`). Then **Store › ⋮ › Check for updates**, and reload the page.

### Home Assistant: installation fails or takes very long

The image is built on the machine: 10 to 20 minutes on a Raspberry Pi 4, and it needs space (4 GB). Check free space and Internet access, then retry.

### Home Assistant: the page does not open

The add-on must be **started**. Open `http://<Pi IP address>:8765`; if that works but `homeassistant.local` does not, add that name to the `allowed_hosts` option.

## Using PicAtlas

### My photos are not found

Check the folder still exists and, for a NAS, that it is **on and connected** (network drive mounted). On Windows a network drive may be disconnected after a restart: reopen it in Explorer. Then ☰ menu › **Update**.

### No trips appear

PicAtlas only builds trips from photos with a **GPS position and a date**. Also check you set a **Home** place (☰ menu › Configuration › Usual places): without it nothing can be “far from home”.

### A trip is split wrongly

☰ menu › Configuration › Trip detection: adjust a setting and click **See what would change** before applying. You can also cut or merge by hand in a trip, in **Edit** mode.

### Thumbnails are grey or slow

The first time a photo is opened its original is read (sometimes from a slow NAS); the thumbnail is then kept. If the NAS is off, a grey image shows until it is back.

### A rotation or retouch is refused

PicAtlas writes next to your photos: the folder must be **writable**. In Docker, `PUID` and `PGID` in `.env` must be those of the photos’ owner; on Home Assistant the share must be mounted read-write.

### PicAtlas is slow during the first scan

Expected: reading tens of thousands of photos, then analysing themes and faces, takes time, especially on a NAS or small computer. Follow progress in ☰ menu › **Update**. You can turn the analyses off in Configuration.

### “Port 8765 is already in use”

Another copy of PicAtlas is running: close it. Otherwise PicAtlas takes the next port; the exact address is in its log.

### I forgot the password (Docker, Home Assistant)

Docker: edit `secrets/picatlas_password` then `docker compose restart`. Home Assistant: change the add-on’s `password` option and restart it.

## Still stuck?

Keep the `logs/carnets.log` file from your data: it says what happened. Your work is in the `db/photos.db` database: [back it up](/en/documentation/guides/sauvegarde/) before any manipulation.
