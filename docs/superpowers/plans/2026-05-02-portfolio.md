# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Vajeeda Shaik's single-page arcade-aesthetic portfolio — 4 files, no build step, open directly in browser.

**Architecture:** Static multi-file site: `index.html` (markup) + `style.css` (all styles + keyframes) + `main.js` (all interactivity) + `avatar.png`. Sections built incrementally per task; JS layered on last.

**Tech Stack:** HTML5, CSS3 (custom properties, clip-path, keyframes, Intersection Observer), Vanilla JS ES6+, Google Fonts CDN (Space Grotesk, JetBrains Mono, Inter)

---

## File Map

| File | Responsibility |
|---|---|
| `index.html` | All markup — nav, 8 sections, footer |
| `style.css` | CSS variables, reset, all section styles, all `@keyframes`, responsive |
| `main.js` | Custom cursor, typewriter, scroll reveal, card tilt, XP bars, nav active, hamburger |
| `avatar.png` | User-provided pixel arcade portrait |

---

## Task 1: Project Scaffold

**Files:**
- Create: `index.html`
- Create: `style.css`
- Create: `main.js`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vajeeda Shaik — Full-Stack & AI Engineer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;900&family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <div class="cursor" id="cursor"></div>

  <nav class="nav" id="nav">
    <div class="nav-inner">
      <span class="nav-logo">VS</span>
      <button class="nav-hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="nav-links">
        <li><a href="#skills"      data-section="skills">Skills</a></li>
        <li><a href="#experience"  data-section="experience">Experience</a></li>
        <li><a href="#projects"    data-section="projects">Projects</a></li>
        <li><a href="#hackathons"  data-section="hackathons">Hackathons</a></li>
        <li><a href="#about"       data-section="about">About</a></li>
      </ul>
    </div>
  </nav>

  <!-- sections inserted in Tasks 3–10 -->

  <script src="main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create `style.css`**

```css
/* ── Variables ── */
:root {
  --bg:      #0A0A0F;
  --surface: #12121A;
  --purple:  #7B2FFF;
  --mint:    #00FFB2;
  --pink:    #FF3E6C;
  --text:    #E8E8FF;
  --muted:   #5A5A7A;
  --font-display: 'Space Grotesk', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;
  --font-body:    'Inter', sans-serif;
}

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  cursor: none;
  overflow-x: hidden;
}
a { text-decoration: none; color: inherit; }
ul { list-style: none; }
img { max-width: 100%; display: block; }

/* ── Section wrappers ── */
.section-wrap { padding: 6rem 2rem; }
.section-wrap--alt {
  background: linear-gradient(180deg, transparent, rgba(123,47,255,0.03), transparent);
}
.section {
  max-width: 1100px;
  margin: 0 auto;
}
.section-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}
.section-title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 900;
  color: var(--text);
  margin-bottom: 3rem;
}
.section-title::after {
  content: '';
  display: block;
  margin-top: 0.5rem;
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, var(--purple), var(--mint));
  border-radius: 2px;
}

/* ── Scroll reveal ── */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
.reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* ── Custom cursor ── */
.cursor {
  position: fixed;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--purple);
  box-shadow: 0 0 10px var(--purple), 0 0 20px rgba(123,47,255,0.4);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: background 0.2s, box-shadow 0.2s, width 0.15s, height 0.15s;
  will-change: transform;
}
.cursor.hovering {
  width: 20px;
  height: 20px;
  background: var(--mint);
  box-shadow: 0 0 14px var(--mint), 0 0 28px rgba(0,255,178,0.4);
}
```

- [ ] **Step 3: Create `main.js`**

```js
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initTypewriter();
  initScrollReveal();
  initCardTilt();
  initXPBars();
  initNav();
});

function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  let cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
  (function loop() {
    cursor.style.transform = `translate(calc(${cx}px - 50%), calc(${cy}px - 50%))`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, button, [data-tilt], .hex, .contact-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

function initTypewriter() {}   // implemented in Task 12
function initScrollReveal() {} // implemented in Task 13
function initCardTilt() {}     // implemented in Task 14
function initXPBars() {}       // implemented in Task 15
function initNav() {}          // implemented in Task 16
```

- [ ] **Step 4: Open `index.html` in browser**

Expected: blank dark page (`#0A0A0F`), no console errors, Google Fonts loading. Custom cursor visible as small purple dot.

- [ ] **Step 5: Commit**

```bash
git init
git add index.html style.css main.js
git commit -m "feat: scaffold — base HTML, CSS variables, cursor stub"
```

---

## Task 2: Navigation

**Files:**
- Modify: `style.css` — add nav styles

The nav HTML already exists in `index.html` from Task 1.

- [ ] **Step 1: Append nav styles to `style.css`**

```css
/* ── Nav ── */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(123, 47, 255, 0.15);
}
.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 900;
  color: var(--purple);
  text-shadow: 0 0 20px var(--purple);
  letter-spacing: 2px;
}
.nav-links {
  display: flex;
  gap: 2rem;
}
.nav-links a {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
  letter-spacing: 1px;
  transition: color 0.2s;
}
.nav-links a:hover,
.nav-links a.active { color: var(--mint); }
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: none;
  padding: 4px;
}
.nav-hamburger span {
  display: block;
  width: 22px; height: 2px;
  background: var(--text);
  transition: transform 0.3s, opacity 0.3s;
}
.nav-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

@media (max-width: 640px) {
  .nav-hamburger { display: flex; }
  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0; right: 0;
    background: rgba(10, 10, 15, 0.98);
    flex-direction: column;
    padding: 1.5rem 2rem;
    gap: 1.2rem;
    border-bottom: 1px solid rgba(123, 47, 255, 0.2);
  }
  .nav-links.open { display: flex; }
}
```

