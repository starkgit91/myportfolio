/**
 * Navigation Controller
 * --------------------------------------------------------------------------
 * Handles Vercel clean-URL & local .html active link synchronization,
 * sticky scroll elevation on #siteHeader, and accessible #navToggle drawer.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
  var navInitialized = false;

  function normalizeRouteSlug(pathOrHref) {
    if (!pathOrHref) return '';
    var clean = String(pathOrHref).split('#')[0].split('?')[0];
    var slug = clean.replace(/\/$/, '').split('/').pop() || '';
    slug = slug.replace(/\.html$/, '');
    return slug === 'index' ? '' : slug;
  }

  function syncActiveLinks(primaryNav) {
    if (!primaryNav) return;
    var currentSlug = normalizeRouteSlug(global.location.pathname);
    var links = primaryNav.querySelectorAll('a');

    links.forEach(function (link) {
      if (link.classList.contains('nav-drawer-cta')) return;
      var href = link.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) return;

      var linkSlug = link.hasAttribute('data-route')
        ? link.getAttribute('data-route')
        : normalizeRouteSlug(href);
      var isActive = linkSlug === currentSlug;

      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  Portfolio.nav = {
    normalizeRouteSlug: normalizeRouteSlug,

    init: function () {
      var header = document.getElementById('siteHeader');
      var navToggle = document.getElementById('navToggle');
      var primaryNav = document.getElementById('primaryNav');

      syncActiveLinks(primaryNav);

      function updateScrollElevation() {
        if (!header) return;
        header.classList.toggle('is-scrolled', global.scrollY > 8);
      }
      updateScrollElevation();

      if (navInitialized) return;
      navInitialized = true;

      global.addEventListener('scroll', updateScrollElevation, { passive: true });

      if (!navToggle || !primaryNav) return;

      var isOpen = false;

      function setDrawerOpen(nextOpen) {
        isOpen = Boolean(nextOpen);
        primaryNav.classList.toggle('is-open', isOpen);
        navToggle.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }

      setDrawerOpen(false);

      navToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setDrawerOpen(!isOpen);
      });

      primaryNav.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener('click', function (e) {
        if (!isOpen) return;
        var target = e.target;
        if (!navToggle.contains(target) && !primaryNav.contains(target)) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (isOpen && e.key === 'Escape') {
          setDrawerOpen(false);
          navToggle.focus();
        }
      });

      if (global.matchMedia) {
        var desktopMq = global.matchMedia('(min-width: 769px)');
        var onBreakpoint = function (e) {
          if (e.matches && isOpen) {
            setDrawerOpen(false);
          }
        };
        if (desktopMq.addEventListener) {
          desktopMq.addEventListener('change', onBreakpoint);
        } else if (desktopMq.addListener) {
          desktopMq.addListener(onBreakpoint);
        }
      }
    }
  };
})(window);
