(function (site) {
  var spacer = site.spacer(18);
  var esc = site.escape;
  var attr = site.attr;

  function renderAlbumHeading(album) {
    return '<div class="wp-block-themeisle-blocks-advanced-columns has-2-columns has-desktop-equal-layout has-tablet-equal-layout has-mobile-equal-layout has-vertical-unset">' +
      '<div class="wp-block-themeisle-blocks-advanced-columns-overlay"></div><div class="innerblocks-wrap">' +
      '<div class="wp-block-themeisle-blocks-advanced-column"><h6 class="wp-block-heading">' + esc(album.title) + '</h6></div>' +
      '<div class="wp-block-themeisle-blocks-advanced-column"><h6 class="wp-block-heading has-text-align-right">' + esc(album.location) + '</h6></div>' +
      '</div></div>';
  }

  function renderImage(image, albumIndex, imageIndex) {
    var src = image.src || '';
    var width = image.width || 1024;
    var height = image.height || 768;
    var loadAttr = albumIndex === 0 && imageIndex === 0 ? ' fetchpriority="high"' : ' loading="lazy"';
    return '<figure class="wp-block-image size-large"><img' + loadAttr +
      ' decoding="async" width="' + width + '" height="' + height + '" src="' + attr(src) +
      '" alt="" class="wp-image-' + ((albumIndex * 10) + imageIndex) + '" srcset="' + attr(src) + ' ' + width +
      'w" sizes="(max-width: ' + width + 'px) 100vw, ' + width + 'px"></figure>';
  }

  function renderAlbum(album, albumIndex) {
    var images = album.images || [];
    var galleryClass = images.length <= 4 ? 'columns-4' : 'columns-default';
    var gallery = images.map(function (image, imageIndex) {
      return renderImage(image, albumIndex, imageIndex);
    }).join('');
    return spacer + renderAlbumHeading(album) +
      '<figure class="wp-block-gallery has-nested-images ' + galleryClass + ' is-cropped is-layout-flex wp-block-gallery-is-layout-flex">' +
      gallery + '</figure>';
  }

  function run() {
    var root = document.getElementById('photos-root');
    if (!root) return;

    site.loadYaml('photos.yaml', {}).then(function (config) {
      var albums = Array.isArray(config.albums) ? config.albums : [];
      var html = site.hero(config.hero_title || 'Photos & Videos');
      html += albums.map(renderAlbum).join('') + spacer;
      root.innerHTML = html;
    }).catch(function () {
      root.innerHTML = '<div class="photos-loading">Failed to load config. Check configs/photos.yaml.</div>';
    });
  }

  site.ready(run);
})(window.CityMind);
