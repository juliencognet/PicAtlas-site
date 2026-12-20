# Publier le site PicAtlas

> Ce document décrit l'édition et la publication du site web. Pour la présentation de PicAtlas, voir le [README principal](README.md).

## Mettre le site en ligne

1. Envoyer les modifications du site sur la branche `main` :

   ```powershell
   git add .
   git commit -m "Mettre à jour le site"
   git push
   ```

   Vérifier les fichiers avec `git status` avant de les ajouter.

   Si le gestionnaire d'identifiants affiche `AggregateException`, utiliser cette commande à la place de `git push` :

   ```powershell
   Remove-Item Env:GIT_ASKPASS -ErrorAction SilentlyContinue
   Remove-Item Env:SSH_ASKPASS -ErrorAction SilentlyContinue
   $env:GIT_TERMINAL_PROMPT = '1'
   git -c credential.helper= -c core.askPass= push
   ```

   Saisir son nom d'utilisateur GitHub, puis son fine-grained token à la place du mot de passe. Le token doit autoriser ce dépôt avec la permission **Code / Contents: Read and write**. Ne jamais le partager ni l'ajouter au dépôt.

2. Dans [Settings → Pages](https://github.com/juliencognet/PicAtlas-site/settings/pages), sélectionner **GitHub Actions** comme source. Cette configuration n'est nécessaire qu'une fois.
3. Dans [Actions](https://github.com/juliencognet/PicAtlas-site/actions), attendre la fin de **Publier le site**. L'action se lance à chaque push sur `main` ; elle peut aussi être lancée manuellement avec **Run workflow**.
4. Consulter le site : https://juliencognet.github.io/PicAtlas-site/

Pour construire le site localement avec Node.js et npm :

```powershell
npm ci
$env:BASE_PATH = '/PicAtlas-site/'
npm run build:ci
```

Le résultat se trouve dans `.vitepress/dist`. La commande `npm run build` régénère aussi les ressources à partir du dépôt PicAtlas voisin ; `build:ci` utilise les ressources déjà présentes dans ce dépôt. La préparation s'arrête si une photo source ou une capture attendue manque, y compris pour les images déjà publiées. Pour retirer volontairement une image, retirer aussi son entrée du manifeste `.vitepress/theme/data/images.json`. Les deux constructions vérifient le manifeste et les fichiers d'image.

## Publier les binaires

Le site télécharge les fichiers depuis une release du dépôt **PicAtlas-site**, et non depuis GitHub Pages.

1. Ouvrir [Releases → Nouvelle release](https://github.com/juliencognet/PicAtlas-site/releases/new).
2. Créer un tag correspondant à la version indiquée dans `.vitepress/theme/data/download.json`, précédée de `v` : par exemple `v0.2.2`.
3. Ajouter un titre et une description, puis joindre les binaires dans **Attach binaries**.
4. Attendre la fin des transferts et cliquer sur **Publish release**.
5. Tester les liens de la page Télécharger. Chaque fichier doit porter exactement le nom indiqué dans `.vitepress/theme/data/manifest.json` et correspondre à sa taille et son empreinte SHA-256. Un fichier manquant produit un lien invalide.

Pour une nouvelle version, mettre à jour `download.json` et `manifest.json` avec la même version et les informations des nouveaux binaires, envoyer ces changements sur `main`, puis publier les fichiers dans la release correspondante. L'action construit les liens vers cette release automatiquement.

Une release et ses fichiers peuvent être modifiés ou supprimés dans GitHub ; les liens concernés cesseront alors de fonctionner. Les copies déjà téléchargées ne peuvent pas être récupérées.
