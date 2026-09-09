(function (window, document) {
  'use strict';

  var site = window.CityMind = window.CityMind || {};
  var isPage = /\/pages\//.test(window.location.pathname);

  site.resourceBase = function () {
    return isPage ? '../' : '';
  };

  site.configUrl = function (filename) {
    return site.resourceBase() + 'configs/' + filename;
  };

  site.escape = function (value) {
    var node = document.createElement('div');
    node.textContent = value == null ? '' : String(value);
    return node.innerHTML;
  };

  site.attr = function (value) {
    return site.escape(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  site.loadText = function (url) {
    return window.fetch(url).then(function (response) {
      if (!response.ok) {
        throw new Error('Unable to load ' + url);
      }
      return response.text();
    });
  };

  site.loadYaml = function (filename, fallback) {
    return site.loadText(site.configUrl(filename)).then(function (text) {
      if (!window.jsyaml || typeof window.jsyaml.load !== 'function') {
        throw new Error('js-yaml is not available');
      }
      var value = window.jsyaml.load(text);
      return value == null ? fallback : value;
    });
  };

  site.loadJson = function (filename, fallback) {
    return window.fetch(site.configUrl(filename)).then(function (response) {
      if (!response.ok) {
        throw new Error('Unable to load ' + filename);
      }
      return response.json();
    }).then(function (value) {
      return value == null ? fallback : value;
    });
  };

  site.ready = function (callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
    } else {
      callback();
    }
  };

  site.spacer = function (height) {
    return '<div style="height:' + (height || 20) + 'px" aria-hidden="true" class="wp-block-spacer"></div>';
  };

  site.hero = function (title, background) {
    var style = 'display:flex;align-items:center;justify-content:center;position:relative;height:130px;min-height:130px;padding-top:24px;padding-bottom:24px;box-sizing:border-box';
    if (background) style += ';--background:url(' + site.attr(background) + ') no-repeat scroll 53% 59%/cover';
    return '<div id="wp-block-themeisle-blocks-advanced-columns-2c60bc77" class="wp-block-themeisle-blocks-advanced-columns has-1-columns has-desktop-equal-layout has-tablet-equal-layout has-mobile-collapsedRows-layout has-reverse-columns-mobile has-vertical-center ticss-c00aadba" style="' + style + '"><div class="wp-block-themeisle-blocks-advanced-columns-overlay" style="background:#000;opacity:0.3"></div><div class="innerblocks-wrap" style="display:flex;align-items:center;justify-content:center;text-align:center;width:100%;height:100%;box-sizing:border-box"><div class="wp-block-themeisle-blocks-advanced-column" style="display:flex;align-items:center;justify-content:center;text-align:center;width:100%;height:100%;box-sizing:border-box"><h1 id="wp-block-themeisle-blocks-advanced-heading-5d5675df" class="wp-block-themeisle-blocks-advanced-heading" style="text-align:center;margin:0">' + site.escape(title) + '</h1></div></div></div>';
  };

  site.publicationRowClass = 'wp-block-themeisle-blocks-advanced-columns has-2-columns has-desktop-equal-layout has-tablet-equal-layout has-mobile-collapsedRows-layout has-vertical-unset';
  site.publicationYears = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', 'before2020'];

  site.sortPublications = function (entries) {
    return entries.sort(function (a, b) {
      return (b.getAttribute('data-pub-type') === 'journal' ? 1 : 0) - (a.getAttribute('data-pub-type') === 'journal' ? 1 : 0);
    });
  };

  site.renderPublicationRows = function (container, entries, yearLabel) {
    if (!container || !entries || !entries.length) return;
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < entries.length; i += 2) {
      if (yearLabel && i === 0) {
        var heading = document.createElement('div');
        heading.className = 'pub-year-header';
        heading.style.cssText = 'font-weight:bold;font-size:1.1em;margin:1em 0 0.5em 0;';
        heading.textContent = yearLabel;
        fragment.appendChild(heading);
      }
      var row = document.createElement('div');
      row.className = site.publicationRowClass;
      var overlay = document.createElement('div');
      overlay.className = 'wp-block-themeisle-blocks-advanced-columns-overlay';
      var inner = document.createElement('div');
      inner.className = 'innerblocks-wrap';
      inner.appendChild(entries[i]);
      if (entries[i + 1]) inner.appendChild(entries[i + 1]);
      row.appendChild(overlay);
      row.appendChild(inner);
      fragment.appendChild(row);
      if (i + 2 < entries.length) {
        var spacer = document.createElement('div');
        spacer.setAttribute('style', 'height:15px');
        spacer.setAttribute('aria-hidden', 'true');
        spacer.className = 'wp-block-spacer';
        fragment.appendChild(spacer);
      }
    }
    container.appendChild(fragment);
  };

})(window, document);
