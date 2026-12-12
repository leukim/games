/* =========================================================
   Més Gran · El joc dels noms de Barcelona
   Vanilla JS, no build step required.
   ========================================================= */

(() => {
  "use strict";

  const ROUNDS = 10;
  const STORAGE_LANG = "geogame.lang";
  const STORAGE_RECORD = "mesgran.record";

  const I18N = {
    ca: {
      pageTitle: "Més Gran · El joc dels noms de Barcelona",
      allGames: "Jocs",
      titleMore: "Més",
      titleGran: "gran",
      eyebrow: "Dades obertes · Barcelona",
      tagline: "Dos noms. Una pregunta: quin té l'edat mitjana més alta?",
      intro:
        "Descobreix com es reparteixen les edats dels noms de Barcelona. Tria el nom que creus que té una mitjana d'edat més alta i comprova-ho a l'instant.",
      play: "Comença a jugar",
      keyboardHint: "Consell: també pots jugar amb les tecles 1 i 2.",
      statNames: "Noms",
      statPeople: "Persones",
      statRounds: "Rondes",
      howTitle: "Com funciona",
      how1Title: "Tria un nom",
      how1Text: "Dos noms de Barcelona apareixen a l'arena. Tria'n un.",
      how2Title: "Descobreix l'edat",
      how2Text: "Revelarem l'edat mitjana de cada nom i quanta gent el porta.",
      how3Title: "Encadena encerts",
      how3Text: "Fes 10 rondes, acumula ratxa i supera el teu rècord.",
      methodSummary: "Com es calcula l'edat mitjana?",
      methodText:
        "Les dades provenen del fitxer de noms i edats de Barcelona. Quan un nom apareix per a més d'un sexe, les files es combinen amb una mitjana ponderada pel nombre de persones. Així, cada nom té una única edat mitjana representativa.",
      methodSource: "Font: noms_edat_freq.csv · Data de referència: {date}",
      round: "Ronda",
      score: "Encerts",
      streak: "Ratxa",
      question: "Quin nom té l'edat mitjana més alta?",
      questionSub: "Tria una targeta per revelar les edats.",
      cardLabel: "Nom",
      pick: "Tria",
      years: "anys",
      people: "persones",
      next: "Següent",
      finish: "Veure resultats",
      correctKicker: "Encertat",
      wrongKicker: "Gairebé",
      correctText:
        "<strong>{winner}</strong> té l'edat mitjana més alta: <strong>{winnerAge}</strong>.",
      wrongText:
        "<strong>{winner}</strong> té l'edat mitjana més alta: <strong>{winnerAge}</strong>. <strong>{loser}</strong> en té {loserAge}.",
      resultsEyebrow: "Ronda completada",
      ringTitle: "Puntuació de la partida",
      newRecord: "Nou rècord personal!",
      resultCorrect: "Encerts",
      resultStreak: "Millor ratxa",
      resultRecord: "Rècord",
      replay: "Torna a jugar",
      share: "Comparteix",
      resultsSource: "Dades de referència: {date} · {names} noms",
      footer: "Fet a Barcelona · Dades obertes de noms i edats",
      shareText: "He encertat {score}/10 noms a Més Gran, el joc dels noms de Barcelona. I tu?",
      shareCopied: "Text copiat al porta-retalls!",
      shareFailed: "No s'ha pogut compartir. Prova-ho des d'un navegador modern.",
      perfectTitle: "Perfecte!",
      perfectText: "Has encertat els 10 noms. Ets oficialment un expert en edats de Barcelona.",
      greatTitle: "Molt bé!",
      greatText: "Tens un ull boníssim per a les edats. Només se t'ha escapat algun nom.",
      goodTitle: "Bona feina!",
      goodText: "Una bona lectura del padró. Segur que a la propera puges de nivell.",
      okayTitle: "No està malament",
      okayText: "Meitat i meitat. Torna-hi i mira de superar la teva ratxa.",
      lowTitle: "A seguir provant",
      lowText: "Les edats dels noms amaguen sorpreses. Torna-ho a provar!",
    },
    en: {
      pageTitle: "Més Gran · The Barcelona names game",
      allGames: "Games",
      titleMore: "Més",
      titleGran: "gran",
      eyebrow: "Open data · Barcelona",
      tagline: "Two names. One question: which one has the higher average age?",
      intro:
        "Discover how ages are spread across the names of Barcelona. Pick the name you think has the higher average age and find out instantly.",
      play: "Start playing",
      keyboardHint: "Tip: you can also play with the 1 and 2 keys.",
      statNames: "Names",
      statPeople: "People",
      statRounds: "Rounds",
      howTitle: "How it works",
      how1Title: "Pick a name",
      how1Text: "Two Barcelona names appear in the arena. Choose one.",
      how2Title: "Reveal the age",
      how2Text: "We reveal each name's average age and how many people have it.",
      how3Title: "Build a streak",
      how3Text: "Play 10 rounds, build a streak and beat your record.",
      methodSummary: "How is the average age calculated?",
      methodText:
        "The data comes from Barcelona's names and ages dataset. When a name appears for more than one sex, the rows are combined with a weighted mean based on the number of people. This gives every name a single representative average age.",
      methodSource: "Source: noms_edat_freq.csv · Reference date: {date}",
      round: "Round",
      score: "Correct",
      streak: "Streak",
      question: "Which name has the higher average age?",
      questionSub: "Pick a card to reveal the ages.",
      cardLabel: "Name",
      pick: "Pick",
      years: "years",
      people: "people",
      next: "Next",
      finish: "See results",
      correctKicker: "Correct",
      wrongKicker: "So close",
      correctText:
        "<strong>{winner}</strong> has the higher average age: <strong>{winnerAge}</strong>.",
      wrongText:
        "<strong>{winner}</strong> has the higher average age: <strong>{winnerAge}</strong>. <strong>{loser}</strong> comes in at {loserAge}.",
      resultsEyebrow: "Round complete",
      ringTitle: "Round score",
      newRecord: "New personal record!",
      resultCorrect: "Correct",
      resultStreak: "Best streak",
      resultRecord: "Record",
      replay: "Play again",
      share: "Share",
      resultsSource: "Reference date: {date} · {names} names",
      footer: "Made in Barcelona · Open names and ages data",
      shareText: "I got {score}/10 names right in Més Gran, the Barcelona names game. Can you beat me?",
      shareCopied: "Text copied to clipboard!",
      shareFailed: "Couldn't share. Try again from a modern browser.",
      perfectTitle: "Perfect!",
      perfectText: "You got all 10 names right. You're officially a Barcelona age expert.",
      greatTitle: "Great job!",
      greatText: "You have a sharp eye for ages. Only a name or two slipped past you.",
      goodTitle: "Nice work!",
      goodText: "A solid read of the register. You'll level up on the next run.",
      okayTitle: "Not bad",
      okayText: "Half and half. Play again and see if you can beat your streak.",
      lowTitle: "Keep trying",
      lowText: "The ages behind names are full of surprises. Give it another go!",
    },
  };

  // ---------- Data preparation ----------

  const rawData = window.GEOGAME_DATA;

  if (!rawData || !Array.isArray(rawData.names) || rawData.names.length < 2) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:system-ui;color:#f7f2e8;background:#0b1324;min-height:100vh">No data found. Run <code>node scripts/build-data.mjs</code> to generate data.js.</p>';
    throw new Error("GEOGAME_DATA is missing or invalid.");
  }

  const names = rawData.names.map(([name, age, people]) => ({ name, age, people }));
  const totalPeople = names.reduce((sum, entry) => sum + entry.people, 0);
  const referenceDate = rawData.reference ?? "";

  // ---------- State ----------

  const state = {
    lang: "ca",
    screen: "start",
    round: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    results: [],
    pair: null,
    answered: false,
    chosen: null,
    record: 0,
    newRecord: false,
    usedThisRun: new Set(),
  };

  // ---------- DOM ----------

  const $ = (selector) => document.querySelector(selector);

  const dom = {
    start: $("#screen-start"),
    game: $("#screen-game"),
    results: $("#screen-results"),
    playBtn: $("#play-btn"),
    langButtons: [...document.querySelectorAll(".lang-btn")],
    statNames: $("#stat-names"),
    statPeople: $("#stat-people"),
    methodSource: $("#method-source"),
    resultsSource: $("#results-source"),
    roundCurrent: $("#round-current"),
    roundTotal: $("#round-total"),
    progress: $("#progress-dots"),
    score: $("#score"),
    streak: $("#streak"),
    arena: $("#arena"),
    cardA: $("#card-a"),
    cardB: $("#card-b"),
    nameA: $("#name-a"),
    nameB: $("#name-b"),
    ageA: $("#age-a"),
    ageB: $("#age-b"),
    peopleA: $("#people-a"),
    peopleB: $("#people-b"),
    feedback: $("#feedback"),
    feedbackKicker: $("#feedback-kicker"),
    feedbackText: $("#feedback-text"),
    nextBtn: $("#next-btn"),
    nextLabel: $("#next-btn-label"),
    resultScore: $("#result-score"),
    ringValue: $("#ring-value"),
    ringTitle: $("#ring-title"),
    resultsTitle: $("#results-title"),
    resultsMessage: $("#results-message"),
    newRecord: $("#new-record"),
    resultCorrect: $("#result-correct"),
    resultStreak: $("#result-streak"),
    resultRecord: $("#result-record"),
    replayBtn: $("#replay-btn"),
    shareBtn: $("#share-btn"),
    confetti: $("#confetti"),
    toast: $("#toast"),
  };

  const cards = {
    a: { root: dom.cardA, name: dom.nameA, age: dom.ageA, people: dom.peopleA },
    b: { root: dom.cardB, name: dom.nameB, age: dom.ageB, people: dom.peopleB },
  };

  // ---------- Helpers ----------

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const locale = () => (state.lang === "ca" ? "ca-ES" : "en-GB");

  const formatNumber = (value) =>
    new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(value);

  const formatCompact = (value) =>
    new Intl.NumberFormat(locale(), { notation: "compact", maximumFractionDigits: 1 }).format(value);

  const formatAge = (value) =>
    new Intl.NumberFormat(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);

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
    return Number.isFinite(raw) ? Math.max(0, Math.min(ROUNDS, raw)) : 0;
  }

  function animateCount(element, target) {
    if (element._countFrame) cancelAnimationFrame(element._countFrame);

    if (reducedMotion.matches) {
      element.textContent = formatAge(target);
      return;
    }

    const duration = 650;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatAge(target * eased);
      if (progress < 1) {
        element._countFrame = requestAnimationFrame(step);
      } else {
        element.textContent = formatAge(target);
        element._countFrame = null;
      }
    };

    element.textContent = formatAge(0);
    element._countFrame = requestAnimationFrame(step);
  }

  function bump(element) {
    element.classList.remove("bump");
    void element.offsetWidth;
    element.classList.add("bump");
  }

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toast.classList.remove("is-visible"), 2600);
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
    updateDataTexts();

    if (state.screen === "game") {
      updateNextLabel();
      if (state.answered) {
        renderAges();
        renderFeedback();
      }
    }

    if (state.screen === "results") {
      renderResults(false);
    }
  }

  function updateDataTexts() {
    dom.statNames.textContent = formatNumber(names.length);
    dom.statPeople.textContent = formatCompact(totalPeople);
    const formattedDate = formatDate(referenceDate);
    dom.methodSource.textContent = t("methodSource", { date: formattedDate });
    dom.resultsSource.textContent = t("resultsSource", {
      date: formattedDate,
      names: formatNumber(names.length),
    });
  }

  // ---------- Screens ----------

  function showScreen(screen) {
    state.screen = screen;
    dom.start.hidden = screen !== "start";
    dom.game.hidden = screen !== "game";
    dom.results.hidden = screen !== "results";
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
    state.pair = null;
    state.answered = false;
    state.chosen = null;
    state.newRecord = false;
    state.usedThisRun = new Set();
    dom.confetti.replaceChildren();

    dom.score.textContent = "0";
    dom.streak.textContent = "0";
    dom.roundTotal.textContent = String(ROUNDS);

    showScreen("game");
    startRound();
  }

  function pickPair() {
    const pool = names;
    let first = null;
    let second = null;

    for (let attempt = 0; attempt < 800; attempt++) {
      const candidateA = pool[Math.floor(Math.random() * pool.length)];
      const candidateB = pool[Math.floor(Math.random() * pool.length)];

      if (candidateA.name === candidateB.name) continue;
      if (Math.abs(candidateA.age - candidateB.age) < 0.05) continue;
      if (state.usedThisRun.has(candidateA.name) || state.usedThisRun.has(candidateB.name)) {
        if (attempt < 600) continue;
      }
      first = candidateA;
      second = candidateB;
      break;
    }

    // Extremely unlikely fallback: scan for a valid pair.
    if (!first || !second) {
      outer: for (const candidateA of pool) {
        for (const candidateB of pool) {
          if (
            candidateA.name !== candidateB.name &&
            Math.abs(candidateA.age - candidateB.age) >= 0.05 &&
            !state.usedThisRun.has(candidateA.name) &&
            !state.usedThisRun.has(candidateB.name)
          ) {
            first = candidateA;
            second = candidateB;
            break outer;
          }
        }
      }
    }

    state.usedThisRun.add(first.name);
    state.usedThisRun.add(second.name);

    if (Math.random() < 0.5) [first, second] = [second, first];
    return { a: first, b: second };
  }

  function startRound() {
    state.round += 1;
    state.answered = false;
    state.chosen = null;
    state.pair = pickPair();

    dom.roundCurrent.textContent = String(state.round);
    dom.feedback.hidden = true;
    dom.feedback.classList.remove("is-correct", "is-wrong");
    updateNextLabel();
    updateHud();
    renderProgress();

    for (const side of ["a", "b"]) {
      resetCard(side, state.pair[side]);
    }

    dom.arena.classList.remove("deal");
    void dom.arena.offsetWidth;
    dom.arena.classList.add("deal");

    dom.cardA.disabled = false;
    dom.cardB.disabled = false;

    // Keep keyboard users moving forward without a big focus jump.
    window.setTimeout(() => {
      if (state.screen === "game" && !state.answered) {
        dom.cardA.focus({ preventScroll: true });
      }
    }, 60);
  }

  function resetCard(side, entry) {
    const card = cards[side];
    card.root.className = `name-card name-card-${side}`;
    card.root.disabled = false;
    card.name.textContent = entry.name;
    card.age.textContent = "?";
    card.people.textContent = "";
    card.root.setAttribute("aria-label", entry.name);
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
  }

  function updateNextLabel() {
    dom.nextLabel.textContent = t(state.round >= ROUNDS ? "finish" : "next");
  }

  function answer(side) {
    if (state.answered || state.screen !== "game" || !state.pair) return;

    const pair = state.pair;
    const winnerSide = pair.a.age > pair.b.age ? "a" : "b";
    const loserSide = winnerSide === "a" ? "b" : "a";
    const winner = pair[winnerSide];
    const loser = pair[loserSide];
    const isCorrect = side === winnerSide;

    state.answered = true;
    state.chosen = side;

    if (isCorrect) {
      state.score += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.results.push("hit");
    } else {
      state.streak = 0;
      state.results.push("miss");
    }

    for (const currentSide of ["a", "b"]) {
      const card = cards[currentSide];
      card.root.classList.add("is-revealed");
      card.root.disabled = true;

      if (currentSide === winnerSide) {
        card.root.classList.add("is-correct");
      } else if (currentSide === side) {
        card.root.classList.add("is-wrong");
        card.root.classList.add("shake");
      } else {
        card.root.classList.add("is-dimmed");
      }

      const entry = pair[currentSide];
      animateCount(card.age, entry.age);
      card.people.textContent = `${formatNumber(entry.people)} ${t("people")}`;
      card.root.setAttribute(
        "aria-label",
        `${entry.name}, ${formatAge(entry.age)} ${t("years")}, ${formatNumber(entry.people)} ${t("people")}`
      );
    }

    if (isCorrect) {
      bump(dom.score);
    }
    bump(dom.streak);

    updateHud();
    renderProgress();
    dom.feedback.hidden = false;
    renderFeedback(isCorrect, winner, loser);
    updateNextLabel();

    restartAnimation(dom.feedback);
    window.setTimeout(() => dom.nextBtn.focus({ preventScroll: true }), 80);
  }

  function restartAnimation(element) {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  }

  function renderFeedback(isCorrect, winner, loser) {
    const winnerEntry = winner ?? (state.pair ? state.pair[state.pair.a.age > state.pair.b.age ? "a" : "b"] : null);
    const loserEntry = loser ?? (state.pair ? state.pair[state.pair.a.age > state.pair.b.age ? "b" : "a"] : null);
    if (!winnerEntry || !loserEntry) return;

    dom.feedback.classList.toggle("is-correct", isCorrect);
    dom.feedback.classList.toggle("is-wrong", !isCorrect);
    dom.feedbackKicker.textContent = t(isCorrect ? "correctKicker" : "wrongKicker");

    const winnerText = escapeHtml(winnerEntry.name);
    const loserText = escapeHtml(loserEntry.name);
    const winnerAge = `${formatAge(winnerEntry.age)} ${t("years")}`;
    const loserAge = `${formatAge(loserEntry.age)} ${t("years")}`;

    dom.feedbackText.innerHTML = isCorrect
      ? t("correctText", { winner: winnerText, winnerAge: escapeHtml(winnerAge) })
      : t("wrongText", {
          winner: winnerText,
          loser: loserText,
          winnerAge: escapeHtml(winnerAge),
          loserAge: escapeHtml(loserAge),
        });
  }

  function renderAges() {
    if (!state.pair) return;
    for (const side of ["a", "b"]) {
      const entry = state.pair[side];
      cards[side].age.textContent = formatAge(entry.age);
      cards[side].people.textContent = `${formatNumber(entry.people)} ${t("people")}`;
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
    if (score >= 10) return "perfect";
    if (score >= 8) return "great";
    if (score >= 6) return "good";
    if (score >= 4) return "okay";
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

    if (state.score >= 8) launchConfetti();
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
    if (state.score < 4) dom.ringValue.classList.add("tier-low");
    else if (state.score < 8) dom.ringValue.classList.add("tier-mid");

    const offset = 100 - state.score * 10;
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
    const amount = state.score >= 10 ? 90 : 55;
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
    const text = t("shareText", { score: state.score });
    const shareData = { title: "Més Gran", text, url: window.location.href };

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

  dom.playBtn.addEventListener("click", startGame);
  dom.replayBtn.addEventListener("click", startGame);
  dom.shareBtn.addEventListener("click", shareResults);
  dom.nextBtn.addEventListener("click", nextRound);
  dom.cardA.addEventListener("click", () => answer("a"));
  dom.cardB.addEventListener("click", () => answer("b"));

  dom.langButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const isButton = target instanceof HTMLElement && target.closest("button, a, summary");

    if (state.screen === "game") {
      if (!state.answered) {
        if (event.key === "1" || event.key.toLowerCase() === "a" || event.key === "ArrowLeft") {
          event.preventDefault();
          answer("a");
        } else if (event.key === "2" || event.key.toLowerCase() === "d" || event.key === "ArrowRight") {
          event.preventDefault();
          answer("b");
        }
      } else if (event.key === "Enter" && !isButton) {
        event.preventDefault();
        nextRound();
      }
    } else if (state.screen === "start" && event.key === "Enter" && !isButton) {
      event.preventDefault();
      startGame();
    } else if (state.screen === "results" && event.key.toLowerCase() === "r" && !isButton) {
      event.preventDefault();
      startGame();
    }
  });

  // Stop the shake animation class from lingering.
  dom.cardA.addEventListener("animationend", (event) => {
    if (event.animationName === "shake") dom.cardA.classList.remove("shake");
  });
  dom.cardB.addEventListener("animationend", (event) => {
    if (event.animationName === "shake") dom.cardB.classList.remove("shake");
  });

  // ---------- Boot ----------

  state.record = readRecord();
  dom.roundTotal.textContent = String(ROUNDS);
  setLanguage(initialLanguage(), false);
  showScreen("start");
})();
