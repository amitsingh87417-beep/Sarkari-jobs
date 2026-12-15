/* Sarkari Jobs Fast v2.0 Pro — Advance Command, Progress & Fast-Jump Bar (12 Dec 2026) */
(function () {
  if (window.__sjuV20BarLoaded) return;
  window.__sjuV20BarLoaded = true;

  const css = `
    #sjuScrollBar{position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#155eef,#06b6d4,#10b981);z-index:99999;transition:width .1s linear;pointer-events:none}
    .sju-adv-bar{background:linear-gradient(120deg,#0b1220 0%,#132243 52%,#0e4c64 100%);color:#f8fafc;border-bottom:1px solid rgba(148,163,184,.25);padding:10px 14px;font-family:inherit;box-shadow:0 8px 24px rgba(15,23,42,.18)}
    .sju-adv-inner{max-width:1280px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
    .sju-adv-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .sju-adv-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(16,185,129,.18);border:1px solid rgba(16,185,129,.45);color:#6ee7b7;font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;letter-spacing:.3px}
    .sju-adv-dot{width:7px;height:7px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;animation:sjuPulse 1.5s infinite}
    @keyframes sjuPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
    .sju-adv-stat{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);color:#e2e8f0;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px}
    .sju-adv-pills{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .sju-adv-pill{appearance:none;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:#fff;font-size:11.5px;font-weight:700;padding:5px 11px;border-radius:999px;cursor:pointer;text-decoration:none;transition:all .15s ease;white-space:nowrap}
    .sju-adv-pill:hover{background:#2563eb;border-color:#60a5fa;transform:translateY(-1px)}
    .sju-adv-pill.hot{background:linear-gradient(90deg,#155eef,#0284c7);border-color:#38bdf8}
    body.sju-dark-pro{background:#0b1220!important;color:#e2e8f0!important}
    body.sju-dark-pro .card,body.sju-dark-pro .board-col,body.sju-dark-pro .panel,body.sju-dark-pro .topbar{background:#111b2e!important;color:#f1f5f9!important;border-color:#233554!important}
    body.sju-dark-pro a{color:#93c5fd}
  `;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // Scroll progress bar
  const scrollBar = document.createElement("div");
  scrollBar.id = "sjuScrollBar";
  document.body.prepend(scrollBar);
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    scrollBar.style.width = Math.min(100, Math.max(0, pct)) + "%";
  }, { passive: true });

  // Advance command bar right under header
  const header = document.querySelector("header.topbar") || document.body.firstElementChild;
  const bar = document.createElement("section");
  bar.className = "sju-adv-bar";
  bar.setAttribute("aria-label", "Sarkari Jobs Fast v2.0 Live Advance Bar");
  bar.innerHTML = `
    <div class="sju-adv-inner">
      <div class="sju-adv-left">
        <span class="sju-adv-badge"><span class="sju-adv-dot"></span>LIVE SYNC: 15 DEC 2026</span>
        <span class="sju-adv-stat" id="sjuLiveCountStat">All India + 36 States &amp; UTs Active</span>
      </div>
      <div class="sju-adv-pills">
        <a class="sju-adv-pill hot" href="/typing-wall.html">⌨️ Typing Pro v3</a>
        <a class="sju-adv-pill" href="/mock-test.html">🧠 AI Mock Test</a>
        <a class="sju-adv-pill" href="/papers.html">📄 100-Q Hard PDFs</a>
        <a class="sju-adv-pill" href="/student-hub.html">📰 15 Dec Current Affairs</a>
        <a class="sju-adv-pill hot" href="/jkbose.html">🎓 JKBOSE 10th/12th</a>
        <button type="button" class="sju-adv-pill" id="sjuJkQuickBtn">🏔️ J&amp;K Special</button>
        <button type="button" class="sju-adv-pill" id="sjuThemeToggleBtn">🌙 Dark UI</button>
      </div>
    </div>
  `;

  if (header && header.parentNode) {
    header.parentNode.insertBefore(bar, header.nextSibling);
  } else {
    document.body.prepend(bar);
  }

  // Live API count sync
  fetch("/api/jobs/auto-status")
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && d.activeJobs) {
        const el = document.getElementById("sjuLiveCountStat");
        if (el) el.textContent = `${d.activeJobs} Active Updates • All 28 States + 8 UTs`;
      }
    })
    .catch(() => {});

  // J&K quick filter shortcut
  const jkBtn = document.getElementById("sjuJkQuickBtn");
  if (jkBtn) {
    jkBtn.addEventListener("click", () => {
      const regSel = document.querySelector("#regionFilter, select[name='region']");
      if (regSel) {
        regSel.value = "Jammu and Kashmir";
        regSel.dispatchEvent(new Event("change", { bubbles: true }));
        regSel.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        window.location.href = "/?region=Jammu+and+Kashmir";
      }
    });
  }

  // Dark UI toggle
  const themeBtn = document.getElementById("sjuThemeToggleBtn");
  if (themeBtn) {
    if (localStorage.getItem("sju_dark_pro") === "1") {
      document.body.classList.add("sju-dark-pro");
      themeBtn.textContent = "☀️ Light UI";
    }
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("sju-dark-pro");
      localStorage.setItem("sju_dark_pro", isDark ? "1" : "0");
      themeBtn.textContent = isDark ? "☀️ Light UI" : "🌙 Dark UI";
    });
  }

  // v3.5 Pro: Register PWA Service Worker & 1-Click Install App Button
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
  let deferredInstallPrompt = null;
  const pillsWrap = bar.querySelector(".sju-adv-pills");
  const installBtn = document.createElement("button");
  installBtn.type = "button";
  installBtn.id = "sjuInstallAppBtn";
  installBtn.className = "sju-adv-pill hot";
  installBtn.style.display = "none";
  installBtn.textContent = "📲 Install App";
  if (pillsWrap) pillsWrap.prepend(installBtn);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.style.display = "inline-flex";
  });
  installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch {}
    deferredInstallPrompt = null;
    installBtn.style.display = "none";
  });

})();
