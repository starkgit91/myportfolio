/**
 * Portfolio Section Renderers
 * --------------------------------------------------------------------------
 * Pure DOM mount renderers for hero metrics, news strip, research pillars,
 * thesis architecture, research deep-dive, teaching/service, timeline,
 * skills stack, achievements, and contact channels.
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

    container.innerHTML =
      '<div class="thesis-card">' +
      '<div class="thesis-header">' +
      '<div class="thesis-meta">' +
      '<span class="tone-pill tone-pill--' +
      tone +
      '">' +
      u.escapeHtml(thesis.status || 'Ongoing Thesis') +
      '</span>' +
      '<span class="thesis-venue">' +
      u.escapeHtml(thesis.venue) +
      '</span>' +
      '</div>' +
      '<h3 class="thesis-title">' +
      u.escapeHtml(thesis.title) +
      '</h3>' +
      '<p class="thesis-summary">' +
      u.escapeHtml(thesis.abstract || thesis.tldr) +
      '</p>' +
      '</div>' +
      archCardsHtml +
      highlightsHtml +
      tagsHtml +
      (codeHref
        ? '<div class="thesis-actions"><a class="btn btn-xs btn-outline" href="' +
          codeHref +
          '" target="_blank" rel="noopener noreferrer">Companion Scheduler Repository ↗</a></div>'
        : '') +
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
      '">' +
      u.escapeHtml(study.status || 'Research Internship') +
      '</span>' +
      (study.mentor
        ? '<span class="research-deep-mentor">Mentor: ' +
          u.escapeHtml(study.mentor) +
          '</span>'
        : '') +
      '</div>' +
      '<h3 class="research-deep-title">' +
      u.escapeHtml(study.title) +
      '</h3>' +
      '<p class="research-deep-venue">' +
      u.escapeHtml(study.venue) +
      '</p>' +
      (study.abstract
        ? '<p class="research-deep-abstract">' +
          u.escapeHtml(study.abstract) +
          '</p>'
        : '') +
      bulletsHtml +
      tagsHtml +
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
    var items = data && Array.isArray(data.timeline) ? data.timeline : [];
    if (!items.length) return;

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
      '<ul class="bullet-list">' +
      honors
        .map(function (h) {
          var color = u.safeColor(h.color, 'blue');
          return (
            '<li class="bullet-item">' +
            '<span class="bullet-dot bg--' +
            color +
            '" aria-hidden="true"></span>' +
            '<div>' +
            '<h3 class="bullet-title">' +
            u.escapeHtml(h.title) +
            '</h3>' +
            '<p class="bullet-detail">' +
            u.escapeHtml(h.detail) +
            '</p>' +
            '</div>' +
            '</li>'
          );
        })
        .join('') +
      '</ul>'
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
    var reposHtml = Array.isArray(cp.repos)
      ? cp.repos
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
          .join('')
      : '';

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
      '<p class="cp-summary">' +
      u.escapeHtml(cp.summary) +
      '</p>' +
      '<div class="cp-actions">' +
      (profileHref
        ? '<a class="btn btn-xs btn-primary" href="' +
          profileHref +
          '" target="_blank" rel="noopener noreferrer">Codeforces Profile ↗</a>'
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

    if (profile.email) {
      channels.push({
        label: 'Email',
        value: profile.email,
        href: 'mailto:' + profile.email,
        external: false,
        color: 'blue',
        icon: 'mail',
        copyEmail: profile.email
      });
    }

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
      channels.push({
        label: 'Codeforces',
        value: '@' + (links.codeforcesHandle || 'thetwoface') + ' · Specialist (1507)',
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
        color: 'green',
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

          var copyBtnHtml = ch.copyEmail
            ? '<button type="button" class="contact-copy-btn" data-copy-email="' +
              u.escapeHtml(ch.copyEmail) +
              '" aria-label="Copy ' +
              u.escapeHtml(ch.copyEmail) +
              '">Copy</button>'
            : '';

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
