---
title: Espace disque et configuration minimale
---

# Espace disque et configuration minimale

Avant d’installer PicAtlas, vérifiez deux choses : que votre machine est assez puissante, et que vous avez assez de **place sur le disque**. Cette page donne les deux, pour tous les types d’installation.

## Configuration minimale, par type d’installation

| | Windows | Linux (AppImage) | Docker | Home Assistant |
|---|---|---|---|---|
| **Système** | Windows 10 ou 11, 64 bits | distribution récente 64 bits (glibc 2.36 ou plus : Debian 12, Ubuntu 24.04, Fedora 38…) | Docker 24 ou plus avec Compose, sous Linux, Windows ou macOS | Home Assistant OS ou Supervised, **avec modules complémentaires** |
| **Processeur** | Intel ou AMD 64 bits, 4 cœurs conseillés | Intel ou AMD 64 bits, 4 cœurs conseillés | amd64 ou arm64 | arm64 (Raspberry Pi 4 ou 5) ou amd64 |
| **Mémoire** | 4 Go (8 Go conseillés) | 4 Go (8 Go conseillés) | 4 Go, **6 Go conseillés** pour le conteneur | **8 Go** (Raspberry Pi 4 de 8 Go) |
| **Place pour l’application** | 0,5 Go | 0,5 Go | 3 Go (image et conteneur) | 4 Go (l’image se construit sur la machine) |
| **Écran** | oui (fenêtre) | oui, ou navigateur | non : on utilise un navigateur | non : navigateur |
| **Réseau** | seulement pour les cartes, les noms de lieux et les téléchargements des modèles | idem | idem | idem |

**Les « 4 cœurs »** ne sont pas obligatoires : PicAtlas fonctionne sur un processeur plus modeste, mais la **première lecture** (photos, visages, thèmes) sera simplement plus longue. Une carte graphique n’est pas nécessaire ; sous Windows, PicAtlas s’en sert pour accélérer la reconnaissance des visages si elle répond.

**Internet** n’est pas indispensable en permanence. Il sert à afficher les fonds de carte, à télécharger les noms de lieux (les données géographiques des pays que vous avez visités) et, à la première utilisation de la reconnaissance des visages et de l’analyse des thèmes, à télécharger leurs modèles (voir plus bas). Vos photos, elles, ne quittent jamais votre machine.

## Où PicAtlas range ses fichiers

| Installation | Dossier des données |
|---|---|
| Windows | `%LOCALAPPDATA%\PicAtlas` |
| Linux | `~/.local/share/PicAtlas` |
| Docker | volume `picatlas-data` (monté sur `/data`) |
| Home Assistant | stockage du module (`/data/storage`) |

**Vos photos ne sont jamais copiées** : PicAtlas les lit là où elles sont (disque, NAS). Le dossier des données ne contient que ce que PicAtlas fabrique.

## Ce qui est stocké, et sa taille

| Contenu | À quoi il sert | Taille mesurée sur une photothèque de 150 000 photos |
|---|---|---|
| **La base** (`db/photos.db`) | la liste de vos photos, les voyages et étapes, **toutes vos corrections** (noms, récits, cœurs, couvertures), les personnes et cercles, les albums, les livres et créations | **0,25 Go** |
| **Les sauvegardes de la base** (`db/backups`) | une copie de sécurité faite avant les opérations lourdes (suppression d’une source, nettoyage…) | **1 à 3 Go** selon leur nombre (10 gardées) |
| **Les miniatures** (`thumbnails`) | les petites images affichées partout dans PicAtlas, pour ne pas relire l’original (souvent sur un NAS lent) | **environ 10 Go** (soit ~70 Mo par millier de photos) |
| **Les miniatures de visages** (`thumbnails/faces`) | les petits portraits de la page Personnes | 1,2 Go |
| **Les aperçus de livres et créations** | les pages de livres et affiches déjà calculées | 0,3 à 0,5 Go |
| **L’analyse des images** (`cache/embeddings.db`) | l’« empreinte » de chaque photo analysée, qui sert aux thèmes, aux visages et aux photos presque identiques | **1,5 Go** (25 000 photos analysées) ; environ 9 Go si toutes les photos sont analysées |
| **Le modèle des thèmes** (`cache/models`) | le modèle d’intelligence artificielle qui reconnaît les thèmes (téléchargé une fois) | 1,5 Go |
| **Les modèles de visages** (`models`) | détection et reconnaissance des visages (téléchargés une fois) | 0,3 Go |
| **Les données géographiques** (`geo`) | contours des communes, noms de lieux, relief… pour les pays visités | 1 Go (France seule : 0,5 Go) |
| **Index de recherche des lieux** (`cache`) | pour chercher un lieu par son nom | 0,15 Go |
| **Réglages, journaux, traces GPX** | | quelques Mo |

### Combien faut-il prévoir ?

| Votre photothèque | Espace à prévoir |
|---|---|
| 10 000 photos | 4 Go |
| 50 000 photos | 8 Go |
| 150 000 photos | **15 à 20 Go** |
| 500 000 photos | 40 à 50 Go |

Ces chiffres sont **des ordres de grandeur** : ils partent d’une mesure réelle (150 000 photos, plusieurs appareils) et supposent que l’analyse porte sur un échantillon des photos (le réglage par défaut). Analyser **toutes** les photos ajoute plusieurs Go. Les miniatures dominent : un grand nombre de photos de petite taille donne un total plus bas, des photos très variées un total plus haut.

**Le conseil** : mettez le dossier des données sur un **disque rapide** (SSD), de préférence interne, et **jamais sur un partage réseau** (la base y serait lente et pourrait se corrompre). Vos photos, elles, peuvent rester sur le NAS.

### Où gagner de la place

- **Les miniatures** peuvent être supprimées sans risque (dossier `thumbnails`) : PicAtlas les refait à la demande, mais l’affichage sera lent le temps de les reconstruire.
- **Les sauvegardes de la base** anciennes (`db/backups`) peuvent être supprimées une fois que vous avez vérifié que tout est en ordre.
- Désactiver l’**analyse des visages** ou celle des **thèmes** (Configuration) évite leurs modèles et leurs empreintes.

À l’inverse, **ne supprimez jamais `db/photos.db`** : c’est le seul fichier qui contient votre travail. Voir [Sauvegarder et mettre à jour](/documentation/guides/sauvegarde/).

## Exemples de machines

- **Un PC portable récent, 8 Go, SSD de 512 Go** : parfait jusqu’à plusieurs centaines de milliers de photos.
- **Un Raspberry Pi 4 de 8 Go avec SSD** (Home Assistant ou Docker) : suffisant, mais la première analyse des visages et des thèmes est lente (non mesurée sur un Pi : comptez longtemps pour une grande photothèque). Évitez la carte SD seule : trop lente et trop fragile pour la base.
- **Un NAS** : lancez PicAtlas en Docker, avec les données sur un volume du NAS en SSD si possible.
