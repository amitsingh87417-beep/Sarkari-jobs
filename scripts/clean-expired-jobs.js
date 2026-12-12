const fs = require("fs");
const path = require("path");

const jobsPath = path.join(__dirname, "..", "data", "jobs.json");
const raw = JSON.parse(fs.readFileSync(jobsPath, "utf8"));
const list = Array.isArray(raw) ? raw : raw.jobs;

const today = new Date();
today.setHours(0, 0, 0, 0);

const active = list.filter((job) => {
  if (!job.lastDate || /active|live|declared|out|open|ongoing|see|check|district|always|correction|exam|rally/i.test(job.lastDate)) {
    return true;
  }
  const d = new Date(job.lastDate);
  if (isNaN(d.getTime())) return true;
  return d >= today;
});

const removed = list.length - active.length;
if (Array.isArray(raw)) {
  fs.writeFileSync(jobsPath, JSON.stringify(active, null, 2), "utf8");
} else {
  raw.jobs = active;
  raw.updatedAt = new Date().toISOString();
  fs.writeFileSync(jobsPath, JSON.stringify(raw, null, 2), "utf8");
}
console.log(`Auto-clean complete: removed ${removed} expired jobs. Active records: ${active.length}`);
