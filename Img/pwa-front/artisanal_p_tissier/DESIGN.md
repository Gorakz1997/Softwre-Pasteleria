---
name: Artisanal Pâtissier
colors:
  surface: '#fbf8ff'
  surface-dim: '#d4d7ff'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2ff'
  surface-container: '#edecff'
  surface-container-high: '#e6e6ff'
  surface-container-highest: '#dfe0ff'
  on-surface: '#061157'
  on-surface-variant: '#454651'
  inverse-surface: '#20296c'
  inverse-on-surface: '#f1efff'
  outline: '#767682'
  outline-variant: '#c6c5d3'
  surface-tint: '#4c57a9'
  primary: '#172275'
  on-primary: '#ffffff'
  primary-container: '#303b8c'
  on-primary-container: '#a0aaff'
  inverse-primary: '#bcc2ff'
  secondary: '#615f48'
  on-secondary: '#ffffff'
  secondary-container: '#e4e1c3'
  on-secondary-container: '#65644c'
  tertiary: '#122376'
  on-tertiary: '#ffffff'
  tertiary-container: '#2d3b8c'
  on-tertiary-container: '#9daaff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bcc2ff'
  on-primary-fixed: '#000b62'
  on-primary-fixed-variant: '#343f90'
  secondary-fixed: '#e7e3c6'
  secondary-fixed-dim: '#cbc7ab'
  on-secondary-fixed: '#1d1c0a'
  on-secondary-fixed-variant: '#494832'
  tertiary-fixed: '#dee0ff'
  tertiary-fixed-dim: '#bbc3ff'
  on-tertiary-fixed: '#000f5c'
  on-tertiary-fixed-variant: '#313f90'
  background: '#fbf8ff'
  on-background: '#061157'
  surface-variant: '#dfe0ff'
typography:
  display-lg:
    fontFamily: Nunito Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Nunito Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-lg-mobile:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  title-md:
    fontFamily: Nunito Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding-mobile: 20px
  container-padding-desktop: 40px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is built for a collaborative pastry environment where technical precision meets culinary warmth. The brand personality is "Professional Playfulness"—reliable enough for inventory and cost calculations, yet soft and welcoming enough to reflect the creative nature of baking. 

The aesthetic draws from **Minimalism** and **Soft-UI**, characterized by exaggerated roundedness, generous whitespace, and a high-contrast but warm palette. We avoid the clinical coldness of traditional SaaS by using organic shapes and a "creamy" material feel. The visual narrative is inspired by the soft curves of a kitchen mixer and the tactility of dough, ensuring the interface feels approachable for chefs working in fast-paced, high-pressure environments.

## Colors
The palette is rooted in a "Blueberry & Cream" concept. The **Primary Blue** (#303B8C) provides the professional anchor for navigation and primary actions, while the **Light Cream** (#FFFBEA) and **Primary Cream** (#F1EDCF) backgrounds prevent eye strain and create a warm, tactile environment. 

- **Primary Blue:** Used for high-priority actions, active states, and global navigation.
- **Dark Blue:** Reserved for deep typography and emphasis to ensure WCAG accessibility.
- **Creams & Warm Whites:** Layered to create depth without using harsh shadows. 
- **Status Colors:** Muted but clear, following the "soft" aesthetic of the system while maintaining urgent visibility for ingredient shortages or cost errors.

## Typography
**Nunito Sans** is the sole typeface, chosen for its balanced geometry and friendly, rounded terminals that mirror the "cute/minimal" aesthetic. 

- **Headlines:** Use Bold (700) or ExtraBold (800) weights with slightly tightened letter-spacing to create a "doughy," cohesive look.
- **Body Text:** Standardized at 16px and 18px for high legibility in the kitchen. 
- **Labels:** Uppercase is avoided to maintain the friendly tone; instead, we use SemiBold weights for functional labels like table headers or button text.

## Layout & Spacing
This design system utilizes a **Mobile-First Fluid Grid**. Given that pastry chefs often use tablets or phones on the prep counter, the touch targets and margins are oversized.

- **Grid:** A 12-column layout for desktop, transitioning to a single-column stack on mobile.
- **Safe Margins:** A minimum of 20px on mobile to ensure content isn't obscured by thumbs or protective cases.
- **Rhythm:** An 8px base unit drives all spacing. Larger gaps (32px+) are encouraged between logical sections to maintain the "minimal/clean" feel.

## Elevation & Depth
Depth is achieved through **Tonal Layering** rather than traditional drop shadows. Surfaces appear "tucked" or "set into" the cream background.

- **Flat Elevation:** Most cards use a subtle 1px stroke (in a darker cream) or a slight color shift from `#FFFBEA` to `#F1EDCF` to define boundaries.
- **Interactive Depth:** Only the primary buttons and active modals use a very soft, diffused shadow (`blur: 12px, opacity: 5%`) tinted with the Primary Blue color.
- **Soft Inset:** Form inputs should use a subtle inset border to look like they are pressed into the surface, mimicking a mold.

## Shapes
The shape language is the core of this design system’s identity. It is extremely rounded, avoiding sharp corners entirely to evoke the silhouette of mixing bowls and cupcakes.

- **Standard Elements:** Buttons and small cards use a `1rem` (16px) radius.
- **Container Elements:** Main content cards and dashboard modules use a `1.5rem` (24px) radius.
- **Icons:** Must feature rounded caps and joins to align with the typography.

## Components
- **Buttons:** Large height (minimum 48px, ideally 56px for primary actions). Primary buttons are Solid Blue with white text; secondary buttons are Ghost style with thick 2px borders.
- **Cards:** High-radius (24px) containers. Use `Primary Cream` (#F1EDCF) for background cards and `Secondary Cream` (#F7F2D8) for nested items like ingredient lists.
- **Inputs:** Oversized fields with 16px internal padding. Labels are always positioned above the field, never inside as placeholders, to assist with cognitive load during busy shifts.
- **Chips/Badges:** Pill-shaped (fully rounded) used for ingredient categories (e.g., "Dairy," "Dry Goods").
- **Baking Details:** Use "Whisk" or "Mixer" icons as empty-state illustrations. Progress bars should be styled to look like filling measuring cups or piping bags.
- **Lists:** High-density lists are avoided. Each list item is a "mini-card" with its own rounded corners and generous vertical padding.