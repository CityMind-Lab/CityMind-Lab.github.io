(function (site) {
  site.ready(function () {
    var mainTabs = document.getElementById('wp-block-themeisle-blocks-tabs-ed27d658');
    if (!mainTabs) return;

    var tabItems = mainTabs.querySelectorAll('.wp-block-themeisle-blocks-tabs-item[data-pub-filter]');
    var allContent = mainTabs.querySelector('.wp-block-themeisle-blocks-tabs-item[data-pub-filter="all"] .wp-block-themeisle-blocks-tabs-item__content');
    var innerTabs = allContent && allContent.querySelector('.wp-block-themeisle-blocks-tabs');
    if (!allContent || !innerTabs) return;

    var yearOrder = site.publicationYears;
    var yearTabItems = innerTabs.querySelectorAll('.wp-block-themeisle-blocks-tabs-item:not([data-pub-filter])');

    function renderYearTabs() {
      yearTabItems.forEach(function (yearItem) {
        var content = yearItem.querySelector('.wp-block-themeisle-blocks-tabs-item__content');
        var entries = content && [].slice.call(content.querySelectorAll('.pub-entry'));
        if (!content || !entries.length) return;
        site.sortPublications(entries);
        content.innerHTML = '';
        site.renderPublicationRows(content, entries, false);
      });
    }

    function renderFiltered(filter, view) {
      if (!view) return;
      view.innerHTML = '';
      var grouped = {};
      allContent.querySelectorAll('.pub-entry').forEach(function (entry) {
        var categories = (entry.getAttribute('data-pub-categories') || '').split(/\s+/);
        if (filter !== 'all' && categories.indexOf(filter) === -1) return;
        var year = entry.getAttribute('data-pub-year') || '';
        (grouped[year] || (grouped[year] = [])).push(entry);
      });
      yearOrder.forEach(function (year) {
        var entries = grouped[year];
        if (!entries || !entries.length) return;
        site.sortPublications(entries);
        site.renderPublicationRows(view, entries, true, year === 'before2020' ? 'Before 2020' : year);
      });
    }

    renderYearTabs();
    tabItems.forEach(function (item) {
      var filter = item.getAttribute('data-pub-filter');
      if (filter === 'all') return;
      var content = item.querySelector('.wp-block-themeisle-blocks-tabs-item__content');
      if (!content) return;
      var view = document.createElement('div');
      view.className = 'pub-filtered-view';
      content.innerHTML = '';
      content.appendChild(view);
      renderFiltered(filter, view);
    });

    mainTabs.addEventListener('click', function (event) {
      var header = event.target.closest('.wp-block-themeisle-blocks-tabs-item__header');
      var item = header && header.closest('.wp-block-themeisle-blocks-tabs-item');
      var filter = item && item.getAttribute('data-pub-filter');
      var view = item && item.querySelector('.pub-filtered-view');
      if (filter && filter !== 'all' && view) renderFiltered(filter, view);
    });

    window.doPublicationsLayout = renderYearTabs;
    document.addEventListener('citymind:publications-ready', function () {
      tabItems.forEach(function (item) {
        var filter = item.getAttribute('data-pub-filter');
        if (filter === 'all') return;
        var view = item.querySelector('.pub-filtered-view');
        if (view) renderFiltered(filter, view);
      });
    });
  });
})(window.CityMind);
