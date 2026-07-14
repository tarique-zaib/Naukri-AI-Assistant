import { Job } from "../models/Job";
import { ScoreService } from "../services/ScoreService";
window.addEventListener("DOMContentLoaded", async () => {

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
                        job.score = ScoreService.calculate(job);

                    div.className = "job";

                    div.innerHTML = `
<div style="
font-size:20px;
font-weight:bold;
color:{color};
margin-bottom:6px;">

⭐ ${score}%

</div>


<h3>${job.title}</h3>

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