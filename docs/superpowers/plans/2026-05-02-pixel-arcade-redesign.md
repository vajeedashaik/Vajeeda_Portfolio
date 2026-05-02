# Pixel Arcade Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio UI into a Modern Pixel Fusion arcade aesthetic — pixel font on headings/labels/tags, pixel drop-shadows, sharp corners everywhere, pixel grid + scanline backgrounds on all sections, and a live interactive pixel sprite canvas that floats behind the entire site.

**Architecture:** CSS variable swap + targeted additions to the existing three files (index.html, style.css, main.js). No new files, no build tools. Six sequential tasks — each one visually verifiable in the browser before committing.

**Tech Stack:** Vanilla HTML/CSS/JS · Press Start 2P (Google Fonts) · Canvas API

---

### Task 1: Swap fonts — load Press Start 2P, remove Inter, update CSS variables

**Files:**
- Modify: `index.html:9`
- Modify: `style.css:10-12`

- [ ] **Step 1: Update Google Fonts URL in index.html**

In `index.html` line 9, replace the entire `<link>` tag:

```html
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
```

(Removes Space Grotesk and Inter; adds Press Start 2P)

- [ ] **Step 2: Update CSS variables in style.css**

In `style.css` lines 10–12, replace:

```css
  --font-display: 'Space Grotesk', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;
  --font-body:    'Inter', sans-serif;
```

With:

```css
  --font-display: 'Press Start 2P', monospace;
  --font-mono:    'JetBrains Mono', monospace;
  --font-body:    'JetBrains Mono', monospace;
```

- [ ] **Step 3: Verify fonts load**

Open `index.html` in a browser. The hero name "VAJEEDA SHAIK" should now render in the blocky Press Start 2P pixel font. Body text (bullets, descriptions) should render in JetBrains Mono. If Press Start 2P shows as fallback system font, check the Google Fonts URL is exactly as written above.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: swap to Press Start 2P pixel font, remove Inter"
```

---

### Task 2: Scale down font sizes for Press Start 2P across all elements

**Files:**
- Modify: `style.css` (multiple rules)

Press Start 2P renders visually ~1.4× larger than Space Grotesk at the same rem value. Each element using `var(--font-display)` needs a smaller size. Elements staying on JetBrains Mono are unchanged.

- [ ] **Step 1: Scale hero name**

In `style.css`, replace the `.hero-name` rule (lines 245–255):

```css
.hero-name {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 5vw, 4rem);
  letter-spacing: 2px;
  line-height: 1.8;
  background: linear-gradient(135deg, var(--text) 60%, var(--purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}
```

- [ ] **Step 2: Scale section titles**

Replace the `.section-title` rule (lines 52–58):

```css
.section-title {
  font-family: var(--font-display);
  font-size: clamp(1rem, 2.5vw, 1.6rem);
  line-height: 1.8;
  color: var(--text);
  margin-bottom: 3rem;
}
```

- [ ] **Step 3: Scale section labels**

Replace the `.section-label` rule (lines 44–51):

```css
.section-label {
  font-family: var(--font-display);
  font-size: 0.55rem;
  color: var(--muted);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  line-height: 1.8;
}
```

- [ ] **Step 4: Scale nav logo and nav links**

Replace `.nav-logo` (lines 119–126):

```css
.nav-logo {
  font-family: var(--font-display);
  font-size: 0.85rem;
  color: var(--purple);
  text-shadow: 0 0 20px var(--purple);
  letter-spacing: 2px;
}
```

Replace `.nav-links a` (lines 131–137):

```css
.nav-links a {
  font-family: var(--font-display);
  font-size: 0.5rem;
  color: var(--muted);
  letter-spacing: 0;
  transition: color 0.2s;
}
```

- [ ] **Step 5: Scale buttons and chips**

Replace `.btn` (lines 296–304):

```css
.btn {
  font-family: var(--font-display);
  font-size: 0.5rem;
  padding: 0.7rem 1.8rem;
  letter-spacing: 0;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: none;
}
```

Replace `.chip` (lines 279–288) — change font-size only, keep other properties:

```css
.chip {
  font-family: var(--font-mono);
  font-size: 0.55rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--purple);
  color: var(--text);
  box-shadow: 0 0 10px rgba(123,47,255,0.3);
}
```

- [ ] **Step 6: Scale skill/tech tags**

Replace `.hex` font-size (line 370):

```css
.hex {
  font-family: var(--font-display);
  font-size: 0.45rem;
  color: var(--mint);
  background: rgba(0,255,178,0.05);
  border: 1px solid rgba(0,255,178,0.25);
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: default;
  line-height: 1.8;
  transition: box-shadow 0.3s, border-color 0.3s, color 0.3s;
}
```

Replace `.project-tag` font-size (line 466–474):

```css
.project-tag {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.45rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  letter-spacing: 0;
  margin-bottom: 0.8rem;
}
```

Replace `.tech-tag` (lines 506–514):

```css
.tech-tag {
  font-family: var(--font-display);
  font-size: 0.45rem;
  color: var(--muted);
  background: rgba(90,90,122,0.15);
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  border: 1px solid rgba(90,90,122,0.3);
  line-height: 1.8;
}
```

- [ ] **Step 7: Scale project, mission, and tournament titles**

Replace `.project-name` (lines 478–483):

```css
.project-name {
  font-family: var(--font-display);
  font-size: 0.7rem;
  line-height: 1.8;
  margin-bottom: 0.5rem;
}
```

Replace `.mission-title` (lines 417–422):

```css
.mission-title {
  font-family: var(--font-display);
  font-size: 0.75rem;
  line-height: 1.8;
  margin-bottom: 0.25rem;
}
```

Replace `.tourney-title` (lines 535–540):

```css
.tourney-title {
  font-family: var(--font-display);
  font-size: 0.65rem;
  line-height: 1.8;
  margin-bottom: 0.4rem;
}
```

Replace `.skill-cat-label` font-size (line 357):

```css
.skill-cat-label {
  font-family: var(--font-display);
  font-size: 0.5rem;
  color: var(--purple);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  line-height: 1.8;
}
```

Replace `.tourney-badge` font-size (line 544):

```css
.tourney-badge {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.45rem;
  padding: 0.15rem 0.6rem;
  border-radius: 4px;
  letter-spacing: 0;
  margin-bottom: 0.5rem;
}
```

- [ ] **Step 8: Fix mobile responsive override**

In `@media (max-width: 640px)` (line ~739), replace:

```css
  .section-title { font-size: 1.5rem; }
