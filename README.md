# Chrome Extension: URL Fetcher

This Chrome extension fetches all the URLs in the currently active window/tab. It's designed to help you quickly collect and manage the links present on a page.

## Features

- Fetches all the URLs in a single window/tab
- Easy-to-use interface for quick access to URLs
- Lightweight and fast

## Installation

1. Download or clone the repository:
    ```bash
    git clone https://github.com/your-username/url-fetcher-extension.git
    ```

2. Open Chrome and go to the [Extensions page](chrome://extensions/).

3. Enable **Developer mode** (top right corner).

4. Click on **Load unpacked**.

5. Select the folder containing the extension's files.

6. The extension should now appear in your browser toolbar.

## Usage

- Click on the extension icon in the Chrome toolbar.
- The extension will open a popup displaying all the URLs present in the current window/tab.
- You can copy the URLs or use them for other purposes.

## Code Overview

- **manifest.json**: Contains metadata about the extension, such as permissions and version.
- **background.js**: Handles the core functionality of fetching URLs from the current window.
- **popup.html**: The popup interface where URLs are displayed.
- **popup.js**: Handles interaction between the popup and background scripts.