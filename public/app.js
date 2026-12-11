const $ = (s) => document.querySelector(s);
let allJobs = [], activeChip = "", savedOnly = false;
const SAVED_KEY = "sju_saved_jobs_v1";

let closingWeekOnly = false;

function parseLastDateMs(str) {
  if (!str) return NaN;
  const s = String(str).trim();
  if (/today/i.test(s)) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  }
  const m = s.match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(20\d\d)/i);
  if (m) return Date.parse(`${m[1]} ${m[2].slice(0, 3)} ${m[3]}`);
  const m2 = s.match(/(20\d\d)-(\d{2})-(\d{2})/);
  if (m2) return Date.parse(`${m2[1]}-${m2[2]}-${m2[3]}`);
  return NaN;
}

function daysUntilLastDate(j) {
  const ms = parseLastDateMs(j.lastDate);
  if (!Number.isFinite(ms)) return Infinity;
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((ms - todayStart) / 86400000);
}

function isClosingThisWeek(j) {
  const d = daysUntilLastDate(j);
  return d >= 0 && d <= 7;
}

function matchesQualification(qual, qualHay) {
  if (!qual) return true;
  const map = {
    "8th": /\b8th\b|eighth|middle/i,
    "10th": /\b10th\b|matric|sslc|high school/i,
    "12th": /\b12th\b|10\+2|intermediate|higher secondary/i,
    "iti": /\biti\b|ncvt|scvt|trade|apprentice/i,
    "diploma": /diploma|polytechnic/i,
    "graduate": /graduat|bachelor|degree|b\.a\b|b\.sc|b\.com|b\.e\b|b\.tech|mbbs|llb|any degree/i,
    "btech": /b\.tech|b\.e\b|engineering|engineer|je\b|ae\b/i,
    "pg": /post\s*grad|m\.sc|m\.a\b|m\.com|mba|mca|m\.tech|\bpg\b|master/i,
    "b.ed": /b\.ed|d\.el\.ed|btc|tet\b|ctet|uptet|teacher|teaching|pgt|tgt|prt/i,
    "medical": /medical|nursing|gnm|anm|mbbs|bds|mlt|pharma|aiims|staff nurse|paramedical/i,
    "llb": /\bllb\b|\blaw\b|judicial|judge|pcs-j|advocate|legal/i
  };
  return map[qual] ? map[qual].test(qualHay) : qualHay.includes(qual);
}

function matchesExamName(examKey, hay) {
  if (!examKey) return true;
  const map = {
    "army gd": /army|agniveer|indian army/i,
    "ssc gd": /ssc\s*gd|constable\s*gd/i,
    "ssc chsl": /chsl|10\+2\s*level/i,
    "ssc cgl": /\bcgl\b/i,
    "ssc mts": /\bmts\b|multi[-\s]*tasking|havaldar/i,
    "ssc cpo": /\bcpo\b|capf/i,
    "stenographer": /steno/i,
    "rrb ntpc": /\bntpc\b/i,
    "group d": /group\s*d|level[-\s]*1/i,
    "alp": /\balp\b|technician|loco\s*pilot/i,
    "apprentice": /apprentice/i,
    "jkssb": /jkssb|jammu\s*&?\s*kashmir/i,
    "jk police": /j&k\s*police|jk\s*police|jammu.*police/i,
    "afcat": /afcat|air\s*force|iaf\b|agniveervayu/i,
    "navy": /\bnavy\b|ssr\b|mr\b/i,
    "paramilitary": /bsf\b|crpf\b|cisf\b|itbp\b|ssb\b|assam\s*rifles/i,
    "sbi": /\bsbi\b|state\s*bank/i,
    "ibps": /\bibps\b/i,
    "rbi": /\brbi\b|nabard|sidbi|exim|union\s*bank|bank/i,
    "ctet": /ctet|uptet|super\s*tet|\btet\b/i,
    "ugc net": /ugc\s*net|csir\s*net|lecturer|pgt|tgt|set\b/i,
    "upsc": /\bupsc\b|\bnda\b|\bcds\b|ias\b|capf/i,
    "upsssc": /upsssc|uppsc/i,
    "bpsc": /\bbpsc\b|\bbssc\b|bihar/i,
    "rpsc": /\brpsc\b|\brssb\b|rajasthan/i,
    "dsssb": /dsssb|delhi\s*police/i,
    "uksssc": /uksssc|uttarakhand/i,
    "judiciary": /pcs-j|civil\s*judge|high\s*court|ro\s*\/\s*aro|judiciar/i,
    "je": /junior\s*engineer|\bje\b|\bae\b|assistant\s*engineer/i,
    "medical": /aiims|nursing|medical|doctor|pharma|health/i
  };
  return map[examKey] ? map[examKey].test(hay) : hay.includes(examKey);
}


