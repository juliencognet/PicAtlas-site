---
layout: page
title: Release notes
---

# Release notes

*Release notes are written in French.*

<div class="notes-page">

## 0.4.1 · 2026-12-29

PicAtlas occupe mieux l'écran de l'iPhone dans l'application Home Assistant.

#### Corrigé

- Home Assistant sur iPhone : la barre du haut et celle du bas ne laissent plus de bande vide. PicAtlas réservait une seconde fois la place de l'encoche et de la barre d'accueil, que Home Assistant réserve déjà.

## 0.4.0 · 2026-12-28

PicAtlas se regarde maintenant sur téléphone, vos étapes s'ouvrent sur une introduction en plein écran, et le Ménage vous guide un choix à la fois.

#### Ajouté

- PicAtlas sur téléphone : regarder, montrer et trier ses photos ; créer et corriger restent sur ordinateur
  - Navigation : une barre en haut, les cinq sections en bas, et un retour qui ramène à la page d'avant.
  - Photo en plein écran : glisser pour changer de photo, pincer ou toucher deux fois pour agrandir. L'écran reste allumé pendant le diaporama.
  - Trier : quatre gros boutons, sous le pouce.
  - Carnet : un sommaire, et une carte repliable qui suit la lecture.
  - Explorer : la carte en grand, la carte avec ses carnets, ou la liste, en tirant le tiroir.
  - Photothèque : toutes les photos en un mur continu, avec une poignée pour aller au mois voulu.
  - Recherche : une seule loupe pour les personnes, les lieux, les voyages, les thèmes et les dossiers.
  - Proches : photos et carnets d'abord sur la fiche d'une personne ; vérifier un visage se fait avec deux gros boutons.
  - Livres, affiches et albums : à lire et à montrer en plein écran.
- Introduction d'une étape ou d'un carnet : ses plus belles photos défilent en plein écran, avec le titre, le récit, les personnes et la carte
  - Elle s'ouvre depuis le titre d'une étape, sa bulle sur la carte ou le souvenir de l'Accueil, et au début d'un diaporama.
  - Une petite étape ou un petit carnet montre directement ses photos.
- Ménage : deux nouveaux tris
  - Photos utilitaires : documents, articles en magasin, places de stationnement, captures d'écran. Rien n'est coché d'avance, et une photo où figure une personne nommée n'est jamais proposée.
  - Photos et étapes ignorées : à mettre à la corbeille, ou à remettre dans leur voyage pour une étape.

#### Modifié

- Ménage : un seul chemin à la place des onglets, avec un choix par écran
  - L'accueil montre la place à gagner, les tris à faire et la corbeille.
  - Dossiers en double : côte à côte, avec ce qu'ils ont en commun, ce qui part et ce qui reste. Tout se fait aussi au clavier.
  - Vos choix partent à la corbeille quand vous fermez le Ménage. Chaque photo y garde la raison de son départ et se restaure.
  - La synthèse est préparée d'avance.
- Fichiers disparus : les photos dont le fichier n'existe plus sont masquées, puis retirées de la base à une mise à jour suivante. Celles qui portent votre travail sont gardées, et PicAtlas demande votre accord si elles sont nombreuses.
- Rafales : commandes en bas de la photo, et tri par le filtre « Rafales » de la Photothèque
- Photo en grand : rien par-dessus l'image, la légende vient au passage de la souris
- Retour : un bouton toujours en haut à gauche, aussi sur ordinateur, qui ramène à la page d'avant. Une fenêtre ouverte se ferme d'abord.
- Accueil : des souvenirs plus variés, choisis parmi vos favorites et les plus belles photos de vos proches, et une seule ligne « À compléter »

#### Corrigé

- Carnet : le nombre de photos d'une rafale s'affichait en très grand sur les photos d'une étape
- Rafales : le bouton de lecture ne s'affiche plus que sur la photo en grand

## 0.3.7 · 2026-12-23

#### Modifié

- Les traitements longs se mettent en pause pendant que vous utilisez PicAtlas
- Diaporama plus fluide : les grandes photos suivantes sont préparées d'avance
- Configuration et base de données réunies dans une seule fenêtre
- Fenêtre Mise à jour simplifiée : un état, les traitements, la pause en bas
- Les photos un peu abîmées s'affichent, les fichiers illisibles sont masqués
- Ménage par dossiers, corbeille et rafales
  - Ménage sur toute la largeur : place à gagner, copies réglées dossier par dossier, dossiers « best of » convertis en albums.
  - Corbeille : les photos retirées se restaurent, rien n'est effacé avant qu'on la vide.
  - Rafales : détection, choix de la meilleure, séquences à rejouer et à enregistrer en GIF, tri en série.
  - Photothèque et albums : une rafale ne montre qu'une photo, avec une icône et le nombre d'images.
  - Livres photo : une seule photo par rafale.
- Un bouton pour rejouer une rafale directement depuis sa photo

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
