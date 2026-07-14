// src/content/index.ts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type !== "SCAN_JOBS") {
    return;
  }
  const jobs = [];
  document.querySelectorAll(".cust-job-tuple").forEach((card) => {
    const title = card.querySelector(".title")?.textContent?.trim() ?? "";
    const company = card.querySelector(".comp-name")?.textContent?.trim() ?? "";
    const experience = card.querySelector(".expwdth")?.textContent?.trim() ?? "";
    const location = card.querySelector(".locWdth")?.textContent?.trim() ?? "";
    const salary = card.querySelector(".sal")?.textContent?.trim() ?? "";
    const posted = card.querySelector(".job-post-day")?.textContent?.trim() ?? "";
    const url = card.querySelector(".title")?.href ?? "";
    const skills = Array.from(
      card.querySelectorAll(".tag-li")
    ).map((x) => x.textContent?.trim() ?? "");
    jobs.push({
      title,
      company,
      experience,
      location,
      salary,
      posted,
      skills,
      url
    });
  });
  const uniqueJobs = jobs.filter(
    (job, index, self) => index === self.findIndex((j) => j.url === job.url)
  );
  sendResponse({
    success: true,
    jobs: uniqueJobs
  });
  return true;
});
//# sourceMappingURL=content.js.map
