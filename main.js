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

  // safety net: force-reveal anything still hidden after 1.5s
  // (guards against edge cases where an element never registers as
  // intersecting, which would otherwise leave it permanently invisible)
  setTimeout(() => {
    revealEls.forEach(el => el.classList.add('in'));
  }, 1500);

  // current year in footer
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});