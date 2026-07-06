// ============================================================
// Mohiey Elkhiouty — Portfolio interactions
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  // page load fade
  requestAnimationFrame(() => document.body.classList.add('page-ready'));

  // nav background on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // active nav link by current page
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // mobile burger toggle
  const burger = document.querySelector('.nav-burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      burger.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
      })
    );
  }

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  // auto-load real project covers (video first, then image) if present in
  // assets/projects — falls back silently to the SVG placeholder in the markup.
  // Elements are attached to the DOM (hidden) before loading, since some
  // browsers won't fully fetch/play a detached <video>.
  document.querySelectorAll('[data-cover]').forEach(el => {
    const name = el.getAttribute('data-cover');
    const imgExts = ['jpg', 'jpeg', 'png', 'webp'];

    const reveal = (mediaEl) => {
      const svg = el.querySelector('svg');
      if (svg) svg.remove();
      mediaEl.style.opacity = '1';
      if (mediaEl.tagName === 'VIDEO') mediaEl.play().catch(() => {});
    };

    function tryImage(i){
      if (i >= imgExts.length) return; // nothing found — SVG placeholder stays
      const img = new Image();
      img.className = 'card-media-real';
      img.alt = name.replace(/-/g, ' ');
      img.style.opacity = '0';
      img.style.transition = 'opacity .3s ease';
      img.onload = () => reveal(img);
      img.onerror = () => { img.remove(); tryImage(i + 1); };
      el.insertBefore(img, el.firstChild);
      img.src = `assets/projects/${name}-cover.${imgExts[i]}`;
    }

    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.className = 'card-media-real';
    video.style.opacity = '0';
    video.style.transition = 'opacity .3s ease';
    video.addEventListener('loadeddata', () => reveal(video), { once: true });
    video.addEventListener('error', () => { video.remove(); tryImage(0); }, { once: true });
    el.insertBefore(video, el.firstChild);
    video.src = `assets/projects/${name}-cover.mp4`;
  });


  // current year in footer
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});
