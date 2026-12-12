/* =========================================================
   GeoGame · Homepage
   Language switch and live data stats. No build step.
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_LANG = "geogame.lang";

  const I18N = {
    ca: {
      pageTitle: "GeoGame · Jocs de dades obertes de Barcelona",
      eyebrow: "Dades obertes · Barcelona",
      hubTitleLead: "Juga amb",
      hubTitleAccent: "Barcelona",
      hubTagline: "Minijocs construïts amb dades obertes. Ràpids, gratuïts i sense compte.",
      gamesTitle: "Jocs",
      available: "Disponible",
      playGame: "Juga-hi",
      mesGranDesc:
        "Dos noms de Barcelona, una pregunta: quin té l'edat mitjana més alta? Deu rondes per demostrar el teu instint.",
      trobaBarriDesc:
        "Et diem el nom d'un barri i l'has de situar al mapa. Cinc rondes i tres intents per encertar-lo.",
      rutaMetroDesc:
        "Reps una estació d'origen i una de destí. Anomena les parades del recorregut sense passar de 5 errors.",
      rendaDesc:
        "Compara la renda disponible de seccions censals de Barcelona i encadena encerts fins que fallis.",
      barriStats: "73 barris · 10 districtes",
      tagNeighbourhoods: "73 barris",
      tagDistricts: "10 districtes",
      tagMetro: "Xarxa de metro",
      tagSections: "Seccions censals",
      tagStreak: "Ratxa infinita",
      tagMaxErrors: "Màx. 5 errors",
      tagNames: "Noms i edats",
      tagRounds: "10 rondes",
      barriRounds: "5 rondes",
      tagRecord: "Rècord local",
      soon: "Properament",
      soonTitle: "Més jocs aviat",
      soonText: "Estem preparant nous reptes amb les dades de la ciutat. Torna-hi aviat.",
      names: "noms",
      people: "persones",
      stations: "estacions",
      lines: "línies",
      footer: "Fet a Barcelona · Dades obertes",
    },
    en: {
      pageTitle: "GeoGame · Open data games from Barcelona",
      eyebrow: "Open data · Barcelona",
      hubTitleLead: "Play with",
      hubTitleAccent: "Barcelona",
      hubTagline: "Mini games built on open data. Quick, free and no account needed.",
      gamesTitle: "Games",
      available: "Available",
      playGame: "Play now",
      mesGranDesc:
        "Two Barcelona names, one question: which one has the higher average age? Ten rounds to prove your instinct.",
      trobaBarriDesc:
        "We name a Barcelona neighbourhood and you place it on the map. Five rounds and three attempts per neighbourhood.",
      rutaMetroDesc:
        "Get an origin and destination station. Name the stops along the route without making 5 mistakes.",
      rendaDesc:
        "Compare disposable income across Barcelona census sections and build a streak until you miss.",
      barriStats: "73 neighbourhoods · 10 districts",
      tagNeighbourhoods: "73 neighbourhoods",
      tagDistricts: "10 districts",
      tagMetro: "Metro network",
      tagSections: "Census sections",
      tagStreak: "Endless streak",
      tagMaxErrors: "Max 5 errors",
      tagNames: "Names & ages",
      tagRounds: "10 rounds",
      barriRounds: "5 rounds",
      tagRecord: "Local record",
      soon: "Coming soon",
      soonTitle: "More games soon",
      soonText: "We're working on new challenges with the city's data. Check back soon.",
      names: "names",
      people: "people",
      stations: "stations",
      lines: "lines",
      footer: "Made in Barcelona · Open data",
    },
  };

  const state = { lang: "ca" };
  const langButtons = [...document.querySelectorAll(".lang-btn")];
  const statsElement = document.querySelector("#mesgran-stats");
  const metroStatsElement = document.querySelector("#metro-stats");
  const rendaStatsElement = document.querySelector("#renda-stats");
  const rawData = window.GEOGAME_DATA;
  const metroData = window.GEOGAME_METRO;
  const rendaData = window.GEOGAME_RENDA;

  const locale = () => (state.lang === "ca" ? "ca-ES" : "en-GB");

  function t(key, params) {
    let text = I18N[state.lang]?.[key] ?? I18N.ca[key] ?? key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }

  function readStored(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStored(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* Storage can be unavailable in private modes. */
    }
  }

  function initialLanguage() {
    const stored = readStored(STORAGE_LANG);
    if (stored === "ca" || stored === "en") return stored;
    const browser = (navigator.language || "en").toLowerCase();
    return /^(ca|es)/.test(browser) ? "ca" : "en";
  }

  function formatCount(value, compact = false) {
    return new Intl.NumberFormat(locale(), {
      notation: compact ? "compact" : "standard",
      maximumFractionDigits: compact ? 1 : 0,
    }).format(value);
  }

  function renderStats() {
    if (statsElement) {
      if (!rawData || !Array.isArray(rawData.names) || rawData.names.length === 0) {
        statsElement.hidden = true;
      } else {
        const totalPeople = rawData.names.reduce((sum, entry) => sum + entry[2], 0);
        statsElement.textContent = `${formatCount(rawData.names.length)} ${t("names")} · ${formatCount(totalPeople, true)} ${t("people")}`;
      }
    }

    if (metroStatsElement) {
      if (!metroData || !Array.isArray(metroData.stations) || !Array.isArray(metroData.lines)) {
        metroStatsElement.hidden = true;
      } else {
        metroStatsElement.textContent = `${formatCount(metroData.stations.length)} ${t("stations")} · ${formatCount(metroData.lines.length)} ${t("lines")}`;
      }
    }

    if (rendaStatsElement) {
      if (!rendaData || !Array.isArray(rendaData.sections) || rendaData.sections.length === 0) {
        rendaStatsElement.hidden = true;
      } else {
        rendaStatsElement.textContent =
          `${formatCount(rendaData.sections.length)} ${t("tagSections")} · ${rendaData.year}`;
      }
    }
  }

  function setLanguage(lang, persist = true) {
    if (!I18N[lang]) return;

    state.lang = lang;
    document.documentElement.lang = lang;
    if (persist) writeStored(STORAGE_LANG, lang);

    langButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (key && I18N[lang][key] !== undefined) element.textContent = t(key);
    });

    document.title = t("pageTitle");
    renderStats();
  }

  langButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  setLanguage(initialLanguage(), false);
})();
