// src/parsers/NaukriParser.ts
var NaukriParser = class {
  parse() {
    const jobs = [];
    document.querySelectorAll(".cust-job-tuple").forEach((card) => {
      const t = card.querySelector("a.title");
      if (!t) return;
      jobs.push({ id: t.href.match(/-(\d+)$/)?.[1] ?? crypto.randomUUID(), title: t.textContent?.trim() ?? "", company: card.querySelector(".comp-name")?.textContent?.trim() ?? "", experience: card.querySelector(".expwdth")?.textContent?.trim() ?? "", location: card.querySelector(".locWdth")?.textContent?.trim() ?? "", salary: "", description: card.querySelector(".job-desc")?.textContent?.trim() ?? "", skills: Array.from(card.querySelectorAll(".tag-li")).map((x) => x.textContent?.trim() ?? "").filter(Boolean), posted: card.querySelector(".job-post-day")?.textContent?.trim() ?? "", url: t.href });
    });
    return jobs;
  }
};

// src/content/index.ts
chrome.runtime.onMessage.addListener((m, _, send) => {
  if (m.type !== "SCAN_JOBS") return;
  send({ success: true, jobs: new NaukriParser().parse() });
  return true;
});
//# sourceMappingURL=content.js.map
