/* Typing Pro Ultimate v3.0 — Live Telemetry, Exam Target & Progress Advance Bar */
(function () {
  if (window.__sjuTypingAdvBar) return;
  window.__sjuTypingAdvBar = true;

  const css = `
    .tp-adv-bar{background:linear-gradient(130deg,#0f172a 0%,#1e293b 55%,#0f4c5c 100%);color:#f8fafc;border:1px solid rgba(56,189,248,.28);border-radius:16px;padding:14px 16px;margin-bottom:16px;box-shadow:0 12px 28px rgba(15,23,42,.18)}
    .tp-adv-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
    .tp-adv-title{font-size:13px;font-weight:800;letter-spacing:.3px;color:#38bdf8;display:flex;align-items:center;gap:7px}
    .tp-adv-presets{display:flex;flex-wrap:wrap;gap:6px}
    .tp-preset-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#e2e8f0;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:700;cursor:pointer;transition:all .15s}
    .tp-preset-btn.active,.tp-preset-btn:hover{background:#2563eb;border-color:#60a5fa;color:#fff}
    .tp-meters{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
    .tp-meter{background:rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:10px 12px}
    .tp-meter-head{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:700;color:#cbd5e1;margin-bottom:6px}
    .tp-meter-val{font-size:14px;font-weight:800;color:#fff}
    .tp-track{height:8px;background:rgba(148,163,184,.2);border-radius:999px;overflow:hidden}
    .tp-fill{height:100%;width:0%;border-radius:999px;transition:width .25s ease,background .25s ease}
    .tp-fill-wpm{background:linear-gradient(90deg,#3b82f6,#06b6d4,#10b981)}
    .tp-fill-acc{background:linear-gradient(90deg,#10b981,#22c55e)}
    .tp-fill-prog{background:linear-gradient(90deg,#8b5cf6,#ec4899)}
    body.tp-zen .tw-hero,body.tp-zen header.topbar{display:none!important}
  `;

  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  let targetWpm = 35;
  let targetLabel = "SSC CHSL / JKSSB (35 WPM)";

  const wrap = document.querySelector(".tw-wrap") || document.body;
  const adv = document.createElement("div");
  adv.className = "tp-adv-bar";
  adv.id = "tpAdvanceBar";
  adv.innerHTML = `
    <div class="tp-adv-top">
      <div class="tp-adv-title">⚡ TYPING PRO v3.0 ADVANCE TELEMETRY BAR <span id="tpTargetTag" style="color:#6ee7b7;font-size:11px;font-weight:700">• Target: 35 WPM</span></div>
      <div class="tp-adv-presets">
        <button type="button" class="tp-preset-btn active" data-wpm="35" data-label="SSC CHSL / JKSSB (35 WPM)">SSC CHSL 35</button>
        <button type="button" class="tp-preset-btn" data-wpm="27" data-label="SSC CGL (27 WPM)">SSC CGL 27</button>
        <button type="button" class="tp-preset-btn" data-wpm="35" data-label="JKSSB / CRPF (35 WPM)">JKSSB 35</button>
        <button type="button" class="tp-preset-btn" data-wpm="45" data-label="High Court (45 WPM)">High Court 45</button>
        <button type="button" class="tp-preset-btn" data-wpm="30" data-label="Hindi Mangal (30 WPM)">Hindi 30</button>
        <button type="button" class="tp-preset-btn" id="tpZenBtn">🧘 Zen Focus</button>
      </div>
    </div>
    <div class="tp-meters">
      <div class="tp-meter">
        <div class="tp-meter-head"><span>Live Speed Gauge</span><span class="tp-meter-val" id="tpAdvWpm">0 / 35 WPM</span></div>
        <div class="tp-track"><div class="tp-fill tp-fill-wpm" id="tpWpmBar"></div></div>
      </div>
      <div class="tp-meter">
        <div class="tp-meter-head"><span>Accuracy Health</span><span class="tp-meter-val" id="tpAdvAcc">100% (Exam Safe)</span></div>
        <div class="tp-track"><div class="tp-fill tp-fill-acc" id="tpAccBar" style="width:100%"></div></div>
      </div>
      <div class="tp-meter">
        <div class="tp-meter-head"><span>Exam Qualification Status</span><span class="tp-meter-val" id="tpAdvStatus">Ready to Type</span></div>
        <div class="tp-track"><div class="tp-fill tp-fill-prog" id="tpProgBar" style="width:0%"></div></div>
      </div>
    </div>
  `;

  const hero = wrap.querySelector(".tw-hero");
  if (hero && hero.nextSibling) {
    wrap.insertBefore(adv, hero.nextSibling);
  } else {
    wrap.prepend(adv);
  }

  adv.querySelectorAll(".tp-preset-btn[data-wpm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      adv.querySelectorAll(".tp-preset-btn[data-wpm]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      targetWpm = Number(btn.dataset.wpm) || 35;
      targetLabel = btn.dataset.label || (targetWpm + " WPM");
      const tag = document.getElementById("tpTargetTag");
      if (tag) tag.textContent = "• Target: " + targetLabel;
    });
  });

  const zenBtn = document.getElementById("tpZenBtn");
  if (zenBtn) {
    zenBtn.addEventListener("click", () => {
      const z = document.body.classList.toggle("tp-zen");
      zenBtn.textContent = z ? "↩ Exit Zen" : "🧘 Zen Focus";
    });
  }

  // Poll live stats from existing Typing Wall DOM elements every 350ms (zero conflict)
  function readNum(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        const m = String(el.textContent || "").match(/\d+(\.\d+)?/);
        if (m) return parseFloat(m[0]);
      }
    }
    return null;
  }

  setInterval(() => {
    const wpm = readNum(["#liveWpm", "#wpmStat", "#twWpm", "[data-stat='wpm']"]);
    const acc = readNum(["#liveAcc", "#accStat", "#twAcc", "[data-stat='acc']"]);
    if (wpm === null && acc === null) return;

    const w = wpm || 0;
    const a = acc !== null ? acc : 100;
    const wPct = Math.min(100, Math.round((w / Math.max(1, targetWpm)) * 100));

    const wpmEl = document.getElementById("tpAdvWpm");
    const wpmBar = document.getElementById("tpWpmBar");
    const accEl = document.getElementById("tpAdvAcc");
    const accBar = document.getElementById("tpAccBar");
    const stEl = document.getElementById("tpAdvStatus");
    const prBar = document.getElementById("tpProgBar");

    if (wpmEl) wpmEl.textContent = `${Math.round(w)} / ${targetWpm} WPM`;
    if (wpmBar) wpmBar.style.width = wPct + "%";

    if (accEl) {
      const tag = a >= 95 ? "Exam Safe" : a >= 88 ? "Improve" : "High Errors";
      accEl.textContent = `${Math.round(a)}% (${tag})`;
    }
    if (accBar) {
      accBar.style.width = Math.min(100, Math.max(0, a)) + "%";
      accBar.style.background = a >= 95 ? "#10b981" : a >= 88 ? "#f59e0b" : "#ef4444";
    }
    if (stEl && prBar) {
      if (w === 0) {
        stEl.textContent = "Ready to Type";
        prBar.style.width = "0%";
      } else if (w >= targetWpm && a >= 95) {
        stEl.textContent = "✅ QUALIFIED (" + Math.round(w) + " WPM)";
        prBar.style.width = "100%";
      } else {
        stEl.textContent = `${wPct}% of Target (${Math.max(0, Math.round(targetWpm - w))} WPM to go)`;
        prBar.style.width = wPct + "%";
      }
    }
  }, 350);
})();
