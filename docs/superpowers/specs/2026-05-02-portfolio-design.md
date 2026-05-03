# Portfolio Website — Design Spec
**Date:** 2026-05-02  
**Subject:** Vajeeda Shaik — Full-Stack & AI Engineer Portfolio  
**Status:** Approved

---

## Overview

Single-page portfolio website for Vajeeda Shaik. Aesthetic: Google Arcade gamified achievement UI fused with cinematic scroll-driven design. Dark-first, neon-glow, arcade energy.

**Approved decisions:**
- Tech: Multi-file, no build step — `index.html` + `style.css` + `main.js` + `avatar.png`
- Fonts via Google Fonts CDN
- Avatar: pixel arcade portrait (user-provided image saved as `avatar.png`)

---

## File Structure

```
portfolio/
├── index.html       # markup only
├── style.css        # all styles + keyframe animations
├── main.js          # scroll reveals, typewriter, cursor, tilt, XP bars
└── avatar.png       # pixel arcade portrait
```

---

## Design Tokens

```
Background:  #0A0A0F
Surface:     #12121A
Accent 1:    #7B2FFF  (arcade purple — primary glow)
Accent 2:    #00FFB2  (neon mint — highlights, XP bars)
Accent 3:    #FF3E6C  (hot pink — badges, alerts)
Text:        #E8E8FF
Muted:       #5A5A7A

Fonts:
  Display:   Space Grotesk (bold, headings)
  Mono:      JetBrains Mono (skill tags, stat numbers, labels)
  Body:      Inter
```

---

## Navigation

Sticky top nav bar (`position: fixed`, `z-index: 100`). Background `#0A0A0F` at 90% opacity with `backdrop-filter: blur(10px)`. Contains: logo text "VS" left-aligned in purple, section links right-aligned in mono font. Active section highlighted in mint via Intersection Observer. Collapses to hamburger on mobile.

---

## Sections (in order)

### 1. Hero — "INSERT COIN TO CONTINUE"
- Full-viewport dark background
- Floating CSS shapes (hexagons, circles, pills) — `@keyframes` translateY + rotate, 3 speeds (8s/12s/15s)
- Pixel scanline overlay at 3% opacity
- **"VAJEEDA SHAIK"** — massive Space Grotesk bold, letter-spacing 2px
- Subtitle: **"Full-Stack & AI Engineer"** in `#00FFB2` with JS typewriter effect
- 3 stat chips (pill shape, purple glow border): `🎮 LEVEL: Final Year UG` / `⚡ CLASS: AI + Cloud` / `📍 Chennai, India`
- 2 CTA buttons: `[▶ VIEW PROJECTS]` purple fill + `[✉ CONTACT]` mint outline
- Animated scroll indicator: glowing arrow + "SCROLL TO EXPLORE" mono text

### 2. Skills — "SKILL TREE"
- Section header with pixel-grid underline (CSS dot pattern)
- Hexagonal grid layout via CSS clip-path polygon
- 6 categories, each with grouped hexagons:
  - Languages: Python, JavaScript, SQL, HTML/CSS
  - Frontend: React.js, Tailwind CSS, Figma, Streamlit
  - Backend: Node.js, Supabase, REST APIs, MySQL, PostgreSQL
  - AI/ML: Scikit-learn, XGBoost, LightGBM, CatBoost, Optuna
  - CV: OpenCV, OCR, VGG16, Transfer Learning
  - Cloud: Serverless, CI/CD, Git, GitHub, Cloud Deployment
- Hover: `box-shadow` glow pulse animation
- Font: JetBrains Mono throughout

### 3. Experience — "MISSIONS COMPLETED"
- Quest log / game mission log styling
- Two cards with `border-left: 3px solid #7B2FFF` + surface background + purple glow shadow
- MISSION 001: Software Engineering Intern, Ciara Tech, 2024
  - 🏆 Computer Vision Pipeline shipped to production
  - 3 bullet points per spec
- MISSION 002: Web Development Intern, Lean Impeccable Technologies, 2023
  - 🏆 Production-ready client websites delivered
  - 2 bullet points per spec

