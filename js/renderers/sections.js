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
              u.escapeHtml(item.text) + ' ' + linkHtml +
              '</span>' +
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
    container.innerHTML = data.researchPillars.map(function (pillar) {
      return '<article class="research-note"><h3>' + u.escapeHtml(pillar.title) +
        '</h3><p>' + u.escapeHtml(pillar.summary) + '</p></article>';
    }).join('');
  };

  var thesisPartTwo = {"title": "M.Tech Thesis (Phase II): Accelerated Resource Allocation for NR Slicing Using CUDA-RAN and Sionna", "points": ["Planning to model 5G NR slice allocation with NVIDIA Sionna Research Kit and test CUDA-based MAC scheduling with NVIDIA cuMAC in shadow mode to measure scheduling latency.", "Served quantized Qwen models via llama.cpp in the Non-RT RIC. The Near-RT RIC uses a reinforcement learning policy to allocate radio resources across slices."]};
  function thesisList(points) {
    return '<ul>' + (points || thesisPartTwo.points).map(function (point) { return '<li>' + point + '</li>'; }).join('') + '</ul>';
  }

  Portfolio.renderThesisArchitecture = function (container, data) {
    var u = getUtils();
    var thesis = data.publications.find(function (p) { return p.id === 'pub-oran-llm-thesis'; });
    if (!thesis) return;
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
      '<article class="research-note"><h3>System Architecture</h3>' +
      '<p class="study-byline">M.Tech Thesis · Dec. 2025 – Present · ' + u.escapeHtml(thesis.mentor) + '</p>' +
      '<p>I study how to allocate radio resources across 5G NR network slices while meeting quality-of-service requirements. The closed-loop system uses the O-RAN Alliance’s near-real-time and non-real-time controllers with OpenAirInterface and srsRAN.</p>' +
      '<ul><li>The language model uses retrieval-augmented generation (RAG) to guide policy decisions. The implementation uses the xApp SDK.</li>' +
      '<li>Causal reinforcement learning adjusts resource blocks across slices. The architecture also supports slicing at the PDCP and RLC layers.</li>' +
      '<li>The scheduler combines Myerson payments and Q-learning for incentive-compatible physical resource block allocation. At a load of 0.55, the measured incentive compatibility slack was ρ = 0.00.</li></ul>' +
      '<div class="study-links">' +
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
      '">Publication Entry ↑</a></div></article>' +
      '<article class="research-note"><h3>' + thesisPartTwo.title + '</h3><p class="study-byline">Ongoing</p>' + thesisList([
        thesisPartTwo.points[1],
        'I plan to model 5G NR network slices in NVIDIA Sionna and measure CUDA-RAN MAC scheduling latency with NVIDIA cuMAC in shadow mode.'
      ]) + '</article>';
  };

  Portfolio.renderResearchDeepDive = function (container, data) {
    var u = getUtils();
    var study = data.publications.find(function (p) { return p.id === 'pub-genetic-circuits-iitk'; });
    if (!study) return;
    container.innerHTML =
      '<article class="research-note"><h3>Genetic Regulatory Networks</h3>' +
      '<p class="study-byline">Research internship · May – Jul. 2024 · ' + u.escapeHtml(study.mentor) + '</p>' +
      '<p>I translated biochemical rate equations into equivalent electrical circuits to study gene regulators, toggle switches and oscillators.</p>' +
      '<ul><li>I simulated resistor-capacitor and nonlinear analog circuits in LTspice and MATLAB, optimized their parameters and validated their behavior.</li>' +
      '<li>I used neural ordinary differential equations to approximate first- and second-order biological dynamics.</li>' +
      '<li>To improve stability, I implemented reinforcement learning controllers with custom cost functions based on time-response accuracy.</li></ul>' +
      '<div class="study-links">' +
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
      return item && item.verified === true && item.id !== 'service-cp-mentoring';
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
    var teachingIndex = allItems.findIndex(function (item) { return item.id === 'tl-iiti-ta'; });
    if (teachingIndex >= 0) {
      allItems = allItems.slice();
      allItems.splice(teachingIndex, 0,
        { category: 'Research', title: 'M.Tech Thesis: Efficient Resource Allocation in 5G NR Slicing via LLMs and Causal RL', period: 'Dec. 2025 – Present', institution: 'IIT Indore · Supervisor: Prof. Dibbendu Roy', description: 'Developing a framework for allocating radio resource blocks across 5G NR slices using language models and causal reinforcement learning.' },
        { category: 'Research', title: thesisPartTwo.title, period: 'Ongoing', institution: 'IIT Indore', points: thesisPartTwo.points });
    }
    var education = container.dataset.group === 'education';
    var degreeInstitutions = {
      'tl-iiti-mtech': 'Indian Institute of Technology Indore',
      'tl-nitap-btech': 'National Institute of Technology Andhra Pradesh'
    };
    var esc = u.escapeHtml;
    container.innerHTML = allItems.filter(function (item) {
      return education ? item.category === 'Education' :
        ['Research', 'Teaching'].includes(item.category);
    }).map(function (item) {
      return '<article class="cv-entry"><div class="entry-line"><h3>' +
        esc(education ? (degreeInstitutions[item.id] || item.institution) : item.title) + '</h3>' +
        (education ? '' : '<span>' + esc(item.period) + '</span>') +
        '</div><p class="affiliation">' +
        esc(education ? item.title : item.institution) + '</p>' +
        (education ? '<p class="degree-date">' + esc(item.period) + ' · ' + esc(item.highlight.replace(' / 10', '/10')) + '</p>' : '') +
        (item.points ? thesisList() : item.id === 'tl-cbse-2020' ? '' : '<p class="entry-description">' + esc(item.description) + '</p>') + '</article>';
    }).join('');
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

    var facts = [
      {
        label: 'M.Tech CSP',
        value: 'IIT Indore (2025–Present · 8.92/10)'
      },
      {
        label: 'Roll No.',
        value: profile.rollNumber || '2502102014'
      },
      {
        label: 'Intern, RISC-V NSM Team',
        value: 'C-DAC (June–December 2026)'
      },
      {
        label: 'B.Tech (AI Minor)',
        value: 'NIT Andhra Pradesh (8.32/10)'
      },
      {
        label: 'GATE 2025 (ECE)',
        value: 'AIR 1297'
      },
      {
        label: 'JEE Main 2021',
        value: 'Top percentile'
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
      '<div class="metrics-grid benchmarks">' +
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
      ' — <a href="' + profileHref + '">' +
      u.escapeHtml(cp.handle || '') + '</a>' +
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
          '" target="_blank" rel="noopener noreferrer">prashantmishra</a>'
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
        ? (links.codeforcesHandle || 'prashantmishra') + ' / ' + links.codeforcesAltHandle
        : (links.codeforcesHandle || 'prashantmishra');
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
