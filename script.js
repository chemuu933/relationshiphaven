/**
 * Relationship Haven Organization (RHO)
 * Core Client-Side Logic & Dynamic Data Synchronizer
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. Dynamic Programme Areas & Interactive Ring (programmes.html)
  // ==========================================================================
  function getProgrammeData() {
    if (window.RHO_DATA && window.RHO_DATA.get) {
      var d = window.RHO_DATA.get();
      if (Array.isArray(d.programmes) && d.programmes.length > 0) {
        return d.programmes.map(function(p) {
          return [p.title, p.shortName, p.items || []];
        });
      }
    }
    // Fallback default
    return [
      ["Mental health and wellness", "Mental health", [
        "Mental health awareness", "Psychosocial support", "Yoga and physical wellness",
        "Meditation and grounding", "Youth mental health", "Men's mental health",
        "Women's and maternal mental health awareness", "Referral and service linkages"
      ]],
      ["Peacebuilding and social cohesion", "Peace", [
        "Community dialogue", "Peace education", "Youth peace engagement",
        "Interfaith engagement", "Conflict prevention", "Community cohesion"
      ]],
      ["Preventing and countering violent extremism (PCVE)", "PCVE", [
        "Youth engagement", "Community awareness", "Dialogue",
        "Resilience building", "Interfaith engagement", "Stakeholder linkages"
      ]],
      ["Marginalized inclusivity", "Inclusion", [
        "Equal participation", "Dignity", "Access to opportunities",
        "Social inclusion", "Community support", "Rights and service awareness"
      ]],
      ["Volunteerism for development", "Volunteer", [
        "Volunteer mobilization", "Community development", "Mental health awareness",
        "Peacebuilding", "Civic engagement", "Youth empowerment"
      ]],
      ["Civic engagement", "Civic", [
        "Civic education", "Governance awareness", "Leadership and accountability",
        "Community participation", "Rights and responsibilities", "Youth participation"
      ]],
      ["Socio-economic empowerment", "Empower", [
        "Youth empowerment", "Skills and entrepreneurship awareness",
        "Opportunity linkages", "Community economic initiatives", "Economic literacy"
      ]]
    ];
  }

  var ring = document.getElementById('ring');
  var panel = document.getElementById('panel');

  function initRing() {
    if (!ring || !panel) return;
    var P = getProgrammeData();
    var count = P.length;

    // Remove existing nodes (preserve .hub)
    var oldNodes = ring.querySelectorAll('.node');
    oldNodes.forEach(function(n) { n.remove(); });

    function show(i) {
      var nodes = ring.querySelectorAll('.node');
      nodes.forEach(function(n, k) {
        n.setAttribute('aria-selected', k === i ? 'true' : 'false');
        n.tabIndex = (k === i) ? 0 : -1;
      });

      panel.innerHTML = '<h3>' + escapeHtml(P[i][0]) + '</h3>' +
        '<ul>' + P[i][2].map(function(x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="btn alt" href="get-involved.html#contact">Ask about this programme</a>';
    }

    P.forEach(function(p, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / count;
      var b = document.createElement('button');
      b.className = 'node';
      b.setAttribute('role', 'tab');
      b.textContent = p[1];
      b.style.left = (50 + 39 * Math.cos(a)) + '%';
      b.style.top = (50 + 39 * Math.sin(a)) + '%';
      b.style.animationDelay = (i * 65) + 'ms';
      b.setAttribute('aria-label', p[0]);

      b.onclick = function() { show(i); };

      b.onkeydown = function(e) {
        var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) {
          e.preventDefault();
          var j = (i + k + count) % count;
          show(j);
          ring.querySelectorAll('.node')[j].focus();
        }
      };

      ring.appendChild(b);
    });

    show(0);
  }

  initRing();

  // ==========================================================================
  // 2. Navigation Bar & Responsive Mobile Drawer
  // ==========================================================================
  var nav = document.getElementById('nav');
  var mb = document.getElementById('menu');

  if (nav && mb) {
    mb.onclick = function(e) {
      e.stopPropagation();
      var isOpen = nav.classList.toggle('open');
      mb.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    nav.onclick = function(e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
      }
    };

    // Close nav on click outside
    document.addEventListener('click', function(e) {
      if (!nav.contains(e.target) && !mb.contains(e.target) && nav.classList.contains('open')) {
        nav.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
      }
    });

    // Close nav on ESC key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
        mb.focus();
      }
    });

    // Reset open state when resizing to desktop width
    window.addEventListener('resize', function() {
      if (window.innerWidth > 920 && nav.classList.contains('open')) {
        nav.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
      }
    });

    function setCurrentNav() {
      var page = location.pathname.split('/').pop() || 'index.html';
      var current = page;
      if (page === 'get-involved.html') {
        current = page + (location.hash === '#contact' ? '#contact' : '#involved');
      }

      var links = nav.querySelectorAll('a');
      links.forEach(function(a) {
        var href = a.getAttribute('href');
        if (href === current || (page === '' && href === 'index.html')) {
          a.setAttribute('aria-current', 'page');
        } else {
          a.removeAttribute('aria-current');
        }
      });
    }

    setCurrentNav();
    window.addEventListener('hashchange', setCurrentNav);
  }

  // ==========================================================================
  // 3. Pathway Topic Button Pre-selection
  // ==========================================================================
  var topic = document.getElementById('topic');
  if (topic) {
    document.querySelectorAll('[data-t]').forEach(function(a) {
      a.addEventListener('click', function() {
        topic.value = a.dataset.t;
      });
    });
  }

  // ==========================================================================
  // 4. Privacy Dialog & Backdrop Dismissal
  // ==========================================================================
  var d = document.getElementById('dlg');
  function openD(e) {
    if (e) e.preventDefault();
    if (d && typeof d.showModal === 'function') {
      d.showModal();
    }
  }

  if (d) {
    var pv = document.getElementById('pv');
    var pv2 = document.getElementById('pv2');
    if (pv) pv.onclick = openD;
    if (pv2) pv2.onclick = openD;

    // Backdrop click dismissal
    d.addEventListener('click', function(e) {
      var rect = d.getBoundingClientRect();
      var isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        d.close();
      }
    });
  }

  // ==========================================================================
  // 5. Contact Form Validation & Real-time Clearing
  // ==========================================================================
  var form = document.getElementById('f');
  if (form) {
    var nameInput = document.getElementById('name');
    var emailInput = document.getElementById('email');
    var msgInput = document.getElementById('msg');
    var consentInput = document.getElementById('consent');

    if (nameInput) {
      nameInput.addEventListener('input', function() {
        var e1 = document.getElementById('e1');
        if (e1 && nameInput.value.trim().length >= 2) e1.textContent = '';
      });
    }
    if (emailInput) {
      emailInput.addEventListener('input', function() {
        var e2 = document.getElementById('e2');
        if (e2 && /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(emailInput.value.trim())) e2.textContent = '';
      });
    }
    if (msgInput) {
      msgInput.addEventListener('input', function() {
        var e3 = document.getElementById('e3');
        if (e3 && msgInput.value.trim().length >= 10) e3.textContent = '';
      });
    }
    if (consentInput) {
      consentInput.addEventListener('change', function() {
        var e4 = document.getElementById('e4');
        if (e4 && consentInput.checked) e4.textContent = '';
      });
    }

    form.onsubmit = function(e) {
      e.preventDefault();
      var n = nameInput ? nameInput.value.trim() : '';
      var m = emailInput ? emailInput.value.trim() : '';
      var t = msgInput ? msgInput.value.trim() : '';
      var ok = true;

      function s(id, condition, message) {
        var el = document.getElementById(id);
        if (el) el.textContent = condition ? message : '';
        if (condition) ok = false;
      }

      s('e1', n.length < 2, 'Enter your name.');
      s('e2', !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(m), 'Enter a valid email address, like name@example.com.');
      s('e3', t.length < 10, 'Write at least 10 characters.');
      s('e4', consentInput && !consentInput.checked, 'Tick the box to agree before sending.');

      var honeypot = document.getElementById('hp');
      if (!ok || (honeypot && honeypot.value)) return;

      var selectedTopic = topic ? topic.value : 'General enquiry';
      var bodyContent = encodeURIComponent('Name: ' + n + '\nEmail: ' + m + '\n\n' + t);
      var statusEl = document.getElementById('status');

      var targetEmail = 'relationshiphaven001@gmail.com';
      if (window.RHO_DATA && window.RHO_DATA.get) {
        var dObj = window.RHO_DATA.get();
        if (dObj.organization && dObj.organization.email) targetEmail = dObj.organization.email;
      }

      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = 'Opening your email app with your message ready to send. If nothing opens, write to ' + targetEmail + '.';
      }

      location.href = 'mailto:' + targetEmail + '?subject=' +
        encodeURIComponent('[RHO website] ' + selectedTopic) + '&body=' + bodyContent;
    };
  }

  // ==========================================================================
  // 6. Copy Email Quick Action
  // ==========================================================================
  var copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function(e) {
      e.preventDefault();
      var targetEmail = 'relationshiphaven001@gmail.com';
      if (window.RHO_DATA && window.RHO_DATA.get) {
        var dObj = window.RHO_DATA.get();
        if (dObj.organization && dObj.organization.email) targetEmail = dObj.organization.email;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(targetEmail).then(function() {
          var origText = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          setTimeout(function() { copyBtn.textContent = origText; }, 2200);
        }).catch(function() {
          prompt('Copy email:', targetEmail);
        });
      } else {
        prompt('Copy email:', targetEmail);
      }
    });
  }

  // ==========================================================================
  // 7. Photo Lightbox Modal
  // ==========================================================================
  var lb = document.querySelector('.lightbox-modal');
  if (!lb) {
    lb = document.createElement('div');
    lb.className = 'lightbox-modal';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image preview');
    lb.innerHTML = '<div class="lightbox-content">' +
      '<button class="lightbox-close" aria-label="Close preview">&times;</button>' +
      '<img src="" alt="">' +
      '<div class="lightbox-caption"></div>' +
      '</div>';
    document.body.appendChild(lb);
  }

  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('.lightbox-caption');
  var lbClose = lb.querySelector('.lightbox-close');

  function closeLb() {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lbClose) lbClose.onclick = closeLb;
  lb.onclick = function(e) {
    if (e.target === lb) closeLb();
  };

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lb.classList.contains('active')) {
      closeLb();
    }
  });

  function bindLightboxCards() {
    var cards = document.querySelectorAll('.activity-card, [data-lightbox="true"]');
    cards.forEach(function(card) {
      if (card.dataset.lbBound) return;
      card.dataset.lbBound = 'true';
      card.addEventListener('click', function() {
        var img = card.querySelector('img');
        var cap = card.querySelector('figcaption, .card-title, h3');
        if (img) {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
          lbCap.textContent = cap ? cap.textContent : '';
          lb.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });
  }

  bindLightboxCards();

  // ==========================================================================
  // 8. Comprehensive Dynamic Content Synchronization
  // ==========================================================================
  function syncDynamicContent() {
    if (!window.RHO_DATA || typeof window.RHO_DATA.get !== 'function') return;

    var data = window.RHO_DATA.get();
    var org = data.organization || {};
    var home = data.home || {};
    var about = data.about || {};
    var impact = data.impactStory || {};
    var privacy = data.privacy || {};

    // 8a. Organization & Contact details
    document.querySelectorAll('[data-rho="phone"]').forEach(function(el) {
      if (org.phone && org.phone.trim()) {
        el.textContent = org.phone.trim();
        if (el.tagName === 'A') el.href = 'tel:' + org.phone.replace(/[^0-9+]/g, '');
      } else {
        el.textContent = 'to be announced';
        if (el.tagName === 'A') el.removeAttribute('href');
      }
    });

    document.querySelectorAll('[data-rho="email"]').forEach(function(el) {
      if (org.email) {
        el.textContent = org.email;
        if (el.tagName === 'A') el.href = 'mailto:' + org.email;
      }
    });

    document.querySelectorAll('[data-rho="location"]').forEach(function(el) {
      if (org.location) el.textContent = org.location;
    });

    document.querySelectorAll('[data-rho="facebook"]').forEach(function(el) {
      if (org.facebook) {
        el.textContent = org.facebook;
        if (el.tagName === 'A' && org.facebookUrl) el.href = org.facebookUrl;
      }
    });

    document.querySelectorAll('[data-rho="tagline"]').forEach(function(el) {
      if (org.tagline) el.textContent = org.tagline;
    });

    document.querySelectorAll('[data-rho="reg-notice"]').forEach(function(el) {
      if (org.registrationNotice) el.textContent = org.registrationNotice;
    });

    // 8b. Home page hero & intro
    var heroSlogan = document.querySelector('.hero .slogan');
    if (heroSlogan && home.heroSlogan) heroSlogan.textContent = home.heroSlogan;

    var heroH1 = document.querySelector('.hero h1');
    if (heroH1 && home.heroTitle) heroH1.textContent = home.heroTitle;

    var heroLead = document.querySelector('.hero p.lead');
    if (heroLead && home.heroLead) heroLead.textContent = home.heroLead;

    // 8c. About page values & statements
    var aboutVisionP = document.querySelector('#vision-text');
    if (aboutVisionP && about.vision) aboutVisionP.textContent = about.vision;

    var aboutMissionP = document.querySelector('#mission-text');
    if (aboutMissionP && about.mission) aboutMissionP.textContent = about.mission;

    var valuesGrid = document.getElementById('values-grid');
    if (valuesGrid && Array.isArray(about.values) && about.values.length > 0) {
      valuesGrid.innerHTML = '';
      about.values.forEach(function(v) {
        var vDiv = document.createElement('div');
        vDiv.innerHTML = '<b>' + escapeHtml(v.title) + '</b><span>' + escapeHtml(v.desc) + '</span>';
        valuesGrid.appendChild(vDiv);
      });
    }

    // 8d. Programme ring updates
    if (ring && panel) {
      initRing();
    }

    // 8e. Impact story updates
    var storyKicker = document.querySelector('.story-kicker');
    if (storyKicker && impact.kicker) storyKicker.textContent = impact.kicker;

    var storyH2 = document.querySelector('.impact-story-copy h2');
    if (storyH2 && impact.title) storyH2.textContent = impact.title;

    var storyIntro = document.querySelector('.story-intro');
    if (storyIntro && impact.intro) storyIntro.textContent = impact.intro;

    var storyImg = document.querySelector('.impact-story-image img');
    if (storyImg && impact.image) storyImg.src = impact.image;

    // 8f. Projects & Activities on impact.html
    var activitiesContainer = document.getElementById('activity-grid');
    if (activitiesContainer && Array.isArray(data.activities) && data.activities.length > 0) {
      activitiesContainer.innerHTML = '';
      data.activities.forEach(function(act) {
        var fig = document.createElement('figure');
        fig.className = 'activity-card';
        fig.dataset.lightbox = 'true';

        var statusClass = (act.status || 'completed').toLowerCase();
        var statusBadge = act.status ? '<span class="activity-card-status ' + statusClass + '">' + escapeHtml(act.status) + '</span>' : '';

        fig.innerHTML = statusBadge +
          '<img src="' + escapeHtml(act.image || 'r7.jpeg') + '" alt="' + escapeHtml(act.title) + '" loading="lazy">' +
          '<figcaption>' + escapeHtml(act.title) + '</figcaption>';

        activitiesContainer.appendChild(fig);
      });

      bindLightboxCards();
    }

    // 8g. News & Announcements on media.html
    var newsContainer = document.getElementById('news-container');
    if (newsContainer) {
      var publishedNews = (data.news || []).filter(function(item) {
        return item.status === 'published';
      });

      if (publishedNews.length > 0) {
        var html = '<div class="news-box">' +
          '<div class="news-box-header">' +
          '<b>News and Announcements</b>' +
          '<span class="news-category">' + publishedNews.length + ' update' + (publishedNews.length === 1 ? '' : 's') + '</span>' +
          '</div>' +
          '<div class="news-grid">';

        publishedNews.forEach(function(n) {
          html += '<article class="news-item">' +
            '<div class="news-meta">' +
            (n.category ? '<span class="news-category">' + escapeHtml(n.category) + '</span>' : '') +
            (n.date ? '<span class="news-date">' + escapeHtml(n.date) + '</span>' : '') +
            (n.author ? '<span class="news-date">&bull; ' + escapeHtml(n.author) + '</span>' : '') +
            '</div>' +
            '<h3>' + escapeHtml(n.title) + '</h3>' +
            (n.image ? '<img src="' + escapeHtml(n.image) + '" alt="' + escapeHtml(n.title) + '" loading="lazy">' : '') +
            '<p>' + escapeHtml(n.excerpt || n.content || '') + '</p>' +
            (n.link ? '<a class="btn alt" style="padding: 8px 18px; font-size: 0.88rem;" href="' + escapeHtml(n.link) + '" target="_blank" rel="noopener">Read / Watch more &rarr;</a>' : '') +
            '</article>';
        });

        html += '</div></div>';
        newsContainer.innerHTML = html;
      } else {
        newsContainer.innerHTML = '<div class="empty">' +
          '<b>News and blog</b>' +
          'Announcements, events and stories will be published here.' +
          '</div>';
      }
    }

    // 8h. Partners on media.html
    var partnerLogosContainer = document.getElementById('partner-logos-grid');
    if (partnerLogosContainer && Array.isArray(data.partners) && data.partners.length > 0) {
      partnerLogosContainer.innerHTML = '';
      data.partners.forEach(function(p) {
        var img = document.createElement('img');
        img.src = p.logo;
        img.alt = (p.name || 'Partner') + ' logo';
        img.loading = 'lazy';
        partnerLogosContainer.appendChild(img);
      });
    }

    // 8i. Featured Video on media.html
    var videoIframe = document.querySelector('.video-embed-wrap iframe');
    if (videoIframe && org.featuredVideoEmbed) {
      videoIframe.src = org.featuredVideoEmbed;
    }

    // 8j. Privacy dialog text
    var dlgP1 = document.querySelector('#dlg p:first-of-type');
    if (dlgP1 && privacy.p1) dlgP1.textContent = privacy.p1;
    var dlgP2 = document.querySelector('#dlg p:nth-of-type(2)');
    if (dlgP2 && privacy.p2) dlgP2.textContent = privacy.p2;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Initial sync & listen for changes
  syncDynamicContent();
  window.addEventListener('rho-data-updated', syncDynamicContent);

  // Progressive enhancement class
  document.body.classList.add('js');

  // ==========================================================================
  // 9. Covert Portal Entry (Secret Shortcuts & Footer Logo Multi-Click)
  // ==========================================================================
  // Shortcut: Ctrl + Shift + P opens portal
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
      e.preventDefault();
      location.href = 'portal.html';
    }
  });

  // Covert trigger: Triple-click footer logo within 1.5s
  var footerLogo = document.querySelector('footer .logo');
  if (footerLogo) {
    var logoClicks = 0;
    var logoTimer = null;
    footerLogo.style.cursor = 'pointer';
    footerLogo.addEventListener('click', function() {
      logoClicks++;
      clearTimeout(logoTimer);
      if (logoClicks >= 3) {
        location.href = 'portal.html';
      } else {
        logoTimer = setTimeout(function() { logoClicks = 0; }, 1500);
      }
    });
  }

  // ==========================================================================
  // 10. Scroll Reveal with IntersectionObserver
  // ==========================================================================
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('main > section').forEach(function(section, index) {
      section.classList.add('reveal');
      section.style.setProperty('--reveal-delay', Math.min(index * 75, 225) + 'ms');
      revealObserver.observe(section);
    });
  }

})();
