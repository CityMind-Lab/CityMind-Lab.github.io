(function (site) {
  var spacer = site.spacer(18);
  var esc = site.escape;
  var attr = site.attr;
  function formatText(value) {
    return esc(value)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.+?)__/g, '<span style="text-decoration:underline">$1</span>');
  }
  function rich(s) {
    var source = String(s || '');
    var result = '';
    var lastIndex = 0;
    var links = /\[([^\]]+)\]\(([^)]+)\)/g;
    var match;
    while ((match = links.exec(source))) {
      result += formatText(source.slice(lastIndex, match.index));
      result += '<a href="' + attr(match[2]) + '">' + formatText(match[1]) + '</a>';
      lastIndex = links.lastIndex;
    }
    return result + formatText(source.slice(lastIndex));
  }
  function run() {
    var root = document.getElementById('openings-root');
    if (!root) return;
    site.loadYaml('openings.yaml', {}).then(function (cfg) {
      var heroTitle = cfg.hero_title || 'Openings';
      var heroBg = cfg.hero_background_image || '/imgs/common/学校图-核心区1.jpg';
      var html = site.hero(heroTitle, heroBg);
      html += spacer;
      if (cfg.intro) html += '<p style="font-size:16px">' + rich(cfg.intro) + '</p>';
      var v = cfg.video;
      if (v && v.src) html += '<figure class="wp-block-video alignleft"><video autoplay controls loop muted poster="' + attr(v.poster || '') + '" src="' + attr(v.src) + '"></video></figure>';
      if (cfg.scholarships) {
        html += '<p style="font-size:16px">' + rich(cfg.scholarships);
        if (cfg.scholarships_link && cfg.scholarships_link.href) html += ' [<a href="' + attr(cfg.scholarships_link.href) + '">' + esc(cfg.scholarships_link.text) + '</a>]';
        html += '</p>';
      }
      html += spacer;
      if (cfg.contact_heading) html += '<h3 class="wp-block-heading"><strong>' + esc(cfg.contact_heading) + '</strong></h3>';
      var contactApply = rich(cfg.contact_apply || '').replace(/\{email\}/g, '<a href="mailto:' + attr(cfg.contact_email) + '">' + esc(cfg.contact_email) + '</a>');
      if (contactApply) html += '<p style="font-size:16px">' + contactApply + '</p>';
      if (cfg.contact_note) html += '<p style="font-size:16px">' + rich(cfg.contact_note) + '</p>';
      var phdId = cfg.phd_heading_id ? ' id="' + attr(cfg.phd_heading_id) + '"' : '';
      if (cfg.phd_heading) html += '<h3 class="wp-block-heading"' + phdId + '>' + esc(cfg.phd_heading) + '</h3>';
      var mphilLink = cfg.mphil_link && cfg.mphil_link.href ? '<a href="' + attr(cfg.mphil_link.href) + '">' + esc(cfg.mphil_link.text || '') + '</a>' : '';
      var phdIntro = rich(cfg.phd_intro || '').replace(/\{mphil_link\}/g, mphilLink);
      if (phdIntro) html += '<p style="font-size:16px">' + phdIntro + '</p>';
      var gen = cfg.requirements_general;
      if (gen && gen.length) {
        html += '<ul class="wp-block-list">';
        for (var i = 0; i < gen.length; i++) html += '<li style="font-size:16px">' + rich(gen[i]) + '</li>';
        html += '</ul>';
      }
      if (cfg.requirements_priority_intro) html += '<p style="font-size:16px">' + rich(cfg.requirements_priority_intro) + '</p>';
      var pri = cfg.requirements_priority;
      if (pri && pri.length) {
        html += '<ul class="wp-block-list">';
        for (var j = 0; j < pri.length; j++) html += '<li style="font-size:16px">' + rich(pri[j]) + '</li>';
        html += '</ul>';
      }
      html += spacer;
      root.innerHTML = html;
    }).catch(function() {
      root.innerHTML = '<div class="openings-loading">Failed to load config. Check configs/openings.yaml.</div>';
    });
  }
  site.ready(run);
})(window.CityMind);
