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
