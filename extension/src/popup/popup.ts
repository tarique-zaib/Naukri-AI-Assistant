import { Job } from "../models/Job";
import { ScoreService } from "../services/ScoreService";
const selectedJobs: Job[] = [];
window.addEventListener("DOMContentLoaded", async () => {

    const applySelected =
    document.getElementById(
        "applySelected"
    ) as HTMLButtonElement;

    applySelected.addEventListener("click", () => {

    chrome.runtime.sendMessage({

        type: "START_APPLY",

        jobs: selectedJobs

    });

});
const openSelected =
    document.getElementById(
        "openSelected"
    ) as HTMLButtonElement;

openSelected.addEventListener(
    "click",
    () => {

        selectedJobs.forEach(job => {

            chrome.tabs.create({

                url: job.url,
                active: false

            });

        });

    }
);

    const button =
        document.getElementById("scanBtn") as HTMLButtonElement;

    const status =
        document.getElementById("status")!;

    const jobsDiv =
        document.getElementById("jobs")!;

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
            response => {

                if (chrome.runtime.lastError) {

                    status.textContent =
                        chrome.runtime.lastError.message!;

                    return;

                }

                jobsDiv.innerHTML = "";
                selectedJobs.length = 0;

              (
                  document.getElementById("selectedCount")!
              ).textContent = "Selected : 0";

                status.textContent =
                    `${response.jobs.length} jobs found`;
                (response.jobs as Job[]).sort(
    (a,b)=>
        ScoreService.calculate(b)-ScoreService.calculate(a)
);

                (response.jobs as Job[]).forEach(job=>{
    job.score = ScoreService.calculate(job);
    const score = job.score;
    
    let color = "#d32f2f";

if (job.score! >= 90)
    color = "#2e7d32";

else if (job.score! >= 75)
    color = "#1976d2";

else if (job.score! >= 60)
    color = "#f9a825";

else
    color = "#d32f2f";
                    const div =
                        document.createElement("div");
                        div.style.borderLeft =
    `6px solid ${color}`;

                    div.className = "job";

                    div.innerHTML = `
<div style="
font-size:20px;
font-weight:bold;
color:${color};
margin-bottom:6px;">

⭐ ${score}%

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
${job.skills.map((s:string)=>`<span style="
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
                    const checkbox =
    div.querySelector(".jobCheck") as HTMLInputElement;

checkbox.addEventListener("change", () => {

    job.selected = checkbox.checked;

    if (checkbox.checked) {

        if (!selectedJobs.includes(job)) {

            selectedJobs.push(job);

        }

    }
    else {

        const index =
            selectedJobs.indexOf(job);

        if (index >= 0)
            selectedJobs.splice(index,1);

    }

    (
        document.getElementById(
            "selectedCount"
        )!
    ).textContent =
        `Selected : ${selectedJobs.length}`;

});
                    const openButton = div.querySelector(".openBtn") as HTMLButtonElement;

openButton.addEventListener("click", () => {
    chrome.tabs.create({
        url: job.url
    });
});

                });

            });

    });

});