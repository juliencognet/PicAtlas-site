---
title: Installer sous Linux
---

# Installer sous Linux

PicAtlas existe pour Linux en deux formes. Choisissez **l’AppImage**, sauf si l’étape 2 ci-dessous vous pose problème : dans ce cas, prenez l’archive `.tar.gz`, qui marche partout.

| Forme | Pour qui | Ce qu’il faut |
|---|---|---|
| **AppImage** (`PicAtlas-…-linux-x86_64.AppImage`) | la plupart des gens : un seul fichier, on le lance, c’est tout | un composant système appelé FUSE (voir plus bas, c’est une commande à copier) |
| **Archive** (`PicAtlas-…-linux-x86_64.tar.gz`) | si l’AppImage refuse de s’ouvrir, ou si vous préférez un dossier | rien de particulier |

## Prérequis

| | Minimum | Conseillé |
|---|---|---|
| Système | PC 64 bits, distribution avec glibc 2.36 ou plus | Debian 12, Ubuntu 24.04, Fedora 38 ou plus récent |
| Mémoire | 4 Go | 8 Go |
| Espace disque | 0,5 Go pour l’application, plus les données : **de 4 Go (10 000 photos) à 15–20 Go (150 000 photos)** | un SSD |
| Écran | un bureau (GNOME, KDE…) ; sans lui, PicAtlas s’ouvre dans le navigateur | |

Voir [Espace disque et configuration minimale](/documentation/installer/espace-disque/) pour le détail et l’estimation selon votre photothèque.

## Avant de commencer : votre système convient-il ?

- Un **PC 64 bits** (processeur Intel ou AMD). Les Raspberry Pi et autres processeurs ARM ne sont pas gérés par l’application de bureau : utilisez [Docker](/documentation/installer/docker/) ou [Home Assistant](/documentation/installer/home-assistant/).
- Une distribution **récente** : Debian 12, Ubuntu 24.04, Fedora 38, Linux Mint 22 ou plus récent. **Ubuntu 22.04 est trop ancien** (sa bibliothèque de base, la glibc, est en version 2.35 et PicAtlas demande la 2.36 ou plus).

Pour savoir quelle version vous avez, ouvrez un terminal et tapez :

```bash
ldd --version
```

La première ligne se termine par un numéro, par exemple `2.39`. S’il est **2.36 ou plus**, c’est bon.

- Environ **2 Go de mémoire libre** et de la place pour vos données : les miniatures et la base occupent quelques Go selon la taille de votre photothèque (elles sont stockées dans `~/.local/share/PicAtlas`).

## Option 1 : l’AppImage

### 1. Télécharger

Sur la page [Télécharger](/telecharger/), prenez le fichier **AppImage** pour Linux. Il se retrouve en général dans le dossier `Téléchargements` (`~/Téléchargements`).

Facultatif mais recommandé : vérifiez que le fichier n’est pas abîmé. Dans un terminal :

```bash
cd ~/Téléchargements
sha256sum PicAtlas-*-linux-x86_64.AppImage
```

Comparez le résultat avec l’empreinte affichée sur la page Télécharger (clic sur « Empreinte SHA-256 »). Si elles sont identiques, le fichier est intact.

### 2. Installer FUSE (une seule fois)

Une AppImage est un programme « tout en un ». Pour s’ouvrir toute seule, elle utilise **FUSE**, un petit composant du système qui lui permet de se présenter comme un dossier le temps de l’exécution. Selon votre distribution, il est déjà installé ou non. Vous n’avez rien à comprendre de plus : **copiez la commande qui correspond à votre système**.

Ubuntu 24.04 et dérivés (Linux Mint 22…) :

```bash
sudo apt update
sudo apt install libfuse2t64
```

Ubuntu 22.10 à 23.10, Debian 12 :

```bash
sudo apt update
sudo apt install libfuse2
```

Fedora :

```bash
sudo dnf install fuse fuse-libs
```

