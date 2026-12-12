(function () {
  try {
    var SITE_COLORS = [
      { id: 'white',    name: 'White (Default)', bg: '#ffffff', surface: '#ffffff', dark: false },
      { id: 'snow',     name: 'Soft Snow',       bg: '#f4f7fb', surface: '#ffffff', dark: false },
      { id: 'pink',     name: 'Soft Pink',       bg: '#fdf2f8', surface: '#fff5fa', dark: false },
      { id: 'rose',     name: 'Rose Blush',      bg: '#fff1f2', surface: '#fff7f8', dark: false },
      { id: 'peach',    name: 'Warm Peach',      bg: '#fff7ed', surface: '#fffaf5', dark: false },
      { id: 'cream',    name: 'Eye-Care Cream',  bg: '#fdf6e3', surface: '#fffbeb', dark: false },
      { id: 'lemon',    name: 'Soft Lemon',      bg: '#fefce8', surface: '#fefdf2', dark: false },
      { id: 'mint',     name: 'Mint Green',      bg: '#ecfdf5', surface: '#f4fdf9', dark: false },
      { id: 'sage',     name: 'Sage Leaf',       bg: '#f0fdf4', surface: '#f7fef9', dark: false },
      { id: 'aqua',     name: 'Aqua Mist',       bg: '#ecfeff', surface: '#f5feff', dark: false },
      { id: 'sky',      name: 'Sky Blue',        bg: '#eff6ff', surface: '#f7fbff', dark: false },
      { id: 'ice',      name: 'Ice Blue',        bg: '#f0f9ff', surface: '#f8fcff', dark: false },
      { id: 'indigo',   name: 'Soft Indigo',     bg: '#eef2ff', surface: '#f6f8ff', dark: false },
      { id: 'lavender', name: 'Lavender',        bg: '#f5f3ff', surface: '#faf8ff', dark: false },
      { id: 'orchid',   name: 'Light Orchid',    bg: '#faf5ff', surface: '#fdfaff', dark: false },
      { id: 'sand',     name: 'Warm Sand',       bg: '#f5f5f4', surface: '#fafaf9', dark: false },
      { id: 'slate',    name: 'Dark Slate',      bg: '#0f172a', surface: '#1e293b', dark: true },
      { id: 'navy',     name: 'Midnight Navy',   bg: '#070b14', surface: '#11192d', dark: true },
      { id: 'charcoal', name: 'Charcoal Dark',   bg: '#18181b', surface: '#27272a', dark: true },
      { id: 'black',    name: 'Pure Black',      bg: '#000000', surface: '#0a0a0a', dark: true }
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
      document.querySelectorAll('#nxSiteColorBar .nx-swatch').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-cid') === c.id);
      });
    }

    var bar = document.createElement('div');
    bar.id = 'nxSiteColorBar';
    bar.innerHTML = '<span class="nx-cbar-title">🎨 Theme (20 Colors):</span>';
    SITE_COLORS.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nx-swatch';
      btn.setAttribute('data-cid', c.id);
      btn.title = c.name;
      btn.setAttribute('aria-label', c.name);
      btn.style.background = c.bg;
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
