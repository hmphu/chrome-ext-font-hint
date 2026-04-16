(function () {
  "use strict";

  let active = false;
  let hoveredEl = null;
  var overlays = [];
  var pinnedEls = [];

  const OVERLAY_CLASS = "__font-hint-overlay__";
  const HIGHLIGHT_CLASS = "__font-hint-highlight__";
  const PINNED_CLASS = "__font-hint-pinned__";

  function isOverlay(el) {
    return el && (el.classList.contains(OVERLAY_CLASS) || el.closest("." + OVERLAY_CLASS));
  }

  function createOverlay() {
    var o = document.createElement("div");
    o.classList.add(OVERLAY_CLASS);
    o.style.display = "none";
    o.addEventListener("click", function () {
      o.remove();
      var idx = overlays.indexOf(o);
      if (idx !== -1) {
        var pinned = pinnedEls[idx];
        if (pinned) pinned.classList.remove(PINNED_CLASS);
        overlays.splice(idx, 1);
        pinnedEls.splice(idx, 1);
      }
    });
    document.body.appendChild(o);
    return o;
  }

  function removeAllOverlays() {
    overlays.forEach(function (o) { o.remove(); });
    overlays = [];
    pinnedEls.forEach(function (el) {
      if (el) el.classList.remove(PINNED_CLASS);
    });
    pinnedEls = [];
  }

  function clearHighlight() {
    if (hoveredEl && !hoveredEl.classList.contains(PINNED_CLASS)) {
      hoveredEl.classList.remove(HIGHLIGHT_CLASS);
    }
    hoveredEl = null;
  }

  function positionOverlay(overlay, el) {
    var rect = el.getBoundingClientRect();
    var scrollX = window.scrollX;
    var scrollY = window.scrollY;

    var top = rect.bottom + scrollY + 8;
    var left = rect.left + scrollX;

    var ow = 280;
    var oh = 160;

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
    var cs = window.getComputedStyle(el);
    return {
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      fontStyle: cs.fontStyle,
    };
  }

  function weightLabel(w) {
    var map = {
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

  function renderOverlay(overlay, info) {
    overlay.innerHTML =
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
    overlay.style.display = "block";
  }

  function escapeHtml(str) {
    var d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  function onMouseOver(e) {
    if (!active) return;
    var t = e.target;
    if (isOverlay(t)) return;
    clearHighlight();
    hoveredEl = t;
    hoveredEl.classList.add(HIGHLIGHT_CLASS);
  }

  function onMouseOut(e) {
    if (!active) return;
    var t = e.target;
    if (isOverlay(t)) return;
    clearHighlight();
  }

  function onClick(e) {
    if (!active) return;
    var t = e.target;
    if (isOverlay(t)) return;
    e.preventDefault();
    e.stopPropagation();
    var info = getFontInfo(t);
    var o = createOverlay();
    renderOverlay(o, info);
    positionOverlay(o, t);
    t.classList.add(PINNED_CLASS);
    t.classList.add(HIGHLIGHT_CLASS);
    overlays.push(o);
    pinnedEls.push(t);
  }

  function onKeyDown(e) {
    if (e.key === "Escape") {
      removeAllOverlays();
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
    removeAllOverlays();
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
