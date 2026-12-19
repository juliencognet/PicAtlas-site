// Préfixe d'adresse du site (GitHub Pages « projet » : /nom-du-depot). Vide à la racine d'un domaine.
export const BASE: string = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export const url = (p: string) => BASE + p;
