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
