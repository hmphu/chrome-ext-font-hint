(function () {
  "use strict";

  let active = false;
  let overlay = null;
  let hoveredEl = null;

  const OVERLAY_ID = "__font-hint-overlay__";
  const HIGHLIGHT_CLASS = "__font-hint-highlight__";

  function createOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.addEventListener("click", dismissOverlay);
    document.body.appendChild(overlay);
    return overlay;
  }

  function dismissOverlay() {
    if (overlay) {
      overlay.style.display = "none";
    }
  }

  function removeOverlay() {
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
  }

  function clearHighlight() {
    if (hoveredEl) {
      hoveredEl.classList.remove(HIGHLIGHT_CLASS);
      hoveredEl = null;
    }
  }

  function positionOverlay(el) {
    const rect = el.getBoundingClientRect();
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    let top = rect.bottom + scrollY + 8;
    let left = rect.left + scrollX;

    const ow = 280;
    const oh = 160;

    if (left + ow > window.innerWidth + scrollX) {
      left = window.innerWidth + scrollX - ow - 8;
    }
    if (left < scrollX) {
      left = scrollX + 8;
    }
    if (top + oh > window.innerHeight + scrollY) {
      top = rect.top + scrollY - oh - 8;
    }

    overlay.style.top = top + "px";
    overlay.style.left = left + "px";
  }

  function getFontInfo(el) {
    const cs = window.getComputedStyle(el);
    return {
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      fontStyle: cs.fontStyle,
    };
  }

  function weightLabel(w) {
    const map = {
      100: "Thin",
      200: "Extra Light",
      300: "Light",
      400: "Regular",
      500: "Medium",
      600: "Semi Bold",
      700: "Bold",
      800: "Extra Bold",
      900: "Black",
    };
    return map[w] || w;
  }

  function renderOverlay(info) {
    const o = createOverlay();
    o.innerHTML =
      '<div class="__fh-title">Font Hint</div>' +
      '<div class="__fh-row"><span class="__fh-label">Family</span><span class="__fh-value">' +
      escapeHtml(info.fontFamily) +
      "</span></div>" +
      '<div class="__fh-row"><span class="__fh-label">Size</span><span class="__fh-value">' +
      escapeHtml(info.fontSize) +
      "</span></div>" +
      '<div class="__fh-row"><span class="__fh-label">Weight</span><span class="__fh-value">' +
      escapeHtml(weightLabel(info.fontWeight)) +
      " (" +
      escapeHtml(info.fontWeight) +
      ")</span></div>" +
      '<div class="__fh-row"><span class="__fh-label">Style</span><span class="__fh-value">' +
      escapeHtml(info.fontStyle) +
      "</span></div>";
    o.style.display = "block";
  }

  function escapeHtml(str) {
    var d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  function onMouseOver(e) {
    if (!active) return;
    var t = e.target;
    if (t.id === OVERLAY_ID || t.closest("#" + OVERLAY_ID)) return;
    clearHighlight();
    hoveredEl = t;
    hoveredEl.classList.add(HIGHLIGHT_CLASS);
  }

  function onMouseOut(e) {
    if (!active) return;
    var t = e.target;
    if (t.id === OVERLAY_ID || t.closest("#" + OVERLAY_ID)) return;
    clearHighlight();
  }

  function onClick(e) {
    if (!active) return;
    var t = e.target;
    if (t.id === OVERLAY_ID || t.closest("#" + OVERLAY_ID)) return;
    e.preventDefault();
    e.stopPropagation();
    var info = getFontInfo(t);
    positionOverlay(t);
    renderOverlay(info);
  }

  function onKeyDown(e) {
    if (e.key === "Escape") {
      dismissOverlay();
    }
  }

  function activate() {
    if (active) return;
    active = true;
    document.addEventListener("mouseover", onMouseOver, true);
    document.addEventListener("mouseout", onMouseOut, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown, true);
  }

  function deactivate() {
    if (!active) return;
    active = false;
    document.removeEventListener("mouseover", onMouseOver, true);
    document.removeEventListener("mouseout", onMouseOut, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("keydown", onKeyDown, true);
    clearHighlight();
    removeOverlay();
  }

  chrome.runtime.onMessage.addListener(function (msg) {
    if (msg.action === "toggle") {
      if (active) {
        deactivate();
      } else {
        activate();
      }
      chrome.runtime.sendMessage({ action: "state", active: active });
    } else if (msg.action === "getState") {
      chrome.runtime.sendMessage({ action: "state", active: active });
    }
  });

  chrome.storage.local.get("active", function (data) {
    if (data.active) {
      activate();
    }
  });
})();
