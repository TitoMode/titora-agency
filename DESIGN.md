# Design Brief

## Direction

TITORA Premium Tech SaaS — A precision-driven backend engine aesthetic. Silent power, systematic automation, high-level digital control. Feels like the architecture behind successful brands.

## Tone

Bold minimalism executed with precision — not warm, not playful. Sharp geometric forms, clean edges, futuristic tech-forward. A system company's aesthetic, not an agency's.

## Differentiation

Glassmorphic cards with soft teal/blue glow accents on a deep black background, strategic use of premium teal and electric blue for CTAs and highlights. Premium dark layers with generous spacing create perception of control and precision.

## Color Palette

| Token      | OKLCH               | Role                                  |
| ---------- | ------------------- | ------------------------------------- |
| background | 0.14 0 0            | Deep true black, foundation           |
| foreground | 0.93 0.01 260       | Soft white, primary text              |
| card       | 0.19 0.015 255      | Elevated surfaces, glassmorphic base  |
| primary    | 0.66 0.2 165        | Premium teal, brand accent, highlights |
| accent     | 0.52 0.24 255       | Electric blue, CTAs, high-energy      |
| muted      | 0.22 0.02 260       | Secondary surfaces                    |
| border     | 0.25 0.015 255      | Subtle dividers, 20% opacity          |

## Typography

- Display: Space Grotesk — sharp geometric letterforms for hero, headings, sharp CTAs
- Body: DM Sans — clean, neutral, modern sans-serif for UI labels and prose
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Four-tier shadow hierarchy: base (no shadow), card (0 8px 32px), elevated (0 16px 48px), glow (soft teal/blue halo). Glassmorphic cards use blur and transparency rather than hard shadows.

## Structural Zones

| Zone    | Background                    | Border                      | Notes                                                |
| ------- | ----------------------------- | --------------------------- | ---------------------------------------------------- |
| Header  | Dark card with border         | Subtle blue-tinted border   | Sticky nav, glassmorphic, elevated presence          |
| Hero    | Pure background               | —                           | Full bleed black with gradient accent text           |
| Sections| Alternating card/background   | Subtle border every section | Cards have 2xl radius, generous vertical gaps        |
| CTA     | Accent primary + accent blue  | —                           | Stark contrast, commands attention                   |
| Footer  | Muted surface with border     | Top border teal-tinted      | High contrast text, minimal footer density           |

## Spacing & Rhythm

Generous vertical gaps (6xl-8xl) between sections create rhythm. Cards have 2xl padding. Content grouping uses 4xl/6xl gaps. Micro-spacing: buttons/labels use standard Tailwind (gap-4, px-4, py-3). No cramped UI.

## Component Patterns

- Buttons: Space Grotesk, primary (teal) or accent (blue), sharp edges (rounded-none), uppercase tracking-widest, hover adds glow-teal or glow-blue shadow
- Cards: 2xl radius, glass background, subtle borders, glow-teal on hover for service cards, elevated shadow default
- CTAs: Accent blue, bold text, high contrast, icon + text spacing

## Motion

- Entrance: fade-in + slide-up 0.5s ease-out staggered across sections
- Hover: glow intensifies via box-shadow, background opacity increases 0.8→0.95, 0.3s smooth
- Decorative: pulse-glow animation on accent elements 2s infinite, animated dashboard mock with subtle metric shifts

## Constraints

- No rainbow palettes, only teal + blue + white + black
- No warm gradients or amber accents
- Glass effects always paired with blur and transparency
- All CTA text must use accent blue for conversions
- Sections alternate card/background to prevent flat UI
- Hero must command attention without animation excess

## Signature Detail

Soft teal glow halos around interactive elements (cards, buttons, highlights) create a premium "active energy" feeling — the interface looks alive, intelligent, responsive. The glow never feels neon or cheap because it uses low opacity and careful color selection.
