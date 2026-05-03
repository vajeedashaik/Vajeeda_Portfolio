Build a single-page, fully responsive portfolio website for Vajeeda Shaik — 
a Full-Stack & AI Engineer — that fuses Google Arcade's gamified achievement 
aesthetic with Juan Mora's cinematic scroll-driven design language.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Color Palette (dark-first):
  - Background:  #0A0A0F (near-black void)
  - Surface:     #12121A (card backgrounds)
  - Accent 1:    #7B2FFF (arcade purple — primary glow)
  - Accent 2:    #00FFB2 (neon mint — highlights & XP bars)
  - Accent 3:    #FF3E6C (hot pink — badges, alerts, pings)
  - Text:        #E8E8FF (soft white)
  - Muted:       #5A5A7A (secondary text)

Typography:
  - Display: "Space Grotesk" or "Outfit" (Google Fonts) — bold, modern
  - Mono/Code labels: "JetBrains Mono" — for skill tags and stat numbers
  - Body: "Inter" or "DM Sans"

Visual Language:
  - Floating geometric shapes (hexagons, pills, circles) that drift/pulse 
    in the background — similar to juanmora.co's scrolling shape system
  - Pixel-style decorative accents (tiny 4px dot grids, scanline overlays 
    at low opacity) to echo Google Arcade's retro-game aesthetic
  - Glowing neon borders on cards (box-shadow with accent colors)
  - Achievement/badge UI components: rounded rectangles with icons, 
    XP-style progress bars, star ratings — lifted from arcade games
  - Smooth GSAP-style scroll reveals: elements fade-in + slide-up as 
    user scrolls into view (use Intersection Observer API)
  - Cursor: custom glowing dot cursor that changes color when hovering 
    interactive elements

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTIONS & CONTENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. HERO — "INSERT COIN TO CONTINUE"
   - Full-screen section. Dark background with animated floating shapes 
     (hexagons, circles, pills) using CSS keyframe animations.
   - Large display text, typing-animation style:
       "VAJEEDA SHAIK"  (massive, bold)
       "Full-Stack & AI Engineer"  (subtitle in accent mint)
   - Below: a row of 3 glowing stat chips:
       🎮 LEVEL: Final Year UG  |  ⚡ CLASS: AI + Cloud  |  📍 Chennai, India
   - Two CTA buttons styled as arcade action buttons:
       [▶ VIEW PROJECTS]  (purple glow)   [✉ CONTACT]  (mint outline)
   - Bottom: animated scroll indicator — a glowing arrow with text 
     "SCROLL TO EXPLORE" in mono font

2. SKILLS — "UNLOCKED ABILITIES"
   - Section header: "SKILL TREE" with a pixel-grid underline
   - Render skills as a visual skill tree or hexagonal grid, grouped 
     by category. Each hexagon is a skill with a glow on hover.
   - Categories:
       • Languages:  Python, JavaScript, SQL, HTML/CSS
       • Frontend:   React.js, Tailwind CSS, Figma, Streamlit
       • Backend:    Node.js, Supabase, REST APIs, MySQL, PostgreSQL
       • AI/ML:      Scikit-learn, XGBoost, LightGBM, CatBoost, Optuna
       • CV:         OpenCV, OCR, VGG16, Transfer Learning
       • Cloud:      Serverless, CI/CD, Git, GitHub, Cloud Deployment
   - Each skill hexagon should have a small glow pulse animation.
   - Use JetBrains Mono font for all skill labels.

3. EXPERIENCE — "MISSIONS COMPLETED"
   - Style as a game mission log / quest log panel.
   - Two cards (dark surface, glowing left border in accent purple):

     MISSION 001 — Software Engineering Intern
     Ciara Tech | 2024
     🏆 Reward: Computer Vision Pipeline shipped to production
     • Engineered 2D floor plan → interactive 3D insights using OpenCV
     • Cut manual interpretation effort by 50%
     • Optimized pipelines and integrated responsive frontend

     MISSION 002 — Web Development Intern
     Lean Impeccable Technologies | 2023
     🏆 Reward: Production-ready client websites delivered
     • Built and shipped client-facing websites and dashboards
     • Applied responsive design, version control, deployment workflows

