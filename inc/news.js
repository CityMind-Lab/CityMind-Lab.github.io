(function (site) {
  site.ready(function () {
    var tbody = document.getElementById('news-tbody');
    if (!tbody) return;

    site.loadYaml('news.yaml', []).then(function (list) {
      var items = Array.isArray(list) ? list.filter(function (item) {
        return item && item.date && item.content;
      }) : [];
      var style = 'font-size: 16px; font-family: helvetica, arial, sans-serif;';
      var h = '';
      items.forEach(function (item) {
        h += '<tr><th style="width: 10.1818%;"><p><span style="' + style + '">' + site.escape(item.date) + '</span></p></th><td style="width: 88.8485%;"><p><span style="' + style + '">' + item.content + '</span></p></td></tr>';
      });
      tbody.innerHTML = h || '<tr><td colspan="2" style="text-align:center;padding:1em;color:#666;">No news.</td></tr>';
    }).catch(function () {
      tbody.innerHTML = '<tr><td colspan="2" style="text-align:center;padding:1em;color:#999;">Failed to load news.</td></tr>';
    });
  });
})(window.CityMind);
