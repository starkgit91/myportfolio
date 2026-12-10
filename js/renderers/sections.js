/**
 * Portfolio Section Renderers
 * --------------------------------------------------------------------------
 * Pure DOM mount renderers for hero metrics, editorial/standard news list,
 * research pillars, non-duplicative thesis architecture & deep-dive,
 * teaching/service, compact/full timeline, beyond research, coursework,
 * dynamic about identity, skills stack, achievements, and contact channels.
 */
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

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || '').trim());
  }

  Portfolio.renderHeroMetrics = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var metrics =
      data && Array.isArray(data.heroMetrics) ? data.heroMetrics : [];
    if (!metrics.length) return;

    container.innerHTML =
      '<div class="metrics-grid">' +
      metrics
        .map(function (m) {
          var color = u.safeColor(m.color, 'blue');
          return (
            '<div class="metric-tile metric-tile--' +
            color +
            '">' +
            '<span class="metric-value">' +
            u.escapeHtml(m.value) +
            '</span>' +
            '<span class="metric-label">' +
            u.escapeHtml(m.label) +
            '</span>' +
            (m.sublabel
              ? '<span class="metric-sub">' + u.escapeHtml(m.sublabel) + '</span>'
              : '') +
            '</div>'
          );
        })
        .join('') +
      '</div>';
  };

  Portfolio.renderNews = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var news = data && Array.isArray(data.news) ? data.news : [];
    if (!news.length) return;

    var isEditorial = container.getAttribute('data-variant') === 'editorial';

    if (isEditorial) {
      container.innerHTML =
        '<ul class="news-list news-list--editorial">' +
        news
          .map(function (item) {
            var linkHtml = '';
            if (item.linkUrl && item.linkLabel) {
              var safeHref = u.sanitizeUrl(item.linkUrl);
              if (safeHref) {
                var ext = isExternalUrl(item.linkUrl);
                linkHtml =
                  '<a class="news-link editorial-link" href="' +
                  safeHref +
                  '"' +
                  (ext ? ' target="_blank" rel="noopener noreferrer"' : '') +
                  '>' +
                  u.escapeHtml(item.linkLabel) +
                  (ext ? ' ↗' : ' →') +
                  '</a>';
              }
            }
            return (
              '<li class="news-item">' +
              '<span class="news-date">' +
              u.escapeHtml(item.date) +
              '</span>' +
              '<span class="news-text">' +
              u.escapeHtml(item.text) +
              '</span>' +
              linkHtml +
              '</li>'
            );
          })
          .join('') +
        '</ul>';
      return;
    }

    container.innerHTML =
      '<div class="news-strip">' +
      '<ul class="news-list">' +
      news
        .map(function (item) {
          var color = u.safeColor(item.color, 'blue');
          var linkHtml = '';
          if (item.linkUrl && item.linkLabel) {
            var safeHref = u.sanitizeUrl(item.linkUrl);
            if (safeHref) {
              var ext = isExternalUrl(item.linkUrl);
              linkHtml =
                '<a class="news-link" href="' +
                safeHref +
                '"' +
                (ext ? ' target="_blank" rel="noopener noreferrer"' : '') +
                '>' +
                u.escapeHtml(item.linkLabel) +
                (ext ? ' ↗' : ' →') +
                '</a>';
            }
          }
          return (
            '<li class="news-item">' +
            '<span class="news-date">' +
            u.escapeHtml(item.date) +
            '</span>' +
            '<span class="tone-pill tone-pill--' +
            color +
            ' news-cat">' +
            u.escapeHtml(item.category) +
            '</span>' +
            '<span class="news-text">' +
            u.escapeHtml(item.text) +
            '</span>' +
            linkHtml +
            '</li>'
          );
        })
        .join('') +
      '</ul>' +
      '</div>';
  };

  Portfolio.renderPillars = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var pillars =
      data && Array.isArray(data.researchPillars) ? data.researchPillars : [];
    if (!pillars.length) return;

    container.innerHTML =
      '<div class="pillars-grid">' +
      pillars
        .map(function (pillar) {
          var color = u.safeColor(pillar.color, 'blue');
          var topicsHtml = Array.isArray(pillar.topics)
            ? '<div class="pillar-topics">' +
              pillar.topics
                .map(function (t) {
                  return '<span class="tag-chip">' + u.escapeHtml(t) + '</span>';
                })
                .join('') +
              '</div>'
            : '';

          return (
            '<article class="pillar-card accent-top--' +
            color +
            '">' +
            '<div class="pillar-head">' +
            '<span class="pillar-icon tone-soft--' +
            color +
            '">' +
            u.getIconSvg(pillar.icon || 'cpu', 18) +
            '</span>' +
            '<h3 class="pillar-title">' +
            u.escapeHtml(pillar.title) +
            '</h3>' +
            '</div>' +
            '<p class="pillar-summary">' +
            u.escapeHtml(pillar.summary) +
            '</p>' +
            topicsHtml +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  function buildOranRicSvg(u) {
    return (
      '<svg class="arch-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 186" width="100%" role="img" aria-label="O-RAN Non-RT and Near-RT RIC 5G NR Network Slicing Architecture">' +
      '<title>O-RAN Non-RT and Near-RT RIC 5G NR Network Slicing Architecture</title>' +
      '<text x="260" y="15" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="500" fill="var(--ink-muted)">Closed-Loop O-RAN RIC Control · LLM + Causal RL + DSIC</text>' +
      '<rect x="10" y="28" width="144" height="84" rx="6" fill="var(--g-blue-soft)" stroke="var(--accent)" stroke-width="1.2"/>' +
      '<text x="82" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--g-blue-ink)">Non-RT RIC</text>' +
      '<text x="82" y="68" text-anchor="middle" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--ink-primary)">LLM Policy Engine</text>' +
      '<text x="82" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-secondary)">RAG + SLA Intent</text>' +
      '<text x="82" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-muted)">&gt; 1s Horizon</text>' +
      '<line x1="154" y1="70" x2="176" y2="70" stroke="var(--accent)" stroke-width="1.5"/>' +
      '<polygon points="182,70 175,66.5 175,73.5" fill="var(--accent)"/>' +
      '<text x="168" y="62" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--g-blue-ink)">A1</text>' +
      '<rect x="182" y="26" width="156" height="88" rx="6" fill="var(--g-green-soft)" stroke="var(--g-green)" stroke-width="1.2"/>' +
      '<text x="260" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--g-green-ink)">Near-RT RIC xApp</text>' +
      '<text x="260" y="66" text-anchor="middle" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--ink-primary)">Causal RL + DSIC</text>' +
      '<text x="260" y="83" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-secondary)">RB / PDCP / RLC</text>' +
      '<text x="260" y="101" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-muted)">10ms - 1s Loop</text>' +
      '<line x1="338" y1="70" x2="360" y2="70" stroke="var(--g-green)" stroke-width="1.5"/>' +
      '<polygon points="366,70 359,66.5 359,73.5" fill="var(--g-green)"/>' +
      '<text x="352" y="62" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--g-green-ink)">E2</text>' +
      '<rect x="366" y="28" width="144" height="84" rx="6" fill="var(--bg-canvas)" stroke="var(--g-red)" stroke-width="1.2"/>' +
      '<text x="438" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--g-red-ink)">5G NR RAN</text>' +
      '<text x="438" y="68" text-anchor="middle" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--ink-primary)">OAI &amp; srsRAN</text>' +
      '<text x="438" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-secondary)">URLLC/eMBB/mMTC</text>' +
      '<text x="438" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="400" fill="var(--ink-muted)">Dynamic PRBs</text>' +
      '<path d="M 438 112 L 438 144 L 82 144 L 82 118" fill="none" stroke="var(--ink-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<polygon points="82,112 78.5,119 85.5,119" fill="var(--ink-muted)"/>' +
      '<rect x="134" y="132" width="252" height="23" rx="4" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2"/>' +
      '<text x="260" y="147" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="500" fill="var(--ink-secondary)">' +
      u.escapeHtml('KPM Telemetry · Truthful Demand & QoS State') +
      '</text>' +
      '<text x="260" y="177" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="500" fill="var(--ink-muted)">IIT Indore M.Tech Thesis · Prof. Dibbendu Roy</text>' +
      '</svg>'
    );
  }

  Portfolio.renderThesisArchitecture = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var pubs = data && Array.isArray(data.publications) ? data.publications : [];
    var thesis = pubs.find(function (p) {
      return (
        p &&
        (p.id === 'pub-oran-llm-thesis' ||
          (Array.isArray(p.architectureCards) && p.architectureCards.length > 0))
      );
    });
    if (!thesis) return;

    var tone = u.safeColor(thesis.statusTone, 'blue');
    var cards = Array.isArray(thesis.architectureCards)
      ? thesis.architectureCards
      : [];

    var archCardsHtml =
      '<div class="arch-cards-grid">' +
      cards
        .map(function (card) {
          var c = u.safeColor(card.color, 'blue');
          return (
            '<div class="arch-card accent-top--' +
            c +
            '">' +
            '<span class="arch-card-label">' +
            u.escapeHtml(card.label) +
            '</span>' +
            '<p class="arch-card-detail">' +
            u.escapeHtml(card.detail) +
            '</p>' +
            '</div>'
          );
        })
        .join('') +
      '</div>';

    var highlightsHtml =
      Array.isArray(thesis.highlights) && thesis.highlights.length
        ? '<ul class="bullet-list">' +
          thesis.highlights
            .map(function (h) {
              return (
                '<li class="bullet-item">' +
                '<span class="bullet-dot bg--' +
                tone +
                '" aria-hidden="true"></span>' +
                '<span>' +
                u.escapeHtml(h) +
                '</span></li>'
              );
            })
            .join('') +
          '</ul>'
        : '';

    var tagsHtml =
      Array.isArray(thesis.tags) && thesis.tags.length
        ? '<div class="thesis-tags">' +
          thesis.tags
            .map(function (t) {
              return '<span class="tag-chip">' + u.escapeHtml(t) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    var codeHref =
      thesis.links && thesis.links.code
        ? u.sanitizeUrl(thesis.links.code)
        : '';

    var projects = data && Array.isArray(data.projects) ? data.projects : [];
    var dsicProject = projects.find(function (p) {
      return p && p.id === 'Incentive-Learning-RL-Frontier-Scheduler';
    });
    var dsicHref =
      dsicProject && dsicProject.repoUrl
        ? u.sanitizeUrl(dsicProject.repoUrl)
        : '';

    container.innerHTML =
      '<div class="thesis-card">' +
      '<div class="thesis-meta">' +
      '<span class="tone-pill tone-pill--' +
      tone +
      '">Closed-Loop O-RAN RIC Stack</span>' +
      '<span class="thesis-venue">Advisor: ' +
      u.escapeHtml(thesis.mentor || 'Prof. Dibbendu Roy (IIT Indore)') +
      ' · Dec. 2025 – Present</span>' +
      '</div>' +
      '<div class="svg-diagram-frame">' +
      buildOranRicSvg(u) +
      '</div>' +
      archCardsHtml +
      highlightsHtml +
      tagsHtml +
      '<div class="thesis-actions">' +
      (codeHref
        ? '<a class="btn btn-xs btn-outline" href="' +
          codeHref +
          '" target="_blank" rel="noopener noreferrer">O-RAN Thesis Repository ↗</a>'
        : '') +
      (dsicHref
        ? '<a class="btn btn-xs btn-outline" href="' +
          dsicHref +
          '" target="_blank" rel="noopener noreferrer">DSIC Frontier Scheduler ↗</a>'
        : '') +
      '<a class="btn btn-xs btn-ghost" href="#pub-' +
      u.escapeHtml(thesis.id) +
      '">Publication Entry ↑</a>' +
      '</div>' +
      '</div>';
  };

  Portfolio.renderResearchDeepDive = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var pubs = data && Array.isArray(data.publications) ? data.publications : [];
    var study = pubs.find(function (p) {
      return (
        p &&
        (p.id === 'pub-genetic-circuits-iitk' ||
          (Array.isArray(p.bulletPoints) && p.bulletPoints.length > 0))
      );
    });
    if (!study) return;

    var tone = u.safeColor(study.statusTone, 'green');
    var bullets = Array.isArray(study.bulletPoints)
      ? study.bulletPoints
      : Array.isArray(study.highlights)
        ? study.highlights
        : [];

    var stages = [
      {
        label: '1. Biochemical Dynamics',
        color: 'blue',
        detail: 'Mathematical rate equations for gene regulators, toggle switches, and oscillators.'
      },
      {
        label: '2. Equivalent Circuits',
        color: 'green',
        detail: 'RC & nonlinear analog circuit synthesis, parameter optimization, and LTspice / MATLAB validation.'
      },
      {
        label: '3. Neural & RL Control',
        color: 'yellow',
        detail: 'Neural ODE trajectory approximations paired with custom-cost RL stability controllers.'
      }
    ];

    var stagesHtml =
      '<div class="arch-cards-grid">' +
      stages
        .map(function (st) {
          return (
            '<div class="arch-card accent-top--' +
            st.color +
            '">' +
            '<span class="arch-card-label">' +
            u.escapeHtml(st.label) +
            '</span>' +
            '<p class="arch-card-detail">' +
            u.escapeHtml(st.detail) +
            '</p>' +
            '</div>'
          );
        })
        .join('') +
      '</div>';

    var bulletsHtml = bullets.length
      ? '<ul class="bullet-list">' +
        bullets
          .map(function (pt) {
            return (
              '<li class="bullet-item">' +
              '<span class="bullet-dot bg--' +
              tone +
              '" aria-hidden="true"></span>' +
              '<span>' +
              u.escapeHtml(pt) +
              '</span></li>'
            );
          })
          .join('') +
        '</ul>'
      : '';

    var tagsHtml =
      Array.isArray(study.tags) && study.tags.length
        ? '<div class="research-deep-tags">' +
          study.tags
            .map(function (t) {
              return '<span class="tag-chip">' + u.escapeHtml(t) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    container.innerHTML =
      '<article class="research-deep-card accent-top--' +
      tone +
      '">' +
      '<div class="research-deep-head">' +
      '<span class="tone-pill tone-pill--' +
      tone +
      '">Circuit Modeling &amp; Neural Control Pipeline</span>' +
      (study.mentor
        ? '<span class="research-deep-mentor">Mentor: ' +
          u.escapeHtml(study.mentor) +
          ' · May – Jul. 2024</span>'
        : '') +
      '</div>' +
      stagesHtml +
      bulletsHtml +
      tagsHtml +
      '<div class="thesis-actions">' +
      '<a class="btn btn-xs btn-ghost" href="#pub-' +
      u.escapeHtml(study.id) +
      '">Summary Entry ↑</a>' +
      '</div>' +
      '</article>';
  };

  Portfolio.renderTeachingService = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var raw =
      data && Array.isArray(data.teachingAndService)
        ? data.teachingAndService
        : [];
    var verified = raw.filter(function (item) {
      return item && item.verified === true;
    });
    if (!verified.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML =
      '<div class="teaching-grid">' +
      verified
        .map(function (item) {
          var color = u.safeColor(item.color, 'blue');
          var bulletsHtml =
            Array.isArray(item.highlights) && item.highlights.length
              ? '<ul class="bullet-list">' +
                item.highlights
                  .map(function (h) {
                    return (
                      '<li class="bullet-item">' +
                      '<span class="bullet-dot bg--' +
                      color +
                      '" aria-hidden="true"></span>' +
                      '<span>' +
                      u.escapeHtml(h) +
                      '</span></li>'
                    );
                  })
                  .join('') +
                '</ul>'
              : '';

          return (
            '<article class="teaching-card accent-top--' +
            color +
            '">' +
            '<div class="teaching-header">' +
            '<h3 class="teaching-title">' +
            u.escapeHtml(item.role) +
            '</h3>' +
            (item.period
              ? '<span class="teaching-period">' +
                u.escapeHtml(item.period) +
                '</span>'
              : '') +
            '</div>' +
            '<p class="teaching-org">' +
            u.escapeHtml(item.organization) +
            '</p>' +
            '<p class="teaching-summary">' +
            u.escapeHtml(item.summary) +
            '</p>' +
            bulletsHtml +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  Portfolio.renderTimeline = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var allItems = data && Array.isArray(data.timeline) ? data.timeline : [];
    var isCompact = container.getAttribute('data-compact') === 'true';
    var limitAttr = parseInt(container.getAttribute('data-limit'), 10);
    var items =
      Number.isFinite(limitAttr) && limitAttr > 0
        ? allItems.slice(0, limitAttr)
        : allItems;
    if (!items.length) return;

    if (isCompact) {
      container.innerHTML =
        '<div class="timeline timeline--compact">' +
        items
          .map(function (item) {
            var color = u.safeColor(item.color, 'blue');
            return (
              '<article class="timeline-item timeline-row--compact">' +
              '<span class="timeline-period">' +
              u.escapeHtml(item.period) +
              '</span>' +
              '<div class="timeline-row-main">' +
              '<span class="timeline-dot bg--' +
              color +
              '" aria-hidden="true"></span>' +
              '<h3 class="timeline-title">' +
              u.escapeHtml(item.title) +
              '</h3>' +
              '<span class="timeline-inst">· ' +
              u.escapeHtml(item.institution) +
              '</span>' +
              '</div>' +
              (item.highlight
                ? '<span class="timeline-highlight">' +
                  u.escapeHtml(item.highlight) +
                  '</span>'
                : '<span></span>') +
              '</article>'
            );
          })
          .join('') +
        '</div>';
      return;
    }

    container.innerHTML =
      '<div class="timeline">' +
      items
        .map(function (item) {
          var color = u.safeColor(item.color, 'blue');
          return (
            '<article class="timeline-item">' +
            '<div class="timeline-marker bg--' +
            color +
            '" aria-hidden="true"></div>' +
            '<div class="timeline-content">' +
            '<div class="timeline-header">' +
            '<span class="timeline-period">' +
            u.escapeHtml(item.period) +
            '</span>' +
            (item.category
              ? '<span class="tone-pill tone-pill--' +
                color +
                '">' +
                u.escapeHtml(item.category) +
                '</span>'
              : '') +
            '</div>' +
            '<h3 class="timeline-title">' +
            u.escapeHtml(item.title) +
            '</h3>' +
            '<p class="timeline-inst">' +
            u.escapeHtml(item.institution) +
            '</p>' +
            (item.highlight
              ? '<p class="timeline-highlight">' +
                u.escapeHtml(item.highlight) +
                '</p>'
              : '') +
            '<p class="timeline-desc">' +
            u.escapeHtml(item.description) +
            '</p>' +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  Portfolio.renderBeyondResearch = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var items =
      data && Array.isArray(data.beyondResearch) ? data.beyondResearch : [];
    if (!items.length) return;

    container.innerHTML =
      '<div class="beyond-grid">' +
      items
        .map(function (item) {
          var color = u.safeColor(item.color, 'blue');
          return (
            '<article class="beyond-card accent-top--' +
            color +
            '" id="' +
            u.escapeHtml(item.id || '') +
            '">' +
            '<div class="beyond-card-head">' +
            '<span class="beyond-icon tone-soft--' +
            color +
            '">' +
            u.getIconSvg(item.icon || 'star', 20) +
            '</span>' +
            '<div class="beyond-titles">' +
            '<h3 class="beyond-title">' +
            u.escapeHtml(item.title) +
            '</h3>' +
            (item.subtitle
              ? '<p class="beyond-subtitle">' + u.escapeHtml(item.subtitle) + '</p>'
              : '') +
            '</div>' +
            '</div>' +
            '<p class="beyond-summary">' +
            u.escapeHtml(item.summary) +
            '</p>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  Portfolio.renderCoursework = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var groups =
      data && Array.isArray(data.coursework) ? data.coursework : [];
    if (!groups.length) return;

    container.innerHTML =
      '<div class="coursework-grid">' +
      groups
        .map(function (group) {
          var color = u.safeColor(group.color, 'blue');
          var items = Array.isArray(group.items) ? group.items : [];
          return (
            '<article class="coursework-card accent-top--' +
            color +
            '" id="' +
            u.escapeHtml(group.id || '') +
            '">' +
            '<div class="coursework-head">' +
            '<div style="display:inline-flex;align-items:center;gap:10px;min-width:0">' +
            '<span class="beyond-icon tone-soft--' +
            color +
            '">' +
            u.getIconSvg('book', 18) +
            '</span>' +
            '<h3 class="coursework-title">' +
            u.escapeHtml(group.title) +
            '</h3>' +
            '</div>' +
            '<span class="coursework-count">' +
            items.length +
            ' courses</span>' +
            '</div>' +
            '<ul class="coursework-list">' +
            items
              .map(function (course) {
                return (
                  '<li class="coursework-item">' +
                  u.escapeHtml(course) +
                  '</li>'
                );
              })
              .join('') +
            '</ul>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  Portfolio.renderAboutIdentity = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var profile = data && data.profile ? data.profile : null;
    if (!profile) return;

    var imgUrl = profile.profileImage ? u.sanitizeUrl(profile.profileImage) : '';
    var avatarHtml = imgUrl
      ? '<img class="identity-photo" src="' +
        imgUrl +
        '" alt="' +
        u.escapeHtml(profile.name || 'Prashant Mishra') +
        '" width="64" height="64" />'
      : '<div class="identity-emblem" aria-hidden="true">' +
        u.escapeHtml(profile.initials || 'PM') +
        '</div>';

    var facts = [
      {
        label: 'M.Tech CSP',
        value: 'IIT Indore (2025–Present · 8.88/10)'
      },
      {
        label: 'Roll No.',
        value: profile.rollNumber || '2502102014'
      },
      {
        label: 'Industry Intern',
        value: 'CDAC (June 2026–Present)'
      },
      {
        label: 'B.Tech (AI Minor)',
        value: 'NIT Andhra Pradesh (8.32/10)'
      },
      {
        label: 'GATE 2025 (ECE)',
        value: 'AIR 1297'
      }
    ];

    if (profile.institutionalEmail) {
      facts.push({
        label: 'IITI Email',
        valueHtml:
          '<a class="editorial-link" href="mailto:' +
          u.escapeHtml(profile.institutionalEmail) +
          '">' +
          u.escapeHtml(profile.institutionalEmail) +
          '</a>'
      });
    }

    if (profile.email) {
      facts.push({
        label: 'Email',
        valueHtml:
          '<a class="editorial-link" href="mailto:' +
          u.escapeHtml(profile.email) +
          '">' +
          u.escapeHtml(profile.email) +
          '</a>'
      });
    }

    if (profile.location) {
      facts.push({
        label: 'Location',
        value: profile.location
      });
    }

    var resumeHref = profile.resumeUrl ? u.sanitizeUrl(profile.resumeUrl) : '';
    var copyTarget = profile.institutionalEmail || profile.email || '';

    container.innerHTML =
      '<aside class="identity-card reveal is-visible" aria-label="Academic summary">' +
      '<div class="identity-header">' +
      avatarHtml +
      '<div class="identity-meta">' +
      '<h3 class="identity-name">' +
      u.escapeHtml(profile.name || 'Prashant Mishra') +
      '</h3>' +
      '<p class="identity-role">' +
      u.escapeHtml(profile.role || 'Hardware Systems Engineer & ML Researcher') +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="identity-facts">' +
      facts
        .map(function (f) {
          return (
            '<div class="identity-fact-row">' +
            '<span class="identity-fact-label">' +
            u.escapeHtml(f.label) +
            '</span>' +
            '<span class="identity-fact-value">' +
            (f.valueHtml ? f.valueHtml : u.escapeHtml(f.value)) +
            '</span>' +
            '</div>'
          );
        })
        .join('') +
      '</div>' +
      (resumeHref || copyTarget
        ? '<div class="hero-actions" style="margin-bottom:0">' +
          (resumeHref
            ? '<a class="btn btn-xs btn-outline" href="' +
              resumeHref +
              '" target="_blank" rel="noopener noreferrer">CV PDF ↗</a>'
            : '') +
          (copyTarget
            ? '<button type="button" class="btn btn-xs btn-ghost" data-copy-email="' +
              u.escapeHtml(copyTarget) +
              '">Copy Email</button>'
            : '') +
          '</div>'
        : '') +
      '</aside>';
  };

  Portfolio.renderSkills = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var skills = data && Array.isArray(data.skills) ? data.skills : [];
    if (!skills.length) return;

    container.innerHTML =
      '<div class="skills-grid">' +
      skills
        .map(function (group) {
          var color = u.safeColor(group.color, 'blue');
          var tagsHtml = Array.isArray(group.items)
            ? group.items
                .map(function (tag) {
                  return '<span class="skill-tag">' + u.escapeHtml(tag) + '</span>';
                })
                .join('')
            : '';

          return (
            '<article class="skill-card accent-top--' +
            color +
            '">' +
            '<div class="skill-card-head">' +
            '<span class="skill-icon tone-soft--' +
            color +
            '">' +
            u.getIconSvg(group.icon || 'code', 18) +
            '</span>' +
            '<h3 class="skill-title">' +
            u.escapeHtml(group.title) +
            '</h3>' +
            '</div>' +
            '<div class="skill-tags">' +
            tagsHtml +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  };

  function renderAchievementsStatsHtml(stats, u) {
    if (!Array.isArray(stats) || !stats.length) return '';
    return (
      '<div class="metrics-grid metrics-grid--4">' +
      stats
        .map(function (s) {
          var color = u.safeColor(s.color, 'blue');
          return (
            '<div class="metric-tile metric-tile--' +
            color +
            '">' +
            '<span class="metric-value">' +
            u.escapeHtml(s.value) +
            '</span>' +
            '<span class="metric-label">' +
            u.escapeHtml(s.label) +
            '</span>' +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderAchievementsHonorsHtml(honors, u) {
    if (!Array.isArray(honors) || !honors.length) return '';
    return (
      '<div class="honors-grid">' +
      honors
        .map(function (h) {
          var color = u.safeColor(h.color, 'blue');
          return (
            '<article class="honor-card accent-top--' +
            color +
            '">' +
            '<span class="bullet-dot bg--' +
            color +
            '" aria-hidden="true"></span>' +
            '<div class="honor-card-body">' +
            '<h3 class="bullet-title">' +
            u.escapeHtml(h.title) +
            '</h3>' +
            '<p class="bullet-detail">' +
            u.escapeHtml(h.detail) +
            '</p>' +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderAchievementsHackathonsHtml(hackathons, u) {
    if (!Array.isArray(hackathons) || !hackathons.length) return '';
    return (
      '<div class="hackathons-grid">' +
      hackathons
        .map(function (item) {
          var color = u.safeColor(item.color, 'blue');
          return (
            '<article class="hackathon-card accent-top--' +
            color +
            '">' +
            '<h3 class="hackathon-title">' +
            u.escapeHtml(item.title) +
            '</h3>' +
            (item.subtitle
              ? '<p class="hackathon-subtitle">' +
                u.escapeHtml(item.subtitle) +
                '</p>'
              : '') +
            '<p class="hackathon-desc">' +
            u.escapeHtml(item.description) +
            '</p>' +
            '</article>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderAchievementsCpHtml(cp, u) {
    if (!cp || typeof cp !== 'object') return '';
    var profileHref = u.sanitizeUrl(cp.profileUrl);
    var standingsHref = cp.standingsUrl ? u.sanitizeUrl(cp.standingsUrl) : '';
    var repos = Array.isArray(cp.repos) ? cp.repos : [];
    var reposHtml = repos
      .map(function (r) {
        var href = u.sanitizeUrl(r.url);
        if (!href) return '';
        return (
          '<a class="btn btn-xs btn-outline" href="' +
          href +
          '" target="_blank" rel="noopener noreferrer">' +
          u.escapeHtml(r.label) +
          ' ↗</a>'
        );
      })
      .join('');

    return (
      '<article class="cp-card accent-top--yellow">' +
      '<div class="cp-header">' +
      '<div>' +
      '<span class="tone-pill tone-pill--yellow">' +
      u.escapeHtml(cp.rank || 'Specialist') +
      '</span>' +
      '<h3 class="cp-title">' +
      u.escapeHtml(cp.platform || 'Codeforces') +
      ' — @' +
      u.escapeHtml(cp.handle || '') +
      '</h3>' +
      '</div>' +
      '<div class="cp-badges">' +
      '<span class="metric-badge">Rating: ' +
      u.escapeHtml(cp.rating) +
      '</span>' +
      '<span class="metric-badge">' +
      u.escapeHtml(cp.problemsSolved) +
      ' Problems Solved</span>' +
      '</div>' +
      '</div>' +
      '<div class="cp-stats">' +
      '<div class="cp-stat">' +
      '<span class="cp-stat-value">' +
      u.escapeHtml(cp.rating || 1507) +
      '</span>' +
      '<span class="cp-stat-label">' +
      u.escapeHtml(cp.rank || 'Specialist') +
      '</span>' +
      '</div>' +
      '<div class="cp-stat">' +
      '<span class="cp-stat-value">Rank #831</span>' +
      '<span class="cp-stat-label">CF Rd 1043 Div 2</span>' +
      '</div>' +
      '<div class="cp-stat">' +
      '<span class="cp-stat-value">' +
      u.escapeHtml(cp.problemsSolved || '1000+') +
      '</span>' +
      '<span class="cp-stat-label">Solved</span>' +
      '</div>' +
      '<div class="cp-stat">' +
      '<span class="cp-stat-value">' +
      u.escapeHtml(repos.length || 2) +
      '</span>' +
      '<span class="cp-stat-label">C++ Repos</span>' +
      '</div>' +
      '</div>' +
      '<p class="cp-summary">' +
      u.escapeHtml(cp.summary) +
      '</p>' +
      '<div class="cp-actions">' +
      (profileHref
        ? '<a class="btn btn-xs btn-primary" href="' +
          profileHref +
          '" target="_blank" rel="noopener noreferrer">Codeforces Profile ↗</a>'
        : '') +
      (standingsHref
        ? '<a class="btn btn-xs btn-outline" href="' +
          standingsHref +
          '" target="_blank" rel="noopener noreferrer">Round 1043 Standings ↗</a>'
        : '') +
      reposHtml +
      '</div>' +
      '</article>'
    );
  }

  Portfolio.renderAchievements = function (container, data, mountKey) {
    if (!container) return;
    var u = getUtils();
    var ach = data && data.achievements ? data.achievements : null;
    if (!ach) return;

    var key = mountKey || container.getAttribute('data-mount') || 'achievements';

    if (key === 'achievements-stats') {
      container.innerHTML = renderAchievementsStatsHtml(ach.stats, u);
      return;
    }
    if (key === 'achievements-honors') {
      container.innerHTML = renderAchievementsHonorsHtml(ach.honors, u);
      return;
    }
    if (key === 'achievements-hackathons') {
      container.innerHTML = renderAchievementsHackathonsHtml(ach.hackathons, u);
      return;
    }
    if (key === 'achievements-cp') {
      container.innerHTML = renderAchievementsCpHtml(ach.competitiveProgramming, u);
      return;
    }

    container.innerHTML =
      '<div class="achievements-stack">' +
      renderAchievementsStatsHtml(ach.stats, u) +
      renderAchievementsHonorsHtml(ach.honors, u) +
      renderAchievementsHackathonsHtml(ach.hackathons, u) +
      renderAchievementsCpHtml(ach.competitiveProgramming, u) +
      '</div>';
  };

  Portfolio.renderContact = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var profile = data && data.profile ? data.profile : null;
    if (!profile) return;

    var compact = container.getAttribute('data-compact') === 'true';
    var links = profile.links || {};
    var channels = [];

    if (profile.institutionalEmail) {
      channels.push({
        label: 'Institutional Email',
        value: profile.institutionalEmail,
        href: 'mailto:' + profile.institutionalEmail,
        external: false,
        color: 'blue',
        icon: 'mail',
        copyEmail: profile.institutionalEmail
      });
    }

    if (profile.email) {
      channels.push({
        label: 'Personal Email',
        value: profile.email,
        href: 'mailto:' + profile.email,
        external: false,
        color: 'blue',
        icon: 'mail',
        copyEmail: profile.email
      });
    }

    if (profile.phone) {
      channels.push({
        label: 'Phone',
        value: profile.phone,
        href: 'tel:' + String(profile.phone).replace(/[^+\d]/g, ''),
        external: false,
        color: 'green',
        icon: 'phone',
        copyText: profile.phone,
        copyMsg: 'Copied ' + profile.phone
      });
    }

    if (links.github) {
      channels.push({
        label: 'GitHub',
        value: '@starkgit91',
        href: links.github,
        external: true,
        color: 'green',
        icon: 'github'
      });
    }

    if (links.linkedin) {
      channels.push({
        label: 'LinkedIn',
        value: 'Prashant Mishra',
        href: links.linkedin,
        external: true,
        color: 'blue',
        icon: 'linkedin'
      });
    }

    if (links.codeforces) {
      var cfHandles = links.codeforcesAltHandle
        ? (links.codeforcesHandle || 'thetwoface') + ' / ' + links.codeforcesAltHandle
        : (links.codeforcesHandle || 'thetwoface');
      channels.push({
        label: 'Codeforces',
        value: cfHandles + ' · Specialist (1507)',
        href: links.codeforces,
        external: true,
        color: 'yellow',
        icon: 'codeforces'
      });
    }

    if (profile.scholarUrl) {
      channels.push({
        label: 'Google Scholar',
        value: 'Publications Profile',
        href: profile.scholarUrl,
        external: true,
        color: 'blue',
        icon: 'scholar'
      });
    }

    if (profile.orcidUrl) {
      channels.push({
        label: 'ORCID',
        value: 'Verified Researcher ID',
        href: profile.orcidUrl,
        external: true,
        color: 'green',
        icon: 'orcid'
      });
    }

    if (!compact && profile.resumeUrl) {
      channels.push({
        label: 'Curriculum Vitae',
        value: 'Download CV (PDF)',
        href: profile.resumeUrl,
        external: true,
        color: 'red',
        icon: 'file'
      });
    }

    if (!compact && profile.location) {
      channels.push({
        label: 'Affiliation & Location',
        value: profile.location,
        href: null,
        external: false,
        color: 'red',
        icon: 'location'
      });
    }

    container.innerHTML =
      '<div class="contact-grid">' +
      channels
        .map(function (ch) {
          var color = u.safeColor(ch.color, 'blue');
          var safeHref = ch.href ? u.sanitizeUrl(ch.href) : '';
          var valueHtml = safeHref
            ? '<a class="contact-value" href="' +
              safeHref +
              '"' +
              (ch.external ? ' target="_blank" rel="noopener noreferrer"' : '') +
              '>' +
              u.escapeHtml(ch.value) +
              (ch.external ? ' ↗' : '') +
              '</a>'
            : '<span class="contact-value">' + u.escapeHtml(ch.value) + '</span>';

          var copyBtnHtml = '';
          if (ch.copyEmail) {
            copyBtnHtml =
              '<button type="button" class="contact-copy-btn" data-copy-email="' +
              u.escapeHtml(ch.copyEmail) +
              '" aria-label="Copy ' +
              u.escapeHtml(ch.copyEmail) +
              '">Copy</button>';
          } else if (ch.copyText) {
            copyBtnHtml =
              '<button type="button" class="contact-copy-btn" data-copy-text="' +
              u.escapeHtml(ch.copyText) +
              '" data-copy-msg="' +
              u.escapeHtml(ch.copyMsg || 'Copied to clipboard') +
              '" aria-label="Copy ' +
              u.escapeHtml(ch.copyText) +
              '">Copy</button>';
          }

          return (
            '<div class="contact-card">' +
            '<div class="contact-icon tone-soft--' +
            color +
            '">' +
            u.getIconSvg(ch.icon, 20) +
            '</div>' +
            '<div class="contact-info">' +
            '<span class="contact-label">' +
            u.escapeHtml(ch.label) +
            '</span>' +
            valueHtml +
            '</div>' +
            copyBtnHtml +
            '</div>'
          );
        })
        .join('') +
      '</div>';
  };
})(window);
