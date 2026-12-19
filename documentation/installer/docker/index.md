---
title: Installer avec Docker
---

# Installer avec Docker

Chargez l’image (`docker load -i picatlas-<version>-docker-amd64.tar`), puis utilisez les fichiers de déploiement livrés : copiez `.env.example` en `.env`, choisissez un mot de passe d’au moins 8 caractères et le dossier de vos photos, puis `docker compose up -d`. L’image refuse de démarrer sans mot de passe.

Pour l’exposer hors de chez vous, placez-la derrière un relais HTTPS (un exemple `Caddyfile.example` est fourni) et déclarez-le avec `PICATLAS_TRUSTED_PROXIES`.
