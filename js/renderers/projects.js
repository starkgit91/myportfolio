/** Searchable project bibliography and technical notes. */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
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

  function deriveCategories(projects) {
    var seen = Object.create(null);
    var cats = ['All'];
    projects.forEach(function (p) {
      if (p && p.category && !seen[p.category]) {
        seen[p.category] = true;
        cats.push(p.category);
      }
    });
    return cats;
  }

  function buildRelatedPubLink(pubId, u) {
    if (!pubId) return '';
    var targetId = 'pub-' + pubId;
    var onCurrentPage = Boolean(document.getElementById(targetId));
    var href = onCurrentPage ? '#' + targetId : 'research.html#' + targetId;
    return (
      '<a class="btn btn-xs btn-ghost" href="' +
      u.escapeHtml(href) +
      '">Related Paper →</a>'
    );
  }

  function renderProjectListItems(arr, cls, u) {
    if (!Array.isArray(arr) || !arr.length) return '';
    return (
      '<ul class="' +
      cls +
      '">' +
      arr
        .map(function (item) {
          return '<li>' + u.escapeHtml(item) + '</li>';
        })
        .join('') +
      '</ul>'
    );
  }

  function renderProjectFooter(project, u, compact) {
    var parts = [];
    if (project.repoUrl) {
      var safeRepo = u.sanitizeUrl(project.repoUrl);
      if (safeRepo) {
        parts.push(
          '<a class="btn btn-xs btn-outline" href="' +
            safeRepo +
            '" target="_blank" rel="noopener noreferrer">' +
            (compact ? 'Repo' : 'Repository') +
            ' ↗</a>'
        );
      }
    }
    if (project.relatedPublicationId) {
      parts.push(buildRelatedPubLink(project.relatedPublicationId, u));
    }
    if (!parts.length) {
      return '<div class="system-footer"><span class="system-private-note">Academic Implementation</span></div>';
    }
    return '<div class="system-footer">' + parts.join('') + '</div>';
  }

  function renderPermalinkButton(project, u) {
    var id = u.escapeHtml(project.id || '');
    return (
      '<button type="button" class="system-permalink-btn pub-permalink-btn" data-copy-permalink="proj-' +
      id +
      '" aria-label="Copy link to ' +
      u.escapeHtml(project.title) +
      '" title="Copy direct link">#</button>'
    );
  }

  function projectEntry(project, u) {
    var esc = u.escapeHtml;
    var notes = renderProjectListItems(project.architecture, 'implementation', u) +
      renderProjectListItems(project.metrics, 'results', u);
    var metadata = [project.subtitle, project.language, (project.tags || []).join(', ')]
      .filter(Boolean).join(' · ');
    return '<article class="project-entry" id="proj-' + esc(project.id) + '">' +
      '<div class="entry-line"><h2>' + esc(project.title) + '</h2>' +
      (project.updated ? '<time datetime="' + esc(project.updated) + '">Updated ' +
        esc(project.updated) + '</time>' : '') + '</div>' +
      '<p>' + esc(project.overview || project.summary) + '</p>' +
      '<div class="entry-links">' + renderProjectFooter(project, u, true) +
      renderPermalinkButton(project, u) + '</div>' +
      '<details><summary>Technical details</summary><p>' + esc(metadata) + '</p><p>' + esc(project.summary) + '</p>' +
      (project.caveat ? '<p class="qualification">' + esc(project.caveat) + '</p>' : '') +
      notes + '</details></article>';
  }

  function matchesProjectQuery(project, query) {
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [
      project.title,
      project.subtitle,
      project.category,
      project.language,
      project.overview,
      project.summary,
      project.caveat,
      project.updated,
      Array.isArray(project.architecture) ? project.architecture.join(' ') : '',
      Array.isArray(project.metrics) ? project.metrics.join(' ') : '',
      Array.isArray(project.tags) ? project.tags.join(' ') : ''
    ]
      .join(' ')
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  Portfolio.renderProjects = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var allProjects = Array.isArray(data)
      ? data.slice()
      : data && Array.isArray(data.projects)
        ? data.projects.slice()
        : [];

    var featuredOnly = container.getAttribute('data-featured-only') === 'true';

    var showFilters = container.getAttribute('data-show-filters') === 'true';
    var showSearch = container.getAttribute('data-show-search') === 'true';
    var limitAttr = parseInt(container.getAttribute('data-limit'), 10);

    var scoped = featuredOnly
      ? allProjects.filter(function (p) {
          return Boolean(p && p.featuredOnHome);
        })
      : allProjects;

    if (Number.isFinite(limitAttr) && limitAttr > 0) {
      scoped = scoped.slice(0, limitAttr);
    }

    if (!scoped.length) {
      container.innerHTML = '<div class="empty-state">No systems recorded yet.</div>';
      return;
    }

    var categories = deriveCategories(scoped);
    var state = { category: 'All', query: '' };

    var filterHtml = '';
    if (showFilters || showSearch) {
      var chipsHtml = showFilters
        ? '<div class="filter-chips" role="group" aria-label="Filter projects by domain">' +
          categories
            .map(function (cat) {
              var isAll = cat === 'All';
              return (
                '<button type="button" class="filter-chip' +
                (isAll ? ' is-active' : '') +
                '" data-category="' +
                u.escapeHtml(cat) +
                '" aria-pressed="' +
                (isAll ? 'true' : 'false') +
                '">' +
                u.escapeHtml(cat) +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        : '';

      var searchHtml = showSearch
        ? '<div class="pub-search-wrap">' +
          '<input type="search" class="pub-search-input projects-search-input" placeholder="Search projects" aria-label="Search engineering projects" />' +
          '<span class="systems-count" aria-live="polite"></span>' +
          '</div>'
        : '<span class="systems-count" aria-live="polite"></span>';

      filterHtml =
        '<div class="filter-bar">' +
        chipsHtml +
        searchHtml +
        '</div>';
    }

    container.innerHTML = filterHtml + '<div class="systems-content"></div>';
    var contentEl = container.querySelector('.systems-content');
    var countEl = container.querySelector('.systems-count');
    var searchInput = container.querySelector('.projects-search-input');

    function renderScoped() {
      var filtered = scoped.filter(function (p) {
        var catOk = state.category === 'All' || p.category === state.category;
        return catOk && matchesProjectQuery(p, state.query);
      });

      if (countEl) {
        countEl.textContent =
          filtered.length === scoped.length
            ? scoped.length + (scoped.length === 1 ? ' project' : ' projects')
            : filtered.length + ' of ' + scoped.length + ' projects';
      }

      if (!filtered.length) {
        contentEl.innerHTML =
          '<div class="empty-state">' +
          '<p>No projects match the current filter.</p>' +
          (showFilters || showSearch
            ? '<button type="button" class="btn btn-xs btn-outline proj-reset-btn">Reset filters</button>'
            : '') +
          '</div>';
        return;
      }

      contentEl.innerHTML = filtered.map(function (project) {
        return projectEntry(project, u);
      }).join('');
    }

    function resetFilters() {
      state.category = 'All';
      state.query = '';
      var inputEl = container.querySelector('.projects-search-input');
      if (inputEl) inputEl.value = '';
      container.querySelectorAll('.filter-chip[data-category]').forEach(function (btn) {
        var isAll = btn.getAttribute('data-category') === 'All';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      renderScoped();
    }

    renderScoped();

    container._projRender = {
      state: state,
      setCategory: function (nextCat) {
        state.category = nextCat;
        renderScoped();
      },
      resetFilters: resetFilters,
      revealById: function (targetDomId) {
        if (!targetDomId || targetDomId.indexOf('proj-') !== 0) return false;
        var projId = targetDomId.slice(5);
        var hasMatch = scoped.some(function (p) {
          return p && p.id === projId;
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
        renderScoped();
      });
    }

    if (container.dataset.projBound === '1') return;
    container.dataset.projBound = '1';

    container.addEventListener('click', function (e) {
      var resetBtn = e.target.closest('.proj-reset-btn');
      if (resetBtn && container.contains(resetBtn)) {
        if (container._projRender) container._projRender.resetFilters();
        return;
      }

      var chip = e.target.closest('.filter-chip[data-category]');
      if (chip && container.contains(chip)) {
        var nextCat = chip.getAttribute('data-category') || 'All';
        container.querySelectorAll('.filter-chip[data-category]').forEach(function (btn) {
          var selected = btn === chip;
          btn.classList.toggle('is-active', selected);
          btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        if (container._projRender) {
          container._projRender.setCategory(nextCat);
        }
        return;
      }

    });
  };
})(window);
