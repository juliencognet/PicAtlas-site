---
layout: page
title: Release notes
---

# Release notes

*Release notes are written in French.*

<div class="notes-page">

## 0.3.6 · 2026-12-23

#### Ajouté

- Nouvel Accueil : tout en un écran, avec icônes, derniers albums modifiés et devise au démarrage
  - disposition « Les rayons » : le souvenir à gauche, la photothèque, les voyages, les thèmes, les proches et les albums en rangées à droite
  - icônes sur les accès à la photothèque et sur les thèmes ; le nombre de photos est dans le lien de la photothèque
  - albums rangés du dernier modifié au plus ancien
  - écran de démarrage : attend que l'Accueil soit prêt, avec la devise « Explorez · Revivez · Composez », aussi sur la bienvenue

#### Modifié

- Analyse des images : les fichiers illisibles ne bloquent plus la mesure des photos suivantes
- Base de données : exporter et importer sa bibliothèque d'une machine à l'autre, sauvegarde automatique
  - Archive de la base, des réglages, des thèmes et des traces ; empreintes et miniatures au choix.
  - Import avec changement du dossier des photos, contrôlé avant tout remplacement ; ce qui a déjà été calculé ici est repris.
  - Sauvegarde automatique de la base dans un dossier, chaque jour, semaine ou mois.
  - Bases et sauvegardes gardées : remettre en service, supprimer.
  - Opérations bloquantes suivies à l'écran sur tous les onglets ; un échange de fichiers coupé est défait au démarrage, et aucun autre fil n'ouvre la base pendant l'échange.
  - « Ce qui reste à faire » dans la fenêtre Mise à jour.
- Accueil plus rapide au premier lancement : atlas calculé une seule fois, souvenir affiché tout de suite
  - L'atlas n'est plus calculé en double au démarrage, et celui qui est gardé survit aux mises à jour
  - Le souvenir n'attend plus l'atlas quand il y a des favorites
  - Mise au point : aperçu flou en attendant la photo nette, souvenir suivant chargé d'avance
- Photothèque : dossiers en petites tuiles au-dessus des photos
  - Quand des photos s'affichent, les dossiers passent en petites tuiles, trois rangées entières au plus, puis « + N autres » qui les montre tous.
  - Les boutons − et + règlent aussi la largeur des tuiles.
  - Fermer une photo ouverte en grand ramène au même endroit, dossiers dépliés compris.
  - Afficher toutes les photos d'un dossier ne replie plus la navigation.
  - Sur téléphone, « Parcourir » ouvre l'arborescence en pleine page.

## 0.3.5 · 2026-12-22

#### Modifié

- Photothèque utilisable pendant sa préparation : dossiers, dates et voyages tout de suite, photos au dernier niveau
- Documentation : livrer depuis main, sans branche de version

## 0.3.4 · 2026-12-21

#### Modifié

- Raspberry Pi : Photothèque pré-calculée, Accueil sans attente, base réparable
  - Photothèque : nombres, images et parents-enfants de chaque arborescence préparés par un worker après chaque étape ; mêmes nombres qu'avant sur 5 557 niveaux d'une copie de la production.
  - Accueil : page posée tout de suite, blocs lus chacun pour soi, atlas gardé sur disque.
  - Base : le préchauffage ne lève plus les verrous SQLite sous Linux ; arrêt propre ; menu « Base de données » (contrôler, réparer, restaurer, réinitialiser) et page de secours.
- Amélioration de l'industrialisation de la livraison et des notes de version
  - Ajout de la génération automatique des notes de version dans `CHANGELOG.md` à partir des commits depuis la dernière étiquette.
  - Modification de `Publish-Release.ps1` pour utiliser un fichier temporaire pour les notes de version lors de la création d'une release sur GitHub.
  - Mise à jour de `Set-Version.ps1` pour inclure une option `-Preview` permettant de visualiser les notes de version sans les écrire.
  - Ajout de nouvelles fonctions dans `PicAtlas.Build.psm1` pour récupérer la dernière étiquette et générer les notes de version à partir des commits.
  - Création de tests pour valider le bon fonctionnement de la génération des notes de version à partir d'un dépôt jetable.
  - Mise à jour de la documentation dans `README.md` pour refléter les changements apportés à la gestion des notes de version.

#### Corrigé

- Corrige le parcours Docker et consolide les outils de publication

## 0.3.3 · 2026-12-20

#### Ajouté

- Ajout de la gestion de la publication des livrables vers GitHub : création et mise à jour des Releases, ajout de la vérification de l'authentification GitHub, et amélioration des scripts de construction pour intégrer le nouveau processus de publication.

#### Modifié

- Amélioration de la connexion à Docker Hub : ajout de vérifications pour l'authentification et gestion des erreurs.

## 0.3.2 · 2026-12-19

#### Ajouté

- Ajout de la gestion de l'ingress dans le module Home Assistant : activation de l'accès via le proxy du Supervisor, configuration des ports et des paramètres d'authentification.

## 0.3.1 · 2026-12-19

#### Corrigé

- Linux : la fenêtre s'ouvre sur les distributions plus récentes que Debian 12 et sous WSL ; si elle ne le peut pas, PicAtlas s'ouvre dans le navigateur au lieu de s'arrêter.

## 0.3.0 · 2026-12-19

Première version de PicAtlas.

#### Ajouté

- Lecture de vos dossiers de photos (JPEG et HEIC, disque ou NAS) sans jamais les déplacer ni les modifier.
- Voyages, sorties et journées à la maison reconnus d'après la date et le lieu, avec étapes, cartes et noms de lieux proposés.
- Carnets de voyage : globe, fil des jours, photo à photo, diaporama, récits, retouches sans toucher à l'original.
- Photothèque : recherche par date, lieu, thème, personne ; thèmes et visages reconnus sur votre ordinateur ; cercles de relations.
- Composer : albums, livres photo et créations graphiques, avec export.
- Applications Windows (installeur) et Linux (AppImage et archive), images Docker (amd64 et arm64), module Home Assistant.
- Accès par mot de passe pour le mode serveur (Docker, Home Assistant).
- Français et anglais.

</div>
