/* ==========================================================================
   PILIGRIM — shared scripts
   ========================================================================== */
(function () {
  'use strict';

  // ---------- Mobile menu ----------
  const toggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('is-open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('is-open'))
    );
  }

  // ---------- Header shadow on scroll ----------
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(33,26,81,0.08)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Highlight active nav link ----------
  (function () {
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-links > li > a[href]').forEach(a => {
      const href = (a.getAttribute('href') || '').split('#')[0].toLowerCase();
      if (href && href === path) a.classList.add('is-active');
    });
  })();

  // ---------- People tabs ----------
  (function () {
    const tabs = document.querySelectorAll('.people-tab');
    const panels = document.querySelectorAll('.people-panel');
    if (!tabs.length) return;
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => {
          const on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === target));
        document.querySelectorAll('.member-detail.is-active').forEach(d => d.classList.remove('is-active'));
        const input = document.getElementById('nav-search-input');
        if (input && typeof doSearch === 'function') { input.value = ''; doSearch(''); }
      });
    });

    // Open a specific tab from a URL hash (e.g. people.html#staff)
    const hash = location.hash.replace('#', '');
    if (hash) {
      const tab = document.querySelector('.people-tab[data-tab="' + hash + '"]');
      if (tab) tab.click();
    }
  })();

  // ---------- Member detail: show only the target ----------
  function showDetail(id) {
    document.querySelectorAll('.member-detail').forEach(d =>
      d.classList.toggle('is-active', '#' + d.id === id)
    );
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#person-"]');
    if (!link) return;
    setTimeout(() => showDetail(link.getAttribute('href')), 0);
  });
  // Open detail on load if URL hash points to a person
  window.addEventListener('load', () => {
    if (location.hash.startsWith('#person-')) showDetail(location.hash);
  });

  // ---------- Back link: hide detail ----------
  document.addEventListener('click', e => {
    if (e.target.closest('a.back')) {
      setTimeout(() => {
        document.querySelectorAll('.member-detail.is-active').forEach(d => d.classList.remove('is-active'));
      }, 0);
    }
  });

  // ---------- Search ----------
  const wrap = document.getElementById('nav-search');
  const btn = document.getElementById('nav-search-btn');
  const input = document.getElementById('nav-search-input');
  const clear = document.getElementById('nav-search-clear');

  window.doSearch = function (q) {
    q = (q || '').trim().toLowerCase();
    const searchable = document.querySelectorAll('[data-search]');
    const noResults = document.getElementById('no-results');
    let visibleAny = false;

    searchable.forEach(el => {
      const txt = (el.dataset.search || el.textContent || '').toLowerCase();
      const show = !q || txt.includes(q);
      el.style.display = show ? '' : 'none';
      if (show) visibleAny = true;
    });

    if (q) {
      const staffTab = document.querySelector('.people-tab[data-tab="staff"]');
      if (staffTab && !staffTab.classList.contains('is-active')) staffTab.click();
      document.querySelectorAll('.staff-empty').forEach(e => e.style.display = 'none');
    } else {
      document.querySelectorAll('.staff-empty').forEach(e => e.style.display = '');
    }

    if (noResults) noResults.classList.toggle('is-visible', !visibleAny);
  };

  if (wrap && btn && input) {
    btn.addEventListener('click', () => {
      wrap.classList.toggle('is-open');
      if (wrap.classList.contains('is-open')) input.focus();
    });
    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) wrap.classList.remove('is-open');
    });
    if (clear) {
      clear.addEventListener('click', () => { input.value = ''; doSearch(''); input.focus(); });
    }
    input.addEventListener('input', () => doSearch(input.value));
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; doSearch(''); wrap.classList.remove('is-open'); }
    });
  }
})();
