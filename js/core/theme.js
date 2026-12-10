/**
 * Theme Controller, Toast Feedback & Shared Utilities
 * --------------------------------------------------------------------------
 * Manages light/dark theme persistence ('pm-theme'), #themeToggle ARIA state,
 * #toastBanner notifications, hardened clipboard copy helper, SVG icon registry,
 * and HTML/URL escaping.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
  var STORAGE_KEY = 'pm-theme';
  var VALID_COLORS = { blue: true, red: true, yellow: true, green: true };
  var toastTimer = null;
  var themeBound = false;
  var mediaBound = false;

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (!trimmed) return '';
    if (
      /^https?:\/\//i.test(trimmed) ||
      /^mailto:/i.test(trimmed) ||
      /^tel:/i.test(trimmed) ||
      trimmed.charAt(0) === '#' ||
      !/^[a-z][a-z0-9+.-]*:/i.test(trimmed)
    ) {
      return escapeHtml(trimmed);
    }
    return '';
  }

  function safeColor(color, fallback) {
    if (color && VALID_COLORS[color]) return color;
    return fallback && VALID_COLORS[fallback] ? fallback : 'blue';
  }

  function getIconSvg(name, size) {
    var s = size || 18;
    var paths = {
      cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
      wireless: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><circle cx="12" cy="19.5" r="1.2"/>',
      kernel: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
      security: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
      signal: '<polyline points="2 12 6 12 9 4 13 20 16 12 22 12"/>',
      ai: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><circle cx="12" cy="12" r="2.5"/><path d="M8 7.5l2.4 2.8M16 7.5l-2.4 2.8M8 16.5l2.4-2.8M16 16.5l-2.4-2.8"/>',
      code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/>',
      github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
      linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/>',
      codeforces: '<rect x="3" y="10" width="4" height="10" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="17" y="7" width="4" height="13" rx="1"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
      location: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
      scholar: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
      orcid: '<circle cx="12" cy="12" r="9"/><line x1="9" y1="9" x2="9" y2="15"/><path d="M12 9h2a3 3 0 0 1 0 6h-2z"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
      external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
      chess: '<path d="M6 20h12"/><path d="M7.5 17h9l1 3h-11l1-3z"/><path d="M9 17V9h6v8"/><path d="M7 9h10V5h-2v2h-2V5h-2v2H9V5H7v4z"/>',
      f1: '<path d="M5 21V4"/><path d="M5 4h14l-2.5 4.5L19 13H5"/><line x1="10" y1="4" x2="10" y2="13"/><line x1="14.5" y1="4" x2="14.5" y2="13"/><line x1="5" y1="8.5" x2="16.5" y2="8.5"/>',
      aviation: '<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'
    };
    var body = paths[name] || paths.code;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      '</svg>'
    );
  }

  Portfolio.utils = {
    escapeHtml: escapeHtml,
    sanitizeUrl: sanitizeUrl,
    safeColor: safeColor,
    getIconSvg: getIconSvg
  };

  function getStoredTheme() {
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      global.localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // Ignore storage access errors in private or sandboxed browsing modes.
    }
  }

  function resolveInitialTheme() {
    var stored = getStoredTheme();
    if (stored) return stored;
    var attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = normalized;
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
      btn.setAttribute(
        'title',
        normalized === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
    return normalized;
  }

  function showToast(msg) {
    var banner = document.getElementById('toastBanner');
    if (!banner || !msg) return;
    banner.textContent = String(msg);
    banner.classList.add('is-visible');
    if (toastTimer) {
      global.clearTimeout(toastTimer);
    }
    toastTimer = global.setTimeout(function () {
      banner.classList.remove('is-visible');
      toastTimer = null;
    }, 2600);
  }

  function fallbackCopy(text) {
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.focus();
      area.select();
      if (typeof area.setSelectionRange === 'function') {
        area.setSelectionRange(0, text.length);
      }
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      return Boolean(ok);
    } catch (e) {
      return false;
    }
  }

  function copyText(text, successMsg) {
    if (text === null || text === undefined || String(text) === '') {
      return Promise.resolve(false);
    }
    var value = String(text);
    if (navigator.clipboard && navigator.clipboard.writeText && global.isSecureContext) {
      return navigator.clipboard.writeText(value).then(
        function () {
          showToast(successMsg || 'Copied to clipboard');
          return true;
        },
        function () {
          var ok = fallbackCopy(value);
          showToast(ok ? (successMsg || 'Copied to clipboard') : 'Copy unavailable');
          return ok;
        }
      );
    }
    var ok = fallbackCopy(value);
    showToast(ok ? (successMsg || 'Copied to clipboard') : 'Copy unavailable');
    return Promise.resolve(ok);
  }

  Portfolio.showToast = showToast;
  Portfolio.copyText = copyText;

  Portfolio.theme = {
    init: function () {
      applyTheme(resolveInitialTheme());

      var btn = document.getElementById('themeToggle');
      if (btn && !themeBound) {
        themeBound = true;
        btn.addEventListener('click', function () {
          Portfolio.theme.toggle();
        });
      }

      if (global.matchMedia && !mediaBound) {
        mediaBound = true;
        var mq = global.matchMedia('(prefers-color-scheme: dark)');
        var onMediaChange = function (e) {
          if (!getStoredTheme()) {
            applyTheme(e.matches ? 'dark' : 'light');
          }
        };
        if (mq.addEventListener) {
          mq.addEventListener('change', onMediaChange);
        } else if (mq.addListener) {
          mq.addListener(onMediaChange);
        }
      }
    },

    toggle: function () {
      var current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      return applyTheme(next);
    },

    get: function () {
      return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }
  };
})(window);
