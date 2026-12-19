---
title: Install with Docker
---

# Install with Docker

Load the image (`docker load -i picatlas-<version>-docker-amd64.tar`), then use the shipped deployment files: copy `.env.example` to `.env`, choose a password of at least 8 characters and the folder of your photos, then `docker compose up -d`. The image refuses to start without a password.

To expose it outside your home, put it behind an HTTPS proxy (a `Caddyfile.example` is provided) and declare it with `PICATLAS_TRUSTED_PROXIES`.
