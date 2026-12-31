/**
 * Publications & Manuscripts Renderer
 * --------------------------------------------------------------------------
 * Supports both full bibliography mode (research.html: summary bar,
 * Copy All BibTeX, topic filters, keyword search, year grouping, # permalinks,
 * TL;DR/Abstract and BibTeX drawers, IEEE metadata note) and compact editorial
 * mode (index.html: concise rows with year/status, bold self-author, venue,
 * 1-line TL;DR, and quiet inline drawers/links).
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
  var SELF_AUTHOR = 'prashant mishra';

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
      safeColor: function (c) {
        return c || 'blue';
      },
      getIconSvg: function () {
        return '';
      }
    };
  }

  function deriveTopics(items) {
    var seen = Object.create(null);
    var topics = ['All'];
    items.forEach(function (pub) {
      if (pub && pub.topic && !seen[pub.topic]) {
        seen[pub.topic] = true;
        topics.push(pub.topic);
      }
    });
    return topics;
  }

  function formatAuthors(authors, mentor, escapeHtml) {
    var list = Array.isArray(authors) ? authors : [];
    var formatted = list
      .map(function (author) {
        var name = String(author || '').trim();
        if (name.toLowerCase() === SELF_AUTHOR) {
          return '<strong class="author-self">' + escapeHtml(name) + '</strong>';
        }
        return escapeHtml(name);
      })
      .join(', ');

    if (mentor) {
      formatted +=
        ' <span class="pub-mentor">· Mentor: ' + escapeHtml(mentor) + '</span>';
    }
    return formatted;
  }

  function buildLinkPills(links, sanitizeUrl, escapeHtml, compact) {
    if (!links || typeof links !== 'object') return '';
    var defs = [
      { key: 'code', label: 'Code' },
      { key: 'report', label: compact ? 'Report' : 'Technical Report' },
      { key: 'paper', label: 'Paper' },
      { key: 'pdf', label: 'PDF' }
    ];
    var cls = compact ? 'pub-inline-link editorial-link' : 'btn btn-xs btn-ghost';
    return defs
      .map(function (def) {
        var raw = links[def.key];
        if (!raw) return '';
        var href = sanitizeUrl(raw);
        if (!href) return '';
        return (
          '<a class="' +
          cls +
          '" href="' +
          href +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(def.label) +
          ' ↗</a>'
        );
      })
      .join('');
  }

  function groupByYear(items) {
    var groupsMap = Object.create(null);
    var keys = [];

    items.forEach(function (pub) {
      var hasNumericYear =
        pub.year !== null && pub.year !== undefined && !isNaN(Number(pub.year));
      var label = hasNumericYear
        ? String(pub.year)
        : pub.yearGroup || 'Proceedings & Prior Studies';
      if (!groupsMap[label]) {
        groupsMap[label] = {
          label: label,
          numericYear: hasNumericYear ? Number(pub.year) : null,
          items: []
        };
        keys.push(label);
      }
      groupsMap[label].items.push(pub);
    });

    keys.sort(function (a, b) {
      var ga = groupsMap[a];
      var gb = groupsMap[b];
      if (ga.numericYear !== null && gb.numericYear !== null) {
        return gb.numericYear - ga.numericYear;
      }
      if (ga.numericYear !== null) return -1;
      if (gb.numericYear !== null) return 1;
      return 0;
    });

    return keys.map(function (k) {
      return groupsMap[k];
    });
  }

  function buildSummaryBar(items, u) {
    var counts = {
      ieee: 0,
      working: 0,
      thesis: 0,
      report: 0,
      study: 0
    };
    var bibEntries = [];

    items.forEach(function (pub) {
      if (!pub) return;
      if (pub.bibtex !== null && pub.bibtex !== undefined && String(pub.bibtex).trim() !== '') {
        bibEntries.push(String(pub.bibtex).trim());
      }
      var status = String(pub.status || '').toLowerCase();
      var venue = String(pub.venue || '').toLowerCase();
      if (status === 'published' || status.indexOf('ieee') !== -1 || venue.indexOf('ieee') !== -1) {
        counts.ieee += 1;
      } else if (status.indexOf('submitted') !== -1) {
        counts.working += 1;
      } else if (status.indexOf('thesis') !== -1) {
        counts.thesis += 1;
      } else if (status.indexOf('report') !== -1) {
        counts.report += 1;
      } else {
        counts.study += 1;
      }
    });

    var parts = [items.length + (items.length === 1 ? ' Work' : ' Works')];
    if (counts.ieee) parts.push(counts.ieee + (counts.ieee === 1 ? ' IEEE IECS Paper' : ' IEEE IECS Papers'));
    if (counts.working) parts.push(counts.working + (counts.working === 1 ? ' ICC 2027 Submission' : ' Working Manuscripts'));
    if (counts.thesis) parts.push(counts.thesis + (counts.thesis === 1 ? ' Ongoing Thesis' : ' Ongoing Theses'));
    if (counts.report) parts.push(counts.report + (counts.report === 1 ? ' AMD Technical Report' : ' Technical Reports'));
    if (counts.study) parts.push(counts.study + (counts.study === 1 ? ' IIT Kanpur Study' : ' Research Studies'));

    var allBib = bibEntries.join('\n\n');
    var copyAllBtn = allBib
      ? '<button type="button" class="btn btn-xs btn-outline pub-copy-all-btn" data-copy-text="' +
        u.escapeHtml(allBib) +
        '" data-copy-msg="Copied ' +
        bibEntries.length +
        ' BibTeX entries to clipboard">' +
        u.getIconSvg('copy', 13) +
        ' <span>Copy All BibTeX</span></button>'
      : '';

    return (
      '<div class="pub-summary-bar">' +
      '<span class="pub-summary-stats">' +
      u.escapeHtml(parts.join(' · ')) +
      '</span>' +
      copyAllBtn +
      '</div>'
    );
  }

  function renderDrawers(pub, id, hasTldr, hasBibtex, u) {
    var tldrDrawer = hasTldr
      ? '<div class="pub-drawer" data-drawer="tldr" id="pub-tldr-' +
        id +
        '" aria-hidden="true">' +
        '<div class="pub-tldr-box">' +
        (pub.tldr
          ? '<span class="pub-tldr-label">TL;DR</span><p class="pub-tldr-text">' +
            u.escapeHtml(pub.tldr) +
            '</p>'
          : '') +
        (pub.abstract
          ? '<p class="pub-abstract-text">' + u.escapeHtml(pub.abstract) + '</p>'
          : '') +
        '</div></div>'
      : '';

    var bibtexDrawer = hasBibtex
      ? '<div class="pub-drawer" data-drawer="bibtex" id="pub-bibtex-' +
        id +
        '" aria-hidden="true">' +
        '<div class="pub-bibtex-box">' +
        '<div class="pub-bibtex-head">' +
        '<span>BibTeX</span>' +
        '<button type="button" class="pub-copy-btn" tabindex="-1" data-copy-text="' +
        u.escapeHtml(pub.bibtex) +
        '" data-copy-msg="Copied BibTeX to clipboard">Copy BibTeX</button>' +
        '</div>' +
        '<pre class="pub-bibtex-pre"><code>' +
        u.escapeHtml(pub.bibtex) +
        '</code></pre>' +
        '</div></div>'
      : '';

    return tldrDrawer + bibtexDrawer;
  }

  function renderCompactRow(pub, u) {
    var id = u.escapeHtml(pub.id || '');
    var tone = u.safeColor(pub.statusTone, 'blue');
    var hasBibtex =
      pub.bibtex !== null && pub.bibtex !== undefined && String(pub.bibtex).trim() !== '';
    var hasTldr = Boolean(pub.tldr || pub.abstract);
    var yearLabel =
      pub.year !== null && pub.year !== undefined ? String(pub.year) : 'IEEE';

    var tldrBtn = hasTldr
      ? '<button type="button" class="pub-inline-btn" data-toggle="tldr" data-pub-id="' +
        id +
        '" aria-expanded="false" aria-controls="pub-tldr-' +
        id +
        '">TL;DR</button>'
      : '';

    var bibtexBtn = hasBibtex
      ? '<button type="button" class="pub-inline-btn" data-toggle="bibtex" data-pub-id="' +
        id +
        '" aria-expanded="false" aria-controls="pub-bibtex-' +
        id +
        '">BibTeX</button>'
      : '';

    var linksHtml = buildLinkPills(pub.links, u.sanitizeUrl, u.escapeHtml, true);

    return (
      '<article class="pub-row--editorial accent-left--' +
      tone +
      '" id="pub-' +
      id +
      '">' +
      '<div class="pub-row-meta">' +
      '<span class="pub-row-year">' +
      u.escapeHtml(yearLabel) +
      '</span>' +
      '<span class="tone-pill tone-pill--' +
      tone +
      '">' +
      u.escapeHtml(pub.status || 'Manuscript') +
      '</span>' +
      '</div>' +
      '<h3 class="pub-title pub-row-title">' +
      u.escapeHtml(pub.title) +
      '</h3>' +
      '<p class="pub-authors">' +
      formatAuthors(pub.authors, pub.mentor, u.escapeHtml) +
      '</p>' +
      '<p class="pub-venue">' +
      u.escapeHtml(pub.venue) +
      '</p>' +
      (pub.tldr
        ? '<p class="pub-row-tldr">' + u.escapeHtml(pub.tldr) + '</p>'
        : '') +
      '<div class="pub-row-actions">' +
      tldrBtn +
      bibtexBtn +
      linksHtml +
      '</div>' +
      renderDrawers(pub, id, hasTldr, hasBibtex, u) +
      '</article>'
    );
  }

  function renderCard(pub, u) {
    var id = u.escapeHtml(pub.id || '');
    var tone = u.safeColor(pub.statusTone, 'blue');
    var hasBibtex =
      pub.bibtex !== null && pub.bibtex !== undefined && String(pub.bibtex).trim() !== '';
    var hasTldr = Boolean(pub.tldr || pub.abstract);

    var highlightsHtml = '';
    if (Array.isArray(pub.highlights) && pub.highlights.length > 0) {
      highlightsHtml =
        '<ul class="pub-highlights">' +
        pub.highlights
          .map(function (h) {
            return '<li class="pub-highlight-item">' + u.escapeHtml(h) + '</li>';
          })
          .join('') +
        '</ul>';
    }

    var tagsHtml = '';
    if (Array.isArray(pub.tags) && pub.tags.length > 0) {
      tagsHtml =
        '<div class="pub-tags">' +
        pub.tags
          .map(function (t) {
            return '<span class="tag-chip">' + u.escapeHtml(t) + '</span>';
          })
          .join('') +
        '</div>';
    }

    var tldrBtn = hasTldr
      ? '<button type="button" class="btn btn-xs btn-outline" data-toggle="tldr" data-pub-id="' +
        id +
        '" aria-expanded="false" aria-controls="pub-tldr-' +
        id +
        '">Summary</button>'
      : '';

    var bibtexBtn = hasBibtex
      ? '<button type="button" class="btn btn-xs btn-outline" data-toggle="bibtex" data-pub-id="' +
        id +
        '" aria-expanded="false" aria-controls="pub-bibtex-' +
        id +
        '">BibTeX</button>'
      : '';

    var isIeee =
      pub.id === 'pub-zero-day-ieee' ||
      /ieee/i.test(String(pub.status || '') + ' ' + String(pub.venue || ''));
    var statusNote = !hasBibtex
      ? '<span class="pub-status-note">' +
        (isIeee
          ? 'Metadata Pending IEEE Xplore Index'
          : 'Research Internship Study · Pre-BibTeX') +
        '</span>'
      : '';

    var linkPills = buildLinkPills(pub.links, u.sanitizeUrl, u.escapeHtml, false);

    var doiMeta = pub.doi
      ? '<a class="pub-doi" href="https://doi.org/' + u.escapeHtml(pub.doi) + '">DOI</a>'
      : '';

    var permalinkBtn =
      '<button type="button" class="pub-permalink-btn" data-copy-permalink="pub-' +
      id +
      '" aria-label="Copy permalink for ' +
      u.escapeHtml(pub.title) +
      '" title="Copy direct link">#</button>';

    return (
      '<article class="pub-card" id="pub-' +
      id +
      '">' +
      '<h3 class="pub-title">' +
      u.escapeHtml(pub.title) +
      '</h3>' +
      '<p class="pub-authors">' +
      formatAuthors(pub.authors, pub.mentor, u.escapeHtml) +
      '</p>' +
      '<p class="pub-venue">' +
      u.escapeHtml(pub.venue) +
      '</p>' +
      '<div class="pub-actions">' +
      doiMeta + linkPills + ' ' +
      '</div>' +
      '<details class="citation-notes"><summary>Details</summary>' +
      '<div class="pub-actions">' + tldrBtn + bibtexBtn + permalinkBtn + '</div>' +
      renderDrawers(pub, id, hasTldr, hasBibtex, u) +
      '<p>' + u.escapeHtml(pub.status) + ' · ' + u.escapeHtml(pub.topic) + '</p>' +
      highlightsHtml + tagsHtml + statusNote + '</details>' +
      '</article>'
    );
  }

  function matchesQuery(pub, query) {
    if (!query) return true;
    var q = query.toLowerCase();
    var parts = [
      pub.title,
      pub.venue,
      pub.status,
      pub.topic,
      pub.mentor,
      pub.tldr,
      pub.abstract,
      pub.year !== null && pub.year !== undefined ? String(pub.year) : pub.yearGroup,
      Array.isArray(pub.authors) ? pub.authors.join(' ') : '',
      Array.isArray(pub.tags) ? pub.tags.join(' ') : '',
      Array.isArray(pub.highlights) ? pub.highlights.join(' ') : ''
    ];
    return parts.join(' ').toLowerCase().indexOf(q) !== -1;
  }

  Portfolio.renderPublications = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var allPubs = Array.isArray(data)
      ? data.slice()
      : data && Array.isArray(data.publications)
        ? data.publications.slice()
        : [];

    var isCompact = container.getAttribute('data-compact') === 'true';
    var limitAttr = parseInt(container.getAttribute('data-limit'), 10);
    var items =
      Number.isFinite(limitAttr) && limitAttr > 0 ? allPubs.slice(0, limitAttr) : allPubs;

    if (!items.length) {
      container.innerHTML = '<div class="empty-state">No publications recorded yet.</div>';
      return;
    }

    var showFilters = isCompact
      ? container.getAttribute('data-show-filters') === 'true'
      : container.getAttribute('data-show-filters') !== 'false';
    var topics = deriveTopics(items);
    var state = { topic: 'All', query: '' };

    var summaryBarHtml = !isCompact ? buildSummaryBar(items, u) : '';

    var toolbarHtml = '';
    if (showFilters) {
      var chipsHtml = topics
        .map(function (topic) {
          var active = topic === 'All';
          return (
            '<button type="button" class="filter-chip' +
            (active ? ' is-active' : '') +
            '" data-topic="' +
            u.escapeHtml(topic) +
            '" aria-pressed="' +
            (active ? 'true' : 'false') +
            '">' +
            u.escapeHtml(topic) +
            '</button>'
          );
        })
        .join('');

      toolbarHtml =
        '<div class="pub-toolbar">' +
        '<div class="filter-chips" role="group" aria-label="Filter publications by topic">' +
        chipsHtml +
        '</div>' +
        '<div class="pub-search-wrap">' +
        '<input type="search" class="pub-search-input" placeholder="Search title, venue, tag..." aria-label="Search publications" />' +
        '<span class="pub-count" aria-live="polite"></span>' +
        '</div>' +
        '</div>';
    }

    var toggle = document.getElementById('show-tools');
    var controls = summaryBarHtml + toolbarHtml;
    if (toggle) {
      controls = '<div id="publication-tools" hidden>' + controls + '</div>';
      toggle.onclick = function (event) {
        event.preventDefault();
        var tools = document.getElementById('publication-tools');
        tools.hidden = !tools.hidden;
        toggle.textContent = tools.hidden ? 'Search and filter' : 'Hide filters';
        toggle.setAttribute('aria-expanded', String(!tools.hidden));
        if (!tools.hidden) tools.querySelector('input').focus();
      };
    }
    container.innerHTML = controls + '<div class="pub-groups"></div>';

    var groupsEl = container.querySelector('.pub-groups');
    var countEl = container.querySelector('.pub-count');
    var searchInput = container.querySelector('.pub-search-input');

    function updateList() {
      var filtered = items.filter(function (pub) {
        var topicOk = state.topic === 'All' || pub.topic === state.topic;
        return topicOk && matchesQuery(pub, state.query);
      });

      if (countEl) {
        countEl.textContent =
          filtered.length === items.length
            ? items.length + (items.length === 1 ? ' entry' : ' entries')
            : filtered.length + ' of ' + items.length;
      }

      if (!filtered.length) {
        groupsEl.innerHTML =
          '<div class="empty-state">' +
          '<p>No publications match the current filter.</p>' +
          (showFilters
            ? '<button type="button" class="btn btn-xs btn-outline pub-reset-btn">Reset filters</button>'
            : '') +
          '</div>';
        return;
      }

      if (isCompact) {
        groupsEl.innerHTML =
          '<div class="pub-list pub-list--compact">' +
          filtered
            .map(function (pub) {
              return renderCompactRow(pub, u);
            })
            .join('') +
          '</div>';
        return;
      }

      var groups = groupByYear(filtered);
      groupsEl.innerHTML = groups
        .map(function (group) {
          return (
            '<section class="pub-year-group" aria-label="' +
            u.escapeHtml(group.label) +
            '">' +
            '<h2 class="pub-year-heading">' +
            u.escapeHtml(group.label) +
            '</h2>' +
            '<div class="pub-list">' +
            group.items
              .map(function (pub) {
                return renderCard(pub, u);
              })
              .join('') +
            '</div>' +
            '</section>'
          );
        })
        .join('');
    }

    function resetFilters() {
      state.topic = 'All';
      state.query = '';
      var inputEl = container.querySelector('.pub-search-input');
      if (inputEl) inputEl.value = '';
      container.querySelectorAll('.filter-chip[data-topic]').forEach(function (btn) {
        var isAll = btn.getAttribute('data-topic') === 'All';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      updateList();
    }

    updateList();

    container._pubRender = {
      state: state,
      updateList: updateList,
      resetFilters: resetFilters,
      revealById: function (targetDomId) {
        if (!targetDomId || targetDomId.indexOf('pub-') !== 0) return false;
        var pubId = targetDomId.slice(4);
        var hasMatch = items.some(function (p) {
          return p && p.id === pubId;
        });
        if (!hasMatch) return false;
        if (!document.getElementById(targetDomId)) {
          resetFilters();
        }
        return Boolean(document.getElementById(targetDomId));
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value.trim();
        updateList();
      });
    }

    if (container.dataset.pubBound === '1') return;
    container.dataset.pubBound = '1';

    container.addEventListener('click', function (e) {
      var ctx = container._pubRender;
      if (!ctx) return;

      var chip = e.target.closest('.filter-chip[data-topic]');
      if (chip && container.contains(chip)) {
        ctx.state.topic = chip.getAttribute('data-topic') || 'All';
        container.querySelectorAll('.filter-chip[data-topic]').forEach(function (btn) {
          var isSelected = btn === chip;
          btn.classList.toggle('is-active', isSelected);
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });
        ctx.updateList();
        return;
      }

      var resetBtn = e.target.closest('.pub-reset-btn');
      if (resetBtn && container.contains(resetBtn)) {
        ctx.resetFilters();
        return;
      }

      var toggleBtn = e.target.closest('[data-toggle][data-pub-id]');
      if (toggleBtn && container.contains(toggleBtn)) {
        var card = toggleBtn.closest('.pub-card, .pub-row--editorial');
        if (!card) return;
        var drawerKey = toggleBtn.getAttribute('data-toggle');
        var targetDrawer = card.querySelector('.pub-drawer[data-drawer="' + drawerKey + '"]');
        if (!targetDrawer) return;

        var willOpen = !targetDrawer.classList.contains('is-open');

        card.querySelectorAll('.pub-drawer').forEach(function (drawer) {
          var open = drawer === targetDrawer ? willOpen : false;
          drawer.classList.toggle('is-open', open);
          drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
          var copyBtn = drawer.querySelector('.pub-copy-btn');
          if (copyBtn) {
            copyBtn.setAttribute('tabindex', open ? '0' : '-1');
          }
        });

        card.querySelectorAll('[data-toggle]').forEach(function (btn) {
          var open = btn === toggleBtn ? willOpen : false;
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }
    });
  };
})(window);