### 4. Projects — "ACHIEVEMENTS UNLOCKED"
- 2×2 grid of achievement cards
- Each card: glow border (`box-shadow` purple), emoji badge top-left, bold name, colored difficulty tag, 2-line description, STATS row with key metrics, tech stack tags
- Hover: CSS 3D tilt via `perspective` + `rotateX`/`rotateY` (JS mousemove relative to card center)
- Cards:
  1. **ReNotify** 📋 — `⚡ LIVE PRODUCTION` (hot pink tag)
  2. **Urban Traffic Intelligence** 🚦 — `🤖 MULTI-AGENT AI` (hot pink tag)
  3. **Zillow Zestimate** 🏠 — `📊 ML PIPELINE` (mint tag)
  4. **Bovine Breed Classification** 🐄 — `🧠 DEEP LEARNING` (purple tag)

### 5. Hackathons — "TOURNAMENT HISTORY"
- Leaderboard panel with trophy icon in header
- 3 rows with rank badges (🥇🥈🥉), gold/silver/bronze border tints
- Row 1: Meta × HuggingFace × PyTorch — NATIONAL FINALIST
- Row 2: SRM Internal Hackathons — 3x PARTICIPANT
- Row 3: Online Hackathon (Devpost/Unstop) — COMPLETED

### 6. Certifications — "BADGES EARNED"
- Horizontal badge shelf with CSS `marquee-scroll` animation (infinite linear 20s)
- 3 badge cards: rounded rect, icon + name
- Azure DP-900: green border, ✅ icon
- AWS CCP (In Progress): muted border, pulsing "LOADING..." overlay in hot pink
- GitHub MongoDB (In Progress): same pulsing treatment

### 7. About — "PLAYER PROFILE"
- Trading card / RPG character sheet layout
- Left: `avatar.png` in glowing hexagon/rounded frame (`box-shadow: 0 0 20px #7B2FFF`)
- Right: monospace stat block (NAME / CLASS / LEVEL / LOCATION / STATUS)
- 4 XP bars — animated fill on scroll (width: 0% → target% over 1.2s ease-out via Intersection Observer):
  - AI/ML Engineering: 80%
  - Full-Stack Dev: 80%
  - Cloud & Serverless: 70%
  - Computer Vision: 60%
- 3 contact buttons styled as game controller buttons:
  - GitHub → https://github.com/vajeedashaik
  - LinkedIn → https://www.linkedin.com/in/vajeeda-shaik-344774279/
  - Email → vajeeda.mastan@gmail.com

### 8. Footer
- Dark minimal, centered
- Text: "VAJEEDA SHAIK © 2025 — GAME OVER? NOT YET."
- Social icon row: GitHub, LinkedIn, Email (same real links)
- Subtle scanline texture overlay (CSS repeating-linear-gradient)

---

## Animations & Interactions

| Animation | Mechanism | Detail |
|---|---|---|
| Floating hero shapes | CSS `@keyframes` | 3 shapes, speeds 8s/12s/15s, translateY + rotate |
| Scroll reveal | Intersection Observer | fade-in + translateY(30px→0), 0.6s ease-out, 0.1s stagger |
| Typewriter | Vanilla JS | character-by-character on subtitle, cursor blink |
| Project card tilt | JS `mousemove` | perspective 800px, max ±8deg rotateX/Y |
| XP bar fill | Intersection Observer | width 0→target%, 1.2s ease-out, triggers once |
| Skill hex glow | CSS `:hover` | `box-shadow` pulse, 0.3s transition |
| Badge marquee | CSS `animation` | infinite linear 20s, duplicate content for seamless loop |
| Custom cursor | JS `requestAnimationFrame` | 12px glowing circle, `transform: translate`, scale up on hover |

---

## Responsive Breakpoints

- Mobile (< 640px): single column for project grid, stack player card vertically
- Tablet (640–1024px): 2-col project grid, horizontal player card
- Desktop (> 1024px): full layout per spec

---

## Assets

- `avatar.png` — user-provided pixel arcade portrait, place in root alongside `index.html`
- All other visuals: pure CSS (clip-path hexagons, CSS shapes, SVG-free)
- No icon library needed — emoji icons throughout

---

## Out of Scope

- No backend / contact form submission (email link only)
- No CMS or dynamic content
- No analytics
- No dark/light toggle (dark-only by design)
