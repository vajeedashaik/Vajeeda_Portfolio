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
function initScrollReveal() {} // implemented in Task 12
function initCardTilt() {}     // implemented in Task 13
function initXPBars() {}       // implemented in Task 14
function initNav() {}          // implemented in Task 15
