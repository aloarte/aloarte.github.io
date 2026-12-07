/*
 * Simple i18n for the portfolio (English / Spanish).
 *
 * - English is the source language: it lives directly in the HTML.
 * - Every translatable element has a data-i18n="key" attribute; the Spanish
 *   text for that key is in the ES dictionary below (it may contain HTML).
 * - Language selection: ?lang= in the URL > saved choice (localStorage) >
 *   device language > English (back/forward navigation prefers the saved one).
 *   The language is carried to the other pages with ?lang=, so it also works
 *   where localStorage is not shared (e.g. local files in some browsers).
 * - Any element with a data-lang="en|es" attribute inside a .lang-switch
 *   acts as a language toggle.
 */
(function () {
  var STORAGE_KEY = "portfolio-lang";
  var SUPPORTED = ["en", "es"];

  var ES = {
      "home": "Inicio",
      "about": "Sobre mí",
      "skills": "Habilidades",
      "experience": "Experiencia",
      "portfolio": "Portfolio",
      "download-cv-en": "Descargar CV (EN)",
      "download-cv-es": "Descargar CV (ES)",
      "back-to-home": "Volver al inicio",
      "back-to-my-apps": "Volver a mis apps",
      "read-more": "Leer más",
      "more-details": "Más detalles",
      "where-to-find-me": "Dónde encontrarme",
      "ciudad-real-spain": "Ciudad Real, España",
      "working-remotely": "Trabajando en remoto",
      "follow-me": "Sígueme",
      "contact-me": "Contacto",
      "alvaro-loarte-rodriguez-android-developer": "Álvaro Loarte Rodríguez<br> <b class=\"fg-theme\">Desarrollador Android</b>",
      "about-me": "Sobre mí",
      "i-m-a-computer-engineer-specialized": "Soy Ingeniero Informático especializado en <b>desarrollo Android nativo</b>, con más de diez años de experiencia profesional creando aplicaciones Android.",
      "throughout-my-career-i-ve-worked": "A lo largo de mi trayectoria he trabajado tanto con Java como con <b>Kotlin</b>, migrando progresivamente de Java a <b>Kotlin</b>, el cual es mi lenguaje principal de desarrollo a día de hoy.",
      "my-ui-development-experience-started-with": "Mi experiencia en el desarrollo de interfaces comenzó con layouts basados en XML, pero durante los últimos cuatro años me he centrado principalmente en <b>Jetpack Compose</b>, tanto en proyectos profesionales como personales.",
      "in-my-free-time-i-enjoy": "En mi tiempo libre disfruto desarrollando proyectos personales que me permiten dar vida a mis ideas, explorar nuevas tecnologías y seguir aprendiendo. Puedes encontrar algunos de ellos en mi perfil de GitHub.",
      "technical-skills": "Habilidades técnicas",
      "over-ten-years-building-native-android": "Más de diez años creando apps Android nativas para clientes de aviación, automoción, TV y ciberseguridad, además de mis proyectos propios.",
      "my-primary-language-for-more-than": "Mi lenguaje principal desde hace más de seis años: todo mi trabajo profesional desde 2020 es 100% Kotlin, igual que mis proyectos recientes.",
      "used-in-my-side-projects-since": "En mis proyectos personales desde su lanzamiento y profesionalmente desde hace más de tres años, con interfaces 100% en Compose.",
      "professional-experience-with-both-koin-and": "Experiencia profesional tanto con Koin como con Dagger-Hilt, aplicando inyección de dependencias en todos mis proyectos. Koin es mi favorito.",
      "modular-architecture": "Arquitectura modular",
      "i-design-modularized-architectures-and-always": "Diseño arquitecturas modulares priorizando siempre el clean code: legible, mantenible y testeable, para que el proyecto escale con el equipo.",
      "ci-cd-pipelines-with-automated-testing": "Pipelines de CI/CD con tests automáticos y despliegues en la store. Cuatro apps publicadas en Google Play, una con más de 1K descargas.",
      "career": "Trayectoria",
      "education": "Formación",
      "2026-current": "2026 - Actualidad",
      "2024-current": "2024 - Actualidad",
      "native-android-development-for-iberia-s": "Desarrollo Android nativo de la aplicación de Iberia para sus clientes, implementando funcionalidades clave del sector aeronáutico con Kotlin y Jetpack Compose.",
      "the-project-follows-a-modularized-architecture": "El proyecto sigue una arquitectura modularizada, utiliza Dagger-Hilt para la inyección de dependencias y se desarrolla en un entorno de CI/CD con tests automatizados y despliegues en las tiendas de aplicaciones.",
      "native-android-application-developed-with-kotlin": "Aplicación Android nativa desarrollada con Kotlin y Jetpack Compose para la gestión del leasing de vehículos.",
      "the-project-is-modularized-using-dagger": "El proyecto está modularizado, utiliza Dagger-Hilt para la inyección de dependencias y se integra con servicios backend a través de GraphQL.",
      "i-contributed-to-the-development-of": "Participé en el desarrollo de aplicaciones Android para móviles y Set-Top Boxes (Android TV), centradas en un producto de entretenimiento multimedia con contenidos en directo y bajo demanda.",
      "in-this-context-we-utilized-various": "También participé en otra aplicación Android desarrollada con Jetpack Compose, y asumí tareas de liderazgo técnico: mentoring y seguimiento del desempeño de compañeros, y realización de entrevistas técnicas.",
      "i-developed-android-components-and-applications": "Desarrollé componentes y aplicaciones Android orientados a la ciberseguridad. Los componentes ofrecen un conjunto de herramientas de verificación biométrica, prevención del fraude documental, firma digital y gestión de identidades.",
      "development-and-maintenance-of-cctv-solutions": "Desarrollo y mantenimiento de soluciones CCTV desplegadas en sistemas embebidos del sector ferroviario.",
      "master-s-degree-in-data-science": "Máster Universitario en Ciencia de Datos",
      "focused-on-extracting-valuable-insights-from": "Centrado en extraer información valiosa de grandes conjuntos de datos, abarcando su captura, preprocesado, almacenamiento y análisis. Pone el foco en machine learning, big data, procesamiento de texto y deep learning.",
      "obtaining-the-android-certification-allowed-me": "Obtener la certificación de Android me permitió profundizar en el conocimiento de la plataforma y mejorar mi dominio de las herramientas de desarrollo Android.",
      "degree-in-computer-engineering": "Grado en Ingeniería Informática",
      "during-my-time-at-uc3m-i": "Durante mi etapa en la UC3M cursé varias asignaturas centradas en el desarrollo Android, lo que me llevó a crear mi primera aplicación Android como Trabajo de Fin de Grado.",
      "in-this-section-you-can-find": "En esta sección encontrarás los proyectos personales que he ido desarrollando a lo largo de los años. Son principalmente proyectos Android: algunos nacen de ideas que quería hacer realidad y otros son pruebas técnicas o retos personales que me han ayudado a aprender.",
      "featured": "Destacados",
      "all": "Todos",
      "grey-hunter-is-an-android-app": "Grey Hunter es una app Android para pintores de miniaturas que ayuda a organizar proyectos de pintura, seguir cada miniatura, visualizar claramente el progreso y mantener la motivación para que ninguna unidad quede olvidada y ningún ejército se quede gris para siempre.",
      "android-application-that-displays-the-weather": "Aplicación Android que muestra la previsión meteorológica de cualquier ciudad española usando la API de AEMET. Además, enriquece la información con Gemini AI, generando resúmenes y recomendaciones.",
      "android-application-tool-that-can-be": "App Android de apoyo para el juego de mesa Hegemony. Cada jugador elige su rol y la app calcula los impuestos que debe pagar o recibir durante la partida.",
      "backend-api-created-to-be-relied": "API backend que da servicio a la app Android Skintker. Almacena los registros de cada usuario y calcula estadísticas sobre sus datos, usando la autenticación de Firebase para proteger cada petición.",
      "this-android-application-serves-as-a": "Esta aplicación Android es una prueba técnica con una interfaz de e-commerce. Permite añadir productos al carrito, obtener descuentos según el número de artículos seleccionados y completar el proceso de compra.",
      "designed-as-a-technical-test-the": "App Android creada como prueba técnica que consume una API para listar los empleados de una empresa, con una pantalla de detalle para cada uno. Incluye paginación y almacenamiento local con Room.",
      "skintker-is-an-android-app-designed": "Skintker es una app Android pensada para ayudar a personas con problemas de piel a identificar posibles desencadenantes en su rutina diaria. Permite guardar registros diarios y consultar fácilmente el histórico.",
      "an-android-application-crafted-in-kotlin": "Juego de memoria ambientado en el universo de Hollow Knight, desarrollado con Kotlin y Jetpack Compose, con Koin para la inyección de dependencias.",
      "a-java-library-that-allows-the": "Una librería Java que permite extraer distintas características de audio a partir de diferentes fuentes. Estas características pueden usarse para entrenar o utilizar un algoritmo de Machine Learning que detecte géneros musicales.",
      "a-game-leveraging-the-camera-preview": "Un juego que utiliza la vista previa de la cámara para extraer fotogramas y procesar códigos alfanuméricos en tiempo real, aprovechando OpenCV y Tess-Two para el procesamiento de imagen.",
      "highlights": "Lo más destacado",
      "published-apps": "Apps publicadas",
      "my-apps-on-google-play": "Mis apps en Google Play",
      "four-personal-apps-taken-all-the": "Cuatro apps personales llevadas desde la idea hasta producción y publicadas en Google Play, una de ellas con más de 1K descargas.",
      "see-my-apps": "Ver mis apps",
      "technical-showcase": "Escaparate técnico",
      "my-most-complete-app-technically-clean": "Mi app más completa a nivel técnico: arquitectura limpia y modular, Navigation 3, Coroutines + Flow, tests unitarios, tests de UI con Maestro y CI con GitHub Actions.",
      "the-skintker-project": "El proyecto Skintker",
      "an-android-app-with-its-own": "Una app Android con su propia API backend: Kotlin en ambos lados con Ktor, autenticación con Firebase y un despliegue con Docker que estuvo en producción más de un año.",
      "personal-projects-i-ve-taken-all": "Proyectos personales que he llevado desde la idea hasta producción: diseñados, desarrollados, testeados y publicados en Google Play Store.",
      "apps-published": "apps publicadas",
      "downloads-on-hegemony-taxes": "descargas en Hegemony Taxes",
      "on-google-play": "<span class=\"dot\"></span>En Google Play Store",
      "1k-downloads": "<span class=\"ti-download\"></span>1K+ descargas",
      "no-longer-on-google-play": "<span class=\"dot\"></span>Ya no está en Google Play Store",
      "get-it-on-google-play": "Descárgala en Google Play",
      "read-the-full-story": "Leer la historia completa",
      "organize-your-painting-projects-leave-no": "Organiza tus proyectos de pintura. Que ningún ejército se quede gris.",
      "a-companion-app-for-the-hegemony": "Una app de apoyo para el juego de mesa Hegemony.",
      "track-your-everyday-routine-to-find": "Registra tu rutina diaria para descubrir el origen de tus problemas de piel.",
      "a-memory-game-inspired-by-the": "Un juego de memoria inspirado en el mundo de Hollow Knight.",
      "an-app-for-miniature-painters-that": "Una app para pintores de miniaturas que ayuda a organizar proyectos de pintura, seguir cada miniatura y ver claramente el progreso, manteniendo la motivación para que ninguna unidad quede olvidada y ningún ejército se quede gris para siempre.",
      "saves-time-during-every-game-of": "Ahorra tiempo en cada partida de Hegemony: cada jugador elige su rol, ajusta las políticas vigentes (fiscal, mercado laboral, impuestos, bienestar) y la app calcula los impuestos que debe pagar o recibir.",
      "users-log-their-daily-routine-food": "Los usuarios registran su rutina diaria (comida, estrés, clima, lugares...) para encontrar los desencadenantes de sus problemas de piel, con recordatorios, histórico y estadísticas calculadas por su propia API backend.",
      "pick-a-board-size-4x4-4x5": "Elige el tamaño del tablero (4x4, 4x5 o 5x6) y empieza a emparejar cartas. Completa cada reto en menos de un minuto para ganar la partida.",
      "how-it-s-built-fully-written": "<b>Cómo está hecha:</b> Escrita íntegramente en Kotlin y Jetpack Compose, con almacenamiento en el dispositivo, tests y builds automáticos en cada cambio, y reporte de errores para mantenerla estable.",
      "how-it-s-built-fully-written-2": "<b>Cómo está hecha:</b> Escrita íntegramente en Kotlin y Jetpack Compose, siguiendo una arquitectura limpia con Dagger-Hilt.",
      "how-it-s-built-kotlin-and": "<b>Cómo está hecha:</b> Kotlin y Jetpack Compose en la app, con inicio de sesión de Google y su propio backend, también en Kotlin, para guardar los registros y calcular las estadísticas.",
      "how-it-s-built-fully-written-3": "<b>Cómo está hecha:</b> Escrita íntegramente en Kotlin y Jetpack Compose, siguiendo una arquitectura limpia con Koin.",
      "it-was-in-production-for-over": "<span class=\"ti-info-alt\"></span> Estuvo en producción más de un año. La despubliqué para dejar de pagar el alojamiento de su backend.",
      "i-removed-it-from-the-store": "<span class=\"ti-info-alt\"></span> La retiré de la store porque usaba ilustraciones del universo de Hollow Knight.",
      "in-january-2022-i-started-developing": "En enero de 2022 empecé a desarrollar mi proyecto más grande hasta la fecha: <b>Skintker</b>. La idea era permitir a cualquier usuario registrar distintos datos de su día a día para hacer seguimiento de sus problemas de piel y de lo que podría estar causándolos.",
      "as-i-was-developing-the-main": "Mientras desarrollaba las funcionalidades principales surgieron más ideas: guardar los datos no solo en la base de datos local con <b>Room</b> sino también en un backend, configurar un recordatorio que enviara una notificación al usuario para que usara la app o generar estadísticas sobre los datos.",
      "finally-i-implemented-the-above-features": "Finalmente implementé todas esas funcionalidades. Empecé usando <b>Firebase</b> para la autenticación y para la parte de backend, pero vi que necesitaba más control. Ahí empezó la segunda parte del viaje: construir mi primer backend para exponer una API.",
      "in-january-2023-a-year-after": "En enero de 2023, un año después de empezar el proyecto, comencé el desarrollo de la API. Crear la API fue asumible, pero lo más difícil fue desplegar la solución. Para ello invertí muchas horas en aprender <b>Docker</b>, configurar una máquina, comprar un dominio y hacer todo lo posible por crear una solución útil y segura.",
      "skintker-android-application": "Aplicación Android Skintker",
      "one-of-the-objectives-to-build": "Uno de los objetivos de este proyecto era practicar con una app construida íntegramente en <b>Jetpack Compose</b>, y así lo hice. Usé <b>Kotlin</b> con <b>Koin</b> como framework de inyección de dependencias y la interfaz se construyó 100% en <b>Jetpack Compose</b>. Seguí una arquitectura <b>MVVM</b> y también era importante para mí tener una buena cobertura de <b>tests unitarios</b> en toda la aplicación.",
      "the-application-communicates-with-the-api": "La aplicación se comunica con la API y permite al usuario realizar las siguientes acciones:",
      "oauth-with-google-account": "OAuth con cuenta de Google.",
      "save-the-reported-logs-on-a": "Guardar los registros en una base de datos local y en la API remota.",
      "create-reminders-to-display-a-notification": "Crear recordatorios que muestran una notificación a una hora determinada.",
      "receive-statistics-about-the-data": "Recibir estadísticas sobre los datos.",
      "project-on-github": "Proyecto en GitHub",
      "the-development-of-the-backend-was": "El backend se desarrolló con <b>Kotlin</b> usando el framework <b>Ktor</b>. Fue mi primera solución de backend y la idea de la API es exponer distintos métodos para añadir, editar, eliminar y listar los registros de cada usuario. El backend se comunica con <b>Firebase</b> para validar al usuario que realiza las operaciones y su token, por lo que está pensado para usarse únicamente junto con la aplicación.",
      "when-sufficient-data-is-available-the": "Cuando hay suficientes datos, la aplicación puede obtener estadísticas calculadas por el backend. Además, los usuarios tienen la opción de borrar sus datos.",
      "in-terms-of-deployment-i-used": "Para el despliegue usé <b>Docker</b> para construir distintos contenedores: la aplicación Skintkvault, la base de datos Postgres y Nginx.",
      "current-status": "Estado actual",
      "the-skintker-android-application-and-the": "La aplicación Android Skintker y la API Skintkvault estuvieron desplegadas en producción durante más de un año. Como formaban parte de mi propio proceso de aprendizaje y mantenerlas en producción tenía un coste económico, decidí <b>apagar ambos proyectos en producción</b>.",
      "as-a-result-the-application-also": "Como resultado, la aplicación ya no está disponible en Google Play. En el futuro puede que vuelva a plantearme publicarla.",
      "tech-explorer-title": "Todas las tecnologías de este portfolio",
      "tech-explorer-hint": "Haz clic en una o varias para resaltar dónde las he usado en mi experiencia y mis proyectos.",
      "read-my-bachelor-s-thesis": "Ver mi Trabajo de Fin de Grado",
      "unpublished-on-google-play": "Ya no está en Google Play Store",
      "cookie-notice-text": "Uso cookies de Google Analytics para saber cómo se utiliza esta web. Solo se activan si las aceptas.",
      "cookie-accept": "Aceptar",
      "cookie-reject": "Rechazar",
      "cookie-settings": "Configurar cookies"
  };

  var DICTIONARIES = { es: ES };

  var currentLang = "en";

  function isSupported(lang) {
    return SUPPORTED.indexOf(lang) !== -1;
  }

  // ?lang=es in the URL (used to carry the language between pages)
  function urlLanguage() {
    try {
      var lang = new URLSearchParams(window.location.search).get("lang");
      return isSupported(lang) ? lang : null;
    } catch (e) {
      return null;
    }
  }

  function savedLanguage() {
    try {
      var lang = window.localStorage.getItem(STORAGE_KEY);
      return isSupported(lang) ? lang : null;
    } catch (e) {
      return null;
    }
  }

  function deviceLanguage() {
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i]).toLowerCase().split("-")[0];
      if (code === "es") return "es";
      if (code === "en") return "en";
    }
    return "en";
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* storage not available: the URL parameter still works */ }
  }

  function isHistoryNavigation() {
    try {
      var nav = performance.getEntriesByType("navigation")[0];
      return !!nav && nav.type === "back_forward";
    } catch (e) {
      return false;
    }
  }

  // The ?lang= parameter wins: it is the language of the page we come from.
  // (Local files may have a separate, outdated localStorage per file, so the
  // saved value can't be trusted over the URL.) Only when going back/forward
  // in the browser history the saved choice wins, because that URL may be old.
  function preferredLanguage() {
    var fromUrl = urlLanguage();
    var saved = savedLanguage();
    if (fromUrl && !(isHistoryNavigation() && saved)) return fromUrl;
    return saved || fromUrl || deviceLanguage();
  }

  // Keep ?lang= in the address bar in sync, so a reload keeps the language
  function updateAddressBar(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch (e) { /* ignore */ }
  }

  // Internal links to the other pages of the site (index, playstore, sktproject...)
  function isInternalPageLink(a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return false;
    if (/^(https?:|mailto:|tel:|javascript:|\/\/)/i.test(href)) return false;
    return /\.html($|[?#])/i.test(href);
  }

  function withLanguage(href, lang) {
    var hash = "";
    var hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      hash = href.slice(hashIndex);
      href = href.slice(0, hashIndex);
    }
    var queryIndex = href.indexOf("?");
    var path = queryIndex === -1 ? href : href.slice(0, queryIndex);
    var params = new URLSearchParams(queryIndex === -1 ? "" : href.slice(queryIndex + 1));
    params.set("lang", lang);
    return path + "?" + params.toString() + hash;
  }

  function apply(lang) {
    currentLang = lang;
    var dict = DICTIONARIES[lang];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      // Keep the original English markup the first time we see the element
      if (el.getAttribute("data-i18n-en") === null) {
        el.setAttribute("data-i18n-en", el.innerHTML);
      }
      var key = el.getAttribute("data-i18n");
      el.innerHTML = dict && dict[key] !== undefined ? dict[key] : el.getAttribute("data-i18n-en");
    }
    document.documentElement.setAttribute("lang", lang);

    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var j = 0; j < buttons.length; j++) {
      var active = buttons[j].getAttribute("data-lang") === lang;
      buttons[j].classList.toggle("active", active);
      buttons[j].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function init() {
    var lang = preferredLanguage();
    apply(lang);
    if (urlLanguage()) {
      saveLanguage(lang);
      if (urlLanguage() !== lang) updateAddressBar(lang);
    }

    document.addEventListener("click", function (event) {
      if (!event.target.closest) return;

      // Language switch
      var button = event.target.closest(".lang-switch [data-lang]");
      if (button) {
        var selected = button.getAttribute("data-lang");
        saveLanguage(selected);
        apply(selected);
        updateAddressBar(selected);
        return;
      }

      // Carry the current language to the next page
      var link = event.target.closest("a[href]");
      if (link && isInternalPageLink(link)) {
        link.setAttribute("href", withLanguage(link.getAttribute("href"), currentLang));
      }
    }, true);

    // Page restored from the back/forward cache: it may show an old language
    window.addEventListener("pageshow", function (event) {
      var saved = savedLanguage();
      if (event.persisted && saved && saved !== currentLang) {
        apply(saved);
        updateAddressBar(saved);
      }
    });

    // Language changed in another tab of the same site
    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEY && isSupported(event.newValue) && event.newValue !== currentLang) {
        apply(event.newValue);
        updateAddressBar(event.newValue);
      }
    });
  }

  // Lets other scripts translate elements they add later (e.g. the cookie banner)
  window.portfolioI18n = {
    refresh: function () { apply(currentLang); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
