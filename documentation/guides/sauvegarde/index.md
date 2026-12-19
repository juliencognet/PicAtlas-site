---
title: Sauvegarder et mettre à jour
---

# Sauvegarder et mettre à jour

## Ce qui est stocké, et ce qui est irremplaçable

Vos photos restent où elles sont : **PicAtlas ne les copie pas**. Ce qu’il fabrique est rangé dans son dossier de données (voir [Espace disque](/documentation/installer/espace-disque/) pour l’emplacement selon votre système). Tout n’a pas la même valeur :

| Élément | Peut-on le refaire ? | À sauvegarder ? |
|---|---|---|
| **La base `db/photos.db`** : vos corrections (noms, récits, cœurs, couvertures, étapes coupées ou réunies), les personnes nommées, les cercles, les albums, les livres et créations, vos lieux habituels | **Non.** C’est le résultat de votre travail. PicAtlas peut refaire les voyages depuis les photos, mais pas ce que vous avez écrit ou choisi. | **Oui, toujours.** C’est le seul fichier vraiment irremplaçable (0,25 Go pour 150 000 photos). |
| **Les réglages** (`config/`) : seuils de détection, activités, dossiers techniques | Non, mais ils se refont en quelques minutes | Oui (quelques Ko) |
| **Les traces GPX** (`traces/`) que vous avez déposées | Non (c’est vous qui les avez téléchargées) | Oui (quelques Mo) |
| Les fichiers **retouches** (`…_retouche.jpg`), qui sont à côté de vos photos | Non | Ils sont **avec vos photos** : sauvegardez-les avec elles |
| Les miniatures, aperçus de livres | Oui : refaits à la demande | Non |
| L’analyse des images (`cache/embeddings.db`) | Oui, mais c’est long (heures ou jours) | Facultatif |
| Les modèles et données géographiques | Oui : retéléchargés | Non |

**Pourquoi la base d’abord ?** Parce que tout le reste se reconstruit à partir de vos photos et de cette base, alors que la base contient ce que vous seul avez décidé. Perdre les miniatures coûte du temps ; perdre la base coûte des semaines de travail.

**Et vos photos elles-mêmes** : ce sont vos originaux, sauvegardez-les comme vous le faites déjà (c’est hors de PicAtlas). PicAtlas ne les modifie jamais, sauf une rotation ou une retouche que vous demandez ; une retouche crée un **nouveau** fichier, l’original reste intact.

## Comment sauvegarder

### Application de bureau (Windows, Linux) : fermer, puis copier

Fermez PicAtlas (il n'y a alors plus de fichier `-wal` en cours), puis copiez le dossier **`db`** de vos données (avec `config` et `traces`) vers un disque externe ou un autre ordinateur. Le dossier `db/backups` contient en plus les copies de sécurité que PicAtlas fait lui-même avant ses opérations lourdes (suppression d'une source, nettoyage, réglages appliqués) : elles ne remplacent pas votre sauvegarde, elles sont sur le même disque.

### Docker : sans arrêter PicAtlas

Une copie cohérente de la base, faite par SQLite lui-même, PicAtlas pouvant continuer à tourner :

```bash
docker compose exec picatlas python -c "import sqlite3; s=sqlite3.connect('/data/db/photos.db'); d=sqlite3.connect('/data/db/backups/photos_manuelle.db'); s.backup(d); d.close()"
docker cp picatlas:/data/db/backups/photos_manuelle.db ./photos_$(date +%F).db
```

La première ligne écrit la copie dans le volume ; la seconde la sort du conteneur, datée du jour.
### Ne copiez pas le seul fichier `photos.db`

PicAtlas travaille avec un mode de SQLite appelé **WAL**, qui laisse une partie des changements récents dans un fichier voisin (`photos.db-wal`) tant qu’ils ne sont pas rangés dans la base. Si vous copiez uniquement `photos.db` pendant que PicAtlas tourne, la copie peut être **incomplète ou inutilisable**. Deux moyens sûrs :

1. utiliser l’outil de sauvegarde ci-dessus (le plus simple) ;
2. **fermer PicAtlas**, puis copier le dossier de données entier.

### Une sauvegarde de tout le dossier de données

Fermez PicAtlas puis copiez le dossier complet (voir son emplacement dans [Espace disque](/documentation/installer/espace-disque/)) vers un disque externe ou un autre ordinateur. C’est lourd (plusieurs Go) à cause des miniatures ; si vous voulez seulement l’essentiel, copiez `db/`, `config/` et `traces/`.

**Docker, volume entier** (PicAtlas arrêté) :

```bash
docker compose stop
docker run --rm -v picatlas_picatlas-data:/data -v "$PWD":/sauvegarde alpine tar czf /sauvegarde/picatlas-data.tar.gz -C /data .
docker compose start
```

(`picatlas_picatlas-data` est le nom du volume : vérifiez-le avec `docker volume ls`.)

**Home Assistant** : le stockage du module est inclus dans les sauvegardes de Home Assistant (**Paramètres › Système › Sauvegardes**) : cochez PicAtlas.

### Quand et combien

- Une sauvegarde **chaque semaine** suffit si vous travaillez régulièrement dans PicAtlas ; une par mois sinon.
- Faites-en une **avant chaque mise à jour** importante.
- Gardez au moins **une copie hors de la machine** (disque externe, autre ordinateur, NAS), pas seulement le dossier `db/backups` qui est sur le même disque.

## Restaurer

1. Fermez PicAtlas.
2. Remplacez `db/photos.db` par votre sauvegarde (renommée `photos.db`) et **supprimez** les fichiers `photos.db-wal` et `photos.db-shm` s’ils existent.
3. Relancez PicAtlas : les miniatures manquantes se refont au fil de l’affichage.

## Mettre à jour PicAtlas

Votre base et vos réglages sont conservés ; PicAtlas migre ses données au premier démarrage de la nouvelle version.

- **Windows** : lancez le nouvel installeur.
- **Linux** : remplacez l’AppImage (ou le dossier de l’archive).
- **Docker** : changez `PICATLAS_VERSION` dans `.env`, puis lancez `docker compose pull && docker compose up -d`. Avec `PICATLAS_VERSION=latest`, `docker compose pull && docker compose up -d` suffit.
- **Home Assistant** : mettez à jour le module depuis la boutique.

**Faites une sauvegarde avant.** Une version plus récente peut transformer la base de façon qu’une version plus ancienne ne sache plus la lire : revenir en arrière suppose de restaurer la sauvegarde.
