---
title: Install on Home Assistant
---

# Install on Home Assistant

PicAtlas can run as a Home Assistant **add-on**. If you already have a Raspberry Pi or mini-PC running Home Assistant OS all the time, this is the easiest way to have PicAtlas on your whole home network.

## Requirements

| | Minimum | Recommended |
|---|---|---|
| Home Assistant | **Home Assistant OS** or Supervised (add-ons must be available: the “Container” install has none) | up to date |
| Machine | Raspberry Pi 4 (arm64) or PC (amd64) | **Raspberry Pi 4 or 5, 8 GB** |
| Memory | 4 GB free | 8 GB |
| Disk space | 4 GB for the add-on, plus data: **from 4 GB (10,000 photos) to 15–20 GB (150,000 photos)** | **an SSD**: an SD card alone is too slow and wears out with the database |
| Photos | on the network (NAS) or on an attached drive | |
| Access | file access: the **Samba share** or **Terminal & SSH** add-on | |

See [Disk space and requirements](/en/documentation/installer/espace-disque/). **Allow time**: the first scan of a large library, and especially face and theme analysis, is slow on a Raspberry Pi (it runs in the background; you can browse trips meanwhile).

## 1. Download

On the [Download](/en/telecharger/) page take **`picatlas-<version>-homeassistant.zip`**.

## 2. Copy the add-on into Home Assistant

**With the “Samba share” add-on** (simplest):

1. In Home Assistant, **Settings › Add-ons › Add-on Store**, install **Samba share**, set a username and password in its configuration, start it.
2. On your computer open the share `\\homeassistant.local\addons` (Windows Explorer address bar; Mac/Linux: “Connect to server” `smb://homeassistant.local/addons`).
3. Unzip the file and copy the **`picatlas`** folder into that `addons` share. You should have `addons/picatlas/config.yaml`.

**With “Terminal & SSH”**: copy the `picatlas` folder to `/addons` with `scp`.

## 3. Install the add-on

1. **Settings › Add-ons › Add-on Store**, menu **⋮** top right › **Check for updates** (reload the page if needed).
2. A **Local add-ons** section shows **PicAtlas**: open it and click **Install**.
3. **Installation takes 10 to 20 minutes on a Raspberry Pi 4**: Home Assistant builds the image on your machine. Stay on the progress page until it ends.

## 4. Give access to your photos

PicAtlas sees the folders Home Assistant shows under **`/media`** (and `/share`).

- **Photos on a NAS**: **Settings › System › Storage › Add network storage**, type **Media** (or Share), then the NAS address, share name and credentials. It appears under `/media/<name>`.
- **Photos on a USB drive**: plug it in; it appears in the same screen and under `/media`.

The NAS must be on and reachable when PicAtlas reads the photos.

## 5. Configure and start

In the add-on’s **Configuration** tab:

| Option | Set to |
|---|---|
| `password` | **a password**: recommended. Empty = no password, only acceptable if nobody else can reach your network |
| `allowed_hosts` | the names or addresses you will type in the browser: the default fits `homeassistant.local` and `192.168.x.x` networks; otherwise add your address or range |

Click **Save**, then in the **Info** tab, **Start**. Enable **Start on boot** to have it restart with Home Assistant, and **Watchdog** to restart it after a crash.

## 6. Open PicAtlas

In any browser at home: **`http://homeassistant.local:8765`** (or `http://<Pi IP address>:8765`). The welcome screen guides you ([First steps](/en/documentation/premiers-pas/)). When adding a photo source, choose a folder under **`/media/…`**.

## Access from the Internet

Do not expose port 8765 to the Internet. Use a secure access Home Assistant already offers: the **Tailscale** add-on (private VPN: simplest and safest), or an HTTPS proxy such as **Nginx Proxy Manager** or **Caddy**, with a domain name and a PicAtlas password.

## Data, backup, update

- Data (database, thumbnails, settings) lives in the add-on’s storage and is **kept across updates**. It is included in Home Assistant backups: **Settings › System › Backups**, tick PicAtlas. See [Back up and update](/en/documentation/guides/sauvegarde/).
- **Update**: replace `addons/picatlas` with the new version, **Check for updates**, then **Update**. Back up first.
- **Uninstall**: Info tab › Uninstall (the add-on’s data is then deleted; your photos never).

## Not working?

See [Troubleshooting](/en/documentation/depannage/).
