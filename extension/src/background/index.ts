chrome.runtime.onInstalled.addListener(() => {
    console.log("Naukri AI Assistant Started");
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.type !== "START_APPLY")
        return;

    startApply(request.jobs);

    sendResponse({
        success: true
    });

    return true;

});

async function startApply(jobs: any[]) {

    for (const job of jobs) {

        console.log("Opening", job.title);

        const tab = await chrome.tabs.create({
            url: job.url,
            active: true
        });

        await waitForComplete(tab.id!);

        const response = await chrome.tabs.sendMessage(tab.id!, {
        type: "FIND_APPLY_BUTTON"
    });

        console.log(response);
    }

}

function sleep(ms: number) {

    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );

}

function waitForComplete(tabId: number) {

    return new Promise<void>(resolve => {

        function listener(
            id: number,
            info: chrome.tabs.TabChangeInfo
        ) {

            if (
                id === tabId &&
                info.status === "complete"
            ) {

                chrome.tabs.onUpdated.removeListener(listener);

                resolve();

            }

        }

        chrome.tabs.onUpdated.addListener(listener);

    });

}