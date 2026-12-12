/* =========================================================
   Troba el Barri · El mapa dels barris de Barcelona
   Vanilla JS, no build step required.
   ========================================================= */

(() => {
  "use strict";

  const ROUNDS = 5;
  const MAX_ATTEMPTS = 3;
  const MAX_SCORE = ROUNDS * MAX_ATTEMPTS;
  const STORAGE_LANG = "geogame.lang";
  const STORAGE_RECORD = "trobabarri.record";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const I18N = {
    ca: {
      pageTitle: "Troba el Barri · El mapa dels barris de Barcelona",
      allGames: "Jocs",
      eyebrow: "Dades obertes · Barcelona",
      titleFind: "Troba",
      titleBarri: "el barri",
      tagline: "Et diem un barri. Tu l'has de trobar al mapa de Barcelona.",
      intro:
        "Els 73 barris i els 10 districtes de la ciutat, dibuixats amb les dades obertes de límits administratius. Cinc rondes i tres intents per barri: com menys intents necessitis, més punts sumes.",
      play: "Comença a jugar",
      keyboardHint: "Consell: també pots recórrer els barris amb el teclat i prémer Enter.",
      statBarris: "Barris",
      statDistrictes: "Districtes",
      statRounds: "Rondes",
      howTitle: "Com funciona",
      how1Title: "Llegeix el barri",
      how1Text: "A cada ronda et direm el nom d'un barri de Barcelona.",
      how2Title: "Situa'l al mapa",
      how2Text:
        "Fes clic a la zona que creguis correcta. Tens tres intents i les línies gruixudes separen districtes.",
      how3Title: "Suma punts",
      how3Text:
        "Fes 5 rondes. Cada encert val 3, 2 o 1 punt segons els intents que necessitis.",
      methodSummary: "D'on surt aquest mapa?",
      methodText:
        "El dibuix dels barris i districtes prové dels fitxers oficials de límits administratius de Barcelona. Les geometries ETRS89 s'han projectat en planta i simplificat per dibuixar-les com a SVG. Les línies més gruixudes marquen els límits dels 10 districtes.",
      methodSource: "Font: BarcelonaCiutat_Barris.json i BarcelonaCiutat_Districtes.json · Actualitzat: {date}",
      mapLabel: "Mapa dels barris de Barcelona. Fes clic al barri que et demanem.",
      round: "Ronda",
      score: "Punts",
      streak: "Ratxa",
      attempts: "Intents",
      attemptsLeft: "Intents restants: {left}",
      questionLead: "Troba",
      questionTail: "al mapa",
      questionSub: "Fes clic al barri correcte. Tens 3 intents.",
      legendBarris: "Barris",
      legendDistrictes: "Districtes",
      next: "Següent",
      finish: "Veure resultats",
      correctKicker: "Encertat",
      retryKicker: "Torna-ho a provar",
      failedKicker: "Sense intents",
      correctText: "Encertat! <strong>{name}</strong> · Districte: <strong>{district}</strong>.",
      retryTextOne:
        "No és <strong>{chosen}</strong>. Et queda <strong>1 intent</strong>.",
      retryTextMany:
        "No és <strong>{chosen}</strong>. Et queden <strong>{left} intents</strong>.",
      failedText:
        "T'has quedat sense intents. Era <strong>{name}</strong> · Districte: <strong>{district}</strong>.",
      pointsGained: "+{points} punts",
      resultsEyebrow: "Partida completada",
      ringTitle: "Puntuació de la partida",
      newRecord: "Nou rècord personal!",
      resultCorrect: "Punts",
      resultStreak: "Millor ratxa",
      resultRecord: "Rècord",
      replay: "Torna a jugar",
      share: "Comparteix",
      resultsSource: "Font: límits administratius de Barcelona · {barris} barris i {districtes} districtes",
      footer: "Fet a Barcelona · Dades obertes de barris i districtes",
      shareText:
        "He fet {score}/{max} punts a Troba el Barri, el joc del mapa de Barcelona. I tu?",
      shareCopied: "Text copiat al porta-retalls!",
      shareFailed: "No s'ha pogut compartir. Prova-ho des d'un navegador modern.",
      perfectTitle: "Cartògraf d'elit!",
      perfectText:
        "Has encertat els 5 barris amb molt pocs intents. Ets oficialment un expert en el mapa de Barcelona.",
      greatTitle: "Molt bona orientació!",
      greatText: "Tens el mapa de la ciutat al cap. Només se t'ha escapat algun barri petit.",
      goodTitle: "Bona feina!",
      goodText: "Una bona lectura dels districtes. Segur que a la propera puges de nivell.",
      okayTitle: "No està malament",
      okayText: "A mig camí. Torna-hi i mira de necessitar menys intents.",
      lowTitle: "A seguir explorant",
      lowText: "Barcelona té molts barris amagats. Torna-ho a provar i fixa't en els districtes.",
    },
    en: {
      pageTitle: "Troba el Barri · The Barcelona neighbourhood map game",
      allGames: "Games",
      eyebrow: "Open data · Barcelona",
      titleFind: "Troba",
      titleBarri: "el barri",
      tagline: "We name a neighbourhood. You find it on the map of Barcelona.",
      intro:
        "The city's 73 neighbourhoods and 10 districts, drawn from open administrative boundary data. Five rounds and three attempts per neighbourhood: the fewer attempts you need, the more points you score.",
      play: "Start playing",
      keyboardHint: "Tip: you can also move through the neighbourhoods with the keyboard and press Enter.",
      statBarris: "Neighbourhoods",
      statDistrictes: "Districts",
      statRounds: "Rounds",
      howTitle: "How it works",
      how1Title: "Read the name",
      how1Text: "Each round we give you the name of a Barcelona neighbourhood.",
      how2Title: "Find it on the map",
      how2Text:
        "Click the area you think is right. You get three attempts, and thicker lines separate districts.",
      how3Title: "Score points",
      how3Text:
        "Play 5 rounds. Each correct answer is worth 3, 2 or 1 point depending on how many attempts you need.",
      methodSummary: "Where does this map come from?",
      methodText:
        "The neighbourhood and district outlines come from Barcelona's official administrative boundary files. The ETRS89 geometries are projected onto a plane and simplified to be drawn as SVG. Thicker lines mark the 10 district boundaries.",
      methodSource: "Source: BarcelonaCiutat_Barris.json and BarcelonaCiutat_Districtes.json · Updated: {date}",
      mapLabel: "Map of Barcelona's neighbourhoods. Click the neighbourhood we ask for.",
      round: "Round",
      score: "Points",
      streak: "Streak",
      attempts: "Attempts",
      attemptsLeft: "Attempts left: {left}",
      questionLead: "Find",
      questionTail: "on the map",
      questionSub: "Click the correct neighbourhood. You get 3 attempts.",
      legendBarris: "Neighbourhoods",
      legendDistrictes: "Districts",
      next: "Next",
      finish: "See results",
      correctKicker: "Correct",
      retryKicker: "Try again",
      failedKicker: "Out of attempts",
      correctText: "Correct! <strong>{name}</strong> · District: <strong>{district}</strong>.",
      retryTextOne:
        "That's not <strong>{chosen}</strong>. You have <strong>1 attempt</strong> left.",
      retryTextMany:
        "That's not <strong>{chosen}</strong>. You have <strong>{left} attempts</strong> left.",
      failedText:
        "You're out of attempts. It was <strong>{name}</strong> · District: <strong>{district}</strong>.",
      pointsGained: "+{points} points",
      resultsEyebrow: "Game complete",
      ringTitle: "Game score",
      newRecord: "New personal record!",
      resultCorrect: "Points",
      resultStreak: "Best streak",
      resultRecord: "Record",
      replay: "Play again",
      share: "Share",
      resultsSource: "Source: Barcelona administrative boundaries · {barris} neighbourhoods and {districtes} districts",
      footer: "Made in Barcelona · Open neighbourhood and district data",
      shareText:
        "I scored {score}/{max} points in Troba el Barri, the Barcelona map game. Can you beat me?",
      shareCopied: "Text copied to clipboard!",
      shareFailed: "Couldn't share. Try again from a modern browser.",
      perfectTitle: "Master cartographer!",
      perfectText:
        "You found all 5 neighbourhoods in very few attempts. You're officially a Barcelona map expert.",
      greatTitle: "Great sense of direction!",
      greatText: "You know the city map well. Only a small neighbourhood or two slipped past you.",
      goodTitle: "Nice work!",
      goodText: "A solid read of the districts. You'll level up on the next run.",
      okayTitle: "Not bad",
      okayText: "Halfway there. Play again and try to need fewer attempts.",
      lowTitle: "Keep exploring",
      lowText: "Barcelona has plenty of hidden neighbourhoods. Try again and watch the districts.",
    },
  };

  // ---------- Data preparation ----------

  const rawData = window.GEOGAME_BARRIS;

  if (
    !rawData ||
    !Array.isArray(rawData.barris) ||
    rawData.barris.length === 0 ||
    !Array.isArray(rawData.districtes)
  ) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:system-ui;color:#f7f2e8;background:#0b1324;min-height:100vh">No map data found. Run <code>node scripts/build-barris.mjs</code> to generate barris.js.</p>';
    throw new Error("GEOGAME_BARRIS is missing or invalid.");
  }

  const barris = rawData.barris;
  const districtes = rawData.districtes;
  const referenceDate = rawData.generated ?? "";

  // ---------- State ----------

  const state = {
    lang: "ca",
    screen: "start",
    round: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    results: [],
    queue: [],
    target: null,
    answered: false,
    chosen: null,
    misses: 0,
    points: 0,
    guessed: new Set(),
    record: 0,
    newRecord: false,
  };

  // ---------- DOM ----------

  const $ = (selector) => document.querySelector(selector);

  const dom = {
    start: $("#screen-start"),
    game: $("#screen-game"),
    results: $("#screen-results"),
    playBtn: $("#play-btn"),
    langButtons: [...document.querySelectorAll(".lang-btn")],
    statBarris: $("#stat-barris"),
    statDistrictes: $("#stat-districtes"),
    statRounds: $("#stat-rounds"),
    methodSource: $("#method-source"),
    resultsSource: $("#results-source"),
    roundCurrent: $("#round-current"),
    roundTotal: $("#round-total"),
    progress: $("#progress-dots"),
    score: $("#score"),
    streak: $("#streak"),
    attempts: $("#attempts"),
    question: $("#game-question"),
    targetName: $("#target-name"),
    map: $("#map"),
    feedback: $("#feedback"),
    feedbackKicker: $("#feedback-kicker"),
    feedbackText: $("#feedback-text"),
    nextBtn: $("#next-btn"),
    nextLabel: $("#next-btn-label"),
    resultScore: $("#result-score"),
    ringValue: $("#ring-value"),
    ringTitle: $("#ring-title"),
    ringTotal: $("#ring-total"),
    resultsTitle: $("#results-title"),
    resultsMessage: $("#results-message"),
    newRecord: $("#new-record"),
    resultCorrect: $("#result-correct"),
    resultCorrectMax: $("#result-correct-max"),
    resultStreak: $("#result-streak"),
    resultRecord: $("#result-record"),
    resultRecordMax: $("#result-record-max"),
    replayBtn: $("#replay-btn"),
    shareBtn: $("#share-btn"),
    confetti: $("#confetti"),
    toast: $("#toast"),
  };

  // ---------- Map ----------

  const pathByBarri = new Map();
  const barriByName = new Map();
  const districtPathByName = new Map();
  let guessLabelsLayer = null;
  let answerLabel = null;

  function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) {
      element.setAttribute(name, value);
    }
    return element;
  }

  function buildMap() {
    dom.map.setAttribute("viewBox", `0 0 ${rawData.width} ${rawData.height}`);

    const barrisLayer = svgElement("g", { class: "barris-layer" });
    const districtesLayer = svgElement("g", { class: "districtes-layer" });
    const labelsLayer = svgElement("g", { class: "district-labels-layer", "aria-hidden": "true" });
    guessLabelsLayer = svgElement("g", { class: "guess-labels-layer", "aria-hidden": "true" });
    const answerLayer = svgElement("g", { class: "answer-layer", "aria-hidden": "true" });

    for (const barri of barris) {
      const path = svgElement("path", {
        d: barri.path,
        class: "barri",
        role: "button",
        tabindex: "0",
        "aria-label": barri.name,
      });
      path.dataset.barri = barri.name;
      path.dataset.district = barri.district;
      path.addEventListener("click", () => answer(barri.name));
      path.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          answer(barri.name);
        }
      });
      barrisLayer.appendChild(path);
      pathByBarri.set(barri.name, path);
      barriByName.set(barri.name, barri);
    }

    for (const districte of districtes) {
      const path = svgElement("path", {
        d: districte.path,
        class: "district",
      });
      path.dataset.district = districte.name;
      districtesLayer.appendChild(path);
      districtPathByName.set(districte.name, path);

      const [x, y] = districte.label;
      const label = svgElement("text", {
        x: String(x),
        y: String(y),
        class: "district-label",
      });
      label.textContent = districte.name;
      labelsLayer.appendChild(label);
    }

    answerLabel = svgElement("text", { class: "answer-label" });
    answerLayer.appendChild(answerLabel);

    dom.map.replaceChildren(barrisLayer, districtesLayer, labelsLayer, guessLabelsLayer, answerLayer);
  }

  function clearAnswerVisuals() {
    for (const path of pathByBarri.values()) {
      path.classList.remove("is-correct", "is-wrong");
    }
    for (const path of districtPathByName.values()) {
      path.classList.remove("is-active");
    }
    dom.map.classList.remove("is-answered");
    if (guessLabelsLayer) guessLabelsLayer.replaceChildren();
    if (answerLabel) {
      answerLabel.textContent = "";
      answerLabel.removeAttribute("x");
      answerLabel.removeAttribute("y");
    }
    dom.feedback.hidden = true;
    dom.feedback.classList.remove("is-correct", "is-wrong");
  }

  function labelFontSize(name, scale = 1) {
    const length = name.length;
    const base = length > 26 ? 320 : length > 18 ? 380 : length > 12 ? 440 : 500;
    return Math.round(base * scale);
  }

  function showAnswerLabel(barri) {
    if (!answerLabel || !Array.isArray(barri.label)) return;
    answerLabel.style.fontSize = `${labelFontSize(barri.name)}px`;
    answerLabel.setAttribute("x", String(barri.label[0]));
    answerLabel.setAttribute("y", String(barri.label[1]));
    answerLabel.textContent = barri.name;
  }

  function showGuessLabel(barriName) {
    if (!guessLabelsLayer) return;
    const barri = barriByName.get(barriName);
    if (!barri || !Array.isArray(barri.label)) return;

    // Keep only the latest wrong guess labelled so nearby barris don't overlap.
    guessLabelsLayer.replaceChildren();

    const label = svgElement("text", {
      x: String(barri.label[0]),
      y: String(barri.label[1]),
      class: "guess-label",
    });
    label.style.fontSize = `${labelFontSize(barri.name, 0.84)}px`;
    label.textContent = barri.name;
    guessLabelsLayer.appendChild(label);
  }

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
      /* Storage can be unavailable in private modes; the game still works. */
    }
  }

  function readRecord() {
    const raw = Number.parseInt(readStored(STORAGE_RECORD) ?? "0", 10);
    return Number.isFinite(raw) ? Math.max(0, Math.min(MAX_SCORE, raw)) : 0;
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

  function shuffle(list) {
    const copy = [...list];
    for (let index = copy.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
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
    dom.map.setAttribute("aria-label", t("mapLabel"));
    updateDataTexts();

    if (state.screen === "game") {
      updateNextLabel();
      if (state.answered || state.misses > 0) renderFeedback();
    }

    if (state.screen === "results") {
      renderResults(false);
    }
  }

  function updateDataTexts() {
    dom.statBarris.textContent = formatNumber(barris.length);
    dom.statDistrictes.textContent = formatNumber(districtes.length);
    dom.statRounds.textContent = formatNumber(ROUNDS);
    dom.ringTotal.textContent = `/ ${MAX_SCORE}`;
    dom.resultCorrectMax.textContent = `/${MAX_SCORE}`;
    dom.resultRecordMax.textContent = `/${MAX_SCORE}`;
    dom.methodSource.textContent = t("methodSource", { date: formatDate(referenceDate) });
    dom.resultsSource.textContent = t("resultsSource", {
      barris: formatNumber(barris.length),
      districtes: formatNumber(districtes.length),
    });
    renderAttempts();
  }

  // ---------- Screens ----------

  function showScreen(screen) {
    state.screen = screen;
    dom.start.hidden = screen !== "start";
    dom.game.hidden = screen !== "game";
    dom.results.hidden = screen !== "results";
    if (screen !== "game") dom.feedback.hidden = true;
    document.body.dataset.screen = screen;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // ---------- Game flow ----------

  function startGame() {
    state.round = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.results = [];
    state.queue = shuffle(barris).slice(0, ROUNDS);
    state.target = null;
    state.answered = false;
    state.chosen = null;
    state.misses = 0;
    state.points = 0;
    state.guessed = new Set();
    state.newRecord = false;
    dom.confetti.replaceChildren();

    dom.score.textContent = "0";
    dom.streak.textContent = "0";
    dom.roundTotal.textContent = String(ROUNDS);

    showScreen("game");
    startRound();
  }

  function startRound() {
    state.round += 1;
    state.answered = false;
    state.chosen = null;
    state.misses = 0;
    state.points = 0;
    state.guessed = new Set();
    state.target = state.queue[state.round - 1];

    window.scrollTo({ top: 0, behavior: "auto" });
    clearAnswerVisuals();
    dom.roundCurrent.textContent = String(state.round);
    dom.targetName.textContent = state.target.name;
    dom.nextBtn.hidden = true;
    updateNextLabel();
    updateHud();
    renderProgress();

    window.setTimeout(() => {
      if (state.screen === "game" && !state.answered) {
        dom.question.focus({ preventScroll: true });
      }
    }, 60);
  }

  function renderProgress() {
    const segments = [];
    for (let index = 0; index < ROUNDS; index++) {
      const segment = document.createElement("li");
      segment.className = "progress-seg";
      if (state.results[index] === "hit") segment.classList.add("is-hit");
      else if (state.results[index] === "miss") segment.classList.add("is-miss");
      else if (index === state.round - 1) segment.classList.add("is-current");
      segments.push(segment);
    }
    dom.progress.replaceChildren(...segments);
  }

  function updateHud() {
    dom.score.textContent = String(state.score);
    dom.streak.textContent = String(state.streak);
    renderAttempts();
  }

  function renderAttempts() {
    if (!dom.attempts) return;
    const left = Math.max(0, MAX_ATTEMPTS - state.misses);
    dom.attempts.replaceChildren(
      ...Array.from({ length: MAX_ATTEMPTS }, (_, index) => {
        const dot = document.createElement("span");
        dot.className = index < state.misses ? "attempt-dot is-used" : "attempt-dot";
        return dot;
      }),
    );
    dom.attempts.setAttribute("aria-label", t("attemptsLeft", { left }));
  }

  function updateNextLabel() {
    dom.nextLabel.textContent = t(state.round >= ROUNDS ? "finish" : "next");
  }

  function answer(barriName) {
    if (state.answered || state.screen !== "game" || !state.target) return;

    const target = state.target;
    const chosenPath = pathByBarri.get(barriName);
    const targetPath = pathByBarri.get(target.name);
    if (!chosenPath || !targetPath) return;
    if (state.guessed.has(barriName)) return;

    state.guessed.add(barriName);
    state.chosen = barriName;

    if (barriName === target.name) {
      // Fewer attempts used means more points: 3, 2 or 1.
      state.points = Math.max(1, MAX_ATTEMPTS - state.misses);
      state.score += state.points;
      if (state.misses === 0) {
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
      } else {
        state.streak = 0;
      }
      state.answered = true;
      state.results.push("hit");
      finalizeRound(target, targetPath);
      bump(dom.score);
      if (state.misses === 0) bump(dom.streak);
      return;
    }

    chosenPath.classList.add("is-wrong");
    showGuessLabel(barriName);
    state.misses += 1;

    if (state.misses >= MAX_ATTEMPTS) {
      state.points = 0;
      state.streak = 0;
      state.answered = true;
      state.results.push("miss");
      finalizeRound(target, targetPath);
      return;
    }

    updateHud();
    dom.feedback.hidden = false;
    renderFeedback();
    restartAnimation(dom.feedback);
  }

  function finalizeRound(target, targetPath) {
    dom.map.classList.add("is-answered");
    targetPath.classList.add("is-correct");

    // On a correct answer, drop the red guess label and focus on the target.
    if (state.chosen === target.name && guessLabelsLayer) {
      guessLabelsLayer.replaceChildren();
    }

    const districtPath = districtPathByName.get(target.district);
    if (districtPath) districtPath.classList.add("is-active");
    showAnswerLabel(target);

    updateHud();
    renderProgress();
    dom.feedback.hidden = false;
    renderFeedback();
    updateNextLabel();
    restartAnimation(dom.feedback);

    window.setTimeout(() => dom.nextBtn.focus({ preventScroll: true }), 80);

    // On narrow screens the feedback sits below the map; bring it just into view.
    if (window.matchMedia("(max-width: 820px)").matches) {
      window.setTimeout(() => {
        dom.feedback.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "nearest",
        });
      }, 120);
    }
  }

  function renderFeedback() {
    if (!state.target) return;

    const solved = state.answered && state.chosen === state.target.name;
    const failed = state.answered && !solved;
    const retrying = !state.answered && state.misses > 0;

    dom.feedback.classList.toggle("is-correct", solved);
    dom.feedback.classList.toggle("is-wrong", failed || retrying);
    dom.nextBtn.hidden = !state.answered;

    const params = {
      name: escapeHtml(state.target.name),
      district: escapeHtml(state.target.district),
      chosen: escapeHtml(state.chosen ?? ""),
      left: Math.max(0, MAX_ATTEMPTS - state.misses),
      points: state.points,
      max: MAX_SCORE,
    };

    if (solved) {
      dom.feedbackKicker.textContent = `${t("correctKicker")} · ${t("pointsGained", params)}`;
      dom.feedbackText.innerHTML = t("correctText", params);
    } else if (failed) {
      dom.feedbackKicker.textContent = t("failedKicker");
      dom.feedbackText.innerHTML = t("failedText", params);
    } else {
      dom.feedbackKicker.textContent = t("retryKicker");
      dom.feedbackText.innerHTML = t(params.left === 1 ? "retryTextOne" : "retryTextMany", params);
    }
  }

  function nextRound() {
    if (state.screen !== "game" || !state.answered) return;
    if (state.round >= ROUNDS) {
      finishGame();
    } else {
      startRound();
    }
  }

  // ---------- Results ----------

  function getTier(score) {
    const ratio = score / MAX_SCORE;
    if (ratio >= 1) return "perfect";
    if (ratio >= 0.8) return "great";
    if (ratio >= 0.6) return "good";
    if (ratio >= 0.4) return "okay";
    return "low";
  }

  function finishGame() {
    state.newRecord = state.score > state.record;
    if (state.newRecord) {
      state.record = state.score;
      writeStored(STORAGE_RECORD, String(state.record));
    }

    showScreen("results");
    renderResults(true);

    if (state.score >= MAX_SCORE * 0.8) launchConfetti();
    window.setTimeout(() => dom.replayBtn.focus({ preventScroll: true }), 100);
  }

  function renderResults(animate) {
    const tier = getTier(state.score);

    dom.resultScore.textContent = String(state.score);
    dom.resultsTitle.textContent = t(`${tier}Title`);
    dom.resultsMessage.textContent = t(`${tier}Text`);
    dom.resultCorrect.textContent = String(state.score);
    dom.resultStreak.textContent = String(state.bestStreak);
    dom.resultRecord.textContent = String(state.record);
    dom.ringTitle.textContent = t("ringTitle");
    dom.newRecord.hidden = !state.newRecord;

    dom.ringValue.classList.remove("tier-mid", "tier-low");
    if (state.score / MAX_SCORE < 0.4) dom.ringValue.classList.add("tier-low");
    else if (state.score / MAX_SCORE < 0.8) dom.ringValue.classList.add("tier-mid");

    const offset = 100 - (state.score / MAX_SCORE) * 100;
    if (animate && !reducedMotion.matches) {
      dom.ringValue.style.transition = "none";
      dom.ringValue.style.strokeDashoffset = "100";
      void dom.ringValue.getBoundingClientRect();
      dom.ringValue.style.transition = "";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          dom.ringValue.style.strokeDashoffset = String(offset);
        });
      });
    } else {
      dom.ringValue.style.strokeDashoffset = String(offset);
    }

    updateDataTexts();
  }

  function launchConfetti() {
    if (reducedMotion.matches) return;
    dom.confetti.replaceChildren();
    const colors = ["#f5c451", "#ff7a59", "#3bd8c5", "#f7f2e8", "#ffb38a"];
    const amount = state.score >= MAX_SCORE ? 90 : 55;
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < amount; index++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.width = `${5 + Math.random() * 7}px`;
      piece.style.height = `${8 + Math.random() * 10}px`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
      piece.style.setProperty("--spin", `${360 + Math.random() * 900}deg`);
      piece.style.animationDuration = `${2.6 + Math.random() * 2.2}s`;
      piece.style.animationDelay = `${Math.random() * 0.7}s`;
      piece.style.opacity = String(0.55 + Math.random() * 0.45);
      fragment.appendChild(piece);
    }

    dom.confetti.appendChild(fragment);
    window.setTimeout(() => dom.confetti.replaceChildren(), 6000);
  }

  // ---------- Sharing ----------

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

  async function shareResults() {
    const text = t("shareText", { score: state.score, max: MAX_SCORE });
    const shareData = { title: "Troba el Barri", text, url: window.location.href };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    const copied = await copyText(`${text} ${window.location.href}`);
    showToast(t(copied ? "shareCopied" : "shareFailed"));
  }

  // ---------- Events ----------

  buildMap();

  dom.playBtn.addEventListener("click", startGame);
  dom.replayBtn.addEventListener("click", startGame);
  dom.shareBtn.addEventListener("click", shareResults);
  dom.nextBtn.addEventListener("click", nextRound);

  dom.langButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const isControl =
      target instanceof HTMLElement && target.closest("button, a, summary, input, textarea, select");

    if (state.screen === "game") {
      if (state.answered && event.key === "Enter" && !isControl) {
        event.preventDefault();
        nextRound();
      }
    } else if (state.screen === "start" && event.key === "Enter" && !isControl) {
      event.preventDefault();
      startGame();
    } else if (state.screen === "results" && event.key.toLowerCase() === "r" && !isControl) {
      event.preventDefault();
      startGame();
    }
  });

  // ---------- Boot ----------

  state.record = readRecord();
  dom.roundTotal.textContent = String(ROUNDS);
  setLanguage(initialLanguage(), false);
  showScreen("start");
})();