```

With:

```css
  .section-title { font-size: 0.85rem; }
```

- [ ] **Step 9: Verify typography visually**

Open `index.html` in browser. Check:
- Hero "VAJEEDA SHAIK" is readable and fits viewport (not cut off)
- Section titles (SKILL TREE, MISSIONS LOG, PROJECTS, etc.) are legible
- Nav links are visible at small size
- All tags/badges are legible at reduced size

If any text overflows or is illegible, reduce that element's font-size further until it fits.

- [ ] **Step 10: Commit**

```bash
git add style.css
git commit -m "feat: scale down Press Start 2P font sizes across all elements"
```

---

### Task 3: Remove all border-radius — sharp pixel corners everywhere

**Files:**
- Modify: `style.css` (multiple rules)

- [ ] **Step 1: Remove border-radius from section title underline, chips, and buttons**

In `style.css`:

`.section-title::after` (line ~66): change `border-radius: 2px` → `border-radius: 0`

`.chip` (line ~283): change `border-radius: 999px` → `border-radius: 0`

`.btn` (line ~302): change `border-radius: 8px` → `border-radius: 0`

- [ ] **Step 2: Remove border-radius from skill, hex, and experience cards**

`.skill-category` (line ~351): change `border-radius: 12px` → `border-radius: 0`

`.hex` (line ~375): change `border-radius: 6px` → `border-radius: 0`

`.mission-card` (line ~389): change `border-radius: 0 12px 12px 0` → `border-radius: 0`

- [ ] **Step 3: Remove border-radius from project cards and all tag variants**

`.project-card` (line ~457): change `border-radius: 16px` → `border-radius: 0`

`.project-tag` (line ~472): change `border-radius: 4px` → `border-radius: 0`

`.project-stats span` (line ~503): change `border-radius: 4px` → `border-radius: 0`

`.tech-tag` (line ~512): change `border-radius: 4px` → `border-radius: 0`

- [ ] **Step 4: Remove border-radius from hackathon rows and badges**

`.tourney-row` (line ~528): change `border-radius: 12px` → `border-radius: 0`

`.tourney-badge` (line ~547): change `border-radius: 4px` → `border-radius: 0`

`.badge--gold`, `.badge--silver`, `.badge--bronze` (lines ~550–552): remove any `border-radius` (they inherit from `.tourney-badge` so no extra change needed)

- [ ] **Step 5: Remove border-radius from certification badges, player card, avatar, contact buttons, XP bars**

`.cert-badge` (line ~591): change `border-radius: 10px` → `border-radius: 0`

`.player-card` (line ~625): change `border-radius: 20px` → `border-radius: 0`

`.avatar-frame` (line ~630): change `border-radius: 16px` → `border-radius: 0`

`.contact-btn` (line ~644): change `border-radius: 8px` → `border-radius: 0`

`.xp-track` (line ~682): change `border-radius: 999px` → `border-radius: 0`

`.xp-fill` (line ~689): change `border-radius: 999px` → `border-radius: 0`

- [ ] **Step 6: Verify**

Open `index.html` in browser. All cards, buttons, tags, and badges should have hard right-angle corners. The floating hero shapes (hexagon, circle, pill) should still have their shapes — they are decorative and not in this list.

- [ ] **Step 7: Commit**

```bash
git add style.css
git commit -m "feat: remove all border-radius — sharp pixel corners"
```

---

### Task 4: Add pixel drop-shadows and thicken borders

**Files:**
- Modify: `style.css` (multiple rules)

Pattern: `box-shadow: Xpx Xpx 0 #000` replaces or augments glow-only shadows. Borders go from 1px to 2px.