- [ ] **Step 2: Open in browser and verify**

Expected: sticky top nav with blurred background, "VS" in glowing purple left, 5 links in mono font right. No console errors.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: sticky nav with blur backdrop and mobile hamburger styles"
```

---

## Task 3: Hero Section

**Files:**
- Modify: `index.html` — add hero between nav and `</body>` comment
- Modify: `style.css` — hero styles + shape keyframes

- [ ] **Step 1: Add hero HTML to `index.html` (replace the `<!-- sections inserted -->` comment)**

```html
<!-- HERO -->
<section class="hero" id="hero">
  <div class="hero-shape hero-shape--hex"></div>
  <div class="hero-shape hero-shape--circle"></div>
  <div class="hero-shape hero-shape--pill"></div>
  <div class="scanlines"></div>
  <div class="hero-content">
    <p class="hero-eyebrow">INSERT COIN TO CONTINUE</p>
    <h1 class="hero-name">VAJEEDA SHAIK</h1>
    <p class="hero-subtitle">
      <span id="typewriter"></span><span class="cursor-blink">|</span>
    </p>
    <div class="hero-chips">
      <span class="chip">🎮 LEVEL: Final Year UG</span>
      <span class="chip">⚡ CLASS: AI + Cloud</span>
      <span class="chip">📍 Chennai, India</span>
    </div>
    <div class="hero-ctas">
      <a href="#projects" class="btn btn--primary">▶ VIEW PROJECTS</a>
      <a href="#about"    class="btn btn--outline">✉ CONTACT</a>
    </div>
    <div class="scroll-indicator">
      <span class="scroll-arrow">↓</span>
      <span class="scroll-label">SCROLL TO EXPLORE</span>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append hero styles to `style.css`**

```css
/* ── Hero ── */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding-top: 80px;
}
.hero-shape {
  position: absolute;
  opacity: 0.12;
  pointer-events: none;
}
.hero-shape--hex {
  width: 220px; height: 220px;
  background: var(--purple);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  top: 15%; right: 8%;
  animation: floatA 8s ease-in-out infinite;
}
.hero-shape--circle {
  width: 140px; height: 140px;
  background: var(--mint);
  border-radius: 50%;
  bottom: 20%; left: 5%;
  animation: floatB 12s ease-in-out infinite;
}
.hero-shape--pill {
  width: 180px; height: 60px;
  background: var(--pink);
  border-radius: 999px;
  top: 60%; right: 20%;
  animation: floatC 15s ease-in-out infinite;
}
@keyframes floatA {
  0%, 100% { transform: translateY(0)    rotate(0deg); }
  50%       { transform: translateY(-30px) rotate(15deg); }
}
@keyframes floatB {
  0%, 100% { transform: translateY(0)   scale(1); }
  50%       { transform: translateY(20px) scale(1.08); }
}
@keyframes floatC {
  0%, 100% { transform: translateY(0)    rotate(0deg); }
  33%       { transform: translateY(-18px) rotate(-6deg); }
  66%       { transform: translateY(12px)  rotate(4deg); }
}
.scanlines {
  position: absolute; inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent, transparent 2px,
    rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px
  );
  pointer-events: none;
}
.hero-content {
  position: relative; z-index: 1;
  text-align: center; padding: 2rem;
}
.hero-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
  letter-spacing: 5px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}
.hero-name {
  font-family: var(--font-display);
  font-size: clamp(3rem, 10vw, 7rem);
  font-weight: 900;
  letter-spacing: 4px;
  line-height: 1;
  background: linear-gradient(135deg, var(--text) 60%, var(--purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}
.hero-subtitle {
  font-family: var(--font-mono);
  font-size: clamp(1rem, 3vw, 1.4rem);
  color: var(--mint);
  min-height: 2rem;
  margin-bottom: 2rem;
}
.cursor-blink {
  color: var(--mint);
  animation: blink 1s step-end infinite;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
.hero-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
}
.chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--purple);
  color: var(--text);
  box-shadow: 0 0 10px rgba(123,47,255,0.3);
}
.hero-ctas {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 4rem;
}
.btn {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 0.7rem 1.8rem;
  border-radius: 8px;
  letter-spacing: 1px;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: none;
}
.btn:hover { transform: translateY(-2px); }
.btn--primary {
  background: var(--purple);
  color: #fff;
  box-shadow: 0 0 20px rgba(123,47,255,0.5);
}
.btn--primary:hover { box-shadow: 0 0 30px rgba(123,47,255,0.8); }
.btn--outline {
  background: transparent;
  color: var(--mint);
  border: 1px solid var(--mint);
  box-shadow: 0 0 12px rgba(0,255,178,0.2);
}
.btn--outline:hover { box-shadow: 0 0 24px rgba(0,255,178,0.4); }
.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  animation: scrollPulse 2s ease-in-out infinite;
}
.scroll-arrow {
  font-size: 1.2rem;
  color: var(--purple);
  text-shadow: 0 0 8px var(--purple);
}
.scroll-label {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--muted);
  letter-spacing: 3px;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 0.5; transform: translateY(0); }
  50%       { opacity: 1;   transform: translateY(6px); }
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: full-viewport dark hero. "VAJEEDA SHAIK" renders large with gradient. 3 floating shapes drift in background. 3 stat chips visible. 2 buttons (purple fill, mint outline). Empty typewriter span is fine — JS comes in Task 12.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: hero section — floating shapes, name, chips, CTA buttons"
```

