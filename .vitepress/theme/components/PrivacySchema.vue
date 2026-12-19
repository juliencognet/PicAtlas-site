<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{ lang?: string }>();
const FR = {
  title: 'Ce qui reste chez vous, ce que PicAtlas télécharge, ce qui part',
  desc: 'Vos photos restent où elles sont, chez vous. PicAtlas, installé sur votre PC, votre serveur ou votre Raspberry Pi, les lit sans jamais les modifier. Il télécharge des données publiques en https. Seuls partent, par une connexion chiffrée et seulement quand vous commandez un livre, le PDF du livre et le paiement vers l’imprimeur, notre partenaire.',
  homeA: 'Chez ', homeB: 'vous', printer: 'L’imprimeur',
  photos: "Vos photos",
  photosSub: "sur votre disque ou NAS",
  stay: "restent où elles sont",
  neverMoved: "jamais déplacées",
  neverEdited: "jamais modifiées",
  reads: "lit seulement",
  appSub: "une application, trois façons de l’installer",
  pc: "Votre PC",
  pcSub: "application (.exe)",
  srv: "Votre serveur",
  pi: "Votre Raspberry Pi",
  db: "Sa propre base",
  dbSub: "lieux, visages, thèmes",
  here: "Tout est calculé ici, même les visages",
  net: "Internet",
  netSub: "des données publiques et libres",
  c1: "Fonds de carte",
  c2: "Communes, parcs, pays",
  c3: "Relief des cartes",
  c4: "Modèles d’analyse",
  dl: "on télécharge",
  when1: "seulement quand",
  when2: "vous commandez un livre",
  pdf: "Le PDF du livre et le paiement",
  enc: "chiffrés (https)",
  partner: "notre partenaire",
};
const EN = {
  title: 'What stays at home, what PicAtlas downloads, what leaves',
  desc: 'Your photos stay where they are, at home. PicAtlas, installed on your PC, your server or your Raspberry Pi, reads them without ever modifying them. It downloads public data over https. Only when you order a book does anything leave, over an encrypted connection: the book PDF and the payment, to the printer, our partner.',
  homeA: 'At ', homeB: 'home', printer: 'The printer',
  photos: "Your photos",
  photosSub: "on your disk or NAS",
  stay: "stay where they are",
  neverMoved: "never moved",
  neverEdited: "never modified",
  reads: "read only",
  appSub: "one app, three ways to install it",
  pc: "Your PC",
  pcSub: "app (.exe)",
  srv: "Your server",
  pi: "Your Raspberry Pi",
  db: "Its own database",
  dbSub: "places, faces, themes",
  here: "Everything is computed here, faces included",
  net: "Internet",
  netSub: "public and open data",
  c1: "Map backgrounds",
  c2: "Communes, parks, countries",
  c3: "Map relief",
  c4: "Analysis models",
  dl: "we download",
  when1: "only when",
  when2: "you order a book",
  pdf: "The book PDF and the payment",
  enc: "encrypted (https)",
  partner: "our partner",
};
const t = computed(() => (props.lang === 'en' ? EN : FR));
</script>
<template>
  <div class="ps-wrap"><div class="ps-scroll">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1540 860" role="img" class="ps-svg" preserveAspectRatio="xMidYMid meet">
<title>{{ t.title }}</title><desc>{{ t.desc }}</desc>
<defs>
<marker id="ps-aP" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M2 2L10 6L2 10" fill="none" stroke="#f7f2e8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="ps-aB" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M2 2L10 6L2 10" fill="none" stroke="#8fb4da" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="ps-aO" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M2 2L10 6L2 10" fill="none" stroke="#ffb98f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></marker>
<g id="ps-lock"><rect x="-11" y="-3" width="22" height="17" rx="3.5" fill="#0d1016" stroke="currentColor" stroke-width="2.6"/><path d="M-6 -3V-8A6 6 0 0 1 6 -8V-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="0" cy="5.5" r="2.2" fill="currentColor"/></g>
</defs>
<rect width="1540" height="860" rx="30" fill="#0d1016"/>

<path class="ps-sk" d="M40 196L490 54L940 196V800H40Z" stroke="#f7f2e8" stroke-width="3.5" fill="#ffffff" fill-opacity=".03"/>
<text class="ps-s" x="490" y="136" text-anchor="middle" font-size="40" font-weight="300">{{ t.homeA }}<tspan font-style="italic" fill="#ffb98f">{{ t.homeB }}</tspan></text>