- [ ] **Step 1: Nav pixel border + shadow**

In `.nav` (line ~102–110), replace `border-bottom`:

```css
  border-bottom: 3px solid var(--purple);
  box-shadow: 0 3px 0 #000;
```

- [ ] **Step 2: Chip pixel shadow + thicker border**

In `.chip` (line ~279–288):

```css
  border: 2px solid var(--purple);
  box-shadow: 2px 2px 0 #000;
```

- [ ] **Step 3: Button pixel shadows**

Replace `.btn--primary` box-shadow (line ~309):

```css
  box-shadow: 4px 4px 0 #000, 0 0 10px rgba(123,47,255,0.4);
```

Replace `.btn--primary:hover` box-shadow (line ~311):

```css
.btn--primary:hover { box-shadow: 4px 4px 0 #000, 0 0 20px rgba(123,47,255,0.7); }
```

Replace `.btn--outline` border and shadow (lines ~315–317):

```css
  border: 2px solid var(--mint);
  box-shadow: 4px 4px 0 #000;
```

Replace `.btn--outline:hover` shadow (line ~318):

```css
.btn--outline:hover { box-shadow: 4px 4px 0 #000, 0 0 16px rgba(0,255,178,0.4); }
```

- [ ] **Step 4: Skill category card pixel shadow + thicker border**

In `.skill-category` (lines ~348–354):

```css
.skill-category {
  background: var(--surface);
  border: 2px solid var(--purple);
  border-radius: 0;
  padding: 1.5rem;
  box-shadow: 4px 4px 0 #000;
}
```

- [ ] **Step 5: Hex badge thicker border + pixel shadow**

In `.hex` (lines ~368–378), update border and add box-shadow:

```css
  border: 2px solid rgba(0,255,178,0.4);
  box-shadow: 2px 2px 0 #000;
```

`.hex:hover` — add pixel shadow alongside glow:

```css
.hex:hover {
  box-shadow: 2px 2px 0 #000, 0 0 12px rgba(0,255,178,0.5);
  border-color: var(--mint);
  color: #fff;
}
```

- [ ] **Step 6: Mission card pixel shadow**

In `.mission-card` (lines ~387–393):

```css
  box-shadow: 5px 5px 0 #000;
```

- [ ] **Step 7: Project card pixel shadow + thicker border**

In `.project-card` (lines ~454–462):

```css
  border: 2px solid var(--purple);
  box-shadow: 5px 5px 0 #000;
```

`.project-card:hover` (line ~463):

```css
.project-card:hover { box-shadow: 5px 5px 0 #000, 0 0 20px rgba(123,47,255,0.4); }
```

- [ ] **Step 8: Project tag pixel shadows**

In the tag color variants (lines ~475–477), add `box-shadow: 2px 2px 0 #000` to each:

