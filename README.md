# Gemini Page Summarizer Extension

A Chrome extension that summarizes current webpage content using the Google Gemini API.

## Features

-   **One-Click Summarization**: Summarizes the active tab's content.
-   **Gemini Powered**: Uses Google's `gemini-3.0-flash` model for high-quality summaries.
-   **Bullet Points**: Presents the summary in an easy-to-read bulleted list.
-   **Secure**: Uses a `.env` file to manage the API key, preventing accidental exposure in version control.

## Installation

1.  **Clone or Download** the repository.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Configure API Key**:
    -   Create a `.env` file in the root directory (copy from `.env.example`).
    -   Add your Gemini API key:
        ```env
        GEMINI_API_KEY=your_actual_api_key_here
        ```
    -   You can get an API key from [Google AI Studio](https://aistudio.google.com/).

4.  **Build the Extension**:
    ```bash
    npm run build
    ```
    This creates a `dist` folder.

5.  **Load in Chrome**:
    -   Open `chrome://extensions`.
    -   Enable **Developer mode**.
    -   Click **Load unpacked**.
    -   Select the `dist` folder.

## Usage

1.  Open any article or content-heavy page.
2.  Click the extension icon in the toolbar.
3.  Click the **Summarize Page** button.
4.  View the summary in the popup.

## Development

-   **Build**: `npm run build`
-   **Watch**: You can set up a watch script in package.json if needed, or just run build after changes.

## Tech Stack

-   JavaScript (CommonJS)
-   Webpack
-   `@google/genai` SDK
-   Chrome Extension Manifest V3
