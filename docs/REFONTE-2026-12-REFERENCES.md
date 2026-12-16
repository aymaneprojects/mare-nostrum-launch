# Refonte — ce qu'on reprend des grands sites (relevé du 15 déc. 2026)

Captures prises sur vercel.com, linear.app, raycast.com, stripe.com, supabase.com,
cursor.com, anthropic.com (openai.com bloque les robots). Mesures relevées dans le
navigateur (taille, graisse, interlettrage, arrondis, hauteurs de boutons).

## 1. Barre de navigation

| Site | Hauteur | Liens | Bouton principal |
|---|---|---|---|
| Linear | 64 px, bandeau plein | 13 px, gris | 32 px, clair, arrondi complet |
| Raycast | barre **flottante** encadrée, coins 12 px | 13 px, gris | 36 px, clair, coins 8 px |
| Vercel | 64 px, filet bas | 14 px | 32 px, coins 6 px, noir |

**Pour nous** : barre flottante façon Raycast (verre sombre, filet ivoire 10 %),
liens 14 px gris clair qui s'éclairent au survol, un bouton secondaire discret +
un bouton principal ivoire 36 px, coins 8 px. Elle se resserre en défilant.

## 2. Héros

- Titre **aligné à gauche** (Linear, Vercel, Supabase, Stripe) ou centré sur un
  fond spectaculaire (Raycast). Taille 44–64 px, interlettrage serré (−1 à −4 %),
  interligne 1,0–1,1.
- **Titre en deux tons** : la première phrase en blanc, la suite en gris ou en
  couleur (Linear « Build on a shared foundation. *Structured context…* »,
  Supabase « Build in a weekend / *Scale to millions* » en vert).
- **Pastille d'annonce** au-dessus du titre (Vercel « New · … Read the report › »,
  Linear « New · Workbench → »).
- Deux boutons : principal plein et clair, secondaire translucide. 40–48 px.
- **Fond spectaculaire** : faisceaux lumineux en diagonale (Raycast), dégradé
  aurore (Stripe), grille de points (Supabase). Pour nous : faisceaux et halo
  **turquoise** sur nuit, grille fine.
- **Mur de logos** juste sous le héros, monochromes (Linear, Vercel, Stripe, Cursor).

## 3. Titres de section

- Alignés à gauche, 32–56 px, graisse 500–600 (Linear 32/590, Vercel 56/450).
- Même jeu à deux tons : phrase forte + suite atténuée.
- Pas de surtitre en capitales espacées (sauf Raycast, très petit et coloré).

## 4. Cartes et grilles

- **Grandes cartes encadrées** avec un visuel dedans, légende en bas :
  « **Titre.** description » (gras puis gris) + **bouton rond à flèche** en bas
  à droite (Linear).
- **Filets de grille visibles** entre les cartes (Vercel, Linear, Supabase).
- Bento asymétrique : une grande carte + des petites (Supabase, Vercel).
- Survol : le filet s'éclaire, la flèche glisse, halo qui suit la souris.

## 5. Preuves

- **Chiffres géants** en dégradé, légende courte dessous, en rangée (Stripe).
- **Mur de témoignages** en colonnes décalées, qui s'efface en bas (Supabase).
- **Étude de cas** en grande carte colorée avec citation (Supabase, Stripe).

## 6. Boutons (mesurés)

| Site | Hauteur | Coins | Taille | Graisse |
|---|---|---|---|---|
| Stripe | 40 / 48 | 4 px | 14 / 16 | 400 |
| Raycast | 36 | 8 px | 14 | 500 |
| Linear | 32 / 40 | arrondi complet | 13 / 15 | 510 |
| Vercel | 32 | 6 px | 14 | 500 |

**Pour nous** (règle du propriétaire : pas de pilule) : 36 px (petit), 44 px
(normal), 52 px (héros) ; coins 8 px ; 15 px ; graisse 500. Principal ivoire
plein, secondaire verre translucide, accent turquoise. Flèche qui glisse au survol,
léger enfoncement au clic.

## 7. Effets retenus

1. Faisceaux lumineux et halo turquoise animés derrière le héros.
2. Apparition au défilement : fondu + montée, **en cascade** pour les grilles.
3. Titre du héros qui apparaît mot par mot.
4. Halo qui suit la souris dans les cartes (« spotlight »).
5. Bordure dégradée animée sur la carte mise en avant.
6. Compteurs qui défilent jusqu'au chiffre.
7. Bandeau de logos en défilement continu.
8. Défilement doux (Lenis), fondu entre les pages.
9. Barre de navigation qui se resserre au défilement.
Tous coupés quand l'utilisateur demande moins de mouvement.

## 8. Matin du 16 déc. — Awwwards (Vercel)

**Source.** `awwwards.com/websites/vercel/` répond 403 à un navigateur automatisé
(même avec un User-Agent normal) : la liste n'a pas pu être relevée. Repli : sites
de la même famille mesurés en direct (Playwright, 1440 et 390) : Vercel, Linear,
Stripe, Cursor. Raycast, Resend, Railway et Supabase ont fait planter la capture
(Supabase : héros seul). Captures : `/tmp/claude-0/s/833207741150/scratchpad/awwwards/<site>-1440-hero.png`,
`-1440-s1.png`, `-1440-s2.png`, `<site>-390-hero.png`. Mesures : `awwwards/m.json`.
Constat utile : Vercel (fond 250/250/250), Stripe et Cursor sont aujourd'hui en
clair ; seul Linear est sombre. Ce sont donc des références pour la **version claire**.

