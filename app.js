(() => {
  const TRAITS = ["gaming", "camera", "battery", "business", "daily", "foldable"];
  const USAGE_DETAIL_QS = new Set([
    "gameDetail", "photoDetail", "watchDetail", "socialDetail", "workDetail"
  ]);
  const USAGE_HUB_QS = new Set(["usage", "morePriorities"]);
  const SLOT_MULTIPLIERS = [1, 0.6, 0.4, 0.3, 0.25];
  const TIER_ORDER = ["flagship", "high", "mid", "entry"];

  const state = {
    lang: localStorage.getItem("pp_lang") || detectLang(),
    view: "landing",
    currentQId: "budget",
    path: [],
    tier: "all",
    phoneId: null
  };

  function detectLang() {
    const lang = (navigator.language || "en").toLowerCase();
    if (lang.startsWith("zh")) return "zh";
    if (lang.startsWith("ja")) return "ja";
    return "en";
  }

  const t = key => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const tr = obj => (obj && obj[state.lang]) || (obj && obj.en) || "";
  const app = () => document.getElementById("app");

  function performanceFor(phone) {
    return ANTUTU_PROFILES[phone.chipset] || { score: 0, tier: "entry" };
  }

  function tierLabel(tier) {
    return t(`tier_${tier}`);
  }

  function tierRank(tier) {
    const index = TIER_ORDER.indexOf(tier);
    return index === -1 ? TIER_ORDER.length : index;
  }

  function formatScore(value) {
    if (value >= 1000000) return `${(value / 1000000).toFixed(value % 1000000 ? 2 : 1)}M`;
    return `${Math.round(value / 1000)}K`;
  }

  function formatCny(value) {
    return `¥${Math.round(value).toLocaleString()}`;
  }

  function monthsOld(phone) {
    const [year, month] = phone.release.split("-").map(Number);
    const [dataYear, dataMonth] = DATA_UPDATED.split("-").map(Number);
    return Math.max(0, (dataYear - year) * 12 + (dataMonth - month));
  }

  function usedPriceRange(phone) {
    const age = monthsOld(phone);
    let retention = Math.max(0.31, 0.77 - age * 0.018);
    if (phone.categories.includes("flagship")) retention += 0.045;
    if (phone.categories.includes("foldable")) retention -= 0.055;
    if (phone.price_cny <= 2500) retention += 0.025;
    const midpoint = phone.price_cny * Math.min(0.82, Math.max(0.29, retention));
    const round100 = n => Math.max(300, Math.round(n / 100) * 100);
    return {
      low: round100(midpoint * 0.87),
      high: round100(midpoint * 1.13)
    };
  }

  function xhsSearchUrl(phone) {
    return `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(`${phone.model} 评测`)}`;
  }

  function bilibiliSearchUrl(phone) {
    return `https://search.bilibili.com/all?keyword=${encodeURIComponent(`${phone.model} 评测`)}`;
  }

  function usedSearchUrl(phone) {
    return `https://www.goofish.com/search?q=${encodeURIComponent(phone.model)}`;
  }

  function icon(name) {
    const paths = {
      arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      chevron: '<path d="m9 18 6-6-6-6"/>',
      external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
      play: '<path d="m9 18 6-6-6-6"/><rect x="3" y="4" width="18" height="16" rx="3"/>',
      book: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v16H5.5A2.5 2.5 0 0 0 3 21.5zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v16h5.5a2.5 2.5 0 0 1 2.5 2.5z"/>',
      refresh: '<path d="M20 11a8.1 8.1 0 0 0-15.5-2M4 4v5h5M4 13a8.1 8.1 0 0 0 15.5 2M20 20v-5h-5"/>',
      store: '<path d="M3 10h18M5 10v10h14V10M4 4h16l1 6H3zM9 14h6"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.title = t("appTitle");
    updateChrome();

    if (state.view === "landing") renderLanding();
    else if (state.view === "question") renderQuestion();
    else if (state.view === "results") renderResults();
    else if (state.view === "catalog") renderCatalog();
    else if (state.view === "detail") renderDetail();
  }

  function updateChrome() {
    document.querySelectorAll(".lang-switcher button").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === state.lang);
    });
    const dataStamp = document.getElementById("data-stamp");
    if (dataStamp) dataStamp.textContent = `${t("snapshot")} ${DATA_UPDATED}`;
  }

  function navigate(view, options = {}) {
    state.view = view;
    if (options.tier) state.tier = options.tier;
    if (options.phoneId) state.phoneId = options.phoneId;

    if (view === "detail") history.pushState(null, "", `#phone/${state.phoneId}`);
    else if (view === "catalog") history.pushState(null, "", `#catalog/${state.tier}`);
    else if (view === "landing") history.pushState(null, "", location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  }

  function renderLanding() {
    const topPhones = [...PHONES]
      .sort((a, b) => performanceFor(b).score - performanceFor(a).score)
      .slice(0, 3);

    app().innerHTML = `
      <section class="landing-shell">
        <div class="hero-copy">
          <div class="signal-label"><span></span>${t("performanceFirst")}</div>
          <h1>${t("landingTitle").replace(/\n/g, "<br>")}</h1>
          <p class="hero-lede">${t("landingSub")}</p>
          <div class="hero-actions">
            <button class="button button-dark" id="start">${t("start")}${icon("arrow")}</button>
            <button class="button button-light" id="browse-all">${t("browseAll")}${icon("chevron")}</button>
          </div>
          <div class="trust-line">
            <span><strong>${PHONES.length}</strong> ${t("statPhones")}</span>
            <span><strong>${Object.keys(BRAND_SITES).length}</strong> ${t("statBrands")}</span>
            <span><strong>AnTuTu v11</strong> ${t("referenceBasis")}</span>
          </div>
        </div>

        <aside class="performance-board" aria-label="${t("tierExplorer")}">
          <div class="board-head">
            <span>${t("performanceIndex")}</span>
            <span class="live-dot">${t("reference")}</span>
          </div>
          ${topPhones.map((phone, index) => {
            const perf = performanceFor(phone);
            return `
              <button class="leader-row" data-phone="${phone.id}">
                <span class="leader-rank">0${index + 1}</span>
                <span class="leader-main"><strong>${phone.model}</strong><small>${phone.chipset}</small></span>
                <span class="leader-score">${formatScore(perf.score)}</span>
              </button>
            `;
          }).join("")}
          <div class="board-foot">${t("estimatedScoreNote")}</div>
        </aside>
      </section>

      <section class="tier-section">
        <div class="section-heading">
          <div><span class="section-index">01</span><h2>${t("chooseByPerformance")}</h2></div>
          <p>${t("chooseByPerformanceSub")}</p>
        </div>
        <div class="tier-grid">
          ${TIER_ORDER.map((tier, index) => {
            const meta = TIER_META[tier];
            const count = PHONES.filter(phone => performanceFor(phone).tier === tier).length;
            return `
              <button class="tier-card tier-${tier}" data-tier="${tier}">
                <span class="tier-number">0${index + 1}</span>
                <span class="tier-name">${tierLabel(tier)}</span>
                <span class="tier-range">${meta.range}</span>
                <span class="tier-description">${t(`tier_${tier}_desc`)}</span>
                <span class="tier-count">${count} ${t("models")} ${icon("arrow")}</span>
              </button>
            `;
          }).join("")}
        </div>
      </section>

      <section class="method-section">
        <div class="method-kicker">${t("howItWorks")}</div>
        <div class="method-grid">
          <article><span>01</span><h3>${t("methodPerformance")}</h3><p>${t("methodPerformanceSub")}</p></article>
          <article><span>02</span><h3>${t("methodFit")}</h3><p>${t("methodFitSub")}</p></article>
          <article><span>03</span><h3>${t("methodReality")}</h3><p>${t("methodRealitySub")}</p></article>
        </div>
      </section>
    `;

    document.getElementById("start").addEventListener("click", startSurvey);
    document.getElementById("browse-all").addEventListener("click", () => navigate("catalog", { tier: "all" }));
    bindPhoneLinks();
    document.querySelectorAll("[data-tier]").forEach(button => {
      button.addEventListener("click", () => navigate("catalog", { tier: button.dataset.tier }));
    });
  }

  function startSurvey() {
    state.view = "question";
    state.currentQId = "budget";
    state.path = [];
    history.pushState(null, "", "#picker");
    render();
  }

  function buildAccum() {
    const accum = {
      maxPrice: 99999,
      weights: { gaming: 1, camera: 1, battery: 1, business: 1, daily: 1, foldable: 0 },
      sizePref: "any",
      brandLean: null
    };
    let slot = 0;

    state.path.forEach(step => {
      const question = SURVEY[step.qId];
      const option = question && question.options.find(item => item.key === step.optionKey);
      if (!option) return;

      let multiplier = 1;
      if (USAGE_DETAIL_QS.has(step.qId)) {
        multiplier = SLOT_MULTIPLIERS[slot] || SLOT_MULTIPLIERS.at(-1);
        slot += 1;
      } else if (USAGE_HUB_QS.has(step.qId) && option.next && USAGE_DETAIL_QS.has(option.next)) {
        multiplier = SLOT_MULTIPLIERS[slot] || SLOT_MULTIPLIERS.at(-1);
      }

      if (option.maxPrice !== undefined) accum.maxPrice = Math.min(accum.maxPrice, option.maxPrice);
      if (option.weights) Object.entries(option.weights).forEach(([key, value]) => {
        accum.weights[key] = (accum.weights[key] || 0) + value * multiplier;
      });
      if (option.size) accum.sizePref = option.size;
      if (option.brandLean) accum.brandLean = option.brandLean;
    });
    return accum;
  }

  function scorePhone(phone, accum) {
    if (phone.price_cny > accum.maxPrice * 1.15) return -1;

    let totalWeight = 0;
    let weighted = 0;
    TRAITS.forEach(trait => {
      const weight = accum.weights[trait] || 0;
      totalWeight += weight;
      weighted += weight * (phone.scores[trait] || 0);
    });
    const traitScore = totalWeight ? weighted / totalWeight / 5 : 0.5;
    const performanceScore = Math.min(1, performanceFor(phone).score / 4520000);

    let sizeBonus = 0.025;
    const foldable = phone.categories.includes("foldable");
    if (accum.sizePref === "compact") sizeBonus = !foldable && phone.screen_in <= 6.5 ? 0.1 : -0.04;
    if (accum.sizePref === "standard") sizeBonus = !foldable && phone.screen_in > 6.5 && phone.screen_in < 7 ? 0.1 : -0.04;
    if (accum.sizePref === "large") sizeBonus = phone.screen_in >= 6.7 || foldable ? 0.1 : -0.04;
    if (accum.sizePref === "fold") sizeBonus = foldable ? 0.16 : -0.13;

    const budgetRatio = phone.price_cny / accum.maxPrice;
    const budgetBonus = budgetRatio <= 0.8 ? 0.035 : budgetRatio > 1 ? -0.07 : 0;
    const brandBonus = accum.brandLean && accum.brandLean.includes(phone.brand) ? 0.075 : 0;

    return traitScore * 0.64 + performanceScore * 0.24 + sizeBonus + budgetBonus + brandBonus;
  }

  function rankPhones() {
    const accum = buildAccum();
    return PHONES
      .filter(phone => phone.price_cny <= accum.maxPrice * 1.15)
      .map(phone => ({ p: phone, score: scorePhone(phone, accum) }))
      .sort((a, b) => b.score - a.score || performanceFor(b.p).score - performanceFor(a.p).score);
  }

  function displayPct(score) {
    return Math.round(Math.max(0, Math.min(1, score)) * 100);
  }

  function renderQuestion() {
    const question = SURVEY[state.currentQId];
    if (!question) {
      state.view = "results";
      render();
      return;
    }

    const visited = new Set(state.path.map(step => step.qId));
    const isMore = state.currentQId === "morePriorities";
    let visibleIndex = 0;
    const options = question.options.map(option => ({
      ...option,
      done: isMore && option.next && visited.has(option.next)
    }));
    const progress = Math.min(100, Math.round((state.path.length / 6) * 100));

    app().innerHTML = `
      <section class="question-layout">
        <aside class="question-context">
          <span class="section-index">02</span>
          <h1>${t("pickerTitle")}</h1>
          <p>${t("pickerSub")}</p>
          <div class="question-progress"><span style="width:${progress}%"></span></div>
          <div class="progress-copy">${state.path.length + 1} / ~6</div>
        </aside>
        <div class="question-panel">
          <div class="question-label">${tr(question.label)}</div>
          <h2>${tr(question.title)}</h2>
          <div class="options-grid">
            ${options.map(option => {
              if (option.done) {
                return `<button class="option-card done" disabled><span class="option-key">✓</span><strong>${tr(option.label)}</strong><small>${t("alreadyPicked")}</small></button>`;
              }
              visibleIndex += 1;
              return `<button class="option-card" data-key="${option.key}"><span class="option-key">${visibleIndex}</span><strong>${tr(option.label)}</strong><small>${tr(option.sub)}</small>${icon("chevron")}</button>`;
            }).join("")}
          </div>
          <div class="question-nav">
            ${state.path.length ? `<button class="text-button" id="back">← ${t("back")}</button>` : "<span></span>"}
            <span>${t("hint")}</span>
          </div>
        </div>
      </section>
    `;

    document.querySelectorAll(".option-card[data-key]").forEach(button => {
      button.addEventListener("click", () => selectOption(button.dataset.key));
    });
    const back = document.getElementById("back");
    if (back) back.addEventListener("click", goBack);
  }

  function selectOption(key) {
    const question = SURVEY[state.currentQId];
    const option = question.options.find(item => item.key === key);
    if (!option) return;
    if (state.currentQId === "morePriorities" && option.next) {
      const visited = new Set(state.path.map(step => step.qId));
      if (visited.has(option.next)) return;
    }
    state.path.push({ qId: state.currentQId, optionKey: key });
    if (option.next) state.currentQId = option.next;
    else state.view = "results";
    render();
  }

  function goBack() {
    if (!state.path.length) return navigate("landing");
    const last = state.path.pop();
    state.currentQId = last.qId;
    render();
  }

  function renderResults() {
    const ranked = rankPhones();
    if (!ranked.length) {
      app().innerHTML = `<section class="empty-state"><span>0</span><h1>${t("noMatches")}</h1><p>${t("noMatchesSub")}</p><button class="button button-dark" id="redo">${t("redo")}${icon("refresh")}</button></section>`;
      document.getElementById("redo").addEventListener("click", startSurvey);
      return;
    }
    const [top, ...rest] = ranked;
    const alternatives = rest.slice(0, 5);

    app().innerHTML = `
      <section class="results-shell">
        <div class="results-heading">
          <div><span class="section-index">03</span><div class="signal-label"><span></span>${t("resultsEyebrow")}</div><h1>${t("resultsTitle")}</h1></div>
          <p>${t("resultsSub")}</p>
        </div>
        ${renderResultHero(top)}
        <div class="alternatives-head"><h2>${t("otherOptions")}</h2><button class="text-button" id="view-catalog">${t("browseAll")} →</button></div>
        <div class="phone-grid">${alternatives.map(({ p, score }) => renderPhoneCard(p, { match: displayPct(score) })).join("")}</div>
        <div class="results-footer"><button class="button button-light" id="redo">${t("redo")}${icon("refresh")}</button></div>
      </section>
    `;
    document.getElementById("redo").addEventListener("click", startSurvey);
    document.getElementById("view-catalog").addEventListener("click", () => navigate("catalog", { tier: "all" }));
    bindPhoneLinks();
  }

  function renderResultHero({ p: phone, score }) {
    const perf = performanceFor(phone);
    const used = usedPriceRange(phone);
    return `
      <article class="result-hero tier-${perf.tier}">
        <div class="result-copy">
          <div class="result-badges"><span>${t("topPick")}</span><span class="tier-pill">${tierLabel(perf.tier)}</span></div>
          <div class="phone-brand">${phone.brand}</div>
          <h2>${phone.model}</h2>
          <p>${tr(phone.summary)}</p>
          <button class="button button-dark" data-phone="${phone.id}">${t("viewDetails")}${icon("arrow")}</button>
        </div>
        <div class="result-metrics">
          <div class="metric-primary"><span>AnTuTu v11</span><strong>${perf.score.toLocaleString()}</strong><small>${t("estimated")}</small></div>
          <div class="metric-pair"><div><span>${t("match")}</span><strong>${displayPct(score)}%</strong></div><div><span>${t("usedPrice")}</span><strong>${formatCny(used.low)}–${formatCny(used.high).replace("¥", "")}</strong></div></div>
          <div class="spec-line"><span>${phone.chipset}</span><span>${phone.battery_mah}mAh</span><span>${phone.screen_in}&quot;</span></div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const visible = [...PHONES]
      .filter(phone => state.tier === "all" || performanceFor(phone).tier === state.tier)
      .sort((a, b) => performanceFor(b).score - performanceFor(a).score || a.price_cny - b.price_cny);
    app().innerHTML = `
      <section class="catalog-shell">
        <div class="catalog-heading">
          <div><span class="section-index">01—04</span><div class="signal-label"><span></span>AnTuTu v11</div><h1>${t("catalogTitle")}</h1></div>
          <p>${t("catalogSub")}</p>
        </div>
        <div class="tier-filter" role="group" aria-label="${t("tierExplorer")}">
          <button class="${state.tier === "all" ? "active" : ""}" data-filter="all">${t("allTiers")} <span>${PHONES.length}</span></button>
          ${TIER_ORDER.map(tier => `<button class="${state.tier === tier ? "active" : ""}" data-filter="${tier}">${tierLabel(tier)} <span>${PHONES.filter(phone => performanceFor(phone).tier === tier).length}</span></button>`).join("")}
        </div>
        <div class="catalog-meta"><span>${visible.length} ${t("models")}</span><span>${t("sortedByPerformance")}</span></div>
        <div class="phone-grid catalog-grid">${visible.map(phone => renderPhoneCard(phone)).join("")}</div>
      </section>
    `;
    document.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => navigate("catalog", { tier: button.dataset.filter }));
    });
    bindPhoneLinks();
  }

  function renderPhoneCard(phone, options = {}) {
    const perf = performanceFor(phone);
    const used = usedPriceRange(phone);
    return `
      <article class="phone-card tier-${perf.tier}">
        <button class="phone-card-link" data-phone="${phone.id}" aria-label="${phone.model}">
          <div class="phone-card-top"><span class="tier-pill">${tierLabel(perf.tier)}</span><span class="phone-rank">${formatScore(perf.score)}</span></div>
          <div class="phone-brand">${phone.brand}</div>
          <h3>${phone.model}</h3>
          <p>${phone.chipset}</p>
          <div class="card-price-row"><div><span>${t("newPrice")}</span><strong>${formatCny(phone.price_cny)}</strong></div><div><span>${t("usedPrice")}</span><strong>${formatCny(used.low)}–${formatCny(used.high).replace("¥", "")}</strong></div></div>
          <div class="phone-card-foot">${options.match ? `<span class="match-chip">${options.match}% ${t("match")}</span>` : `<span>${phone.release}</span>`}<span>${t("viewDetails")} ${icon("arrow")}</span></div>
        </button>
      </article>
    `;
  }

  function renderDetail() {
    const phone = PHONES.find(item => item.id === state.phoneId);
    if (!phone) return navigate("catalog", { tier: "all" });
    const perf = performanceFor(phone);
    const used = usedPriceRange(phone);
    const traitLabels = {
      gaming: t("traitGaming"), camera: t("traitCamera"), battery: t("traitBattery"),
      business: t("traitBusiness"), daily: t("traitDaily"), foldable: t("traitFoldable")
    };

    app().innerHTML = `
      <section class="detail-shell tier-${perf.tier}">
        <button class="back-link" id="detail-back">← ${t("backToCatalog")}</button>
        <div class="detail-hero">
          <div class="detail-title">
            <div class="result-badges"><span class="tier-pill">${tierLabel(perf.tier)}</span><span>${phone.release}</span></div>
            <div class="phone-brand">${phone.brand}</div>
            <h1>${phone.model}</h1>
            <p>${tr(phone.summary)}</p>
            <div class="detail-actions">
              <a class="button button-dark" href="${phone.official_url}" target="_blank" rel="noopener noreferrer">${t("viewOfficial")}${icon("external")}</a>
              <a class="button button-light" href="${usedSearchUrl(phone)}" target="_blank" rel="noopener noreferrer">${t("checkListings")}${icon("external")}</a>
            </div>
          </div>
          <div class="antutu-panel">
            <span>AnTuTu v11</span>
            <strong>${perf.score.toLocaleString()}</strong>
            <div class="score-bar"><span style="width:${Math.min(100, perf.score / 45200)}%"></span></div>
            <p>${t("scoreDisclaimer")}</p>
          </div>
        </div>

        <div class="detail-grid">
          <section class="detail-section price-section">
            <div class="detail-section-head"><span>01</span><h2>${t("priceSnapshot")}</h2></div>
            <div class="price-cards">
              <div><span>${t("newPrice")}</span><strong>${formatCny(phone.price_cny)}</strong><small>${t("launchReference")}</small></div>
              <div class="used-price-card"><span>${t("usedPrice")}</span><strong>${formatCny(used.low)}–${formatCny(used.high).replace("¥", "")}</strong><small>${t("usedEstimateNote")}</small></div>
            </div>
          </section>
          <section class="detail-section specs-section">
            <div class="detail-section-head"><span>02</span><h2>${t("coreSpecs")}</h2></div>
            <dl class="spec-list">
              <div><dt>${t("chipset")}</dt><dd>${phone.chipset}</dd></div>
              <div><dt>${t("screen")}</dt><dd>${phone.screen_in}&quot;</dd></div>
              <div><dt>${t("battery")}</dt><dd>${phone.battery_mah}mAh</dd></div>
              <div><dt>${t("camera")}</dt><dd>${phone.camera_mp}MP</dd></div>
            </dl>
          </section>
          <section class="detail-section trait-section">
            <div class="detail-section-head"><span>03</span><h2>${t("fitProfile")}</h2></div>
            <div class="trait-bars">
              ${TRAITS.filter(trait => trait !== "foldable" || phone.scores[trait] > 0).map(trait => `<div><span>${traitLabels[trait]}</span><div><i style="width:${phone.scores[trait] * 20}%"></i></div><strong>${phone.scores[trait]}.0</strong></div>`).join("")}
            </div>
          </section>
          <section class="detail-section reviews-section">
            <div class="detail-section-head"><span>04</span><h2>${t("realReviews")}</h2></div>
            <p>${t("realReviewsSub")}</p>
            <div class="review-links">
              <a href="${bilibiliSearchUrl(phone)}" target="_blank" rel="noopener noreferrer"><span class="review-icon bili">B</span><span><strong>哔哩哔哩</strong><small>${t("bilibiliReviews")}</small></span>${icon("external")}</a>
              <a href="${xhsSearchUrl(phone)}" target="_blank" rel="noopener noreferrer"><span class="review-icon xhs">RED</span><span><strong>小红书</strong><small>${t("xiaohongshuReviews")}</small></span>${icon("external")}</a>
            </div>
          </section>
        </div>
        <div class="detail-note">${t("dataMethodNote")} · ${t("snapshot")} ${DATA_UPDATED}</div>
      </section>
    `;
    document.getElementById("detail-back").addEventListener("click", () => history.length > 1 ? history.back() : navigate("catalog", { tier: perf.tier }));
  }

  function bindPhoneLinks() {
    document.querySelectorAll("[data-phone]").forEach(button => {
      button.addEventListener("click", () => navigate("detail", { phoneId: button.dataset.phone }));
    });
  }

  function restart() {
    state.currentQId = "budget";
    state.path = [];
    navigate("landing");
  }

  function handleKey(event) {
    if (state.view === "landing" && (event.key === "Enter" || event.key === " ")) {
      startSurvey();
      event.preventDefault();
      return;
    }
    if (state.view !== "question") return;
    const question = SURVEY[state.currentQId];
    const visited = new Set(state.path.map(step => step.qId));
    const options = question.options.filter(option => !(state.currentQId === "morePriorities" && option.next && visited.has(option.next)));
    const index = Number.parseInt(event.key, 10);
    if (index >= 1 && index <= options.length) {
      selectOption(options[index - 1].key);
      event.preventDefault();
    } else if (event.key === "Backspace" || event.key === "Escape") {
      goBack();
      event.preventDefault();
    }
  }

  function syncFromHash() {
    const matchPhone = location.hash.match(/^#phone\/(.+)$/);
    const matchCatalog = location.hash.match(/^#catalog\/(.+)$/);
    if (matchPhone && PHONES.some(phone => phone.id === matchPhone[1])) {
      state.view = "detail";
      state.phoneId = matchPhone[1];
    } else if (matchCatalog) {
      state.view = "catalog";
      state.tier = ["all", ...TIER_ORDER].includes(matchCatalog[1]) ? matchCatalog[1] : "all";
    } else if (location.hash === "#picker") {
      state.view = "question";
    } else {
      state.view = "landing";
    }
    render();
  }

  function init() {
    document.querySelectorAll(".lang-switcher button").forEach(button => {
      button.addEventListener("click", () => {
        state.lang = button.dataset.lang;
        localStorage.setItem("pp_lang", state.lang);
        render();
      });
    });
    document.getElementById("brand-home").addEventListener("click", event => {
      event.preventDefault();
      restart();
    });
    document.getElementById("catalog-link").addEventListener("click", event => {
      event.preventDefault();
      navigate("catalog", { tier: "all" });
    });
    document.addEventListener("keydown", handleKey);
    window.addEventListener("popstate", syncFromHash);
    syncFromHash();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