---

## Task 4: Skills Section

**Files:**
- Modify: `index.html` — append skills section after hero
- Modify: `style.css`

- [ ] **Step 1: Add skills HTML to `index.html` after `</section>` of hero**

```html
<!-- SKILLS -->
<section class="section-wrap section-wrap--alt" id="skills">
  <div class="section">
    <p class="section-label reveal">02 ── Unlocked Abilities</p>
    <h2 class="section-title reveal">SKILL TREE</h2>
    <div class="skills-grid">

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">Languages</h3>
        <div class="hex-row">
          <span class="hex">Python</span><span class="hex">JavaScript</span>
          <span class="hex">SQL</span><span class="hex">HTML/CSS</span>
        </div>
      </div>

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">Frontend</h3>
        <div class="hex-row">
          <span class="hex">React.js</span><span class="hex">Tailwind CSS</span>
          <span class="hex">Figma</span><span class="hex">Streamlit</span>
        </div>
      </div>

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">Backend</h3>
        <div class="hex-row">
          <span class="hex">Node.js</span><span class="hex">Supabase</span>
          <span class="hex">REST APIs</span><span class="hex">MySQL</span>
          <span class="hex">PostgreSQL</span>
        </div>
      </div>

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">AI / ML</h3>
        <div class="hex-row">
          <span class="hex">Scikit-learn</span><span class="hex">XGBoost</span>
          <span class="hex">LightGBM</span><span class="hex">CatBoost</span>
          <span class="hex">Optuna</span>
        </div>
      </div>

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">Computer Vision</h3>
        <div class="hex-row">
          <span class="hex">OpenCV</span><span class="hex">OCR</span>
          <span class="hex">VGG16</span><span class="hex">Transfer Learning</span>
        </div>
      </div>

      <div class="skill-category reveal">
        <h3 class="skill-cat-label">Cloud</h3>
        <div class="hex-row">
          <span class="hex">Serverless</span><span class="hex">CI/CD</span>
          <span class="hex">Git</span><span class="hex">GitHub</span>
          <span class="hex">Cloud Deploy</span>
        </div>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append skills CSS to `style.css`**

```css
/* ── Skills ── */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.skill-category {
  background: var(--surface);
  border: 1px solid rgba(123,47,255,0.2);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 0 20px rgba(123,47,255,0.05);
}
.skill-cat-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--purple);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}
.hex-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.hex {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--mint);
  background: rgba(0,255,178,0.05);
  border: 1px solid rgba(0,255,178,0.25);
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: default;
  transition: box-shadow 0.3s, border-color 0.3s, color 0.3s;
}
.hex:hover {
  box-shadow: 0 0 12px rgba(0,255,178,0.5), 0 0 24px rgba(0,255,178,0.2);
  border-color: var(--mint);
  color: #fff;
}
```

- [ ] **Step 3: Open in browser, scroll to Skills section and verify**

Expected: 6 category cards in responsive grid, mint skill tags glow on hover. Section label + title visible (reveal animation dormant until JS Task 13).

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: skills section — category grid with hex tag glow"
```

---

## Task 5: Experience Section

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add experience HTML after skills section**

