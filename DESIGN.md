---
name: Fune Info Africa
description: Assistance funéraire internationale, accueil sobre et chaleureux
colors:
  brand: "#bb2282"
  brand-deep: "#8e165f"
  brand-soft: "#c075ae"
  plum: "#8a1e80"
  join: "#652681"
  news: "#efddeb"
  navy: "#071e2e"
  navy-alt: "#0b273a"
  ink: "#0f1415"
  ink-secondary: "#3e4e5a"
  ink-muted: "#667080"
  canvas: "#fffdfe"
  surface: "#ffffff"
  line-strong: "#c8ced3"
  line-soft: "#e8e8ec"
  danger-soft: "#ff9aa5"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.125rem, 1.42rem + 3.01vw, 5rem)"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.7vw, 2.625rem)"
    lineHeight: 1.2
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.5625rem, 1.3rem + 0.8vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.5
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: "1rem"
rounded:
  sm: "0.25rem"
  md: "1rem"
  tab: "1.25rem"
  pill: "9999px"
spacing:
  fi-16: "1rem"
  fi-24: "1.5rem"
  fi-40: "2.5rem"
  fi-64: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.brand-deep}"
  button-outline:
    textColor: "{colors.brand}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-soft:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.navy}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 16px 14px 48px"
---

# Design System: Fune Info Africa

## Overview

**Creative North Star: "La maison d'accueil"**

Un lieu calme où une famille est reçue puis orientée. Le ton est sobre, chaleureux et net : fonds clairs, bleu nuit pour poser les bandeaux et le pied de page, magenta de la marque pour indiquer où agir. Les photos fournies par le client montrent des agences, des villes et des gestes.

**Key Characteristics:**
- Une seule famille, Poppins.
- Fonds clairs, rupture en bleu nuit.
- Boutons en pilule, cartes aux coins arrondis.
- Apparitions douces au défilement, coupées si l'utilisateur réduit les animations.

## Colors

Un magenta de marque sur des neutres clairs, ancré par un bleu nuit.

### Primary
- **Magenta** (`brand`, `brand-deep`, `brand-soft`) : actions, liens, surtitres, survol.

### Secondary
- **Prune et violet** (`plum`, `join`) : chiffres clés et bloc de recrutement.
- **Rose pâle** (`news`) : section des actualités.

### Neutral
- **Bleu nuit** (`navy`, `navy-alt`) : bandeaux de page et pied de page.
- **Encres** (`ink`, `ink-secondary`, `ink-muted`) : texte courant, secondaire, discret.
- **Blancs et filets** (`canvas`, `surface`, `line-strong`, `line-soft`).

## Typography

**Police :** Poppins (300 à 800). Les utilitaires `font-inter` et `font-arial` pointent aussi vers elle.

### Hierarchy
- **Display** : titre du hero.
- **Headline** : `h1` de page.
- **Title** (gras) : titres de section.
- **Body** (18px) : texte courant.
- **Label** (12px, gras, capitales, magenta) : surtitre au-dessus d'un titre.

## Layout

Conteneurs de 1320px (`container-wide`) et 1170px (`container-narrow`), gouttière de 16px puis 24px à partir de 768px. Sections avec 40px de marge verticale, 64px à partir de 768px. Paliers : 375, 768, 1024 (menu burger en dessous), 1280, 1920px.

## Elevation & Depth

Surfaces à plat le plus souvent. Les ombres signalent ce qui flotte : header après défilement, méga-menu, bulle de la carte, carte pays du hero, cartes d'actualité de l'accueil.

## Shapes

Pilule pour les boutons, 16px pour les cartes, images et champs, 4px pour les boutons rectangulaires et le formulaire du pied de page, 20px pour les onglets pays.

## Components

### Buttons
Pilule, capitales grasses. Variantes `primary`, `outline` (remplie si active), `white` (sur fond sombre), `soft`. Anneau de focus bleu nuit, 50 % d'opacité si désactivé.

### Cards
Coins de 16px. Carte d'article : photo 3:2, titre magenta en capitales, toute la surface cliquable, zoom au survol. Carte d'engagement : bordure `line-soft`, sans ombre.

### Inputs
Bordure `line-strong`, icône magenta à gauche, libellé lu par les lecteurs d'écran seulement, anneau magenta au focus.

### Navigation
Header blanc fixe, capitales grasses, soulignement qui se dessine au survol, méga-menus sur ordinateur, panneau à deux niveaux sur mobile.

## Do's and Don'ts

### Do:
- **Do** garder un ton visuel sobre, chaleureux et net.
- **Do** réserver le magenta aux actions, liens et repères.

### Don't:
- **Don't** utiliser une imagerie morbide (noir dominant, croix, pierres tombales).
- **Don't** vendre avec insistance (urgence, promotions, pop-ups).
- **Don't** adopter un gabarit tech ou SaaS (dégradés, cartes à icônes, effets de verre).
