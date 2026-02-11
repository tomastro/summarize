const { marked } = require('marked');

document.addEventListener('DOMContentLoaded', function () {
    const summarizeBtn = document.getElementById('summarize-btn');
    const clearBtn = document.getElementById('clear-btn');
    const copyBtn = document.getElementById('copy-btn');
    const summaryContainer = document.getElementById('summary-container');
    const summaryDiv = document.getElementById('summary');
    const loadingDiv = document.getElementById('loading');

    // Load saved summary
    chrome.storage.local.get(['summary'], function (result) {
        if (result.summary) {
            displaySummary(result.summary);
        }
    });

    function displaySummary(markdownText) {
        summaryDiv.innerHTML = marked.parse(markdownText);
        summaryContainer.style.display = 'block';
        loadingDiv.style.display = 'none';
        summarizeBtn.style.display = 'none'; // Hide summarize button when showing result
    }

    function clearSummary() {
        chrome.storage.local.remove(['summary'], function () {
            summaryDiv.innerHTML = '';
            summaryContainer.style.display = 'none';
            summarizeBtn.style.display = 'block';
            summarizeBtn.disabled = false;
            summarizeBtn.innerText = 'Summarize Page';
        });
    }

    summarizeBtn.addEventListener('click', function () {
        summarizeBtn.disabled = true;
        summarizeBtn.innerText = 'Summarizing...';
        loadingDiv.style.display = 'block';
        summaryContainer.style.display = 'none';

        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            if (!tabs[0]) {
                loadingDiv.innerText = 'No active tab found.';
                summarizeBtn.disabled = false;
                return;
            }

            chrome.tabs.sendMessage(tabs[0].id, { action: 'get_content' }, function (response) {
                if (chrome.runtime.lastError) {
                    loadingDiv.innerText = 'Error: ' + chrome.runtime.lastError.message + '. Reload page?';
                    summarizeBtn.disabled = false;
                    summarizeBtn.innerText = 'Summarize Page';
                    return;
                }

                if (response && response.content) {
                    chrome.runtime.sendMessage({ action: 'summarize_content', content: response.content }, function (apiResponse) {
                        if (chrome.runtime.lastError) {
                            loadingDiv.innerText = 'API Error: ' + chrome.runtime.lastError.message;
                        } else if (apiResponse && apiResponse.summary) {
                            const summaryText = apiResponse.summary;
                            chrome.storage.local.set({ summary: summaryText });
                            displaySummary(summaryText);
                        } else if (apiResponse && apiResponse.error) {
                            loadingDiv.innerText = 'API Error: ' + apiResponse.error;
                        } else {
                            loadingDiv.innerText = 'Unknown error occurred.';
                        }

                        // Reset state if error occurred
                        if (!apiResponse || !apiResponse.summary) {
                            summarizeBtn.disabled = false;
                            summarizeBtn.innerText = 'Summarize Page';
                        }
                    });
                } else {
                    loadingDiv.innerText = 'Could not extract content.';
                    summarizeBtn.disabled = false;
                    summarizeBtn.innerText = 'Summarize Page';
                }
            });
        });
    });

    clearBtn.addEventListener('click', clearSummary);

    copyBtn.addEventListener('click', function () {
        const text = summaryDiv.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = 'Copied!';
            setTimeout(() => copyBtn.innerText = originalText, 2000);
        });
    });
});