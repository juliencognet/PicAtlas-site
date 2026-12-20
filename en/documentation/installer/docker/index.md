---
title: Install with Docker
---

# Install with Docker

Docker runs PicAtlas as a **service** on a computer, server or NAS that stays on. You then use it from any browser at home. It is the right choice if your photos are on a NAS, or for a Raspberry Pi (`arm64` image).

PicAtlas in Docker is **password-protected, always**: the image refuses to start without one.

## Requirements

| | Minimum | Recommended |
|---|---|---|
| Docker | Docker 24 with the Compose plugin | latest |
| Processor | amd64 or arm64 | 4 cores |
| Memory | 4 GB free for the container | 6 GB (limit set in `compose.yaml`) |
| Disk space | 3 GB for the image, plus data in the volume: **from 4 GB (10,000 photos) to 15–20 GB (150,000 photos)** | an SSD; never the volume on a network share |
| Network | for access from the Internet: a domain name, ports 80 and 443 open to the machine | |

See [Disk space and requirements](/en/documentation/installer/espace-disque/). Check with `docker --version` and `docker compose version`.

## 1. Download the deployment files

On the [Download](/en/telecharger/) page take **`picatlas-0.3.0-docker-compose.zip`**. Extract it on the machine that will run PicAtlas.

```bash
unzip picatlas-0.3.0-docker-compose.zip -d picatlas
cd picatlas
cp .env.example .env
mkdir secrets
```

## 2. Pull the image from Docker Hub

Docker automatically selects the matching processor image (`amd64` or `arm64`):

```bash
docker compose pull
```

You can also pull it directly:

```bash
docker pull docker.io/jcognet1979/picatlas:0.3.0
```

The public image is `docker.io/jcognet1979/picatlas`.

Edit `.env`:

| Line | Set to |
|---|---|
| `PICATLAS_IMAGE` | `docker.io/jcognet1979/picatlas` |
| `PICATLAS_VERSION` | the version, for example `0.3.0`, or `latest` |
| `PHOTOS_DIR` | your photos folder on this machine, e.g. `/volume1/photos` |
| `PICATLAS_BIND` | `127.0.0.1` to open PicAtlas only from the machine itself; **`0.0.0.0`** to open it from other devices at home |
| `PICATLAS_PORT` | the port, `8765` by default |
| `PUID`, `PGID` | the numeric user owning your photos (`id -u`, `id -g`): needed so PicAtlas can save a rotation or retouch |

## Windows: a local disk or NAS

On Windows, Docker Desktop and Podman do not accept exactly the same paths in Compose. The folder inside the container is always **`/photos`**; only the `PHOTOS_DIR` value changes with the engine.

| Docker engine | Local disk | Network disk |
|---|---|---|
| Docker Desktop | Windows path with forward slashes, for example `C:/Users/Julien/Pictures` | SMB share mounted as a Windows drive, for example `W:/Photos`, or a Linux/WSL mount |
| Podman on Windows | WSL path, for example `/mnt/c/Users/Julien/Pictures` | SMB/CIFS share mounted in WSL, for example `/mnt/picatlas-photos` |

Do not use a UNC address such as `\\192.168.1.30\Photos` directly in Compose: it belongs to the Windows host and is not a Linux container path.

### Docker Desktop: local disk

In Docker Desktop, make sure the relevant drive is shared with containers (**Resources › File Sharing** or WSL integration, depending on your Docker Desktop version). Then use forward slashes in `.env`:

```ini
PHOTOS_DIR=C:/Users/Julien/Pictures
PUID=1000
PGID=1000
```

Verify the mount with Docker Desktop:

```powershell
docker compose config
docker compose exec --user 1000:1000 picatlas python -c "import os; print(os.path.isdir('/photos')); print(os.access('/photos', os.R_OK | os.X_OK)); print(os.listdir('/photos')[:10])"
```

In PicAtlas, choose `/photos` as the source.

The `PUID` and `PGID` values above suit a common Linux setup. They may be adjusted for the account used by Docker Desktop or WSL. If Docker Desktop refuses the folder, check the drive sharing permissions in Docker Desktop first.

### Podman: local disk in WSL

