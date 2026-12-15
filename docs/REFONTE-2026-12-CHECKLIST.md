# Refonte du site — checklist (décembre 2026)

Direction choisie par Aymane : **B, façon OpenAI / Vercel** (site sombre, halo
turquoise, cartes « bento »), police **Ubuntu** (la plus proche du logo).
Branche de travail : `refonte/etape-1-2`. Ancien site archivé : branche
`archive/ancien-site-2026-12-15` + `/root/sauvegardes-site/ancien-site-www-2026-12-15.tar.gz`.

## Règles qui ne bougent pas

- [ ] Aucun texte visible modifié (`python3 .claude/skills/verifier-contenu/scripts/verifier-contenu.py` → 0).
- [ ] Couleurs de marque seulement (nuit, turquoise, ivoire, ocre, encre) via les jetons.
- [ ] Logos inchangés (logo du site sur pastille ivoire en en-tête, version blanche en pied de page).
- [ ] Pages juridiques (CGV, CGU, mentions, confidentialité, RSE) jamais écrites : le thème passe par le CSS.
- [ ] Rien n'est mis en ligne sans validation d'Aymane.

## Étape 1 — Fondations

- [x] Police Ubuntu auto-hébergée (`@fontsource/ubuntu`), plus de Google Fonts.
- [x] Thème sombre global par les jetons (`src/index.css` `:root`).
- [x] Zones sombres historiques gardent leurs jetons (`.mn-zone-sombre`).
- [x] En-tête : verre sombre, logo sur pastille ivoire.
- [x] Pied de page sombre.
- [x] Fondu entre pages (`.mn-page`), apparition au défilement (`useFadeIn`).
- [ ] Menu mobile, barre du bas (BottomNav), chatbot, bannière cookies, popup : vérifiés en sombre.

## Étape 2 — Accueil

- [x] Héros grand titre, 2e ligne turquoise, surtitre en pastille.
- [x] Services en grille bento, nouvelles icônes (lucide), photo sur la grande carte.
- [x] Ordre : héros → preuves → services → diagnostic → résultats → qui sommes-nous → témoignages → partenaires → FAQ → appel final.
- [x] Logos partenaires sur tuiles ivoire.

## Étape 3 — Pages offres

- [ ] Expertise, Croissance, Offre IA, Agent IA marketing, Initiation IA, Enjeux IA, Utiliser l'IA,
      Mastermind digital, Mastermind néo-entrepreneurs, Diagnostic, écoles/*, entrepreneurs/*.

## Étape 4 — Éducation et Niteo

- [ ] Education, Niteo Toulouse, Candidature, Évaluation, Réservation, Livre entrepreneuriat.

## Étape 5 — Club, Mag, Blog

- [ ] Club (offres, tableau comparatif, carte « Recommandé »), Bienvenue Club, Blog, article, mag/*, Newsletter, Désinscription.

## Étape 6 — Pages restantes et contrôle final

- [ ] À propos, Équipe, Carte contact, Contact, Partenaires, 404, Live, Roue, Kit.
- [ ] Pages juridiques relues en sombre (lisibles sans les modifier).
- [ ] Nettoyage du code (classes mortes, imports inutiles, pictos PNG plus utilisés).
- [ ] Vitesse mesurée (Lighthouse mobile et ordinateur) avant / après.
- [ ] Toutes les pages capturées en 1440 et 390 de large, sans débordement.
- [ ] `npm run lint` et `npm run build` au vert.
- [ ] `DESIGN-SYSTEM.md` mis à jour (sombre, Ubuntu, bento).
