---
title: Installer avec Docker
---

# Installer avec Docker

Docker fait tourner PicAtlas comme un **service** sur un ordinateur, un serveur ou un NAS allumé en permanence. Vous l’utilisez ensuite depuis n’importe quel navigateur de la maison. C’est le bon choix si vos photos sont sur un NAS, ou pour un Raspberry Pi (image `arm64`).

PicAtlas en Docker est **protégé par un mot de passe obligatoire** : l’image refuse de démarrer sans lui.

## Prérequis

| | Minimum | Conseillé |
|---|---|---|
| Docker | Docker 24 avec le plugin Compose | la dernière version |
| Processeur | amd64 ou arm64 | 4 cœurs |
| Mémoire | 4 Go libres pour le conteneur | 6 Go (limite fixée dans `compose.yaml`) |
| Espace disque | 3 Go pour l’image, plus les données dans le volume : **de 4 Go (10 000 photos) à 15–20 Go (150 000 photos)** | un SSD ; jamais le volume sur un partage réseau |
| Réseau | pour l’accès depuis Internet : un nom de domaine, les ports 80 et 443 ouverts vers la machine | |

Voir [Espace disque et configuration minimale](/documentation/installer/espace-disque/).

## Ce qu’il vous faut

- **Docker 24 ou plus** avec le plugin Compose (la commande `docker compose`). Pour vérifier : `docker --version` et `docker compose version`. Si ce n’est pas installé, suivez le guide d’installation de Docker pour votre système.
- Un processeur **amd64** (PC Intel/AMD, la plupart des NAS) ou **arm64** (Raspberry Pi 4/5, Mac Apple, certains NAS).
- **4 Go de mémoire** au minimum (6 Go conseillés ; l’analyse des thèmes et des visages en demande).
- Un dossier qui contient vos photos, lisible par la machine.

## 1. Télécharger

Sur la page [Télécharger](/telecharger/), prenez deux fichiers :

1. l’**image Docker** qui correspond à votre processeur : `picatlas-<version>-docker-amd64.tar` ou `…-arm64.tar` ;
2. les **fichiers de déploiement** : `picatlas-<version>-docker-compose.zip`.

Copiez-les sur la machine qui fera tourner PicAtlas (avec `scp`, une clé USB, un dossier partagé…).

## 2. Charger l’image

Dans un terminal, dans le dossier des fichiers téléchargés :

```bash
docker load -i picatlas-0.2.0-docker-amd64.tar
```

(remplacez le nom par celui de votre fichier). Cela range l’image dans Docker. Vérifiez : `docker images picatlas` doit afficher une ligne avec le numéro de version.

## 3. Préparer le dossier de déploiement

```bash
unzip picatlas-0.2.0-docker-compose.zip -d picatlas
cd picatlas
cp .env.example .env
mkdir secrets
```

### Le fichier `.env`

Ouvrez `.env` avec un éditeur de texte et réglez :

| Ligne | À mettre |
|---|---|
| `PICATLAS_VERSION` | le numéro de version de l’image chargée (celui que montre `docker images picatlas`) |
| `PHOTOS_DIR` | le dossier de vos photos sur cette machine, par exemple `/volume1/photos` ou `/home/moi/Photos` |
| `PICATLAS_BIND` | `127.0.0.1` pour n’ouvrir PicAtlas que depuis la machine elle-même (cas d’un relais HTTPS, voir plus bas) ; **`0.0.0.0`** pour l’ouvrir depuis les autres appareils de la maison |
| `PICATLAS_PORT` | le port, `8765` par défaut |
| `PUID`, `PGID` | le numéro de l’utilisateur propriétaire de vos photos (`id -u` et `id -g` pour le connaître) : nécessaire pour que PicAtlas puisse enregistrer une rotation ou une retouche |

### Le mot de passe

Écrivez le mot de passe de votre choix (**8 caractères au moins**) dans le fichier `secrets/picatlas_password`, sur une seule ligne :

```bash
printf '%s' 'votre-mot-de-passe-ici' > secrets/picatlas_password
chmod 600 secrets/picatlas_password
```

## 4. Démarrer

```bash
docker compose up -d
```

Ouvrez ensuite `http://<adresse de la machine>:8765` (par exemple `http://192.168.1.20:8765`, ou `http://127.0.0.1:8765` depuis la machine elle-même). La page demande le mot de passe, puis l’accueil vous guide : voir [Premiers pas](/documentation/premiers-pas/).

Dans l’assistant, quand vous ajoutez une source de photos, choisissez le dossier **`/photos`** : c’est là que Docker montre le dossier `PHOTOS_DIR`.

Pour vérifier que le service tourne : `docker compose ps` (état « running ») et `docker compose logs -f` pour lire ce qu’il dit (Ctrl+C pour quitter).

## L’ouvrir hors de chez vous (HTTPS)

Pour consulter PicAtlas depuis l’extérieur (en voyage, chez des proches), il faut l’exposer **en HTTPS** : c’est ce qui chiffre le mot de passe et vos photos pendant le trajet. Ne l’ouvrez jamais sur Internet en simple `http://`.

