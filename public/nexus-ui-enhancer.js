(function () {
  try {
    var SITE_COLORS = [
      { id: 'white', name: '☀️ Light', bg: '#f4f7fb', surface: '#ffffff', dark: false },
      { id: 'dark',  name: '🌙 Dark',  bg: '#0b1120', surface: '#111827', dark: true }
    ];

    function applySiteColor(id) {
      var c = SITE_COLORS.find(function (x) { return x.id === id; }) || SITE_COLORS[0];
      document.documentElement.style.setProperty('--nx-bg', c.bg);
      document.documentElement.style.setProperty('--nx-surface', c.surface);
      document.body.style.backgroundColor = c.bg;
      if (c.dark) {
        document.body.classList.add('nx-is-dark');
      } else {
        document.body.classList.remove('nx-is-dark');
      }
      localStorage.setItem('sjf_site_color', c.id);
      document.querySelectorAll('#nxSiteColorBar .nx-mode-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-cid') === c.id);
      });
    }

    var bar = document.createElement('div');
    bar.id = 'nxSiteColorBar';
    bar.innerHTML = '<span class="nx-cbar-title">Theme:</span>';
    SITE_COLORS.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nx-mode-btn';
      btn.setAttribute('data-cid', c.id);
      btn.textContent = c.name;
      btn.addEventListener('click', function () { applySiteColor(c.id); });
      bar.appendChild(btn);
    });

    var header = document.querySelector('header.topbar');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(bar, header.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    var saved = localStorage.getItem('sjf_site_color') || 'white';
    applySiteColor(saved);
  } catch (e) {}
})();