```html
<!-- EXPERIENCE -->
<section class="section-wrap" id="experience">
  <div class="section">
    <p class="section-label reveal">03 ── Missions Completed</p>
    <h2 class="section-title reveal">MISSIONS LOG</h2>
    <div class="missions">

      <div class="mission-card reveal">
        <div class="mission-header">
          <span class="mission-number">MISSION 001</span>
          <span class="mission-year">2024</span>
        </div>
        <h3 class="mission-title">Software Engineering Intern</h3>
        <p class="mission-org">Ciara Tech</p>
        <p class="mission-reward">🏆 Reward: Computer Vision Pipeline shipped to production</p>
        <ul class="mission-bullets">
          <li>Engineered 2D floor plan → interactive 3D insights using OpenCV</li>
          <li>Cut manual interpretation effort by 50%</li>
          <li>Optimized pipelines and integrated responsive frontend</li>
        </ul>
      </div>

      <div class="mission-card reveal">
        <div class="mission-header">
          <span class="mission-number">MISSION 002</span>
          <span class="mission-year">2023</span>
        </div>
        <h3 class="mission-title">Web Development Intern</h3>
        <p class="mission-org">Lean Impeccable Technologies</p>
        <p class="mission-reward">🏆 Reward: Production-ready client websites delivered</p>
        <ul class="mission-bullets">
          <li>Built and shipped client-facing websites and dashboards</li>
          <li>Applied responsive design, version control, deployment workflows</li>
        </ul>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append experience CSS to `style.css`**

```css
/* ── Experience ── */
.missions { display: flex; flex-direction: column; gap: 1.5rem; }
.mission-card {
  background: var(--surface);
  border-left: 3px solid var(--purple);
  border-radius: 0 12px 12px 0;
  padding: 1.8rem 2rem;
  box-shadow: 0 0 20px rgba(123,47,255,0.1);
  position: relative; overflow: hidden;
}
.mission-card::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(123,47,255,0.05) 0%, transparent 60%);
  pointer-events: none;
}
.mission-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}
.mission-number {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--purple);
  letter-spacing: 3px;
}
.mission-year {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--muted);
}
.mission-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}
.mission-org {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
  margin-bottom: 0.8rem;
}
.mission-reward {
  font-size: 0.85rem;
  color: var(--mint);
  margin-bottom: 0.8rem;
  font-weight: 500;
}
.mission-bullets { display: flex; flex-direction: column; gap: 0.4rem; }
.mission-bullets li {
  font-size: 0.88rem;
  color: var(--muted);
  padding-left: 1rem;
  position: relative;
}
.mission-bullets li::before {
  content: '▸';
  position: absolute; left: 0;
  color: var(--purple);
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: 2 mission cards with 3px left purple border, subtle gradient overlay, mission reward in mint, bullet points with purple arrows.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: experience section — mission log cards"
```

---

## Task 6: Projects Section

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add projects HTML after experience section**

```html
<!-- PROJECTS -->
<section class="section-wrap section-wrap--alt" id="projects">
  <div class="section">
    <p class="section-label reveal">04 ── Achievements Unlocked</p>
    <h2 class="section-title reveal">PROJECTS</h2>
    <div class="projects-grid">

      <div class="project-card reveal" data-tilt>
        <div class="project-card-inner">
          <div class="project-badge">📋</div>
          <span class="project-tag tag--pink">⚡ LIVE PRODUCTION</span>
          <h3 class="project-name">ReNotify</h3>
          <p class="project-desc">OCR-driven bill reminder system with email parsing and automation.</p>
          <div class="project-stats">
            <span>70% setup reduction</span>
            <span>Multi-source ingestion</span>
            <span>OAuth Gmail API</span>
          </div>
          <div class="project-tech">
            <span class="tech-tag">Supabase</span>
            <span class="tech-tag">OCR</span>
            <span class="tech-tag">Node.js</span>
            <span class="tech-tag">OAuth</span>
          </div>
        </div>
      </div>

      <div class="project-card reveal" data-tilt>
        <div class="project-card-inner">
          <div class="project-badge">🚦</div>
          <span class="project-tag tag--pink">🤖 MULTI-AGENT AI</span>
          <h3 class="project-name">Urban Traffic Intelligence</h3>
          <p class="project-desc">4-agent traffic prediction platform with 93.7% accuracy.</p>
          <div class="project-stats">
            <span>48K+ records</span>
            <span>27 features</span>
            <span>1–3ms latency</span>
          </div>
          <div class="project-tech">
            <span class="tech-tag">Scikit-learn</span>
            <span class="tech-tag">Streamlit</span>
            <span class="tech-tag">Python</span>
          </div>
        </div>
      </div>

      <div class="project-card reveal" data-tilt>
        <div class="project-card-inner">
          <div class="project-badge">🏠</div>
          <span class="project-tag tag--mint">📊 ML PIPELINE</span>
          <h3 class="project-name">Zillow Zestimate Prediction</h3>
          <p class="project-desc">Ensemble ML pipeline on 2.9M records for real estate prediction.</p>
          <div class="project-stats">
            <span>2.9M+ records</span>
            <span>XGBoost + LightGBM</span>
            <span>Optuna tuning</span>
          </div>
          <div class="project-tech">
            <span class="tech-tag">Python</span>
            <span class="tech-tag">Scikit-learn</span>
            <span class="tech-tag">Stacking</span>
          </div>
        </div>
      </div>

      <div class="project-card reveal" data-tilt>
        <div class="project-card-inner">
          <div class="project-badge">🐄</div>
          <span class="project-tag tag--purple">🧠 DEEP LEARNING</span>
          <h3 class="project-name">Bovine Breed Classification</h3>
          <p class="project-desc">VGG16 transfer learning model for multi-class image classification.</p>
          <div class="project-stats">
            <span>Transfer Learning</span>
            <span>Early stopping</span>
            <span>LR scheduling</span>
          </div>
          <div class="project-tech">
            <span class="tech-tag">VGG16</span>
            <span class="tech-tag">OpenCV</span>
            <span class="tech-tag">TensorFlow</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append projects CSS to `style.css`**

```css
/* ── Projects ── */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
.project-card {
  background: var(--surface);
  border: 1px solid rgba(123,47,255,0.25);
  border-radius: 16px;
  box-shadow: 0 0 20px rgba(123,47,255,0.08);
  transition: box-shadow 0.3s;
  transform-style: preserve-3d;
  will-change: transform;
}
.project-card:hover { box-shadow: 0 0 35px rgba(123,47,255,0.25); }
.project-card-inner { padding: 1.8rem; }
.project-badge { font-size: 2rem; margin-bottom: 0.8rem; }
.project-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  letter-spacing: 1px;
  margin-bottom: 0.8rem;
}
.tag--pink   { background: rgba(255,62,108,0.12); color: var(--pink);   border: 1px solid rgba(255,62,108,0.3); }
.tag--mint   { background: rgba(0,255,178,0.1);   color: var(--mint);   border: 1px solid rgba(0,255,178,0.3); }
.tag--purple { background: rgba(123,47,255,0.12); color: var(--purple); border: 1px solid rgba(123,47,255,0.3); }
.project-name {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.project-desc {
  font-size: 0.85rem;
  color: var(--muted);
  line-height: 1.6;
  margin-bottom: 1rem;
}
.project-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.project-stats span {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--mint);
  background: rgba(0,255,178,0.06);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(0,255,178,0.15);
}
.project-tech { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--muted);
  background: rgba(90,90,122,0.15);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(90,90,122,0.3);
}

@media (max-width: 640px) {
  .projects-grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: 2×2 grid of cards, each with emoji, colored difficulty tag, mint stats, muted tech tags. Hover shows stronger glow.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: projects section — 4 achievement cards with stats"
```

---

## Task 7: Hackathons Section

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add hackathons HTML after projects section**

```html
<!-- HACKATHONS -->
<section class="section-wrap" id="hackathons">
  <div class="section">
    <p class="section-label reveal">05 ── Tournament Record</p>
    <h2 class="section-title reveal">🏆 TOURNAMENT HISTORY</h2>
    <div class="tournament">

      <div class="tourney-row tourney-row--gold reveal">
        <span class="tourney-rank">🥇</span>
        <div class="tourney-info">
          <h3 class="tourney-title">Meta × HuggingFace × PyTorch</h3>
          <span class="tourney-badge badge--gold">NATIONAL FINALIST</span>
          <p class="tourney-desc">Multi-agent RL environment for AI content optimization (80M+ creators). GRPO-trained LLM with 5 reward functions using HuggingFace TRL + Unsloth.</p>
        </div>
      </div>

      <div class="tourney-row tourney-row--silver reveal">
        <span class="tourney-rank">🥈</span>
        <div class="tourney-info">
          <h3 class="tourney-title">SRM Internal Hackathons</h3>
          <span class="tourney-badge badge--silver">3× PARTICIPANT</span>
          <p class="tourney-desc">Full-stack & AI rapid prototypes — 24 to 36 hour builds.</p>
        </div>
      </div>

      <div class="tourney-row tourney-row--bronze reveal">
        <span class="tourney-rank">🥉</span>
        <div class="tourney-info">
          <h3 class="tourney-title">Online Hackathon — Devpost / Unstop</h3>
          <span class="tourney-badge badge--bronze">COMPLETED</span>
          <p class="tourney-desc">Full-stack AI app in 24 hours — rapid prototyping + deployment.</p>
        </div>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append hackathons CSS to `style.css`**

```css
/* ── Hackathons ── */
.tournament { display: flex; flex-direction: column; gap: 1rem; }
.tourney-row {
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  background: var(--surface);
  border-radius: 12px;
  padding: 1.4rem 1.6rem;
  border: 1px solid rgba(123,47,255,0.15);
}
.tourney-row--gold   { border-color: rgba(255,215,0,0.3);   box-shadow: 0 0 15px rgba(255,215,0,0.05); }
.tourney-row--silver { border-color: rgba(192,192,192,0.25); }
.tourney-row--bronze { border-color: rgba(205,127,50,0.25); }
.tourney-rank { font-size: 2rem; flex-shrink: 0; line-height: 1; margin-top: 0.1rem; }
.tourney-title {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}
.tourney-badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  padding: 0.15rem 0.6rem;
  border-radius: 4px;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
}
.badge--gold   { background: rgba(255,215,0,0.12);  color: #FFD700; border: 1px solid rgba(255,215,0,0.3); }
.badge--silver { background: rgba(192,192,192,0.1); color: #C0C0C0; border: 1px solid rgba(192,192,192,0.3); }
.badge--bronze { background: rgba(205,127,50,0.1);  color: #CD7F32; border: 1px solid rgba(205,127,50,0.3); }
.tourney-desc { font-size: 0.83rem; color: var(--muted); line-height: 1.6; }

@media (max-width: 640px) {
  .tourney-row { flex-direction: column; gap: 0.6rem; }
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: 3 rows, gold border on row 1, medal emojis, correct badge colors (gold/silver/bronze).

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: hackathons section — tournament leaderboard"
```

---

## Task 8: Certifications Section

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add certifications HTML after hackathons**

```html
<!-- CERTIFICATIONS -->
<section class="section-wrap section-wrap--alt" id="certifications">
  <div class="section">
    <p class="section-label reveal">06 ── Badges Earned</p>
    <h2 class="section-title reveal">CERTIFICATIONS</h2>
    <div class="badge-shelf-wrapper reveal">
      <div class="badge-shelf">
        <div class="cert-badge cert--earned">
          <span class="cert-icon">✅</span>
          <span class="cert-name">Azure Data Fundamentals DP-900</span>
        </div>
        <div class="cert-badge cert--loading">
          <span class="cert-icon">🔄</span>
          <span class="cert-name">AWS Cloud Practitioner</span>
          <span class="cert-loading">LOADING...</span>
        </div>
        <div class="cert-badge cert--loading">
          <span class="cert-icon">🔄</span>
          <span class="cert-name">GitHub MongoDB</span>
          <span class="cert-loading">LOADING...</span>
        </div>
        <!-- duplicated for seamless loop -->
        <div class="cert-badge cert--earned">
          <span class="cert-icon">✅</span>
          <span class="cert-name">Azure Data Fundamentals DP-900</span>
        </div>
        <div class="cert-badge cert--loading">
          <span class="cert-icon">🔄</span>
          <span class="cert-name">AWS Cloud Practitioner</span>
          <span class="cert-loading">LOADING...</span>
        </div>
        <div class="cert-badge cert--loading">
          <span class="cert-icon">🔄</span>
          <span class="cert-name">GitHub MongoDB</span>
          <span class="cert-loading">LOADING...</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append certifications CSS to `style.css`**

```css
/* ── Certifications ── */
.badge-shelf-wrapper {
  overflow: hidden;
  position: relative;
}
.badge-shelf-wrapper::before,
.badge-shelf-wrapper::after {
  content: '';
  position: absolute;
  top: 0; bottom: 0;
  width: 80px;
  z-index: 1;
  pointer-events: none;
}
.badge-shelf-wrapper::before { left: 0;  background: linear-gradient(90deg,  var(--bg), transparent); }
.badge-shelf-wrapper::after  { right: 0; background: linear-gradient(-90deg, var(--bg), transparent); }
.badge-shelf {
  display: flex;
  gap: 1.2rem;
  width: max-content;
  animation: marquee 20s linear infinite;
  padding: 1rem 0;
}
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.cert-badge {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.4rem;
  border-radius: 10px;
  background: var(--surface);
  white-space: nowrap;
  flex-shrink: 0;
}
.cert--earned {
  border: 1px solid rgba(0,255,178,0.35);
  box-shadow: 0 0 12px rgba(0,255,178,0.1);
}
.cert--loading {
  border: 1px solid rgba(90,90,122,0.35);
  opacity: 0.75;
}
.cert-icon { font-size: 1.1rem; }
.cert-name { font-family: var(--font-mono); font-size: 0.72rem; color: var(--text); }
.cert-loading {
  font-family: var(--font-mono);
  font-size: 0.55rem;
  color: var(--pink);
  animation: loadingPulse 1.2s ease-in-out infinite;
  margin-left: 0.3rem;
}
@keyframes loadingPulse {
  0%, 100% { opacity: 0.4; }
  50%       { opacity: 1; }
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: horizontal auto-scrolling shelf. Azure badge with green border. AWS + MongoDB badges muted with pulsing pink "LOADING...". Fade edges on left and right.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: certifications section — auto-scroll badge shelf with loading pulse"
```

---

## Task 9: About Section

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add about HTML after certifications**

```html
<!-- ABOUT -->
<section class="section-wrap" id="about">
  <div class="section">
    <p class="section-label reveal">07 ── Player Profile</p>
    <h2 class="section-title reveal">ABOUT ME</h2>
    <div class="player-card reveal">

      <div class="player-avatar-col">
        <div class="avatar-frame">
          <img src="avatar.png" alt="Vajeeda Shaik" class="avatar-img">
        </div>
        <div class="player-contact">
          <a href="https://github.com/vajeedashaik" target="_blank" rel="noopener" class="contact-btn">⌥ GitHub</a>
          <a href="https://www.linkedin.com/in/vajeeda-shaik-344774279/" target="_blank" rel="noopener" class="contact-btn">◈ LinkedIn</a>
          <a href="mailto:vajeeda.mastan@gmail.com" class="contact-btn">✉ Email</a>
        </div>
      </div>

      <div class="player-stats-col">
        <div class="stat-block">
          <div class="stat-row"><span class="stat-key">NAME</span><span class="stat-val">Vajeeda Shaik</span></div>
          <div class="stat-row"><span class="stat-key">CLASS</span><span class="stat-val">Full-Stack &amp; AI Engineer</span></div>
          <div class="stat-row"><span class="stat-key">LEVEL</span><span class="stat-val">B.Tech CSE Cloud Computing — SRM KTR</span></div>
          <div class="stat-row"><span class="stat-key">LOCATION</span><span class="stat-val">Chennai, India</span></div>
          <div class="stat-row"><span class="stat-key">STATUS</span><span class="stat-val stat-open">Open to Opportunities ✅</span></div>
        </div>
        <div class="xp-bars">
          <div class="xp-item">
            <div class="xp-label"><span>AI/ML Engineering</span><span class="xp-pct">80%</span></div>
            <div class="xp-track"><div class="xp-fill" data-width="80"></div></div>
          </div>
          <div class="xp-item">
            <div class="xp-label"><span>Full-Stack Dev</span><span class="xp-pct">80%</span></div>
            <div class="xp-track"><div class="xp-fill" data-width="80"></div></div>
          </div>
          <div class="xp-item">
            <div class="xp-label"><span>Cloud &amp; Serverless</span><span class="xp-pct">70%</span></div>
            <div class="xp-track"><div class="xp-fill" data-width="70"></div></div>
          </div>
          <div class="xp-item">
            <div class="xp-label"><span>Computer Vision</span><span class="xp-pct">60%</span></div>
            <div class="xp-track"><div class="xp-fill" data-width="60"></div></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append about CSS to `style.css`**

```css
/* ── About ── */
.player-card {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 3rem;
  background: var(--surface);
  border: 1px solid rgba(123,47,255,0.2);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 0 40px rgba(123,47,255,0.08);
}
.avatar-frame {
  width: 220px; height: 220px;
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid var(--purple);
  box-shadow: 0 0 30px rgba(123,47,255,0.5), 0 0 60px rgba(123,47,255,0.2);
  margin: 0 auto 1.5rem;
}
.avatar-img { width: 100%; height: 100%; object-fit: cover; }
.player-contact { display: flex; flex-direction: column; gap: 0.6rem; }
.contact-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: rgba(123,47,255,0.1);
  border: 1px solid rgba(123,47,255,0.25);
  color: var(--text);
  transition: box-shadow 0.2s, background 0.2s, color 0.2s;
  cursor: none;
}
.contact-btn:hover {
  background: rgba(123,47,255,0.2);
  box-shadow: 0 0 12px rgba(123,47,255,0.3);
  color: var(--mint);
}
.stat-block { margin-bottom: 2rem; }
.stat-row {
  display: flex;
  gap: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(90,90,122,0.15);
  font-family: var(--font-mono);
  font-size: 0.78rem;
}
.stat-key { color: var(--muted); min-width: 90px; flex-shrink: 0; }
.stat-val { color: var(--text); }
.stat-open { color: var(--mint); }
.xp-bars { display: flex; flex-direction: column; gap: 1rem; }
.xp-label {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
  margin-bottom: 0.4rem;
}
.xp-pct { color: var(--mint); }
.xp-track {
  height: 8px;
  background: rgba(90,90,122,0.2);
  border-radius: 999px;
  overflow: hidden;
}
.xp-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, var(--purple), var(--mint));
  border-radius: 999px;
  transition: width 1.2s ease-out;
  box-shadow: 0 0 8px rgba(0,255,178,0.4);
}

@media (max-width: 768px) {
  .player-card { grid-template-columns: 1fr; }
  .avatar-frame { width: 160px; height: 160px; }
  .player-contact { align-items: center; }
}
```

- [ ] **Step 3: Open in browser and verify**

Expected: 2-column player card. XP bars render at 0 width (JS fills in Task 15). Contact buttons with purple hover. Stat rows in mono font.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: about section — player profile card with XP bar containers"
```

---

## Task 10: Footer

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add footer HTML after about section, before `<script>`**

```html
<!-- FOOTER -->
<footer class="footer">
  <div class="scanlines scanlines--footer"></div>
  <div class="footer-inner">
    <p class="footer-text">VAJEEDA SHAIK © 2025 — GAME OVER? NOT YET.</p>
    <div class="footer-links">
      <a href="https://github.com/vajeedashaik" target="_blank" rel="noopener" class="footer-link">GitHub</a>
      <span class="footer-sep">·</span>
      <a href="https://www.linkedin.com/in/vajeeda-shaik-344774279/" target="_blank" rel="noopener" class="footer-link">LinkedIn</a>
      <span class="footer-sep">·</span>
      <a href="mailto:vajeeda.mastan@gmail.com" class="footer-link">Email</a>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Append footer CSS to `style.css`**

```css
/* ── Footer ── */
.footer {
  position: relative;
  padding: 3rem 2rem;
  border-top: 1px solid rgba(123,47,255,0.15);
  overflow: hidden;
}
.scanlines--footer {
  position: absolute; inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent, transparent 2px,
    rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px
  );
  pointer-events: none;
}
.footer-inner {
  position: relative; z-index: 1;
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 1rem;
}
.footer-text {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  letter-spacing: 2px;
}
.footer-links { display: flex; align-items: center; gap: 0.75rem; }
.footer-link {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--purple);
  transition: color 0.2s, text-shadow 0.2s;
}
.footer-link:hover { color: var(--mint); text-shadow: 0 0 8px var(--mint); }
.footer-sep { color: var(--muted); font-size: 0.7rem; }
```

- [ ] **Step 3: Open in browser, scroll to bottom and verify**

Expected: dark footer, centered mono text, GitHub/LinkedIn/Email links in purple, scanlines faintly visible on the background.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat: footer — game over tagline, social links, scanlines"
```

