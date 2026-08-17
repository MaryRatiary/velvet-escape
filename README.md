# Velvet Escapes — velvet-escapes.com

Site vitrine (voyages premium Europe / Brésil). SPA React, aucun backend.

## Stack
- **React 19** + **React Router 7** (`react-router-dom`)
- **Vite 7** (`@vitejs/plugin-react`)
- **Tailwind CSS 4** (`@tailwindcss/vite`) + utilitaires maison dans `src/index.css` (`.eyebrow`, `.label-caps`, `.btn-*`, `.reveal`, animations)
- Polices Google : Marcellus (titres), Archivo (labels), Lato (texte)
- Contact : WhatsApp (`wa.me`) et e-mail, via `src/lib/contact.js` et `<ContactModal />`
- Hébergement : Hostinger mutualisé (statique) + CDN

## Structure
```
index.html                 point d'entrée Vite
public/                    servi tel quel (chemins /public_html/... conservés)
  public_html/             photos, logos partenaires, vidéos
  video page d'acceuil.mp4 vidéo hero de la home
  favicon*, .htaccess      rewrite SPA + règles de cache
src/
  main.jsx                 montage React (BrowserRouter)
  App.jsx                  header, menu, sélecteur de langue (fr/pt/en), routes, SEO
  index.css                Tailwind + styles maison
  components/
    DestinationPage.jsx    gabarit commun des pages destination
    Footer.jsx             footer + partenaires (Opium, Villamor, Liberty, SVAKOM, SDC)
    ContactModal.jsx       modale de contact (WhatsApp / e-mail)
  pages/
    Home.jsx, NextTrip.jsx (/carnaval-2027)
    VillamorPrime.jsx, AlterDoChao.jsx, BalnearioCamboriu.jsx, CapDAgde.jsx  (données + <DestinationPage />)
  hooks/useReveal.js       apparition au scroll (IntersectionObserver)
  lib/contact.js           numéro WhatsApp, e-mail, openContact()
```

## Développer
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/
npm run preview
```

## Déployer sur Hostinger
1. `npm run build`
2. Envoyer le contenu de `dist/` dans `domains/velvet-escapes.com/public_html/` (SSH port 65002, user `u191940270`), en conservant `.htaccess` et les médias de `public/`.
3. Vite génère un nouveau hash pour `assets/index-*.js|css` à chaque build → le CDN (cache immutable 1 an) sert la nouvelle version dès que `index.html` (no-cache) est remplacé. Ne jamais réutiliser un nom d'asset déjà servi.

## Note sur l'origine du code
Le code source original n'était pas disponible : ce projet a été **reconstruit le 2026-08-17 à partir du bundle de développement déployé** (non minifié, avec noms de fichiers). Le rendu du build est identique au site en ligne (DOM vérifié page par page). Les noms des composants, fichiers, données et props sont fidèles ; les variables locales ont été renommées de façon lisible (les noms exacts d'origine ne sont pas récupérables).
