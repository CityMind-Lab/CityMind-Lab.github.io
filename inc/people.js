(function (site) {
  var spacer = site.spacer(20);
  var esc = site.escape;
  var attr = site.attr;
  function renderCard(p, isFirst) {
    var img = '<figure class="aligncenter size-full is-resized">' + (p.link ? '<a href="' + attr(p.link) + '">' : '') +
      '<img ' + (isFirst ? 'fetchpriority="high" ' : 'loading="lazy" ') + 'decoding="async" width="400" height="400" src="' + attr(p.image || '') + '" alt="" style="aspect-ratio:1;object-fit:cover;width:160px">' +
      (p.link ? '</a>' : '') + '</figure>';
    var deg = p.degree_from ? ' from <span style="text-decoration: underline;">' + esc(p.degree_from) + '</span>' : '';
    var line = '<strong>' + esc(p.name) + '</strong><br>' + deg + '<br>' + esc(p.period || '') + (p.research ? ': ' + esc(p.research) : '');
    return '<div class="wp-block-themeisle-blocks-advanced-column"><div class="wp-block-image is-style-rounded">' + img + '</div><p class="has-text-align-center" style="font-size:16px">' + line + '</p></div>';
  }
  function renderCardRow(cards) {
    if (!cards || cards.length === 0) return '';
    var cols = cards.map(function(p, i) { return renderCard(p, i === 0); }).join('');
    return '<div class="wp-block-themeisle-blocks-advanced-columns has-4-columns has-desktop-equal-layout has-tablet-equal-layout has-mobile-collapsedRows-layout has-vertical-top">' +
      '<div class="wp-block-themeisle-blocks-advanced-columns-overlay"></div><div class="innerblocks-wrap">' + cols + '</div></div>';
  }
  function renderCardSection(title, list) {
    if (!list || list.length === 0) return '';
    var rows = [];
    for (var i = 0; i < list.length; i += 4) {
      rows.push(renderCardRow(list.slice(i, i + 4)));
    }
    return '<h3 class="wp-block-heading">' + esc(title) + '</h3>' + rows.join(spacer);
  }
  function socialIcon(label) {
    var L = (label || '').toLowerCase();
    var cls = 'social-icon-svg';
    if (L.indexOf('linkedin') !== -1) return '<span class="' + cls + ' social-icon--linkedin" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></span>';
    if (L.indexOf('scholar') !== -1 || L.indexOf('google') !== -1) return '<span class="' + cls + ' social-icon--scholar" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5 12 0z"/></svg></span>';
    if (L.indexOf('github') !== -1) return '<span class="' + cls + ' social-icon--github" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .32.21.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span>';
    if (L.indexOf('home') !== -1) return '<span class="' + cls + ' social-icon--home" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg></span>';
    return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg></span>';
  }
  function renderLabDirector(d) {
    if (!d) return '';
    var socials = (d.socials || []).map(function(s) {
      return '<li><a href="' + attr(s.url) + '" target="_blank" rel="noopener">' + socialIcon(s.label) + '<span>' + esc(s.label) + '</span></a></li>';
    }).join('');
    var titleHtml = esc(d.title || '').replace(/&lt;br&gt;/g, '<br>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return '<h3 class="wp-block-heading">Lab Director</h3><div class="wp-block-group"><div class="wp-block-group__inner-container is-layout-constrained wp-block-group-is-layout-constrained">' +
      '<div class="wp-block-essential-blocks-team-member root-eb-team-member-y7zxn"><div class="eb-parent-wrapper eb-parent-eb-team-member-y7zxn"><div class="eb-team-member-y7zxn eb-team-wrapper preset1"><div class="eb-team-inner">' +
      '<div class="eb-team-member-image"><img decoding="async" class="eb-team-member-avatar" src="' + attr(d.image) + '" alt="' + esc(d.name) + '"></div>' +
      '<div class="eb-team-member-contents"><div class="eb-team-member-texts"><h3 class="eb-team-member-name">' + esc(d.name) + '</h3><h4 class="eb-team-member-job-title">' + titleHtml + '</h4>' +
      '<ul class="socials">' + socials + '</ul><hr class="eb-team-member-content-separator"><p class="eb-team-member-description">' + (d.description || '') + '</p></div></div></div></div></div></div></div>';
  }
  function renderAlumniItem(a) {
    var namePart = a.link ? '<a href="' + attr(a.link) + '">' + esc(a.name) + '</a>' : esc(a.name);
    var aff = a.affiliation || ('B.S from ' + (a.degree_from || ''));
    var text = namePart + ' (' + esc(a.period) + ') ' + esc(aff) + (a.note ? ' ' + esc(a.note) : '.');
    return '<li style="font-size:16px">' + text + '</li>';
  }
  function renderAlumniSection(title, items) {
    if (!items || items.length === 0) return '';
    var lis = items.map(renderAlumniItem).join('');
    return '<p style="font-size:16px"><mark><strong>' + esc(title) + '</strong></mark></p><ul class="wp-block-list">' + lis + '</ul>';
  }
  function renderOutsideItem(o) {
    var namePart = o.link ? '<a href="' + attr(o.link) + '" target="_blank" rel="noreferrer noopener">' + esc(o.name) + '</a>' : esc(o.name);
    var coPart = o.co_supervisor && o.co_supervisor_link ? ', co-supervised with <a href="' + attr(o.co_supervisor_link) + '" target="_blank" rel="noreferrer noopener">' + esc(o.co_supervisor) + '</a>' : '';
    return '<li style="font-size:16px">' + namePart + ' (' + esc(o.affiliation) + ')' + coPart + ', ' + esc(o.period) + '.</li>';
  }
  function run() {
    var root = document.getElementById('people-root');
    if (!root) return;
    site.loadYaml('people.yaml', {}).then(function (cfg) {
      var heroTitle = cfg.hero_title || 'Members';
      var html = site.hero(heroTitle);
      if (cfg.lab_director) { html += spacer + renderLabDirector(cfg.lab_director); }
      if (cfg.postdoc && cfg.postdoc.length) { html += spacer + renderCardSection('Postdoc', cfg.postdoc); }
      if (cfg.phd_students && cfg.phd_students.length) { html += spacer + renderCardSection('PhD Students', cfg.phd_students); }
      if (cfg.mphil_students && cfg.mphil_students.length) { html += spacer + renderCardSection('Mphil Students', cfg.mphil_students); }
      if (cfg.research_assistant && cfg.research_assistant.length) { html += spacer + renderCardSection('Research Assistant', cfg.research_assistant); }
      if (cfg.research_interns && cfg.research_interns.length) { html += spacer + renderCardSection('Research Interns', cfg.research_interns); }
      var alum = cfg.alumni || {};
      var hasAlum = (alum.mphil_student && alum.mphil_student.length) || (alum.research_intern && alum.research_intern.length) || (alum.research_assistant && alum.research_assistant.length);
      if (hasAlum) {
        html += spacer + '<h3 class="wp-block-heading">Alumni</h3>';
        if (alum.mphil_student && alum.mphil_student.length) html += renderAlumniSection('MPhil Student', alum.mphil_student);
        if (alum.research_intern && alum.research_intern.length) {
          html += '<p style="font-size:16px"><mark><strong>Research Intern</strong></mark></p><ul class="wp-block-list">' + alum.research_intern.map(renderAlumniItem).join('') + '</ul>';
        }
        if (alum.research_assistant && alum.research_assistant.length) {
          html += '<p style="font-size:16px"><mark><strong>Research Assistant</strong></mark></p><ul class="wp-block-list">' + alum.research_assistant.map(renderAlumniItem).join('') + '</ul>';
        }
      }
      var out = cfg.outside_collaborators;
      if (out && (out.list && out.list.length)) {
        html += spacer + '<h3 class="wp-block-heading">Outside HKUST(GZ)</h3><p style="font-size:16px">' + esc(out.intro || '') + '</p><ul class="wp-block-list">' + out.list.map(renderOutsideItem).join('') + '</ul>';
      }
      var collab = cfg.collaborators;
      if (collab) {
        html += spacer + '<h3 class="wp-block-heading">Collaborators</h3><p style="font-size:16px">' + esc(collab.intro || '') + '</p>';
        if (collab.logo) html += '<figure class="wp-block-image size-large"><img loading="lazy" decoding="async" width="1024" height="54" src="' + attr(collab.logo) + '" alt="" class="wp-image-2592"></figure>';
      }
      html += spacer;
      root.innerHTML = html;
    }).catch(function() {
      root.innerHTML = '<div class="people-loading">Failed to load config. Check configs/people.yaml.</div>';
    });
  }
  site.ready(run);
})(window.CityMind);
