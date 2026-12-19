// Génère les pages de contenu (FR puis EN) à partir d'un seul tableau. À relancer après toute modification : node scripts/gen-pages.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const out = (rel, text) => { const f = join(root, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text, 'utf8'); };

const feat = (img, title, flip, body) => `<FeatureBlock image="${img}" title="${title}"${flip ? ' flip' : ''}>${body}</FeatureBlock>\n`;

// ---------- Fonctionnalités : 5 pages sur un seul gabarit ----------
const FEATURES = [
  { slug: 'ranger', hero: 'cap-explorer',
    fr: { t: 'Vos photos, rangées toutes seules', lead: 'PicAtlas lit la date et le lieu de chaque photo, regroupe celles d’un même voyage et propose un nom. Vous gardez la main sur tout.', next: 'Raconter' ,
      blocks: [['cap-albums', 'Des carnets, pas des dossiers', 'Chaque voyage, chaque week-end, chaque journée à la maison devient un carnet, avec ses étapes, sa carte et ses plus belles photos.'],
               ['cap-voyages', 'Le monde, d’un coup d’œil', 'Un globe pour parcourir vos voyages, une frise des années pour y retourner, des albums pour les feuilleter.'],
               ['cap-detection', 'Un découpage que vous réglez', 'Les seuils de détection se changent depuis l’application, avec un aperçu de ce que ça changerait avant d’appliquer.']] },
    en: { t: 'Your photos, sorted on their own', lead: 'PicAtlas reads the date and place of every photo, groups those of a same trip and suggests a name. You stay in control of everything.', next: 'Tell the story',
      blocks: [['cap-albums', 'Journals, not folders', 'Each trip, each weekend, each day at home becomes a journal with its steps, its map and its best photos.'],
               ['cap-voyages', 'The world at a glance', 'A globe to browse your trips, a year ruler to jump back, albums to flip through.'],
               ['cap-detection', 'Grouping you can tune', 'Detection thresholds are set from the app, with a preview of what would change before you apply.']] } },
  { slug: 'raconter', hero: 'cap-carnet',
    fr: { t: 'Chaque voyage, raconté jour par jour', lead: 'Une carte, un fil des jours, des étapes avec leurs photos : le carnet se lit comme un livre.', next: 'Retrouver',
      blocks: [['cap-etapes', 'Les étapes, dans l’ordre', 'Randonnées, musées, plages : chaque étape a son type, son nom et sa mosaïque de photos.'],
               ['cap-photo', 'Photo après photo', 'La photo, sa place sur la carte et le bandeau de l’étape restent synchronisés.'],
               ['cap-crans', 'Trier d’une touche', 'Favorite, normale, moins intéressante, ignorée : quatre crans, une touche chacun.'],
               ['cap-retouche', 'Retoucher sans risque', 'Recadrer, redresser, régler la lumière : l’original n’est jamais modifié.']] },
    en: { t: 'Every trip, told day by day', lead: 'A map, a thread of days, steps with their photos: the journal reads like a book.', next: 'Find',
      blocks: [['cap-etapes', 'Steps, in order', 'Hikes, museums, beaches: each step has its type, its name and its photo mosaic.'],
               ['cap-photo', 'Photo after photo', 'The photo, its place on the map and the step strip stay in sync.'],
               ['cap-crans', 'Sort with one key', 'Favourite, normal, less interesting, ignored: four levels, one key each.'],
               ['cap-retouche', 'Edit without risk', 'Crop, straighten, adjust the light: the original is never modified.']] } },
  { slug: 'retrouver', hero: 'cap-phototheque',
    fr: { t: 'Retrouver la bonne photo', lead: 'Par date, par lieu, par thème, par personne : la photothèque se parcourt comme on la cherche.', next: 'Créer',
      blocks: [['cap-themes', 'Des thèmes reconnus sur votre ordinateur', 'Mer, montagne, coucher de soleil, repas, fêtes… PicAtlas reconnaît les thèmes sans rien envoyer en ligne.'],
               ['cap-chercher', 'Chercher', 'Un nom d’étape, un lieu, un dossier : la recherche ne demande pas de s’en souvenir exactement.'],
               ['cap-famille', 'Famille & amis', 'Les carnets où l’on retrouve ceux qu’on aime, par personne, par cercle, par fête, par année.'],
               ['cap-carte-cercles', 'Des cercles de relations', 'Famille proche, amis, collègues : composez vos cercles et retrouvez leurs souvenirs.']] },
    en: { t: 'Find the right photo', lead: 'By date, place, theme or person: the library is browsed the way you look for things.', next: 'Create',
      blocks: [['cap-themes', 'Themes recognised on your computer', 'Sea, mountain, sunset, meals, parties… PicAtlas recognises themes without sending anything online.'],
               ['cap-chercher', 'Search', 'A step name, a place, a folder: search doesn’t need you to remember exactly.'],
               ['cap-famille', 'Family & friends', 'The journals where you find the ones you love, by person, circle, party or year.'],
               ['cap-carte-cercles', 'Circles of relationships', 'Close family, friends, colleagues: compose your circles and find their memories.']] } },
  { slug: 'creer', hero: 'cap-composer',
    fr: { t: 'Faire quelque chose de ses photos', lead: 'Albums, livres photo, affiches : à partir d’un voyage, en quelques clics, avec la même précision que le reste.', next: 'Chez vous',
      blocks: [['cap-albums', 'Des albums à vous', 'Choisissez vos plus belles photos, ajoutez des légendes, gardez un album « Mes plus beaux souvenirs ».'],
               ['cap-composer', 'Livres et créations', 'Choisissez un univers et un nombre de pages : le livre est mis en page, vous gardez la main sur tout.'],
               ['cap-activites', 'Des activités à votre mesure', 'Randonnée, via ferrata, ski : activez celles qui comptent et retrouvez-les d’un clic.']] },
    en: { t: 'Do something with your photos', lead: 'Albums, photo books, posters: from a trip, in a few clicks, with the same care as the rest.', next: 'At your place',
      blocks: [['cap-albums', 'Albums of your own', 'Pick your best photos, add captions, keep a “My best memories” album.'],
               ['cap-composer', 'Books and creations', 'Pick a universe and a page count: the book is laid out, you keep full control.'],
               ['cap-activites', 'Activities your way', 'Hiking, via ferrata, skiing: switch on the ones that matter and find them in a click.']] } },
  { slug: 'chez-vous', hero: 'cap-menu',
    fr: { t: 'Chez vous, vraiment', lead: 'Sur votre ordinateur, sur un petit serveur à la maison ou sur un Raspberry Pi. Vos photos restent où elles sont.', next: 'Télécharger',
      blocks: [['cap-menu', 'Aucune photo ne bouge', 'PicAtlas lit vos dossiers, ne les déplace jamais, et n’écrit à côté d’un original que si vous demandez une retouche.'],
               ['cap-page-accueil', 'Un accueil qui vous montre l’avancement', 'Lecture, carnets, thèmes, personnes : vous voyez ce qui est prêt et ce qui continue en arrière-plan.'],
               ['cap-detection', 'Tout se règle', 'Lieux habituels, seuils, activités, langue : tout est dans l’application.']] },
    en: { t: 'At your place, really', lead: 'On your computer, on a small server at home or on a Raspberry Pi. Your photos stay where they are.', next: 'Download',
      blocks: [['cap-menu', 'No photo ever moves', 'PicAtlas reads your folders, never moves them, and only writes next to an original if you ask for an edit.'],
               ['cap-page-accueil', 'A home page that shows progress', 'Reading, journals, themes, people: you see what is ready and what continues in the background.'],
               ['cap-detection', 'Everything is adjustable', 'Usual places, thresholds, activities, language: it is all in the app.']] } },
];
const FEAT_ORDER = FEATURES.map((f) => f.slug);
for (const lang of ['fr', 'en']) {
  const pre = lang === 'en' ? 'en/' : '';
  const base = lang === 'en' ? '/en' : '';
  const idx = FEATURES.map((f) => `- [${f[lang].t}](${base}/fonctionnalites/${f.slug}/)`).join('\n');
  out(`${pre}fonctionnalites/index.md`, `---\nlayout: page\ntitle: ${lang === 'fr' ? 'Fonctionnalités' : 'Features'}\n---\n\n# ${lang === 'fr' ? 'Ce que fait PicAtlas' : 'What PicAtlas does'}\n\n${idx}\n`);
  FEATURES.forEach((f, i) => {
    const nx = FEATURES[(i + 1) % FEATURES.length];
    const nextLink = f.slug === 'chez-vous' ? `${base}/telecharger/` : `${base}/fonctionnalites/${nx.slug}/`;
    out(`${pre}fonctionnalites/${f.slug}/index.md`,
      `---\nlayout: page\ntitle: ${f[lang].t}\n---\n\n# ${f[lang].t}\n\n${f[lang].lead}\n\n<div class="hero-img"><Picture name="${f.hero}" sizes="100vw" alt="" eager /></div>\n\n` +
      f[lang].blocks.map((b, k) => feat(b[0], b[1], k % 2 === 1, b[2])).join('\n') +
      `\n<a class="next-page" href="${nextLink}">${f[lang].next}</a>\n`);
  });
}

