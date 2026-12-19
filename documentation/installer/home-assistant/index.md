---
title: Installer sur Home Assistant
---

# Installer sur Home Assistant

PicAtlas peut tourner comme un **module complémentaire** (add-on) de Home Assistant. Si vous avez déjà un Raspberry Pi ou un mini-PC sous Home Assistant OS allumé en permanence, c’est le moyen le plus simple d’avoir PicAtlas disponible sur tout le réseau de la maison, sans rien installer d’autre.

## Prérequis

| | Minimum | Conseillé |
|---|---|---|
| Home Assistant | **Home Assistant OS** ou Supervised (les modules complémentaires doivent être disponibles : la version « Container » seule ne les a pas) | à jour |
| Machine | Raspberry Pi 4 (arm64) ou PC (amd64) | **Raspberry Pi 4 ou 5 de 8 Go** |
| Mémoire | 4 Go libres | 8 Go |
| Espace disque | 4 Go pour le module, plus les données : **de 4 Go (10 000 photos) à 15–20 Go (150 000 photos)** | **un SSD** : une carte SD seule est trop lente et s’use vite avec la base |
| Photos | accessibles sur le réseau (NAS) ou sur un disque branché | |
| Accès | un accès aux fichiers du système : module **Samba share** ou **Terminal & SSH** | |

Voir [Espace disque et configuration minimale](/documentation/installer/espace-disque/). **Prévoyez du temps** : la première lecture d’une grande photothèque, et surtout l’analyse des visages et des thèmes, est longue sur un Raspberry Pi (elle continue en arrière-plan ; vous pouvez déjà consulter les voyages).

## 1. Télécharger

Sur la page [Télécharger](/telecharger/), prenez le fichier **`picatlas-<version>-homeassistant.zip`**.

## 2. Copier le module dans Home Assistant

Le module est un dossier à déposer dans le dossier `addons` de Home Assistant. Deux façons :

**Avec le module « Samba share »** (le plus simple) :

1. Dans Home Assistant, **Paramètres › Modules complémentaires › Boutique**, installez **Samba share**, définissez un nom d’utilisateur et un mot de passe dans sa configuration, puis démarrez-le.
2. Sur votre ordinateur, ouvrez le partage réseau : `\\homeassistant.local\addons` (Windows : barre d’adresse de l’Explorateur ; Mac et Linux : « Se connecter au serveur » `smb://homeassistant.local/addons`). Entrez l’identifiant choisi.
3. Dézippez `picatlas-<version>-homeassistant.zip` et copiez le dossier **`picatlas`** obtenu dans ce partage `addons`. Vous devez avoir `addons/picatlas/config.yaml`.

**Avec « Terminal & SSH »** : copiez le dossier `picatlas` dans `/addons` avec `scp`.

## 3. Installer le module

1. Dans Home Assistant : **Paramètres › Modules complémentaires › Boutique**, puis le menu **⋮** en haut à droite › **Rechercher les mises à jour** (si besoin, rechargez la page).
2. Une section **Modules locaux** apparaît avec **PicAtlas** : ouvrez-le et cliquez sur **Installer**.
3. **L’installation prend de 10 à 20 minutes sur un Raspberry Pi 4** : Home Assistant construit l’image sur votre machine. Ne quittez pas la page de progression avant la fin.

## 4. Donner accès à vos photos

PicAtlas voit les dossiers que Home Assistant lui montre sous **`/media`** (et `/share`).

- **Photos sur un NAS** : dans Home Assistant, **Paramètres › Système › Stockage › Ajouter un stockage réseau**, type **Média** (ou Partage), puis l’adresse du NAS (`192.168.1.20`), le nom du partage (`photos`) et vos identifiants. Le partage apparaît sous `/media/<nom>`.
- **Photos sur un disque USB** : branchez-le ; il apparaît dans le même écran de stockage, et sous `/media`.

Le NAS doit être allumé et joignable quand PicAtlas lit les photos.

## 5. Régler et démarrer

Dans l’onglet **Configuration** du module :

| Option | À mettre |
|---|---|
| `password` | **un mot de passe** : conseillé. Vide = pas de mot de passe, acceptable seulement si personne d’autre ne peut atteindre votre réseau |
| `allowed_hosts` | les noms ou adresses avec lesquels vous ouvrirez PicAtlas : la valeur par défaut convient pour `homeassistant.local` et un réseau en `192.168.x.x` ; sinon ajoutez votre adresse ou plage (`10.0.0.0/8`) |

Cliquez **Enregistrer**, puis dans l’onglet **Info**, **Démarrer**. Cochez **Démarrer au boot** si vous voulez qu’il redémarre avec Home Assistant (le module ne démarre pas tout seul par défaut) et **Watchdog** pour qu’il se relance en cas de problème.

## 6. Ouvrir PicAtlas

Dans un navigateur de n’importe quel appareil de la maison : **`http://homeassistant.local:8765`** (ou `http://<adresse IP du Pi>:8765`). L’accueil vous guide ([Premiers pas](/documentation/premiers-pas/)). Quand vous ajoutez une source de photos, choisissez un dossier sous **`/media/…`**.

## Accès depuis Internet

Ne publiez pas le port 8765 sur Internet. Utilisez un accès sécurisé que Home Assistant propose déjà : le module **Tailscale** (VPN privé : le plus simple et le plus sûr), ou un relais HTTPS comme le module **Nginx Proxy Manager** ou **Caddy**, avec un nom de domaine et un mot de passe PicAtlas.

## Données, sauvegarde, mise à jour

- Les données (base, miniatures, réglages) sont dans le stockage du module et **conservées à chaque mise à jour**. Elles sont incluses dans les sauvegardes de Home Assistant : **Paramètres › Système › Sauvegardes**, cochez PicAtlas. Voir [Sauvegarder et mettre à jour](/documentation/guides/sauvegarde/).
- **Mettre à jour** : remplacez le dossier `addons/picatlas` par la nouvelle version, **Rechercher les mises à jour**, puis **Mettre à jour** sur le module. Faites une sauvegarde avant.
- **Désinstaller** : onglet Info › Désinstaller (les données du module sont alors supprimées ; vos photos, jamais).

## Ça ne marche pas ?

Voir [Dépannage](/documentation/depannage/) : le module n’apparaît pas, l’installation échoue, la page ne s’ouvre pas…
