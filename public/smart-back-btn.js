/* Smart Contextual Back & Breadcrumb Bar — Sarkari Jobs Fast v6.2 Pro */
(function () {
  if (window.__sjfSmartBackLoaded) return;
  window.__sjfSmartBackLoaded = true;

  function isHomePage() {
    var path = (window.location.pathname || '/').toLowerCase();
    return path === '/' || path === '/index.html' || path.endsWith('/index.html');
  }

  function getRouteInfo() {
    var path = (window.location.pathname || '').toLowerCase();
    var search = window.location.search || '';
    var params = new URLSearchParams(search);

    // 1. Typing Pro Live Test (?run=1) -> Back must go to /typing-wall.html
    if (path.indexOf('typing-wall') !== -1 && (params.get('run') === '1' || search.length > 1)) {
      return {
        label: 'Live Typing Test',
        parentLabel: 'Typing Pro Ultimate',
        parentUrl: '/typing-wall.html',
        forceParent: true
      };
    }
    if (path.indexOf('typing-wall') !== -1) {
      return { label: 'Typing Pro Ultimate', parentUrl: '/' };
    }
    if (path.indexOf('typing-test-guide') !== -1) {
      return { label: 'Typing Test Guide', parentUrl: '/typing-wall.html' };
    }

    // 2. Mock Test with query params -> Back to /mock-test.html
    if (path.indexOf('mock-test') !== -1 && search.length > 1) {
      return {
        label: 'Live Mock Test',
        parentLabel: 'AI Mock Tests',
        parentUrl: '/mock-test.html',
        forceParent: false
      };
    }
    if (path.indexOf('mock-test') !== -1) {
      return { label: 'AI Mock Tests', parentUrl: '/' };
    }
    if (path.indexOf('ssc-railway') !== -1) {
      return { label: 'SSC & Railway Mock Tests', parentUrl: '/mock-test.html' };
    }
    if (path.indexOf('student-hub') !== -1) {
      return { label: 'Student Hub', parentUrl: '/' };
    }
    if (path.indexOf('papers') !== -1) {
      return { label: 'Exam PDF Papers', parentUrl: '/' };
    }
    if (path.indexOf('all-india-jobs') !== -1) {
      return { label: 'All India Jobs', parentUrl: '/' };
    }
    if (path.indexOf('jk-jobs') !== -1) {
      return { label: 'J&K Govt Jobs', parentUrl: '/' };
    }
    if (path.indexOf('admit-cards-results') !== -1) {
      return { label: 'Admit Cards & Results', parentUrl: '/' };
    }
    if (path.indexOf('job.html') !== -1) {
      return { label: 'Job Details', parentUrl: '/' };
    }
    if (path.indexOf('about') !== -1) {
      return { label: 'About Us', parentUrl: '/' };
    }
    if (path.indexOf('contact') !== -1) {
      return { label: 'Contact Us', parentUrl: '/' };
    }
    if (path.indexOf('privacy-policy') !== -1) {
      return { label: 'Privacy Policy', parentUrl: '/' };
    }
    if (path.indexOf('terms') !== -1) {
      return { label: 'Terms & Disclaimer', parentUrl: '/' };
    }
    if (path.indexOf('sitemap') !== -1) {
      return { label: 'Website Sitemap', parentUrl: '/' };
    }
    if (path.indexOf('admin') !== -1) {
      return { label: 'Admin Panel', parentUrl: '/' };
    }

    var t = (document.title || '').split('|')[0].split('—')[0].trim();
    return {
      label: t.length > 36 ? t.slice(0, 36) + '...' : (t || 'Current Page'),
      parentUrl: '/'
    };
  }

  function initSmartBackBar() {
    if (isHomePage()) return;
    if (document.getElementById('sjf-smart-nav-bar')) return;

    var route = getRouteInfo();

    var style = document.createElement('style');
    style.id = 'sjf-smart-nav-style';
    style.textContent = [
      '.sjf-smart-nav-wrap {',
      '  width: 100%;',
      '  max-width: 1200px;',
      '  margin: 10px auto 4px;',
      '  padding: 0 16px;',
      '  box-sizing: border-box;',
      '}',
      '#sjf-smart-nav-bar {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  flex-wrap: wrap;',
      '  gap: 10px;',
      '  padding: 8px 14px;',
      '  border-radius: 12px;',
      '  background: rgba(255, 255, 255, 0.92);',
      '  border: 1px solid rgba(148, 163, 184, 0.28);',
      '  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);',
      '  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;',
      '}',
      '.sjf-nav-left {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '  flex-wrap: wrap;',
      '}',
      '#sjf-inline-back-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  padding: 6px 13px;',
      '  border-radius: 8px;',
      '  border: 1px solid rgba(37, 99, 235, 0.22);',
      '  background: #eff6ff;',
      '  color: #1d4ed8;',
      '  font-size: 13px;',
      '  font-weight: 700;',
      '  cursor: pointer;',
      '  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;',
      '}',
      '#sjf-inline-back-btn:hover {',
      '  background: #2563eb;',
      '  color: #ffffff;',
      '  border-color: #2563eb;',
      '}',
      '.sjf-breadcrumb {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-size: 13px;',
      '  color: #64748b;',
      '}',
      '.sjf-breadcrumb a {',
      '  color: #334155;',
      '  font-weight: 600;',
      '  text-decoration: none;',
      '}',
      '.sjf-breadcrumb a:hover {',
      '  color: #2563eb;',
      '  text-decoration: underline;',
      '}',
      '.sjf-breadcrumb-current {',
      '  color: #0f172a;',
      '  font-weight: 700;',
      '}',
      '@media (max-width: 640px) {',
      '  .sjf-smart-nav-wrap { padding: 0 10px; margin: 8px auto 2px; }',
      '  #sjf-smart-nav-bar { padding: 7px 10px; }',
      '  #sjf-inline-back-btn { padding: 5px 11px; font-size: 12px; }',
      '  .sjf-breadcrumb { font-size: 12px; }',
      '}',
      '@media print { .sjf-smart-nav-wrap { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'sjf-smart-nav-wrap';

    var bar = document.createElement('div');
    bar.id = 'sjf-smart-nav-bar';
    bar.setAttribute('role', 'navigation');
    bar.setAttribute('aria-label', 'Page Navigation');

    var left = document.createElement('div');
    left.className = 'sjf-nav-left';

    var btn = document.createElement('button');
    btn.id = 'sjf-inline-back-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Go Back');
    btn.innerHTML = '<span style="font-size:14px;line-height:1;">&#8592;</span><span>Back</span>';

    btn.addEventListener('click', function () {
      if (route.forceParent) {
        window.location.href = route.parentUrl;
        return;
      }
      var hasInternalReferrer =
        document.referrer &&
        document.referrer.indexOf(window.location.host) !== -1 &&
        document.referrer !== window.location.href;

      if (window.history.length > 1 && hasInternalReferrer) {
        window.history.back();
      } else {
        window.location.href = route.parentUrl || '/';
      }
    });

    var crumb = document.createElement('div');
    crumb.className = 'sjf-breadcrumb';
    if (route.parentLabel) {
      crumb.innerHTML =
        '<a href="/">Home</a><span>/</span>' +
        '<a href="' + route.parentUrl + '">' + route.parentLabel + '</a><span>/</span>' +
        '<span class="sjf-breadcrumb-current">' + route.label + '</span>';
    } else {
      crumb.innerHTML =
        '<a href="/">Home</a><span>/</span>' +
        '<span class="sjf-breadcrumb-current">' + route.label + '</span>';
    }

    left.appendChild(btn);
    left.appendChild(crumb);
    bar.appendChild(left);
    wrap.appendChild(bar);

    var header = document.querySelector('header');
    var main = document.querySelector('main');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(wrap, header.nextSibling);
    } else if (main && main.parentNode) {
      main.parentNode.insertBefore(wrap, main);
    } else {
      document.body.insertBefore(wrap, document.body.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSmartBackBar);
  } else {
    initSmartBackBar();
  }
})();
