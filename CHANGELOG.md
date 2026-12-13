# Changelog

## 0.2.0 (13/12/2026)

### Ajouts

- Version anglaise du site sur `/en/` : sections, FAQ et métadonnées traduites, liens `hreflang` (fr, en, x-default), sitemap avec les deux pages.
- Sélecteur FR / EN dans la navigation.
- Accueil servi en anglais aux navigateurs dont la première langue est l'anglais (Edge Function `langue.js`). Le choix FR / EN est mémorisé par un cookie et prime sur la langue du navigateur. Les robots sans langue reçoivent le français.

### Modifications

- FAQ révisée en français et en anglais : profil full stack (question 02), SOAP vu en formation (question 03), identité visuelle (question 05).
- Retrait des accès à l'espace enseignant (navigation, pied de page, menu des projets, fenêtre de connexion). Le back reste en place, sans lien depuis le site.

### Maintenance

- Dépendances : `netlify-cli` 27.29, `@netlify/blobs` 10.7.13, `vite` 8 (serveur de dev). Aucune faille sur les dépendances de production.

## 0.1.0

- Première version : accueil, projets en scènes animées, FAQ, espace enseignant protégé pour les fiches réflexives.