// ---------- Confidentialité : tableau vérifié dans le code ----------
const PRIV = [
  ['Fonds de carte (tuiles, icônes, polices)', 'tiles.openfreemap.org', 'Numéro de tuile et zoom, jamais une position de photo. Passe par votre serveur PicAtlas (relais), rien n’est gardé sur disque.', 'Toujours (désactivable : --no-map)', 'Map backgrounds (tiles, icons, fonts)', 'Tile number and zoom, never a photo position. Goes through your PicAtlas server (relay), nothing is stored on disk.', 'Always (can be disabled: --no-map)'],
  ['Données géographiques de France (communes, parcs)', 'data.geopf.fr', 'Requêtes sur des couches publiques, sans position de photo.', 'Lors de la mise à jour', 'French geographic data (communes, parks)', 'Requests on public layers, no photo position.', 'During an update'],
  ['Lieux et noms de pays (GeoNames, frontières)', 'download.geonames.org, raw.githubusercontent.com', 'Seuls des codes de pays partent. Les fichiers sont lus en local.', 'Lors de la mise à jour', 'Places and country names (GeoNames, borders)', 'Only country codes leave. Files are read locally.', 'During an update'],
  ['Parcs étrangers (OpenStreetMap)', 'overpass-api.de, overpass.kumi.systems', 'Un code de pays, jamais une position.', 'En fond, après une mise à jour', 'Foreign parks (OpenStreetMap)', 'One country code, never a position.', 'In the background after an update'],
  ['Relief des cartes de livres (Copernicus)', 'copernicus-dem-30m.s3.amazonaws.com', 'Le nom d’une dalle d’un degré.', 'Si vous composez un livre à cartes', 'Relief for book maps (Copernicus)', 'The name of a one-degree tile.', 'If you compose a map book'],
  ['Recherche d’un lieu par son nom', 'photon.komoot.io', 'Le texte que vous tapez, rien d’autre.', 'Quand vous cherchez un lieu', 'Searching a place by name', 'The text you type, nothing else.', 'When you search a place'],
  ['Modèles d’analyse (thèmes, visages)', 'huggingface.co', 'Le téléchargement d’un fichier de modèle. L’analyse se fait ensuite sur votre ordinateur.', 'À l’activation de l’analyse', 'Analysis models (themes, faces)', 'Downloading a model file. The analysis then runs on your computer.', 'When analysis is switched on'],
  ['Météo (désactivée par défaut)', 'archive-api.open-meteo.com', 'Une date et une position arrondie à 0,1°.', 'Seulement si vous l’activez (--meteo)', 'Weather (off by default)', 'A date and a position rounded to 0.1°.', 'Only if you switch it on (--meteo)'],
];
for (const lang of ['fr', 'en']) {
  const fr = lang === 'fr';
  const rows = PRIV.map((r) => (fr ? `| ${r[0]} | \`${r[1]}\` | ${r[2]} | ${r[3]} |` : `| ${r[4]} | \`${r[1]}\` | ${r[5]} | ${r[6]} |`)).join('\n');
  out(`${fr ? '' : 'en/'}confidentialite/index.md`, `---\nlayout: page\ntitle: ${fr ? 'Confidentialité' : 'Privacy'}\n---\n\n# ${fr ? 'Vos photos ne quittent pas la maison' : 'Your photos never leave home'}\n\n` +
    (fr ? `PicAtlas n’a ni compte, ni nuage, ni suivi, ni publicité. Aucune photo, aucune miniature, aucune position de photo, aucun visage ne part sur Internet. Voici, sans rien omettre, **tous** les services que le logiciel contacte, relevés dans son code.\n\n| Pourquoi | Adresse | Ce qui part | Quand |\n|---|---|---|---|\n` :
      `PicAtlas has no account, no cloud, no tracking and no ads. No photo, thumbnail, photo position or face ever goes online. Below, nothing omitted, are **all** the services the software contacts, taken from its code.\n\n| Why | Address | What leaves | When |\n|---|---|---|---|\n`) + rows +
    (fr ? `\n## Ce que PicAtlas ne fait pas\n\n- Il ne modifie, ne déplace et ne supprime jamais vos photos. Une retouche écrit un **nouveau** fichier à côté de l’original.\n- Il n’envoie ni statistiques, ni rapports d’erreur.\n- Vos lieux habituels (domicile, famille) restent dans votre base et ne sont jamais publiés.\n\n## Sur un serveur à la maison\n\nLe mode serveur (Docker, Home Assistant) est protégé par un mot de passe intégré et ne s’expose pas tout seul sur Internet : à vous de décider si vous le publiez, derrière un relais HTTPS (voir le guide Docker).\n` :
      `\n## What PicAtlas does not do\n\n- It never modifies, moves or deletes your photos. An edit writes a **new** file next to the original.\n- It sends no statistics and no error reports.\n- Your usual places (home, family) stay in your database and are never published.\n\n## On a home server\n\nServer mode (Docker, Home Assistant) is protected by a built-in password and does not expose itself on the Internet: it is up to you to publish it behind an HTTPS proxy (see the Docker guide).\n`));
}

