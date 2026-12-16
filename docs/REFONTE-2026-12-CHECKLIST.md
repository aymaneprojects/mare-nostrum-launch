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

## Méthode (relancée le 15 déc. au soir : « tout refaire de A à Z »)

- [x] Relevé des grands sites (captures + mesures) → `docs/REFONTE-2026-12-REFERENCES.md`.
- [x] Boîte à outils commune (`src/index.css`, bloc « Refonte déc. 2026 — boîte à outils ») :
      `.mn-cadre` `.mn-section` `.mn-titre-heros` `.mn-titre-section` `.mn-ton-2` `.mn-chapo`
      `.mn-annonce` `.mn-fond-heros` + `.mn-faisceau` `.mn-entree` `.mn-bento` `.mn-spot`
      `.mn-panneau` `.mn-bord-vivant` `.mn-fleche-ronde` `.mn-chiffre` `.mn-grille-filets`
      `.mn-fondu-bas` `.mn-zone-claire` ; attributs `data-r` (apparition) et `data-compte` (compteur).
- [x] Boutons mesurés : 36 / 44 / 52 px, coins 8 px, variante `verre`.
- [x] Composants communs refaits : PageHero, FAQSection, TestimonialCard, ImpactStats, PainPoints, Footer.

## Étape 1 — Fondations

- [x] Police Ubuntu auto-hébergée (`@fontsource/ubuntu`), plus de Google Fonts.
- [x] Thème sombre global par les jetons (`src/index.css` `:root`).
- [x] Zones sombres historiques gardent leurs jetons (`.mn-zone-sombre`).
- [x] En-tête : verre sombre, logo sur pastille ivoire.
- [x] Pied de page sombre.
- [x] Fondu entre pages (`.mn-page`), apparition au défilement (`useFadeIn`).
- [ ] Menu mobile, barre du bas (BottomNav), chatbot, bannière cookies, popup : vérifiés en sombre.

## Étape 2 — Accueil

- [x] Accueil refait de zéro : héros à faisceaux + carte, bandeau de preuves à compteurs, bento à flèches rondes, diagnostic à filets, chiffres géants, photo qui s'ouvre, mur de témoignages, partenaires, FAQ en deux colonnes, appel final.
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

## Relectures par spécialité (16 déc.)

- [x] Direction artistique (comparaison Vercel / Linear / Stripe / Raycast) : un seul bouton principal turquoise,
      rythme vertical resserré, logo pour fond sombre (`src/assets/logo-sur-sombre.png`), pied de page raccourci,
      photos dans les héros (`PageHero` prop `visuel`, `HeroPhoto`), /diagnostic et /offre-ia remplis.
- [x] Mobile : menu plein écran, bannière cookies compacte (texte complet gardé), pagination du blog en fenêtre,
      zones de clic 44 px, textes ≥ 14 px dans la barre du bas et le pied.
- [x] Accessibilité : /iter avec h1 et main, cases RGPD nommées, champs avec label, quiz au clavier, erreurs du contact.
- [x] Textes visibles comparés page par page à l'ancien site (script `textes-visibles.py`) : identiques.
- [x] Vitesse mesurée en local (téléphone lent simulé) : premier affichage comparable à l'ancien site.
- [ ] À valider par Aymane : traduction de la page 404 (en anglais), surtitres jamais affichés, titre doublé des fiches formation.
- [ ] Mise en ligne : seulement après validation d'Aymane.

## Matin du 16 déc. (rappel de 5h30)

- [x] Relevé titres / images sur Vercel, Linear, Stripe, Cursor (Awwwards bloque les robots) → REFERENCES §8.
- [x] Photos d'arrière-plan atténuées (`FondPhoto.tsx`, prop `fond` de `PageHero`) : 1 à 3 par page, photos du site.
- [x] Niteo intégré au site : /niteo, /niteo/reservation, /niteo/evaluation ; niteo.marenostrum.tech redirige
      (chemins et paramètres gardés, dont session_id de Stripe). À faire côté Supabase : `create-niteo-checkout`
      return_url → www…/niteo/reservation (la redirection couvre en attendant).
- [x] Thème clair + bascule (en-tête, menu mobile), choix mémorisé (`mn-theme`), anti-flash dans index.html,
      jeton `--mn-voile` pour les voiles translucides dans les deux thèmes.
- [x] Aucun texte qui monte ; textes visibles identiques (comparés à la version du matin et à l'ancien Niteo).
