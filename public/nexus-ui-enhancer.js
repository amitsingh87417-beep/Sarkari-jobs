(function () {
  try {
    var saved = localStorage.getItem('nexus_theme_mode');
    if (saved === 'dark') {
      document.body.classList.add('nexus-dark');
    }
    var btn = document.createElement('button');
    btn.id = 'nexusThemeBtn';
    btn.title = 'Switch Light / Dark Mode';
    btn.setAttribute('aria-label', 'Switch Light or Dark Mode');
    function updateIcon() {
      btn.textContent = document.body.classList.contains('nexus-dark') ? '☀️' : '🌙';
    }
    updateIcon();
    btn.addEventListener('click', function () {
      document.body.classList.toggle('nexus-dark');
      localStorage.setItem('nexus_theme_mode', document.body.classList.contains('nexus-dark') ? 'dark' : 'light');
      updateIcon();
    });
    document.body.appendChild(btn);
  } catch (e) {}
})();
