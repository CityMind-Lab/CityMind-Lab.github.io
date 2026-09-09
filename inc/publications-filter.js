(function (site) {
  site.ready(function () {
    var mainTabs = document.getElementById('wp-block-themeisle-blocks-tabs-ed27d658');
    if (!mainTabs) return;

    var tabItems = mainTabs.querySelectorAll('.wp-block-themeisle-blocks-tabs-item[data-pub-filter]');
    var allContent = mainTabs.querySelector('.wp-block-themeisle-blocks-tabs-item[data-pub-filter="all"] .wp-block-themeisle-blocks-tabs-item__content');
    var innerTabs = allContent && allContent.querySelector('.wp-block-themeisle-blocks-tabs');
    if (!allContent || !innerTabs) return;

    var yearOrder = site.publicationYears;
    var dataReady = false;
    var pendingFilter = null;
    function renderFiltered(filter, view) {
      if (!view || view.getAttribute('data-rendered') === 'true') return;
      view.innerHTML = '';
      var grouped = {};
      (site.publicationData || []).forEach(function (pub) {
        var categories = Array.isArray(pub.categories) ? pub.categories : ['others'];
        if (filter !== 'all' && categories.indexOf(filter) === -1) return;
        var year = pub.year === 'before2020' || String(pub.year) === 'before2020' ? 'before2020' : String(pub.year);
        (grouped[year] || (grouped[year] = [])).push(site.buildPublicationEntry(pub));
      });
      yearOrder.forEach(function (year) {
        var entries = grouped[year];
        if (!entries || !entries.length) return;
        site.sortPublications(entries);
        site.renderPublicationRows(view, entries, year === 'before2020' ? 'Before 2020' : year);
      });
      view.setAttribute('data-rendered', 'true');
    }

    tabItems.forEach(function (item) {
      var filter = item.getAttribute('data-pub-filter');
      if (filter === 'all') return;
      var content = item.querySelector('.wp-block-themeisle-blocks-tabs-item__content');
      if (!content) return;
      var view = document.createElement('div');
      view.className = 'pub-filtered-view';
      content.innerHTML = '';
      content.appendChild(view);
    });

    mainTabs.addEventListener('click', function (event) {
      var header = event.target.closest('.wp-block-themeisle-blocks-tabs-item__header');
      var item = header && header.closest('.wp-block-themeisle-blocks-tabs-item');
      var desktopHeader = event.target.closest('.wp-block-themeisle-blocks-tabs__header_item');
      if (!item && desktopHeader && desktopHeader.closest('.wp-block-themeisle-blocks-tabs') === mainTabs) {
        var index = [].indexOf.call(desktopHeader.parentNode.children, desktopHeader);
        item = tabItems[index];
      }
      var filter = item && item.getAttribute('data-pub-filter');
      var view = item && item.querySelector('.pub-filtered-view');
      if (!filter || filter === 'all' || !view) return;
      if (dataReady) renderFiltered(filter, view);
      else pendingFilter = { filter: filter, view: view };
    });

    document.addEventListener('citymind:publications-ready', function () {
      dataReady = true;
      if (!pendingFilter) return;
      renderFiltered(pendingFilter.filter, pendingFilter.view);
      pendingFilter = null;
    });
  });
})(window.CityMind);