Arch, Manjaro :

```bash
sudo pacman -S fuse2
```

Le système vous demande votre mot de passe (il n’affiche rien pendant que vous le tapez, c’est normal) et peut demander de confirmer par `O` ou `Y`.

> Vous ne savez pas si FUSE est déjà là ? Passez à l’étape suivante : si PicAtlas se lance, c’est qu’il l’est. Sinon, un message parle de `libfuse.so.2` ou de FUSE, et vous revenez ici.

### 3. Rendre le fichier exécutable et le lancer

Un fichier téléchargé n’a pas le droit de s’exécuter. Dans le terminal, toujours dans le dossier du fichier :

```bash
chmod +x PicAtlas-*-linux-x86_64.AppImage
./PicAtlas-*-linux-x86_64.AppImage
```

Ou, avec le gestionnaire de fichiers : clic droit sur le fichier › **Propriétés** › **Permissions** › cochez **Autoriser l’exécution du fichier comme un programme**, puis double-cliquez dessus.

Au premier lancement, PicAtlas ouvre sa fenêtre (ou, sur un système sans la bibliothèque graphique nécessaire, votre navigateur à l’adresse `http://127.0.0.1:8765`). L’accueil vous guide : voir [Premiers pas](/documentation/premiers-pas/).

### 4. Le retrouver facilement (facultatif)

L’AppImage ne s’ajoute pas toute seule au menu des applications. Pour l’avoir dans votre menu, rangez-la dans un dossier stable et créez un lanceur :

```bash
mkdir -p ~/Applications ~/.local/share/applications
mv ~/Téléchargements/PicAtlas-*-linux-x86_64.AppImage ~/Applications/PicAtlas.AppImage
cat > ~/.local/share/applications/picatlas.desktop <<'EOF'
[Desktop Entry]
Type=Application
Name=PicAtlas
Comment=Vos photos en carnets de voyage
Exec=%h/Applications/PicAtlas.AppImage
Terminal=false
Categories=Graphics;Photography;Viewer;
EOF
```

PicAtlas apparaît alors dans le menu, après quelques secondes ou une reconnexion.

## Option 2 : l’archive `.tar.gz` (sans FUSE)

Si l’AppImage ne veut pas s’ouvrir, ou si vous ne voulez pas installer FUSE :

```bash
cd ~/Téléchargements
mkdir -p ~/PicAtlas
tar -xzf PicAtlas-*-linux-x86_64.tar.gz -C ~/PicAtlas
~/PicAtlas/picatlas/picatlas
```

Le programme se lance de la même façon. Pour les lancements suivants, la dernière ligne suffit (vous pouvez aussi créer un lanceur comme ci-dessus, avec `Exec=%h/PicAtlas/picatlas/picatlas`).

## Où sont mes données ?

Dans `~/.local/share/PicAtlas` (la base, les miniatures, les réglages, les journaux). Pour les sauvegarder, voir [Sauvegarder et mettre à jour](/documentation/guides/sauvegarde/).

Vos photos ne sont jamais déplacées ni supprimées. PicAtlas n’écrit dans le dossier de vos photos que si vous le lui demandez : tourner une photo ou la retoucher (la retouche crée un **nouveau** fichier à côté de l’original).

## Mettre à jour, désinstaller

- **Mettre à jour** : téléchargez la nouvelle version et remplacez l’ancien fichier (ou dossier). Vos données restent en place et sont migrées au démarrage.
- **Désinstaller** : supprimez le fichier AppImage (ou le dossier `~/PicAtlas`) et, si vous le voulez, le lanceur `~/.local/share/applications/picatlas.desktop`. Vos données restent dans `~/.local/share/PicAtlas` : supprimez ce dossier pour tout effacer.

## Ça ne marche pas ?

Voir la page [Dépannage](/documentation/depannage/) : message sur FUSE, page qui ne s’ouvre pas, port déjà utilisé…
