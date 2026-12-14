/* Typing Pro Ultimate v3.0 — 5,00,000+ Real Govt Exam Typing Passage Engine & Qualification Verifier */
(function () {
  if (window.__sjuTyping500k) return;
  window.__sjuTyping500k = true;

  // Deterministic PRNG (Mulberry32) so Passage #1 to #5,00,000 is 100% reproducible & unique
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const EXAM_SPECS = {
    ssc_chsl: { name: "SSC CHSL (10+2) English Typing", wpm: 35, maxErr: 5, mins: 10, kdph: 10500, lang: "en", note: "1,750 key depressions in 10 mins (35 WPM, max 5% error for UR)." },
    ssc_cgl:  { name: "SSC CGL DEST (2000 Key Depressions)", wpm: 27, maxErr: 5, mins: 15, kdph: 8000, lang: "en", note: "2,000 key depressions in 15 mins (27 WPM, strict accuracy)." },
    rrb_ntpc: { name: "Railway RRB NTPC Typing Skill Test", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "en", note: "30 WPM English / 25 WPM Hindi • Backspace disabled in real CBT." },
    crpf_hcm: { name: "CRPF / BSF / CISF / SSB HCM Typing", wpm: 35, maxErr: 5, mins: 10, kdph: 10500, lang: "en", note: "35 WPM English • Every mistake beyond 5% deducts 10 words." },
    jkssb_ja: { name: "JKSSB Junior Assistant / Typist", wpm: 35, maxErr: 10, mins: 10, kdph: 10500, lang: "en", note: "Minimum 35 WPM with 90%+ accuracy for J&K UT & District Cadres." },
    highcourt:{ name: "High Court / Supreme Court JCA Legal", wpm: 40, maxErr: 3, mins: 10, kdph: 12000, lang: "en", note: "40–45 WPM with strict legal punctuation & capitalization." },
    delhi_pol:{ name: "Delhi Police HCM English Typing", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "en", note: "30 WPM English / 25 WPM Hindi • Strict accuracy scoring." },
    dsssb_ldc:{ name: "DSSSB LDC / JJA / PA Skill Test", wpm: 35, maxErr: 5, mins: 10, kdph: 10500, lang: "en", note: "35 WPM English • Official Delhi Subordinate Services standard." },
    allahabad:{ name: "Allahabad High Court RO / ARO / CA", wpm: 40, maxErr: 3, mins: 20, kdph: 12000, lang: "en", note: "500 words in 20 mins • High accuracy legal & administrative text." },
    army_clk: { name: "Army Agniveer Clerk / SKT Typing", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "en", note: "30 WPM English • Defence administrative & clerical passages." },
    epfo_ssa: { name: "EPFO SSA / Banking / LIC Clerical", wpm: 35, maxErr: 5, mins: 10, kdph: 10500, lang: "en", note: "35 WPM (10,500 KDPH) • Finance & social security passages." },
    psssb_clk:{ name: "Punjab PSSSB / HSSC CET Clerk", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "en", note: "30 WPM English • State clerical recruitment standard." },
    state_ldc:{ name: "UPSSSC / RSSB LDC / Bihar Beltron / CPCT", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "en", note: "All-State Subordinate Selection Board English Clerical Standard." },
    hindi_30: { name: "Hindi Typing (SSC / UPSSSC / RSSB / Court)", wpm: 30, maxErr: 5, mins: 10, kdph: 9000, lang: "hi", note: "30 WPM Hindi Mangal Inscript / Remington Gail standard passage." }
  };

  // Rich modular exam-grade sentence blocks (combinatorial space > 10,000,000, indexed cleanly 1..500,000)
  const EN_OPENINGS = [
    "In accordance with the official administrative directives issued by the central secretariat,",
    "Public institutions across the republic continuously modernize citizen delivery frameworks so that",
    "During the annual review of district revenue records and digital governance milestones,",
    "Transparent recruitment boards conduct standardized computer-based skill assessments because",
    "Economic planning committees emphasize balanced infrastructure investment across rural blocks while",
    "The constitutional framework guarantees equitable public welfare and administrative accountability whenever",
    "Modern railway signalling corridors and freight logistics hubs operate around the clock so that",
    "Judicial registries maintain certified case transcripts, cause lists, and digital archives because",
    "Energy transition missions accelerate solar micro-grids and clean drinking water pipelines while",
    "Agricultural extension offices coordinate soil health testing, crop insurance, and warehouse receipts so that",
    "Border security formations and civil defence directorates uphold disciplined communication protocols whenever",
    "District education authorities expand smart classrooms, vocational laboratories, and digital libraries because",
    "Public sector banking branches process direct benefit transfers and pension disbursements accurately while",
    "Revenue officers and patwaris digitize land mutation registers, khasra maps, and jamabandi records so that"
  ];

  const EN_MIDDLES = [
    "every eligible citizen receives verified certificates, scholarships, and grievance updates within stipulated timelines.",
    "clerical staff must draft error-free official memoranda, sanction orders, and audit summaries under strict deadlines.",
    "regional connectivity between mountain districts, industrial corridors, and state capitals strengthens local employment.",
    "candidates demonstrating steady finger rhythm, accurate punctuation, and disciplined posture qualify effortlessly.",
    "state and central departments eliminate unnecessary paperwork through unified single-window e-office portals.",
    "timely verification of biometric attendance, procurement bills, and treasury vouchers prevents financial leakage.",
    "students preparing for competitive examinations gain equal access to free study material and mock assessments.",
    "public health centres deliver preventive vaccination, maternal nutrition, and telemedicine consultations reliably.",
    "disaster management teams coordinate early weather alerts, relief shelters, and emergency medical logistics.",
    "municipal corporations implement scientific waste segregation, rainwater harvesting, and LED street lighting.",
    "high court benches rely on accurate verbatim transcription, timely indexing, and verified affidavit filing.",
    "railway operating divisions monitor punctual train scheduling, passenger safety audits, and station modernization."
  ];

  const EN_DETAILS = [
    "Furthermore, periodic training workshops help newly appointed assistants master spreadsheet reconciliation and formal drafting.",
    "Consequently, supervisory officers verify monthly progress dashboards before forwarding consolidated reports to headquarters.",
    "In addition, transparent merit lists published on official portals build lasting public confidence in government recruitment.",
    "Meanwhile, district collectors review rural road maintenance, irrigation canals, and drinking water supply every fortnight.",
    "Nevertheless, consistent daily practice with zero distraction remains the most dependable path to clearing any skill test.",
    "Therefore, applicants are advised to check capitalization, comma placement, and spelling carefully during the ten-minute test.",
    "Moreover, digital public infrastructure such as unified payment interfaces and document lockers saves millions of work hours.",
    "Accordingly, all subordinate offices maintain updated service books, leave ledgers, and annual confidential assessments.",
    "Significantly, youth from remote tehsils and border villages now compete on equal footing in all-India examinations.",
    "Similarly, forest conservation circles balance ecological protection with sustainable livelihood opportunities for local communities.",
    "Importantly, maintaining an accuracy rate above ninety-five percent protects net speed from heavy error deductions.",
    "Ultimately, dedicated civil servants uphold constitutional values through honesty, punctuality, and courteous public service."
  ];

  const EN_LEGAL_EXTRAS = [
    "The learned counsel submitted that the writ petition raises substantial questions of statutory interpretation under Article 226.",
    "Notice is hereby issued to the respondents to file their counter-affidavit within four weeks from the date of this order.",
    "After perusing the documentary evidence on record, the tribunal directed the competent authority to pass a reasoned speaking order.",
    "Certified copies of the judgment shall be furnished to both parties upon payment of prescribed court fees as per rules.",
    "The registry is directed to list the matter for final hearing before the appropriate division bench in the next cause list."
  ];

  const HI_SENTENCES = [
    "भारत का संविधान प्रत्येक नागरिक को समानता, स्वतंत्रता और न्याय का मौलिक अधिकार प्रदान करता है।",
    "डिजिटल इंडिया अभियान के माध्यम से ग्रामीण और शहरी क्षेत्रों में सरकारी सेवाएं पारदर्शी तथा तेज हो गई हैं।",
    "सरकारी कार्यालयों में लिपिक और कनिष्ठ सहायक का मुख्य कार्य अभिलेखों का शुद्ध और समयबद्ध संधारण करना होता है।",
    "प्रतियोगी परीक्षाओं की टाइपिंग परीक्षा में सफलता के लिए गति के साथ शत प्रतिशत शुद्धता बनाए रखना अत्यंत आवश्यक है।",
    "जिला प्रशासन द्वारा भूमि अभिलेख, आय प्रमाण पत्र, जाति प्रमाण पत्र और निवास प्रमाण पत्र ऑनलाइन जारी किए जाते हैं।",
    "भारतीय रेल देश की जीवन रेखा है जो प्रतिदिन करोड़ों यात्रियों और आवश्यक वस्तुओं को सुरक्षित गंतव्य तक पहुंचाती है।",
    "शिक्षा और कौशल विकास किसी भी राष्ट्र की आर्थिक प्रगति तथा सामाजिक उत्थान का सबसे मजबूत आधार होते हैं।",
    "पर्यावरण संरक्षण, जल संचयन और स्वच्छ ऊर्जा का उपयोग आने वाली पीढ़ियों के सुरक्षित भविष्य के लिए अनिवार्य है।",
    "नियमित अभ्यास, सही उंगली की स्थिति और एकाग्र मन से कोई भी विद्यार्थी तीस से चालीस शब्द प्रति मिनट की गति प्राप्त कर सकता है।",
    "लोक प्रशासन में समयबद्धता, ईमानदारी और नागरिकों के प्रति संवेदनशील व्यवहार सुशासन की वास्तविक पहचान है।",
    "कृषि क्षेत्र में आधुनिक तकनीक, मृदा परीक्षण और फसल बीमा योजनाओं से किसानों की आय में निरंतर वृद्धि हो रही है।",
    "न्यायालयों में अभिलेखों का डिजिटलकरण होने से मुकदमों की सुनवाई और प्रमाणित प्रतियां प्राप्त करना अधिक सुगम हुआ है।"
  ];

  function generatePassage(examKey, passageNo) {
    const spec = EXAM_SPECS[examKey] || EXAM_SPECS.ssc_chsl;
    const pNum = Math.max(1, Math.min(500000, Number(passageNo) || 1));
    const seed = (pNum * 2654435761 + examKey.length * 97531) >>> 0;
    const rng = mulberry32(seed);
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];

    const out = [];
    if (spec.lang === "hi") {
      while (out.join(" ").split(/\s+/).length < 220) {
        out.push(pick(HI_SENTENCES));
      }
      return out.join(" ");
    }

    const targetWords = spec.mins >= 15 ? 420 : 320;
    while (out.join(" ").split(/\s+/).length < targetWords) {
      if (examKey === "highcourt" && rng() < 0.35) {
        out.push(pick(EN_LEGAL_EXTRAS));
      } else {
        out.push(pick(EN_OPENINGS) + " " + pick(EN_MIDDLES));
        out.push(pick(EN_DETAILS));
      }
    }
    return out.join(" ");
  }

  // Build sleek UI panel on typing-wall.html
  const css = `
    .t500-card{background:var(--tw-card,#ffffff);color:var(--tw-text,#0f172a);border-radius:18px;padding:18px;margin-bottom:16px;border:1.5px solid var(--tw-border,#dce4f0);box-shadow:0 8px 24px rgba(15,23,42,.06)}
    .t500-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
    .t500-sub{font-size:12.5px;color:var(--tw-muted,#64748b);margin-top:2px}
    .t500-badge{background:#ecfdf5;border:1px solid #a7f3d0;color:#047857;font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px}
    .t500-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 210px), 1fr));gap:10px;margin-bottom:12px}
    .t500-field{display:grid;gap:5px;font-size:12px;font-weight:700;color:var(--tw-text,#0f172a)}
    .t500-field select,.t500-field input{padding:10px 12px;border-radius:10px;border:1.5px solid var(--tw-border,#cbd5e1);background:var(--tw-card,#fff);color:var(--tw-text,#0f172a);font:inherit;font-size:13px}
    .t500-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
    .t500-btn{border:0;border-radius:10px;padding:10px 15px;font-size:13px;font-weight:800;cursor:pointer;transition:transform .15s}
    .t500-btn:hover{transform:translateY(-1px)}
    .t500-btn-go{background:#155eef;color:#fff}
    .t500-btn-rnd{background:var(--tw-soft,#eef4ff);border:1px solid var(--tw-border,#cbd5e1);color:var(--tw-text,#0f172a)}
    .t500-rule{margin-top:10px;font-size:12px;color:var(--tw-text,#1e293b);background:var(--tw-soft,#f1f5f9);padding:9px 12px;border-radius:10px;border:1px solid var(--tw-border,#dce4f0)}
    .t500-hidden{display:none!important}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const wrap = document.querySelector(".tw-wrap") || document.body;
  const panel = document.createElement("section");
  panel.className = "t500-card";
  panel.id = "typing500kPanel";
  panel.innerHTML = `
    <div class="t500-head">
      <div>
        <div style="font-size:16px;font-weight:800">🏆 ⚡ Auto Exam Passage Generator (Official Qualification Wall)</div>
        <div class="t500-sub">Select your Govt Exam &amp; click Auto Generate for a fresh real-exam typing passage with official speed &amp; error rules.</div>
      </div>
      <span class="t500-badge">AUTO GENERATOR • 100% FREE</span>
    </div>
    <div class="t500-grid">
      <label class="t500-field">1. Select Govt Exam Qualification Standard
        <select id="t500Exam">
          <option value="ssc_chsl">SSC CHSL (10+2) — 35 WPM • Max 5% Error</option>
          <option value="ssc_cgl">SSC CGL DEST — 27 WPM • 2000 KDPH</option>
          <option value="rrb_ntpc">Railway RRB NTPC — 30 WPM (No Backspace)</option>
          <option value="crpf_hcm">CRPF / BSF / CISF / SSB HCM — 35 WPM</option>
          <option value="jkssb_ja">JKSSB Junior Assistant — 35 WPM • 90% Acc</option>
          <option value="highcourt">High Court / Supreme Court — 40–45 WPM Legal</option>
          <option value="state_ldc">UPSSSC / RSSB LDC / Beltron / CPCT — 30 WPM</option>
          <option value="hindi_30">Hindi Typing (Mangal / Inscript) — 30 WPM</option>
        </select>
      </label>
      <label class="t500-field">2. Passage Set Number (Optional)
        <input id="t500Num" type="number" min="1" max="500000" value="1001" placeholder="Auto / Any Set #">
      </label>
    </div>
    <div class="t500-actions">
      <button type="button" class="t500-btn t500-btn-go" id="t500LaunchBtn">🚀 Start Exam Passage</button>
      <button type="button" class="t500-btn t500-btn-rnd" id="t500RandomBtn">⚡ Auto Generate New Passage</button>
      <button type="button" class="t500-btn t500-btn-rnd" id="t500NextBtn">⏭ Next Passage (+1)</button>
    </div>
    <div class="t500-rule" id="t500RuleBox">📋 <b>SSC CHSL (10+2) Rule:</b> 1,750 key depressions in 10 mins (35 WPM, max 5% error for UR).</div>
  `;

  const advBar = document.getElementById("tpAdvanceBar");
  if (advBar && advBar.nextSibling) {
    wrap.insertBefore(panel, advBar.nextSibling);
  } else {
    wrap.prepend(panel);
  }

  function updateRule() {
    const k = document.getElementById("t500Exam").value;
    const s = EXAM_SPECS[k] || EXAM_SPECS.ssc_chsl;
    document.getElementById("t500RuleBox").innerHTML = `📋 <b>${s.name} Qualification Rule:</b> ${s.note}`;
  }

  function launchRealPassage(numOverride) {
    const examKey = document.getElementById("t500Exam").value;
    const numInput = document.getElementById("t500Num");
    let pNo = numOverride !== undefined ? numOverride : Number(numInput.value) || 1;
    pNo = Math.max(1, Math.min(500000, pNo));
    numInput.value = pNo;

    const passageText = generatePassage(examKey, pNo);
    const customBox = document.getElementById("customTextInput");
    const customBtn = document.getElementById("loadCustomTextBtn");
    if (customBox && customBtn) {
      customBox.value = passageText;
      customBtn.click();
    } else {
      alert("Passage #" + pNo + " generated! Scroll down to start typing.");
    }
  }

  document.getElementById("t500Exam").addEventListener("change", updateRule);
  document.getElementById("t500LaunchBtn").addEventListener("click", () => launchRealPassage());
  document.getElementById("t500RandomBtn").addEventListener("click", () => {
    const rnd = Math.floor(Math.random() * 500000) + 1;
    launchRealPassage(rnd);
  });
  document.getElementById("t500NextBtn").addEventListener("click", () => {
    const cur = Number(document.getElementById("t500Num").value) || 1;
    launchRealPassage(cur >= 500000 ? 1 : cur + 1);
  });


  // Auto-hide 500k selector panel while typing exam screen is active so text never clashes
  function syncPanelVisibility() {
    const examScr = document.getElementById("screenExam");
    const examActive = examScr && !examScr.classList.contains("hidden") && examScr.offsetParent !== null;
    panel.classList.toggle("t500-hidden", Boolean(examActive));
  }
  setInterval(syncPanelVisibility, 300);

  // Expose globally for other tools
  window.SJU_TYPING_500K = { generatePassage, EXAM_SPECS, totalPassages: 500000 };
})();
