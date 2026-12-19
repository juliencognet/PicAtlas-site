---
title: Dépannage
---

# Dépannage

Cherchez votre problème dans la liste. Les journaux de PicAtlas sont dans le dossier `logs` de vos données (voir [Espace disque](/documentation/installer/espace-disque/) pour son emplacement) : `carnets.log` pour le serveur, `desktop.log` pour l’application de bureau.

## Installation

### Windows affiche « Windows a protégé votre ordinateur »

Normal : PicAtlas n’est pas encore signé. Cliquez sur **Informations complémentaires** puis **Exécuter quand même**.

### La fenêtre PicAtlas est blanche, ou ne s’ouvre pas (Windows)

Il manque probablement **WebView2**, le composant qui affiche la fenêtre. Installez « WebView2 Runtime » (gratuit, sur le site de Microsoft), puis relancez PicAtlas. Sinon, ouvrez `http://127.0.0.1:8765` dans votre navigateur pendant que PicAtlas tourne.

### Linux : « libfuse.so.2 » ou « FUSE » dans le message d’erreur

L’AppImage a besoin de FUSE. Installez-le (une commande, par distribution : voir [Installer sous Linux](/documentation/installer/linux/)) ou utilisez l’archive `.tar.gz`, qui n’en a pas besoin.

### Linux : « GLIBC_2.36 not found » ou erreur de bibliothèque

Votre distribution est trop ancienne (par exemple Ubuntu 22.04). Utilisez Debian 12, Ubuntu 24.04 ou plus récent, ou installez PicAtlas avec Docker.

### Linux : « QT cannot be loaded », « libxkbfile.so.1 », ou la fenêtre se ferme aussitôt

C’est un défaut de la **version 0.3.0** sur les distributions récentes (par exemple Ubuntu 24.04) et sous WSL : sa fenêtre ne s’ouvre pas. Il est corrigé dans la version suivante. En attendant, utilisez PicAtlas sans sa fenêtre : ajoutez `server` à la commande, puis ouvrez `http://127.0.0.1:8765` dans votre navigateur.

```bash
./PicAtlas-*-linux-x86_64.AppImage server
```

Tout le reste fonctionne de la même façon. Ctrl+C dans le terminal arrête PicAtlas.

### Linux : rien ne s’affiche, ou seulement le navigateur

Sans bibliothèque graphique compatible, PicAtlas s’ouvre dans votre navigateur à l’adresse `http://127.0.0.1:8765` : c’est normal et complet.

### Docker : le conteneur s’arrête aussitôt

Regardez `docker compose logs picatlas`. Causes fréquentes : le fichier `secrets/picatlas_password` manque, est vide ou fait moins de 8 caractères ; `PHOTOS_DIR` n’est pas renseigné dans `.env`.

### Podman : « Image picatlas:0.3.0 denied »

Après `podman load`, l’image peut apparaître sous le nom `localhost/picatlas:0.3.0-server-amd64`. Ajoutez le tag attendu par le fichier Compose :

```bash
podman tag localhost/picatlas:0.3.0-server-amd64 picatlas:0.3.0
```

### Docker : la page ne s’ouvre pas depuis un autre appareil

Dans `.env`, `PICATLAS_BIND` doit valoir `0.0.0.0` (et non `127.0.0.1`), puis `docker compose up -d`. Vérifiez aussi le pare-feu de la machine pour le port 8765.

### Docker : « mauvais nom d’hôte » ou page refusée

L’adresse que vous tapez doit être acceptée : par défaut tout nom l’est (avec mot de passe). Si vous avez réglé `PICATLAS_ALLOWED_HOSTS`, ajoutez-y le nom ou l’adresse utilisée.

### Docker HTTPS : le certificat n’arrive pas

Voir « Si le certificat n’arrive pas » dans [Installer avec Docker](/documentation/installer/docker/) : nom de domaine, ports 80 et 443, délai.

### Home Assistant : PicAtlas n’apparaît pas dans « Modules locaux »

Vérifiez que le dossier est bien `addons/picatlas/` avec `config.yaml` **directement dedans** (pas `addons/picatlas/picatlas/`). Puis **Boutique › ⋮ › Rechercher les mises à jour**, et rechargez la page.

### Home Assistant : l’installation échoue ou dure très longtemps

L’image se construit sur la machine : 10 à 20 minutes sur un Raspberry Pi 4, et il faut de la place (4 Go). Vérifiez l’espace libre et la connexion Internet, puis relancez l’installation.

### Home Assistant : la page ne s’ouvre pas

Le module doit être **démarré**. Ouvrez `http://<adresse IP du Pi>:8765` ; si ça marche avec l’adresse mais pas avec `homeassistant.local`, ajoutez ce nom dans l’option `allowed_hosts`.

## Utilisation

### Mes photos ne sont pas trouvées

Vérifiez que le dossier existe toujours et, pour un NAS, qu’il est **allumé et connecté** (lecteur réseau monté). Sous Windows, un lecteur réseau peut être déconnecté après un redémarrage : rouvrez-le dans l’Explorateur. Puis menu ☰ › **Mise à jour**.

### Aucun voyage n’apparaît

PicAtlas ne fait de voyages qu’avec des photos qui ont une **position GPS et une date**. Vérifiez aussi que vous avez bien indiqué un lieu **Chez moi** (menu ☰ › Configuration › Lieux habituels) : sans lui, rien ne peut être « loin de chez vous ».

### Un voyage est mal découpé

Menu ☰ › Configuration › Détection des voyages : ajustez un réglage et cliquez sur **Voir ce qui changerait** avant d’appliquer. Vous pouvez aussi couper ou réunir à la main au niveau d’un voyage, en mode **Modifier**.

### Les miniatures sont grises ou lentes

La première ouverture d’une photo lit l’original (parfois sur un NAS lent) ; la miniature est ensuite gardée. Si le NAS est éteint, une image grise s’affiche jusqu’à son retour.

### Une rotation ou une retouche est refusée

PicAtlas écrit à côté de vos photos : le dossier doit être **accessible en écriture**. En Docker, `PUID` et `PGID` du `.env` doivent être ceux du propriétaire des photos ; sur Home Assistant, le partage doit être monté en lecture-écriture.

### PicAtlas est lent pendant la première lecture

C’est normal : la lecture de dizaines de milliers de photos, puis l’analyse des thèmes et des visages, prennent du temps, surtout sur un NAS ou un petit ordinateur. Suivez l’avancement dans le menu ☰ › **Mise à jour**. Vous pouvez désactiver les analyses dans Configuration.

### « Le port 8765 est déjà utilisé »

Une autre copie de PicAtlas tourne : fermez-la. Sinon PicAtlas prend automatiquement le port suivant ; l’adresse exacte est indiquée dans son journal.

### J’ai oublié le mot de passe (Docker, Home Assistant)

Docker : modifiez `secrets/picatlas_password` puis `docker compose restart`. Home Assistant : changez l’option `password` du module, puis redémarrez-le.

## Toujours bloqué ?

Gardez le fichier `logs/carnets.log` de vos données : il dit ce qui s’est passé. Votre travail est dans la base `db/photos.db` : [sauvegardez-la](/documentation/guides/sauvegarde/) avant toute manipulation.