---

## Task 11: JS — Typewriter Effect

**Files:**
- Modify: `main.js` — replace `initTypewriter()` stub

- [ ] **Step 1: Replace `initTypewriter` stub in `main.js`**

```js
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const text = 'Full-Stack & AI Engineer';
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      setTimeout(type, 80);
    }
  }
  setTimeout(type, 600);
}
```

- [ ] **Step 2: Open in browser and verify**

Expected: "Full-Stack & AI Engineer" types out character by character at ~80ms/char starting 600ms after page load. Blinking `|` cursor persists after.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: typewriter animation for hero subtitle"
```

---

## Task 12: JS — Scroll Reveal

**Files:**
- Modify: `main.js` — replace `initScrollReveal()` stub

- [ ] **Step 1: Replace `initScrollReveal` stub in `main.js`**

```js
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = Array.from(
        entry.target.parentElement.querySelectorAll('.reveal')
      );
      const order = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${order * 0.1}s`;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  elements.forEach(el => observer.observe(el));
}
```

- [ ] **Step 2: Open in browser and verify**

Scroll from top to bottom. Each `.reveal` element should fade in + slide up as it enters the viewport. Multiple siblings in same container stagger by 0.1s each.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: scroll reveal with Intersection Observer and 0.1s stagger"
```

---

## Task 13: JS — Project Card 3D Tilt

**Files:**
- Modify: `main.js` — replace `initCardTilt()` stub

- [ ] **Step 1: Replace `initCardTilt` stub in `main.js`**

```js
function initCardTilt() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const rotX = -dy * 8;
      const rotY =  dx * 8;
      card.style.transform =
        `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}
```

