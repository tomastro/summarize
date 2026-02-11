const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "summarize_content") {
        summarizeText(request.content)
            .then(summary => sendResponse({ summary }))
            .catch(error => sendResponse({ error: error.message }));
        return true; // Keep the message channel open for asynchronous response
    }
});

async function summarizeText(text) {
    try {
        const prompt = `Please summarize the following text in a bulleted list format:\n\n${text}`;

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                safetySettings: [
                    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' }
                ]
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error summarizing text:", error);
        throw error;
    }
}
