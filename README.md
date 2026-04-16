# Font Hint

A Chrome extension that reveals font properties of any element on a webpage. Click any text to see its font family, size, weight, and style in a sleek overlay.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-34A853)
![License](https://img.shields.io/badge/License-MIT-blue)

## Features

- **Click to inspect** — Click any element to see its computed font properties
- **Multiple overlays** — Pin multiple font hints simultaneously for comparison
- **Hover highlight** — Blue outline shows which element you're about to inspect
- **Font details** — Family, size, weight (with human-readable label), and style
- **Easy dismiss** — Click an overlay to remove it, or press Escape to clear all
- **Toggle on/off** — Enable or disable inspection from the popup

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the project folder
5. The Font Hint icon appears in your toolbar — click it to start inspecting

## Usage

1. Click the **Font Hint** icon in the toolbar
2. Toggle **Inspect fonts** on
3. Hover over elements to preview selection (blue outline)
4. Click an element to pin a font info overlay
5. Click multiple elements to compare fonts side by side
6. Click any overlay to dismiss it, or press **Escape** to clear all

## How It Works

Font Hint injects a content script that uses `window.getComputedStyle()` to read the browser's resolved font properties for any clicked element. No external services, no tracking — everything runs locally in your browser.

## Project Structure

```
├── manifest.json    # Extension config (Manifest V3)
├── content.js       # Content script — click handling, font detection, overlay
├── content.css      # Overlay and highlight styles
├── popup.html       # Popup UI with toggle switch
├── popup.js         # Popup logic and messaging
└── icons/           # Extension icons
```

## License

MIT