// Notes de version : tirées de CHANGELOG.md du dépôt PicAtlas (PICATLAS_REPO), jamais écrites à la main ici.
function changelog() {
  const f = join(process.env.PICATLAS_REPO || join(root, '..', 'PicAtlas'), 'CHANGELOG.md');
  if (!existsSync(f)) return 'Aucun journal des modifications trouvé.\n';
  return readFileSync(f, 'utf8').split(/\r?\n/).slice(3).join('\n')
    .replace(/^## \[([^\]]+)\] - (.+)$/gm, '## $1 · $2').replace(/^### /gm, '#### ');
}

// ---------- Télécharger, notes, licences, crédits ----------
for (const lang of ['fr', 'en']) {
  const fr = lang === 'fr', pre = fr ? '' : 'en/';
  out(`${pre}telecharger/index.md`, `---\nlayout: page\ntitle: ${fr ? 'Télécharger' : 'Download'}\n---\n\n# ${fr ? 'À vous de partir' : 'Over to you'}\n\n<DownloadList />\n`);
  out(`${pre}notes-de-version/index.md`, `---\nlayout: page\ntitle: ${fr ? 'Notes de version' : 'Release notes'}\n---\n\n# ${fr ? 'Notes de version' : 'Release notes'}\n\n${fr ? '' : '*Release notes are written in French.*\n\n'}${changelog()}`);
  out(`${pre}licences/index.md`, `---\nlayout: page\ntitle: ${fr ? 'Licences' : 'Licences'}\n---\n\n# ${fr ? 'Licences' : 'Licences'}\n\n` + (fr ?
    `Les conditions d’utilisation de PicAtlas figurent dans le fichier \`LICENSE.txt\` livré avec chaque version, et les licences des composants libres dans \`THIRD-PARTY-NOTICES\`. Les polices (Fraunces, Inter et celles des livres) sont sous licence OFL. Les fonds de carte viennent d’OpenFreeMap et d’OpenStreetMap, le relief de Copernicus.\n` :
    `The terms of use of PicAtlas are in the \`LICENSE.txt\` file shipped with each release, and the licences of free components in \`THIRD-PARTY-NOTICES\`. Fonts (Fraunces, Inter and those of the books) are under the OFL. Map backgrounds come from OpenFreeMap and OpenStreetMap, relief from Copernicus.\n`));
  out(`${pre}credits/index.md`, `---\nlayout: page\ntitle: ${fr ? 'Crédits photo' : 'Photo credits'}\n---\n\n# ${fr ? 'Crédits photo' : 'Photo credits'}\n\n${fr ? 'Les photos de ce site viennent d’Unsplash (licence Unsplash). Merci à leurs auteurs.' : 'The photos on this site come from Unsplash (Unsplash licence). Thanks to their authors.'}\n\n<CreditsList />\n`);
}

// ---------- Documentation (Diátaxis) ----------
const D = [
  ['index', 'Documentation', 'Documentation', 'PicAtlas se prend en main en quelques minutes. Choisissez votre point de départ dans le menu : **installer**, **guides** pour une tâche précise, **référence** pour les options, **comprendre** pour savoir comment PicAtlas range vos photos.', 'PicAtlas takes a few minutes to get started. Pick your starting point in the menu: **install**, **guides** for a specific task, **reference** for the options, **understand** to see how PicAtlas organises your photos.'],
  ['premiers-pas', 'Premiers pas', 'First steps', '1. Installez PicAtlas (voir « Installer »).\n2. À la première ouverture, choisissez la langue puis le dossier de vos photos : la lecture commence aussitôt.\n3. Indiquez vos lieux habituels (domicile obligatoire) : ils servent à reconnaître les voyages.\n4. Laissez PicAtlas lire. Les premiers carnets apparaissent pendant la lecture ; l’accueil montre l’avancement.\n5. Ouvrez un carnet, parcourez-le, nommez les étapes, triez vos photos.', '1. Install PicAtlas (see “Install”).\n2. On first launch, pick the language, then the folder of your photos: reading starts right away.\n3. Enter your usual places (home is required): they are used to recognise trips.\n4. Let PicAtlas read. The first journals appear during reading; the home page shows progress.\n5. Open a journal, browse it, name the steps, sort your photos.'],
  ['installer/windows', 'Installer sur Windows', 'Install on Windows', 'Téléchargez l’installeur sur la page [Télécharger](/telecharger/#windows) et lancez-le. PicAtlas n’est pas signé : Windows affiche « Windows a protégé votre ordinateur ». Cliquez sur **Informations complémentaires**, puis **Exécuter quand même**. Vous pouvez vérifier l’empreinte SHA-256 du fichier avant de l’exécuter (`Get-FileHash <fichier>`).\n\nVos données (base, miniatures) sont dans `%LOCALAPPDATA%\\PicAtlas`. Désinstaller PicAtlas ne les supprime pas.', 'Download the installer from the [Download](/en/telecharger/#windows) page and run it. PicAtlas is not signed: Windows shows “Windows protected your PC”. Click **More info**, then **Run anyway**. You can check the file’s SHA-256 checksum before running it (`Get-FileHash <file>`).\n\nYour data (database, thumbnails) lives in `%LOCALAPPDATA%\\PicAtlas`. Uninstalling PicAtlas does not delete it.'],
  ['installer/linux', 'Installer sous Linux', 'Install on Linux', 'Téléchargez l’AppImage, rendez-la exécutable (`chmod +x PicAtlas-*.AppImage`) puis lancez-la. Sans FUSE, utilisez l’archive `.tar.gz` : décompressez-la et lancez `PicAtlas/PicAtlas`.\n\nSans écran, PicAtlas ouvre simplement votre navigateur sur son adresse locale. Vos données sont dans `~/.local/share/PicAtlas` (ou `$XDG_DATA_HOME`).', 'Download the AppImage, make it executable (`chmod +x PicAtlas-*.AppImage`) and run it. Without FUSE, use the `.tar.gz` archive: extract it and run `PicAtlas/PicAtlas`.\n\nWithout a display, PicAtlas simply opens your browser on its local address. Your data lives in `~/.local/share/PicAtlas` (or `$XDG_DATA_HOME`).'],
  ['installer/docker', 'Installer avec Docker', 'Install with Docker', 'Chargez l’image (`docker load -i picatlas-<version>-docker-amd64.tar`), puis utilisez les fichiers de déploiement livrés : copiez `.env.example` en `.env`, choisissez un mot de passe d’au moins 8 caractères et le dossier de vos photos, puis `docker compose up -d`. L’image refuse de démarrer sans mot de passe.\n\nPour l’exposer hors de chez vous, placez-la derrière un relais HTTPS (un exemple `Caddyfile.example` est fourni) et déclarez-le avec `PICATLAS_TRUSTED_PROXIES`.', 'Load the image (`docker load -i picatlas-<version>-docker-amd64.tar`), then use the shipped deployment files: copy `.env.example` to `.env`, choose a password of at least 8 characters and the folder of your photos, then `docker compose up -d`. The image refuses to start without a password.\n\nTo expose it outside your home, put it behind an HTTPS proxy (a `Caddyfile.example` is provided) and declare it with `PICATLAS_TRUSTED_PROXIES`.'],
  ['installer/home-assistant', 'Installer sur Home Assistant', 'Install on Home Assistant', 'Dans Home Assistant, **Paramètres › Modules complémentaires › Boutique › ⋮ › Dépôts**, ajoutez le dépôt du module (dossier fourni dans les téléchargements), installez **PicAtlas** et démarrez-le. Le mot de passe est facultatif (option du module). Les photos d’un NAS se montent dans **Paramètres › Système › Stockage** et apparaissent sous `/media/<nom>`.\n\nSur un Raspberry Pi 4, la première analyse des thèmes et des visages est lente : laissez-la tourner.', 'In Home Assistant, **Settings › Add-ons › Store › ⋮ › Repositories**, add the add-on repository (folder supplied with the downloads), install **PicAtlas** and start it. The password is optional (add-on option). NAS photos are mounted in **Settings › System › Storage** and appear under `/media/<name>`.\n\nOn a Raspberry Pi 4, the first analysis of themes and faces is slow: let it run.'],
  ['guides/photos', 'Ajouter vos photos', 'Add your photos', 'Menu ☰ › **Configuration › Sources › Nouvelle source** : choisissez le dossier (un lecteur réseau ou une adresse UNC convient). Donnez-lui un nom. La lecture commence tout de suite. Les photos ne sont jamais copiées ni déplacées. Pour n’en lire qu’une partie, modifiez la source et choisissez un sous-dossier.', 'Menu ☰ › **Configuration › Sources › New source**: pick the folder (a network drive or UNC address works). Give it a name. Reading starts right away. Photos are never copied or moved. To read only part of it, edit the source and pick a sub-folder.'],
  ['guides/lieux', 'Régler vos lieux habituels', 'Set your usual places', 'Menu ☰ › **Configuration › Lieux habituels**. Ajoutez au moins votre domicile : une journée est « en voyage » si elle est loin de tous vos domiciles. Vous pouvez aussi marquer les lieux de famille, de travail, ou à ne pas montrer. Ces lieux restent privés.', 'Menu ☰ › **Configuration › Usual places**. Add at least your home: a day counts as “away” if it is far from all your homes. You can also mark family places, workplaces, or places not to show. These places stay private.'],
  ['guides/personnes', 'Nommer les personnes', 'Name the people', 'Dans **Proches › Personnes et cercles**, ouvrez « Groupes de visages à identifier », tapez un prénom sous un groupe et validez : tout le groupe est nommé. Ensuite, composez vos cercles de relations. Tout se passe sur votre ordinateur.', 'In **Close ones › People and circles**, open “Face groups to identify”, type a first name under a group and confirm: the whole group is named. Then compose your circles of relationships. Everything happens on your computer.'],
  ['guides/livre', 'Faire un livre', 'Make a book', '**Composer › Créer › Livre** : choisissez un univers, un format, puis un carnet (ou un album, une année). L’assistant propose la longueur et les sections ; l’éditeur permet ensuite de tout changer, page par page. L’export produit un PDF et des images à 300 ppp.', '**Compose › Create › Book**: pick a universe, a format, then a journal (or an album, a year). The assistant suggests length and sections; the editor then lets you change everything, page by page. Export produces a PDF and 300 dpi images.'],
  ['guides/sauvegarde', 'Sauvegarder et mettre à jour', 'Back up and update', 'Copiez le dossier de données (voir l’installation de votre système) avec PicAtlas fermé, ou utilisez `python -m scripts.backup_db` depuis les sources. Pour mettre à jour, installez la nouvelle version par-dessus : la base est migrée au démarrage.', 'Copy the data folder (see your system’s install page) with PicAtlas closed. To update, install the new version over the old one: the database is migrated at start-up.'],
  ['reference/variables', 'Variables d’environnement', 'Environment variables', '| Variable | Rôle |\n|---|---|\n| `PICATLAS_DATA` | Dossier des données |\n| `PICATLAS_CONFIG` | Dossier des réglages |\n| `PICATLAS_AUTH` | `off` ou `password` (obligatoire dans l’image Docker) |\n| `PICATLAS_PASSWORD` / `PICATLAS_PASSWORD_FILE` | Mot de passe, ou fichier qui le contient |\n| `PICATLAS_COOKIE_DAYS` | Durée de la session (30 jours par défaut) |\n| `PICATLAS_TRUSTED_PROXIES` | Adresses des relais HTTPS de confiance |\n| `PICATLAS_BROWSE_ROOTS` | Dossiers où l’on peut choisir des photos |\n| `PICATLAS_NO_WINDOW`, `PICATLAS_NO_BROWSER` | Pas de fenêtre, pas de navigateur |\n', '| Variable | Purpose |\n|---|---|\n| `PICATLAS_DATA` | Data folder |\n| `PICATLAS_CONFIG` | Settings folder |\n| `PICATLAS_AUTH` | `off` or `password` (required in the Docker image) |\n| `PICATLAS_PASSWORD` / `PICATLAS_PASSWORD_FILE` | Password, or a file containing it |\n| `PICATLAS_COOKIE_DAYS` | Session length (30 days by default) |\n| `PICATLAS_TRUSTED_PROXIES` | Addresses of trusted HTTPS proxies |\n| `PICATLAS_BROWSE_ROOTS` | Folders where photos can be picked |\n| `PICATLAS_NO_WINDOW`, `PICATLAS_NO_BROWSER` | No window, no browser |\n'],
  ['reference/options', 'Options de la ligne de commande', 'Command-line options', '`PicAtlas server` (ou `python -m app`) accepte : `--data`, `--db`, `--port`, `--host`, `--allow-host`, `--config`, `--traces`, `--no-map`, `--meteo`, `--no-browser`. `PicAtlas --version` affiche la version. `--allow-host \'*\'` n’est accepté qu’avec un mot de passe.', '`PicAtlas server` (or `python -m app`) accepts: `--data`, `--db`, `--port`, `--host`, `--allow-host`, `--config`, `--traces`, `--no-map`, `--meteo`, `--no-browser`. `PicAtlas --version` prints the version. `--allow-host \'*\'` is only accepted with a password.'],
  ['reference/raccourcis', 'Raccourcis clavier', 'Keyboard shortcuts', 'Au niveau d’une photo : ← → photo, ↑ ↓ étape, Espace diaporama, **Q S D F** (A S D F en QWERTY) les quatre crans, **R** tourner, **M** carte, **G** grandes vignettes, **Échap** retour. Dans les grilles : flèches, Page préc./suiv., Origine, Fin, **+ −** pour la taille.', 'At photo level: ← → photo, ↑ ↓ step, Space slideshow, **Q S D F** (A S D F on QWERTY) the four levels, **R** rotate, **M** map, **G** large thumbnails, **Esc** back. In grids: arrows, Page up/down, Home, End, **+ −** for size.'],
  ['comprendre/decoupage', 'Comment PicAtlas range vos photos', 'How PicAtlas organises your photos', 'PicAtlas part des photos qui ont une position et une date. Il les découpe en **étapes** (un arrêt, une randonnée), puis regroupe les journées loin de chez vous en **voyages**. Les photos sans position sont placées d’après leur date et leur dossier. Rien n’est figé : vous pouvez couper, réunir, renommer, et ces choix survivent à chaque nouveau calcul. Un voyage que vous avez relu n’est plus recoupé.', 'PicAtlas starts from photos that have a position and a date. It splits them into **steps** (a stop, a hike), then groups the days spent away from home into **trips**. Photos with no position are placed from their date and folder. Nothing is frozen: you can cut, merge, rename, and those choices survive every recomputation. A trip you have reviewed is no longer re-cut.'],
];
// Les pages longues vivent en Markdown dans docs-src/<slug>.fr.md et .en.md : elles remplacent le texte court ci-dessus.
const SRC = fileURLToPath(new URL('../docs-src/', import.meta.url));
const fromSrc = (slug, lang, fallback) => { const f = `${SRC}${slug}.${lang}.md`; return existsSync(f) ? readFileSync(f, 'utf8').replace(/\r\n/g, '\n').trim() : fallback; };
for (const extra of [['depannage', 'Dépannage', 'Troubleshooting'], ['installer/espace-disque', 'Espace disque et configuration minimale', 'Disk space and minimum requirements']]) {
  if (!D.some((d) => d[0] === extra[0])) D.push([extra[0], extra[1], extra[2], '', '']);
}
for (let [slug, tfr, ten, bfr, ben] of D) {
  bfr = fromSrc(slug, 'fr', bfr);
  ben = fromSrc(slug, 'en', ben).replace(/\]\(\/(?!en\/)/g, '](/en/');
  out(`documentation/${slug === 'index' ? '' : slug + '/'}index.md`, `---\ntitle: ${tfr}\n---\n\n# ${tfr}\n\n${bfr}\n`);
  out(`en/documentation/${slug === 'index' ? '' : slug + '/'}index.md`, `---\ntitle: ${ten}\n---\n\n# ${ten}\n\n${ben}\n`);
}
console.log('pages générées');
