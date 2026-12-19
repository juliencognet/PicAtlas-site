---
layout: page
title: Release notes
---

# Release notes

*Release notes are written in French.*


## 0.2.2 · 2026-12-19

#### Ajouté

#### Modifié

#### Corrigé

## 0.2.1 · 2026-12-19

#### Ajouté

#### Modifié

#### Corrigé

## 0.2.2 · 2026-12-19

#### Ajouté

#### Modifié

#### Corrigé

## 0.2.0 · 2026-12-19

Première version livrée : applications Windows et Linux, image Docker, module Home Assistant.

#### Ajouté

- Numéro de version affiché (menu ☰, fenêtre « À propos », `python -m app --version`).
- Accès par mot de passe pour le mode serveur (Docker, Home Assistant).
- Installeur Windows, AppImage Linux, images Docker amd64 et arm64, module Home Assistant.
- Une seule commande pour tout construire : `packaging\build.ps1`.

#### Modifié

- Lecture des HEIC par `pi-heif` (licence compatible avec une distribution fermée) au lieu de `pillow-heif`.
- Les réglages livrés ne contiennent plus de dossier personnel.

#### Corrigé

- Tests de lisibilité des titres et du préchauffage de la photothèque indépendants de l'ordre d'exécution.
