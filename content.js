/* =========================================================
   IMVU Dark — content script
   Adds a banner linking to your stats tool on the IMVU
   statistics page.
   ========================================================= */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     Theme toggle
     ---------------------------------------------------------- */
  const THEME_OFF_CLASS = "imvu-dark-off";

  function applyThemeState(enabled) {
    const root = document.documentElement;
    if (!root) return;
    if (enabled === false) root.classList.add(THEME_OFF_CLASS);
    else root.classList.remove(THEME_OFF_CLASS);
  }

  try {
    if (chrome && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(["themeEnabled"], (res) => {
        applyThemeState(!(res && res.themeEnabled === false));
      });
      if (chrome.storage.onChanged) {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area !== "sync" || !("themeEnabled" in changes)) return;
          applyThemeState(changes.themeEnabled.newValue !== false);
        });
      }
    }
  } catch (e) { /* ignore */ }

  /* ----------------------------------------------------------
     CONFIG — edit these two lines when your tool is public.
     ---------------------------------------------------------- */
  const DEFAULT_TOOL_URL = "https://example.com/your-tool"; // <-- replace later
  const TOOL_NAME = "My Analytics Tool";

  /* Which pages count as the "statistics" page.
     Add/adjust patterns here once you confirm the real URL. */
  const STATS_URL_PATTERNS = [
    /web_mypage\.php/i,          // mypage (has stats blocks)
    /stat/i,                     // any url containing "stat"
    /analytic/i,
    /shop\/web_shop_stats/i
  ];

  /* Text hints used as a fallback if the URL doesn't match. */
  const STATS_TEXT_HINTS = ["statistic", "статист", "page views", "просмотр"];

  /* ----------------------------------------------------------
     Helpers
     ---------------------------------------------------------- */
  function urlLooksLikeStats() {
    const url = location.href;
    return STATS_URL_PATTERNS.some((re) => re.test(url));
  }

  function pageTextLooksLikeStats() {
    const txt = (document.title + " " + (document.body ? document.body.innerText : "")).toLowerCase();
    return STATS_TEXT_HINTS.some((h) => txt.includes(h));
  }

  function getToolUrl(cb) {
    try {
      if (chrome && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.get(["toolUrl"], (res) => {
          cb((res && res.toolUrl) ? res.toolUrl : DEFAULT_TOOL_URL);
        });
        return;
      }
    } catch (e) { /* ignore */ }
    cb(DEFAULT_TOOL_URL);
  }

  function buildBanner(toolUrl) {
    if (document.getElementById("imvu-dark-tool-banner")) return;

    const banner = document.createElement("div");
    banner.id = "imvu-dark-tool-banner";

    const icon = document.createElement("span");
    icon.className = "idt-icon";
    icon.textContent = "📊";

    const text = document.createElement("span");
    text.className = "idt-text";
    text.innerHTML = "Open your stats in <b>" + TOOL_NAME + "</b> — a cleaner, prettier view.";

    const cta = document.createElement("a");
    cta.className = "idt-cta";
    cta.href = toolUrl;
    cta.target = "_blank";
    cta.rel = "noopener";
    cta.textContent = "Open tool ↗";

    banner.appendChild(icon);
    banner.appendChild(text);
    banner.appendChild(cta);

    // Insert near the top of the main content.
    const anchor =
      document.querySelector("#content") ||
      document.querySelector(".content") ||
      document.querySelector("main") ||
      document.body;

    if (anchor === document.body) {
      anchor.insertBefore(banner, anchor.firstChild);
    } else {
      anchor.parentNode.insertBefore(banner, anchor);
    }
  }

  function maybeInject() {
    const isStats = urlLooksLikeStats() || pageTextLooksLikeStats();
    if (!isStats) return;
    getToolUrl(buildBanner);
  }

  /* ----------------------------------------------------------
     Run after DOM is available (script runs at document_start)
     ---------------------------------------------------------- */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", maybeInject);
  } else {
    maybeInject();
  }
})();
