// Tous les textes de la vitrine, en français (définitifs jusqu'à relecture) et en anglais. Jamais dans les composants.
const nb = '\u00a0';
export type Lang = 'fr' | 'en';
export const texts = {
  fr: {
    nav: { features: 'Fonctionnalités', privacy: 'Confidentialité', docs: 'Documentation', download: 'Télécharger', menu: 'Menu', lang: 'EN', langHref: '/en/' },
    s1: { title: 'Retrouvez les aventures cachées dans vos <em>photos</em>.', lede: `PicAtlas transforme des années de photos en carnets de voyage. Chez vous, sans rien envoyer en ligne.`, cta: 'Télécharger PicAtlas', more: 'Découvrir' },
    s2: { a: 'Des milliers de photos. Aucune <em>histoire</em>.', b: 'PicAtlas remet chaque moment à sa <em>place</em>.', alt: 'Des photos en vrac, puis rangées en albums' },
    s3: { title: 'Une vie entière, d’un seul <em>regard</em>.', lede: 'Voyages, week-ends, anniversaires : chaque album se compose seul, avec ses plus belles photos.' },
    s4: { title: 'Ouvrez un voyage. Il se <em>raconte</em>.', lede: 'Les étapes, les jours et l’itinéraire viennent de vos photos. Il n’y a rien à saisir.',
      caps: [['Tout le voyage', ', d’un coup d’œil'], ['L’itinéraire', ', retrouvé dans les photos'], ['Chaque journée', ', avec ses plus belles images'], ['Photo après photo', ', là où elle a été prise']] },
    s5: { title: 'Ceux que vous aimez, <em>réunis</em>.', lede: 'PicAtlas reconnaît les visages, sur votre ordinateur. Vous donnez les noms, il retrouve les photos.', circles: ['La famille', 'Les amis', 'Les collègues'], names: ['Léa', 'Marc', 'Inès', 'Paul', 'Nora', 'Hugo', 'Anna', 'Youssef', 'Emma', 'Louis'] },
    s6: { title: '« La plage au <em>coucher du soleil</em> ».', lede: 'Par thème, par lieu, par date, par personne : la bonne photo en quelques secondes.', pills: ['Montagne', 'Mer', 'Coucher de soleil', 'Portraits', 'Lac'] },
    s7: { title: 'Et un jour, on le pose sur la <em>table</em>.', lede: 'Choisissez un univers et le nombre de pages. PicAtlas met le livre en page, vous gardez la main sur tout.', worlds: ['Nomade', 'Épure', 'Flow', 'Instants', 'Expo', 'Bande dessinée'] },
    s8: { title: 'Une photo. Quarante <em>regards</em>.', lede: 'Cyanotype, papier déchiré, fresque, planche de BD : de quoi donner à vos murs un air de galerie.' },
    s8b: { title: 'Et tout le <em>reste</em>.', lede: 'Trier, retoucher, chercher, corriger : la visite en images.', all: 'Voir toutes les fonctionnalités', prev: 'Précédent', next: 'Suivant',
      cards: [['Trier', 'Une touche par photo. Un voyage se trie en quelques minutes.'], ['Retoucher sans risque', 'L’original n’est jamais modifié. On peut toujours y revenir.'], ['Les thèmes', 'Montagnes, plages, monuments, fêtes : plus d’une centaine de thèmes reconnus.'],
        ['Chercher un lieu', '« Cilaos » retrouve La Réunion, sans que vous l’ayez jamais écrit.'], ['Vos activités', 'Toutes vos randonnées, d’un voyage à l’autre.'], ['Corriger', 'Renommer, couper, réunir. Chaque geste s’annule.']] },
    s9: { title: 'Vos photos ne quittent pas la <em>maison</em>.', lede: 'Pas de compte, pas de nuage, pas d’abonnement. PicAtlas travaille sur votre ordinateur et laisse vos originaux à leur place.',
      note: 'PicAtlas contacte quelques services pour les fonds de carte, les noms de lieux et le téléchargement des modèles d’analyse. Ce qu’ils reçoivent est détaillé.', noteLink: 'Lire la page Confidentialité' },
    s10: { title: 'À vous de <em>partir</em>.', dl: (os: string) => `Télécharger pour ${os}`, other: 'Voir les versions', meta: (v: string, s: string) => `Version ${v} · ${s} · Gratuit`,
      rows: [['Windows', 'Un installeur, ou une archive à décompresser. Aucun compte.'], ['Linux', 'Une AppImage : on la rend exécutable, on la lance.'], ['Docker', 'Pour un serveur à la maison, protégé par un mot de passe.'], ['Home Assistant', 'Un module pour votre Raspberry Pi ou votre mini-PC.']],
      install: 'Installer', mac: 'macOS : pas encore disponible.' },
    foot: { docs: 'Documentation', privacy: 'Confidentialité', notes: 'Notes de version', licenses: 'Licences', credits: 'Crédits photo', rights: 'Vos photos restent chez vous.' },
  },
  en: {
    nav: { features: 'Features', privacy: 'Privacy', docs: 'Documentation', download: 'Download', menu: 'Menu', lang: 'FR', langHref: '/' },
    s1: { title: 'Find the adventures hidden in your <em>photos</em>.', lede: 'PicAtlas turns years of photos into travel journals. At home, sending nothing online.', cta: 'Download PicAtlas', more: 'Discover' },
    s2: { a: 'Thousands of photos. Not one <em>story</em>.', b: 'PicAtlas puts every moment back in its <em>place</em>.', alt: 'Loose photos, then sorted into albums' },
    s3: { title: 'A whole life, at a <em>glance</em>.', lede: 'Trips, weekends, birthdays: every album composes itself, with its best photos.' },
    s4: { title: 'Open a trip. It tells its own <em>story</em>.', lede: 'Stops, days and the route come from your photos. There is nothing to type.',
      caps: [['The whole trip', ', at a glance'], ['The route', ', found in the photos'], ['Every day', ', with its best pictures'], ['Photo after photo', ', where it was taken']] },
    s5: { title: 'The people you love, <em>together</em>.', lede: 'PicAtlas recognises faces on your computer. You give the names, it finds the photos.', circles: ['Family', 'Friends', 'Colleagues'], names: ['Léa', 'Marc', 'Inès', 'Paul', 'Nora', 'Hugo', 'Anna', 'Youssef', 'Emma', 'Louis'] },
    s6: { title: '“Beach at <em>sunset</em>.”', lede: 'By theme, place, date or person: the right photo in a few seconds.', pills: ['Mountain', 'Sea', 'Sunset', 'Portraits', 'Lake'] },
    s7: { title: 'And one day, it’s on the <em>table</em>.', lede: 'Pick a world and a page count. PicAtlas lays the book out; you stay in charge of everything.', worlds: ['Nomad', 'Pure', 'Flow', 'Moments', 'Expo', 'Comic'] },
    s8: { title: 'One photo. Forty <em>visions</em>.', lede: 'Cyanotype, torn paper, murals, comic pages: give your walls the look of a gallery.' },
    s8b: { title: 'And everything <em>else</em>.', lede: 'Sort, retouch, search, fix: the tour in pictures.', all: 'See all features', prev: 'Previous', next: 'Next',
      cards: [['Sort', 'One key per photo. A trip is sorted in a few minutes.'], ['Retouch safely', 'The original is never modified. You can always go back.'], ['Themes', 'Mountains, beaches, monuments, parties: over a hundred themes recognised.'],
        ['Find a place', '“Cilaos” finds La Réunion, though you never wrote it.'], ['Your activities', 'All your hikes, from one trip to the next.'], ['Fix', 'Rename, split, merge. Every gesture can be undone.']] },
    s9: { title: 'Your photos never leave <em>home</em>.', lede: 'No account, no cloud, no subscription. PicAtlas works on your computer and leaves your originals where they are.',
      note: 'PicAtlas contacts a few services for map backgrounds, place names and downloading the analysis models. What they receive is detailed.', noteLink: 'Read the Privacy page' },
    s10: { title: 'Your turn to <em>set off</em>.', dl: (os: string) => `Download for ${os}`, other: 'See all versions', meta: (v: string, s: string) => `Version ${v} · ${s} · Free`,
      rows: [['Windows', 'An installer, or an archive to unzip. No account.'], ['Linux', 'An AppImage: make it executable, run it.'], ['Docker', 'For a home server, protected by a password.'], ['Home Assistant', 'An add-on for your Raspberry Pi or mini PC.']],
      install: 'Install', mac: 'macOS: not available yet.' },
    foot: { docs: 'Documentation', privacy: 'Privacy', notes: 'Release notes', licenses: 'Licences', credits: 'Photo credits', rights: 'Your photos stay at home.' },
  },
};
export const t = (lang: Lang) => texts[lang];
void nb;