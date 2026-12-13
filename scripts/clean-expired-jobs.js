const fs = require("fs");
const path = require("path");

const jobsPath = path.join(__dirname, "..", "data", "jobs.json");
const raw = JSON.parse(fs.readFileSync(jobsPath, "utf8"));
const list = Array.isArray(raw) ? raw : (raw.jobs || []);

const today = new Date();
today.setHours(0, 0, 0, 0);

const active = list.filter((job) => {
  const dateStr = job.lastDate || job.last_date || job.expiryDate;
  if (!dateStr || /active|live|declared|out|open|ongoing|see|check|district|always|correction|exam|rally|soon|notify/i.test(dateStr)) {
    return true;
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return true;
  return d >= today;
});

const removed = list.length - active.length;
const output = Array.isArray(raw) ? active : { ...raw, jobs: active };

fs.writeFileSync(jobsPath, JSON.stringify(output, null, 2), "utf8");
console.log(`Cleaned ${removed} expired jobs. Active jobs remaining: ${active.length}`);
