chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'get_content') {
        const bodyText = document.body.innerText;
        sendResponse({ content: bodyText });
    }
});