```css
.tag--pink   { background: rgba(255,62,108,0.12); color: var(--pink);   border: 2px solid rgba(255,62,108,0.5); box-shadow: 2px 2px 0 #000; }
.tag--mint   { background: rgba(0,255,178,0.1);   color: var(--mint);   border: 2px solid rgba(0,255,178,0.5);  box-shadow: 2px 2px 0 #000; }
.tag--purple { background: rgba(123,47,255,0.12); color: var(--purple); border: 2px solid rgba(123,47,255,0.5); box-shadow: 2px 2px 0 #000; }
```

- [ ] **Step 9: Tech tag thicker border + pixel shadow**

In `.tech-tag` (lines ~506–514):

```css
  border: 2px solid rgba(90,90,122,0.4);
  box-shadow: 2px 2px 0 #000;
```

- [ ] **Step 10: Hackathon rows pixel shadow**

In `.tourney-row` (lines ~521–530):

```css
  border: 2px solid rgba(123,47,255,0.2);
  box-shadow: 4px 4px 0 #000;
```

In `.tourney-row--gold` (line ~531):

```css
.tourney-row--gold   { border-color: rgba(255,215,0,0.4);   box-shadow: 4px 4px 0 #000; }
```

In `.tourney-row--silver` (line ~532):

```css
.tourney-row--silver { border-color: rgba(192,192,192,0.35); box-shadow: 4px 4px 0 #000; }
```

In `.tourney-row--bronze` (line ~533):

```css
.tourney-row--bronze { border-color: rgba(205,127,50,0.35);  box-shadow: 4px 4px 0 #000; }
```

- [ ] **Step 11: Certification badge pixel shadows**

In `.cert--earned` (lines ~596–599):

```css
.cert--earned {
  border: 2px solid rgba(0,255,178,0.5);
  box-shadow: 3px 3px 0 #000;
}
```

In `.cert--loading` (lines ~600–603):

```css
.cert--loading {
  border: 2px solid rgba(90,90,122,0.4);
  box-shadow: 3px 3px 0 #000;
  opacity: 0.75;
}
```

- [ ] **Step 12: Player card, avatar, contact buttons pixel shadows**

In `.player-card` (lines ~619–628):

```css
  border: 2px solid var(--purple);
  box-shadow: 6px 6px 0 #000, 0 0 20px rgba(123,47,255,0.1);
```

In `.avatar-frame` (lines ~629–635):

```css
  box-shadow: 4px 4px 0 #000, 0 0 20px rgba(123,47,255,0.4);
```

In `.contact-btn` (lines ~639–652):

```css
  border: 2px solid rgba(123,47,255,0.4);
  box-shadow: 2px 2px 0 #000;
```

`.contact-btn:hover`:

```css
.contact-btn:hover {
  background: rgba(123,47,255,0.2);
  box-shadow: 2px 2px 0 #000, 0 0 12px rgba(123,47,255,0.3);
  color: var(--mint);
}
```

- [ ] **Step 13: Verify shadows**

Open `index.html` in browser. Every card, button, and tag should show a hard offset black shadow giving depth. Glow effects should still be present on interactive elements. The page should look distinctly arcade-styled.

- [ ] **Step 14: Commit**

```bash
git add style.css
git commit -m "feat: add pixel drop-shadows and thicken borders"
```

---

### Task 5: Pixel grid background and scanlines on all sections

**Files:**
- Modify: `style.css` (add to `.section-wrap` rules and new utilities)
- Modify: `index.html:33` (hero element), `index.html:380` (footer element)

- [ ] **Step 1: Add position:relative and pixel grid to .section-wrap**

In `style.css`, replace the `.section-wrap` rule (line ~36):

```css
.section-wrap {
  padding: 6rem 2rem;
  position: relative;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px),
    repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px);
}
```

- [ ] **Step 2: Update .section-wrap--alt to keep purple gradient alongside grid**

Replace `.section-wrap--alt` (line ~37–39):

```css
.section-wrap--alt {
  background-image:
    linear-gradient(180deg, transparent, rgba(123,47,255,0.03), transparent),
    repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px),
    repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px);
}
```

- [ ] **Step 3: Add scanlines ::after to .section-wrap**

Directly after the `.section-wrap--alt` rule, add:

```css
.section-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 3px, rgba(0,0,0,0.18) 4px
  );
  pointer-events: none;
}
```

- [ ] **Step 4: Add pixel-grid-bg utility class for hero and footer**

At the end of `style.css`, before the responsive media queries, add:

```css
/* ── Pixel grid utility (for non-section-wrap elements) ── */
.pixel-grid-bg {
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px),
    repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(123,47,255,0.05) 16px);
}
```

