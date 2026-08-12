(() => {
  const TRAITS = ["gaming", "camera", "battery", "business", "daily", "foldable"];

  // Question IDs whose options carry "primary usage" weights. When the same
  // user picks multiple usages (primary + secondary + tertiary), secondary
  // ones should count less.
  const USAGE_DETAIL_QS = new Set([
    "gameDetail", "photoDetail", "watchDetail", "socialDetail", "workDetail"
  ]);
  const SLOT_MULTIPLIERS = [1.0, 0.6, 0.4, 0.3, 0.25];

  // Also dampen the initial "usage" & "morePriorities" hub picks themselves
  // so that 2nd+ secondary usages don't over-count at the hub level either.
  const USAGE_HUB_QS = new Set(["usage", "morePriorities"]);

  const state = {
    lang: localStorage.getItem("pp_lang") || detectLang(),
    view: "landing",           // 'landing' | 'question' | 'results'
    currentQId: "budget",      // id of current question
    path: [],                  // [{ qId, optionKey }]
    accum: null,               // accumulated filters/weights; rebuilt each step
  };

  function detectLang() {
    const n = (navigator.language || "en").toLowerCase();
    if (n.startsWith("zh")) return "zh";
    if (n.startsWith("ja")) return "ja";
    return "en";
  }

  const t = key => (I18N[state.lang] && I18N[state.lang][key]) || key;
  const tr = obj => (obj && obj[state.lang]) || (obj && obj.en) || "";

  // ============ Accumulate state from path ============
  function buildAccum() {
    const a = {
      maxPrice: 99999,
      weights: { gaming: 1, camera: 1, battery: 1, business: 1, daily: 1, foldable: 0 },
      sizePref: "any",
      brandLean: null
    };
    let slot = 0; // how many primary-usage branches have been entered
    for (const step of state.path) {
      const q = SURVEY[step.qId];
      if (!q) continue;
      const opt = q.options.find(o => o.key === step.optionKey);
      if (!opt) continue;

      // Pick multiplier: detail questions count at slot N, each new one
      // dampens the next. Hub picks (usage/morePriorities) use the same
      // multiplier since they're paired with their detail question.
      let mult = 1.0;
      if (USAGE_DETAIL_QS.has(step.qId)) {
        mult = SLOT_MULTIPLIERS[slot] || SLOT_MULTIPLIERS[SLOT_MULTIPLIERS.length - 1];
        slot++;
      } else if (USAGE_HUB_QS.has(step.qId) && opt.next && USAGE_DETAIL_QS.has(opt.next)) {
        // This hub option will lead to a new detail — count its small weight at
        // the upcoming slot.
        mult = SLOT_MULTIPLIERS[slot] || SLOT_MULTIPLIERS[SLOT_MULTIPLIERS.length - 1];
      }

      if (opt.maxPrice !== undefined && opt.maxPrice < a.maxPrice) a.maxPrice = opt.maxPrice;
      if (opt.weights) {
        for (const k of Object.keys(opt.weights)) {
          a.weights[k] = (a.weights[k] || 0) + opt.weights[k] * mult;
        }
      }
      if (opt.size) a.sizePref = opt.size;
      if (opt.brandLean) a.brandLean = opt.brandLean;
    }
    return a;
  }

  // ============ Scoring ============
  function scorePhone(p, a) {
    // Hard budget filter with soft edge
    if (p.price_cny > a.maxPrice * 1.15) return -1;

    // Weighted trait score (weights × phone.scores)
    let totalW = 0, weighted = 0;
    for (const tr of TRAITS) {
      const w = a.weights[tr] || 0;
      const s = p.scores[tr] || 0;
      totalW += w;
      weighted += w * s;
    }
    const traitScore = totalW > 0 ? (weighted / totalW) / 5 : 0.5; // 0..1

    // Size preference
    let sizeBonus = 0;
    const isFold = p.categories.includes("foldable");
    if (a.sizePref === "compact") {
      sizeBonus = (!isFold && p.screen_in <= 6.5) ? 0.12 : -0.05;
    } else if (a.sizePref === "standard") {
      sizeBonus = (!isFold && p.screen_in > 6.5 && p.screen_in < 7) ? 0.12 : -0.05;
    } else if (a.sizePref === "large") {
      // Largest bar phones (>= 6.7") or foldables (they unfold wide)
      sizeBonus = (p.screen_in >= 6.7 || isFold) ? 0.12 : -0.05;
    } else if (a.sizePref === "fold") {
      sizeBonus = isFold ? 0.18 : -0.15;
    } else {
      sizeBonus = 0.05; // 'any' or unrecognized
    }

    // Budget efficiency: small bonus for being well under budget (value)
    const budgetRatio = p.price_cny / a.maxPrice;
    let budgetBonus = 0;
    if (budgetRatio <= 0.8) budgetBonus = 0.04;
    else if (budgetRatio > 1) budgetBonus = -0.08;

    // Brand lean: soft bonus if brand matches the user's lean
    let brandBonus = 0;
    if (a.brandLean && a.brandLean.includes(p.brand)) brandBonus = 0.08;

    // Raw score — may exceed 1.0 when many bonuses stack. Preserved so sort
    // doesn't tie-collapse at the top. Display is clamped separately.
    return traitScore + sizeBonus + budgetBonus + brandBonus;
  }

  function displayPct(score) {
    return Math.round(Math.max(0, Math.min(1, score)) * 100);
  }

  function rankPhones() {
    const a = buildAccum();
    // Budget hard-filter separately so negative sentinel is unambiguous
    const scored = PHONES
      .filter(p => p.price_cny <= a.maxPrice * 1.15)
      .map(p => ({ p, score: scorePhone(p, a) }))
      .sort((x, y) => y.score - x.score);
    return scored;
  }

  // ============ Render ============
  const app = () => document.getElementById("app");

  function render() {
    document.documentElement.lang = state.lang;
    document.title = t("appTitle");
    updateLangSwitcher();

    if (state.view === "landing") renderLanding();
    else if (state.view === "question") renderQuestion();
    else if (state.view === "results") renderResults();
  }

  function updateLangSwitcher() {
    document.querySelectorAll(".lang-switcher button").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderLanding() {
    app().innerHTML = `
      <div class="landing">
        <div class="landing-eyebrow">${t("eyebrow")}</div>
        <h1 class="landing-title">${t("landingTitle").replace(/\n/g, "<br>")}</h1>
        <p class="landing-sub">${t("landingSub")}</p>
        <div class="landing-stats">
          <div><strong>${PHONES.length}</strong>${t("statPhones")}</div>
          <div><strong>${Object.keys(BRAND_SITES).length}</strong>${t("statBrands")}</div>
          <div><strong>~2</strong>${t("statTime")}</div>
        </div>
        <button class="btn-primary" id="start">
          ${t("start")} <span class="arrow">→</span>
        </button>
      </div>
      <div class="foot-note">${t("dataNote")} · ${t("lastUpdated")} ${DATA_UPDATED}</div>
    `;
    document.getElementById("start").addEventListener("click", () => {
      state.view = "question";
      state.currentQId = "budget";
      state.path = [];
      render();
    });
  }

  function renderQuestion() {
    const q = SURVEY[state.currentQId];
    if (!q) {
      state.view = "results";
      render();
      return;
    }

    // For morePriorities, mark options whose detail has already been answered
    // as "done" (visible but disabled with a checkmark). This prevents picking
    // the same priority twice while keeping the UI's layout stable.
    const visited = new Set(state.path.map(s => s.qId));
    const isMore = state.currentQId === "morePriorities";
    const enriched = q.options.map(o => ({
      ...o,
      done: isMore && o.next && visited.has(o.next)
    }));

    // Number key shortcut only applies to selectable (non-done) options.
    let visibleIdx = 0;
    const optionsHtml = enriched.map(o => {
      if (o.done) {
        return `
          <button class="option-card done" disabled data-key="${o.key}">
            <span class="option-key">✓</span>
            <span class="option-label">${tr(o.label)}</span>
            <span class="option-sub">${t("alreadyPicked")}</span>
          </button>
        `;
      }
      visibleIdx++;
      return `
        <button class="option-card" data-key="${o.key}">
          <span class="option-key">${visibleIdx}</span>
          <span class="option-label">${tr(o.label)}</span>
          <span class="option-sub">${tr(o.sub)}</span>
        </button>
      `;
    }).join("");

    // Simple progress: "Question N" + subtle fill bar capped at expected length.
    const expectedLen = 6;
    const pct = Math.min(100, Math.round((state.path.length / expectedLen) * 100));

    app().innerHTML = `
      <div class="question-screen">
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
        <div class="question-label">
          <span class="q-count">${t("questionN")} ${state.path.length + 1}</span>
          <span class="q-sep">·</span>
          <span>${tr(q.label)}</span>
        </div>
        <h2 class="question-title">${tr(q.title)}</h2>
        <div class="options-grid">${optionsHtml}</div>
        <div class="question-nav">
          <div>${state.path.length > 0
            ? `<button class="btn-ghost" id="back">← ${t("back")}</button>`
            : ""}</div>
          <div class="question-hint">${t("hint")}</div>
        </div>
      </div>
    `;

    document.querySelectorAll(".option-card").forEach(btn => {
      btn.addEventListener("click", () => selectOption(btn.dataset.key));
    });
    const back = document.getElementById("back");
    if (back) back.addEventListener("click", goBack);
  }

  function selectOption(key) {
    const q = SURVEY[state.currentQId];
    const opt = q.options.find(o => o.key === key);
    if (!opt) return;

    // Guard: in morePriorities, block re-selecting a category whose detail
    // question has already been answered.
    if (state.currentQId === "morePriorities" && opt.next) {
      const visited = new Set(state.path.map(s => s.qId));
      if (visited.has(opt.next)) return;
    }

    state.path.push({ qId: state.currentQId, optionKey: key });

    if (opt.next) {
      state.currentQId = opt.next;
      render();
    } else {
      state.view = "results";
      render();
    }
  }

  function goBack() {
    if (state.path.length === 0) {
      state.view = "landing";
      render();
      return;
    }
    const last = state.path.pop();
    state.currentQId = last.qId;
    render();
  }

  function renderResults() {
    const ranked = rankPhones();
    if (ranked.length === 0) {
      app().innerHTML = `
        <div class="results-screen">
          <div class="results-header">
            <div class="results-eyebrow">${t("resultsEyebrow")}</div>
            <h2 class="results-title">${t("resultsTitle")}</h2>
          </div>
          <div style="text-align:center;color:var(--text-dim);padding:40px">
            No matches. Adjust your budget?
          </div>
          <div class="results-actions">
            <button class="btn-primary" id="redo">${t("redo")}</button>
          </div>
        </div>
      `;
      document.getElementById("redo").addEventListener("click", restart);
      return;
    }

    const [top, ...rest] = ranked;
    const runnerUps = rest.slice(0, 4);

    app().innerHTML = `
      <div class="results-screen">
        <div class="results-header">
          <div class="results-eyebrow">${t("resultsEyebrow")}</div>
          <h2 class="results-title">${t("resultsTitle")}</h2>
        </div>

        ${renderHeroCard(top)}
        ${runnerUps.length ? `
          <div style="font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--text-muted);margin:8px 0 12px;text-align:center">
            ${t("otherOptions")}
          </div>
          <div class="runner-ups">
            ${runnerUps.map(renderRunner).join("")}
          </div>
        ` : ""}

        <div class="results-actions">
          <button class="btn-primary" id="redo">${t("redo")}</button>
        </div>
      </div>
      <div class="foot-note">${t("dataNote")} · ${t("lastUpdated")} ${DATA_UPDATED}</div>
    `;

    document.getElementById("redo").addEventListener("click", restart);
  }

  function xhsSearchUrl(p) {
    return "https://www.xiaohongshu.com/search_result?keyword=" +
      encodeURIComponent(p.model);
  }
  function coolapkSearchUrl(p) {
    return "https://www.coolapk.com/s?q=" + encodeURIComponent(p.model);
  }

  function renderHeroCard({ p, score }) {
    const color = BRAND_COLORS[p.brand] || "#0f1116";
    return `
      <div class="hero-card" style="--brand-color:${color}">
        <div class="hero-badge">${t("topPick")}</div>
        <div class="hero-brand">${p.brand}</div>
        <div class="hero-model">${p.model}</div>
        <div class="hero-summary">${tr(p.summary)}</div>
        <div class="hero-price">¥ ${p.price_cny.toLocaleString()}<span>CNY</span></div>
        <div class="hero-meta">
          <div class="hero-meta-item"><span>${t("release")}</span><strong>${p.release}</strong></div>
          <div class="hero-meta-item"><span>${t("screen")}</span><strong>${p.screen_in}"</strong></div>
          <div class="hero-meta-item"><span>${t("battery")}</span><strong>${p.battery_mah}mAh</strong></div>
          <div class="hero-meta-item"><span>${t("chipset")}</span><strong>${p.chipset}</strong></div>
          <div class="hero-meta-item"><span>${t("camera")}</span><strong>${p.camera_mp}MP</strong></div>
        </div>
        <div class="hero-actions">
          <div class="hero-match">
            <span class="hero-match-dot"></span>
            ${t("match")} ${Math.round(score * 100)}%
          </div>
          <a class="btn-primary" href="${p.official_url}" target="_blank" rel="noopener noreferrer">
            ${t("viewOfficial")} <span class="arrow">→</span>
          </a>
        </div>
        <div class="review-row">
          <span class="review-row-label">${t("reviewsOn")}</span>
          <a class="review-chip xhs" href="${xhsSearchUrl(p)}" target="_blank" rel="noopener noreferrer">
            <span class="chip-dot"></span>${t("reviewsXhs")} →
          </a>
          <a class="review-chip coolapk" href="${coolapkSearchUrl(p)}" target="_blank" rel="noopener noreferrer">
            <span class="chip-dot"></span>${t("reviewsCoolapk")} →
          </a>
        </div>
      </div>
    `;
  }

  function renderRunner({ p, score }) {
    const color = BRAND_COLORS[p.brand] || "#0f1116";
    return `
      <div class="runner-card" style="--brand-color:${color}">
        <a class="runner-main" href="${p.official_url}" target="_blank" rel="noopener noreferrer">
          <div class="runner-brand">${p.brand}</div>
          <div class="runner-model">${p.model}</div>
          <div class="runner-price">¥ ${p.price_cny.toLocaleString()} CNY</div>
          <div class="runner-match">${t("match")} ${Math.round(score * 100)}%</div>
        </a>
        <div class="runner-reviews">
          <a href="${xhsSearchUrl(p)}" target="_blank" rel="noopener noreferrer" title="${t("reviewsXhs")}">小红书</a>
          <a href="${coolapkSearchUrl(p)}" target="_blank" rel="noopener noreferrer" title="${t("reviewsCoolapk")}">酷安</a>
        </div>
      </div>
    `;
  }

  function restart() {
    state.view = "landing";
    state.currentQId = "budget";
    state.path = [];
    render();
  }

  // ============ Keyboard ============
  function handleKey(e) {
    if (state.view === "landing") {
      if (e.key === "Enter" || e.key === " ") {
        state.view = "question";
        state.currentQId = "budget";
        state.path = [];
        render();
        e.preventDefault();
      }
    } else if (state.view === "question") {
      const q = SURVEY[state.currentQId];
      if (!q) return;
      // Number shortcuts apply to selectable (non-done) options only, matching
      // the numbering shown in the UI.
      const visited = new Set(state.path.map(s => s.qId));
      const isMore = state.currentQId === "morePriorities";
      const selectable = q.options.filter(o =>
        !(isMore && o.next && visited.has(o.next))
      );
      const idx = parseInt(e.key);
      if (!isNaN(idx) && idx >= 1 && idx <= selectable.length) {
        selectOption(selectable[idx - 1].key);
        e.preventDefault();
      } else if (e.key === "Backspace" || e.key === "Escape") {
        goBack();
        e.preventDefault();
      }
    } else if (state.view === "results") {
      if (e.key === "Escape" || e.key === "Backspace") {
        restart();
        e.preventDefault();
      }
    }
  }

  // ============ Init ============
  function init() {
    document.querySelectorAll(".lang-switcher button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("pp_lang", state.lang);
        render();
      });
    });
    document.addEventListener("keydown", handleKey);
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
