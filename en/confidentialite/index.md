---
layout: page
title: Privacy
---

<div class="priv">

# Your photos never leave <em>home</em>

PicAtlas has no cloud storage, no tracking and no ads, and no account is needed to use it. Your photos, faces and places stay on your machine. Here, at a glance, is what stays home, what the software downloads, and the only thing that can leave.

<PrivacySchema lang="en" />

<div class="priv-3">
<div><h3>At home</h3><p>Your photos, faces, positions and the PicAtlas database stay on your PC, your server or your Raspberry Pi. Face and theme analysis also runs there. Your photos are never moved or modified.</p></div>
<div><h3>We download</h3><p>To draw maps and name places, PicAtlas fetches public, open data, always over https: map backgrounds, communes and parks, relief, analysis models. No request contains a photo or a face; weather, off by default, is the only one that sends a rounded position.</p></div>
<div><h3>Your decision</h3><p>Only one thing can leave: when you order a printed book, its PDF and the order are sent over https to our partner printer. Ordering will require an account on our service and a payment, but only to order: never to use PicAtlas. Ordering is not open yet.</p></div>
</div>

## Depending on your installation

- **On your PC** (Windows app): everything is local, no password.
- **On a server** (Docker): a built-in password is required, and the server does not expose itself on the Internet.
- **On a Raspberry Pi** (Home Assistant): meant for your home network, password optional.

Publishing a server on the Internet remains your decision, behind an HTTPS proxy (see the Docker guide).

## What PicAtlas does not do

- It never modifies, moves or deletes your photos. An edit writes a **new** file next to the original.
- It sends no statistics and no error reports.
- Your usual places (home, family) stay in your database and are never published.

## The detail, service by service

<details class="priv-det">
<summary>See the 8 services the software contacts (taken from its code)</summary>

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

**Ordering a printed book (not open yet).** When it opens, the order will send over https to our partner printer: the book PDF, which contains the photos you chose for that book and only those, plus the information needed for delivery and payment. Nothing is sent before you confirm the order.

</details>

</div>
