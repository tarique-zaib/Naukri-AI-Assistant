import { Job } from "../models/Job";
// type Job = {
//     title: string;
//     company: string;
//     experience: string;
//     location: string;
//     salary: string;
//     posted: string;
//     skills: string[];
//     url: string;
// };

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
if (request.type === "CLICK_APPLY_BUTTON") {

    const selectors = [
        "button.styles_apply-button__",
        "button[data-testid='apply-button']",
        "button.apply-button",
        "button"
    ];

    for (const selector of selectors) {

        const buttons = document.querySelectorAll(selector);

        for (const button of buttons) {

            const text =
                button.textContent?.trim().toLowerCase();

            if (
                text === "apply" ||
                text === "apply now"
            ) {

                (button as HTMLButtonElement).click();

                sendResponse({
                    success: true
                });

                return true;

            }

        }

    }

    sendResponse({
        success: false
    });

    return true;

}
if (request.type === "FIND_APPLY_BUTTON") {

    const selectors = [
        "button.styles_apply-button__",
        "button[data-testid='apply-button']",
        "button.apply-button",
        "button"
    ];

    for (const selector of selectors) {

        const buttons = document.querySelectorAll(selector);

        for (const btn of buttons) {

            const text = btn.textContent?.trim().toLowerCase();

            if (
                text === "apply" ||
                text === "apply now"
            ) {

                sendResponse({
                    success: true,
                    text,
                    found: true
                });

                return true;
            }

        }

    }

    sendResponse({
        success: false,
        found: false
    });

    return true;
}
    if (request.type !== "SCAN_JOBS") {
        return;
    }

    const jobs: Job[] = [];

    document.querySelectorAll(".cust-job-tuple").forEach(card => {

        const title =
            card.querySelector(".title")?.textContent?.trim() ?? "";

        const company =
            card.querySelector(".comp-name")?.textContent?.trim() ?? "";

        const experience =
            card.querySelector(".expwdth")?.textContent?.trim() ?? "";

        const location =
            card.querySelector(".locWdth")?.textContent?.trim() ?? "";

        const salary =
            card.querySelector(".sal")?.textContent?.trim() ?? "";

        const posted =
            card.querySelector(".job-post-day")?.textContent?.trim() ?? "";

        const url =
            (card.querySelector(".title") as HTMLAnchorElement)?.href ?? "";

        const skills = Array.from(
            card.querySelectorAll(".tag-li")
        ).map(x => x.textContent?.trim() ?? "");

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
    (job, index, self) =>
        index === self.findIndex(j => j.url === job.url)
);

sendResponse({
    success: true,
    jobs: uniqueJobs
});

return true;
});