- [ ] **Step 5: Add pixel-grid-bg class to hero and footer in index.html**

In `index.html` line 33, change:

```html
<section class="hero" id="hero">
```

To:

```html
<section class="hero pixel-grid-bg" id="hero">
```

In `index.html` line 380, change:

```html
<footer class="footer">
```

To:

```html
<footer class="footer pixel-grid-bg">
```

- [ ] **Step 6: Verify grid and scanlines**

Open `index.html` in browser. Scroll through all sections. You should see:
- A very subtle purple pixel grid pattern on all section backgrounds
- Faint horizontal scanlines (CRT effect) overlaying all section-wrap sections
- The hero and footer also have the pixel grid
- Content (text, cards) is still fully readable — scanlines and grid are subtle

If scanlines obscure interactive elements (clicks not registering), confirm `pointer-events: none` is on the `::after`.

- [ ] **Step 7: Commit**

```bash
git add style.css index.html
git commit -m "feat: pixel grid background and scanlines on all sections"
```

---

### Task 6: Interactive pixel sprite canvas

**Files:**
- Modify: `main.js`

A fixed full-viewport canvas renders 25 floating pixel art sprites (invaders, stars, hearts, coins) that drift continuously and flee the cursor. Canvas sits at `z-index: -1` behind all content.

- [ ] **Step 1: Add initPixelSprites call to DOMContentLoaded**

In `main.js` lines 1–8, replace:

```javascript
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initTypewriter();
  initScrollReveal();
  initCardTilt();
  initXPBars();
  initNav();
  initPixelSprites();
});
```

- [ ] **Step 2: Add initPixelSprites function**

Append to the end of `main.js`:

```javascript
function initPixelSprites() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'pixel-sprites';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;image-rendering:pixelated;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const SPRITES = {
    invader: {
      map: [[0,1,0,1,0],[1,1,1,1,1],[1,0,1,0,1],[0,1,1,1,0],[1,0,0,0,1]],
      color: '#7B2FFF'
    },
    star: {
      map: [[0,0,1,0,0],[0,1,1,1,0],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]],
      color: '#00FFB2'
    },
    heart: {
      map: [[0,1,0,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]],
      color: '#FF3E6C'
    },
    coin: {
      map: [[0,1,1,1,0],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,0,1],[0,1,1,1,0]],
      color: '#FFD700'
    }
  };

  const keys = Object.keys(SPRITES);

  function makeEntity() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      key: keys[Math.floor(Math.random() * keys.length)],
      scale: Math.random() > 0.5 ? 2 : 3,
      opacity: 0.12 + Math.random() * 0.18
    };
  }

  const entities = Array.from({ length: 25 }, makeEntity);
  let mx = -999, my = -999;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function drawSprite(e) {
    const { map, color } = SPRITES[e.key];
    ctx.globalAlpha = e.opacity;
    ctx.fillStyle = color;
    map.forEach((row, ry) => {
      row.forEach((cell, rx) => {
        if (cell) ctx.fillRect(
          Math.round(e.x + rx * e.scale),
          Math.round(e.y + ry * e.scale),
          e.scale,
          e.scale
        );
      });
    });
    ctx.globalAlpha = 1;
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    entities.forEach(e => {
      const dx = e.x - mx;
      const dy = e.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80 && dist > 0) {
        e.vx += (dx / dist) * 0.5;
        e.vy += (dy / dist) * 0.5;
      }
      e.vx *= 0.97;
      e.vy *= 0.97;
      e.x += e.vx;
      e.y += e.vy;
      if (e.x < -20)                  e.x = canvas.width  + 20;
      if (e.x > canvas.width  + 20)   e.x = -20;
      if (e.y < -20)                  e.y = canvas.height + 20;
      if (e.y > canvas.height + 20)   e.y = -20;
      drawSprite(e);
    });
    requestAnimationFrame(tick);
  }

  tick();
}
```

- [ ] **Step 3: Verify interactive canvas**

Open `index.html` in browser. You should see 25 small pixel art sprites (invaders, stars, hearts, coins) drifting slowly across the entire page background. Move the mouse quickly across the page — sprites within 80px of the cursor should scatter away. They should wrap around edges (disappear off one edge, reappear on the opposite). Scrolling through sections should still show sprites behind all content.

- [ ] **Step 4: Commit**

```bash
git add main.js
git commit -m "feat: interactive pixel sprite canvas background"
```
