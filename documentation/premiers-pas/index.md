---
title: Premiers pas
---

# Premiers pas

Cette page vous accompagne de l’installation à votre premier carnet de voyage. Comptez **5 minutes de réglages**, puis le temps de lecture de vos photos (de quelques minutes pour quelques milliers de photos à plusieurs heures pour une très grande photothèque : vous pouvez consulter les premiers carnets pendant ce temps).

## Avant de commencer

- PicAtlas est installé : [Windows](/documentation/installer/windows/), [Linux](/documentation/installer/linux/), [Docker](/documentation/installer/docker/) ou [Home Assistant](/documentation/installer/home-assistant/).
- Vous savez où sont vos photos (un dossier du PC, un disque externe, un NAS).
- **Vos photos ne sont jamais déplacées ni supprimées.** PicAtlas les lit là où elles sont.

## 1. Bienvenue : la langue et le logo

Au premier lancement, PicAtlas affiche son écran de bienvenue. Choisissez votre **langue** en haut (français ou anglais), puis cliquez sur **Transformer mes photos en carnets de voyage**.

## 2. Vos photos

Cliquez sur **Nouvelle source** et choisissez le **dossier qui contient vos photos** (ses sous-dossiers sont lus aussi). Donnez-lui un nom si vous le souhaitez, puis enregistrez : **la lecture commence aussitôt**, une barre montre l’avancement.

- Sur **Windows**, vous parcourez vos disques ; un partage réseau se désigne par sa lettre (`Z:\`) ou son adresse (`\\nas\photos`).
- En **Docker**, choisissez `/photos` ; sur **Home Assistant**, un dossier sous `/media/…`.
- Ne vous inquiétez pas des dossiers de miniatures ou de sauvegarde de logiciels (`@eaDir`, `.picasaoriginals`…) : PicAtlas les ignore.

Vous pouvez aussi choisir ici **l’analyse des thèmes** (reconnaître « plage », « randonnée », « repas »…) et **la reconnaissance des visages**. Les deux sont facultatives et demandent de télécharger un modèle une fois ; elles tournent en arrière-plan, sans bloquer le reste. Voir [Espace disque](/documentation/installer/espace-disque/) pour ce qu’elles occupent.

## 3. Vos lieux habituels

PicAtlas repère les voyages en cherchant les photos prises **loin de chez vous**. Il a donc besoin de savoir où vous habitez.

- Pendant la lecture, il vous propose des lieux d’après vos photos (ceux où vous en avez le plus pris). Cliquez sur celui qui est **votre domicile** et choisissez le type **Chez moi** : c’est **obligatoire**.
- Vous pouvez aussi ajouter la maison de vos parents (**Famille et amis**), votre lieu de travail (**Travail**), ou un lieu à **ne pas montrer**.
- Ces lieux restent privés : ils ne sont jamais publiés.

Détails : [Régler vos lieux habituels](/documentation/guides/lieux/).

## 4. Le découpage

Le dernier écran propose les réglages de détection des voyages. **Les valeurs par défaut conviennent à presque tout le monde** : gardez-les, vous pourrez les ajuster plus tard (menu ☰ › Configuration › Détection des voyages), avec un aperçu de ce que cela changerait.

Cliquez sur **Voir mes carnets**.

## 5. Vos premiers carnets

PicAtlas calcule les voyages et les étapes, et l’**accueil** s’ouvre. Une barre d’avancement en haut suit quatre jalons : **Photos**, **Carnets**, **Thèmes**, **Personnes**. Vous pouvez déjà :

- ouvrir **Explorer › Voyages** : le globe et vos voyages ;
- cliquer sur un voyage, puis sur une étape, pour voir les photos et la carte ensemble ;
- lancer le **diaporama** (Espace).

Le didacticiel de l’accueil montre les écrans un par un ; il se rouvre à tout moment par le menu ☰.

## Et ensuite ?

- [Nommer les personnes](/documentation/guides/personnes/) et regrouper vos proches en cercles ;
- [Faire un livre](/documentation/guides/livre/) à partir d’un voyage ;
- [Sauvegarder](/documentation/guides/sauvegarde/) votre travail ;
- les [raccourcis clavier](/documentation/reference/raccourcis/).

Un problème ? [Dépannage](/documentation/depannage/).
