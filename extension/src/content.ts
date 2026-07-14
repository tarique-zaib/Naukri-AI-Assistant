console.log("Naukri Assistant Loaded");
chrome.runtime.onMessage.addListener((message) => {

    if(message.action==="SCAN"){

        console.log("Scanning page...");

    }

});