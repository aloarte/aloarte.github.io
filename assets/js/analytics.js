/*
 * Google Analytics 4 for the portfolio (property linked to Firebase),
 * only with the visitor's consent.
 *
 * - Nothing is loaded or sent to Google until the visitor clicks "Accept"
 *   in the cookie banner. If they reject, nothing is ever sent.
 * - The choice is saved in localStorage (and carried to the other pages
 *   with ?consent=) and can be changed at any time with the "Cookie
 *   settings" link added to the footer of every page.
 *
 * Automatic (GA4 enhanced measurement): page_view, session_start,
 * user_engagement (time on page), scroll (90%), click (outbound links).
 *
 * Custom events sent from here (all with the current page and language):
 *   cv_download        - CV buttons                 { cv_language }
 *   project_link       - link inside a project card { project, destination, link_url }
 *   internal_link      - link to another page       { link_text, link_url }
 *   portfolio_filter   - portfolio filter buttons   { filter }
 *   tech_highlight     - technology explorer chips  { technology, selected }
 *   language_change    - EN / ES switch             { language }
 *   theme_change       - light / dark toggle        { theme }
 */
(function () {
  var MEASUREMENT_ID = "G-KCTXWYMM96";
  var CONSENT_KEY = "portfolio-analytics-consent";

  /* ---------- Consent ---------- */

  function isChoice(value) {
    return value === "granted" || value === "denied";
  }

  function savedConsent() {
    try {
      var value = window.localStorage.getItem(CONSENT_KEY);
      return isChoice(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  // ?consent= carries the choice to the other pages, like ?lang= and ?theme=
  // (local files may not share localStorage between pages in some browsers)
  function urlConsent() {
    try {
      var value = new URLSearchParams(window.location.search).get("consent");
      return isChoice(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  function isHistoryNavigation() {
    try {
      var nav = performance.getEntriesByType("navigation")[0];
      return !!nav && nav.type === "back_forward";
    } catch (e) {
      return false;
    }
  }

  function saveConsent(value) {
    consent = value;
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch (e) { /* ignore */ }
  }

  // The URL wins (it comes from the page we were on), except when going
  // back/forward in the browser history, where that URL may be old
  var consent = (function () {
    var fromUrl = urlConsent();
    var saved = savedConsent();
    if (fromUrl && !(isHistoryNavigation() && saved)) {
      try { window.localStorage.setItem(CONSENT_KEY, fromUrl); } catch (e) { /* ignore */ }
      return fromUrl;
    }
    return saved || fromUrl;
  })();

  function getConsent() {
    return consent;
  }

  // Internal links to the other pages of the site
  function isInternalPageLink(a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return false;
    if (/^(https?:|mailto:|tel:|javascript:|\/\/)/i.test(href)) return false;
    return /\.html($|[?#])/i.test(href);
  }

  function withConsent(href, value) {
    var hash = "";
    var hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      hash = href.slice(hashIndex);
      href = href.slice(0, hashIndex);
    }
    var queryIndex = href.indexOf("?");
    var path = queryIndex === -1 ? href : href.slice(0, queryIndex);
    var params = new URLSearchParams(queryIndex === -1 ? "" : href.slice(queryIndex + 1));
    params.set("consent", value);
    return path + "?" + params.toString() + hash;
  }

  document.addEventListener("click", function (event) {
    if (!event.target.closest || !consent) return;
    var link = event.target.closest("a[href]");
    if (link && isInternalPageLink(link)) {
      link.setAttribute("href", withConsent(link.getAttribute("href"), consent));
    }
  }, true);

  // Page restored from the back/forward cache: apply the latest saved choice
  window.addEventListener("pageshow", function (event) {
    var saved = savedConsent();
    if (!event.persisted || !saved || saved === consent) return;
    consent = saved;
    if (saved === "granted") loadAnalytics(); else stopAnalytics();
    var banner = document.querySelector(".cookie-notice");
    if (banner) banner.parentNode.removeChild(banner);
  });

  /* ---------- Google Analytics (loaded only after consent) ---------- */

  var loaded = false;

  function loadAnalytics() {
    window["ga-disable-" + MEASUREMENT_ID] = false;
    if (loaded) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID);

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
    document.head.appendChild(script);
  }

  function stopAnalytics() {
    // Stops any further hit in this page and removes the Analytics cookies
    window["ga-disable-" + MEASUREMENT_ID] = true;
    var host = window.location.hostname;
    var domains = ["", host, "." + host.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (cookie) {
      var name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        domains.forEach(function (domain) {
          document.cookie = name + "=; Max-Age=0; path=/" + (domain ? "; domain=" + domain : "");
        });
      }
    });
  }

  if (getConsent() === "granted") loadAnalytics();

  /* ---------- Cookie banner ---------- */

  function closeBanner() {
    var banner = document.querySelector(".cookie-notice");
    if (banner) banner.parentNode.removeChild(banner);
  }

  function translate() {
    // Re-apply the current language to the elements added here
    if (window.portfolioI18n) window.portfolioI18n.refresh();
  }

  function showBanner() {
    if (document.querySelector(".cookie-notice")) return;
    var banner = document.createElement("div");
    banner.className = "cookie-notice";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Cookies");
    banner.innerHTML =
      '<p data-i18n="cookie-notice-text">I use Google Analytics cookies to understand how visitors use this site. They are only activated if you accept them.</p>' +
      '<div class="cookie-notice-buttons">' +
      '<button type="button" class="btn btn-theme-outline btn-rounded cookie-reject" data-i18n="cookie-reject">Reject</button>' +
      '<button type="button" class="btn btn-theme btn-rounded cookie-accept" data-i18n="cookie-accept">Accept</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.querySelector(".cookie-accept").addEventListener("click", function () {
      saveConsent("granted");
      loadAnalytics();
      closeBanner();
    });
    banner.querySelector(".cookie-reject").addEventListener("click", function () {
      saveConsent("denied");
      stopAnalytics();
      closeBanner();
    });
    translate();
  }

  function addSettingsLink() {
    var footer = document.querySelector(".vg-footer");
    if (!footer || footer.querySelector(".cookie-settings")) return;
    var p = document.createElement("p");
    p.className = "cookie-settings";
    p.innerHTML = '<button type="button" class="cookie-settings-link" data-i18n="cookie-settings">Cookie settings</button>';
    footer.appendChild(p);
    p.querySelector("button").addEventListener("click", showBanner);
  }

  function initUi() {
    addSettingsLink();
    if (!getConsent()) showBanner();
  }

  // Runs before i18n.js (loaded at the end of the body), so these texts are translated too
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUi);
  } else {
    initUi();
  }

  /* ---------- Custom events ---------- */

  function page() {
    var name = window.location.pathname.split("/").pop() || "index.html";
    return name.replace(".html", "");
  }

  function track(eventName, params) {
    if (getConsent() !== "granted" || !window.gtag) return;
    params = params || {};
    params.page = page();
    params.page_language = document.documentElement.lang || "en";
    window.gtag("event", eventName, params);
  }

  function text(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);
  }

  // Name of the project / card the clicked element belongs to
  function projectOf(el) {
    var card = el.closest(".project-card, .app-showcase, .featured-card");
    if (!card) return null;
    var title = card.querySelector(".project-title, .app-name, h4, h5");
    return title ? text(title).replace(/\s+\d{4}$/, "") : null;
  }

  function destinationOf(href) {
    if (/play\.google\.com/.test(href)) return "google_play";
    if (/github\.com/.test(href)) return "github";
    if (/linkedin\.com/.test(href)) return "linkedin";
    if (/\.html/.test(href)) return "internal_page";
    return "other";
  }

  document.addEventListener("click", function (event) {
    if (!event.target.closest) return;
    var el;

    // CV downloads (buttons that open the PDF)
    el = event.target.closest('[onclick*="aloarte-cv-"]');
    if (el) {
      track("cv_download", { cv_language: /cv-es/.test(el.getAttribute("onclick")) ? "es" : "en" });
      return;
    }

    // Portfolio filters
    el = event.target.closest(".filterable-button [data-filter]");
    if (el) {
      var filter = el.getAttribute("data-filter");
      track("portfolio_filter", { filter: filter === "*" ? "all" : filter.replace(/^\./, "") });
      return;
    }

    // Technology explorer (aria-pressed is updated after this handler runs)
    el = event.target.closest(".tech-filter");
    if (el) {
      track("tech_highlight", {
        technology: el.getAttribute("data-tech"),
        selected: el.getAttribute("aria-pressed") !== "true"
      });
      return;
    }

    // Language and theme
    el = event.target.closest(".lang-switch [data-lang]");
    if (el) {
      track("language_change", { language: el.getAttribute("data-lang") });
      return;
    }
    el = event.target.closest(".theme-toggle");
    if (el) {
      var current = document.documentElement.getAttribute("data-theme");
      track("theme_change", { theme: current === "dark" ? "light" : "dark" });
      return;
    }

    // Links
    el = event.target.closest("a[href]");
    if (!el) return;
    var href = el.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;

    var project = projectOf(el);
    if (project) {
      track("project_link", { project: project, destination: destinationOf(href), link_url: el.href });
    } else if (destinationOf(href) === "internal_page") {
      track("internal_link", { link_text: text(el), link_url: el.href });
    }
  }, true);
})();
