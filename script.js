// KURATOR static site interactions

// Sticky header scroll state
const header = document.getElementById('site-header');
const onScroll = () => {
  if (window.scrollY > 24) header.classList.add('is-scrolled');
  else header.classList.remove('is-scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Disclosure (What's included)
const btn = document.querySelector('.disclosure__btn');
const panel = document.getElementById('included');
btn?.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  if (open) {
    panel.style.maxHeight = '0px';
    panel.addEventListener('transitionend', function h() { panel.hidden = true; panel.removeEventListener('transitionend', h); });
  } else {
    panel.hidden = false;
    requestAnimationFrame(() => { panel.style.maxHeight = panel.scrollHeight + 'px'; });
  }
});

// Before/After slider
(function () {
  const frame = document.getElementById('ba');
  if (!frame) return;
  const beforeWrap = frame.querySelector('.ba__before-wrap');
  const divider = frame.querySelector('.ba__divider');
  const handle = frame.querySelector('.ba__handle');
  let dragging = false;

  const setPos = (clientX) => {
    const rect = frame.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    beforeWrap.style.width = pct + '%';
    divider.style.left = pct + '%';
    handle.style.left = pct + '%';
    handle.setAttribute('aria-valuenow', String(Math.round(pct)));
  };

  const start = (e) => { dragging = true; const x = e.touches ? e.touches[0].clientX : e.clientX; setPos(x); };
  const move = (e) => { if (!dragging) return; const x = e.touches ? e.touches[0].clientX : e.clientX; setPos(x); };
  const end = () => { dragging = false; };

  frame.addEventListener('mousedown', start);
  frame.addEventListener('touchstart', start, { passive: true });
  window.addEventListener('mousemove', move);
  window.addEventListener('touchmove', move, { passive: true });
  window.addEventListener('mouseup', end);
  window.addEventListener('touchend', end);

  handle.addEventListener('keydown', (e) => {
    const cur = parseInt(handle.getAttribute('aria-valuenow') || '50', 10);
    let next = cur;
    if (e.key === 'ArrowLeft') next = Math.max(0, cur - 4);
    if (e.key === 'ArrowRight') next = Math.min(100, cur + 4);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = 100;
    if (next !== cur) {
      beforeWrap.style.width = next + '%';
      divider.style.left = next + '%';
      handle.style.left = next + '%';
      handle.setAttribute('aria-valuenow', String(next));
    }
  });
})();

// Footer year
document.getElementById('yr').textContent = new Date().getFullYear();