- [ ] **Step 2: Open in browser, hover over project cards and verify**

Expected: each project card tilts in 3D as mouse crosses it (max ±8deg on each axis). Subtle scale-up. Returns flat on mouse leave.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: 3D perspective tilt on project cards"
```

---

## Task 14: JS — XP Bar Animation

**Files:**
- Modify: `main.js` — replace `initXPBars()` stub

- [ ] **Step 1: Replace `initXPBars` stub in `main.js`**

```js
function initXPBars() {
  const fills = document.querySelectorAll('.xp-fill');
  if (!fills.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill = entry.target;
      fill.style.width = `${fill.dataset.width}%`;
      observer.unobserve(fill);
    });
  }, { threshold: 0.5 });
  fills.forEach(fill => {
    fill.style.width = '0%';
    observer.observe(fill);
  });
}
```

- [ ] **Step 2: Open in browser, scroll to About section and verify**

Expected: all 4 XP bars are invisible width at start. When About section enters viewport, each bar animates from 0 to its `data-width` value (80/80/70/60%) over 1.2s ease-out (CSS transition already defined in Task 9).

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: XP bar fill animation triggered by scroll"
```

---

## Task 15: JS — Nav Active State + Hamburger

**Files:**
- Modify: `main.js` — replace `initNav()` stub

