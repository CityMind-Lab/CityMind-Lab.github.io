(function (site) {
  var esc = site.escape;
  var attr = site.attr;
  var entryRowClass = 'wp-block-themeisle-blocks-advanced-columns has-2-columns has-desktop-oneTwo-layout has-tablet-equal-layout has-mobile-collapsedRows-layout has-vertical-unset';
  var yearOrder = site.publicationYears;

  function authorHtml(authors) {
    return esc(authors || '')
      .replace(/Yuxuan Liang\*/g, '<span class="pub-author-yl">Yuxuan Liang*</span>')
      .replace(/Yuxuan Liang(?=[,\s]|$)/g, '<span class="pub-author-yl">Yuxuan Liang</span>');
  }

  function buildPubEntry(pub) {
    var year = pub.year === 'before2020' || String(pub.year) === 'before2020' ? 'before2020' : String(pub.year);
    var cats = (pub.categories && pub.categories.length) ? pub.categories : ['others'];
    var catStr = Array.isArray(cats) ? cats.join(' ') : cats;
    var wrapper = document.createElement('div');
    wrapper.className = 'pub-entry';
    wrapper.setAttribute('data-pub-year', year);
    wrapper.setAttribute('data-pub-categories', catStr);
    if (pub.is_journal) wrapper.setAttribute('data-pub-type', 'journal');
    var venueText = (pub.venue || '').replace(/\s*(PDF|CODE|DATASET)\s*$/gi, '').trim();
    var venueInner = esc(venueText);
    var paperLink = pub.link || pub.pdf_link || '';
    var titleEsc = esc(pub.title);
    var titleHtml = paperLink
      ? '<a href="' + attr(paperLink) + '" target="_blank" rel="noopener"><strong>' + titleEsc + '</strong></a>'
      : '<strong>' + titleEsc + '</strong>';
    var venueClass = pub.is_journal ? 'pub-venue-journal' : 'pub-venue-conference';
    var row = document.createElement('div');
    row.className = entryRowClass;
    row.innerHTML = '<div class="wp-block-themeisle-blocks-advanced-columns-overlay"></div><div class="innerblocks-wrap">' +
      '<div class="wp-block-themeisle-blocks-advanced-column"><div class="wp-block-image"><figure class="alignleft size-large">' +
      '<img decoding="async" width="1024" height="529" src="' + attr(pub.image) + '" alt="" sizes="(max-width: 1024px) 100vw, 1024px"></figure></div></div>' +
      '<div class="wp-block-themeisle-blocks-advanced-column">' +
      '<div class="title"><span style="font-size: 16px; font-family: Roboto, sans-serif;">' + titleHtml + '</span></div>' +
      '<div class="author"><span style="font-family: Roboto, sans-serif; font-size: 16px;">' + authorHtml(pub.authors) + '</span></div>' +
      '<div><span style="font-size: 16px; font-family: Roboto, sans-serif;" class="' + venueClass + '"><strong>' + venueInner + '</strong></span></div></div></div></div>';
    wrapper.appendChild(row);
    return wrapper;
  }
  function run() {
    var mainTabs = document.getElementById('wp-block-themeisle-blocks-tabs-ed27d658');
    if (!mainTabs) return;
    var allContent = mainTabs.querySelector('.wp-block-themeisle-blocks-tabs-item[data-pub-filter="all"] .wp-block-themeisle-blocks-tabs-item__content');
    if (!allContent) return;
    var innerTabs = allContent.querySelector('.wp-block-themeisle-blocks-tabs');
    if (!innerTabs) return;
    var yearTabItems = innerTabs.querySelectorAll('.wp-block-themeisle-blocks-tabs-item');
    site.loadYaml('publications.yaml', []).then(function (list) {
      if (!Array.isArray(list)) list = [];
      var byYear = {};
      list.forEach(function(pub) {
        var y = pub.year === 'before2020' || String(pub.year) === 'before2020' ? 'before2020' : String(pub.year);
        if (!byYear[y]) byYear[y] = [];
        byYear[y].push(buildPubEntry(pub));
      });
      yearOrder.forEach(function(y, idx) {
        var content = yearTabItems[idx] ? yearTabItems[idx].querySelector('.wp-block-themeisle-blocks-tabs-item__content') : null;
        if (!content) return;
        content.innerHTML = '';
        var entries = byYear[y] || [];
        site.sortPublications(entries);
        site.renderPublicationRows(content, entries, false);
      });
      if (window.doPublicationsLayout) window.doPublicationsLayout();
      document.dispatchEvent(new CustomEvent('citymind:publications-ready'));
    }).catch(function() { if (window.doPublicationsLayout) window.doPublicationsLayout(); });
  }
  site.ready(run);
})(window.CityMind);
