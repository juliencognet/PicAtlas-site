---
title: Back up and update
---

# Back up and update

## What is stored, and what is irreplaceable

Your photos stay where they are: **PicAtlas does not copy them**. What it builds is kept in its data folder (see [Disk space](/en/documentation/installer/espace-disque/) for its location on your system). Not everything has the same value:

| Item | Can it be rebuilt? | Back it up? |
|---|---|---|
| **The database `db/photos.db`**: your corrections (names, stories, hearts, covers, steps cut or merged), named people, circles, albums, books and creations, usual places | **No.** It is the result of your work. PicAtlas can rebuild trips from photos, but not what you wrote or chose. | **Yes, always.** It is the only truly irreplaceable file (0.25 GB for 150,000 photos). |
| **Settings** (`config/`) | not automatically, but quick to redo | Yes (a few KB) |
| **GPX tracks** (`traces/`) you dropped in | No (you downloaded them) | Yes (a few MB) |
| **Retouch files** (`…_retouche.jpg`), next to your photos | No | They sit **with your photos**: back them up together |
| Thumbnails, book previews | Yes: rebuilt on demand | No |
| Image analysis (`cache/embeddings.db`) | Yes, but slow (hours or days) | Optional |
| Models and geographic data | Yes: downloaded again | No |

**Why the database first?** Everything else is rebuilt from your photos and this database, whereas the database holds what only you decided. Losing thumbnails costs time; losing the database costs weeks of work.

**Your photos themselves** are your originals: back them up as you already do (outside PicAtlas). PicAtlas never modifies them, except a rotation or retouch you request; a retouch creates a **new** file and leaves the original intact.

## How to back up

### Desktop app (Windows, Linux): close, then copy

Close PicAtlas (no `-wal` file is then in progress), then copy the **`db`** folder of your data (with `config` and `traces`) to an external drive or another computer. `db/backups` also holds safety copies PicAtlas makes before heavy operations (deleting a source, cleanup, applying settings): they do not replace your own backup, as they sit on the same disk.

### Docker: without stopping PicAtlas

A consistent copy of the database, made by SQLite itself, while PicAtlas keeps running:

```bash
docker compose exec picatlas python -c "import sqlite3; s=sqlite3.connect('/data/db/photos.db'); d=sqlite3.connect('/data/db/backups/photos_manual.db'); s.backup(d); d.close()"
docker cp picatlas:/data/db/backups/photos_manual.db ./photos_$(date +%F).db
```

The first line writes the copy into the volume; the second takes it out of the container, dated today.

### Do not copy `photos.db` alone

PicAtlas uses an SQLite mode called **WAL**, which keeps some recent changes in a neighbouring file (`photos.db-wal`) until they are merged into the database. Copying only `photos.db` while PicAtlas runs can give an **incomplete or unusable** copy. Two safe ways:

1. use the Docker command above;
2. **close PicAtlas**, then copy the whole data folder.

### A backup of the whole data folder

Close PicAtlas and copy the complete folder to an external drive or another computer. It is heavy (several GB) because of thumbnails; for just the essentials copy `db/`, `config/` and `traces/`.

**Docker, whole volume** (PicAtlas stopped):

```bash
docker compose stop
docker run --rm -v picatlas_picatlas-data:/data -v "$PWD":/backup alpine tar czf /backup/picatlas-data.tar.gz -C /data .
docker compose start
```

(`picatlas_picatlas-data` is the volume name: check with `docker volume ls`.)

**Home Assistant**: the add-on’s storage is part of Home Assistant backups (**Settings › System › Backups**): tick PicAtlas.

### When and how often

- A **weekly** backup is enough if you work in PicAtlas regularly; monthly otherwise.
- Make one **before every important update**.
- Keep at least **one copy off the machine** (external drive, another computer, NAS), not only `db/backups` on the same disk.

## Restore

1. Close PicAtlas.
2. Replace `db/photos.db` with your backup (renamed `photos.db`) and **delete** `photos.db-wal` and `photos.db-shm` if present.
3. Start PicAtlas: missing thumbnails rebuild as you browse.

## Updating PicAtlas

Your database and settings are kept; PicAtlas migrates its data at the first start of the new version.

- **Windows**: run the new installer.
- **Linux**: replace the AppImage (or archive folder).
- **Docker**: change `PICATLAS_VERSION` in `.env`, then run `docker compose pull && docker compose up -d`. With `PICATLAS_VERSION=latest`, `docker compose pull && docker compose up -d` is enough.
- **Home Assistant**: update the add-on from the store.

**Back up first.** A newer version may transform the database so that an older one can no longer read it: going back means restoring the backup.
