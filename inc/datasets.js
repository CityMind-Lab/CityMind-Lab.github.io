(function (site) {
  site.ready(function () {
    var root = document.getElementById('datasets-root');
    if (!root) return;

    function card(dataset) {
      var link = site.attr(dataset.link);
      var title = site.escape(dataset.title);
      return '<article class="dataset-card"><a href="' + link + '" class="entry-image-link"><img src="' + site.attr(dataset.image) + '" alt="' + title + '" loading="lazy" decoding="async"></a><div class="card-body"><h4 class="entry-title"><a href="' + link + '" title="' + title + '" rel="bookmark">' + title + '</a></h4><p class="entry-summary">' + site.escape(dataset.summary) + '</p></div></article>';
    }

    site.loadYaml('datasets.yaml', []).then(function (list) {
      root.innerHTML = Array.isArray(list) && list.length ? list.map(card).join('') : '<div class="datasets-loading">No datasets.</div>';
    }).catch(function () {
      root.innerHTML = '<div class="datasets-loading">Failed to load config. Check configs/datasets.yaml.</div>';
    });
  });
})(window.CityMind);