<rect class="ps-sk" x="80" y="260" width="210" height="450" rx="22" stroke="#f7f2e8" stroke-width="3"/>
<g class="ps-sk" stroke="#f7f2e8" stroke-width="2.8">
<g transform="rotate(-8 160 335)"><rect x="124" y="300" width="64" height="58" rx="3" fill="#0d1016"/><path d="M132 346L148 326L158 338L165 331L180 346Z"/><circle cx="168" cy="313" r="4.5"/></g>
<g transform="rotate(7 210 335)"><rect x="170" y="298" width="64" height="58" rx="3" fill="#0d1016"/><path d="M178 344L194 324L204 336L211 329L226 344Z"/><circle cx="214" cy="311" r="4.5"/></g>
<rect x="132" y="400" width="106" height="44" rx="8"/><path d="M146 422H190"/>
</g>
<circle cx="220" cy="422" r="4" fill="#ffb98f"/>
<text class="ps-s" x="185" y="500" text-anchor="middle" font-size="28">{{ t.photos }}</text>
<text class="ps-i" x="185" y="530" text-anchor="middle" font-size="16" opacity=".7">{{ t.photosSub }}</text>
<text class="ps-i" x="185" y="590" text-anchor="middle" font-size="17" font-weight="500" fill="#ffb98f">{{ t.stay }}</text>
<text class="ps-i" x="185" y="616" text-anchor="middle" font-size="16" opacity=".8">{{ t.neverMoved }}</text>
<text class="ps-i" x="185" y="640" text-anchor="middle" font-size="16" opacity=".8">{{ t.neverEdited }}</text>

<path class="ps-sk" d="M294 480H436" stroke="#f7f2e8" stroke-width="3" marker-end="url(#ps-aP)"/>
<text class="ps-s" x="366" y="458" text-anchor="middle" font-size="19" font-style="italic">{{ t.reads }}</text>

<rect class="ps-sk" x="440" y="250" width="390" height="500" rx="22" stroke="#ffb98f" stroke-width="3.5" fill="#ffb98f" fill-opacity=".07"/>
<text class="ps-s" x="635" y="306" text-anchor="middle" font-size="36" font-weight="400">Pic<tspan font-style="italic" fill="#ffb98f">Atlas</tspan></text>
<text class="ps-i" x="635" y="336" text-anchor="middle" font-size="15" opacity=".75">{{ t.appSub }}</text>
<g class="ps-sk" stroke="#f7f2e8" stroke-width="2.4">
<rect x="475" y="362" width="320" height="52" rx="14"/><rect x="475" y="428" width="320" height="52" rx="14"/><rect x="475" y="494" width="320" height="52" rx="14"/>
<rect x="492" y="376" width="30" height="21" rx="3"/><path d="M507 397V404M498 405H516"/>
<rect x="492" y="441" width="30" height="11" rx="3"/><rect x="492" y="456" width="30" height="11" rx="3"/>
<rect x="492" y="507" width="32" height="24" rx="3"/><rect x="498" y="513" width="8" height="8" rx="1"/><path d="M512 514H519M512 521H519"/>
</g>
<g class="ps-i" font-size="18" font-weight="500">
<text class="ps-i" x="544" y="385">{{ t.pc }}</text><text class="ps-i" x="544" y="450">{{ t.srv }}</text><text class="ps-i" x="544" y="516">{{ t.pi }}</text>
</g>
<g class="ps-i" font-size="14" opacity=".7">
<text class="ps-i" x="544" y="404">{{ t.pcSub }}</text><text class="ps-i" x="544" y="469">Docker</text><text class="ps-i" x="544" y="535">Home Assistant</text>
</g>
<g class="ps-sk" stroke="#f7f2e8" stroke-width="2.6"><path d="M562 600V642C562 656 606 656 606 642V600"/><ellipse cx="584" cy="600" rx="22" ry="8"/><path d="M562 621C562 634 606 634 606 621"/></g>
<text class="ps-i" x="626" y="612" font-size="18" font-weight="500">{{ t.db }}</text>
<text class="ps-i" x="626" y="636" font-size="15" opacity=".75">{{ t.dbSub }}</text>
<text class="ps-s" x="635" y="714" text-anchor="middle" font-size="19" font-style="italic" fill="#ffb98f">{{ t.here }}</text>

