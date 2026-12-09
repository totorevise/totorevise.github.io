# Mettre « Ma bibliothèque de cours » en ligne (gratuit)

Ce dossier est le site complet. Il ne contient AUCUN cours : chaque visiteur ajoute ses propres PDF,
qui restent dans son navigateur.

## Avant de publier : 2 choses à compléter
1. Ouvre `mentions-legales.html` et remplace ce qui est surligné en jaune (`[date de mise en ligne]`,
   `[ton adresse e-mail de contact]`). Supprime ensuite la classe `todo` si tu veux enlever le surlignage.
2. Si tu veux rester anonyme, ton identité doit être connue de l'hébergeur (c'est le cas sur GitHub :
   ton compte). Sinon, écris ton nom dans le bloc « Éditeur ».

## Option 1 — GitHub Pages (recommandé)
1. Crée un compte sur https://github.com puis un nouveau dépôt public (ex. `revisions`).
2. « Add file » → « Upload files » → glisse TOUT le contenu de ce dossier (pas le dossier lui-même) → « Commit changes ».
3. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)` → Save.
4. Après 1 à 2 minutes, ton site est sur `https://TON-PSEUDO.github.io/revisions/`.

## Option 2 — Netlify (encore plus simple)
1. Va sur https://app.netlify.com/drop et glisse ce dossier. C'est en ligne.
2. Crée un compte pour garder le site, puis remplace le bloc « Hébergeur » des mentions légales
   par celui de Netlify.

## Après la mise en ligne
- **Aperçu de partage** (WhatsApp, Insta…) : dans `index.html`, remplace `content="icons/og.png"` par
  l'adresse complète, ex. `content="https://TON-PSEUDO.github.io/revisions/icons/og.png"`.
- **Installer comme une appli** : sur iPhone, Safari → Partager → « Sur l'écran d'accueil ».
  Sur Android/Chrome : menu ⋮ → « Installer l'application ». Elle marche ensuite sans Internet.
- **Mise à jour** : quand tu remplaces des fichiers, change `revisions-v1` en `revisions-v2` dans `sw.js`
  pour que les visiteurs reçoivent la nouvelle version.
- **Nom de domaine** (facultatif, ~10 €/an) : achète-le chez un registrar puis relie-le dans
  Settings → Pages → Custom domain.

## Ce qu'il y a dedans
- `index.html` : l'appli (Toto, fiches, QCM, cartes, planning, sauvegarde) — tout tourne dans le navigateur
- `mentions-legales.html` : mentions légales + confidentialité
- `manifest.webmanifest`, `sw.js`, `icons/` : version installable et hors ligne
- `lib/` : PDF.js (lecture des PDF), `fonts/` : polices Inter et Archivo (licence OFL, fichiers inclus)
