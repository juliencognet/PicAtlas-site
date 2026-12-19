---
title: Installer sur Windows
---

# Installer sur Windows

## Prérequis

| | Minimum | Conseillé |
|---|---|---|
| Système | Windows 10 ou 11, 64 bits | Windows 11 |
| Mémoire | 4 Go | 8 Go |
| Processeur | 64 bits, 2 cœurs | 4 cœurs ou plus (la première lecture est plus rapide) |
| Espace disque | 0,5 Go pour l’application, plus les données : **de 4 Go (10 000 photos) à 15–20 Go (150 000 photos)** | un disque SSD interne |
| Écran | 1280 × 720 | 1920 × 1080 |

Le détail de l’espace occupé (miniatures, base, modèles d’analyse) et comment l’estimer pour votre photothèque est dans [Espace disque et configuration minimale](/documentation/installer/espace-disque/). Vos photos peuvent rester sur un autre disque ou un NAS : elles ne sont pas copiées.

## Ce qu’il vous faut

- **Windows 10 ou 11, 64 bits.**
- **WebView2** : c’est le composant de Windows qui affiche la fenêtre de PicAtlas. Il est déjà présent sur Windows 11 et sur la plupart des Windows 10 à jour (il vient avec le navigateur Edge). Si PicAtlas s’ouvre sur une fenêtre blanche ou refuse de démarrer, installez-le gratuitement : cherchez « WebView2 Runtime » sur le site de Microsoft.
- Environ **2 Go de mémoire libre**, et de la place pour vos données (quelques Go de miniatures, selon la taille de votre photothèque).

## Deux façons d’installer

| Fichier | Quand le choisir |
|---|---|
| **Installeur** (`PicAtlas-…-setup.exe`) | le plus simple : il installe PicAtlas, ajoute un raccourci dans le menu Démarrer et permet de le désinstaller proprement |
| **Archive portable** (`PicAtlas-…-windows-x64.zip`) | pour l’essayer sans rien installer, ou le mettre sur une clé USB |

## Avec l’installeur

1. Sur la page [Télécharger](/telecharger/), prenez l’**installeur Windows**.
2. Double-cliquez sur le fichier téléchargé.
3. **Windows affiche « Windows a protégé votre ordinateur ».** C’est normal : PicAtlas n’est pas encore signé par un éditeur reconnu (la signature est payante), donc Windows ne le connaît pas. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.
4. Choisissez la langue de l’installeur puis suivez les écrans (le dossier proposé convient). PicAtlas s’installe **pour vous seul**, sans droits d’administrateur.
5. Cochez **Lancer PicAtlas** à la fin. L’accueil vous guide : voir [Premiers pas](/documentation/premiers-pas/).

Pour lancer PicAtlas plus tard : menu Démarrer › **PicAtlas**.

> **Vérifier le fichier (facultatif).** Pour être sûr que le fichier n’a pas été abîmé ou modifié, ouvrez PowerShell dans le dossier de téléchargement et tapez `Get-FileHash .\PicAtlas-*-setup.exe`. Comparez avec l’empreinte SHA-256 affichée sur la page Télécharger.

## Avec l’archive portable

1. Téléchargez le `.zip`, clic droit › **Extraire tout…** dans un dossier de votre choix (par exemple `C:\PicAtlas`).
2. Ouvrez le dossier extrait et double-cliquez sur **PicAtlas.exe** (même avertissement de Windows que ci-dessus la première fois).

## Où sont mes données ?

Dans `%LOCALAPPDATA%\PicAtlas` (collez ce texte dans la barre d’adresse de l’Explorateur de fichiers) : la base, les miniatures, les réglages et les journaux. **Désinstaller PicAtlas ne les supprime pas.** Voir [Sauvegarder et mettre à jour](/documentation/guides/sauvegarde/).

Vos photos ne sont jamais déplacées ni supprimées. PicAtlas n’écrit dans le dossier de vos photos que si vous le lui demandez : tourner une photo, ou la retoucher (la retouche crée un **nouveau** fichier à côté de l’original).

## Photos sur un NAS ou un disque réseau

PicAtlas lit les dossiers que Windows sait ouvrir : un disque local, un disque externe, un **lecteur réseau** (`Z:\`) ou une adresse réseau (`\\nas\photos`). Pour que ce soit rapide et fiable, le NAS doit être allumé et connecté quand vous ajoutez la source. Voir [Ajouter vos photos](/documentation/guides/photos/).

## Mettre à jour, désinstaller

- **Mettre à jour** : lancez le nouvel installeur par-dessus l’ancien. Vos données sont conservées et migrées au premier démarrage.
- **Désinstaller** : Paramètres › Applications › PicAtlas › Désinstaller. Pour tout effacer, supprimez aussi le dossier `%LOCALAPPDATA%\PicAtlas`.

## Ça ne marche pas ?

Voir [Dépannage](/documentation/depannage/) : fenêtre blanche, avertissement de Windows, photos introuvables…