On Windows with **Podman**, use WSL as the Linux environment for Podman. Compose must receive a Linux path visible in WSL.

Open WSL and verify that the folder is visible:

```bash
wsl -d Ubuntu-24.04
ls /mnt/c/Users/Julien/Pictures
```

In `.env`, use the WSL path:

```ini
PHOTOS_DIR=/mnt/c/Users/Julien/Pictures
PUID=1000
PGID=1000
```

The folder and files must be readable by the user specified with `PUID` and `PGID`. To find the WSL account UID/GID:

```bash
id
```

Start from WSL:

```bash
cd /mnt/c/Users/Julien/Downloads/picatlas-0.3.3-docker-compose/picatlas
podman compose up -d
```

Verify the mount produced by Compose:

```bash
podman compose config
podman exec --user 1000:1000 picatlas python -c "import os; print(os.listdir('/photos')[:10])"
```

In PicAtlas, choose `/photos` as the source.

### Mount a network NAS

For a Synology, SMB or CIFS share, mount the share in the Linux environment that starts Compose instead of passing a UNC address directly.

#### Docker Desktop

Two approaches are possible:

- mount the share as a Windows drive (for example `W:/Photos`) before running `docker compose` from Windows;
- run Compose from a WSL distribution and mount the share with CIFS in that distribution.

Example when the Windows drive is already mounted:

```ini
PHOTOS_DIR=W:/Photos
PUID=1000
PGID=1000
```

If Docker Desktop does not share that drive or refuses the folder, use a CIFS mount in WSL and start `docker compose` from that distribution.

#### Podman

Mount the share in WSL before starting PicAtlas. The example below uses `192.168.1.30` as the NAS address:

```bash
wsl -d Ubuntu-24.04
sudo mkdir -p /mnt/picatlas-photos
sudo nano /root/.smb-picatlas
```

Write one setting per line:

```ini
username=YOUR_USERNAME
password=YOUR_PASSWORD
domain=WORKGROUP
```

Restrict access to the password file:

```bash
sudo chmod 600 /root/.smb-picatlas
```

Mount the share:

```bash
sudo mount -t cifs //192.168.1.30/Photos /mnt/picatlas-photos \
  -o credentials=/root/.smb-picatlas,uid=1000,gid=1000,file_mode=0775,dir_mode=0775,vers=3.0
```

Verify that the photos are visible:

```bash
ls /mnt/picatlas-photos
```

Then use that Linux path in `.env`:

```ini
PHOTOS_DIR=/mnt/picatlas-photos
PUID=1000
PGID=1000
```

Restart Compose from WSL:

```bash
podman compose up -d --force-recreate
```

In PicAtlas, use `/photos` as the source folder.

To mount the share automatically after WSL restarts, add this line to `/etc/fstab`:

```fstab
//192.168.1.30/Photos /mnt/picatlas-photos cifs credentials=/root/.smb-picatlas,uid=1000,gid=1000,file_mode=0775,dir_mode=0775,vers=3.0,nofail 0 0
```

### Verify the mounted folder

A successful setup should allow these commands with your Compose engine:

```powershell
docker compose config
# or: podman compose config
docker compose exec --user 1000:1000 picatlas python -c "import os; print(os.path.isdir('/photos')); print(os.access('/photos', os.R_OK | os.X_OK)); print(os.listdir('/photos')[:10])"
docker compose exec --user 1000:1000 picatlas python -c "p='/photos/.picatlas-write-test'; open(p,'w').write('ok'); import os; os.unlink(p); print('write ok')"
```

With Podman, replace `docker compose` by `podman compose` in the commands.

Do not enter a direct UNC address such as `\\server\photos` in `PHOTOS_DIR`. Use a Windows path shared with Docker Desktop, or a Linux path visible in WSL. Do not enter the host path into PicAtlas's source assistant either: inside the container, the source is `/photos`.

Write your password (**at least 8 characters**) in `secrets/picatlas_password`, on one line:

```bash
printf '%s' 'your-password-here' > secrets/picatlas_password
chmod 600 secrets/picatlas_password
```

## 3. Start

```bash
docker compose up -d
```