<g transform="translate(130 0)"><path class="ps-sk" d="M1055 60C1032 60 1016 76 1018 96C996 100 988 128 1008 142C990 156 1000 184 1026 184L1270 184C1296 184 1306 156 1286 142C1304 126 1294 98 1270 96C1270 70 1238 56 1218 74C1202 48 1162 46 1148 70C1126 52 1070 50 1055 60Z" stroke="#8fb4da" stroke-width="3.5" fill="#8fb4da" fill-opacity=".08"/></g>
<text class="ps-s" x="1281" y="132" text-anchor="middle" font-size="32" font-weight="300">{{ t.net }}</text>
<text class="ps-i" x="1281" y="162" text-anchor="middle" font-size="16" opacity=".75">{{ t.netSub }}</text>
<g class="ps-sk" stroke="#8fb4da" stroke-width="2.4"><rect x="1180" y="280" width="270" height="40" rx="20"/><rect x="1180" y="336" width="270" height="40" rx="20"/><rect x="1180" y="392" width="270" height="40" rx="20"/><rect x="1180" y="448" width="270" height="40" rx="20"/></g>
<g class="ps-i" font-size="17" text-anchor="middle"><text class="ps-i" x="1315" y="306">{{ t.c1 }}</text><text class="ps-i" x="1315" y="362">{{ t.c2 }}</text><text class="ps-i" x="1315" y="418">{{ t.c3 }}</text><text class="ps-i" x="1315" y="474">{{ t.c4 }}</text></g>
<g class="ps-sk" stroke="#8fb4da" stroke-width="3.2" marker-end="url(#ps-aB)"><path d="M1172 300H836"/><path d="M1172 356H836"/><path d="M1172 412H836"/><path d="M1172 468H836"/></g>
<g color="#8fb4da"><use href="#ps-lock" x="1060" y="296"/><use href="#ps-lock" x="1060" y="352"/><use href="#ps-lock" x="1060" y="408"/><use href="#ps-lock" x="1060" y="464"/></g>
<text class="ps-s" x="1060" y="250" text-anchor="middle" font-size="22" font-style="italic" fill="#8fb4da">{{ t.dl }}</text>


<g transform="translate(0 -56)"><rect x="832" y="680" width="404" height="48" fill="#0d1016"/>
<path class="ps-sk" d="M832 680H1236M832 728H1236" stroke="#ffb98f" stroke-width="3.5"/>
<g class="ps-sk" stroke="#ffb98f" stroke-width="3"><rect x="860" y="688" width="26" height="32" rx="3"/><path d="M866 700H880M866 708H880"/></g>
<path class="ps-sk" d="M912 704H1234" stroke="#ffb98f" stroke-width="4" marker-end="url(#ps-aO)"/>
<g transform="translate(1080 704) scale(1.2)" color="#ffb98f"><use href="#ps-lock"/></g>
<g class="ps-sk" stroke="#ffb98f" stroke-width="3"><rect x="1250" y="680" width="120" height="48" rx="8"/><path d="M1274 680V658H1346V680M1274 728V750H1346V728"/><path d="M1288 704H1336"/></g>
<text class="ps-i" x="1120" y="760" text-anchor="middle" font-size="18" font-weight="500" fill="#ffb98f">{{ t.pdf }}</text>
<text class="ps-i" x="1120" y="784" text-anchor="middle" font-size="15" opacity=".75">{{ t.enc }}</text>
<text class="ps-s" x="1310" y="800" text-anchor="middle" font-size="26"><tspan font-style="italic" fill="#ffb98f">{{ t.printer }}</tspan></text>
<text class="ps-i" x="1310" y="826" text-anchor="middle" font-size="16" opacity=".7">{{ t.partner }}</text></g>
<text class="ps-i" x="1100" y="582" text-anchor="middle" font-size="16" fill="#ffb98f">{{ t.when1 }}</text><text class="ps-i" x="1100" y="604" text-anchor="middle" font-size="16" fill="#ffb98f">{{ t.when2 }}</text>
</svg>

  </div></div>
</template>
<style>
.ps-wrap{margin:32px 0 8px}
.ps-scroll{overflow-x:auto;border-radius:20px;background:#0d1016}
.ps-svg{display:block;width:100%;min-width:900px;height:auto}
.ps-s{font-family:var(--serif);fill:#f7f2e8}
.ps-i{font-family:var(--sans);fill:#f7f2e8}
.ps-sk{fill:none;stroke-linecap:round;stroke-linejoin:round}
</style>
