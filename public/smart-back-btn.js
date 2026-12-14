/* Universal Smart Back Button — Sarkari Jobs Fast v6.0 Pro */
(function () {
  if (window.__sjfSmartBackLoaded) return;
  window.__sjfSmartBackLoaded = true;

  function initSmartBack() {
    if (document.getElementById('sjf-universal-back-btn')) return;

    var style = document.createElement('style');
    style.id = 'sjf-universal-back-style';
    style.textContent = [
      '#sjf-universal-back-btn {',
      '  position: fixed;',
      '  bottom: 18px;',
      '  left: 16px;',
      '  z-index: 9999;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  padding: 9px 15px;',
      '  border-radius: 999px;',
      '  border: 1px solid rgba(37, 99, 235, 0.25);',
      '  background: rgba(15, 23, 42, 0.92);',
      '  color: #ffffff;',
      '  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;',
      '  font-size: 13px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.2px;',
      '  cursor: pointer;',
      '  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.28);',
      '  backdrop-filter: blur(8px);',
      '  transition: transform 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;',
      '}',
      '#sjf-universal-back-btn:hover {',
      '  background: #2563eb;',
      '  transform: translateY(-2px);',
      '  box-shadow: 0 8px 22px rgba(37, 99, 235, 0.35);',
      '}',
      '#sjf-universal-back-btn:active { transform: translateY(0); }',
      '@media (max-width: 640px) {',
      '  #sjf-universal-back-btn { bottom: 14px; left: 12px; padding: 8px 13px; font-size: 12px; }',
      '}',
      '@media print { #sjf-universal-back-btn { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'sjf-universal-back-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Go Back');
    btn.title = 'Go Back to Previous Page';
    btn.innerHTML = '<span style="font-size:15px;line-height:1;">&#8592;</span><span>Back</span>';

    btn.addEventListener('click', function () {
      var path = window.location.pathname || '/';
      if (window.history.length > 1 && document.referrer && document.referrer.indexOf(window.location.host) !== -1) {
        window.history.back();
      } else if (path === '/' || path === '/index.html') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.location.href = '/';
      }
    });

    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSmartBack);
  } else {
    initSmartBack();
  }
})();
