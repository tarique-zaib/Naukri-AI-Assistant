// src/services/ScoreService.ts
var ScoreService = class {
  static calculate(job) {
    let score = 0;
    const text = (job.title + " " + job.skills.join(" ")).toLowerCase();
    const add = (keyword, points) => {
      if (text.includes(keyword.toLowerCase()))
        score += points;
    };
    add(".net", 20);
    add(".net core", 20);
    add("asp.net", 18);
    add("c#", 15);
    add("azure", 20);
    add("microservices", 18);
    add("sql", 12);
    add("web api", 10);
    add("react", 8);
    add("angular", 8);
    add("blazor", 8);
    add("technical lead", 20);
    add("lead", 15);
    add("architect", 20);
    add("solution architect", 25);
    const exp = parseInt(job.experience);
    if (!isNaN(exp)) {
      if (exp >= 15)
        score += 20;
      else if (exp >= 12)
        score += 15;
      else if (exp >= 10)
        score += 10;
    }
    const location = job.location.toLowerCase();
    if (location.includes("noida") || location.includes("gurgaon") || location.includes("gurugram") || location.includes("delhi")) {
      score += 15;
    }
    if (location.includes("remote")) {
      score += 20;
    }
    return Math.min(score, 100);
  }
};

// src/popup/popup.ts
var selectedJobs = [];
window.addEventListener("DOMContentLoaded", async () => {
  const applySelected = document.getElementById(
    "applySelected"
  );
  applySelected.addEventListener("click", () => {
    chrome.runtime.sendMessage({
      type: "START_APPLY",
      jobs: selectedJobs
    });
  });
  const openSelected = document.getElementById(
    "openSelected"
  );
  openSelected.addEventListener(
    "click",
    () => {
      selectedJobs.forEach((job) => {
        chrome.tabs.create({
          url: job.url,
          active: false
        });
      });
    }
  );
  const button = document.getElementById("scanBtn");
  const status = document.getElementById("status");
  const jobsDiv = document.getElementById("jobs");
  button.addEventListener("click", async () => {
    status.textContent = "Scanning...";
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });
    if (!tab.id) {
      status.textContent = "No active tab.";
      return;
    }
    chrome.tabs.sendMessage(
      tab.id,
      {
        type: "SCAN_JOBS"
      },
      (response) => {
        if (chrome.runtime.lastError) {
          status.textContent = chrome.runtime.lastError.message;
          return;
        }
        jobsDiv.innerHTML = "";
        selectedJobs.length = 0;
        document.getElementById("selectedCount").textContent = "Selected : 0";
        status.textContent = `${response.jobs.length} jobs found`;
        response.jobs.sort(
          (a, b) => ScoreService.calculate(b) - ScoreService.calculate(a)
        );
        response.jobs.forEach((job) => {
          job.score = ScoreService.calculate(job);
          const score = job.score;
          let color = "#d32f2f";
          if (job.score >= 90)
            color = "#2e7d32";
          else if (job.score >= 75)
            color = "#1976d2";
          else if (job.score >= 60)
            color = "#f9a825";
          else
            color = "#d32f2f";
          const div = document.createElement("div");
          div.style.borderLeft = `6px solid ${color}`;
          div.className = "job";
          div.innerHTML = `
<div style="
font-size:20px;
font-weight:bold;
color:${color};
margin-bottom:6px;">

\u2B50 ${score}%

</div>


<div style="margin-bottom:8px;">

<label>

<input
type="checkbox"
class="jobCheck">

<b>${job.title}</b>

</label>

</div>

<div><b>Company:</b> ${job.company}</div>

<div><b>Experience:</b> ${job.experience}</div>

<div><b>Location:</b> ${job.location}</div>

<div><b>Salary:</b> ${job.salary || "Not disclosed"}</div>

<div><b>Posted:</b> ${job.posted}</div>

<div style="margin-top:6px;">
${job.skills.map((s) => `<span style="
display:inline-block;
padding:3px 6px;
margin:2px;
background:#e8f0fe;
border-radius:4px;
font-size:11px;">${s}</span>`).join("")}
</div>

<p style="margin-top:10px;">
<button class="openBtn"
data-url="${job.url}">
Open Job
</button>
</p>
`;
          jobsDiv.appendChild(div);
          const checkbox = div.querySelector(".jobCheck");
          checkbox.addEventListener("change", () => {
            job.selected = checkbox.checked;
            if (checkbox.checked) {
              if (!selectedJobs.includes(job)) {
                selectedJobs.push(job);
              }
            } else {
              const index = selectedJobs.indexOf(job);
              if (index >= 0)
                selectedJobs.splice(index, 1);
            }
            document.getElementById(
              "selectedCount"
            ).textContent = `Selected : ${selectedJobs.length}`;
          });
          const openButton = div.querySelector(".openBtn");
          openButton.addEventListener("click", () => {
            chrome.tabs.create({
              url: job.url
            });
          });
        });
      }
    );
  });
});
//# sourceMappingURL=popup.js.map
