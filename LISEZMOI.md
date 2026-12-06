# Speak Up – mode d'emploi

## Contenu du dossier
- `index.html` : le moteur (écrans, exercices, répétition espacée, suivi). Pas besoin d'y toucher pour ajouter des leçons.
- `content/courses.json` : la liste des langues et des étapes. Une étape marquée `"soon": true` s'affiche comme « bientôt ».
- `content/en/*.json` et `content/es/*.json` : le contenu de l'anglais et de l'espagnol (tests de placement, grammaire, missions, vocabulaire, tests finaux).
- `manifest.webmanifest`, `sw.js`, `icons/` : ce qui rend l'appli installable et utilisable hors connexion.

## Mettre en ligne (GitHub Pages, gratuit)
1. Crée un compte sur github.com, puis un dépôt public (ex. `speak-up`).
2. « Add file » → « Upload files » : glisse **le contenu** du dossier `speak-up` (index.html, content, icons…), puis « Commit changes ».
3. Settings → Pages → Branch : `main`, dossier `/ (root)` → Save.
4. Une à deux minutes plus tard, l'adresse s'affiche (du type `https://ton-pseudo.github.io/speak-up/`).

## Installer sur Android
1. Ouvre l'adresse dans **Chrome** sur le téléphone.
2. Menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
3. L'icône Speak Up apparaît : l'appli s'ouvre en plein écran et marche hors connexion après la première ouverture.
4. Si les voix ne parlent pas : Paramètres Android → Système → Langues → Synthèse vocale → moteur Google, et télécharger la voix anglaise.

## Mettre à jour
Remplace les fichiers sur GitHub, puis augmente `VERSION` dans `sw.js` (ex. `speakup-v1.0.1`). La progression de l'élève n'est pas touchée : elle est stockée sur le téléphone.

## Ajouter du contenu
- Une leçon = un objet dans un fichier `content/...json` avec un `id` unique.
- Grammaire : `kind: "grammar"`, `explain` (paragraphes ; `**gras**`, `*anglais cliquable*`), `examples`, `ex` (exercices `mcq`, `input`, `order`, `listen`, `read`).
- Vocabulaire : `kind: "vocab"`, `words` = `[anglais, français, émoji, exemple, traduction]`.
- Nouveau fichier : l'ajouter dans `files` de l'étape dans `courses.json` **et** dans la liste `FILES` de `sw.js`.

## Sauvegarde
La progression est dans le navigateur du téléphone. Réglages → « Exporter ma progression » pour en garder une copie.
