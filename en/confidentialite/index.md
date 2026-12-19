---
layout: page
title: Privacy
---

# Your photos never leave home

PicAtlas has no account, no cloud, no tracking and no ads. No photo, thumbnail, photo position or face ever goes online. Below, nothing omitted, are **all** the services the software contacts, taken from its code.

| Why | Address | What leaves | When |
|---|---|---|---|
| Map backgrounds (tiles, icons, fonts) | `tiles.openfreemap.org` | Tile number and zoom, never a photo position. Goes through your PicAtlas server (relay), nothing is stored on disk. | Always (can be disabled: --no-map) |
| French geographic data (communes, parks) | `data.geopf.fr` | Requests on public layers, no photo position. | During an update |
| Places and country names (GeoNames, borders) | `download.geonames.org, raw.githubusercontent.com` | Only country codes leave. Files are read locally. | During an update |
| Foreign parks (OpenStreetMap) | `overpass-api.de, overpass.kumi.systems` | One country code, never a position. | In the background after an update |
| Relief for book maps (Copernicus) | `copernicus-dem-30m.s3.amazonaws.com` | The name of a one-degree tile. | If you compose a map book |
| Searching a place by name | `photon.komoot.io` | The text you type, nothing else. | When you search a place |
| Analysis models (themes, faces) | `huggingface.co` | Downloading a model file. The analysis then runs on your computer. | When analysis is switched on |
| Weather (off by default) | `archive-api.open-meteo.com` | A date and a position rounded to 0.1°. | Only if you switch it on (--meteo) |
## What PicAtlas does not do

- It never modifies, moves or deletes your photos. An edit writes a **new** file next to the original.
- It sends no statistics and no error reports.
- Your usual places (home, family) stay in your database and are never published.

## On a home server

Server mode (Docker, Home Assistant) is protected by a built-in password and does not expose itself on the Internet: it is up to you to publish it behind an HTTPS proxy (see the Docker guide).
