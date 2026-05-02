# Pixel Arcade Redesign — Design Spec

**Date:** 2026-05-02  
**Approach:** CSS variable swap + targeted additions (Approach 1)  
**Direction:** Modern Pixel Fusion — pixel font on headings/labels, body stays readable, neon colors preserved  

---

## Summary

Transform the portfolio's visual UI from smooth modern design into a pixel arcade aesthetic. Keep the existing RPG/gaming content and neon color palette. Add pixel typography, pixel-styled borders/shadows, a live interactive sprite canvas background, and scanline/grid textures throughout.

No framework changes. Pure HTML/CSS/JS edits to the existing three files.

---

## 1. Typography

### Font Changes

| Element | Before | After |
|---|---|---|
| Hero name (`hero-name`) | Space Grotesk 900 | Press Start 2P |
| Section titles (`.section-title`) | Space Grotesk 900 | Press Start 2P |
| Section labels (`.section-label`) | JetBrains Mono | Press Start 2P |
| Nav links | JetBrains Mono | Press Start 2P |
| Hex/skill/tech tags | JetBrains Mono | Press Start 2P |
| Buttons | JetBrains Mono | Press Start 2P |
| Body text (cards, bullets, bio) | Inter | JetBrains Mono (already loaded) |
| Stat labels/values | JetBrains Mono | unchanged |

### Font Loading

- Add `Press+Start+2P` to the Google Fonts URL in `index.html`
- Remove `Inter` from the Google Fonts URL (replaced by JetBrains Mono for body)
- Update `--font-display: 'Press Start 2P', monospace` in `:root`
- Update `--font-body: 'JetBrains Mono', monospace` in `:root` (Inter removed)

### Size Adjustments

Press Start 2P renders visually larger than Space Grotesk at same pixel size. Scale down:

- Hero name: `clamp(1.8rem, 5vw, 4rem)` (was `clamp(3rem, 7vw, 7rem)`)
- Section titles: `clamp(1rem, 2.5vw, 1.6rem)` (was `clamp(1.5rem, 3vw, 2.5rem)`)
- Section labels: `0.55rem` (was `0.75rem`)
- Nav links: `0.5rem` (was `0.8rem`)
- Skill/tech tags: `0.45rem` (was `0.75rem`)
- Buttons: `0.5rem` (was `0.85rem`)
- Line height on all Press Start 2P elements: `1.8` (font has tight built-in spacing)

---

## 2. Cards, Buttons, Borders

### Border Radius

Set `border-radius: 0` on:
- All `.card`, `.mission-card`, `.badge-card`, `.hackathon-row`
- All buttons (`.btn-primary`, `.btn-outline`)
- All tags (`.hex`, `.tag`, `.tech-tag`)
- Nav bar and nav links
- Avatar frame (`.avatar-frame`)
- XP bar track and fill (`.xp-track`, `.xp-fill`)
- Hero chips (`.hero-chip`)
- Certification badges

### Pixel Drop-Shadow

Replace glow-only `box-shadow` with pixel hard-offset shadow + faint glow:

- **Cards:** `box-shadow: 5px 5px 0 #000, 0 0 12px rgba(123,47,255,0.2)`
- **Buttons primary:** `box-shadow: 4px 4px 0 #000, 0 0 10px rgba(123,47,255,0.4)`
- **Buttons outline:** `box-shadow: 4px 4px 0 #000`
- **Tags/hex badges:** `box-shadow: 2px 2px 0 #000`
- **Nav bar:** `box-shadow: 0 3px 0 #000`

### Border Widths

- Cards: `border: 2px solid var(--purple)` (was 1px)
- Nav bottom border: `border-bottom: 3px solid var(--purple)` (was 1px)
- Tags: `border: 2px solid` (was 1px)

---

## 3. Background Treatments

### Pixel Grid

Add `.pixel-grid` utility class to `style.css`:

```css
.pixel-grid {
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px),
    repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px);
}
```

Apply `.pixel-grid` class to: `#hero`, `#skills`, `#projects`, `#about`, `footer`.

### Scanlines

Existing scanline CSS in hero/footer already works. Extend to all sections by adding `.scanlines` pseudo-element utility:

```css
.scanlines::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 3px, rgba(0,0,0,0.18) 4px
  );
  pointer-events: none;
  z-index: 1;
}
```

All section wrappers already have `position: relative` — add `.scanlines` class to `#hero`, `footer`, and `section-wrap--alt` sections.

---

## 4. Interactive Pixel Sprite Canvas

### Overview

A full-viewport fixed canvas sits behind all content (`z-index: -1`). It renders floating pixel art sprites that continuously drift and flee the cursor. Runs at all times on all sections.

### Implementation

New function `initPixelSprites()` added to `main.js`. Called from `DOMContentLoaded` alongside existing inits.

**Canvas setup:**
- `<canvas id="pixel-sprites">` appended to `<body>` via JS
- CSS: `position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; image-rendering: pixelated`
- Resize handler updates canvas dimensions on window resize

**Sprites (CSS pixel art via 5×5 pixel maps drawn with `fillRect`):**
- Invader (purple `#7B2FFF`)
- Star (mint `#00FFB2`)
- Heart (pink `#FF3E6C`)
- Coin (gold `#FFD700`)

**Entity count:** 25 sprites total, random mix of 4 types  
**Scale:** randomly 2px or 3px per pixel cell  
**Opacity:** 0.12–0.30 (subtle, never distracting)

**Physics:**
- Each entity has `vx`, `vy` velocity (±0.4 max at rest)
- Velocity damping: `*= 0.97` each frame
- Cursor repel: within 80px radius, push away proportional to inverse distance (force 0.5)
- Wraps at canvas edges (teleport to opposite side)

**Performance:**
- Single `requestAnimationFrame` loop
- `ctx.clearRect` full canvas each frame
- No off-screen canvas needed at this sprite count
- Disabled on `prefers-reduced-motion: reduce` (check via `matchMedia`)

---

## 5. Animations

No changes to existing animation system:
- Scroll reveal (Intersection Observer) — unchanged
- Typewriter — unchanged  
- Card tilt — unchanged
- XP bar fill — unchanged
- Cursor — unchanged
- Badge marquee — unchanged

Rationale: smooth scroll reveal vs choppy 8-bit stepping is a subjective call. User approved pixel fusion (not full 8-bit), so smooth animations fit the "modern pixel" tone.

---

## 6. Files Changed

| File | Changes |
|---|---|
| `index.html` | Google Fonts URL update (add Press Start 2P, remove Inter); add `pixel-grid` + `scanlines` classes to sections; no `<canvas>` tag needed (appended by JS) |
| `style.css` | CSS variable updates; font size adjustments throughout; border-radius 0 on all components; pixel drop-shadow on cards/buttons/tags; border width increases; `.pixel-grid` utility; `.scanlines` utility |
| `main.js` | New `initPixelSprites()` function; call it from `DOMContentLoaded` |

---

## 7. Out of Scope

- No changes to content, copy, or section structure
- No changes to scroll reveal logic
- No new sections
- No mobile-specific pixel sprite behavior change (canvas stays active, fewer sprites not required — opacity already subtle)