4. PROJECTS — "ACHIEVEMENTS UNLOCKED"
   - Grid of 4 project cards, styled as achievement cards from Google Arcade.
   - Each card has: a glow border, an icon/emoji badge in top-left corner, 
     project name in bold, a difficulty/type tag (e.g., "⚡ LIVE PROD", 
     "🤖 ML PIPELINE", "🏙️ MULTI-AGENT"), a 2-line description, 
     and a "STATS" row showing key metrics.
   - Cards have a subtle tilt on hover (CSS transform: perspective + rotateX/Y).

   Card 1 — ReNotify
   Badge: 📋 | Tag: ⚡ LIVE PRODUCTION
   Desc: OCR-driven bill reminder system with email parsing and automation.
   Stats: 70% setup reduction | Multi-source ingestion | OAuth Gmail API
   Tech: Supabase Edge Functions, OCR, Node.js, OAuth

   Card 2 — Urban Traffic Intelligence System
   Badge: 🚦 | Tag: 🤖 MULTI-AGENT AI
   Desc: 4-agent traffic prediction platform with 93.7% accuracy.
   Stats: 48K+ records | 27 features | 1-3ms latency | 18+ visualizations
   Tech: Scikit-learn, Streamlit, Python, Ensemble ML

   Card 3 — Zillow Zestimate Error Prediction
   Badge: 🏠 | Tag: 📊 ML PIPELINE
   Desc: Ensemble ML pipeline on 2.9M records for real estate prediction.
   Stats: 2.9M+ records | XGBoost + LightGBM + CatBoost | Optuna tuning
   Tech: Python, Scikit-learn, Cross-validation, Stacking

   Card 4 — Bovine Breed Classification (Smart India Hackathon)
   Badge: 🐄 | Tag: 🧠 DEEP LEARNING
   Desc: VGG16 transfer learning model for multi-class image classification.
   Stats: Transfer Learning | Early stopping | Learning rate scheduling
   Tech: VGG16, OpenCV, Data Augmentation, TensorFlow/Keras

5. HACKATHONS — "TOURNAMENT RECORD"
   - Styled as a leaderboard / tournament bracket panel.
   - Section header: "TOURNAMENT HISTORY" with a trophy icon.
   - Three entries displayed as leaderboard rows with rank badges:

     🥇 #1  Meta × HuggingFace × PyTorch — NATIONAL FINALIST
     Multi-agent RL environment for AI content optimization (80M+ creators)
     Built GRPO-trained LLM with 5 reward functions | HuggingFace TRL + Unsloth

     🥈 #2  SRM Internal Hackathons — 3x PARTICIPANT
     Full-stack & AI rapid prototypes | 24-36 hour builds

     🥉 #3  Online Hackathon (Devpost/Unstop) — COMPLETED
     Full-stack AI app in 24 hours | Rapid prototyping + deployment

6. CERTIFICATIONS — "BADGES EARNED"
   - A horizontal scrolling badge shelf (marquee-style, auto-scroll).
   - Each badge is a rounded card with an icon and name:
     ✅ Azure Data Fundamentals DP-900
     🔄 AWS Cloud Practitioner (In Progress)
     🔄 GitHub MongoDB (In Progress)
   - In-progress badges have a pulsing "LOADING..." indicator overlay.

7. ABOUT / STATS — "PLAYER PROFILE"
   - Player card layout (like a trading card or RPG character sheet):
   - Left: Avatar placeholder (geometric avatar or initials "VS" in 
     a glowing hexagon frame)
   - Right: Stats panel:
       NAME:     Vajeeda Shaik
       CLASS:    Full-Stack & AI Engineer
       LEVEL:    B.Tech CSE Cloud Computing — SRM KTR
       LOCATION: Chennai, India
       STATUS:   Open to Opportunities ✅
       XP BARS:  (animated fill-on-scroll)
         AI/ML Engineering       ████████░░  80%
         Full-Stack Dev          ████████░░  80%
         Cloud & Serverless      ███████░░░  70%
         Computer Vision         ██████░░░░  60%
   - Contact links styled as game controller buttons:
     [GitHub]  [LinkedIn]  [Email]

8. FOOTER
   - Dark, minimal. Centered text:
     "VAJEEDA SHAIK © 2025 — GAME OVER? NOT YET."
   - Social icon row: GitHub, LinkedIn, Email
   - A subtle scanline texture overlay on the footer background.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ANIMATIONS & INTERACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Floating shapes in hero: CSS @keyframes with translateY, rotate, scale 
  — different speeds per shape (8s, 12s, 15s) to feel organic
- Scroll reveal: Intersection Observer API — fade-in + translateY(30px→0) 
  on each section element as it enters viewport
- Project cards: CSS perspective tilt on mousemove (use JS to get 
  mouse position relative to card center, apply rotateX/Y transform)
- XP bars in About: fill animation triggers when section scrolls into view 
  (width: 0% → target% over 1.2s ease-out)
- Skill hexagons: glow pulse using box-shadow animation on hover
- Hero typing animation: use a JS typewriter effect on the subtitle line
- Cursor: replace default cursor with a 12px glowing circle that follows 
  mouse position using requestAnimationFrame; scale up on hover over 
  clickable elements
- Badge shelf: CSS animation: marquee-scroll infinite linear 20s

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK (for implementation)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Pure HTML + CSS + Vanilla JS  (single .html file, no build tools needed)
  OR React .jsx single component with Tailwind CSS
- Google Fonts: Space Grotesk, JetBrains Mono, Inter
- No external animation libraries required — use CSS keyframes + 
  Intersection Observer for all scroll animations
- All assets inline (no image files needed — use CSS shapes, SVG, 
  and emoji icons for visual elements)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TONE & FEEL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Imagine a game character select screen meets a senior engineer's portfolio.
Dark, cinematic, premium — but with arcade energy: glowing edges, 
pixel-grid textures, XP bars, achievement badges, quest log cards.
Every scroll should feel like leveling up. Every section should feel 
like unlocking a new achievement.