(function (site) {
  site.ready(function () {
    var esc = site.escape;
    var name = new URLSearchParams(document.location.search).get('name');
    var articleRoot = document.getElementById('dataset-article-root');
    var navRoot = document.getElementById('dataset-post-nav-root');

    function formatDate(ymd) {
      if (!ymd) return '';
      var parts = String(ymd).split('-');
      if (parts.length !== 3) return ymd;
      return parts[0] + '\u5e74' + parseInt(parts[1], 10) + '\u6708' + parseInt(parts[2], 10) + '\u65e5';
    }

    function render(item, list, index) {
      var title = item.title || item.id;
      document.title = title + ' – CityMind Lab';
      var canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.href = document.location.origin + document.location.pathname + '?name=' + encodeURIComponent(item.id);

      var dateStr = formatDate(item.date);
      var updatedStr = formatDate(item.lastUpdated);
      var dateTime = item.date ? item.date + 'T00:00:00+08:00' : '';
      var updatedTime = item.lastUpdated ? item.lastUpdated + 'T00:00:00+08:00' : '';
      var calendarSvg = '<svg class="bloglo-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewbox="0 0 29.36 29.36"><path d="M14.68 0a14.68 14.68 0 1014.68 14.68A14.64 14.64 0 0014.68 0zm0 26.69a12 12 0 1112-12 12 12 0 01-12 12zm5.87-10.54L16 13.88V6.67a1.25 1.25 0 00-1.33-1.33 1.26 1.26 0 00-1.34 1.33v8a1.28 1.28 0 00.81 1.2l5.33 2.67c.14.13.27.13.54.13a1.28 1.28 0 001.2-.8 1.41 1.41 0 00-.67-1.73z"></path></svg>';
      var editSvg = '<svg class="bloglo-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewbox="0 0 32 32"><path d="M4.004 23.429h5.339c.4 0 .667-.133.934-.4L24.958 8.348a1.29 1.29 0 000-1.868l-5.339-5.339a1.29 1.29 0 00-1.868 0L3.07 15.822c-.267.267-.4.534-.4.934v5.339c0 .801.534 1.335 1.335 1.335zm1.335-6.139L18.685 3.944l3.47 3.47L8.809 20.76h-3.47v-3.47zm22.688 10.143H4.004c-.801 0-1.335.534-1.335 1.335s.534 1.335 1.335 1.335h24.023c.801 0 1.335-.534 1.335-1.335s-.534-1.335-1.335-1.335z"></path></svg>';

      var content = String(item.content || '');
      var contentHtml = typeof marked !== 'undefined' && content ? marked.parse(content, { gfm: true }) : content.replace(/\n/g, '<br>');
      contentHtml = contentHtml.replace(/<pre>/g, '<pre class="wp-block-code">').replace(/<table>/g, '<figure class="wp-block-table"><table>').replace(/<\/table>/g, '</table></figure>');

      articleRoot.innerHTML =
        '<div class="post-category"><span class="cat-links"><span class="screen-reader-text">Posted in</span><span><a href="/pages/datasets.html" rel="category">Datasets</a></span></span></div>' +
        '<header class="entry-header"><h1 class="entry-title" itemprop="headline">' + esc(title) + '</h1></header>' +
        '<div class="entry-meta"><div class="entry-meta-elements"><span class="posted-on"><time class="entry-date published updated" datetime="' + esc(dateTime) + '">' + calendarSvg + dateStr + '</time></span></div></div>' +
        '<div class="post-thumb entry-media thumbnail"><img src="' + esc(item.image || '') + '" class="attachment-full size-full wp-post-image" alt="' + esc(title) + '"></div>' +
        '<div class="entry-content bloglo-entry" itemprop="text">' + contentHtml + '</div>' +
        '<div class="entry-footer"><span class="last-updated bloglo-iflex-center">' + editSvg + '<time class="entry-date updated" datetime="' + esc(updatedTime) + '">Last updated on ' + updatedStr + '</time></span></div>';

      var baseUrl = document.location.pathname;
      var previous = index > 0 ? list[index - 1] : null;
      var next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;
      var navHtml = '';
      if (previous) {
        navHtml += '<div class="nav-previous"><h6 class="nav-title">Previous Post</h6><a href="' + baseUrl + '?name=' + encodeURIComponent(previous.id) + '" rel="prev"><div class="nav-content"><img width="75" height="75" src="' + esc(previous.image || '') + '" class="attachment-75x75 size-75x75 wp-post-image" alt="' + esc(previous.title || previous.id) + '" decoding="async" loading="lazy"> <span>' + esc(previous.title || previous.id) + '</span></div></a></div>';
      }
      if (next) {
        navHtml += '<div class="nav-next"><h6 class="nav-title">Next Post</h6><a href="' + baseUrl + '?name=' + encodeURIComponent(next.id) + '" rel="next"><div class="nav-content"><span>' + esc(next.title || next.id) + '</span> <img width="75" height="75" src="' + esc(next.image || '') + '" class="attachment-75x75 size-75x75 wp-post-image" alt="' + esc(next.title || next.id) + '" decoding="async" loading="lazy"></div></a></div>';
      }
      navRoot.innerHTML = navHtml;
    }

    if (!name) {
      articleRoot.innerHTML = '<div class="entry-content"><p>Dataset not specified. <a href="/pages/datasets.html">Back to Datasets</a>.</p></div>';
      navRoot.innerHTML = '';
      return;
    }

    site.loadYaml('dataset-pages.yaml', [])
      .then(function (list) {
        if (!Array.isArray(list)) list = [];
        var index = -1;
        for (var i = 0; i < list.length; i++) {
          if (list[i] && list[i].id === name) {
            index = i;
            break;
          }
        }
        if (index === -1) {
          articleRoot.innerHTML = '<div class="entry-content"><p>Dataset not found. <a href="/pages/datasets.html">Back to Datasets</a>.</p></div>';
          navRoot.innerHTML = '';
          return;
        }
        render(list[index], list, index);
      })
      .catch(function () {
        articleRoot.innerHTML = '<div class="entry-content"><p>Failed to load config. Check configs/dataset-pages.yaml.</p></div>';
        navRoot.innerHTML = '';
      });
  });
})(window.CityMind);
