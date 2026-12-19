import { defineConfig } from 'vitepress';

// Adresse de base : BASE_PATH=/nom-du-depot/ pour un site de projet GitHub Pages, « / » sinon.
const base = ('/' + (process.env.BASE_PATH || '/').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');

const nav = (p: string, fr: boolean) => [
  { text: fr ? 'Fonctionnalités' : 'Features', link: p + '/' },
  { text: fr ? 'Confidentialité' : 'Privacy', link: p + '/confidentialite/' },
  { text: 'Documentation', link: p + '/documentation/' },
  { text: fr ? 'Télécharger' : 'Download', link: p + '/telecharger/' },
];
const sidebar = (p: string, fr: boolean) => [
  { text: fr ? 'Prendre en main' : 'Get started', items: [
    { text: fr ? 'Vue d’ensemble' : 'Overview', link: p + '/documentation/' },
    { text: fr ? 'Premiers pas' : 'First steps', link: p + '/documentation/premiers-pas/' },
  ] },
  { text: fr ? 'Installer' : 'Install', items: [
    { text: fr ? 'Espace disque et configuration minimale' : 'Disk space and requirements', link: p + '/documentation/installer/espace-disque/' },
    { text: 'Windows', link: p + '/documentation/installer/windows/' },
    { text: 'Linux', link: p + '/documentation/installer/linux/' },
    { text: 'Docker', link: p + '/documentation/installer/docker/' },
    { text: 'Home Assistant', link: p + '/documentation/installer/home-assistant/' },
  ] },
  { text: fr ? 'Guides' : 'How-to guides', items: [
    { text: fr ? 'Ajouter vos photos' : 'Add your photos', link: p + '/documentation/guides/photos/' },
    { text: fr ? 'Régler vos lieux habituels' : 'Set your usual places', link: p + '/documentation/guides/lieux/' },
    { text: fr ? 'Nommer les personnes' : 'Name the people', link: p + '/documentation/guides/personnes/' },
    { text: fr ? 'Faire un livre' : 'Make a book', link: p + '/documentation/guides/livre/' },
    { text: fr ? 'Sauvegarder et mettre à jour' : 'Back up and update', link: p + '/documentation/guides/sauvegarde/' },
  ] },
  { text: fr ? 'Référence' : 'Reference', items: [
    { text: fr ? 'Variables d’environnement' : 'Environment variables', link: p + '/documentation/reference/variables/' },
    { text: fr ? 'Options de la ligne de commande' : 'Command-line options', link: p + '/documentation/reference/options/' },
    { text: fr ? 'Raccourcis clavier' : 'Keyboard shortcuts', link: p + '/documentation/reference/raccourcis/' },
  ] },
  { text: fr ? 'Dépannage' : 'Troubleshooting', link: p + '/documentation/depannage/' },
  { text: fr ? 'Comprendre' : 'Understand', items: [
    { text: fr ? 'Comment PicAtlas range vos photos' : 'How PicAtlas organises your photos', link: p + '/documentation/comprendre/decoupage/' },
    { text: fr ? 'Ce qui reste chez vous' : 'What stays at home', link: p + '/confidentialite/' },
  ] },
];

export default defineConfig({
  base,
  title: 'PicAtlas',
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: ['revue/**', 'README.md', 'README-site.md', 'docs-src/**'],
  head: [
    ['link', { rel: 'icon', href: base + 'favicon.ico' }],
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', href: base + 'fonts/fraunces-latin-wght-normal.woff2', crossorigin: '' }],
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', href: base + 'fonts/inter-latin-wght-normal.woff2', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#0d1016' }],
    ['script', {}, "document.documentElement.classList.remove('no-js')"],
  ],
  transformHtml: (code) => code.replace('<html ', '<html class="no-js" '),
  markdown: { html: true } as any,
  locales: {
    root: { label: 'Français', lang: 'fr', description: 'PicAtlas transforme vos photos en carnets de voyage, chez vous, sans rien envoyer en ligne.',
      themeConfig: { nav: nav('', true), sidebar: { '/documentation/': sidebar('', true) }, outline: { label: 'Sur cette page' }, docFooter: { prev: 'Précédent', next: 'Suivant' },
        search: { provider: 'local' }, returnToTopLabel: 'Haut de page', sidebarMenuLabel: 'Menu', darkModeSwitchLabel: 'Apparence' } },
    en: { label: 'English', lang: 'en', link: '/en/', description: 'PicAtlas turns your photos into travel journals, at home, sending nothing online.',
      themeConfig: { nav: nav('/en', false), sidebar: { '/en/documentation/': sidebar('/en', false) }, search: { provider: 'local' } } },
  },
  themeConfig: { logo: '/icon-64.png', siteTitle: 'PicAtlas' },
});
