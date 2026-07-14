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

                response.jobs.forEach((job: any) => {

                    const div =
                        document.createElement("div");

                    div.className = "job";

                    div.innerHTML = `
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