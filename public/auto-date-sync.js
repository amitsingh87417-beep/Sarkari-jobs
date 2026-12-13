(function () {
  function getISTDateParts() {
    const now = new Date();
    const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const day = String(ist.getDate()).padStart(2, "0");
    const monthsUpper = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const monthsTitle = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const mIdx = ist.getMonth();
    const year = ist.getFullYear();
    return {
      upper: `${day} ${monthsUpper[mIdx]} ${year}`,
      short: `${day} ${monthsTitle[mIdx]}`,
      iso: `${year}-${String(mIdx + 1).padStart(2, "0")}-${day}`
    };
  }

  function updateDatesOnPage() {
    const d = getISTDateParts();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (/LIVE SYNC:\s*\d{1,2}\s+[A-Z]{3}\s+\d{4}/i.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(/LIVE SYNC:\s*\d{1,2}\s+[A-Z]{3}\s+\d{4}/gi, `LIVE SYNC: ${d.upper}`);
      }
      if (/\d{1,2}\s+[A-Za-z]{3}\s+Current Affairs/i.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(/\d{1,2}\s+[A-Za-z]{3}\s+Current Affairs/gi, `${d.short} Current Affairs`);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateDatesOnPage);
  } else {
    updateDatesOnPage();
  }
})();
