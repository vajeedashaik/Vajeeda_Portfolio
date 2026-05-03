document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initTypewriter();
  initScrollReveal();
  initCardTilt();
  initXPBars();
  initNav();
  initPixelSprites();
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
function initCardTilt() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (!card.classList.contains('revealed')) return;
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
function initNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const active = document.querySelector(
        `.nav-links a[data-section="${entry.target.id}"]`
      );
      if (active) {
        navLinks.forEach(a => a.classList.remove('active'));
        active.classList.add('active');
      }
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

function initPixelSprites() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'pixel-sprites';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;image-rendering:pixelated';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => {
    resize();
    entities.forEach(e => {
      e.x = Math.random() * canvas.width;
      e.y = Math.random() * canvas.height;
    });
  });

  const SPRITES = {
    invader: {
      pixels: [
        [0,1,0,1,0],
        [1,1,1,1,1],
        [1,0,1,0,1],
        [0,1,1,1,0],
        [1,0,0,0,1],
      ],
      color: '#7B2FFF'
    },
    star: {
      pixels: [
        [0,0,1,0,0],
        [0,1,1,1,0],
        [1,1,1,1,1],
        [0,1,1,1,0],
        [0,0,1,0,0],
      ],
      color: '#00FFB2'
    },
    heart: {
      pixels: [
        [0,1,0,1,0],
        [1,1,1,1,1],
        [1,1,1,1,1],
        [0,1,1,1,0],
        [0,0,1,0,0],
      ],
      color: '#FF3E6C'
    },
    coin: {
      pixels: [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [1,0,1,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
      ],
      color: '#FFD700'
    }
  };

  const spriteKeys = Object.keys(SPRITES);

  const entities = Array.from({ length: 25 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    sprite: spriteKeys[Math.floor(Math.random() * spriteKeys.length)],
    scale: Math.random() > 0.5 ? 2 : 3,
    opacity: 0.12 + Math.random() * 0.18
  }));

  const mouse = { x: -999, y: -999 };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function drawSprite(x, y, spriteKey, scale, opacity) {
    const s = SPRITES[spriteKey];
    ctx.globalAlpha = opacity;
    ctx.fillStyle = s.color;
    s.pixels.forEach((row, ry) => {
      row.forEach((cell, rx) => {
        if (cell) {
          ctx.fillRect(Math.round(x + rx * scale), Math.round(y + ry * scale), scale, scale);
        }
      });
    });
    ctx.globalAlpha = 1;
  }

  function loop() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    entities.forEach(e => {
      const dx = e.x - mouse.x, dy = e.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 80 && dist > 0) {
        e.vx += (dx / dist) * 0.5;
        e.vy += (dy / dist) * 0.5;
      }
      e.vx *= 0.97;
      e.vy *= 0.97;
      e.x += e.vx;
      e.y += e.vy;
      if (e.x < -20) e.x = w + 20;
      if (e.x > w + 20) e.x = -20;
      if (e.y < -20) e.y = h + 20;
      if (e.y > h + 20) e.y = -20;
      drawSprite(e.x, e.y, e.sprite, e.scale, e.opacity);
    });
    requestAnimationFrame(loop);
  }
  loop();
}
