/**
 * Portfolio Main Entrypoint
 * --------------------------------------------------------------------------
 * Bootstraps theme, navigation, section mounts, delegated clipboard & print CV
 * actions, hash-jump filter reset, and reduced-motion-safe scroll reveals.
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
      'beyond-research': Portfolio.renderBeyondResearch,
      coursework: Portfolio.renderCoursework,
      'about-identity': Portfolio.renderAboutIdentity,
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

    var labelSpan = btn.querySelector('span');
    if (labelSpan && !btn.querySelector('.contact-copy-btn')) {
      var origSpan = labelSpan.textContent;
      btn.dataset.copyLock = '1';
      labelSpan.textContent = tempText;
      global.setTimeout(function () {
        labelSpan.textContent = origSpan;
        delete btn.dataset.copyLock;
      }, 1800);
      return;
    }

    var textNode = null;
    for (var i = 0; i < btn.childNodes.length; i++) {
      var node = btn.childNodes[i];
      if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim()) {
        textNode = node;
      }
    }

    if (textNode && btn.children.length > 0) {
      var origNode = textNode.nodeValue;
      var leadingSpace = /^\s/.test(origNode) ? ' ' : '';
      btn.dataset.copyLock = '1';
      textNode.nodeValue = leadingSpace + tempText;
      global.setTimeout(function () {
        textNode.nodeValue = origNode;
        delete btn.dataset.copyLock;
      }, 1800);
      return;
    }

    var origText = btn.textContent;
    btn.dataset.copyLock = '1';
    btn.textContent = tempText;
    global.setTimeout(function () {
      btn.textContent = origText;
      delete btn.dataset.copyLock;
    }, 1800);
  }

  function buildPermalinkUrl(targetId) {
    var base = String(global.location.href || '').split('#')[0];
    return base + '#' + encodeURIComponent(targetId);
  }

  function bindActionDelegates() {
    document.addEventListener('click', function (e) {
      var printBtn = e.target.closest('[data-print-cv]');
      if (printBtn) {
        e.preventDefault();
        if (typeof global.print === 'function') {
          global.print();
        }
        return;
      }

      var emailBtn = e.target.closest('[data-copy-email]');
      if (emailBtn) {
        var email = emailBtn.getAttribute('data-copy-email');
        if (email && Portfolio.copyText) {
          Promise.resolve(Portfolio.copyText(email, 'Copied ' + email)).then(function (ok) {
            if (ok === true) flashButtonLabel(emailBtn, 'Copied');
          });
        }
        return;
      }

      var permalinkBtn = e.target.closest('[data-copy-permalink]');
      if (permalinkBtn) {
        var targetId = permalinkBtn.getAttribute('data-copy-permalink');
        if (targetId && Portfolio.copyText) {
          var url = buildPermalinkUrl(targetId);
          Promise.resolve(Portfolio.copyText(url, 'Copied direct link')).then(function (ok) {
            if (ok === true) flashButtonLabel(permalinkBtn, '✓');
          });
        }
        return;
      }

      var textBtn = e.target.closest('[data-copy-text]');
      if (textBtn) {
        var text = textBtn.getAttribute('data-copy-text');
        var msg = textBtn.getAttribute('data-copy-msg') || 'Copied BibTeX to clipboard';
        if (text && Portfolio.copyText) {
          Promise.resolve(Portfolio.copyText(text, msg)).then(function (ok) {
            if (ok === true) flashButtonLabel(textBtn, 'Copied');
          });
        }
      }
    });
  }

  function revealTargetIfHidden(targetId) {
    if (!targetId) return null;
    var el = document.getElementById(targetId);
    if (el) return el;

    if (targetId.indexOf('pub-') === 0) {
      document.querySelectorAll('[data-mount="publications"]').forEach(function (mount) {
        if (mount._pubRender && typeof mount._pubRender.revealById === 'function') {
          mount._pubRender.revealById(targetId);
        }
      });
    } else if (targetId.indexOf('proj-') === 0) {
      document.querySelectorAll('[data-mount="systems-showcase"]').forEach(function (mount) {
        if (mount._projRender && typeof mount._projRender.revealById === 'function') {
          mount._projRender.revealById(targetId);
        }
      });
    }

    return document.getElementById(targetId);
  }

  function scrollToElement(el) {
    if (!el) return;
    var reducedMotion =
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  Portfolio.revealTarget = function (targetId) {
    var el = revealTargetIfHidden(targetId);
    if (!el) return false;
    var nextHash = '#' + encodeURIComponent(targetId);
    if (global.location && global.location.hash !== nextHash) {
      global.location.hash = nextHash;
    }
    scrollToElement(el);
    return true;
  };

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
      var targetId = href.slice(1);
      try {
        targetId = decodeURIComponent(targetId);
      } catch (err) {
        // Keep raw targetId if URI malformed.
      }
      var target = revealTargetIfHidden(targetId);
      if (target) {
        e.preventDefault();
        Portfolio.revealTarget(targetId);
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

  function scrollToHashFromLocation() {
    var hash = global.location && global.location.hash;
    if (!hash || hash.length < 2) return;
    var targetId = '';
    try {
      targetId = decodeURIComponent(hash.slice(1));
    } catch (e) {
      targetId = '';
    }
    if (!targetId) return;
    var target = revealTargetIfHidden(targetId);
    if (target) {
      scrollToElement(target);
    }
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

  document.addEventListener('DOMContentLoaded', function () {
    if (Portfolio.theme && typeof Portfolio.theme.init === 'function') {
      Portfolio.theme.init();
    }
    if (Portfolio.nav && typeof Portfolio.nav.init === 'function') {
      Portfolio.nav.init();
    }

    syncOptionalProfileImage(global.PORTFOLIO_DATA);
    mountAllSections(global.PORTFOLIO_DATA);
    bindActionDelegates();
    bindSmoothAnchorScroll();
    initScrollReveals();
    scrollToHashFromLocation();

    global.addEventListener('hashchange', scrollToHashFromLocation);
  });
})(window);
