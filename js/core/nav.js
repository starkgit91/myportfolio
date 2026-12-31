/**
 * Navigation Controller & Quick-Jump Command Palette
 * --------------------------------------------------------------------------
 * Handles Vercel clean-URL & local .html active link synchronization,
 * sticky scroll elevation on #siteHeader, accessible #navToggle drawer with
 * .nav-scrim mobile backdrop, and <dialog id="cmdPalette" class="cmd-palette">
 * triggered by #quickJumpBtn, Cmd/Ctrl+K, or '/' shortcut.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
  var navInitialized = false;
  var paletteState = {
    dialog: null,
    input: null,
    list: null,
    items: [],
    filtered: [],
    selectedIndex: 0,
    lastFocus: null
  };

  function getUtils() {
    if (Portfolio.utils) return Portfolio.utils;
    return {
      escapeHtml: function (v) {
        if (v === null || v === undefined) return '';
        return String(v)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      },
      sanitizeUrl: function (u) {
        return typeof u === 'string' ? u : '';
      },
      getIconSvg: function () {
        return '';
      }
    };
  }

  function normalizeRouteSlug(pathOrHref) {
    if (!pathOrHref) return '';
    var clean = String(pathOrHref).split('#')[0].split('?')[0];
    if (clean.endsWith('/')) return '';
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
      var isActive = linkSlug === currentSlug && href.indexOf('#') === -1;

      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function isEditableElement(target) {
    if (!target) return false;
    var tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    return Boolean(target.isContentEditable);
  }

  function isAnyDialogOpen() {
    return Boolean(document.querySelector('dialog[open], dialog.is-open'));
  }

  function findPageSearchInput() {
    var candidates = document.querySelectorAll('.pub-search-input, .projects-search-input');
    for (var i = 0; i < candidates.length; i++) {
      var input = candidates[i];
      if (!input.disabled && input.offsetParent !== null) {
        return input;
      }
    }
    return candidates.length ? candidates[0] : null;
  }

  function navigateToTarget(href) {
    if (!href) return;
    var currentSlug = normalizeRouteSlug(global.location.pathname);
    var parts = String(href).split('#');
    var targetSlug = normalizeRouteSlug(parts[0] || '');
    var hashId = parts[1] || '';

    if (targetSlug === currentSlug && hashId) {
      if (hashId === 'top') {
        var reduced =
          global.matchMedia &&
          global.matchMedia('(prefers-reduced-motion: reduce)').matches;
        global.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        return;
      }
      if (typeof Portfolio.revealTarget === 'function') {
        if (Portfolio.revealTarget(hashId)) return;
      }
      var el = document.getElementById(hashId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    global.location.href = href;
  }

  function buildPaletteItems() {
    var data = global.PORTFOLIO_DATA || {};
    var profile = data.profile || {};
    var navRoutes =
      data.navigation && Array.isArray(data.navigation.routes)
        ? data.navigation.routes
        : [
            { label: 'Home', href: 'index.html', slug: '' },
            { label: 'Research', href: 'research.html', slug: 'research' },
            { label: 'Projects', href: 'projects.html', slug: 'projects' },
            { label: 'CV / About', href: 'about.html', slug: 'about' },
            { label: 'Achievements', href: 'achievements.html', slug: 'achievements' },
            { label: 'Contact', href: 'contact.html', slug: 'contact' }
          ];

    var items = [];

    // 1. Pages (6 pages)
    navRoutes.forEach(function (route) {
      var label = route.slug === 'about' ? 'CV / About' : route.label;
      items.push({
        id: 'page-' + (route.slug || 'home'),
        group: 'Pages',
        title: label,
        meta: route.href,
        keywords: label + ' ' + route.href + ' page',
        icon: 'link',
        action: function () {
          navigateToTarget(route.href);
        }
      });
    });

    // 2. Homepage sections
    var homeSections = [
      { id: 'top', title: 'Intro & Biography', meta: 'Portfolio', keywords: 'hero intro bio profile' },
      { id: 'news', title: 'Recent News', meta: 'Portfolio', keywords: 'news milestones cdac amd ieee' },
      { id: 'publications', href: 'research.html#publications', title: 'Selected Publications & Manuscripts', meta: 'Portfolio', keywords: 'papers research thesis icc' },
      { id: 'systems', href: 'projects.html', title: 'Projects', meta: 'Portfolio', keywords: 'projects hardware rtl' },
      { id: 'experience', href: 'about.html#experience', title: 'Experience & Academic Trajectory', meta: 'Portfolio', keywords: 'timeline cdac iiti iitk nitap' },
      { id: 'practice', href: 'beyond-academics.html#problem-solving', title: 'Problem Solving', meta: 'Beyond Academics', keywords: 'chess formula 1 f1 aviation codeforces usaco tle eliminators' },
      { id: 'contact', href: 'contact.html', title: 'Contact & Collaboration', meta: 'Portfolio', keywords: 'email phone github linkedin' }
    ];
    homeSections.forEach(function (sec) {
      items.push({
        id: 'home-' + sec.id,
        group: 'Sections',
        title: sec.title,
        meta: sec.meta,
        keywords: sec.keywords,
        icon: 'book',
        action: function () {
          navigateToTarget(sec.href || 'index.html#' + sec.id);
        }
      });
    });

    // 3. Publications
    var pubs = Array.isArray(data.publications) ? data.publications : [];
    pubs.forEach(function (pub) {
      if (!pub || !pub.id) return;
      var yr = pub.year ? String(pub.year) : pub.status || 'Proceedings';
      var keywords = [
        pub.title,
        pub.venue,
        pub.topic,
        pub.status,
        pub.mentor,
        Array.isArray(pub.authors) ? pub.authors.join(' ') : '',
        Array.isArray(pub.tags) ? pub.tags.join(' ') : ''
      ].join(' ');
      items.push({
        id: 'pal-pub-' + pub.id,
        group: 'Publications',
        title: pub.title,
        meta: yr + ' · ' + (pub.topic || 'Research'),
        keywords: keywords,
        icon: 'file',
        action: function () {
          navigateToTarget('research.html#pub-' + pub.id);
        }
      });
    });

    // 4. Projects
    var projects = Array.isArray(data.projects) ? data.projects : [];
    projects.forEach(function (proj) {
      if (!proj || !proj.id) return;
      var keywords = [
        proj.title,
        proj.subtitle,
        proj.category,
        proj.language,
        proj.summary,
        Array.isArray(proj.tags) ? proj.tags.join(' ') : ''
      ].join(' ');
      items.push({
        id: 'pal-proj-' + proj.id,
        group: 'Projects',
        title: proj.title,
        meta: (proj.category || 'System') + ' · ' + (proj.language || ''),
        keywords: keywords,
        icon: 'cpu',
        action: function () {
          navigateToTarget('projects.html#proj-' + proj.id);
        }
      });
    });

    // 5. Quick Actions
    var primaryEmail = profile.institutionalEmail || profile.email || 'mt2502102014@iiti.ac.in';
    var resumeUrl = profile.resumeUrl || 'assets/Prashant_Mishra_Academic_CV.pdf';

    items.push(
      {
        id: 'act-theme',
        group: 'Actions',
        title: 'Toggle Light/Dark Theme',
        meta: 'Current: ' + (Portfolio.theme ? Portfolio.theme.get() : 'light'),
        keywords: 'theme dark light mode appearance toggle',
        icon: 'star',
        action: function () {
          if (Portfolio.theme && typeof Portfolio.theme.toggle === 'function') {
            var next = Portfolio.theme.toggle();
            if (Portfolio.showToast) {
              Portfolio.showToast('Switched to ' + next + ' theme');
            }
          }
        }
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        title: 'Copy Primary Email',
        meta: primaryEmail,
        keywords: 'copy email mail address ' + primaryEmail + ' ' + (profile.email || ''),
        icon: 'mail',
        action: function () {
          if (Portfolio.copyText) {
            Portfolio.copyText(primaryEmail, 'Copied ' + primaryEmail);
          }
        }
      },
      {
        id: 'act-print-cv',
        group: 'Actions',
        title: 'Print / Save Academic CV',
        meta: 'Opens print-ready light CV layout',
        keywords: 'print save pdf resume academic cv',
        icon: 'printer',
        action: function () {
          global.setTimeout(function () {
            if (typeof global.print === 'function') {
              global.print();
            }
          }, 60);
        }
      },
      {
        id: 'act-open-cv',
        group: 'Actions',
        title: 'Open Master CV PDF',
        meta: resumeUrl,
        keywords: 'resume pdf cv download open master',
        icon: 'external',
        action: function () {
          global.open(resumeUrl, '_blank', 'noopener,noreferrer');
        }
      }
    );

    return items;
  }

  function renderPaletteResults() {
    var u = getUtils();
    if (!paletteState.list) return;
    var items = paletteState.filtered;

    if (!items.length) {
      paletteState.list.innerHTML =
        '<div class="cmd-palette-empty">No matching pages, publications, projects, or actions.</div>';
      if (paletteState.input) {
        paletteState.input.removeAttribute('aria-activedescendant');
      }
      return;
    }

    if (paletteState.selectedIndex < 0) paletteState.selectedIndex = 0;
    if (paletteState.selectedIndex >= items.length) paletteState.selectedIndex = items.length - 1;

    var html = [];
    var lastGroup = '';

    items.forEach(function (item, idx) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html.push(
          '<div class="cmd-palette-group" role="presentation">' +
            u.escapeHtml(lastGroup) +
            '</div>'
        );
      }
      var selected = idx === paletteState.selectedIndex;
      var domId = 'cmd-opt-' + u.escapeHtml(item.id);
      html.push(
        '<button type="button" id="' +
          domId +
          '" class="cmd-palette-item' +
          (selected ? ' is-selected' : '') +
          '" role="option" aria-selected="' +
          (selected ? 'true' : 'false') +
          '" data-cmd-idx="' +
          idx +
          '">' +
          '<span class="cmd-palette-item-icon" aria-hidden="true">' +
          u.getIconSvg(item.icon || 'link', 15) +
          '</span>' +
          '<span class="cmd-palette-item-body">' +
          '<span class="cmd-palette-item-title">' +
          u.escapeHtml(item.title) +
          '</span>' +
          '<span class="cmd-palette-item-meta">' +
          u.escapeHtml(item.meta) +
          '</span>' +
          '</span>' +
          '</button>'
      );
    });

    paletteState.list.innerHTML = html.join('');
    var activeItem = items[paletteState.selectedIndex];
    if (paletteState.input && activeItem) {
      paletteState.input.setAttribute('aria-activedescendant', 'cmd-opt-' + activeItem.id);
    }
    var selectedEl = paletteState.list.querySelector('.cmd-palette-item.is-selected');
    if (selectedEl && typeof selectedEl.scrollIntoView === 'function') {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function filterPalette(query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) {
      paletteState.filtered = paletteState.items.slice();
    } else {
      var tokens = q.split(/\s+/).filter(Boolean);
      paletteState.filtered = paletteState.items.filter(function (item) {
        var hay = (item.title + ' ' + item.group + ' ' + item.meta + ' ' + item.keywords).toLowerCase();
        return tokens.every(function (t) {
          return hay.indexOf(t) !== -1;
        });
      });
    }
    paletteState.selectedIndex = 0;
    renderPaletteResults();
  }

  function updatePaletteSelection(nextIdx) {
    var len = paletteState.filtered.length;
    if (!len) return;
    paletteState.selectedIndex = ((nextIdx % len) + len) % len;
    var optionEls = paletteState.list.querySelectorAll('.cmd-palette-item');
    optionEls.forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-cmd-idx'), 10);
      var selected = idx === paletteState.selectedIndex;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        if (paletteState.input) {
          paletteState.input.setAttribute('aria-activedescendant', el.id);
        }
        if (typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ block: 'nearest' });
        }
      }
    });
  }

  function closePalette() {
    var dialog = paletteState.dialog;
    if (!dialog) return;
    if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    dialog.classList.remove('is-open');
    if (paletteState.lastFocus && typeof paletteState.lastFocus.focus === 'function') {
      paletteState.lastFocus.focus();
      paletteState.lastFocus = null;
    }
  }

  function activatePaletteItem(idx) {
    var item = paletteState.filtered[idx];
    if (!item || typeof item.action !== 'function') return;
    closePalette();
    item.action();
  }

  function ensurePaletteDialog() {
    var existing = document.getElementById('cmdPalette');
    if (existing && paletteState.dialog === existing) return existing;

    var u = getUtils();
    var dialog = existing || document.createElement('dialog');
    dialog.id = 'cmdPalette';
    dialog.className = 'cmd-palette';
    dialog.setAttribute('aria-label', 'Quick jump command palette');
    dialog.innerHTML =
      '<div class="cmd-palette-panel">' +
      '<div class="cmd-palette-head">' +
      '<span class="cmd-palette-search-icon" aria-hidden="true">' +
      u.getIconSvg('search', 16) +
      '</span>' +
      '<input type="search" class="cmd-palette-input" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="cmdPaletteList" placeholder="Jump to page, paper, system, or action..." autocomplete="off" spellcheck="false" />' +
      '<button type="button" class="cmd-palette-close" aria-label="Close quick jump">Esc</button>' +
      '</div>' +
      '<div class="cmd-palette-list" id="cmdPaletteList" role="listbox" aria-label="Quick jump results"></div>' +
      '<div class="cmd-palette-foot">' +
      '<span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>' +
      '<span><kbd>Enter</kbd> Select</span>' +
      '<span><kbd>Esc</kbd> Close</span>' +
      '</div>' +
      '</div>';

    if (!existing) {
      document.body.appendChild(dialog);
    }

    paletteState.dialog = dialog;
    paletteState.input = dialog.querySelector('.cmd-palette-input');
    paletteState.list = dialog.querySelector('.cmd-palette-list');

    var closeBtn = dialog.querySelector('.cmd-palette-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closePalette);
    }

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        closePalette();
      }
    });

    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closePalette();
    });

    if (paletteState.input) {
      paletteState.input.addEventListener('input', function () {
        filterPalette(paletteState.input.value);
      });

      paletteState.input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          updatePaletteSelection(paletteState.selectedIndex + 1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          updatePaletteSelection(paletteState.selectedIndex - 1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          activatePaletteItem(paletteState.selectedIndex);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closePalette();
        }
      });
    }

    if (paletteState.list) {
      paletteState.list.addEventListener('click', function (e) {
        var btn = e.target.closest('.cmd-palette-item[data-cmd-idx]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
        if (!isNaN(idx)) {
          activatePaletteItem(idx);
        }
      });

      paletteState.list.addEventListener('mouseover', function (e) {
        var btn = e.target.closest('.cmd-palette-item[data-cmd-idx]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
        if (!isNaN(idx) && idx !== paletteState.selectedIndex) {
          updatePaletteSelection(idx);
        }
      });
    }

    return dialog;
  }

  function openPalette() {
    var dialog = ensurePaletteDialog();
    paletteState.lastFocus = document.activeElement;
    paletteState.items = buildPaletteItems();
    if (paletteState.input) {
      paletteState.input.value = '';
    }
    filterPalette('');

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.classList.add('is-open');

    if (paletteState.input) {
      paletteState.input.focus();
    }
  }

  Portfolio.nav = {
    normalizeRouteSlug: normalizeRouteSlug,
    openPalette: openPalette,
    closePalette: closePalette,

    init: function () {
      var header = document.getElementById('siteHeader');
      var navToggle = document.getElementById('navToggle');
      var primaryNav = document.getElementById('primaryNav');
      var quickJumpBtn = document.getElementById('quickJumpBtn');

      syncActiveLinks(primaryNav);
      ensurePaletteDialog();

      function updateScrollElevation() {
        if (!header) return;
        header.classList.toggle('is-scrolled', global.scrollY > 8);
      }
      updateScrollElevation();

      if (navInitialized) return;
      navInitialized = true;

      global.addEventListener('scroll', updateScrollElevation, { passive: true });

      if (quickJumpBtn) {
        quickJumpBtn.addEventListener('click', function () {
          openPalette();
        });
      }

      var navScrim = document.getElementById('navScrim');
      if (!navScrim) {
        navScrim = document.createElement('div');
        navScrim.id = 'navScrim';
        navScrim.className = 'nav-scrim';
        navScrim.setAttribute('aria-hidden', 'true');
        document.body.appendChild(navScrim);
      }

      var isOpen = false;

      function setDrawerOpen(nextOpen) {
        isOpen = Boolean(nextOpen);
        if (primaryNav) primaryNav.classList.toggle('is-open', isOpen);
        if (navToggle) {
          navToggle.classList.toggle('is-open', isOpen);
          navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        if (navScrim) navScrim.classList.toggle('is-open', isOpen);
        if (header) header.classList.toggle('has-drawer-open', isOpen);
      }

      setDrawerOpen(false);

      if (navToggle && primaryNav) {
        navToggle.addEventListener('click', function (e) {
          e.stopPropagation();
          setDrawerOpen(!isOpen);
        });

        primaryNav.addEventListener('click', function (e) {
          if (e.target && e.target.closest('a')) {
            setDrawerOpen(false);
          }
        });

        navScrim.addEventListener('click', function () {
          setDrawerOpen(false);
        });

        document.addEventListener('click', function (e) {
          if (!isOpen) return;
          var target = e.target;
          if (!navToggle.contains(target) && !primaryNav.contains(target)) {
            setDrawerOpen(false);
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

      document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          setDrawerOpen(false);
          var dlg = paletteState.dialog;
          if (dlg && (dlg.open || dlg.hasAttribute('open'))) {
            closePalette();
          } else {
            openPalette();
          }
          return;
        }

        if (e.key === 'Escape') {
          if (paletteState.dialog && (paletteState.dialog.open || paletteState.dialog.hasAttribute('open'))) {
            e.preventDefault();
            closePalette();
            return;
          }
          if (isOpen) {
            setDrawerOpen(false);
            if (navToggle) navToggle.focus();
            return;
          }
        }

        if (
          e.key === '/' &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.altKey &&
          !e.shiftKey &&
          !isEditableElement(e.target) &&
          !isAnyDialogOpen()
        ) {
          var pageSearch = findPageSearchInput();
          if (pageSearch) {
            e.preventDefault();
            if (typeof pageSearch.scrollIntoView === 'function') {
              pageSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            pageSearch.focus();
            if (typeof pageSearch.select === 'function' && pageSearch.value) {
              pageSearch.select();
            }
          } else {
            e.preventDefault();
            setDrawerOpen(false);
            openPalette();
          }
        }
      });
    }
  };
})(window);

const more = document.querySelector('.more details');
if (more) {
  more.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse' && innerWidth > 768) more.open = true;
  });
  more.addEventListener('pointerleave', () => {
    if (innerWidth > 768 && !more.matches(':focus-within')) more.open = false;
  });
  document.addEventListener('click', e => {
    if (!more.contains(e.target) || e.target.closest('a')) more.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && more.open) {
      more.open = false;
      more.querySelector('summary').focus();
    }
  });
}

// Preserve existing links to sections moved off the home page.
if (/\/(index\.html)?$/.test(location.pathname)) {
  const moved = {"publications": "research.html#publications", "systems": "projects.html", "experience": "about.html#experience", "beyond": "beyond-academics.html", "contact": "contact.html"};
  const key = location.hash.slice(1);
  if (Object.hasOwn(moved, key)) location.replace(moved[key]);
}

// Keep saved links to the former CV sections working.
if (location.pathname.endsWith('/about.html')) {
  if (location.hash === '#teaching') location.replace('teaching.html');
  if (location.hash === '#beyond') location.replace('beyond-academics.html');
  if (['#beyond-chess', '#beyond-f1', '#beyond-aviation'].includes(location.hash)) {
    location.replace('beyond-academics.html' + location.hash);
  }
}
