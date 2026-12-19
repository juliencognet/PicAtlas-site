// Les seize albums de la vitrine (noms inventés, sans lieu précis). Chaque album : 2 paysages et 1 portrait, ou 3 paysages ;
// jamais la même grande photo dans deux albums voisins (rangées de 4).
export type Album = { name: { fr: string; en: string }; month: { fr: string; en: string }; shots: [string, string, string] };
const P = (i: number) => `paysage-${i}`;
const V = (i: number) => `visage-${i}`;
export const albums: Album[] = [
  { name: { fr: 'Le tour des lacs', en: 'Round the lakes' }, month: { fr: 'août 2024', en: 'August 2024' }, shots: [P(1), P(6), V(0)] },
  { name: { fr: 'Trois jours au col', en: 'Three days at the pass' }, month: { fr: 'juin 2023', en: 'June 2023' }, shots: [P(3), P(4), P(8)] },
  { name: { fr: 'L’été des dunes', en: 'The summer of dunes' }, month: { fr: 'juillet 2022', en: 'July 2022' }, shots: [P(7), P(5), V(1)] },
  { name: { fr: 'Noël à la maison', en: 'Christmas at home' }, month: { fr: 'décembre 2023', en: 'December 2023' }, shots: [P(0), P(2), V(5)] },
  { name: { fr: 'Les trente ans de Léa', en: 'Léa’s thirtieth' }, month: { fr: 'mai 2024', en: 'May 2024' }, shots: [P(9), V(6), V(3)] },
  { name: { fr: 'La grande traversée', en: 'The great crossing' }, month: { fr: 'septembre 2021', en: 'September 2021' }, shots: [P(4), P(3), P(0)] },
  { name: { fr: 'Week-end au refuge', en: 'Weekend at the hut' }, month: { fr: 'octobre 2023', en: 'October 2023' }, shots: [P(8), V(2), P(1)] },
  { name: { fr: 'Premier bivouac', en: 'First bivouac' }, month: { fr: 'août 2020', en: 'August 2020' }, shots: [P(0), P(6), P(4)] },
  { name: { fr: 'Plage de mars', en: 'March beach' }, month: { fr: 'mars 2024', en: 'March 2024' }, shots: [P(2), V(4), P(5)] },
  { name: { fr: 'Les cousins', en: 'The cousins' }, month: { fr: 'juillet 2019', en: 'July 2019' }, shots: [P(7), V(7), V(8)] },
  { name: { fr: 'Un dimanche au soleil', en: 'A sunny Sunday' }, month: { fr: 'avril 2022', en: 'April 2022' }, shots: [P(5), P(9), V(9)] },
  { name: { fr: 'L’automne là-haut', en: 'Autumn up there' }, month: { fr: 'octobre 2021', en: 'October 2021' }, shots: [P(1), P(8), P(3)] },
  { name: { fr: 'Road trip', en: 'Road trip' }, month: { fr: 'juin 2018', en: 'June 2018' }, shots: [P(3), V(1), P(7)] },
  { name: { fr: 'La cabane', en: 'The cabin' }, month: { fr: 'février 2023', en: 'February 2023' }, shots: [P(6), P(0), V(6)] },
  { name: { fr: 'Retour à la mer', en: 'Back to the sea' }, month: { fr: 'août 2022', en: 'August 2022' }, shots: [P(9), P(2), P(7)] },
  { name: { fr: 'Le sommet, enfin', en: 'The summit, at last' }, month: { fr: 'juillet 2024', en: 'July 2024' }, shots: [P(8), P(1), V(0)] },
];
