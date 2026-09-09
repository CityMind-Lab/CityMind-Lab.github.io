/**
 * Load shared header, footer, and head content into pages.
 * Sets current menu item based on location.pathname.
 * Script must be loaded from inc/layout.js (path is derived from script src).
 * Loaded from <head> so shared-fragment requests start during HTML parsing.
 */
(function() {
	var script = document.currentScript;
	if (!script) return;
	var base = script.src.replace(/\/[^/]*$/, '');
	var cachePrefix = 'citymind-layout-v2:';

	function cachedFragment(filename) {
		var key = cachePrefix + filename;
		try {
			var cached = sessionStorage.getItem(key);
			if (cached) return Promise.resolve(cached);
		} catch (error) {}
		return fetch(base + '/' + filename)
			.then(function(response) {
				if (!response.ok) throw new Error('Unable to load ' + filename);
				return response.text();
			})
			.then(function(html) {
				try { sessionStorage.setItem(key, html); } catch (error) {}
				return html;
			});
	}

	// Start head/header requests while the browser is still parsing <head>.
	var headPromise = cachedFragment('head-common.html');
	var headerPromise = cachedFragment('header.html');
	var footerPromise = null;

	// Determine base path for resources based on current page location
	function getResourceBase() {
		if (window.CityMind && typeof window.CityMind.resourceBase === 'function') {
			return window.CityMind.resourceBase();
		}
		var path = location.pathname;
		if (path.indexOf('/pages/') !== -1) {
			return '../';
		}
		return '';
	}

	function norm(p) {
		p = (p || '').toLowerCase().replace(/\/?index\.html$/i, '') || '/';
		return p === '' ? '/' : p;
	}

	function setCurrentNav(container) {
		if (!container) return;
		var path = norm(location.pathname);
		container.querySelectorAll('.menu a[href]').forEach(function(a) {
			var href = a.getAttribute('href');
			if (href.indexOf('://') !== -1) return;
			var linkPath = norm(href);
			var isCurrent = (path === linkPath) || (path === '/' && (linkPath === '/' || linkPath === ''));
			// dataset-pages.html?name=xxx still counts as "datasets" section
			if (!isCurrent && path.indexOf('dataset-pages.html') !== -1 && linkPath.indexOf('datasets') !== -1) isCurrent = true;
			var li = a.closest('li');
			if (li) {
				if (isCurrent) {
					li.classList.add('current-menu-item');
					a.setAttribute('aria-current', 'page');
				} else {
					li.classList.remove('current-menu-item');
					a.removeAttribute('aria-current');
				}
			}
		});
	}

	function updateTopbarDateTime() {
		var dateEl = document.getElementById('bloglo-date');
		var timeEl = document.getElementById('bloglo-time');
		if (!dateEl || !timeEl) return;
		var d = new Date();
		var pad = function(n) { return (n < 10 ? '0' : '') + n; };
		dateEl.textContent = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
		timeEl.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
	}

	function inject(html, into, isHeader) {
		if (!into) return;
		var wrap = document.createElement('div');
		wrap.innerHTML = html.trim();
		while (wrap.firstChild) into.appendChild(wrap.firstChild);
		setCurrentNav(into);
		if (isHeader) {
			updateTopbarDateTime();
			setInterval(updateTopbarDateTime, 1000);
		}
	}

	function injectHead(html) {
		var head = document.head;
		var resourceBase = getResourceBase();
		var processedHtml = html.replace(/\{\{BASE\}\}/g, resourceBase);
		var wrap = document.createElement('div');
		wrap.innerHTML = processedHtml.trim();
		while (wrap.firstChild) {
			var node = wrap.firstChild;
			if (node.nodeType === 1 && node.id === 'otter-advanced-columns-style-inline-css' && document.getElementById('otter-advanced-columns-style-css')) {
				wrap.removeChild(node);
				continue;
			}
			if (node.nodeType === 1 && node.id && document.getElementById(node.id)) {
				wrap.removeChild(node);
				continue;
			}
			head.appendChild(node);
		}
	}

	function loadHead() {
		var headPlaceholder = document.getElementById('layout-head');
		if (!headPlaceholder) return Promise.resolve();
		return headPromise
			.then(function(html) {
				injectHead(html);
				if (headPlaceholder.parentNode) {
					headPlaceholder.parentNode.removeChild(headPlaceholder);
				}
			})
			.catch(function() { console.error('Failed to load head-common.html'); });
	}

	var headerHtml = '';
	var footerHtml = '';
	var headerMounted = false;
	var footerMounted = false;
	var footerRequested = false;
	var headerFailed = false;

	function requestFooter() {
		if (footerRequested) return;
		footerRequested = true;
		footerPromise = cachedFragment('footer.html');
		footerPromise.then(function(html) {
			footerHtml = html;
			mountAvailable();
		}).catch(function() {
			var target = document.getElementById('layout-footer');
			if (target) target.innerHTML = '<p class="layout-load-error">Failed to load footer.</p>';
		});
	}

	function mountAvailable() {
		var headerEl = document.getElementById('layout-header');
		var footerEl = document.getElementById('layout-footer');
		if (footerEl && !footerRequested) requestFooter();
		if (!headerMounted && headerHtml && headerEl) {
			inject(headerHtml, headerEl, true);
			headerMounted = true;
		} else if (!headerMounted && headerFailed && headerEl) {
			headerEl.innerHTML = '<p class="layout-load-error">Failed to load header.</p>';
			headerMounted = true;
		}
		if (!footerMounted && footerHtml && footerEl) {
			inject(footerHtml, footerEl);
			footerMounted = true;
		}
		if (headerMounted && footerMounted) observer.disconnect();
	}

	var observer = new MutationObserver(mountAvailable);
	observer.observe(document.documentElement, { childList: true, subtree: true });
	headerPromise.then(function(html) {
		headerHtml = html;
		mountAvailable();
	}).catch(function() {
		headerFailed = true;
		mountAvailable();
	});
	loadHead();
})();
