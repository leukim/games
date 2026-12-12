/* Renda: més o menys · Higher or lower for Barcelona census sections */
(() => {
  "use strict";

  const STORAGE_LANG = "geogame.lang";
  const STORAGE_RECORD = "renda.record";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const I18N = {
    ca: {
      allGames:"Jocs", eyebrow:"Dades obertes · Barcelona", titleMore:"Més", titleLess:"o menys",
      tagline:"Quina secció censal té més renda disponible?", intro:"Comença amb una zona i endevina si la següent té una renda disponible per càpita més alta o més baixa. Encadena encerts fins que fallis.",
      play:"Comença a jugar", statSections:"Seccions", statYear:"Any", statRecord:"Rècord", score:"Encerts", streak:"Ratxa",
      question:"La següent secció té la renda més alta o més baixa?", legendRef:"Referència", legendNext:"Nova zona", reference:"Referència", nextSection:"Nova secció", perPerson:"renda per persona",
      higher:"Més alta", lower:"Més baixa", continue:"Continua", seeResults:"Veure resultats", resultsEyebrow:"Ratxa acabada",
      correctKicker:"Encertat", wrongKicker:"Fallat", correctText:"La renda de <strong>{name}</strong> és <strong>{income}</strong> € per persona.",
      wrongText:"Era <strong>{income}</strong> €: la resposta correcta era <strong>{answer}</strong>.",resultScore:"Encerts",replay:"Torna a jugar",share:"Comparteix",
      perfectTitle:"Un mestre de les finances!", greatTitle:"Ratxa molt bona!", goodTitle:"Bona intuïció!", lowTitle:"La ciutat t'ha sorprès",
      perfectText:"Coneixes molt bé les diferències de renda de Barcelona.","greatText":"Has encadenat molts encerts. Només una zona ha tallat la ratxa.","goodText":"Tens una bona lectura del mapa i dels barris.","lowText":"Les seccions censals amaguen moltes diferències. Torna-ho a provar.",
      footer:"Fet a Barcelona · Dades obertes", resultsSource:"Font: renda disponible per persones · {year}",
      shareText:"He encertat {score} seccions consecutives a Renda: més o menys. I tu?", shareCopied:"Text copiat al porta-retalls!", shareFailed:"No s'ha pogut compartir."
    },
    en:{
      allGames:"Games", eyebrow:"Open data · Barcelona", titleMore:"Higher", titleLess:"or lower",
      tagline:"Which census section has the higher disposable income?", intro:"Start with one area and guess whether the next one has a higher or lower disposable income per person. Build a streak until you miss.",
      play:"Start playing", statSections:"Sections", statYear:"Year", statRecord:"Record", score:"Correct", streak:"Streak",
      question:"Does the next section have higher or lower income?", legendRef:"Reference", legendNext:"New area", reference:"Reference", nextSection:"New section", perPerson:"income per person",
      higher:"Higher", lower:"Lower", continue:"Continue", seeResults:"See results", resultsEyebrow:"Streak ended",
      correctKicker:"Correct", wrongKicker:"Missed", correctText:"The income in <strong>{name}</strong> is <strong>{income}</strong> € per person.",
      wrongText:"It was <strong>{income}</strong> €: the correct answer was <strong>{answer}</strong>.",resultScore:"Correct",replay:"Play again",share:"Share",
      perfectTitle:"A finance master!", greatTitle:"A great streak!", goodTitle:"Good instincts!", lowTitle:"The city surprised you",
      perfectText:"You know Barcelona's income differences very well.",greatText:"You built a strong streak. Only one area ended it.",goodText:"You have a good read of the map and neighbourhoods.",lowText:"Census sections hide plenty of differences. Try again.",
      footer:"Made in Barcelona · Open data", resultsSource:"Source: disposable income per person · {year}",
      shareText:"I got {score} sections right in a row in Renda: Higher or Lower. Can you beat me?", shareCopied:"Text copied to clipboard!", shareFailed:"Couldn't share."
    }
  };

  const raw = window.GEOGAME_RENDA;
  const mapData=window.GEOGAME_BARRIS;
  if (!raw || !Array.isArray(raw.sections) || raw.sections.length < 2 || !mapData?.barris || !mapData?.districtes) {
    document.body.innerHTML='<p style="padding:40px;font-family:system-ui;color:#f7f2e8">No renda data found. Run <code>node scripts/build-renda.mjs</code>.</p>';
    throw new Error("GEOGAME_RENDA missing");
  }
  const sections=raw.sections;
  const state={lang:"ca",reference:null,next:null,score:0,record:0,answered:false,ended:false,advanceTimer:null};
  const $=(s)=>document.querySelector(s);
  const dom={start:$("#screen-start"),game:$("#screen-game"),results:$("#screen-results"),play:$("#play-btn"),replay:$("#replay-btn"),share:$("#share-btn"),
    statSections:$("#stat-sections"),statYear:$("#stat-year"),statRecord:$("#stat-record"),score:$("#score"),streak:$("#streak"),map:$("#map"),
    refName:$("#reference-name"),refIncome:$("#reference-income"),nextName:$("#next-name"),nextIncome:$("#next-income"),higher:$("#higher-btn"),lower:$("#lower-btn"),
    feedback:$("#feedback"),feedbackKicker:$("#feedback-kicker"),feedbackText:$("#feedback-text"),next:$("#next-btn"),resultsTitle:$("#results-title"),resultsMessage:$("#results-message"),
    resultScore:$("#result-score"),resultRecord:$("#result-record"),resultsSource:$("#results-source"),toast:$("#toast")};
  let sectionLayer;

  function t(k,p){let v=I18N[state.lang]?.[k]??I18N.ca[k]??k;if(p)for(const[n,x]of Object.entries(p))v=v.split(`{${n}}`).join(String(x));return v}
  function read(k){try{return localStorage.getItem(k)}catch{return null}}
  function write(k,v){try{localStorage.setItem(k,String(v))}catch{}}
  function initialLang(){const s=read(STORAGE_LANG);if(s==="ca"||s==="en")return s;return(navigator.language||"en").toLowerCase().startsWith("ca")?"ca":"en"}
  function money(v){return new Intl.NumberFormat(state.lang==="ca"?"ca-ES":"en-GB",{maximumFractionDigits:0}).format(v)}
  function randomItem(exclude){let item;do item=sections[Math.floor(Math.random()*sections.length)];while(exclude&&item.id===exclude.id);return item}
  function svg(tag,attrs={}){const el=document.createElementNS(SVG_NS,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,String(v));return el}

  function buildMap(){
    dom.map.setAttribute("viewBox",`0 0 ${mapData.width} ${mapData.height}`);
    const neighbourhoodLayer=svg("g",{class:"neighbourhood-layer"});
    for(const neighbourhood of mapData.barris){
      neighbourhoodLayer.appendChild(svg("path",{d:neighbourhood.path,class:"neighbourhood-path"}));
    }
    const districtLayer=svg("g",{class:"district-layer"});
    for(const district of mapData.districtes){
      districtLayer.appendChild(svg("path",{d:district.path,class:"district-path"}));
    }
    sectionLayer=svg("g",{class:"active-sections-layer","aria-label":"Seccions en comparació"});
    dom.map.replaceChildren(neighbourhoodLayer,districtLayer,sectionLayer);
  }
  function clearMap(){sectionLayer.replaceChildren()}
  function highlight(section,kind){
    sectionLayer.appendChild(svg("path",{d:section.path,class:`section-path ${kind}`,"data-id":section.id}));
  }
  function showPair(){
    clearMap();highlight(state.reference,"is-reference");highlight(state.next,"is-next");
    dom.refName.textContent=`${state.reference.neighbourhood} · ${state.reference.section}`;
    dom.refIncome.textContent=`${money(state.reference.income)} €`;
    dom.nextName.textContent=`${state.next.neighbourhood} · ${state.next.section}`;
    dom.nextIncome.textContent="?";
  }
  function setLanguage(lang,persist=true){
    state.lang=lang;document.documentElement.lang=lang;if(persist)write(STORAGE_LANG,lang);
    document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("is-active",b.dataset.lang===lang));
    document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(I18N[lang][k]!==undefined)el.textContent=t(k)});
    document.title=lang==="ca"?"Renda: més o menys · Barcelona":"Income: Higher or Lower · Barcelona";
    dom.statRecord.textContent=state.record;
  }
  function startGame(){
    window.clearTimeout(state.advanceTimer);
    state.advanceTimer=null;
    state.score=0;state.answered=false;state.ended=false;state.reference=randomItem();state.next=randomItem(state.reference);
    dom.next.dataset.action="continue";
    dom.higher.disabled=dom.lower.disabled=false;
    dom.score.textContent="0";dom.streak.textContent="0";dom.start.hidden=true;dom.results.hidden=true;dom.game.hidden=false;dom.feedback.hidden=true;
    showPair();
  }
  function answer(choice){
    if(state.answered)return;
    state.answered=true;const higher=state.next.income>state.reference.income;const correct=(choice==="higher"&&higher)||(choice==="lower"&&!higher);
    dom.nextIncome.textContent=`${money(state.next.income)} €`;
    dom.higher.disabled=dom.lower.disabled=true;
    if(correct){
      state.score++;dom.score.textContent=state.score;dom.streak.textContent=state.score;
      dom.feedback.className="feedback is-correct";dom.feedbackKicker.textContent=t("correctKicker");
      dom.feedbackText.innerHTML=t("correctText",{name:`${state.next.neighbourhood} · ${state.next.section}`,income:money(state.next.income)});
      dom.next.hidden=true;dom.next.dataset.action="continue";dom.ended=false;
      state.advanceTimer=window.setTimeout(continueGame,2000);
    }else{
      dom.feedback.className="feedback is-wrong";dom.feedbackKicker.textContent=t("wrongKicker");
      const answerText=higher?t("higher"):t("lower");
      dom.feedbackText.innerHTML=t("wrongText",{income:money(state.next.income),answer:answerText});
      dom.next.querySelector("span").textContent=t("seeResults");dom.next.hidden=false;dom.next.dataset.action="results";dom.ended=true;
      sectionLayer.querySelector(`[data-id="${state.next.id}"]`)?.classList.add("is-wrong");
      if(state.score>state.record){state.record=state.score;write(STORAGE_RECORD,state.record)}
    }
    dom.feedback.hidden=false;
  }
  function continueGame(){
    if(!state.answered)return;
    window.clearTimeout(state.advanceTimer);
    state.advanceTimer=null;
    state.reference=state.next;state.next=randomItem(state.reference);state.answered=false;
    dom.higher.disabled=dom.lower.disabled=false;dom.feedback.hidden=true;showPair();
  }
  function showResults(){
    dom.feedback.hidden=true;
    dom.game.hidden=true;dom.results.hidden=false;
    const score=state.score;
    dom.resultScore.textContent=score;dom.resultRecord.textContent=state.record;
    let title,body;if(score>=12){title=t("perfectTitle");body=t("perfectText")}else if(score>=8){title=t("greatTitle");body=t("greatText")}else if(score>=4){title=t("goodTitle");body=t("goodText")}else{title=t("lowTitle");body=t("lowText")}
    dom.resultsTitle.textContent=title;dom.resultsMessage.textContent=body;dom.resultsSource.textContent=t("resultsSource",{year:raw.year});
  }
  async function copyText(text){
    try{
      if(navigator.clipboard&&window.isSecureContext){
        await navigator.clipboard.writeText(text);
        return true;
      }
    }catch{
      /* Fall through to the legacy method. */
    }
    try{
      const textarea=document.createElement("textarea");
      textarea.value=text;
      textarea.setAttribute("readonly","");
      textarea.style.position="fixed";
      textarea.style.top="-1000px";
      textarea.style.opacity="0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied=document.execCommand("copy");
      textarea.remove();
      return copied;
    }catch{
      return false;
    }
  }
  async function share(){
    const text=t("shareText",{score:state.score});
    const shareData={title:"Renda: més o menys",text,url:window.location.href};
    if(navigator.share){
      try{
        await navigator.share(shareData);
        return;
      }catch(error){
        if(error&&error.name==="AbortError")return;
      }
    }
    const copied=await copyText(`${text} ${window.location.href}`);
    showToast(t(copied?"shareCopied":"shareFailed"));
  }
  function showToast(message){dom.toast.textContent=message;dom.toast.classList.add("is-visible");setTimeout(()=>dom.toast.classList.remove("is-visible"),2200)}

  dom.play.addEventListener("click",startGame);dom.replay.addEventListener("click",startGame);dom.higher.addEventListener("click",()=>answer("higher"));dom.lower.addEventListener("click",()=>answer("lower"));
  dom.next.addEventListener("click",()=>{if(dom.next.dataset.action==="results")showResults();else continueGame()});
  dom.share.addEventListener("click",share);
  document.addEventListener("keydown",(e)=>{
    if(!dom.game.hidden&&!state.answered&&(e.key==="ArrowUp"||e.key.toLower?.()=="h"))answer("higher");
    if(!dom.game.hidden&&!state.answered&&(e.key==="ArrowDown"||e.key.toLower?.()=="l"))answer("lower");
    if(!dom.feedback.hidden&&e.key==="Enter"){
      if(dom.next.dataset.action==="results")showResults();else continueGame();
    }
  });
  document.querySelectorAll(".lang-btn").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
  buildMap();state.record=Number.parseInt(read(STORAGE_RECORD)||"0",10)||0;
  dom.statSections.textContent=String(sections.length);dom.statYear.textContent=raw.year||"2023";setLanguage(initialLang(),false);
})();
