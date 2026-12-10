/**
 * Portfolio Main Entrypoint
 * --------------------------------------------------------------------------
 * Bootstraps theme, navigation, section mounts, delegated clipboard actions,
 * and reduced-motion-safe scroll reveals on DOMContentLoaded.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});

  function mountAllSections(data) {
    if (!data) return;

    var mountMap = {
      'hero-metrics': Portfolio.renderHeroMetrics,
      'news-list': Portfolio.renderNews,
      'research-pillars': Portfolio.renderPillars,
      publications: Portfolio.renderPublications,
      'thesis-architecture': Portfolio.renderThesisArchitecture,
      'research-deep-dive': Portfolio.renderResearchDeepDive,
      'systems-showcase': Portfolio.renderProjects,
      'teaching-service': Portfolio.renderTeachingService,
      timeline: Portfolio.renderTimeline,
      'skills-grid': Portfolio.renderSkills,
      achievements: Portfolio.renderAchievements,
      'achievements-stats': Portfolio.renderAchievements,
      'achievements-honors': Portfolio.renderAchievements,
      'achievements-hackathons': Portfolio.renderAchievements,
      'achievements-cp': Portfolio.renderAchievements,
      'contact-grid': Portfolio.renderContact
    };

    var targets = document.querySelectorAll('[data-mount]');
    targets.forEach(function (el) {
      var mountName = el.getAttribute('data-mount');
      var renderer = mountMap[mountName];
      if (typeof renderer === 'function') {
        renderer(el, data, mountName);
      }
    });
  }

  function flashButtonLabel(btn, tempText) {
    if (!btn || btn.dataset.copyLock === '1') return;
    if (btn.classList.contains('contact-copy-btn') || btn.classList.contains('pub-copy-btn')) {
      var original = btn.textContent;
      btn.dataset.copyLock = '1';
      btn.textContent = tempText;
      global.setTimeout(function () {
        btn.textContent = original;
        delete btn.dataset.copyLock;
      }, 1800);
    }
  }

  function bindClipboardDelegates() {
    document.addEventListener('click', function (e) {
      var emailBtn = e.target.closest('[data-copy-email]');
      if (emailBtn) {
        var email = emailBtn.getAttribute('data-copy-email');
        if (email && Portfolio.copyText) {
          Promise.resolve(Portfolio.copyText(email, 'Copied ' + email)).then(function (ok) {
            if (ok) flashButtonLabel(emailBtn, 'Copied');
          });
        }
        return;
      }

      var textBtn = e.target.closest('[data-copy-text]');
      if (textBtn) {
        var text = textBtn.getAttribute('data-copy-text');
        if (text && Portfolio.copyText) {
          Promise.resolve(Portfolio.copyText(text, 'Copied BibTeX to clipboard')).then(function (ok) {
            if (ok) flashButtonLabel(textBtn, 'Copied');
          });
        }
      }
    });
  }

  function bindSmoothAnchorScroll() {
    var reducedMotion =
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top') {
        e.preventDefault();
        global.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    });
  }

  function initScrollReveals() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    var reducedMotion =
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in global)) {
      els.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new global.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    els.forEach(function (el) {
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }

  function syncOptionalProfileImage(data) {
    var profile = data && data.profile;
    if (!profile || !profile.profileImage || typeof profile.profileImage !== 'string') return;
    var raw = profile.profileImage.trim();
    if (!raw) return;
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw)) return;
    var emblems = document.querySelectorAll('.identity-emblem');
    emblems.forEach(function (emblem) {
      var img = document.createElement('img');
      img.className = 'identity-photo';
      img.src = raw;
      img.alt = profile.name || 'Profile portrait';
      emblem.replaceWith(img);
    });
  }

  function scrollToInitialHash() {
    var hash = global.location && global.location.hash;
    if (!hash || hash.length < 2) return;
    var target = null;
    try {
      target = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch (e) {
      target = null;
    }
    if (!target) return;
    var reducedMotion =
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (Portfolio.theme && typeof Portfolio.theme.init === 'function') {
      Portfolio.theme.init();
    }
    if (Portfolio.nav && typeof Portfolio.nav.init === 'function') {
      Portfolio.nav.init();
    }

    syncOptionalProfileImage(global.PORTFOLIO_DATA);
    mountAllSections(global.PORTFOLIO_DATA);
    bindClipboardDelegates();
    bindSmoothAnchorScroll();
    initScrollReveals();
    scrollToInitialHash();
  });
})(window);
