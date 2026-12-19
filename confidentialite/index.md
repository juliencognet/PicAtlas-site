---
layout: page
title: Confidentialité
---

# Vos photos ne quittent pas la maison

PicAtlas n’a ni compte, ni nuage, ni suivi, ni publicité. Aucune photo, aucune miniature, aucune position de photo, aucun visage ne part sur Internet. Voici, sans rien omettre, **tous** les services que le logiciel contacte, relevés dans son code.

| Pourquoi | Adresse | Ce qui part | Quand |
|---|---|---|---|
| Fonds de carte (tuiles, icônes, polices) | `tiles.openfreemap.org` | Numéro de tuile et zoom, jamais une position de photo. Passe par votre serveur PicAtlas (relais), rien n’est gardé sur disque. | Toujours (désactivable : --no-map) |
| Données géographiques de France (communes, parcs) | `data.geopf.fr` | Requêtes sur des couches publiques, sans position de photo. | Lors de la mise à jour |
| Lieux et noms de pays (GeoNames, frontières) | `download.geonames.org, raw.githubusercontent.com` | Seuls des codes de pays partent. Les fichiers sont lus en local. | Lors de la mise à jour |
| Parcs étrangers (OpenStreetMap) | `overpass-api.de, overpass.kumi.systems` | Un code de pays, jamais une position. | En fond, après une mise à jour |
| Relief des cartes de livres (Copernicus) | `copernicus-dem-30m.s3.amazonaws.com` | Le nom d’une dalle d’un degré. | Si vous composez un livre à cartes |
| Recherche d’un lieu par son nom | `photon.komoot.io` | Le texte que vous tapez, rien d’autre. | Quand vous cherchez un lieu |
| Modèles d’analyse (thèmes, visages) | `huggingface.co` | Le téléchargement d’un fichier de modèle. L’analyse se fait ensuite sur votre ordinateur. | À l’activation de l’analyse |
| Météo (désactivée par défaut) | `archive-api.open-meteo.com` | Une date et une position arrondie à 0,1°. | Seulement si vous l’activez (--meteo) |
## Ce que PicAtlas ne fait pas

- Il ne modifie, ne déplace et ne supprime jamais vos photos. Une retouche écrit un **nouveau** fichier à côté de l’original.
- Il n’envoie ni statistiques, ni rapports d’erreur.
- Vos lieux habituels (domicile, famille) restent dans votre base et ne sont jamais publiés.

## Sur un serveur à la maison

Le mode serveur (Docker, Home Assistant) est protégé par un mot de passe intégré et ne s’expose pas tout seul sur Internet : à vous de décider si vous le publiez, derrière un relais HTTPS (voir le guide Docker).
