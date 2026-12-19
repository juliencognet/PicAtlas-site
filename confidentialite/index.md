---
layout: page
title: Confidentialité
---

<div class="priv">

# Vos photos ne quittent pas la <em>maison</em>

PicAtlas n’a ni stockage dans le nuage, ni suivi, ni publicité, et aucun compte n’est nécessaire pour l’utiliser. Vos photos, vos visages et vos lieux restent sur votre machine. Voici, d’un coup d’œil, ce qui reste chez vous, ce que le logiciel télécharge, et la seule chose qui puisse partir.

<PrivacySchema lang="fr" />

<div class="priv-3">
<div><h3>Chez vous</h3><p>Vos photos, vos visages, vos positions et la base de PicAtlas restent sur votre PC, votre serveur ou votre Raspberry Pi. L’analyse des visages et des thèmes se fait aussi sur place. Vos photos ne sont jamais déplacées ni modifiées.</p></div>
<div><h3>On télécharge</h3><p>Pour dessiner les cartes et nommer les lieux, PicAtlas va chercher des données publiques et libres, toujours en https : fonds de carte, communes et parcs, relief, modèles d’analyse. Aucune requête ne contient une photo ou un visage ; la météo, désactivée par défaut, est la seule à envoyer une position arrondie.</p></div>
<div><h3>Votre décision</h3><p>Une seule chose peut partir : quand vous commandez un livre imprimé, son PDF et la commande sont envoyés en https à notre imprimeur partenaire. Cela demandera de créer un compte sur notre service et de payer, mais seulement pour commander : jamais pour utiliser PicAtlas. Cette commande n’est pas encore ouverte.</p></div>
</div>

## Selon votre installation

- **Sur votre PC** (application Windows) : tout est local, sans mot de passe.
- **Sur un serveur** (Docker) : un mot de passe intégré est obligatoire, et le serveur ne s’expose pas tout seul sur Internet.
- **Sur un Raspberry Pi** (Home Assistant) : réservé au réseau de la maison, mot de passe facultatif.

Publier un serveur sur Internet reste votre décision, derrière un relais HTTPS (voir le guide Docker).

## Ce que PicAtlas ne fait pas

- Il ne modifie, ne déplace et ne supprime jamais vos photos. Une retouche écrit un **nouveau** fichier à côté de l’original.
- Il n’envoie ni statistiques, ni rapports d’erreur.
- Vos lieux habituels (domicile, famille) restent dans votre base et ne sont jamais publiés.

## Le détail, service par service

<details class="priv-det">
<summary>Voir les 8 services que le logiciel contacte (relevés dans son code)</summary>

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

**Commande d’un livre imprimé (pas encore ouverte).** Quand elle ouvrira, la commande enverra en https à notre imprimeur partenaire : le PDF du livre, qui contient les photos que vous avez choisies pour ce livre et elles seules, ainsi que les informations nécessaires à la livraison et au paiement. Rien n’est envoyé avant que vous ne confirmiez la commande.

</details>

</div>
