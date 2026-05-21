/* ============================================================
   語音研究所 — Global Script
   ============================================================ */

(function () {
  'use strict';

  // ----- Mobile nav toggle -----
  function initMobileNav() {
    const btn  = document.querySelector('.nav__hamburger');
    const menu = document.querySelector('.nav__mobile');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', false);
      }
    });
  }

  // ----- Scroll-triggered fade-up for cards -----
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.corpus-card, .area-card, .pub-item, .value-item, .research-block');
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(14px)';
      el.style.transition = 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)';
      obs.observe(el);
    });
  }

  // ----- Corpus filter buttons -----
  function initFilter() {
    const btns  = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.corpus-card');
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        cards.forEach(function (card) {
          if (filter === 'all' || card.dataset.tags.includes(filter)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ----- Contact form submit (UI only) -----
  function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✓ Sent';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = btn.dataset.label || 'Submit';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // ----- Lang select hover -----
  function initLangSelect() {
    const items = document.querySelectorAll('.lang-select__item');
    items.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        items.forEach(function (i) {
          if (i !== item) i.style.opacity = '0.5';
        });
      });
      item.addEventListener('mouseleave', function () {
        items.forEach(function (i) { i.style.opacity = ''; });
      });
    });
  }

  // ----- Init -----
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initScrollReveal();
    initFilter();
    initContactForm();
    initLangSelect();
  });
})();