Le dossier de déploiement contient pour cela un second fichier, **`compose.https.yaml`**, qui lance PicAtlas **et** un relais HTTPS (**Caddy**) qui obtient et renouvelle tout seul un certificat gratuit (Let’s Encrypt). Vous n’avez rien à configurer dans Caddy.

### Ce qu’il vous faut en plus

1. **Un nom de domaine** (ou sous-domaine) à vous, par exemple `photos.mondomaine.fr`. Un domaine coûte quelques euros par an chez un registraire ; certains services gratuits de « DNS dynamique » (DuckDNS, No-IP…) en fournissent un aussi.
2. Ce nom doit **pointer vers l’adresse IP publique de votre connexion** : dans l’interface de votre registraire, créez un enregistrement de type **A** (ou **AAAA** pour une adresse IPv6) vers cette adresse. Si votre adresse change de temps en temps, utilisez un service de DNS dynamique.
3. Sur votre **box internet**, **redirigez les ports 80 et 443** (TCP) vers l’ordinateur qui fait tourner Docker (« redirection de ports » ou « NAT » dans l’interface de la box). Le port 80 sert seulement à obtenir le certificat.
4. Vérifiez que vous n’avez pas déjà quelque chose sur les ports 80 et 443 de cette machine (un autre serveur web).

### Mise en place

Dans le dossier de déploiement, ouvrez `.env` et réglez, en plus des lignes habituelles :

```ini
PICATLAS_DOMAIN=photos.mondomaine.fr
ACME_EMAIL=vous@exemple.fr
```

(`ACME_EMAIL` est facultatif : Let’s Encrypt s’en sert pour vous prévenir si un certificat va expirer.) Puis, au lieu de `docker compose up -d` :

```bash
docker compose -f compose.https.yaml up -d
```

Après une minute environ, ouvrez `https://photos.mondomaine.fr` : le cadenas s’affiche et PicAtlas demande le mot de passe. Pour suivre l’obtention du certificat : `docker compose -f compose.https.yaml logs -f caddy`.

Dans ce mode, PicAtlas **n’est pas joignable directement** : seul Caddy reçoit les connexions, et ne transmet que celles qui portent votre nom de domaine. Le mot de passe reste obligatoire. Pour arrêter, mettre à jour ou sauvegarder, ajoutez `-f compose.https.yaml` à chaque commande `docker compose` (ou renommez ce fichier en `compose.yaml`).

### Si le certificat n’arrive pas

- le nom ne pointe pas (encore) vers votre adresse : attendez quelques minutes après avoir créé l’enregistrement, puis vérifiez avec `nslookup photos.mondomaine.fr` ;
- les ports 80 et 443 ne sont pas redirigés, ou votre fournisseur d’accès les bloque (certains abonnements, derrière un CGNAT, n’ont pas d’adresse publique : dans ce cas utilisez un VPN comme Tailscale plutôt qu’un accès public) ;
- vous faites beaucoup d’essais : Let’s Encrypt limite le nombre de demandes ; patientez une heure.

### Vous avez déjà votre propre relais (Nginx, Traefik, Synology…)

Gardez `compose.yaml` avec `PICATLAS_BIND=127.0.0.1`, faites pointer votre relais vers `127.0.0.1:8765`, et ajoutez dans `environment` du service PicAtlas :

```yaml
PICATLAS_TRUSTED_PROXIES: 172.16.0.0/12   # l’adresse (ou plage) de votre relais, telle que PicAtlas la voit
PICATLAS_ALLOWED_HOSTS: photos.mondomaine.fr
```

Votre relais doit transmettre les en-têtes `X-Forwarded-For` et `X-Forwarded-Proto: https`. Sur un NAS Synology, le « Reverse Proxy » du panneau de configuration (Portail de connexion) fait cela : source `https://photos.mondomaine.fr`, destination `http://localhost:8765`.

## Le contenu du dossier de déploiement

| Fichier | Rôle |
|---|---|
| `compose.yaml` | PicAtlas seul, pour le réseau de la maison |
| `compose.https.yaml` | PicAtlas + relais HTTPS (Caddy), pour l’accès depuis Internet |
| `Caddyfile` | le réglage du relais (utilisé par `compose.https.yaml`, rien à modifier) |
| `.env.example` | les réglages à copier en `.env` |
| `README.txt` | le résumé de ces étapes |

## Sauvegarder, mettre à jour, arrêter

- **Données** : tout ce qui compte (base, miniatures, réglages) est dans le volume Docker `picatlas-data`. Voir [Sauvegarder et mettre à jour](/documentation/guides/sauvegarde/).
- **Mettre à jour** : chargez la nouvelle image (`docker load -i …`), changez `PICATLAS_VERSION` dans `.env`, puis `docker compose up -d`. Les données sont migrées au démarrage.
- **Arrêter** : `docker compose down` (les données restent). **Tout effacer** : `docker compose down -v` (supprime aussi le volume des données ; vos photos ne sont jamais touchées).
- **Changer le mot de passe** : modifiez `secrets/picatlas_password` puis `docker compose restart`.

## Ça ne marche pas ?

Voir [Dépannage](/documentation/depannage/) : le conteneur s’arrête aussitôt, la page ne s’ouvre pas depuis un autre appareil, une rotation est refusée…
