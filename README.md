# Velvet Escapes — site déployé (velvet-escapes.com)

Snapshot du dossier `public_html/` tel qu'il est servi sur Hostinger (2026-08-17).

## Stack
- React 19 + React Router, buildé avec Vite (build de dev : `jsxDEV`, non minifié) ; Tailwind CSS
- SPA statique, aucun backend : contact via WhatsApp (`wa.me`), routing via `.htaccess`
- Hébergement Hostinger mutualisé + CDN hcdn (assets `/assets/*.js|css` en cache immutable 1 an, `index.html` en no-cache)

> Le code source (`src/*.jsx`) n'est pas sur le serveur : ce dépôt contient le **build**. Les modifications (partenaires du footer, liens) sont faites directement dans `assets/index-*.js`.

## Contenu
- `index.html` — point d'entrée, référence le bundle actif (`assets/index-b81f42d1.js`, `assets/index-C5Qx5jDu.css`)
- `assets/` — bundle JS + CSS actif uniquement (les anciens builds accumulés sur le serveur sont ignorés via `.gitignore`)
- `public_html/` — images, logos partenaires (`opium-logo.png`, `villamor-logo.jpg`, `liberty-logo.jpg`, `svakom_logo.jpg`, `sdc-logo.png`), vidéos (`cap.mp4`, `.MOV`), photos `appart/`
- `video page d'acceuil.mp4` — vidéo hero de la home
- `favicon*`, `apple-touch-icon.png`, `icons.svg`
- `.htaccess` — rewrite SPA + règles de cache
- `index.php`, `style.css`, `*.jpg` à la racine — restes de l'ancien site statique, non utilisés par l'app React

Non versionné : `0702 (1).mp4` et `cap.mp4` à la racine (doublons non référencés par le bundle, ~95 Mo).

## Déployer une modification
1. Éditer `assets/index-b81f42d1.js` (ou re-builder depuis la source).
2. **Publier le JS sous un nouveau nom** (ex. `index-b81f42d2.js`) — le CDN cache les assets 1 an, un nom déjà servi ne sera jamais rafraîchi.
3. Mettre à jour la balise `<script>` dans `index.html`.
4. Envoyer sur Hostinger : `ssh -p 65002 u191940270@147.93.54.98`, dossier `domains/velvet-escapes.com/public_html/`.