- [ ] **Step 1: Replace `initNav` stub in `main.js`**

```js
function initNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(
        `.nav-links a[data-section="${entry.target.id}"]`
      );
      if (active) active.classList.add('active');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  const hamburger  = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');

  if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinksEl.classList.toggle('open');
    });
    navLinksEl.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksEl.classList.remove('open');
      });
    });
  }
}
```

- [ ] **Step 2: Open in browser and verify**

Desktop: scroll through sections — active nav link turns mint. 
Mobile (resize to < 640px): hamburger button visible. Click opens/closes dropdown. Clicking a link closes the menu.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: nav active section highlight and hamburger toggle"
```

---

## Task 16: Responsive CSS Sweep

**Files:**
- Modify: `style.css` — append final responsive rules

- [ ] **Step 1: Append to `style.css`**

```css
/* ── Responsive ── */
@media (max-width: 640px) {
  .section-wrap { padding: 4rem 1.2rem; }
  .hero-name { letter-spacing: 1px; }
  .hero-chips { flex-direction: column; align-items: center; }
  .hero-ctas  { flex-direction: column; align-items: center; }
  .skills-grid { grid-template-columns: 1fr; }
  .section-title { font-size: 1.5rem; }
  .mission-card { padding: 1.2rem 1rem; }
  .stat-row { flex-direction: column; gap: 0.2rem; }
  .stat-key { min-width: unset; }
}

