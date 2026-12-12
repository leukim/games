/* =========================================================
   Ruta Metro · El joc del metro de Barcelona
   Vanilla JS, no build step required.
   ========================================================= */

(() => {
  "use strict";

  const MAX_ERRORS = 5;
  const MIN_HOPS = 4;
  const MAX_HOPS = 8;
  const TRANSFER_PENALTY = 5;
  const STORAGE_LANG = "geogame.lang";
  const STORAGE_RECORD = "rutametro.record";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const I18N = {
    ca: {
      pageTitle: "Ruta Metro · El joc del metro de Barcelona",
      allGames: "Jocs",
      eyebrow: "Dades obertes · Barcelona",
      titleLead: "Ruta",
      titleAccent: "metro",
      tagline: "Dues estacions. Un trajecte: anomena les parades per anar d'una a l'altra.",
      intro:
        "Reps una estació d'origen i una de destí de la xarxa de metro de Barcelona. Ves nomenant les estacions per on passes en el camí. Tens un màxim de 5 errors abans de perdre la partida.",
      play: "Comença a jugar",
      keyboardHint: "Consell: escriu el nom d'una estació i prem Enter o tria-la de la llista.",
      statStations: "Estacions",
      statLines: "Línies",
      statErrors: "Errors màx.",
      howTitle: "Com funciona",
      how1Title: "Llegeix el trajecte",
      how1Text: "Et donem una estació d'origen i una de destí amb les seves línies.",
      how2Title: "Anomena les parades",
      how2Text: "Escriu una a una les estacions que trobes pel camí fins arribar al destí.",
      how3Title: "No facis 5 errors",
      how3Text: "Si et saltes una parada o vas en mala direcció sumes un error. Amb 5 perds.",
      methodSummary: "Com es construeix la xarxa de metro?",
      methodText:
        "Les línies i estacions provenen dels conjunts de dades obertes de TMB sobre la xarxa de metro de Barcelona. L'ordre de les parades a cada línia es calcula projectant les estacions sobre la geometria oficial de la línia, i s'accepten tant les rutes més curtes en parades com les alternatives amb menys transbordaments.",
      methodSource: "Font: linies_metro.json i estacions_metro.json · Actualitzat: {date}",
      stopsLabel: "Parades",
      errors: "Errors",
      errorsAria: "Errors: {used} de {max}",
      streak: "Ratxa",
      originLabel: "Origen",
      destLabel: "Destí",
      estimateStops: "~{hops} parades",
      promptPrefix: "Des de",
      promptSuffix: ", quina és la següent estació?",
      availableLines: "Línies aquí:",
      inputLabel: "Nom de la següent estació",
      inputPlaceholder: "Escriu la següent estació...",
      submit: "Comprova",
      routeTitle: "Recorregut",
      chainProgress: "{done} parades fetes",
      chainPending: "Següent parada...",
      mapViewFull: "Xarxa completa",
      mapViewRoute: "Centra ruta",
      mapLabel: "Mapa progressiu del metro de Barcelona.",
      legendOrigin: "Origen",
      legendPassed: "Parades",
      legendDest: "Destí",
      stepOkBadge: "Correcte",
      stepOkText: "Passes per <strong>{station}</strong> ({lines}).",
      stepErrBadge: "Error {count}/5",
      stepNotAdjacent: "<strong>{station}</strong> no connecta directament amb <strong>{current}</strong>.",
      stepWrongWay: "<strong>{station}</strong> no segueix un camí òptim cap a <strong>{dest}</strong>.",
      stepInfoBadge: "Avís",
      stepAlreadyVisited: "Ja has passat per <strong>{station}</strong>.",
      stepDestEarly: "Encara no has arribat a <strong>{station}</strong>; ves-hi parada a parada.",
      stepUnknown: "No s'ha trobat aquesta estació. Tria'n una de la llista.",
      stepAmbiguous: "Hi ha més d'una estació que coincideix. Tria'n una de la llista.",
      winKicker: "Ruta completada!",
      winText:
        "Has connectat <strong>{origin}</strong> amb <strong>{dest}</strong> en <strong>{stops} parades</strong> ({errorsText}).",
      errorsZero: "sense cap error",
      errorsOne: "1 error",
      errorsMany: "{count} errors",
      loseKicker: "Partida perduda",
      loseText:
        "Has arribat als 5 errors. La ruta cap a <strong>{dest}</strong> s'ha completat al mapa.",
      finish: "Veure resultats",
      resultsEyebrowWin: "Ruta completada",
      resultsEyebrowLose: "Fi de la partida",
      ringTitle: "Vides restants",
      newRecord: "Nou rècord personal!",
      resultStops: "Parades",
      resultErrors: "Errors",
      resultRecord: "Millor ratxa",
      replay: "Torna a jugar",
      share: "Comparteix",
      resultsSource: "Font: xarxa de metro de Barcelona (TMB) · {stations} estacions i {lines} línies",
      footer: "Fet a Barcelona · Dades obertes del metro de TMB",
      shareWin:
        "He completat el trajecte {origin} → {dest} ({stops} parades, {errors}/5 errors) a Ruta Metro!",
      shareLose:
        "M'he quedat a {done} parades al trajecte {origin} → {dest} a Ruta Metro. Ho proves?",
      shareCopied: "Text copiat al porta-retalls!",
      shareFailed: "No s'ha pogut compartir. Prova-ho des d'un navegador modern.",
      perfectTitle: "Maquinista d'elit!",
      perfectText: "Has completat el trajecte sense cap error. Coneixes el metro al detall.",
      greatTitle: "Molt bon trajecte!",
      greatText: "Has arribat al destí amb molt pocs dubtes. El subsòl de Barcelona és teu.",
      goodTitle: "Arribada aconseguida!",
      goodText: "T'ha costat algun transbordament, però has trobat el camí fins al final.",
      loseTitle: "T'has quedat a l'andana",
      loseText: "Has fet els 5 errors permesos. Revisa la ruta i torna-ho a intentar!",
    },
    en: {
      pageTitle: "Ruta Metro · The Barcelona metro game",
      allGames: "Games",
      eyebrow: "Open data · Barcelona",
      titleLead: "Ruta",
      titleAccent: "metro",
      tagline: "Two stations. One journey: name the stops to get from one to the other.",
      intro:
        "You get an origin and a destination station on the Barcelona Metro network. Name the stations you pass along the way. You can make up to 5 mistakes before losing the game.",
      play: "Start playing",
      keyboardHint: "Tip: type a station name and press Enter, or pick it from the list.",
      statStations: "Stations",
      statLines: "Lines",
      statErrors: "Max errors",
      howTitle: "How it works",
      how1Title: "Read the route",
      how1Text: "We give you an origin and destination station along with their lines.",
      how2Title: "Name the stops",
      how2Text: "Type the stations along the route one by one until you reach the destination.",
      how3Title: "Avoid 5 errors",
      how3Text: "Skipping a stop or heading the wrong way adds an error. Five errors end the game.",
      methodSummary: "How is the metro network built?",
      methodText:
        "Lines and stations come from TMB open datasets for the Barcelona Metro network. Station order along each line is computed by projecting stations onto the official line geometry, and both shortest-stop and fewest-transfer routes are accepted.",
      methodSource: "Source: linies_metro.json & estacions_metro.json · Updated: {date}",
      stopsLabel: "Stops",
      errors: "Errors",
      errorsAria: "Errors: {used} of {max}",
      streak: "Streak",
      originLabel: "Origin",
      destLabel: "Destination",
      estimateStops: "~{hops} stops",
      promptPrefix: "From",
      promptSuffix: ", what is the next station?",
      availableLines: "Lines here:",
      inputLabel: "Next station name",
      inputPlaceholder: "Type the next station...",
      submit: "Check",
      routeTitle: "Route",
      chainProgress: "{done} stops made",
      chainPending: "Next stop...",
      mapViewFull: "Full network",
      mapViewRoute: "Focus route",
      mapLabel: "Progressive map of the Barcelona Metro.",
      legendOrigin: "Origin",
      legendPassed: "Stops",
      legendDest: "Destination",
      stepOkBadge: "Correct",
      stepOkText: "Passing through <strong>{station}</strong> ({lines}).",
      stepErrBadge: "Error {count}/5",
      stepNotAdjacent: "<strong>{station}</strong> does not connect directly to <strong>{current}</strong>.",
      stepWrongWay: "<strong>{station}</strong> is not on an optimal path toward <strong>{dest}</strong>.",
      stepInfoBadge: "Notice",
      stepAlreadyVisited: "You already passed <strong>{station}</strong>.",
      stepDestEarly: "You haven't reached <strong>{station}</strong> yet; go stop by stop.",
      stepUnknown: "Station not found. Pick one from the list.",
      stepAmbiguous: "Multiple stations match. Pick one from the list.",
      winKicker: "Route complete!",
      winText:
        "You connected <strong>{origin}</strong> to <strong>{dest}</strong> in <strong>{stops} stops</strong> ({errorsText}).",
      errorsZero: "with zero errors",
      errorsOne: "1 error",
      errorsMany: "{count} errors",
      loseKicker: "Game over",
      loseText:
        "You reached 5 errors. The full route to <strong>{dest}</strong> is now shown on the map.",
      finish: "See results",
      resultsEyebrowWin: "Route complete",
      resultsEyebrowLose: "Game over",
      ringTitle: "Remaining lives",
      newRecord: "New personal record!",
      resultStops: "Stops",
      resultErrors: "Errors",
      resultRecord: "Best streak",
      replay: "Play again",
      share: "Share",
      resultsSource: "Source: Barcelona Metro network (TMB) · {stations} stations and {lines} lines",
      footer: "Made in Barcelona · TMB open metro data",
      shareWin:
        "I completed {origin} → {dest} ({stops} stops, {errors}/5 errors) in Ruta Metro!",
      shareLose:
        "I got {done} stops into {origin} → {dest} in Ruta Metro. Can you make it?",
      shareCopied: "Text copied to clipboard!",
      shareFailed: "Couldn't share. Try again from a modern browser.",
      perfectTitle: "Master conductor!",
      perfectText: "You completed the journey with zero errors. You know the metro inside out.",
      greatTitle: "Smooth journey!",
      greatText: "You reached the destination with barely a detour.",
      goodTitle: "Made it there!",
      goodText: "A few bumps on the tracks, but you found your way to the end.",
      loseTitle: "Stranded on the platform",
      loseText: "You hit the 5-error limit. Check the route and try another trip!",
    },
  };

  // ---------- Data preparation ----------

  const rawData = window.GEOGAME_METRO;

  if (
    !rawData ||
    !Array.isArray(rawData.stations) ||
    rawData.stations.length === 0 ||
    !Array.isArray(rawData.lines) ||
    !Array.isArray(rawData.edges)
  ) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:system-ui;color:#f7f2e8;background:#0b1324;min-height:100vh">No metro data found. Run <code>node scripts/build-metro.mjs</code> to generate metro.js.</p>';
    throw new Error("GEOGAME_METRO is missing or invalid.");
  }

  const stations = rawData.stations;
  const lines = rawData.lines;
  const edges = rawData.edges;
  const lineById = new Map(lines.map((line) => [line.id, line]));
  const referenceDate = rawData.generated ?? "";

  // Build adjacency list & lookup maps
  const adj = Array.from({ length: stations.length }, () => []);
  edges.forEach((edge, edgeIndex) => {
    adj[edge.a].push({ to: edge.b, lines: edge.lines, edgeIndex });
    adj[edge.b].push({ to: edge.a, lines: edge.lines, edgeIndex });
  });

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/l·l/g, "ll")
      .replace(/[·.|'’\-_,/]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const CUSTOM_ALIASES = {
    "placa catalunya": "Catalunya",
    "pl catalunya": "Catalunya",
    "placa espanya": "Espanya",
    "pl espanya": "Espanya",
    "placa de espanya": "Espanya",
    "placa sants": "Plaça de Sants",
    "pl sants": "Plaça de Sants",
    "pl de sants": "Plaça de Sants",
    "pl del centre": "Plaça del Centre",
    "avinguda carrilet": "Av. Carrilet",
    "av carrilet": "Av. Carrilet",
    "hospital bellvitge": "Hospital de Bellvitge",
    "badalona": "Badalona Pompeu Fabra",
    "pompeu fabra": "Badalona Pompeu Fabra",
    "maresme forum": "El Maresme | Fòrum",
    "sant pau": "Sant Pau | Dos de Maig",
    "dos de maig": "Sant Pau | Dos de Maig",
    "hospital de sant pau": "Guinardó | Hospital de Sant Pau",
    "guinardo": "Guinardó | Hospital de Sant Pau",
    "vila olimpica": "Ciutadella | Vila Olímpica",
    "ciutadella": "Ciutadella | Vila Olímpica",
    "torre baro": "Torre Baró | Vallbona",
    "vallbona": "Torre Baró | Vallbona",
    "can tries": "Can Tries | Gornal",
    "gornal": "Can Tries | Gornal",
    "europa fira": "Europa | Fira",
    "el coll": "El Coll | La Teixonera",
    "teixonera": "El Coll | La Teixonera",
    "la teixonera": "El Coll | La Teixonera",
    "zal": "ZAL | Riu Vell",
  };

  const stationIdxByName = new Map(stations.map((s, idx) => [s.name, idx]));
  const exactLookup = new Map();

  stations.forEach((station, idx) => {
    const full = normalizeText(station.name);
    exactLookup.set(full, idx);
    exactLookup.set(full.replace(/\s+/g, ""), idx);

    // Also allow the version with "l·l" -> "l l" just in case
    if (station.name.includes("·")) {
      const spaced = normalizeText(station.name.replace(/·/g, " "));
      exactLookup.set(spaced, idx);
    }

    if (station.name.includes("|")) {
      for (const part of station.name.split("|")) {
        const cleanPart = normalizeText(part);
        // "Fira" is also its own station, so don't alias "Fira" to "Europa | Fira".
        if (cleanPart && cleanPart !== "fira" && !exactLookup.has(cleanPart)) {
          exactLookup.set(cleanPart, idx);
        }
      }
    }
  });

  for (const [alias, targetName] of Object.entries(CUSTOM_ALIASES)) {
    const idx = stationIdxByName.get(targetName);
    if (idx !== undefined) exactLookup.set(alias, idx);
  }

  const searchEntries = stations.map((station, idx) => ({
    idx,
    name: station.name,
    norm: normalizeText(station.name),
    compact: normalizeText(station.name).replace(/\s+/g, ""),
  }));

  // ---------- Routing helpers ----------

  function computeMinHopsTo(destIdx) {
    const dist = new Int16Array(stations.length).fill(-1);
    dist[destIdx] = 0;
    const queue = [destIdx];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const edge of adj[u]) {
        if (dist[edge.to] === -1) {
          dist[edge.to] = dist[u] + 1;
          queue.push(edge.to);
        }
      }
    }
    return dist;
  }

  function computeMinWeightedTo(destIdx) {
    const dist = new Map();
    const queue = [];

    for (const line of stations[destIdx].lines) {
      const key = `${destIdx}|${line}`;
      dist.set(key, 0);
      queue.push({ cost: 0, st: destIdx, line });
    }

    while (queue.length > 0) {
      let bestPos = 0;
      for (let i = 1; i < queue.length; i++) {
        if (queue[i].cost < queue[bestPos].cost) bestPos = i;
      }
      const { cost, st, line } = queue.splice(bestPos, 1)[0];
      const key = `${st}|${line}`;
      if (cost > dist.get(key)) continue;

      for (const otherLine of stations[st].lines) {
        if (otherLine === line) continue;
        const nKey = `${st}|${otherLine}`;
        const nCost = cost + TRANSFER_PENALTY;
        if (!dist.has(nKey) || nCost < dist.get(nKey)) {
          dist.set(nKey, nCost);
          queue.push({ cost: nCost, st, line: otherLine });
        }
      }

      for (const edge of adj[st]) {
        if (!edge.lines.includes(line)) continue;
        const nKey = `${edge.to}|${line}`;
        const nCost = cost + 1;
        if (!dist.has(nKey) || nCost < dist.get(nKey)) {
          dist.set(nKey, nCost);
          queue.push({ cost: nCost, st: edge.to, line });
        }
      }
    }

    return dist;
  }

  function findBestCompletion(startIdx, activeLines, destIdx, forbiddenSet) {
    // Dijkstra avoiding already-visited stations so the revealed path never loops.
    const dist = new Map();
    const prev = new Map();
    const pq = [];

    for (const line of stations[startIdx].lines) {
      const initCost = activeLines.includes(line) ? 0 : TRANSFER_PENALTY;
      const key = `${startIdx}|${line}`;
      dist.set(key, initCost);
      pq.push({ cost: initCost, st: startIdx, line });
    }

    let endKey = null;
    while (pq.length > 0) {
      let bestPos = 0;
      for (let i = 1; i < pq.length; i++) {
        if (pq[i].cost < pq[bestPos].cost) bestPos = i;
      }
      const { cost, st, line } = pq.splice(bestPos, 1)[0];
      const key = `${st}|${line}`;
      if (cost > dist.get(key)) continue;
      if (st === destIdx) {
        endKey = key;
        break;
      }

      for (const edge of adj[st]) {
        if (forbiddenSet.has(edge.to) && edge.to !== destIdx) continue;
        for (const nextLine of edge.lines) {
          const nCost = cost + 1 + (nextLine === line ? 0 : TRANSFER_PENALTY);
          const nKey = `${edge.to}|${nextLine}`;
          if (!dist.has(nKey) || nCost < dist.get(nKey)) {
            dist.set(nKey, nCost);
            prev.set(nKey, { prevKey: key, edgeIndex: edge.edgeIndex, line: nextLine });
            pq.push({ cost: nCost, st: edge.to, line: nextLine });
          }
        }
      }
    }

    if (!endKey) return [];

    const steps = [];
    let cursor = endKey;
    while (prev.has(cursor)) {
      const info = prev.get(cursor);
      const stIdx = Number(cursor.split("|")[0]);
      steps.push({ stationIdx: stIdx, lines: [info.line], edgeIndex: info.edgeIndex });
      cursor = info.prevKey;
    }
    return steps.reverse();
  }

  // Precompute all pairs within [MIN_HOPS, MAX_HOPS] for instant fair sampling
  const candidatePairs = [];
  for (let a = 0; a < stations.length; a++) {
    const dist = computeMinHopsTo(a);
    for (let b = 0; b < stations.length; b++) {
      if (a !== b && dist[b] >= MIN_HOPS && dist[b] <= MAX_HOPS) {
        candidatePairs.push([a, b, dist[b]]);
      }
    }
  }

  // ---------- State ----------

  const state = {
    lang: "ca",
    screen: "start",
    originIdx: -1,
    destIdx: -1,
    currIdx: -1,
    activeLines: [],
    initialHops: 0,
    hopsToDest: null,
    weightedToDest: null,
    visited: new Set(),
    steps: [], // [{ stationIdx, lines, edgeIndex }]
    revealedSteps: [], // remaining steps shown on loss
    errors: 0,
    streak: 0,
    record: 0,
    newRecord: false,
    finished: false,
    won: false,
    lastPairKey: "",
    mapFullView: false,
    activeSuggestion: -1,
    suggestionManuallySelected: false,
    currentSuggestions: [],
    stepFeedback: null, // { kind: 'correct'|'wrong'|'info', badgeKey, badgeParams, textKey, textParams }
  };

  // ---------- DOM ----------

  const $ = (selector) => document.querySelector(selector);

  const dom = {
    start: $("#screen-start"),
    game: $("#screen-game"),
    results: $("#screen-results"),
    playBtn: $("#play-btn"),
    langButtons: [...document.querySelectorAll(".lang-btn")],
    statStations: $("#stat-stations"),
    statLines: $("#stat-lines"),
    statErrors: $("#stat-errors"),
    methodSource: $("#method-source"),
    resultsSource: $("#results-source"),
    stopsDone: $("#stops-done"),
    stopsTotal: $("#stops-total"),
    progress: $("#progress-dots"),
    errorsDots: $("#errors-dots"),
    errorsCount: $("#errors-count"),
    errorsBox: $(".score-item-errors"),
    streak: $("#streak"),
    originName: $("#origin-name"),
    originLines: $("#origin-lines"),
    destName: $("#dest-name"),
    destLines: $("#dest-lines"),
    tripEstimate: $("#trip-estimate"),
    question: $("#game-question"),
    currentName: $("#current-name"),
    currentLines: $("#current-lines"),
    form: $("#station-form"),
    input: $("#station-input"),
    submitBtn: $("#submit-btn"),
    suggestions: $("#suggestions"),
    stepFeedback: $("#step-feedback"),
    stepFeedbackBadge: $("#step-feedback-badge"),
    stepFeedbackText: $("#step-feedback-text"),
    chainHint: $("#chain-hint"),
    routeChain: $("#route-chain"),
    map: $("#map"),
    mapZoomBtn: $("#map-zoom-btn"),
    feedback: $("#feedback"),
    feedbackKicker: $("#feedback-kicker"),
    feedbackText: $("#feedback-text"),
    nextBtn: $("#next-btn"),
    nextLabel: $("#next-btn-label"),
    resultsEyebrow: $("#results-eyebrow"),
    resultScore: $("#result-score"),
    ringValue: $("#ring-value"),
    ringTitle: $("#ring-title"),
    ringTotal: $("#ring-total"),
    resultsTitle: $("#results-title"),
    resultsMessage: $("#results-message"),
    newRecord: $("#new-record"),
    resultStops: $("#result-stops"),
    resultErrors: $("#result-errors"),
    resultRecord: $("#result-record"),
    resultsRoute: $("#results-route"),
    replayBtn: $("#replay-btn"),
    shareBtn: $("#share-btn"),
    confetti: $("#confetti"),
    toast: $("#toast"),
  };

  // ---------- Helpers ----------

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const locale = () => (state.lang === "ca" ? "ca-ES" : "en-GB");

  const formatNumber = (value) =>
    new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(value);

  const formatDate = (value) => {
    if (!value) return "—";
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(`${value}T00:00:00Z`)
      : new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(locale(), { dateStyle: "long", timeZone: "UTC" }).format(date);
  };

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&": return "&amp;";
        case "<": return "&lt;";
        case ">": return "&gt;";
        case '"': return "&quot;";
        default: return "&#39;";
      }
    });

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

  function readRecord() {
    const raw = Number.parseInt(readStored(STORAGE_RECORD) ?? "0", 10);
    return Number.isFinite(raw) ? Math.max(0, raw) : 0;
  }

  function bump(element) {
    element.classList.remove("bump");
    void element.offsetWidth;
    element.classList.add("bump");
  }

  function restartAnimation(element) {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  }

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toast.classList.remove("is-visible"), 2600);
  }

  function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) {
      element.setAttribute(name, value);
    }
    return element;
  }

  function createLinePills(lineIds) {
    const frag = document.createDocumentFragment();
    for (const id of lineIds) {
      const info = lineById.get(id);
      const pill = document.createElement("span");
      pill.className = "line-pill";
      pill.textContent = id;
      if (info) {
        pill.style.backgroundColor = info.color;
        pill.style.color = info.textColor;
      }
      frag.appendChild(pill);
    }
    return frag;
  }

  // ---------- Language ----------

  function initialLanguage() {
    const stored = readStored(STORAGE_LANG);
    if (stored === "ca" || stored === "en") return stored;
    const browser = (navigator.language || "en").toLowerCase();
    return /^(ca|es)/.test(browser) ? "ca" : "en";
  }

  function setLanguage(lang, persist = true) {
    if (!I18N[lang]) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    if (persist) writeStored(STORAGE_LANG, lang);

    dom.langButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (key && I18N[lang][key] !== undefined) element.textContent = t(key);
    });

    document.title = t("pageTitle");
    dom.input.placeholder = t("inputPlaceholder");
    dom.map.setAttribute("aria-label", t("mapLabel"));
    updateDataTexts();

    if (state.screen === "game") {
      updateMapToggleLabel();
      updateErrorsHud();
      renderTripBanner();
      renderChain();
      if (state.stepFeedback) renderStepFeedback();
      if (state.finished) renderEndFeedback();
    }

    if (state.screen === "results") {
      renderResults(false);
    }
  }

  function updateDataTexts() {
    dom.statStations.textContent = formatNumber(stations.length);
    dom.statLines.textContent = formatNumber(lines.length);
    dom.statErrors.textContent = formatNumber(MAX_ERRORS);
    dom.ringTotal.textContent = `/ ${MAX_ERRORS}`;
    dom.methodSource.textContent = t("methodSource", { date: formatDate(referenceDate) });
    dom.resultsSource.textContent = t("resultsSource", {
      stations: formatNumber(stations.length),
      lines: formatNumber(lines.length),
    });
  }

  // ---------- Map rendering ----------

  let ghostLinesLayer = null;
  let ghostStationsLayer = null;
  let revealedEdgesLayer = null;
  let routeEdgesLayer = null;
  let stationsLayer = null;
  let labelsLayer = null;

  function buildBaseMap() {
    const ghostLines = svgElement("g", { class: "ghost-lines-layer", "aria-hidden": "true" });
    const ghostStations = svgElement("g", { class: "ghost-stations-layer", "aria-hidden": "true" });
    const revealedEdges = svgElement("g", { class: "revealed-edges-layer", "aria-hidden": "true" });
    const routeEdges = svgElement("g", { class: "route-edges-layer", "aria-hidden": "true" });
    const activeStations = svgElement("g", { class: "active-stations-layer", "aria-hidden": "true" });
    const labels = svgElement("g", { class: "labels-layer", "aria-hidden": "true" });

    for (const line of lines) {
      ghostLines.appendChild(
        svgElement("path", {
          d: line.path,
          class: "ghost-line",
          stroke: line.color,
        })
      );
    }

    for (const station of stations) {
      ghostStations.appendChild(
        svgElement("circle", {
          cx: String(station.x),
          cy: String(station.y),
          class: "ghost-station",
        })
      );
    }

    ghostLinesLayer = ghostLines;
    ghostStationsLayer = ghostStations;
    revealedEdgesLayer = revealedEdges;
    routeEdgesLayer = routeEdges;
    stationsLayer = activeStations;
    labelsLayer = labels;

    dom.map.replaceChildren(
      ghostLines,
      ghostStations,
      revealedEdges,
      routeEdges,
      activeStations,
      labels
    );
  }

  function computeRouteViewBox() {
    const fullW = rawData.width;
    const fullH = rawData.height;

    if (state.mapFullView || state.originIdx < 0 || state.destIdx < 0) {
      return { x: 0, y: 0, w: fullW, h: fullH };
    }

    const focusIndices = [
      state.originIdx,
      state.destIdx,
      ...state.steps.map((s) => s.stationIdx),
      ...state.revealedSteps.map((s) => s.stationIdx),
    ];

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const idx of focusIndices) {
      const st = stations[idx];
      minX = Math.min(minX, st.x);
      maxX = Math.max(maxX, st.x);
      minY = Math.min(minY, st.y);
      maxY = Math.max(maxY, st.y);
    }

    const spanX = Math.max(4200, (maxX - minX) * 1.55 + 2200);
    const spanY = Math.max(5100, (maxY - minY) * 1.55 + 2200);
    const aspect = fullW / fullH;

    let vw = spanX;
    let vh = spanY;
    if (vw / vh < aspect) vw = vh * aspect;
    else vh = vw / aspect;

    vw = Math.min(vw, fullW);
    vh = Math.min(vh, fullH);

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const vx = Math.max(0, Math.min(fullW - vw, cx - vw / 2));
    const vy = Math.max(0, Math.min(fullH - vh, cy - vh / 2));

    return { x: Math.round(vx), y: Math.round(vy), w: Math.round(vw), h: Math.round(vh) };
  }

  function renderMap() {
    const vb = computeRouteViewBox();
    dom.map.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);

    const scale = vb.w / rawData.width;
    const ghostStroke = Math.max(36, Math.round(90 * scale));
    const ghostRadius = Math.max(32, Math.round(80 * scale));
    const routeStroke = Math.max(70, Math.round(170 * scale));
    const endpointRadius = Math.max(105, Math.round(240 * scale));
    const stepRadius = Math.max(78, Math.round(180 * scale));
    const dotStroke = Math.max(24, Math.round(58 * scale));
    const fontSize = Math.max(210, Math.round(520 * scale));
    const labelStroke = Math.max(48, Math.round(125 * scale));
    const labelOffset = Math.round(endpointRadius * 1.35 + fontSize * 0.12);

    for (const el of ghostLinesLayer.children) {
      el.setAttribute("stroke-width", String(ghostStroke));
    }
    for (const el of ghostStationsLayer.children) {
      el.setAttribute("r", String(ghostRadius));
    }

    routeEdgesLayer.replaceChildren();
    revealedEdgesLayer.replaceChildren();
    stationsLayer.replaceChildren();
    labelsLayer.replaceChildren();

    for (const step of state.steps) {
      const edge = edges[step.edgeIndex];
      const lineInfo = lineById.get(step.lines[0]);
      routeEdgesLayer.appendChild(
        svgElement("path", {
          d: edge.path,
          class: "route-edge",
          stroke: lineInfo ? lineInfo.color : "#ffffff",
          "stroke-width": String(routeStroke),
        })
      );
    }

    for (const step of state.revealedSteps) {
      const edge = edges[step.edgeIndex];
      const lineInfo = lineById.get(step.lines[0]);
      revealedEdgesLayer.appendChild(
        svgElement("path", {
          d: edge.path,
          class: "route-edge is-revealed",
          stroke: lineInfo ? lineInfo.color : "#ff6079",
          "stroke-width": String(Math.round(routeStroke * 0.85)),
        })
      );
    }

    const drawnStations = new Set();
    const drawNode = (idx, roleClass, radius, showLabel) => {
      if (drawnStations.has(idx)) return;
      drawnStations.add(idx);
      const st = stations[idx];

      stationsLayer.appendChild(
        svgElement("circle", {
          cx: String(st.x),
          cy: String(st.y),
          r: String(radius),
          "stroke-width": String(dotStroke),
          class: `station-dot ${roleClass}`,
        })
      );

      if (!showLabel) return;

      // Smart label anchor so labels near viewBox edges stay inside
      const relX = (st.x - vb.x) / vb.w;
      const relY = (st.y - vb.y) / vb.h;
      const anchor = relX > 0.72 ? "end" : relX < 0.28 ? "start" : "middle";
      const dx = anchor === "start" ? labelOffset * 0.6 : anchor === "end" ? -labelOffset * 0.6 : 0;
      const dy = relY < 0.16 ? labelOffset * 1.45 : -labelOffset;

      const label = svgElement("text", {
        x: String(Math.round(st.x + dx)),
        y: String(Math.round(st.y + dy)),
        "text-anchor": anchor,
        "font-size": String(fontSize),
        "stroke-width": String(labelStroke),
        class: `station-label ${roleClass}`,
      });
      label.textContent = st.name;
      labelsLayer.appendChild(label);
    };

    drawNode(state.originIdx, "is-origin", endpointRadius, true);
    drawNode(state.destIdx, "is-dest", endpointRadius, true);

    for (let i = 0; i < state.steps.length; i++) {
      const step = state.steps[i];
      if (step.stationIdx === state.destIdx) continue;
      const isCurrent = !state.finished && step.stationIdx === state.currIdx;
      drawNode(
        step.stationIdx,
        isCurrent ? "is-current" : "is-step",
        isCurrent ? Math.round(stepRadius * 1.15) : stepRadius,
        true
      );
    }

    for (const step of state.revealedSteps) {
      if (step.stationIdx === state.destIdx) continue;
      drawNode(step.stationIdx, "is-revealed", Math.round(stepRadius * 0.92), true);
    }
  }

  function updateMapToggleLabel() {
    dom.mapZoomBtn.textContent = t(state.mapFullView ? "mapViewRoute" : "mapViewFull");
  }

  // ---------- Screens & HUD ----------

  function showScreen(screen) {
    state.screen = screen;
    dom.start.hidden = screen !== "start";
    dom.game.hidden = screen !== "game";
    dom.results.hidden = screen !== "results";
    if (screen !== "game") dom.feedback.hidden = true;
    document.body.dataset.screen = screen;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderTripBanner() {
    if (state.originIdx < 0 || state.destIdx < 0) return;
    const origin = stations[state.originIdx];
    const dest = stations[state.destIdx];
    const current = stations[state.currIdx];

    dom.originName.textContent = origin.name;
    dom.originLines.replaceChildren(createLinePills(origin.lines));
    dom.destName.textContent = dest.name;
    dom.destLines.replaceChildren(createLinePills(dest.lines));
    dom.tripEstimate.textContent = t("estimateStops", { hops: state.initialHops });

    dom.currentName.textContent = current.name;
    dom.currentLines.replaceChildren(createLinePills(state.activeLines));

    const done = state.steps.length;
    const estTotal = Math.max(state.initialHops, done);
    dom.stopsDone.textContent = String(done);
    dom.stopsTotal.textContent = String(estTotal);
    dom.chainHint.textContent = t("chainProgress", { done });

    renderProgressDots(done, estTotal);
  }

  function renderProgressDots(done, total) {
    const segments = [];
    for (let i = 0; i < total; i++) {
      const seg = document.createElement("li");
      seg.className = "progress-seg";
      if (i < done) seg.classList.add("is-hit");
      else if (i === done && !state.finished) seg.classList.add("is-current");
      else if (state.finished && !state.won) seg.classList.add("is-miss");
      segments.push(seg);
    }
    dom.progress.replaceChildren(...segments);
  }

  function updateErrorsHud() {
    const dots = [...dom.errorsDots.children];
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-used", idx < state.errors);
    });
    dom.errorsDots.setAttribute("aria-label", t("errorsAria", { used: state.errors, max: MAX_ERRORS }));
    dom.errorsCount.textContent = `${state.errors}/${MAX_ERRORS}`;
    dom.errorsBox.classList.toggle("has-danger", state.errors >= MAX_ERRORS - 1);
    dom.streak.textContent = String(state.streak);
  }

  function renderChain() {
    const items = [];
    const addNode = (stationIdx, classes) => {
      const st = stations[stationIdx];
      const li = document.createElement("li");
      li.className = `chain-node ${classes}`;

      const nameSpan = document.createElement("span");
      nameSpan.className = "chain-node-name";
      nameSpan.textContent = st.name;

      const pills = document.createElement("span");
      pills.className = "line-pills";
      pills.appendChild(createLinePills(st.lines));

      li.append(nameSpan, pills);
      items.push(li);
    };

    const addEdge = (lineIds, extraClass = "") => {
      const li = document.createElement("li");
      li.className = `chain-edge ${extraClass}`;
      if (lineIds && lineIds.length > 0) {
        const info = lineById.get(lineIds[0]);
        if (info) li.style.setProperty("--edge-color", info.color);
        li.appendChild(createLinePills(lineIds));
      }
      items.push(li);
    };

    addNode(state.originIdx, "is-origin");

    for (const step of state.steps) {
      addEdge(step.lines);
      const isDest = step.stationIdx === state.destIdx;
      const isCurrent = !state.finished && step.stationIdx === state.currIdx;
      addNode(
        step.stationIdx,
        isDest ? "is-dest is-reached" : isCurrent ? "is-current" : ""
      );
    }

    if (!state.finished) {
      addEdge(null, "is-pending");
      const pending = document.createElement("li");
      pending.className = "chain-node is-pending";
      const pName = document.createElement("span");
      pName.className = "chain-node-name";
      pName.textContent = t("chainPending");
      pending.appendChild(pName);
      items.push(pending);

      addEdge(null, "is-pending");
      addNode(state.destIdx, "is-dest");
    } else if (!state.won && state.revealedSteps.length > 0) {
      for (const step of state.revealedSteps) {
        addEdge(step.lines, "is-revealed");
        const isDest = step.stationIdx === state.destIdx;
        addNode(step.stationIdx, isDest ? "is-dest" : "is-revealed");
      }
    }

    dom.routeChain.replaceChildren(...items);
  }

  function setStepFeedback(kind, badgeKey, badgeParams, textKey, textParams) {
    state.stepFeedback = { kind, badgeKey, badgeParams, textKey, textParams };
    renderStepFeedback();
  }

  function renderStepFeedback() {
    const fb = state.stepFeedback;
    if (!fb) {
      dom.stepFeedback.hidden = true;
      return;
    }
    dom.stepFeedback.hidden = false;
    dom.stepFeedback.className = `step-feedback is-${fb.kind}`;
    dom.stepFeedbackBadge.textContent = t(fb.badgeKey, fb.badgeParams);
    dom.stepFeedbackText.innerHTML = t(fb.textKey, fb.textParams);
    restartAnimation(dom.stepFeedback);
  }

  function renderEndFeedback() {
    dom.feedback.hidden = false;
    dom.feedback.classList.toggle("is-correct", state.won);
    dom.feedback.classList.toggle("is-wrong", !state.won);
    restartAnimation(dom.feedback);

    if (state.won) {
      const errorsText =
        state.errors === 0
          ? t("errorsZero")
          : state.errors === 1
          ? t("errorsOne")
          : t("errorsMany", { count: state.errors });

      dom.feedbackKicker.textContent = t("winKicker");
      dom.feedbackText.innerHTML = t("winText", {
        origin: escapeHtml(stations[state.originIdx].name),
        dest: escapeHtml(stations[state.destIdx].name),
        stops: state.steps.length,
        errorsText,
      });
    } else {
      dom.feedbackKicker.textContent = t("loseKicker");
      dom.feedbackText.innerHTML = t("loseText", {
        dest: escapeHtml(stations[state.destIdx].name),
      });
    }
  }

  // ---------- Autocomplete ----------

  function closeSuggestions() {
    state.activeSuggestion = -1;
    state.suggestionManuallySelected = false;
    state.currentSuggestions = [];
    dom.suggestions.hidden = true;
    dom.suggestions.replaceChildren();
    dom.input.setAttribute("aria-expanded", "false");
  }

  function findSuggestions(query) {
    const norm = normalizeText(query);
    if (!norm) return [];

    const scored = [];
    for (const entry of searchEntries) {
      if (entry.norm === norm || entry.compact === norm.replace(/\s+/g, "")) {
        scored.push({ entry, score: 0 });
      } else if (entry.norm.startsWith(norm)) {
        scored.push({ entry, score: 1 });
      } else if (entry.norm.split(" ").some((word) => word.startsWith(norm))) {
        scored.push({ entry, score: 2 });
      } else if (entry.norm.includes(norm)) {
        scored.push({ entry, score: 3 });
      }
    }

    scored.sort((a, b) => a.score - b.score || a.entry.name.localeCompare(b.entry.name, "ca"));
    return scored.slice(0, 6).map((item) => item.entry);
  }

  function renderSuggestions() {
    const list = findSuggestions(dom.input.value);
    state.currentSuggestions = list;
    state.activeSuggestion = list.length > 0 ? 0 : -1;
    state.suggestionManuallySelected = false;

    if (list.length === 0 || state.finished) {
      closeSuggestions();
      return;
    }

    const items = list.map((entry, index) => {
      const li = document.createElement("li");
      li.className = "suggestion-item";
      if (index === state.activeSuggestion) li.classList.add("is-active");
      li.role = "option";
      li.id = `suggestion-${index}`;
      li.textContent = entry.name;
      li.addEventListener("mousedown", (event) => {
        event.preventDefault();
        pickSuggestion(index);
      });
      return li;
    });

    dom.suggestions.replaceChildren(...items);
    dom.suggestions.hidden = false;
    dom.input.setAttribute("aria-expanded", "true");
  }

  function updateSuggestionHighlight() {
    const children = [...dom.suggestions.children];
    children.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === state.activeSuggestion);
    });
  }

  function pickSuggestion(index) {
    const chosen = state.currentSuggestions[index];
    if (!chosen) return;
    dom.input.value = chosen.name;
    closeSuggestions();
    submitGuess(chosen.idx);
  }

  function resolveStationInput(raw) {
    const norm = normalizeText(raw);
    if (!norm) return { status: "empty" };

    if (exactLookup.has(norm)) {
      return { status: "found", idx: exactLookup.get(norm) };
    }
    const compact = norm.replace(/\s+/g, "");
    if (exactLookup.has(compact)) {
      return { status: "found", idx: exactLookup.get(compact) };
    }

    const matches = findSuggestions(raw);
    if (matches.length === 1) {
      return { status: "found", idx: matches[0].idx };
    }
    if (matches.length > 1) {
      return { status: "ambiguous" };
    }
    return { status: "unknown" };
  }

  // ---------- Game flow ----------

  function pickPair() {
    for (let attempt = 0; attempt < 25; attempt++) {
      const pick = candidatePairs[Math.floor(Math.random() * candidatePairs.length)];
      const key = `${pick[0]}-${pick[1]}`;
      if (key !== state.lastPairKey) {
        state.lastPairKey = key;
        return pick;
      }
    }
    return candidatePairs[0];
  }

  function startGame() {
    const [originIdx, destIdx, hops] = pickPair();
    state.originIdx = originIdx;
    state.destIdx = destIdx;
    state.currIdx = originIdx;
    state.activeLines = [...stations[originIdx].lines];
    state.initialHops = hops;
    state.hopsToDest = computeMinHopsTo(destIdx);
    state.weightedToDest = computeMinWeightedTo(destIdx);
    state.visited = new Set([originIdx]);
    state.steps = [];
    state.revealedSteps = [];
    state.errors = 0;
    state.newRecord = false;
    state.finished = false;
    state.won = false;
    state.stepFeedback = null;
    state.mapFullView = false;

    dom.confetti.replaceChildren();
    dom.stepFeedback.hidden = true;
    dom.feedback.hidden = true;
    dom.input.value = "";
    dom.input.disabled = false;
    dom.submitBtn.disabled = false;
    closeSuggestions();

    showScreen("game");
    updateMapToggleLabel();
    updateErrorsHud();
    renderTripBanner();
    renderChain();
    renderMap();

    window.setTimeout(() => {
      if (state.screen === "game" && !state.finished) {
        dom.input.focus({ preventScroll: true });
      }
    }, 60);
  }

  function isValidNextStep(edge) {
    const nextIdx = edge.to;

    // 1. Minimum-hop shortest path step
    if (state.hopsToDest[nextIdx] < state.hopsToDest[state.currIdx]) {
      return true;
    }

    // 2. Minimum-weighted (hops + transfer penalty) path step
    let bestHere = Infinity;
    for (const line of stations[state.currIdx].lines) {
      const w = state.weightedToDest.get(`${state.currIdx}|${line}`);
      if (w === undefined) continue;
      const total = w + (state.activeLines.includes(line) ? 0 : TRANSFER_PENALTY);
      if (total < bestHere) bestHere = total;
    }

    for (const line of edge.lines) {
      const nextW = state.weightedToDest.get(`${nextIdx}|${line}`);
      if (nextW === undefined) continue;
      const costViaNext = 1 + (state.activeLines.includes(line) ? 0 : TRANSFER_PENALTY) + nextW;
      if (costViaNext === bestHere) return true;
    }

    return false;
  }

  function submitGuess(forcedIdx = null) {
    if (state.finished) return;

    let guessIdx = forcedIdx;
    if (guessIdx === null) {
      const resolved = resolveStationInput(dom.input.value);
      if (resolved.status === "empty") return;
      if (resolved.status === "unknown") {
        setStepFeedback("info", "stepInfoBadge", null, "stepUnknown", null);
        return;
      }
      if (resolved.status === "ambiguous") {
        setStepFeedback("info", "stepInfoBadge", null, "stepAmbiguous", null);
        renderSuggestions();
        return;
      }
      guessIdx = resolved.idx;
    }

    closeSuggestions();
    dom.input.value = "";

    const guessStation = stations[guessIdx];
    const currentStation = stations[state.currIdx];
    const destStation = stations[state.destIdx];

    if (state.visited.has(guessIdx)) {
      setStepFeedback("info", "stepInfoBadge", null, "stepAlreadyVisited", {
        station: escapeHtml(guessStation.name),
      });
      return;
    }

    if (guessIdx === state.destIdx) {
      setStepFeedback("info", "stepInfoBadge", null, "stepDestEarly", {
        station: escapeHtml(destStation.name),
      });
      return;
    }

    const edge = adj[state.currIdx].find((item) => item.to === guessIdx);
    if (!edge) {
      registerError("stepNotAdjacent", {
        station: escapeHtml(guessStation.name),
        current: escapeHtml(currentStation.name),
      });
      return;
    }

    if (!isValidNextStep(edge)) {
      registerError("stepWrongWay", {
        station: escapeHtml(guessStation.name),
        dest: escapeHtml(destStation.name),
      });
      return;
    }

    // Valid step!
    const keptLines = edge.lines.filter((line) => state.activeLines.includes(line));
    const stepLines = keptLines.length > 0 ? keptLines : [...edge.lines];

    state.currIdx = guessIdx;
    state.activeLines = stepLines;
    state.visited.add(guessIdx);
    state.steps.push({ stationIdx: guessIdx, lines: stepLines, edgeIndex: edge.edgeIndex });

    // Check if the player has reached a station directly adjacent to Destination
    const finalEdge = adj[guessIdx].find((item) => item.to === state.destIdx);
    if (finalEdge) {
      const finalKept = finalEdge.lines.filter((line) => state.activeLines.includes(line));
      const finalLines = finalKept.length > 0 ? finalKept : [...finalEdge.lines];
      state.currIdx = state.destIdx;
      state.activeLines = finalLines;
      state.visited.add(state.destIdx);
      state.steps.push({
        stationIdx: state.destIdx,
        lines: finalLines,
        edgeIndex: finalEdge.edgeIndex,
      });

      finishGame(true);
      return;
    }

    setStepFeedback("correct", "stepOkBadge", null, "stepOkText", {
      station: escapeHtml(guessStation.name),
      lines: stepLines.join(", "),
    });

    renderTripBanner();
    renderChain();
    renderMap();
    dom.input.focus({ preventScroll: true });
  }

  function registerError(messageKey, params) {
    state.errors += 1;
    updateErrorsHud();
    bump(dom.errorsCount);

    setStepFeedback(
      "wrong",
      "stepErrBadge",
      { count: state.errors },
      messageKey,
      params
    );

    if (state.errors >= MAX_ERRORS) {
      finishGame(false);
    } else {
      dom.input.focus({ preventScroll: true });
    }
  }

  function finishGame(won) {
    state.finished = true;
    state.won = won;
    dom.input.disabled = true;
    dom.submitBtn.disabled = true;
    closeSuggestions();

    if (won) {
      state.streak += 1;
      if (state.streak > state.record) {
        state.record = state.streak;
        state.newRecord = true;
        writeStored(STORAGE_RECORD, String(state.record));
      }
      dom.stepFeedback.hidden = true;
    } else {
      state.streak = 0;
      state.revealedSteps = findBestCompletion(
        state.currIdx,
        state.activeLines,
        state.destIdx,
        state.visited
      );
    }

    updateErrorsHud();
    renderTripBanner();
    renderChain();
    renderMap();
    renderEndFeedback();

    window.setTimeout(() => dom.nextBtn.focus({ preventScroll: true }), 120);
  }

  // ---------- Results & sharing ----------

  function resultTier(won, errors) {
    if (!won) return { title: "loseTitle", text: "loseText", cls: "tier-low" };
    if (errors === 0) return { title: "perfectTitle", text: "perfectText", cls: "" };
    if (errors <= 2) return { title: "greatTitle", text: "greatText", cls: "" };
    return { title: "goodTitle", text: "goodText", cls: "tier-mid" };
  }

  function renderResults(animate = true) {
    const lives = state.won ? MAX_ERRORS - state.errors : 0;
    const tier = resultTier(state.won, state.errors);

    dom.resultsEyebrow.textContent = t(state.won ? "resultsEyebrowWin" : "resultsEyebrowLose");
    dom.ringTitle.textContent = t("ringTitle");
    dom.resultScore.textContent = String(lives);
    dom.resultsTitle.textContent = t(tier.title);
    dom.resultsMessage.textContent = t(tier.text);
    dom.newRecord.hidden = !state.newRecord;

    dom.resultStops.textContent = String(state.steps.length);
    dom.resultErrors.textContent = String(state.errors);
    dom.resultRecord.textContent = String(state.record);

    const routeFrag = document.createDocumentFragment();
    const allStops = [
      { idx: state.originIdx, missed: false },
      ...state.steps.map((s) => ({ idx: s.stationIdx, missed: false })),
      ...state.revealedSteps.map((s) => ({ idx: s.stationIdx, missed: true })),
    ];

    allStops.forEach((stop, index) => {
      if (index > 0) {
        const arrow = document.createElement("span");
        arrow.className = "results-route-arrow";
        arrow.textContent = "→";
        routeFrag.appendChild(arrow);
      }
      const span = document.createElement("span");
      span.className = `results-route-stop${stop.missed ? " is-missed" : ""}`;
      span.textContent = stations[stop.idx].name;
      routeFrag.appendChild(span);
    });
    dom.resultsRoute.replaceChildren(routeFrag);

    const targetOffset = 100 - (lives / MAX_ERRORS) * 100;
    dom.ringValue.classList.remove("tier-mid", "tier-low");
    if (tier.cls) dom.ringValue.classList.add(tier.cls);

    if (animate && !reducedMotion.matches) {
      dom.ringValue.style.strokeDashoffset = "100";
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          dom.ringValue.style.strokeDashoffset = String(targetOffset);
        });
      });
    } else {
      dom.ringValue.style.strokeDashoffset = String(targetOffset);
    }

    if (animate && state.won && !reducedMotion.matches) {
      launchConfetti(state.errors === 0 || state.newRecord ? 72 : 40);
    }
  }

  function showResults() {
    showScreen("results");
    renderResults(true);
  }

  function launchConfetti(count) {
    const colors = ["#ff7a59", "#f5c451", "#3bd8c5", "#4ade9d", "#f7f2e8"];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      const size = 6 + Math.random() * 6;
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.width = `${size}px`;
      piece.style.height = `${size * (0.55 + Math.random() * 0.7)}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${2.1 + Math.random() * 1.9}s`;
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 240}px`);
      piece.style.setProperty("--spin", `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)}deg`);
      fragment.appendChild(piece);
    }

    dom.confetti.replaceChildren(fragment);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* Fall through to the legacy method. */
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-1000px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      textarea.remove();
      return ok;
    } catch {
      return false;
    }
  }

  async function shareScore() {
    const origin = stations[state.originIdx].name;
    const dest = stations[state.destIdx].name;
    const text = state.won
      ? t("shareWin", { origin, dest, stops: state.steps.length, errors: state.errors })
      : t("shareLose", { origin, dest, done: state.steps.length });
    const shareData = { title: "Ruta Metro", text, url: window.location.href };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }

    const copied = await copyText(`${text} ${window.location.href}`);
    showToast(t(copied ? "shareCopied" : "shareFailed"));
  }

  // ---------- Events ----------

  dom.playBtn.addEventListener("click", startGame);
  dom.nextBtn.addEventListener("click", showResults);
  dom.replayBtn.addEventListener("click", startGame);
  dom.shareBtn.addEventListener("click", shareScore);

  dom.mapZoomBtn.addEventListener("click", () => {
    state.mapFullView = !state.mapFullView;
    updateMapToggleLabel();
    renderMap();
  });

  dom.form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!dom.suggestions.hidden && state.activeSuggestion >= 0) {
      if (state.suggestionManuallySelected) {
        pickSuggestion(state.activeSuggestion);
        return;
      }
      const exact = exactLookup.get(normalizeText(dom.input.value));
      if (exact !== undefined) {
        submitGuess(exact);
      } else {
        pickSuggestion(state.activeSuggestion);
      }
      return;
    }
    submitGuess();
  });

  dom.input.addEventListener("input", () => {
    renderSuggestions();
  });

  dom.input.addEventListener("keydown", (event) => {
    if (dom.suggestions.hidden) return;
    const total = state.currentSuggestions.length;
    if (total === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      state.activeSuggestion = (state.activeSuggestion + 1) % total;
      state.suggestionManuallySelected = true;
      updateSuggestionHighlight();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.activeSuggestion = (state.activeSuggestion - 1 + total) % total;
      state.suggestionManuallySelected = true;
      updateSuggestionHighlight();
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  });

  document.addEventListener("click", (event) => {
    if (!dom.form.contains(event.target)) {
      closeSuggestions();
    }
  });

  dom.langButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (state.screen === "game" && state.finished && event.key === "Enter") {
      event.preventDefault();
      showResults();
    } else if (state.screen === "results" && event.key.toLowerCase() === "r") {
      event.preventDefault();
      startGame();
    }
  });

  // ---------- Init ----------

  state.record = readRecord();
  buildBaseMap();
  setLanguage(initialLanguage(), false);
  showScreen("start");
})();