const saved = () => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
};

if ($("#year")) $("#year").textContent = new Date().getFullYear();

$("#menuBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  const tb = document.querySelector(".topbar");
  const open = tb?.classList.toggle("nav-open");
  $("#menuBtn")?.setAttribute("aria-expanded", open ? "true" : "false");
});

document.querySelectorAll(".topbar nav a").forEach((a) => {
  a.addEventListener("click", () => {
    document.querySelector(".topbar")?.classList.remove("nav-open");
    $("#menuBtn")?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (e) => {
  const tb = document.querySelector(".topbar");
  if (tb && tb.classList.contains("nav-open") && !tb.contains(e.target)) {
    tb.classList.remove("nav-open");
    $("#menuBtn")?.setAttribute("aria-expanded", "false");
  }
});

function formatUpdatedDate(val) {
  if (!val) return "Recently updated";
  const dt = new Date(val);
  return Number.isNaN(dt.getTime()) ? String(val) : dt.toLocaleString();
}

async function fetchJobsPayload() {
  try {
    const r = await fetch("/api/jobs", { cache: "no-store" });
    if (r.ok) return await r.json();
  } catch {}

  const fallback = await fetch("./data/jobs.json", { cache: "no-store" });
  if (!fallback.ok) throw new Error("Failed to load jobs");
  return await fallback.json();
}

async function loadJobs() {
  try {
    const d = await fetchJobsPayload();
    allJobs = Array.isArray(d.jobs) ? d.jobs : Array.isArray(d) ? d : [];

    if ($("#updatedAt")) {
      $("#updatedAt").textContent = "Data checked: " + formatUpdatedDate(d.updatedAt);
    }
    if ($("#heroCount")) {
      $("#heroCount").textContent = String(allJobs.length);
    }
    if ($("#statJobs")) {
      $("#statJobs").textContent = String(allJobs.filter((x) => x.type === "Job").length);
    }
    render();
  } catch {
    if ($("#jobGrid")) {
      $("#jobGrid").innerHTML = '<div class="loading">Could not load updates. Please refresh the page.</div>';
    }
  }
}

function render() {
  const q = ($("#searchInput")?.value || "").toLowerCase().trim();
  const type = activeChip || ($("#typeFilter")?.value || "");
  const region = $("#regionFilter")?.value || "";
  const cat = $("#categoryFilter")?.value || "";
  const examName = ($("#examFilter")?.value || "").toLowerCase().trim();
  const qual = ($("#qualFilter")?.value || "").toLowerCase().trim();
  const sortMode = $("#sortFilter")?.value || "new";
  const wantClosingWeek = closingWeekOnly || sortMode === "closing-week";
  const keep = saved();
  const normRegion = (v) => String(v || "").toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
  const selRegionNorm = normRegion(region);

  let list = allJobs.filter((j) => {
    const hay = [
      j.title, j.organization, j.category, j.description,
      j.qualification, j.ageLimit, j.type, j.region, j.lastDate, j.location, j.postCount
    ].join(" ").toLowerCase();

    const jobRegionNorm = normRegion(j.region || "All India");
    const regionOk = !selRegionNorm || jobRegionNorm === selRegionNorm || (selRegionNorm === "india" && jobRegionNorm === "all india");
    const qualHay = [j.qualification, j.title, j.description, j.category].join(" ").toLowerCase();
    const qualOk = matchesQualification(qual, qualHay);
    const examOk = matchesExamName(examName, hay);
    const typeOk = !type || j.type === type || (type === "Job" && j.type === "Latest Job");
    const closingOk = !wantClosingWeek || isClosingThisWeek(j);
    return (
      (!q || hay.includes(q)) &&
      typeOk &&
      regionOk &&
      (!cat || j.category === cat) &&
      examOk &&
      qualOk &&
      closingOk &&
      (!savedOnly || keep.includes(j.id))
    );
  });

  if (sortMode === "date" || wantClosingWeek) {
    list = [...list].sort((a, b) => {
      const da = parseLastDateMs(a.lastDate);
      const db = parseLastDateMs(b.lastDate);
      return (Number.isFinite(da) ? da : Infinity) - (Number.isFinite(db) ? db : Infinity);
    });
  }

  if ($("#resultCount")) {
    $("#resultCount").textContent = `Showing ${list.length} update${list.length === 1 ? "" : "s"}`;
  }
  $("#jobGrid")?.classList.toggle("hidden", !list.length);
  $("#emptyState")?.classList.toggle("hidden", !!list.length);

  if ($("#jobGrid")) {
    $("#jobGrid").innerHTML = list.map((j) => {
      const cls = j.type === "Result" ? "result" : j.type === "Admit Card" ? "admit" : "";
      const isSaved = keep.includes(j.id);
      const applyHref = safeUrl(j.applyUrl || j.officialUrl);
      const notifHref = safeUrl(j.officialUrl);

      return `
        <article class="job-card">
          <div class="card-top">
            <span class="tag ${cls}">${esc(j.type || "Job")}</span>
            <span class="region">${isClosingThisWeek(j) ? "🔥 Closing This Week · " : ""}${esc(j.region || "All India")}</span>
          </div>
          <h3><a class="job-title-link" href="/job.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3>
          <div class="org">${esc(j.organization || "")} · ${esc(j.category || "")}</div>
          <p class="job-desc">${esc(j.description || "Check the official notice for full details.")}</p>
          <div class="card-meta">
            <div>Qualification<b>${esc(j.qualification || "See notice")}</b></div>
            <div>Vacancies<b>${esc(j.vacancies || "See notice")}</b></div>
            <div>Last date<b>${esc(j.lastDate || "See notice")}</b></div>
            <div>Exam date<b>${esc(j.examDate || "See notice")}</b></div>
          </div>
          <div class="extra-meta">
            ${j.notificationNo ? `<span>Notification: ${esc(j.notificationNo)}</span>` : ""}
            ${j.ageLimit ? `<span>Age: ${esc(j.ageLimit)}</span>` : ""}
            ${j.applicationFee ? `<span>Fee: ${esc(j.applicationFee)}</span>` : ""}
          </div>
          <div class="card-bottom">
            <button type="button" class="save-job" data-save="${esc(j.id)}" aria-label="${isSaved ? "Remove saved job" : "Save job"}">${isSaved ? "♥ Saved" : "♡ Save"}</button>
            <small>Verify details on official site</small>
            <a class="apply-link" href="/job.html?id=${encodeURIComponent(j.id)}">Full details →</a>
            <a class="apply-link" href="${notifHref}" target="_blank" rel="noopener noreferrer">Notification ↗</a>
            ${applyHref !== "#" ? `<a class="apply-link" href="${applyHref}" target="_blank" rel="noopener noreferrer">Apply online ↗</a>` : ""}
          </div>
        </article>
      `;
    }).join("");

    document.querySelectorAll("[data-save]").forEach((b) => {
      b.addEventListener("click", () => toggleSaved(b.dataset.save));
    });
  }
}

function toggleSaved(id) {
  let a = saved();
  a = a.includes(id) ? a.filter((x) => x !== id) : [...a, id];
  localStorage.setItem(SAVED_KEY, JSON.stringify(a));
  render();
}

function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function safeUrl(v) {
  try {
    const u = new URL(v);
    return ["http:", "https:"].includes(u.protocol) ? esc(u.href) : "#";
  } catch {
    return "#";
  }
}

["searchInput", "typeFilter", "regionFilter", "categoryFilter", "examFilter", "qualFilter", "sortFilter"].forEach((id) => {
  $("#" + id)?.addEventListener(id === "searchInput" ? "input" : "change", () => {
    activeChip = "";
    savedOnly = false;
    $("#savedOnlyBtn")?.classList.remove("active");
    document.querySelectorAll(".chip[data-chip]").forEach((x) => x.classList.toggle("active", x.dataset.chip === ""));
    render();
  });
});

document.querySelectorAll(".chip[data-chip]").forEach((b) => {
  b.addEventListener("click", () => {
    activeChip = b.dataset.chip;
    if ($("#typeFilter")) $("#typeFilter").value = "";
    savedOnly = false;
    $("#savedOnlyBtn")?.classList.remove("active");
    document.querySelectorAll(".chip[data-chip]").forEach((x) => x.classList.toggle("active", x === b));
    render();
  });
});

$("#closingWeekBtn")?.addEventListener("click", () => {
  closingWeekOnly = !closingWeekOnly;
  $("#closingWeekBtn")?.classList.toggle("active", closingWeekOnly);
  render();
});

$("#savedOnlyBtn")?.addEventListener("click", () => {
  savedOnly = !savedOnly;
  $("#savedOnlyBtn")?.classList.toggle("active", savedOnly);
  render();
});

$("#resetBtn")?.addEventListener("click", () => {
  if ($("#searchInput")) $("#searchInput").value = "";
  ["typeFilter", "regionFilter", "categoryFilter", "examFilter", "qualFilter"].forEach((x) => {
    if ($("#" + x)) $("#" + x).value = "";
  });
  activeChip = "";
  savedOnly = false;
  closingWeekOnly = false;
  if ($("#sortFilter")) $("#sortFilter").value = "new";
  $("#savedOnlyBtn")?.classList.remove("active");
  $("#closingWeekBtn")?.classList.remove("active");
  document.querySelectorAll(".chip[data-chip]").forEach((x) => x.classList.toggle("active", !x.dataset.chip));
  render();
});

document.querySelectorAll(".category[data-category]").forEach((b) => {
  b.addEventListener("click", () => {
    if ($("#categoryFilter")) $("#categoryFilter").value = b.dataset.category;
    document.querySelector("#latest")?.scrollIntoView({ behavior: "smooth" });
    render();
  });
});

document.querySelectorAll("[data-query]").forEach((b) => {
  b.addEventListener("click", () => {
    if ($("#searchInput")) $("#searchInput").value = b.dataset.query;
    document.querySelector("#latest")?.scrollIntoView({ behavior: "smooth" });
    render();
  });
});

const params = new URLSearchParams(location.search);
if (params.get("q") && $("#searchInput")) {
  $("#searchInput").value = params.get("q");
}

loadJobs();

fetch("/api/automation/status")
  .then((r) => r.json())
  .then((s) => {
    const el = document.querySelector("#automationNotice");
    if (!el) return;
    el.textContent = s.enabled
      ? "Daily official feed monitor is configured. New discoveries are sent to the admin review queue before publishing."
      : "Daily automatic job discovery is not configured yet. Add verified official RSS/Atom feed URLs to OFFICIAL_RSS_FEEDS in Render. Student daily question and mock tests remain available.";
  })
  .catch(() => {});
