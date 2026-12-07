/*
 * Light / dark theme for the portfolio.
 *
 * - Loaded in <head> (not deferred) so the theme is applied before the page
 *   is painted and there is no white flash in dark mode.
 * - Theme selection: ?theme= in the URL > saved choice (localStorage) >
 *   system setting (prefers-color-scheme). Back/forward navigation prefers
 *   the saved choice, because that URL may be old.
 * - While the visitor hasn't chosen a theme, the page follows the system
 *   setting, also live if it changes.
 * - Any .theme-toggle button switches between light and dark.
 */
(function () {
  var STORAGE_KEY = "portfolio-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function isTheme(value) {
    return value === "light" || value === "dark";
  }

  function urlTheme() {
    try {
      var theme = new URLSearchParams(window.location.search).get("theme");
      return isTheme(theme) ? theme : null;
    } catch (e) {
      return null;
    }
  }

  function savedTheme() {
    try {
      var theme = window.localStorage.getItem(STORAGE_KEY);
      return isTheme(theme) ? theme : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) { /* storage not available: the URL parameter still works */ }
  }

  function systemTheme() {
    return media && media.matches ? "dark" : "light";
  }

  function isHistoryNavigation() {
    try {
      var nav = performance.getEntriesByType("navigation")[0];
      return !!nav && nav.type === "back_forward";
    } catch (e) {
      return false;
    }
  }

  // Theme explicitly chosen by the visitor (null = follow the system)
  var chosen = (function () {
    var fromUrl = urlTheme();
    var saved = savedTheme();
    if (fromUrl && !(isHistoryNavigation() && saved)) {
      saveTheme(fromUrl);
      return fromUrl;
    }
    return saved || fromUrl;
  })();

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateButtons() {
    var dark = currentTheme() === "dark";
    var buttons = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", dark ? "true" : "false");
      buttons[i].setAttribute("title", dark ? "Light mode" : "Dark mode");
    }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    updateButtons();
  }

  function updateAddressBar(theme) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("theme", theme);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch (e) { /* ignore */ }
  }

  // Internal links to the other pages of the site
  function isInternalPageLink(a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return false;
    if (/^(https?:|mailto:|tel:|javascript:|\/\/)/i.test(href)) return false;
    return /\.html($|[?#])/i.test(href);
  }

  function withTheme(href, theme) {
    var hash = "";
    var hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      hash = href.slice(hashIndex);
      href = href.slice(0, hashIndex);
    }
    var queryIndex = href.indexOf("?");
    var path = queryIndex === -1 ? href : href.slice(0, queryIndex);
    var params = new URLSearchParams(queryIndex === -1 ? "" : href.slice(queryIndex + 1));
    params.set("theme", theme);
    return path + "?" + params.toString() + hash;
  }

  // Apply as soon as possible (before the body is painted)
  apply(chosen || systemTheme());

  // Follow the system setting while the visitor hasn't chosen a theme
  if (media) {
    var onSystemChange = function () {
      if (!chosen) apply(systemTheme());
    };
    if (media.addEventListener) media.addEventListener("change", onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  function init() {
    updateButtons();

    document.addEventListener("click", function (event) {
      if (!event.target.closest) return;

      // Theme toggle
      var toggle = event.target.closest(".theme-toggle");
      if (toggle) {
        chosen = currentTheme() === "dark" ? "light" : "dark";
        saveTheme(chosen);
        apply(chosen);
        updateAddressBar(chosen);
        return;
      }

      // Carry an explicitly chosen theme to the next page
      var link = event.target.closest("a[href]");
      if (chosen && link && isInternalPageLink(link)) {
        link.setAttribute("href", withTheme(link.getAttribute("href"), chosen));
      }
    }, true);

    // Page restored from the back/forward cache: it may show an old theme
    window.addEventListener("pageshow", function (event) {
      var saved = savedTheme();
      if (event.persisted && saved && saved !== currentTheme()) {
        chosen = saved;
        apply(saved);
      }
    });

    // Theme changed in another tab of the same site
    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEY && isTheme(event.newValue)) {
        chosen = event.newValue;
        apply(event.newValue);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