Open `http://<machine address>:8765`. PicAtlas asks for the password, then the welcome screen guides you ([First steps](/en/documentation/premiers-pas/)). When adding a photo source, choose the **`/photos`** folder. Check with `docker compose ps` and `docker compose logs -f`.

## Reaching it from the Internet (HTTPS)

To use PicAtlas from outside, expose it **over HTTPS**, which encrypts your password and photos in transit. Never expose it as plain `http://`.

The deployment folder has a second file, **`compose.https.yaml`**, which starts PicAtlas **and** an HTTPS relay (**Caddy**) that obtains and renews a free certificate (Let’s Encrypt) by itself. Nothing to configure in Caddy.

### What you need in addition

1. **A domain name** (or subdomain), e.g. `photos.mydomain.com`. Free “dynamic DNS” services (DuckDNS, No-IP…) provide one too.
2. That name must **point to your connection’s public IP address**: at your registrar, create an **A** record (or **AAAA** for IPv6). If your address changes, use dynamic DNS.
3. On your **internet box/router**, **forward ports 80 and 443** (TCP) to the computer running Docker. Port 80 is only used to obtain the certificate.
4. Make sure nothing else already uses ports 80 and 443 on that machine.

### Setup

In `.env`, in addition to the usual lines:

```ini
PICATLAS_DOMAIN=photos.mydomain.com
ACME_EMAIL=you@example.com
```

(`ACME_EMAIL` is optional: Let’s Encrypt uses it to warn you of an expiring certificate.) Then, instead of `docker compose up -d`:

```bash
docker compose -f compose.https.yaml up -d
```

After about a minute, open `https://photos.mydomain.com`: the padlock appears and PicAtlas asks for the password. Follow the certificate with `docker compose -f compose.https.yaml logs -f caddy`.

In this mode PicAtlas is **not reachable directly**: only Caddy receives connections, and it forwards only those for your domain. The password stays mandatory. Add `-f compose.https.yaml` to every `docker compose` command (or rename the file to `compose.yaml`).

### If the certificate does not arrive

- the name does not (yet) point to your address: wait a few minutes after creating the record, check with `nslookup photos.mydomain.com`;
- ports 80 and 443 are not forwarded, or your provider blocks them (some subscriptions behind CGNAT have no public address: use a VPN such as Tailscale instead);
- too many attempts: Let’s Encrypt rate-limits; wait an hour.

### You already have your own reverse proxy (Nginx, Traefik, Synology…)

Keep `compose.yaml` with `PICATLAS_BIND=127.0.0.1`, point your proxy to `127.0.0.1:8765`, and add to the PicAtlas service’s `environment`:

```yaml
PICATLAS_TRUSTED_PROXIES: 172.16.0.0/12   # your proxy's address (or range) as PicAtlas sees it
PICATLAS_ALLOWED_HOSTS: photos.mydomain.com
```

Your proxy must pass `X-Forwarded-For` and `X-Forwarded-Proto: https`. On a Synology NAS, the “Reverse Proxy” in the control panel does this: source `https://photos.mydomain.com`, destination `http://localhost:8765`.

## What is in the deployment folder

| File | Role |
|---|---|
| `compose.yaml` | PicAtlas alone, for the home network |
| `compose.https.yaml` | PicAtlas + HTTPS relay (Caddy), for Internet access |
| `Caddyfile` | the relay’s configuration (used by `compose.https.yaml`, nothing to edit) |
| `.env.example` | settings to copy to `.env` |
| `README.txt` | a summary of these steps |

## Back up, update, stop

- **Data**: everything that matters is in the Docker volume `picatlas-data`. See [Back up and update](/en/documentation/guides/sauvegarde/).
- **Update**: change `PICATLAS_VERSION` in `.env`, then run `docker compose pull && docker compose up -d`. With `PICATLAS_VERSION=latest`, `docker compose pull && docker compose up -d` is enough.
- **Stop**: `docker compose down` (data stays). **Erase everything**: `docker compose down -v` (also deletes the data volume; your photos are never touched).
- **Change the password**: edit `secrets/picatlas_password` then `docker compose restart`.

## Not working?

See [Troubleshooting](/en/documentation/depannage/).
