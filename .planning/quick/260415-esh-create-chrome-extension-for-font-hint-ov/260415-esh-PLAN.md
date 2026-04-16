# Quick Task 260415-esh: Chrome Extension Font Hint Overlay

**Mode:** quick
**Created:** 2026-04-15
**Description:** Create chrome extension for font hint overlay on clicked elements

---

## Task 1: Create Chrome Extension with Font Hint Overlay

**Files:**
- `manifest.json` (new)
- `content.js` (new)
- `content.css` (new)
- `popup.html` (new)
- `popup.js` (new)
- `icons/icon16.png` (new)
- `icons/icon48.png` (new)
- `icons/icon128.png` (new)

**Action:**
1. Create `manifest.json` with Manifest V3, content script injection, browser action popup
2. Create `content.js`:
   - Listen for clicks on the page when extension is active
   - On click, use `window.getComputedStyle()` to read font-family, font-size, font-weight, font-style
   - Create/update a hint overlay div positioned near the clicked element
   - Show font name, size, weight, style in the overlay
   - Click overlay or press Escape to dismiss
   - Highlight hovered element with outline
3. Create `content.css` for overlay styling (floating card, readable typography, subtle shadow)
4. Create `popup.html` + `popup.js` for toggle on/off control
5. Create simple SVG-based icons for the extension

**Verify:**
- Extension loads in chrome://extensions with no errors
- Clicking an element shows font overlay with correct properties
- Overlay dismisses on click or Escape
- Toggle works from popup

**Done:** All files created, extension is functional