@media (min-width: 641px) and (max-width: 1024px) {
  .player-card { grid-template-columns: 220px 1fr; gap: 2rem; }
}
```

- [ ] **Step 2: Test in DevTools at 375px (iPhone SE), 768px (iPad), 1280px (desktop)**

375px: single-column skills, stacked hero chips and CTAs, stacked stat rows.
768px: 2-col projects, horizontal player card.
1280px: full layout, no overflow.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: responsive breakpoints — mobile and tablet"
```

---

## Task 17: Avatar + Final Verification

**Files:**
- Add: `avatar.png`

- [ ] **Step 1: Copy the pixel arcade portrait into the portfolio root as `avatar.png`**

Folder should look like:
```
portfolio/
├── index.html
├── style.css
├── main.js
└── avatar.png
```

- [ ] **Step 2: Full-page walkthrough in browser**

Check each section in order:
1. **Hero** — name gradient renders, typewriter animates (~600ms), 3 floating shapes drift, chips + buttons visible, scroll indicator pulses
2. **Skills** — 6 category cards, skill tags glow on hover
3. **Experience** — 2 mission cards with purple left border, mint reward text
4. **Projects** — 2×2 grid, 3D tilt on hover, colored tags correct (pink/mint/purple)
5. **Hackathons** — gold/silver/bronze medal rows
6. **Certifications** — badge shelf auto-scrolling, "LOADING..." pulsing pink
7. **About** — avatar in glowing frame, XP bars fill on scroll, contact buttons work
8. **Footer** — links go to correct URLs

- [ ] **Step 3: Check console for errors**

Open DevTools (F12) → Console. Expected: zero errors. If `avatar.png` 404s, verify filename matches exactly.

- [ ] **Step 4: Final commit**

```bash
git add avatar.png
git commit -m "feat: portfolio complete — all sections, animations, and avatar"
```