### Héros (mesuré, 1440)

| Site | Alignement | Haut du titre | Taille / interligne | Largeur | Image |
|---|---|---|---|---|---|
| Vercel | gauche, x 24 | 328 px (36 % de 900) | 64 / 64, graisse 400, -3,84 px | 444 px (court : 2 lignes de ~14 car.) | forme centrale 1080x720, texte court à droite en 3 lignes, logos en bas ; aucune photo |
| Linear | gauche, x 78 | 297 px (33 %) | 44 / 44, graisse 590 | 1282 px conteneur, ~28 car. par ligne (2 lignes) | capture produit **dessous, pleine largeur du conteneur**, coupée par le bas de l'écran ; aucune image derrière |
| Stripe | gauche, x 208 | 277 px (31 %) | 40 / 46, graisse 300 | 1024 px (~51 car. par ligne), 4 lignes | ruban dégradé **à droite, en fond opaque** (100 %), le texte passe par-dessus ; bandeau de logos collé dessous |
| Cursor | centré | 381 px (42 %) | 36 / 54 | 265 px | image produit en dessous |

Regroupé : titre **à gauche** (3 sur 4), à 31-36 % de la hauteur, pas au centre
vertical ; 40-64 px ; titre court, 2 à 4 lignes ; une ligne de boutons à 24-32 px
sous le titre ; bandeau de logos juste sous le pli. Aucune photo derrière le titre ;
le visuel est un objet net (capture, forme), jamais une photo atténuée.

### Sections (mesuré)

- Titre de section **à gauche** chez Vercel (x 24, 56 px, 666 px de large), Linear
  (x 78, 32 px, 2 lignes : phrase claire + phrase grise), Stripe (x 104, 32 px, ~700 px) ;
  centré seulement pour une phrase d'ancrage (Stripe 56 px, Cursor 36 px).
- Titre **au-dessus** du contenu chez Linear, Stripe, Cursor ; **à côté** chez Vercel
  (texte et liste de 3-4 entrées en colonne étroite à droite, x 1060-1083).
- Titre en deux tons : première phrase en pleine couleur, seconde en gris (Linear,
  Vercel « Notion powers millions of agent... », Stripe hero).
- Images : dans des cartes à bord fin et coins arrondis (Linear : 4 cartes de
  288 px, flèches entre elles), captures produit larges, jamais de photo plein cadre.
- Rythme : Linear **128 px haut et bas** (écart visible entre deux titres ≈ 256 px) ;
  Cursor 112 / 67 px ; hauteurs de section 500 à 1100 px, séparées par un filet 1 px.
- Ligne de légende en monospace petites capitales avant les logos (Linear) : à ne
  PAS copier (le propriétaire refuse les petits titres inutiles).

### 8 règles pour nos pages

1. Titre du héros **à gauche**, haut du titre vers 33 % de la hauteur d'écran, 2 à
   4 lignes. Suivent : Vercel, Linear, Stripe.
2. Taille du héros 44-64 px, interligne 1,0-1,15, graisse 400-590, tracking négatif
   (-0,01 à -0,06 em) ; largeur utile ~14-28 car. par ligne pour un titre court, ≤ 50 car.
   pour un titre long. Vercel, Linear, Stripe.
3. Boutons à 24-32 px sous le titre, un principal plein + un secondaire contour ;
   rien d'autre entre titre et boutons. Vercel, Linear, Stripe.
4. Visuel du héros = objet net (capture, carte, forme) **dessous en pleine largeur
   du conteneur**, coupé par le bas du pli, ou **à droite** ; pas de photo derrière
   le titre. Linear, Vercel, Stripe. Si fond photo : 15-25 % d'opacité sous un
   dégradé vers le fond, hors de la zone du texte (extrapolé, aucun de ces sites ne
   le fait : à tester avant de généraliser).
5. Titre de section **à gauche**, 32 px (grand moment : 56 px), 2 lignes max, deux
   tons (phrase pleine + phrase en gris). Centré réservé à une phrase d'ancrage.
   Linear, Vercel, Stripe.
6. Grandes sections : titre **au-dessus** du contenu ; quand le contenu est une
   liste de 3-4 entrées, colonne étroite à droite (2 colonnes titre | liste) comme
   Vercel. Linear, Stripe, Cursor / Vercel.
7. Images en cartes : bord 1 px, coins 8-16 px, sans ombre forte, ratio large 16:9
   ou 3:2 ; jamais d'image pleine largeur de page hors héros. Linear, Stripe, Cursor.
8. Rythme vertical : **128 px** haut et bas par section (64 px en 390), filet 1 px
   entre sections, bandeau de logos collé sous le héros, aucune étiquette en
   petites capitales. Linear (128), Cursor (112), Stripe.
