/* ==========================================================================
   RACM 303 (2569) — ST2: System Archetypes Interactive Keynote Deck Engine
   16:9 Stage · Animated SVG Sub-Steps · Live Capability Trap Sim
   Workshop Timer · 6-Case Diagnostic Quiz · Role-Aware Facilitator Key Drawer
   ========================================================================== */
(function () {
  "use strict";

  const ROLE = window.PORTAL_ROLE === "faculty" ? "faculty" : "student";
  const ASSET_VER = "20261222st2v28";
  const PDF_ALMA_HREF = `exports/pdf/RACM303_2569_ST2_Alma.pdf?v=${ASSET_VER}`;
  const PDF_SLIDES_HREF = `exports/pdf/RACM303_2569_ST2_System_Archetypes_Slides.pdf?v=${ASSET_VER}`;
  const PPTX_SLIDES_HREF = `exports/pptx/RACM303_2569_ST2_System_Archetypes_Slides.pptx?v=${ASSET_VER}`;
  const PDF_SUMMARY_HREF = `exports/pdf/RACM303_2569_ST2_System_Archetypes_Summary.pdf?v=${ASSET_VER}`;
  const PDF_WORKSHEET_HREF = `exports/pdf/RACM303_2569_ST2_System_Archetypes_Worksheet.pdf?v=${ASSET_VER}`;
  const PDF_FACKEY_HREF = `exports/pdf/RACM303_2569_ST2_Facilitator_Key.pdf?v=${ASSET_VER}`;

  const DATA = window.RACM_ST2_DATA;
  const SVG = window.RACM_ST2_SVG;
  const alma = window.RACM_ST2_ALMA_LESSON;
  if (!DATA || !SVG) {
    console.warn("[ST2] Missing st2_data.js or st2_diagrams.js");
    return;
  }

  const state = {
    isOpen: false,
    exportMode: false,
    slideIdx: 0,
    subStep: 1,
    mapZoom: false,
    almaStatus: "new",
    theme: loadTheme(),
    notesOpen: false,
    overviewOpen: false,
    dlMenuOpen: false,
    laserActive: false,
    blackoutActive: false,
    quizIdx: 0,
    quizAnswers: loadQuiz(),
    // Capability Trap Live Simulator state
    sim: {
      preset: "balanced",
      harderBias: 0.55,    // 0 = max Work Smarter, 1 = max Work Harder
      improveDelay: 6,     // months delay before capability rises
      pressure: 1.0        // demand pressure multiplier
    },
    // Workshop Timer state
    timer: {
      remainingSec: 300,
      presetSec: 300,
      running: false,
      intervalId: null,
      floating: false
    }
  };

  function loadTheme() {
    try {
      const s = localStorage.getItem("racm303_io_clean_theme");
      if (s === "dark" || s === "light") return s;
    } catch (_) {}
    return "light";
  }

  function saveTheme(t) {
    try { localStorage.setItem("racm303_io_clean_theme", t); } catch (_) {}
  }

  function loadQuiz() {
    try { return JSON.parse(localStorage.getItem("racm303_st2_quiz_v1") || "{}") || {}; }
    catch (_) { return {}; }
  }

  function saveQuiz() {
    try { localStorage.setItem("racm303_st2_quiz_v1", JSON.stringify(state.quizAnswers)); } catch (_) {}
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  // Ensure Google Fonts are present for crisp Thai typography
  function ensureFonts() {
    if (document.getElementById("st2GoogleFonts")) return;
    const link = document.createElement("link");
    link.id = "st2GoogleFonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700;800&display=swap";
    document.head.appendChild(link);
  }

  // =========================================================================
  // CAPABILITY TRAP DISCRETE-TIME MODEL (Repenning & Sterman, 2001/2002)
  // Captures the genuine "Worse-Before-Better" valley vs Fire-Fighting Spiral
  // =========================================================================
  function runCapabilitySim(params) {
    const T = 60; // 60 months
    const hBias = Math.max(0.1, Math.min(0.96, Number(params.harderBias)));
    const delay = Math.max(2, Math.min(18, Math.round(Number(params.improveDelay))));
    const demand = 100 * Number(params.pressure || 1.0);

    let cap = 100;         // initial process capability
    const investPipe = new Array(T + delay + 2).fill(0);
    const perfArr = [];
    const capArr = [];
    const baseInvest = 0.08 * demand * (1 - hBias); // steady baseline

    for (let i = 0; i < delay; i += 1) investPipe[i] = 0.04;

    for (let t = 0; t < T; t += 1) {
      // Total staff time = 1.0 split between workTime and improveTime
      const gap = Math.max(-20, demand - (cap * 0.96));
      const urgency = Math.max(0, Math.min(1, gap / 50));

      // Work Harder steals time from improvement when hBias is high
      const workShare = Math.min(0.985, Math.max(0.55, 0.72 + (hBias - 0.5) * 0.42 + urgency * hBias * 0.14));
      const improveShare = 1 - workShare;

      // Short-term throughput boost from working harder (diminishing returns + fatigue)
      const effortBoost = 0.55 + workShare * 0.58;
      // Performance = Capability * effortBoost (immediately drops when staff shifts to improvement!)
      const perf = Math.max(25, Math.min(165, cap * effortBoost * (1 / (0.85 + 0.15 * params.pressure))));

      // Capability dynamics: natural erosion + overwork erosion + delayed improvement gain
      const decay = 0.017 * cap + (workShare > 0.80 ? (workShare - 0.80) * 14.5 : 0);
      const addedInvest = improveShare * 9.8 + baseInvest * 0.012;
      investPipe[t + delay] = addedInvest;
      const maturedGain = investPipe[t];

      cap = Math.max(36, Math.min(150, cap + maturedGain - decay));

      perfArr.push(perf);
      capArr.push(cap);
    }

    return {
      T,
      demand,
      perf: perfArr,
      cap: capArr,
      finalPerf: Math.round(perfArr[T - 1]),
      finalCap: Math.round(capArr[T - 1]),
      minEarlyPerf: Math.round(Math.min(...perfArr.slice(0, Math.min(16, T))))
    };
  }

  function renderSimSvg(res) {
    const W = 780, H = 345, PL = 52, PR = 24, PT = 28, PB = 44;
    const iw = W - PL - PR, ih = H - PT - PB;
    const maxY = 160, minY = 20;
    const xOf = (t) => PL + (t / (res.T - 1)) * iw;
    const yOf = (v) => PT + (1 - (Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * ih;

    const gridYs = [40, 60, 80, 100, 120, 140];
    const grid = gridYs
      .map((g) => `<line x1="${PL}" y1="${yOf(g)}" x2="${W - PR}" y2="${yOf(g)}" stroke="var(--st2-border)" stroke-width="1"/>
        <text x="${PL - 8}" y="${yOf(g) + 4}" text-anchor="end" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-muted)">${g}</text>`)
      .join("");
    const xTicks = [0, 12, 24, 36, 48, 59]
      .map((m) => `<line x1="${xOf(m)}" y1="${PT}" x2="${xOf(m)}" y2="${H - PB}" stroke="var(--st2-border)" stroke-width="0.8" stroke-dasharray="3 4"/>
        <text x="${xOf(m)}" y="${H - PB + 18}" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-muted)">${m === 59 ? 60 : m} ด.</text>`)
      .join("");

    const dPerf = res.perf.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
    const dCap = res.cap.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
    const refY = yOf(100);

    // Highlight worse-before-better dip if finalPerf > 102 and minEarlyPerf < 98
    let dipNote = "";
    if (res.finalPerf >= 105 && res.minEarlyPerf < 99) {
      const dipIdx = res.perf.slice(0, 18).indexOf(Math.min(...res.perf.slice(0, 18)));
      dipNote = `<circle cx="${xOf(dipIdx)}" cy="${yOf(res.perf[dipIdx])}" r="6" fill="var(--st2-delay)" stroke="var(--st2-canvas)" stroke-width="2"/>
        <text x="${Math.max(PL + 60, xOf(dipIdx) + 10)}" y="${yOf(res.perf[dipIdx]) + 18}" font-family="var(--st2-font-display)" font-size="11" font-weight="700" fill="var(--st2-delay)">หุบเขา Worse-Before-Better (${Math.round(res.perf[dipIdx])})</text>`;
    }

    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
      ${grid}${xTicks}
      <line x1="${PL}" y1="${refY}" x2="${W - PR}" y2="${refY}" stroke="var(--st2-muted)" stroke-width="1.4" stroke-dasharray="6 4"/>
      <text x="${W - PR - 4}" y="${refY - 6}" text-anchor="end" font-family="var(--st2-font-mono)" font-size="10" font-weight="700" fill="var(--st2-muted)">ฐานเริ่มต้น (100)</text>
      <path d="${dCap}" fill="none" stroke="var(--st2-b)" stroke-width="3" stroke-dasharray="7 4"/>
      <path d="${dPerf}" fill="none" stroke="var(--st2-exit)" stroke-width="3.6" stroke-linejoin="round"/>
      ${dipNote}
      <g transform="translate(${PL + 10}, ${PT - 14})">
        <line x1="0" y1="0" x2="22" y2="0" stroke="var(--st2-exit)" stroke-width="3.5"/>
        <text x="28" y="4" font-family="var(--st2-font-display)" font-size="11.5" font-weight="700" fill="var(--st2-ink)">ผลงานจริง (Performance)</text>
        <line x1="205" y1="0" x2="227" y2="0" stroke="var(--st2-b)" stroke-width="3" stroke-dasharray="6 3"/>
        <text x="233" y="4" font-family="var(--st2-font-display)" font-size="11.5" font-weight="700" fill="var(--st2-ink)">ขีดความสามารถระบบ (Capability)</text>
      </g>
      <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-muted)">เวลาจำลอง (เดือนที่ 0 – 60) · Delay = ${state.sim.improveDelay} เดือน</text>
    </svg>`;
  }

  // =========================================================================
  // SLIDE RENDERERS
  // =========================================================================
  function renderCard(c) {
    const body = c.items
      ? `<ul>${c.items.map((it) => `<li>${it}</li>`).join("")}</ul>`
      : `<p>${c.p || ""}</p>`;
    return `<div class="st2-card ${c.tone || ""}">
      ${c.k ? `<div class="st2-card-k">${c.k}</div>` : ""}
      <h3>${c.h || ""}</h3>
      ${body}
      ${c.foot ? `<div class="st2-card-foot">${c.foot}</div>` : ""}
    </div>`;
  }

  function renderTimerWidget(presetSec, label) {
    const rem = state.timer.presetSec === presetSec ? state.timer.remainingSec : presetSec;
    return `<div class="st2-stage-timer">
      <div style="font-family:var(--st2-font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--st2-muted);text-transform:uppercase;">${esc(label || "WORKSHOP TIMER")}</div>
      <div class="st2-timer-digits ${rem <= 30 && rem > 0 ? "is-low" : ""}" id="st2TimerDigits">${formatTime(rem)}</div>
      <div class="st2-timer-btns">
        <button type="button" class="st2-btn is-active" id="st2TimerStartBtn">${state.timer.running ? "⏸ หยุดชั่วคราว" : "▶ เริ่มจับเวลา"}</button>
        <button type="button" class="st2-btn" id="st2TimerResetBtn">↺ รีเซ็ต (${formatTime(presetSec)})</button>
        <button type="button" class="st2-btn" data-st2-tadd="60">+1 น.</button>
        <button type="button" class="st2-btn" data-st2-tadd="-60">−1 น.</button>
      </div>
    </div>`;
  }

  // Before identifying a structure, let the class retell the case and predict the graph.
  const caseSteps = 2;
  const isCase = slide => slide.layout === "archetype";
  const investigating = slide => isCase(slide) && !state.exportMode && state.subStep < slide.maxSteps;
  const storyGraph = slide => window.RACM_ST2_TRENDS.storyGraph(slide.svgKind);

  const archetypes = DATA.FIELD_CASES;
  const reflection = slide => window.RACM_ST2_REFLECTION?.[slide.svgKind];
  const worksheetPage = slide => 8 + archetypes.indexOf(slide);
  const writerButton = (kind = "") => state.exportMode ? "" :
    `<button type="button" class="st2-btn st2-field-btn" data-st2-write="${kind}">ฝึกเขียน CLD ทีละคำถาม</button>`;

  function renderInquiry(slide, step) {
    const first = step === 1;
    return `<div class="st2-arch-grid st2-inquiry">
      <div class="st2-scene-card">
        <span class="st2-lesson-count">เหตุการณ์สมมติ · ชวนคุยจากภาคสนาม</span>
        <p>${esc(slide.openingStory)}</p>
        <div class="st2-scene-foot">${first ? "เล่าใจความให้เพื่อนฟังใน 2–3 ประโยค แล้วลองตั้งสมมติฐานแรก" :
          "ก่อนตั้งชื่อตัวแปรแรก · " + esc(reflection(slide).nodes[0])}</div>
      </div>
      <div class="st2-lesson" aria-live="polite">
        <span class="st2-lesson-count">ขั้น ${step} / ${slide.maxSteps} · ${first ? "จับใจความและหาตัวแปร" : "Behavior Over Time"}</span>
        <h3>${esc(first ? slide.storyQuestion : slide.trendQuestion)}</h3>
        ${first ? `<div class="st2-lesson-tip">ขีดเส้นใต้สิ่งที่เพิ่มหรือลดได้ คุณจะตั้งชื่อแต่ละตัวแปรอย่างไร แล้วจะวัดจากอะไร?</div>` :
          `<details class="st2-plot"><summary>เทียบกับกราฟตัวอย่าง</summary>${storyGraph(slide)}</details>`}
        <button type="button" class="st2-btn is-active" data-st2-step="${step+1}">${first ? "ลองวาดกราฟ" : "เริ่มจากตัวแปรแรก"} →</button>
      </div>
    </div>`;
  }

  function loopQuestion(graph, next) {
    if (next?.loop) {
      const path = next.loop.route.map(i => esc(graph.nodes[i].label.replace(/\n/g, " ")));
      return `<strong>${path.join(" → ")} → ${path[0]}</strong><br>ผลย้อนกลับมาขยายหรือถ่วงการเปลี่ยนแปลงแรก? ลองนับเครื่องหมายลบในเส้นทางนี้`;
    }
    if (next?.loopName) return "ลองตั้งชื่อวงสั้น ๆ ให้เพื่อนเข้าใจว่าอะไรเกิดขึ้นซ้ำและส่งผลอย่างไร";
    return "";
  }

  function nextQuestion(slide, graph, step) {
    const guide = reflection(slide);
    const next = graph.steps[step];
    if (!next) return esc(guide.beliefs[0]) + " " + esc(guide.beliefs[1]);
    if (next.node) return esc(guide.nodes[graph.nodes.indexOf(next.node)]);
    if (next.polarity) return esc(guide.edges[graph.edges.indexOf(next.polarity)]);
    if (next.loop || next.loopName) return loopQuestion(graph, next);
    const {from, to} = next.edge;
    const name = i => esc(graph.nodes[i].label.replace(/\n/g, " "));
    return `<strong>${name(from)} กับ ${name(to)}</strong><br>จากเรื่องที่เล่า ลูกศรควรเริ่มที่ตัวแปรไหนและชี้ไปที่ตัวแปรไหน?`;
  }

  function nextAction(slide) {
    if (slide.layout === "fieldVoices") {
      if (slide.offset + slide.keys.length < archetypes.length) return "เทียบแม่แบบต่อ";
      return slide.matching ? "สังเคราะห์ CLD" : "ดูวงจรที่ซ่อนอยู่";
    }
    if (slide.id === "field-guide") return "จับคู่เรื่องกับแม่แบบ";
    if (slide.id === "field-synthesis") return "ส่งภาพ CLD";
    if (slide.layout === "patternIntro") return "ดูโครงสร้าง";
    if (slide.layout === "patternReview") return slide.offset + slide.keys.length === archetypes.length ? "กิจกรรมกลุ่ม" : "ทบทวนต่อ";
    if (slide.layout === "bookPattern") return window.RACM_ST2_BOOK.next(slide, state.subStep);
    if (slide.layout === "cover") return "ดูวาระ";
    if (slide.layout === "agenda") return "เริ่มกิจกรรม";
    if (slide.id === "stories" || (slide.id === "shared" && state.subStep === slide.maxSteps)) return "ชมคลิป";
    if (slide.layout === "video") return "ชวนคิด";
    if (slide.layout === "illustratedLoop") {
      if (state.subStep === slide.maxSteps) return slide.id === "cld-anger" ? "ความหิวกับการกิน" : "เรื่องความเครียด";
      return ["ลูกศรไป", "เฉลยเครื่องหมาย", "ลูกศรกลับ", "เฉลยเครื่องหมาย", "เปิดชนิดวง", "ดูกราฟ BOT"][state.subStep - 1];
    }
    if (slide.layout === "cldIntro") {
      if (state.subStep === slide.maxSteps) return "จากเส้นสู่วง";
      if (state.subStep === 3 || state.subStep === 6) return "เฉลยเครื่องหมาย";
    }
    if (slide.layout === "farm") return "เริ่มเฉลย";
    if (slide.layout === "farmSolution" && state.subStep === slide.maxSteps) return "CLD เมือง B";
    if (slide.id === "iceberg" && state.subStep === slide.maxSteps) return "ดูผลย้อนกลับ";
    if (slide.id === "circular" && state.subStep === slide.maxSteps) return "เมือง A";
    if (slide.layout === "cityConcept" && state.subStep === slide.maxSteps) return slide.id === "city-a" ? "เมือง B" : "พื้นฐาน CLD";
    if (slide.layout === "cityMap" && state.subStep === slide.maxSteps) return "ทบทวนภูเขาน้ำแข็ง";
    const labels = {
      orientation: ["มุมร่วมสร้าง"], shared: ["เป้าหมายร่วม"],
      tension: ["ความจริงวันนี้", "แรงตึง", "มุมมอง Gap", "มุมมอง OFI"], iceberg: ["ดูสิ่งที่เกิดซ้ำ", "ดูโครงสร้าง"],
      circular: ["ตามการตัดสินใจ", "ผลระยะแรก", "คนปรับตัว", "ปิดวง"],
      problemTypes: ["วิธีทำ", "ผู้เชี่ยวชาญ", "ทำซ้ำ"],
      whySystems: ["เทียบคำตอบ", "ลองเปลี่ยน"],
      quote: ["ชวนคิด"]
    };
    if (labels[slide.layout]?.[state.subStep - 1]) return labels[slide.layout][state.subStep - 1];
    if (slide.layout === "cldBasics" && state.subStep === slide.maxSteps && state.almaStatus !== "presented") return "ชม Alma";
    if (!slide.maxSteps || state.subStep >= slide.maxSteps) return "ถัดไป";
    if (slide.lessons) return slide.lessons[state.subStep].tag;
    const next = SVG.graphs[slide.svgKind]?.steps[state.subStep - (isCase(slide) ? caseSteps : 0)];
    if (next?.loop) return "เปิด R/B";
    if (next?.loopName) return "เปิดชื่อวง";
    if (next?.polarity) return "เปิดเครื่องหมาย";
    if (next?.edge) return "เปิดลูกศร";
    if (next?.node) return "เปิดตัวแปร";
    return "ขั้นถัดไป";
  }

  function renderWalkthrough(slide, step) {
    const graph = SVG.graphs[slide.svgKind];
    const next = graph.steps[step];
    const named = graph.steps[step - 1].loopName;
    const prompt = !next ? "เบื้องหลังการตัดสินใจ" : next.loop ? "ลองทาย R หรือ B" :
      next.loopName ? "ชวนตั้งชื่อวง" : next.polarity ? "ลองทายเครื่องหมาย" : "ชวนคิดก่อนวาดขั้นต่อไป";
    return `<div class="st2-arch-grid st2-walkthrough">
      ${renderMap(slide, step)}
      <div class="st2-arch-rail">
        <div class="st2-plot">${storyGraph(slide)}</div>
        <div class="st2-info-card is-case">
          <strong class="st2-ic-lbl">${named ? "ปิดวงแล้ว ลองอธิบาย" : "ทวนเรื่องจากพื้นที่"}</strong>
          <p>${esc(named ? reflection(slide).loops[graph.loops.indexOf(named)] : slide.openingStory)}</p>
        </div>
        <div class="st2-info-card is-exit">
          <strong class="st2-ic-lbl">${prompt}</strong>
          <p>${nextQuestion(slide, graph, step)}</p>
        </div>
        <button type="button" class="st2-btn is-active" data-st2-step="${state.subStep + 1}">
          ${next ? nextAction(slide) : "เปิดชื่อแม่แบบและแนวทางแก้"} →</button>
      </div>
    </div>`;
  }

  for (const slide of DATA.SLIDES) {
    if (slide.lessons) slide.maxSteps = slide.lessons.length;
    if (SVG.graphs[slide.svgKind]) {
      const graph = SVG.graphs[slide.svgKind];
      slide.maxSteps = graph.steps.length + (isCase(slide) ? caseSteps + 1 : 0);
      const guide = reflection(slide);
      if (guide) {
        // Use the same prompt sequence in the notes drawer and offline presenter notes.
        const list = rows => rows.map((q,i) => `${i+1}. ${q}`).join("\n");
        slide.notes.prompt += [
          "", `ฝึกเขียน CLD · ใบงานหน้า ${worksheetPage(slide)}`,
          "1 · เรื่องใดเกิดซ้ำแม้เราพยายามแก้แล้ว แนวโน้มเปลี่ยนไปอย่างไร?",
          "2 · ตั้งชื่อตัวแปรที่วัดได้", list(guide.nodes),
          "3 · คลิกเปิดลูกศร ถ้าเหตุเพิ่ม ผลจะเปลี่ยนทางใด เมื่อไร? คลิกอีกครั้งเพื่อดูเครื่องหมายและระยะหน่วง",
          list(guide.edges.map((q,i) => `ตัวแปร ${graph.edges[i].from+1} → ${graph.edges[i].to+1} · ${q}`)),
          "4 · ตามลูกศรกลับมาที่จุดเริ่ม ทาย R/B ก่อนคลิกเปิดชนิดวง แล้วตั้งชื่อก่อนคลิกเปิดชื่อตัวอย่าง", list(guide.loops),
          "5 · ทบทวนความเชื่อ", ...guide.beliefs, "6 · " + guide.goal, "7 · " + guide.change,
          "ดัดแปลงจาก Stroh & Paul (2025), Systems Thinking for Climate Action, หน้า 33–44"
        ].join("\n");
      }
    }
  }

  function fieldButton(kind, label) {
    if (state.exportMode) return "";
    return `<button type="button" class="st2-btn st2-field-btn" data-st2-field="${kind}">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7">
        <rect x="2" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="12" width="6" height="6" rx="1.5"/>
        <rect x="12" y="12" width="6" height="6" rx="1.5"/><path d="M15 1v8M11 5h8"/>
      </svg>${label}</button>`;
  }

  function renderBasics(slide, step) {
    const summary = state.exportMode && state.subStep === 99;
    if (state.exportMode) step = summary ? slide.maxSteps : state.subStep;
    const lesson = slide.lessons[step - 1];
    // Web step 1 is the empty guide, before the first variable appears.
    const firstEnd = SVG.graphs.rumination.steps.length + 1;
    const paired = step > firstEnd;
    const last = step === slide.maxSteps;
    const map = SVG.renderCLD("stress", {uid: "st2-basics", step: step - 1});
    return `<div class="st2-arch-grid st2-basics${paired ? " is-paired" : ""}">
      <div class="st2-cld-card">
        <div class="st2-cld-card-head">
          <span class="st2-cld-card-label">${paired ? "การคิดวนและการรับมือความเครียด" : "จากเรื่องเล่าสู่วงจรเหตุและผล"}</span>
          ${paired && !state.exportMode ? `<button type="button" class="st2-btn" id="st2ZoomMap" aria-pressed="${state.mapZoom}">${state.mapZoom ? "ย่อภาพ" : "ขยายภาพ"}</button>` : ""}
          ${last && !state.exportMode ? `<button type="button" class="st2-btn" data-st2-step="${firstEnd}">ดูเฉพาะวง R</button>` : ""}
        </div>
        <div class="st2-svg-wrap${paired && state.mapZoom ? " is-large" : ""}">${map}</div>
        <div class="st2-basics-key"><span><b>+</b> ทิศเดียวกัน</span><span><b>−</b> ทิศตรงข้าม</span><span><b>||</b> ผลล่าช้า</span></div>
      </div>
      ${summary ? `<div class="st2-lesson">
        <h3>เริ่มอ่านจากตรงกลาง</h3>
        <p>ใช้ระดับความเครียดจากงานเป็นจุดเริ่มต้น อ่านตามลูกศรทีละเส้นโดยให้ปัจจัยอื่นคงที่</p>
        <p><strong>ซ้าย · R เสริมแรง</strong><br>ยิ่งเครียด ยิ่งคิดวน (+) ยิ่งคิดวน ความเครียดก็ยิ่งเพิ่ม (+)</p>
        <p><strong>ขวา · B ปรับสมดุล</strong><br>ยิ่งเครียด ยิ่งใช้วิธีรับมือ (+) เมื่อวิธีนั้นได้ผล ความเครียดลดลง (−) แต่อาจต้องรอ (||)</p>
        <p class="st2-lesson-tip">ลูกศรวงกลมบอกทิศที่อ่าน ลองนับเครื่องหมายลบในแต่ละวง จำนวนคี่คือ B จำนวนคู่รวมศูนย์คือ R</p>
      </div>` : `<div class="st2-lesson" aria-live="polite">
        <span class="st2-lesson-count">ขั้น ${step} / ${slide.maxSteps} · ${lesson.tag}</span>
        <h3>${lesson.title}</h3><p>${lesson.body}</p>
        <div class="st2-lesson-tip">${lesson.tip}</div>
        ${state.exportMode ? "" : `<div class="st2-actions">
          <button type="button" class="st2-btn" data-st2-step="${Math.max(1, step - 1)}" ${step === 1 ? "disabled" : ""}>‹ ย้อน</button>
          ${last ? `<button type="button" class="st2-btn is-active" data-st2-alma>${state.almaStatus === "presented" ? "ทบทวน Alma" : state.almaStatus === "paused" ? "ชม Alma ต่อ" : "ชม Alma · 02:20"} →</button>` : `<button type="button" class="st2-btn is-active" data-st2-step="${step + 1}">${nextAction(slide)} →</button>`}
        </div>`}
      </div>`}
    </div>`;
  }

  function renderMap(slide, step) {
    const graph = SVG.graphs[slide.svgKind];
    const active = graph.steps[step - 1];
    let hint = "";
    const debrief = isCase(slide) && !investigating(slide);
    if (active || (debrief && !state.exportMode)) {
      const name = n => esc(n.label.replace(/\n/g, " "));
      const {node, edge, polarity, loop, loopName} = active || {};
      let title, detail;
      if (debrief) {
        title = esc(reflection(slide).change);
        detail = "เราจะดูอะไรเพื่อรู้ว่าดีขึ้น และต้องระวังผลข้างเคียงใด?";
      } else if (node) {
        title = `ตัวแปร · ${name(node)} (${esc(node.en)})`;
        detail = "เขียนเป็นคำนามที่เพิ่มหรือลดได้ แล้วระบุว่าจะวัดจากอะไร";
      } else if (edge) {
        title = `${name(graph.nodes[edge.from])} → ${name(graph.nodes[edge.to])}`;
        detail = "ถ้าต้นทางเพิ่มและปัจจัยอื่นคงที่ ปลายทางจะสูงขึ้นหรือต่ำลง? ต้องรอผลไหม?";
      } else if (polarity) {
        title = `${name(graph.nodes[polarity.from])} → (${polarity.sign}) ${name(graph.nodes[polarity.to])}`;
        detail = (polarity.sign === "+" ? "เหตุเพิ่ม ผลมีแนวโน้มเพิ่ม" : "เหตุเพิ่ม ผลมีแนวโน้มลด")
          + (polarity.delay ? " · || เห็นผลล่าช้า" : "");
      } else if (loop) {
        title = `${loop.id} · ${loop.negatives % 2 ? "วงจรปรับสมดุล" : "วงจรเสริมแรง"}`;
        detail = `มีเครื่องหมายลบ ${loop.negatives} ตัว · อ่าน${loop.clockwise ? "ตามเข็ม" : "ทวนเข็ม"}นาฬิกา · คุณจะตั้งชื่อวงนี้ว่าอะไร?`;
      } else if (loopName) {
        title = `${loopName.id} · ${esc(loopName.name)} (${esc(loopName.en)})`;
        detail = "ชื่อนี้เล่าพฤติกรรมของวงจรเหมือนหรือต่างจากชื่อที่กลุ่มตั้งไว้อย่างไร?";
      }
      hint = `<div class="st2-step-hint-bar" aria-live="polite">
        <span class="st2-step-tag">${state.subStep} / ${slide.maxSteps}</span>
        <div><strong>${title}</strong><span>${detail}</span></div>
        <button type="button" class="st2-btn" id="st2ZoomMap" aria-pressed="${state.mapZoom}">${state.mapZoom ? "ย่อภาพ" : "ขยายภาพ"}</button>
        <button type="button" class="st2-btn" data-st2-step="${state.subStep < slide.maxSteps ? slide.maxSteps : 1}">
          ${state.subStep < slide.maxSteps ? (isCase(slide) ? "ดูสรุป" : "ดูทั้งภาพ") : "เริ่มใหม่"}</button>
      </div>`;
    }
    return `<div class="st2-cld-card">
      <div class="st2-cld-card-head">
        <span class="st2-cld-card-label">Causal Loop Diagram</span>
        <div class="st2-legend-inline">
          <span class="st2-leg-dot is-r">R เสริมแรง</span>
          <span class="st2-leg-dot is-b">B ปรับสมดุล</span>
          <span class="st2-leg-dot is-d">|| ล่าช้า</span>
        </div>
      </div>
      <div class="st2-svg-wrap${state.mapZoom ? " is-large" : ""}">${SVG.renderCLD(slide.svgKind, {uid: slide.id, step})}</div>
      ${hint}
    </div>`;
  }

  const slideIndex = id => DATA.SLIDES.findIndex(s => s.id === id);
  const isBookPage = s => ["patternIntro", "bookPattern", "patternReview", "theory"].includes(s.layout);
  const slideHashes = new Set([
    ...DATA.SLIDES.filter(s => isBookPage(s) || s.layout === "fieldVoices").map(s=>"st2-"+s.id),
    "st2-field-guide", "st2-field-synthesis", "st2-field-submit", "st2-field-present", "st2-s04-st1-bridge", "st2-s05-what-are-archetypes", "st2-s06-atlas-11", "st2-agenda", "st2-tension", "st2-stories", "st2-traffic", "st2-borneo", "st2-thinking",
    "st2-problem-types", "st2-why-systems", "st2-when-systems", "st2-iceberg", "st2-circular", "st2-city-a", "st2-city-b", "st2-cld-intro", "st2-cld-anger", "st2-cld-hunger", "st2-s02-cld-basics", "st2-city-cld", "st2-farm", "st2-farm-solution", "st2-fixes-reflection"
  ]);
  const agenda = DATA.AGENDA.map(item => ({...item, index: slideIndex(item.id)}));
  const partAt = i => agenda.filter(item => i >= item.index).length;
  const partNumber = n => String(n).padStart(2, "0");
  const workshopLayouts = ["fieldVoices", "fieldTask", "patternIntro", "bookPattern", "patternReview", "theory", "agenda", "orientation", "tension", "shared", "stories", "iceberg", "inquiry", "quote", "fixesComic", "video", "problemTypes", "whySystems", "whenSystems", "circular", "farm", "farmSolution", "cityConcept", "cityMap", "cldIntro", "illustratedLoop"];

  function videoLink(slide) {
    return `<a href="${esc(slide.url)}" target="_blank" rel="noopener">เปิดบน YouTube</a>`;
  }

  function renderVideo(slide, part) {
    const poster = `<img src="${esc(slide.poster)}" width="1172" height="485" alt="">
      <span class="st2-play-icon" aria-hidden="true"></span>`;
    return `<section class="st2-study st2-film">
      <header>
        <div lang="en">${partNumber(part)} &nbsp; / &nbsp; ${esc(slide.subtitle)}</div>
        <h2>${esc(slide.title)}</h2>
      </header>
      ${state.exportMode
        ? `<a class="st2-film-poster" href="${esc(slide.url)}" aria-label="เปิดคลิปบน YouTube">${poster}</a>`
        : `<button type="button" class="st2-film-poster" id="st2PlayFilm" aria-label="เล่นคลิป ${esc(slide.title)}" aria-haspopup="dialog">${poster}</button>`}
      <div class="st2-film-caption">
        <span>${esc(slide.credit)} · ${esc(slide.duration)}</span>
        ${videoLink(slide)}
      </div>
    </section>`;
  }

  // Only contact YouTube after a play gesture. Keep the player outside the
  // scaled canvas and remove the iframe on exit to stop its audio.
  function playFilm(modal, slide) {
    const dialog = document.createElement("dialog");
    dialog.className = "st2-film-dialog";
    dialog.setAttribute("aria-label", slide.title);
    dialog.innerHTML = `<div class="st2-film-bar">
        <strong>${esc(slide.title)} · ${esc(slide.duration)}</strong>
        <button type="button" class="st2-btn" aria-label="ปิดคลิป">✕</button>
      </div>
      <iframe title="${esc(slide.subtitle)}"
        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(slide.videoId)}?autoplay=1&amp;playsinline=1&amp;rel=0"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>
      <div class="st2-film-bar">${videoLink(slide)}
        <button type="button" class="st2-btn is-active">ดูจบแล้ว ชวนคิด →</button>
      </div>`;
    const next = () => { dialog.close(); step(1); };
    dialog.querySelector("button").onclick = () => dialog.close();
    dialog.querySelector(".is-active").onclick = next;
    dialog.onclose = () => dialog.remove();
    dialog.oncontextmenu = e => {
      if (e.button !== 2 || e.pointerType === "touch" || e.target.closest("a") ||
          e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      next();
    };
    dialog.onkeydown = e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        next();
      }
    };
    modal.append(dialog);
    dialog.showModal();
  }

  function orientationGraphic(outward) {
    // Inward pressure and outward initiative. These arrows are not CLD links.
    return `<svg viewBox="0 0 480 390" aria-hidden="true">
      <circle cx="240" cy="195" r="185" fill="var(--st2-surface)" stroke="currentColor" stroke-width="2"/>
      <circle cx="240" cy="195" r="166" fill="none" stroke="currentColor" opacity=".55"/>
      ${[0,90,180,270].map(deg =>
        `<g transform="rotate(${deg} 240 195) translate(240 195) rotate(45)">
          <path transform="translate(0 -198) scale(1 ${outward ? -1 : 1})" fill="currentColor" d="M-7-62H7V25H18L0 62L-18 25H-7Z"/>
        </g>`).join("")}
    </svg>`;
  }

  function teamGraphic(together) {
    const angles = [-130,36,125,68,-35,178,0,-42,128,-90];
    const points = [[112,68],[160,50],[208,68],[111,125],[160,116],[209,125],[115,181],[167,177],[205,221],[132,227]];
    return `<svg viewBox="0 0 320 265" aria-hidden="true">
      <path d="M160 1L315 107H237V262H83V107H5Z" fill="currentColor" opacity=".13"/>
      ${points.map(([x,y],i) =>
        `<path transform="translate(${x} ${y}) rotate(${together ? 0 : angles[i]})" fill="currentColor" d="M0-22L12-3H4V19H-4V-3H-12Z"/>`).join("")}
    </svg>`;
  }

  // A sequence of events before the lesson on signed causal links.
  function renderFeedbackStory(slide, stage) {
    const closed = stage === slide.maxSteps;
    const positions = [[288,33], [473,190], [288,353], [97,190]];
    const arcs = [
      "M358 58 A148 148 0 0 1 430 146", "M430 234 A148 148 0 0 1 366 316",
      "M210 316 A148 148 0 0 1 146 234", "M146 146 A148 148 0 0 1 218 58"
    ];
    const events = slide.stages.slice(0,stage);
    const arc = (d,i) => {
      const draw = !state.exportMode && i === stage-2;
      return `<g class="st2-link${draw ? " is-drawing" : ""}">
        <path class="st2-arc" pathLength="1" d="${d}" marker-end="url(#st2-event-tip)" stroke="currentColor" stroke-width="4" fill="none"/>
        <path class="st2-moving-tip" display="none" fill="currentColor" d="M-18 -8 L1 0 L-18 8 L-14 0 Z" style="offset-path:path('${d}')"/>
      </g>`;
    };
    return `<div class="st2-feedback-story">
      <div><h3>เมือง A คิดเป็นเส้นตรง <span lang="en">(Linear Thinking)</span></h3>
        <div class="st2-story-line">${slide.linear.map(([title,body]) =>
          `<div><b>${title}</b>${body}</div>`).join("")}</div>
        <p>${esc(slide.shortTerm)}</p>
      </div>
      <div><h3>เมือง B มองทั้งระบบ <span lang="en">(Systems Reality)</span></h3>
        <svg viewBox="0 0 576 380" role="img" aria-label="${events.map(e=>e.join(" ")).join(" → ")}${closed ? " → " + esc(slide.stages[0].join(" ")) : ""}">
          <defs><marker id="st2-event-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10L2 5Z" fill="var(--st2-b)"/></marker></defs>
          ${arcs.slice(0,stage-1).map(arc).join("")}
          ${events.map((lines,i) => `<text text-anchor="middle" fill="var(--st2-ink)" font-size="21" font-weight="650">${lines.map((line,n) =>
            `<tspan x="${positions[i][0]}" y="${positions[i][1]+7+(n-(lines.length-1)/2)*28}">${line}</tspan>`).join("")}</text>`).join("")}
          <text text-anchor="middle" fill="currentColor" font-size="21" font-weight="700" x="288" y="184">${closed ? "ผลย้อนกลับ" : "แล้วเกิดอะไรต่อ?"}</text>
          <text text-anchor="middle" fill="currentColor" font-size="17" x="288" y="210">${closed ? "(Feedback)" : "ในเมือง B"}</text>
        </svg>
      </div>
    </div>`;
  }

  function angerPlot() {
    return `<svg viewBox="0 0 420 308" role="img" aria-label="กราฟตัวอย่างความโกรธสองกรณี เมื่อโต้ตอบรุนแรงขึ้นและเมื่อใช้คำพูดอ่อนลง"
      xmlns="http://www.w3.org/2000/svg" fill="var(--st2-ink-2)" font-size="17" font-weight="600">
      <text x="20" y="29">ระดับความโกรธ</text>
      <path d="M31 47V260H391" fill="none" stroke="var(--st2-muted)" stroke-width="2"/>
      <path d="M26 51L31 40 36 51ZM387 255L398 260 387 265Z" fill="var(--st2-muted)"/>
      <text x="390" y="288" text-anchor="end">เวลา</text>
      <g fill="none" stroke-width="4.2" stroke-linecap="round">
        <path class="st2-bot-curve" pathLength="1" stroke="var(--st2-r)" d="M33 145C194 145 300 124 378 44"/>
        <path class="st2-bot-curve" pathLength="1" stroke="var(--st2-b)" d="M33 145C194 145 300 166 378 239"/>
      </g>
      <circle cx="33" cy="145" r="5"/>
      <text x="219" y="79" text-anchor="middle" fill="var(--st2-r)" font-size="20">ยิ่งแรง ยิ่งโกรธ</text>
      <text x="219" y="220" text-anchor="middle" fill="var(--st2-b)" font-size="20">ยิ่งเบา ยิ่งสงบ</text>
    </svg>`;
  }

  function hungerPlot() {
    return `<svg viewBox="0 0 420 308" role="img" aria-label="ความหิวอาจลดลงหรือเพิ่มขึ้นจนพอดี หากรับรู้ผลช้าอาจแกว่งรอบระดับที่พอดี"
      xmlns="http://www.w3.org/2000/svg" fill="var(--st2-ink-2)" font-size="17" font-weight="600">
      <text x="20" y="29">ระดับความหิว</text>
      <path d="M31 47V260H391" fill="none" stroke="var(--st2-muted)" stroke-width="2"/>
      <path d="M26 51L31 40 36 51ZM387 255L398 260 387 265Z" fill="var(--st2-muted)"/>
      <text x="390" y="288" text-anchor="end">เวลา</text>
      <path d="M32 151H394" stroke="var(--st2-ink-2)" stroke-width="2.5" stroke-dasharray="8 6"/>
      <text x="392" y="132" text-anchor="end">จุดพอดี</text>
      <g fill="none" stroke-width="4" stroke-linecap="round">
        <path class="st2-bot-curve" pathLength="1" stroke="var(--st2-b)" d="M36 54C100 136 190 147 372 150"/>
        <path class="st2-bot-curve" pathLength="1" stroke="var(--st2-exit)" d="M36 244C103 175 200 156 372 152"/>
        <path class="st2-bot-curve" pathLength="1" stroke="var(--st2-delay)" d="M36 54C97 54 95 204 148 204S197 119 238 119S275 167 307 167S338 148 372 151"/>
      </g>
      <text x="102" y="53" fill="var(--st2-b)" font-size="18">เริ่มจากหิวมาก</text>
      <text x="100" y="244" fill="var(--st2-exit)" font-size="18">เริ่มจากอิ่มเกินไป</text>
      <text x="390" y="203" text-anchor="end" fill="var(--st2-delay)" font-size="18">รู้ตัวว่าอิ่มช้า</text>
    </svg>`;
  }

  function renderIllustratedLoop(slide, part) {
    const step = Math.min(state.subStep, slide.maxSteps);
    const lesson = slide.lessons[step - 1];
    const paired = step === slide.maxSteps;
    return `<section class="st2-study is-illustrated">
      <header><div>${partNumber(part)} &nbsp; / &nbsp; ${esc(slide.subtitle)}</div><h2>${esc(slide.title)}</h2></header>
      <div class="st2-basic-panels${paired ? " paired" : ""}">
        <figure>${paired ? "<figcaption>วงจรเหตุและผล (CLD)</figcaption>" : ""}${SVG.illustratedLoop(slide,step)}</figure>
        ${paired ? `<figure class="st2-basic-plot"><figcaption>แนวโน้มตามเวลา (BOT)</figcaption>${slide.id === "cld-hunger" ? hungerPlot() : angerPlot()}</figure>` : ""}
      </div>
      <div class="st2-farm-coach" aria-live="polite">
        <strong>ขั้น ${step} / ${slide.maxSteps} · ${esc(lesson.tag)}</strong>
        <div><h3>${esc(lesson.body)}</h3><p>${esc(lesson.ask)}</p></div>
      </div>
    </section>`;
  }


  function renderPracticeCase(slide, part) {
    const heading = `<header><div>${partNumber(part)} &nbsp; / &nbsp; ${esc(slide.subtitle)}</div>
      <h2>${esc(slide.title)}</h2></header>`;
    if (slide.layout === "farm") {
      return `<section class="st2-study is-farm">${heading}
        ${state.exportMode ? "" : `<div class="st2-farm-tools">
          <a class="st2-btn" href="${PDF_ALMA_HREF}#page=20" target="_blank" rel="noopener">ใบงานวาด CLD ↗</a>
        </div>`}
        <div class="st2-farm-story">
          <img src="assets/st2_farm.svg" width="560" height="440" alt="สุนัขจิ้งจอกอยู่ใกล้ฝูงไก่และรังไข่ข้างเล้า">
          <div><h3>${esc(slide.lead)}</h3>
            <ol>${slide.story.map((line,i) => `<li><b>${partNumber(i+1)}</b><span>${esc(line)}</span></li>`).join("")}</ol>
          </div>
        </div>
        <div class="st2-story-prompt"><strong>ลองวาดเอง</strong><span>${esc(slide.task)}</span></div>
      </section>`;
    }

    const step = Math.min(state.subStep, slide.maxSteps);
    const lesson = slide.lessons[step - 1];
    const intro = slide.layout === "cldIntro";
    // Start with just the chicken and egg. Widen the frame as the fox enters.
    const viewBox = step <= 8 ? "332 97 468 289" : step <= 15 ? "0 93 800 292" : null;
    const map = intro ? SVG.renderIntake(step) : SVG.renderCLD(slide.svgKind, {
      uid: "st2-farm", step, neutral: step < 7,
      frame: viewBox
    });
    return `<section class="st2-study ${intro ? "is-cld-intro" : "is-farm-solution"}">${heading}
      ${state.exportMode ? "" : `<div class="st2-farm-tools">
        ${intro ? "" : `<button type="button" class="st2-btn" data-st2-go="${slideIndex("farm")}">อ่านโจทย์</button>`}
        <button type="button" class="st2-btn" id="st2ZoomMap" aria-pressed="${state.mapZoom}">${state.mapZoom ? "ย่อภาพ" : "ขยายภาพ"}</button>
      </div>`}
      <div class="st2-farm-map${state.mapZoom ? " is-large" : ""}">${map}</div>
      <div class="st2-farm-coach" aria-live="polite">
        <strong>ขั้น ${step} / ${slide.maxSteps} · ${esc(lesson.tag)}</strong>
        <div><h3>${esc(lesson.body)}</h3><p>${esc(lesson.ask)}</p></div>
      </div>
    </section>`;
  }


  function trafficQuestion(slide, graph, stage) {
    const { node, edge, polarity, loop, loopName } = graph.steps[stage - 1];
    const name = n => n.label.replace(/\n/g, "");
    if (node) return ["ตัวแปร", name(node) + " วัดได้อย่างไร? ตัวแปรนี้เชื่อมกับอะไรในภาพ?"];
    if (edge) return ["ทายเครื่องหมาย", "ถ้า" + name(graph.nodes[edge.from]) + "เพิ่มขึ้น " + name(graph.nodes[edge.to]) + "จะเพิ่มหรือลด เมื่อปัจจัยอื่นคงเดิม?"];
    if (polarity) return ["ผลของลูกศร " + polarity.sign, slide.effects[graph.edges.indexOf(polarity)]];
    if (loop) return [loop.id + " · ชวนคิด", slide.loopQuestions[graph.loops.indexOf(loop)]];
    return [loopName.id + " · " + loopName.name, slide.readLoops[graph.loops.indexOf(loopName)]];
  }

  function renderCity(slide, part) {
    const stage = Math.min(state.subStep, slide.maxSteps);
    const graph = SVG.graphs[slide.svgKind];
    const [tag, question] = graph ? trafficQuestion(slide, graph, stage) : ["ชวนคิด", slide.prompts[stage - 1]];
    const frame = stage <= 14 ? "0 110 493 415" : stage <= 27 ? "0 110 890 415" :
      stage <= 34 ? "0 99 1090 446" : null;
    const illustration = graph ? SVG.renderCLD(slide.svgKind, { uid: "st2-city", step: stage, frame })
      : window.RACM_ST2_CITY_CONCEPTS.render(slide.id, stage);
    const targets = graph ? [[1, "เริ่มใหม่"], ...graph.loops.map(l => [l.nameStep, l.id]), [slide.maxSteps,"ทั้งภาพ"]] : [];
    return `<section class="st2-study is-${slide.layout}">
      <header><div>${partNumber(part)} &nbsp; / &nbsp; ${esc(slide.subtitle)}</div><h2>${esc(slide.title)}</h2></header>
      ${!state.exportMode ? `<div class="st2-city-jumps">
        ${targets.map(([n, label]) => `<button type="button" class="st2-btn${stage === n ? " is-active" : ""}" data-st2-step="${n}">${esc(label)}</button>`).join("")}
        <button type="button" class="st2-btn" id="st2ZoomMap" aria-pressed="${state.mapZoom}">${state.mapZoom ? "ย่อภาพ" : "ขยายภาพ"}</button>
      </div>` : ""}
      ${graph ? `<div class="st2-city-key"><span>ผลที่ตั้งใจ</span><span>ผลที่ตามมา</span><span>จุดคานงัด</span><span>มาตรการที่ลองได้</span></div>` : ""}
      <div class="st2-city-figure st2-city-${graph ? "map" : "concept"}${state.mapZoom ? " is-large" : ""}">${illustration}</div>
      <div class="st2-city-prompt st2-story-prompt" aria-live="polite"><strong>${esc(tag)}</strong><span>${esc(question)}</span></div>
    </section>`;
  }


  function fieldVoices(slide) {
    const control = slide.matching ? "data-st2-write" : "data-st2-field";
    const exportMode = state.exportMode;
    const instruction = !slide.matching && exportMode
      ? slide.subtitle.replace("เลือกเปิดหนึ่งป้าย", "เลือกหนึ่งข้อความ")
      : slide.subtitle;
    return `<section class="st2-study st2-field-voices">
      <header>
        <div>${esc(slide.kicker)} <span>${esc(slide.range)}</span></div>
        <h2>${esc(slide.title)}</h2>
        <p>${esc(instruction)}</p>
        ${exportMode ? "" : `<button type="button" class="st2-btn st2-field-btn" ${control}="" data-voice-table>ดูตารางครบ 11 แบบ</button>`}
      </header>
      ${window.RACM_ST2_WORKSHOP.voiceTable(slide.keys, exportMode ? null : control)}
    </section>`;
  }


  function fieldTask(slide, part) {
    const guide = slide.task === 1;
    const qr = guide ? "guide" : "submit";
    const folder = guide ? "1W4jvbWLa-VuQEqD2uZdppo8Sr7FgFpYI" : "1G97yUwAYyoez93_hmaRKufer-GLp7lkU";
    const href = "https://drive.google.com/drive/folders/" + folder + "?usp=sharing";
    const overview = slide.id === "field-guide";
    const phase = overview ? "1/4 · จับคู่เรื่องกับแม่แบบ" : ["2/4 · สังเคราะห์ CLD", "3/4 · ส่งภาพ", "4/4 · นำเสนอ"][slide.task-1];
    return `<section class="st2-study st2-task task-${slide.task}">
      <header>
        <div>${partNumber(part)} &nbsp; / &nbsp; FIELDWORK &nbsp; · &nbsp; ${phase}</div>
        <h2>${esc(slide.title)}</h2>
        <p>${esc(slide.subtitle)}</p>
      </header>
      <div class="st2-task-main">
        <div class="st2-task-info">
          <ol>${slide.rows.map(([n,title,description])=>`<li>
            <b>${n}${overview?"<small>นาที</small>":""}</b>
            <div><h3>${esc(title)}</h3><p>${esc(description)}</p></div>
          </li>`).join("")}</ol>
          ${state.exportMode ? `<strong class="st2-task-time">${esc(slide.printLabel || slide.label)}</strong>` :
            renderTimerWidget(slide.timerPresetSec, slide.label)}
        </div>
        <div class="st2-task-code">
          <a href="${href}" target="_blank" rel="noopener noreferrer">
            <strong>${esc(slide.action)} <i aria-hidden="true">↗</i></strong>
            <img src="assets/st2_${qr}.png?v=${ASSET_VER}" alt="QR Code · ${esc(slide.action)}" width="1007" height="1007">
          </a>
          <p>${esc(slide.caption)}</p>
        </div>
      </div>
    </section>`;
  }


  function renderWorkshop(slide, step) {
    const { layout, title, subtitle } = slide;
    const part = partAt(slideIndex(slide.id));
    const flow = layout === "iceberg" ? DATA.ICEBERG : slide;
    const stage = Math.min(step, slide.maxSteps || 1);
    const prompt = flow.prompts?.[stage - 1];
    const hidden = i => i > stage ? 'style="visibility:hidden" aria-hidden="true"' : "";
    if (layout === "cityConcept" || layout === "cityMap") return renderCity(slide, part);
    if (layout === "illustratedLoop") return renderIllustratedLoop(slide, part);
    if (["cldIntro", "farm", "farmSolution"].includes(layout)) return renderPracticeCase(slide, part);
    if (layout === "fieldVoices") return fieldVoices(slide);
    if (layout === "fieldTask") return fieldTask(slide,part);
    if (layout === "stories") return renderOpening();
    if (layout === "video") return renderVideo(slide, part);
    if (layout === "agenda") return `<section class="st2-plan">
      <h2>${esc(title)}</h2>
      <div class="st2-plan-list">${agenda.map((a,i) => `<button type="button" data-st2-go="${a.index}">
        <b>${partNumber(i+1)}</b><strong>${esc(a.th)}</strong>
        <span lang="en">${esc(a.en)}</span><i aria-hidden="true">↗</i>
      </button>`).join("")}</div>
    </section>`;
    let content = "";
    if (layout === "whenSystems") {
      content = `<ol class="st2-signals">${slide.signals.map(([topic,question],i) =>
        `<li><span>${partNumber(i+1)}</span><div><h3>${topic}</h3><p>${question}</p></div></li>`).join("")}</ol>`;
    } else if (layout === "circular") {
      content = renderFeedbackStory(slide, stage);
    } else if (layout === "orientation") {
      content = `<div class="st2-orient">${slide.questions.map(([th,en,q1,q2],i) =>
        `<div ${hidden(i+1)}>${orientationGraphic(i===1)}
          <div><h3>${th} <span lang="en">(${en})</span></h3><p>${q1}</p><p>${q2}</p></div>
        </div>`).join("")}</div>`;
    } else if (layout === "shared") {
      content = `<div class="st2-shared">
        <h3>ภาพอนาคตร่วมกัน <span lang="en">(Shared Vision)</span></h3>
        <div class="st2-team-pair">
          <div>${teamGraphic(false)}<b>แต่ละฝ่ายมุ่งคนละเป้า</b></div>
          <div ${hidden(2)}>${teamGraphic(true)}<b>ต่างบทบาท มุ่งสู่ผลลัพธ์เดียวกัน</b></div>
        </div>
        <h3>ความจริงที่เห็นร่วมกัน <span lang="en">(Shared Current Reality)</span></h3>
      </div>`;
    } else if (layout === "tension") {
      const endpoint = (n, en) => `<div ${hidden(n+1)}><h3>${slide.rows[n][0]} <span lang="en">(${en})</span></h3>
        <p>${slide.rows[n][1]}</p></div>`;
      content = `<div class="st2-tension"><div class="st2-gap">
        ${endpoint(0,"Vision, Mission, Values")}
        <div class="st2-range" ${hidden(3)}>
          <svg width="36" height="168" viewBox="0 0 36 140" aria-hidden="true">
            <path fill="currentColor" d="M18 0L32 24H21V116H32L18 140L4 116H15V24H4Z"/>
          </svg>
          <div class="st2-tension-core">
            <h3>${slide.rows[2][1]} <span lang="en">(Creative Tension)</span></h3>
            <p>เราจะมองแรงตึงนี้อย่างไร? <span lang="en">(Reframe)</span></p>
            <div class="st2-reframe">
              <div ${hidden(4)}><b>ช่องว่าง <span lang="en">(Gap)</span></b>${slide.rows[3][1]}</div>
              <div ${hidden(5)}><b>โอกาสในการพัฒนา <span lang="en">(Opportunity for Improvement: OFI)</span></b>${slide.rows[4][1]}</div>
            </div>
          </div>
        </div>
        ${endpoint(1,"Current Reality")}
      </div><div class="st2-gap-questions">${slide.rows.map(([t,,q],i) =>
        `<div ${hidden(i+1)}><strong>${t}</strong><p>${q}</p></div>`).join("")}</div></div>`;
    } else if (layout === "fixesComic") {
      content = `<div class="st2-fixes-review">
        <figure>
          <div class="st2-net-art">
            <img src="${slide.captionImage}" width="700" height="533" alt="${esc(slide.alt)}">
            <img src="${slide.image}" width="700" height="533" alt="">
          </div>
          <figcaption><a href="${slide.url}" target="_blank" rel="noopener">${esc(slide.credit)}</a></figcaption>
        </figure>
        <div class="st2-fixes-questions">${slide.questions.map(([label,q]) =>
          `<div><h3>${esc(label)}</h3><p>${esc(q)}</p></div>`).join("")}</div>
      </div>`;
    } else if (layout === "problemTypes") {
      content = `<table class="st2-types" aria-label="เปรียบเทียบปัญหาสามแบบ">
        <thead><tr><td></td>${slide.examples.map(([icon,th,en,example]) =>
          `<th scope="col"><div>
            <img src="assets/st2_${icon}.svg" width="90" height="84" alt="">
            <div><b>${th} <span lang="en">(${en})</span></b>${example}</div>
          </div></th>`).join("")}</tr></thead>
        <tbody>${slide.rows.map(([label,...cells],i) =>
          `<tr ${hidden(i+1)}><th scope="row">${label}</th>${cells.map((cell,j) =>
            `<td data-label="${slide.examples[j][1]}">${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
    } else if (layout === "whySystems") {
      content = `<div class="st2-net-case">
        <div><h3>${slide.context}</h3>
          <ol>${slide.tasks.map(([task,type,how],i) =>
            `<li><b>${partNumber(i+1)}</b><div>${task}
              <p ${hidden(2)}><strong>${type}</strong> · ${how}</p>
            </div></li>`).join("")}</ol>
        </div>
        <div class="st2-net-insights">${slide.insights.slice(0, stage).map(([topic,body]) =>
          `<div><h3>${topic}</h3><p>${body}</p></div>`).join("")}
        </div>
      </div>`;
    } else if (layout === "iceberg") {
      content = `<div class="st2-ice">
        <figure><img src="${flow.image}" width="560" height="480" alt="ยอดภูเขาน้ำแข็งอยู่เหนือผิวน้ำ ส่วนรูปแบบและโครงสร้างอยู่ลึกลงไป">
          ${flow.levels.map((l,i) => `<div ${hidden(i+1)}><b>${l.th}</b><span lang="en">(${l.en})</span></div>`).join("")}
        </figure>
        <div class="st2-ice-questions"><strong>${flow.context}
          <a href="${esc(DATA.SLIDES[slideIndex("traffic")].url)}" target="_blank" rel="noopener">ดูคลิปอีกครั้ง</a>
        </strong>
          ${flow.levels.map((l,i) => `<div ${hidden(i+1)}>
            <h3>${l.question}</h3><p>${l.body}</p>${l.feedback ? `<p>${l.feedback}</p>` : ""}
          </div>`).join("")}
        </div></div>`;
    } else if (layout === "quote") {
      content = `<figure class="st2-whole">
        <blockquote>${esc(slide.thai)}</blockquote>
        <p lang="en">“${esc(slide.quote)}”</p><figcaption>${esc(slide.credit)}</figcaption>
        <div ${hidden(2)}>ถ้าดูแค่ความเร็วของรถ เราอาจมองข้ามคนที่เดินเท้า คนที่รอรถโดยสาร และคนที่เปลี่ยนมาขับรถหลังขยายถนน</div>
      </figure>`;
    } else if (layout === "inquiry") {
      content = `<div class="st2-thinking">
        <div class="st2-row-head"><span></span>${slide.columns.map(c => `<b>${esc(c)}</b>`).join("")}</div>
        ${slide.rows.map(([theme,a,b],i) => `<div ${hidden(i+1)}><strong>${esc(theme)}</strong>
          <p data-col="${esc(slide.columns[0])}">${esc(a)}</p><p data-col="${esc(slide.columns[1])}">${esc(b)}</p>
        </div>`).join("")}
      </div>`;
    }
    return `<section class="st2-study is-${layout}">
      <header><div lang="en">${partNumber(part)} &nbsp; / &nbsp; ${esc(subtitle)}</div><h2>${esc(title)}</h2></header>
      <div class="st2-study-figure">${content}</div>
      ${prompt ? `<div class="st2-story-prompt" aria-live="polite"><strong>${["iceberg","circular"].includes(layout) && stage===slide.maxSteps ? "ข้อคิด" : "ชวนคิด"}</strong><span>${esc(prompt)}</span></div>` : ""}
    </section>`;
  }


  function renderOpening() {
    const o = DATA.OPENING;
    return `<div class="st2-opening">
      <h2>${esc(o.title)} <span lang="en">${esc(o.subtitle)}</span></h2>
      <div class="st2-headlines">
        <div class="st2-news-logo" lang="en" aria-hidden="true"><b>BREAKING</b><b>NEWS</b></div>
        ${o.headlines.map(h => `<p>${esc(h)}</p>`).join("")}
      </div>
      <small>${esc(o.source)}</small>
    </div>`;
  }

  function renderSlideBody(slide, idx) {
    const step = state.exportMode ? 99 : state.subStep;
    if (isBookPage(slide)) return window.RACM_ST2_BOOK.lesson(slide, state);
    if (workshopLayouts.includes(slide.layout)) return renderWorkshop(slide, step);
    const isCover = slide.layout === "cover";
    const isDiv = slide.layout === "divider";

    if (isCover) {
      return `<div class="st2-cover">
        <div>
          <div class="st2-cover-badge">${esc(slide.kicker)}</div>
          <h1 class="st2-cover-h1"><span>ST2 ·</span> ${esc(slide.title)}</h1>
          <div class="st2-cover-th">${esc(slide.titleTh).replace(/\n/g, "<br>")}</div>
          <p class="st2-cover-desc">${esc(slide.desc)}</p>
          ${state.exportMode ? "" : `<div class="st2-actions">
            <button type="button" class="st2-btn is-active" data-st2-go="${slideIndex("agenda")}">ดูวาระ →</button>
            ${fieldButton("", "เปิดป้ายภาคสนาม")}
            ${writerButton()}
          </div>`}
          <div class="st2-cover-meta">
            ${slide.meta.map((m) => `<div class="st2-meta-item"><strong>${esc(m.k)}</strong><span>${esc(m.v)}</span></div>`).join("")}
          </div>
        </div>
      </div>`;
    }

    if (slide.layout === "cldBasics") return renderBasics(slide, step);

    if (isDiv) {
      return `<div class="st2-divider">
        <div class="st2-div-num">${esc(slide.divNum)}</div>
        <h2 class="st2-div-title">${esc(slide.title)}</h2>
        <p class="st2-div-sub">${esc(slide.sub)}</p>
        <div class="st2-div-chips">${(slide.chips || []).map((c) => `<span class="st2-chip ${c.tone || ""}">${esc(c.txt)}</span>`).join("")}</div>
      </div>`;
    }

    if (slide.layout === "svgFull") {
      return `<div style="display:flex;flex-direction:column;gap:12px;height:100%;min-height:0;">
        <div class="st2-cld-card" style="flex:1 1 auto;min-height:0;">
          <div class="st2-svg-wrap">${SVG.renderCLD(slide.svgKind, { uid: `${slide.id}` })}</div>
        </div>
        ${slide.callout ? `<div class="st2-callout" style="font-size:14px;padding:11px 16px;">${slide.callout}</div>` : ""}
      </div>`;
    }

    if (isCase(slide)) {
      if (investigating(slide)) {
        return step <= caseSteps ? renderInquiry(slide, step) : renderWalkthrough(slide, step - caseSteps);
      }
      return `<div class="st2-arch-grid">
        ${renderMap(slide, step)}
        <div class="st2-arch-rail">
          <div class="st2-bot-box">
            <div class="st2-bot-title"><span>Behavior Over Time (BOT)</span><span>${state.exportMode ? `ฝึกวาด CLD · ใบงานหน้า ${worksheetPage(slide)}` : "พลวัตตามเวลา"}</span></div>
            ${SVG.renderBOT(slide.botKind)}
          </div>
          <div class="st2-info-card is-case">
            <strong class="st2-ic-lbl">● กรณีศึกษาสุขภาพ / คลินิก</strong>
            <p>${slide.story}</p>
          </div>
          <div class="st2-info-card is-warn">
            <strong class="st2-ic-lbl">▲ สัญญาณเตือนล่วงหน้า</strong>
            <p>${slide.warning}</p>
          </div>
          <div class="st2-info-card is-exit">
            <strong class="st2-ic-lbl">★ จุดคานงัด / ทางออก</strong>
            <p>${slide.leverage}</p>
          </div>
          ${state.exportMode ? "" : `<div class="st2-actions st2-case-actions">
            ${writerButton(slide.svgKind)}${fieldButton(slide.svgKind, "ฝึกกับป้าย")}
          </div>`}
        </div>
      </div>`;
    }

    if (slide.layout === "archetypeWide") {
      // In the worked examples, save the interpretation and proposed actions for the completed map.
      const complete = step >= slide.maxSteps;
      const loopPrompt = loopQuestion(SVG.graphs[slide.svgKind], SVG.graphs[slide.svgKind].steps[step]);
      const bullets = complete ? slide.bullets : [
        { k: "สถานการณ์", v: esc(slide.caseContext) },
        { k: loopPrompt ? "ลองคิดก่อนเปิดดู" : "ชวนตรวจสอบ", v: loopPrompt || esc(slide.traceQuestion) }
      ];
      return `<div class="st2-arch-grid" style="grid-template-columns:1.38fr 1fr;">
        ${renderMap(slide, step)}
        <div class="st2-arch-rail" style="justify-content:center;gap:11px;">
          ${bullets.map((b, bi) => `<div class="st2-info-card ${bi === 3 ? "is-exit" : bi === 1 ? "is-trap" : bi === 2 ? "is-warn" : "is-case"}">
            <strong class="st2-ic-lbl">${esc(b.k)}</strong>
            <p>${b.v}</p>
          </div>`).join("")}
          ${complete ? "" : `<button type="button" class="st2-btn is-active" data-st2-step="${step + 1}">${nextAction(slide)} →</button>`}
        </div>
      </div>`;
    }

    if (slide.layout === "cards3") {
      return `<div style="display:flex;flex-direction:column;gap:16px;">
        <div class="st2-grid-3">${slide.cards.map(renderCard).join("")}</div>
        ${slide.callout ? `<div class="st2-callout">${slide.callout}</div>` : ""}
      </div>`;
    }

    if (slide.layout === "definition") return renderCard(slide.definition);

    if (slide.layout === "twoCol") {
      return `<div style="display:flex;flex-direction:column;gap:16px;">
        <div class="st2-grid-2">${renderCard(slide.left)}${renderCard(slide.right)}</div>
        ${slide.callout ? `<div class="st2-callout is-e">${slide.callout}</div>` : ""}
      </div>`;
    }

    if (slide.layout === "table" || slide.layout === "compactTable") {
      const cls = slide.layout === "compactTable" ? "st2-table is-compact" : "st2-table";
      return `<div class="st2-table-wrap"><table class="${cls}">
        <thead><tr>${slide.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${slide.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
    }

    if (slide.layout === "prompt") {
      return `<div class="st2-grid-2" style="align-items:center;gap:26px;">
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${slide.questions.map((q) => `<div class="st2-callout" style="font-size:18px;line-height:1.58;padding:18px 22px;">${q}</div>`).join("")}
        </div>
        ${renderTimerWidget(slide.timerPresetSec || 120, "DISCUSSION TIMER")}
      </div>`;
    }

    if (slide.layout === "break") {
      return `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;height:100%;">
        ${renderTimerWidget(slide.timerPresetSec || 900, "พักเบรก 15 นาที")}
        <div class="st2-div-chips">
          <span class="st2-chip is-v">${esc(DATA.TERMS.escalation.title)}</span>
          <span class="st2-chip is-d">${esc(DATA.TERMS.successToSuccessful.title)}</span>
          <span class="st2-chip is-b">${esc(DATA.TERMS.tragedyOfCommons.title)}</span>
          <span class="st2-chip is-e">${esc(DATA.TERMS.accidentalAdversaries.title)}</span>
        </div>
      </div>`;
    }

    if (slide.layout === "simulator") {
      const res = runCapabilitySim(state.sim);
      const isTrap = res.finalPerf < 88;
      const isWin = res.finalPerf >= 106;
      const verdict = isWin
        ? `<strong style="color:var(--st2-exit);">ผลระยะยาวดีขึ้น</strong> ช่วงแรกผลงานอยู่ที่ <strong>${res.minEarlyPerf}</strong> เมื่อทีมมีเวลาพัฒนา ความพร้อมเพิ่มเป็น <strong>${res.finalCap}</strong> และผลงานปลายช่วงอยู่ที่ <strong>${res.finalPerf}</strong>`
        : isTrap
        ? `<strong style="color:var(--st2-r);">งานเร่งด่วนเบียดเวลาพัฒนา</strong> ความพร้อมของทีมลดลงเหลือ <strong>${res.finalCap}</strong> และผลงานปลายช่วงอยู่ที่ <strong>${res.finalPerf}</strong> ลองกันเวลาพัฒนาเพิ่มขึ้นแล้วดูผลอีกครั้ง`
        : `<strong>ผลงานค่อนข้างคงที่</strong> ความพร้อมของทีมอยู่ที่ ${res.finalCap} และผลงานอยู่ที่ ${res.finalPerf} ลองปรับเวลาให้งานพัฒนามากขึ้นแล้วเทียบผล`;
      return `<div class="st2-sim-grid">
        <div class="st2-sim-controls">
          <div style="font-family:var(--st2-font-mono);font-size:10.5px;font-weight:700;color:var(--st2-muted);text-transform:uppercase;">ลองเปรียบเทียบสามวิธีแบ่งเวลา</div>
          <div class="st2-preset-row">
            <button type="button" class="st2-preset-btn is-r ${state.sim.preset === "harder" ? "is-active" : ""}" data-st2-preset="harder">เน้นงานตรงหน้า 90%</button>
            <button type="button" class="st2-preset-btn ${state.sim.preset === "balanced" ? "is-active" : ""}" data-st2-preset="balanced">แบ่งเวลางานตรงหน้า 55%</button>
            <button type="button" class="st2-preset-btn is-e ${state.sim.preset === "smarter" ? "is-active" : ""}" data-st2-preset="smarter">กันเวลาพัฒนา เหลืองานตรงหน้า 22%</button>
          </div>
          <div class="st2-slider-row">
            <label>สัดส่วนเวลาสำหรับงานตรงหน้า <span class="val">${Math.round(state.sim.harderBias * 100)}%</span></label>
            <input type="range" min="15" max="92" value="${Math.round(state.sim.harderBias * 100)}" id="st2SimHarder" />
          </div>
          <div class="st2-slider-row">
            <label>ความล่าช้าก่อนเห็นผล (Delay ||) <span class="val">${state.sim.improveDelay} ด.</span></label>
            <input type="range" min="2" max="16" value="${state.sim.improveDelay}" id="st2SimDelay" />
          </div>
          <div class="st2-slider-row">
            <label>แรงกดดันปริมาณผู้ป่วย (Demand) <span class="val">${Math.round(state.sim.pressure * 100)}%</span></label>
            <input type="range" min="80" max="135" value="${Math.round(state.sim.pressure * 100)}" id="st2SimPressure" />
          </div>
          <div class="st2-sim-kpis">
            <div class="st2-sim-kpi"><strong style="color:var(--st2-delay);">${res.minEarlyPerf}</strong><span>จุดต่ำสุดช่วงแรก</span></div>
            <div class="st2-sim-kpi"><strong style="color:var(--st2-b);">${res.finalCap}</strong><span>Capability ด.60</span></div>
            <div class="st2-sim-kpi"><strong style="color:${isWin ? "var(--st2-exit)" : isTrap ? "var(--st2-r)" : "var(--st2-ink)"};">${res.finalPerf}</strong><span>ผลงาน ด.60</span></div>
          </div>
        </div>
        <div class="st2-sim-plot">
          <div style="flex:1 1 auto;min-height:0;">${renderSimSvg(res)}</div>
          <div class="st2-sim-verdict">${verdict}</div>
        </div>
      </div>`;
    }

    if (slide.layout === "quiz") {
      const q = DATA.QUIZ_CASES[state.quizIdx] || DATA.QUIZ_CASES[0];
      const chosen = state.quizAnswers[q.id];
      const isAnswered = chosen !== undefined;
      const rightCount = DATA.QUIZ_CASES.filter((c) => state.quizAnswers[c.id] === c.correct).length;
      const facHint = ROLE === "faculty" && window.RACM_ST2_FACILITATOR_KEY && window.RACM_ST2_FACILITATOR_KEY.quizDebrief
        ? window.RACM_ST2_FACILITATOR_KEY.quizDebrief[q.id]
        : null;
      return `<div class="st2-quiz-shell">
        <div class="st2-quiz-tabs">
          ${DATA.QUIZ_CASES.map((c, ci) => {
            const ans = state.quizAnswers[c.id];
            const cls = ci === state.quizIdx ? "is-active" : ans === c.correct ? "is-right" : ans !== undefined ? "is-wrong" : "";
            return `<button type="button" class="st2-qtab ${cls}" data-st2-qidx="${ci}">เคส ${ci + 1}</button>`;
          }).join("")}
          <span style="margin-left:auto;font-family:var(--st2-font-mono);font-size:12px;font-weight:700;color:var(--st2-muted);">คะแนนสะสม: ${rightCount} / ${DATA.QUIZ_CASES.length}</span>
        </div>
        <div class="st2-quiz-card">
          <div class="st2-quiz-stem">
            <span class="st2-chip is-b" style="align-self:flex-start;font-size:11.5px;padding:4px 11px;">${esc(q.tag)}</span>
            <h3>${esc(q.title)}</h3>
            <p>${esc(q.stem)}</p>
            ${facHint ? `<div class="st2-info-card is-trap" style="margin-top:auto;"><strong class="st2-ic-lbl">🔑 Faculty Debrief Hint (เฉพาะพอร์ทัลอาจารย์)</strong><p>${esc(facHint)}</p></div>` : ""}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
            <div class="st2-quiz-opts">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (isAnswered) {
                  if (oi === q.correct) cls = "is-correct";
                  else if (oi === chosen) cls = "is-wrong";
                }
                return `<button type="button" class="st2-opt-btn ${cls}" data-st2-opt="${oi}">
                  <span class="st2-opt-ltr">${String.fromCharCode(65 + oi)}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              }).join("")}
            </div>
            ${isAnswered ? `<div class="st2-quiz-fb ${chosen === q.correct ? "" : "is-wrong"}">
              <strong>${chosen === q.correct ? "✓ ถูกต้อง!" : "ลองดูโครงสร้างอีกครั้ง:"} ${esc(q.archetype)}</strong><br>${esc(q.micro)}<br>${esc(q.explanation)}
            </div>` : `<div class="st2-info-card" style="text-align:center;color:var(--st2-muted);">ให้นักศึกษายกมือโหวต (A / B / C / D) ก่อนกดคลิกเพื่อเปิดเฉลยครับ</div>`}
          </div>
        </div>
      </div>`;
    }

    if (slide.layout === "exerciseA") {
      return `<div class="st2-arch-grid" style="grid-template-columns:1.35fr 0.65fr;align-items:center;">
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${slide.cases.map((c) => `<div class="st2-card is-d" style="padding:15px 18px;">
            <div class="st2-card-k">${esc(c.tag)}</div>
            <p style="font-size:14.2px;color:var(--st2-ink);">${esc(c.body)}</p>
            <div style="margin-top:6px;padding:8px 12px;border-radius:8px;background:var(--st2-canvas);border:1px dashed var(--st2-border-strong);font-family:var(--st2-font-mono);font-size:11.5px;color:var(--st2-muted);">${esc(c.blanks)}</div>
          </div>`).join("")}
          <div class="st2-callout" style="font-size:13px;padding:10px 14px;">เปิด <strong>Worksheet PDF หน้า 2–3</strong> เพื่อเติมคำลงในแม่แบบ CLD เปล่า (Kim &amp; Anderson, 1998 style) ด้วยปากกาได้เลยครับ</div>
        </div>
        ${renderTimerWidget(slide.timerPresetSec || 180, "EX. A QUICK DRILL")}
      </div>`;
    }

    if (slide.layout === "exerciseB") {
      return `<div style="display:flex;flex-direction:column;gap:14px;">
        <div class="st2-grid-3">
          ${slide.cases.map((c) => `<div class="st2-card ${c.tone}">
            <div class="st2-card-k">${esc(c.tag)}</div>
            <h3>${esc(c.h)}</h3>
            <p>${esc(c.p)}</p>
          </div>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:1.5fr 0.7fr;gap:16px;align-items:center;">
          <div class="st2-callout is-e" style="font-size:14px;">${slide.callout}</div>
          <div style="transform:scale(0.88);transform-origin:center;">${renderTimerWidget(slide.timerPresetSec || 300, "EX. B · 5 MIN")}</div>
        </div>
      </div>`;
    }

    if (slide.layout === "steps7") {
      return `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;">
        ${slide.steps.map((s) => `<div class="st2-card ${Number(s.n) === 6 ? "is-v" : Number(s.n) === 7 ? "is-e" : Number(s.n) === 3 ? "is-b" : ""}" style="${Number(s.n) === 7 ? "grid-column:span 2;" : ""}">
          <div class="st2-card-k" style="font-size:12px;">STEP ${s.n} / 7</div>
          <h3>${esc(s.t)}</h3>
          <p>${esc(s.d)}</p>
        </div>`).join("")}
      </div>${fieldButton("", "เลือกป้ายเพื่อฝึกทั้ง 7 ขั้น")}`;
    }

    if (slide.layout === "downloads") {
      const items = [
        { k: "SLIDES · PDF", h: `สไลด์การสอน ST2 (${DATA.SLIDES.length} หน้า · 16:9)`, p: "ไฟล์เวกเตอร์คมชัดสำหรับเปิดอ่านและพิมพ์จดโน้ต", href: PDF_SLIDES_HREF, tone: "is-b" },
        { k: "SLIDES · PPTX", h: "ไฟล์ PowerPoint พร้อม Speaker Notes", p: "ทุกสไลด์มาพร้อมสคริปต์บรรยายภาษาไทยครบใน Presenter View", href: PPTX_SLIDES_HREF, tone: "is-d" },
        { k: "HANDOUT · PDF", h: "ใบสรุปผู้เรียน (Guided Learning Summary)", p: "สรุป 11 แม่แบบ + ตาราง Rapid Review + Glossary + Self-Quiz", href: PDF_SUMMARY_HREF, tone: "is-e" },
        { k: "WORKSHEET · PDF", h: "ใบงาน Kim & Anderson 7 ขั้น (Blank Templates)", p: "แบบฝึกหัด Ex. A, B, C + แม่แบบ CLD เปล่าสำหรับวาดในห้อง 2C2-03", href: PDF_WORKSHEET_HREF, tone: "is-v" }
      ];
      if (ROLE === "faculty") {
        items.push({ k: "FACULTY ONLY · PDF", h: "คู่มืออาจารย์ & Potential Responses", p: "เฉพาะพอร์ทัลอาจารย์: เฉลยแนวทาง Ex. A/B + Coaching Cues 9 อำเภอ", href: PDF_FACKEY_HREF, tone: "is-r" });
      }
      return `<div class="${ROLE === "faculty" ? "st2-grid-3" : "st2-grid-2"}" style="gap:16px;">
        ${items.map((it) => `<a href="${it.href}" target="_blank" rel="noopener" style="text-decoration:none;" class="st2-card ${it.tone}">
          <div class="st2-card-k">${it.k}</div>
          <h3>${it.h}</h3>
          <p>${it.p}</p>
          <span style="margin-top:auto;font-family:var(--st2-font-mono);font-size:12px;font-weight:700;color:var(--st2-ink);">⬇ เปิด / ดาวน์โหลด</span>
        </a>`).join("")}
      </div>`;
    }

    if (slide.layout === "takeaways") {
      return `<div style="display:flex;flex-direction:column;gap:11px;">
        ${slide.items.map((it, i) => `<div class="st2-card ${i === 2 ? "is-r" : i === 4 ? "is-e" : i === 0 ? "is-b" : ""}" style="flex-direction:row;align-items:center;gap:16px;padding:13px 18px;">
          <div style="flex:0 0 36px;height:36px;border-radius:10px;background:var(--st2-canvas);border:1px solid var(--st2-border-strong);display:flex;align-items:center;justify-content:center;font-family:var(--st2-font-mono);font-weight:800;font-size:16px;">${i + 1}</div>
          <div><h3 style="font-size:17px;margin-bottom:2px;">${esc(it.t.replace(/^\d+\.\s*/, ""))}</h3><p style="font-size:13.6px;">${esc(it.d)}</p></div>
        </div>`).join("")}
      </div>`;
    }

    if (slide.layout === "references") {
      return `<div class="st2-refs-grid">
        ${DATA.REFERENCES.map((r) => `<div class="st2-ref-item">${r.apa} ${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${esc(r.label)}</a>` : `<span>${esc(r.label)}</span>`}</div>`).join("")}
      </div>`;
    }

    return "";
  }

  // =========================================================================
  // MODAL MOUNT, SCALING & EVENT WIRING
  // =========================================================================
  function ensureModal() {
    let m = document.getElementById("st2DeckModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "st2DeckModal";
      m.hidden = true;
      document.body.appendChild(m);
    }
    return m;
  }

  function scaleCanvas() {
    const wrap = document.getElementById("st2StageWrap");
    const frame = document.getElementById("st2CanvasFrame");
    if (!wrap || !frame) return;
    if (state.exportMode) {
      frame.style.transform = "none";
      return;
    }
    if (frame.closest(".st2-reading") && window.matchMedia("(max-width: 760px) and (orientation: portrait)").matches) {
      frame.style.transform = "none";
      const book = frame.querySelector(".st2-book");
      if (book && state.subStep > 1) {
        const region = book.querySelector("#st2BotReplay") ? ".st2-book-bot" : ".st2-book-cld";
        book.querySelector(region).scrollIntoView({block:"nearest",behavior:"instant"});
      }
      const panel = frame.querySelector(".st2-svg-wrap.is-large, .st2-farm-map.is-large, .st2-city-figure.is-large, .st2-book-graph.is-large");
      const active = panel?.querySelector(".st2-farm-map .st2-delay, .st2-link.is-new .st2-polarity") || panel?.querySelector(".st2-map .is-new");
      if (active) {
        const target = active.getBoundingClientRect();
        panel.scrollLeft += target.left + target.width / 2 - panel.getBoundingClientRect().left - panel.clientWidth / 2;
      }
      return;
    }
    const padX = 28, padY = 24;
    const availW = Math.max(300, wrap.clientWidth - padX);
    const availH = Math.max(200, wrap.clientHeight - padY);
    const sc = Math.min(availW / 1280, availH / 720, 1.45);
    frame.style.transform = `scale(${sc})`;
  }

  function renderNotesContent(slide) {
    const n = slide.notes || {};
    const facKey = ROLE === "faculty" ? window.RACM_ST2_FACILITATOR_KEY : null;
    let facExtra = "";
    if (facKey) {
      if (slide.id === "field-guide" && Array.isArray(facKey.siteHints)) {
        facExtra = `<div class="st2-note-block is-fac"><div class="st2-note-label">🔒 Coaching Cues · 9 พื้นที่ (Faculty Only)</div>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
            ${facKey.siteHints.map((sh) => `<div><strong>${esc(sh.site)}:</strong> ${esc(sh.cue)}</div>`).join("")}
          </div></div>`;
      } else if (slide.id === "s21-ex-a" && facKey.exerciseA) {
        facExtra = `<div class="st2-note-block is-fac"><div class="st2-note-label">🔒 Potential Responses · Ex. A (Faculty Only)</div><p>${esc(facKey.exerciseA.summary)}</p></div>`;
      } else if (slide.id === "s31-ex-b" && facKey.exerciseB) {
        facExtra = `<div class="st2-note-block is-fac"><div class="st2-note-label">🔒 Potential Responses · Ex. B (Faculty Only)</div>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
            ${facKey.exerciseB.map((eb) => `<div><strong>${esc(eb.id)}:</strong> ${esc(eb.arch)} — ${esc(eb.next)}</div>`).join("")}
          </div></div>`;
      }
    }
    return `
      <div class="st2-note-block"><div class="st2-note-label">⏱ เวลา</div><p>${esc(n.timing || "-")}</p></div>
      ${n.keyMessage ? `<div class="st2-note-block"><div class="st2-note-label">🎯 ประเด็นแก่น</div><p><strong>${esc(n.keyMessage)}</strong></p></div>` : ""}
      ${n.script ? `<div class="st2-note-block"><div class="st2-note-label">🗣️ สคริปต์คำบรรยาย</div><p>${esc(n.script)}</p></div>` : ""}
      ${n.prompt ? `<div class="st2-note-block"><div class="st2-note-label">💬 คำถาม/กิจกรรม</div><p>${esc(n.prompt)}</p></div>` : ""}
      ${n.transition ? `<div class="st2-note-block"><div class="st2-note-label">→ สะพานสู่สไลด์ถัดไป</div><p>${esc(n.transition)}</p></div>` : ""}
      ${facExtra}
    `;
  }

  function render() {
    ensureFonts();
    const modal = ensureModal();
    const slides = DATA.SLIDES;
    const idx = Math.max(0, Math.min(slides.length - 1, state.slideIdx));
    const slide = slides[idx];
    const pct = ((idx + 1) / slides.length) * 100;
    // The group work, drawing and upload screens share one clock. Start a new clock for presenting.
    if (slide.timerPresetSec && slide.timerPresetSec !== state.timer.presetSec) {
      clearInterval(state.timer.intervalId);
      Object.assign(state.timer, {presetSec:slide.timerPresetSec, remainingSec:slide.timerPresetSec, running:false, intervalId:null});
    }

    modal.hidden = false;
    modal.setAttribute("data-theme", state.theme);
    modal.classList.toggle("is-export-mode", state.exportMode);
    document.body.classList.add("st2-deck-open");

    const accentCls = slide.accent ? `is-accent-${slide.accent}` : "";
    const workshop = workshopLayouts.includes(slide.layout);
    const isFullStage = workshop || slide.layout === "cover" || slide.layout === "divider";

    modal.classList.toggle("st2-reading", workshop || ["cover", "definition", "cldBasics", "archetype", "archetypeWide"].includes(slide.layout));
    const inquiry = investigating(slide);
    const term = !inquiry && isCase(slide) ? DATA.TERMS[slide.svgKind] : null;
    const heading = term ? term.names[0]+" ("+term.english+")" : !inquiry ? slide.title : state.subStep === 1 ? "เรื่องนี้เกิดอะไรขึ้นบ้าง?"
      : state.subStep === 2 ? "ถ้าวาดสิ่งที่เกิดขึ้นตามเวลา เส้นจะเป็นอย่างไร?"
      : "อะไรส่งผลต่ออะไร แล้วผลย้อนกลับมาอย่างไร?";
    const kicker = inquiry ? "ST2 · กรณีศึกษา " + String(slides.slice(0, idx+1).filter(isCase).length).padStart(2, "0") : slide.kicker;
    const slideHtml = `<article class="st2-slide ${accentCls}" data-slide-id="${esc(slide.id)}">
      ${isFullStage ? "" : `<header class="st2-hdr">
        <div class="st2-kicker-row">
          <span class="st2-kicker">${esc(kicker)}</span>
          ${slide.durationMin > 0 ? `<span class="st2-time-badge">⏱ ${slide.durationMin} น.</span>` : `<span class="st2-time-badge">REF / BONUS</span>`}
        </div>
        <h2 class="st2-title">${esc(heading)}</h2>
        ${term ? `<p class="st2-subtitle"><strong>${esc(term.names.slice(1).join(" · "))}</strong> · ${slide.subtitle}</p>` : !inquiry && slide.subtitle ? `<p class="st2-subtitle">${slide.theme ? `<strong>${esc(slide.theme)}</strong> · ` : ""}${slide.subtitle}</p>` : ""}
      </header>`}
      <div class="st2-content">${renderSlideBody(slide, idx)}</div>
      <footer class="st2-ftr">
        <div class="st2-ftr-left">
          <span>RACM 303 · ST2 WORKSHOP</span>
          <span>·</span>
          <span>อ. นพ.ณัฐวุฒิ เอี่ยงธนรัตน์</span>
          ${slide.pattern?.url ? `<a href="${esc(slide.pattern.url)}" target="_blank" rel="noopener">· ${esc(slide.credit)} ↗</a>` :
            ["problemTypes","whenSystems","circular","bookPattern","theory"].includes(slide.layout) ? `<span>· ${esc(slide.credit)}</span>` :
            ["cityConcept", "cityMap"].includes(slide.layout) ? "<span>· ดัดแปลงจาก Morecroft, System Dynamics (2020), หน้า 25–88</span>" :
            workshop && slide.layout !== "video" && idx < agenda[4].index && partAt(idx) !== 2 ? "<span>· ดัดแปลงจาก Stroh &amp; Paul (2025) · Bridgeway Partners</span>" : ""}
        </div>
        <span>${String(idx + 1).padStart(2, "0")} / ${slides.length}</span>
      </footer>
    </article>`;

    const dlItems = `
      <a href="exports/pptx/RACM303_2569_ST2_Alma.pptx?v=${ASSET_VER}" download><span>พื้นฐาน CLD และ Alma</span><span class="st2-dd-tag">PPTX</span></a>
      <a href="${PDF_ALMA_HREF}" target="_blank" rel="noopener"><span>ใบงาน CLD และ Alma</span><span class="st2-dd-tag">PDF</span></a>
      <a href="${PDF_SLIDES_HREF}" target="_blank" rel="noopener"><span>สไลด์การสอน (16:9)</span><span class="st2-dd-tag">PDF</span></a>
      <a href="${PPTX_SLIDES_HREF}" target="_blank" rel="noopener"><span>สไลด์พร้อม Notes</span><span class="st2-dd-tag">PPTX</span></a>
      <a href="${PDF_SUMMARY_HREF}" target="_blank" rel="noopener"><span>ใบสรุปผู้เรียน (11 แม่แบบ)</span><span class="st2-dd-tag">PDF</span></a>
      <a href="${PDF_WORKSHEET_HREF}" target="_blank" rel="noopener"><span>ใบงาน A–C และฝึกวาด CLD 11 แม่แบบ</span><span class="st2-dd-tag">PDF</span></a>
      ${ROLE === "faculty" ? `<a href="${PDF_FACKEY_HREF}" target="_blank" rel="noopener" style="color:#dc2626;font-weight:700;"><span>🔒 คู่มืออาจารย์ &amp; เฉลย</span><span class="st2-dd-tag">FAC</span></a>` : ""}
    `;

    const part = partAt(idx);
    const actPills = `<button class="st2-act-pill" data-st2-go="${slideIndex("agenda")}">Agenda</button>` +
      agenda.map((a, i) => `<button type="button" class="st2-act-pill ${part===i+1 ? "is-active" : ""}"
        title="${esc(a.th)}" aria-label="${i+1} ${esc(a.th)}" data-st2-go="${a.index}">${partNumber(i+1)}</button>`).join("");

    const stepDots = slide.maxSteps > 1
      ? `<div class="st2-step-dots" title="คลิกเพื่อเลือกขั้นตอนย่อย">${Array.from({ length: slide.maxSteps }, (_, i) => {
          const sNum = i + 1;
          const cls = sNum === state.subStep ? "is-current" : sNum < state.subStep ? "is-done" : "";
          return `<button type="button" class="st2-step-dot ${cls}" data-st2-step="${sNum}" aria-label="ขั้น ${sNum} จาก ${slide.maxSteps}" ${sNum === state.subStep ? 'aria-current="step"' : ""}></button>`;
        }).join("")}</div>`
      : "";

    modal.innerHTML = `
      <div class="st2-topbar">
        <div class="st2-tb-left">
          <span class="st2-brand-pill">ST2 · WORKSHOP${ROLE === "faculty" ? " · FACULTY" : ""}</span>
          <span class="st2-tb-title">${esc(heading)}</span>
        </div>
        <div class="st2-tb-right">
          ${fieldButton("", "เปิดป้าย")}
          <button type="button" class="st2-btn ${state.overviewOpen ? "is-active" : ""}" id="st2OvBtn" title="ภาพรวม (O)">⊞ ภาพรวม</button>
          <button type="button" class="st2-btn ${state.notesOpen ? "is-active" : ""}" id="st2NotesBtn" aria-label="บทบรรยาย" title="บทบรรยาย (N)">📝<span>บทบรรยาย</span></button>
          <button type="button" class="st2-btn ${state.laserActive ? "is-active" : ""}" id="st2LaserBtn" title="เลเซอร์ (L)">●</button>
          <button type="button" class="st2-btn" id="st2ThemeBtn" title="สลับธีม (T)">${state.theme === "dark" ? "☀️" : "🌙"}</button>
          <button type="button" class="st2-btn" id="st2FsBtn" title="เต็มจอ (F)">⛶</button>
          <div class="st2-menu-wrap">
            <button type="button" class="st2-btn" id="st2DlBtn" aria-label="ดาวน์โหลด">⬇<span>ดาวน์โหลด</span>▾</button>
            ${state.dlMenuOpen ? `<div class="st2-dropdown" id="st2DlMenu">${dlItems}</div>` : ""}
          </div>
          <button type="button" class="st2-btn is-danger" id="st2CloseBtn" title="ปิด (Esc)">✕ ปิด</button>
        </div>
      </div>

      <div class="st2-body">
        <div class="st2-stage-wrap" id="st2StageWrap">
          <div class="st2-canvas-frame" id="st2CanvasFrame">${slideHtml}</div>
        </div>
        ${state.notesOpen ? `<aside class="st2-notes-drawer">
          <div class="st2-notes-head">
            <h4>📝 บทบรรยาย (${idx + 1}/${slides.length})</h4>
            <button type="button" class="st2-btn" id="st2NotesClose" style="height:26px;padding:0 8px;">✕</button>
          </div>
          <div class="st2-notes-body">${renderNotesContent(slide)}</div>
        </aside>` : ""}
        ${state.overviewOpen ? `<div class="st2-overview-overlay" id="st2OvOverlay">
          <div class="st2-ov-head">
            <h3>สารบัญสไลด์ทั้งหมด (${slides.length} สไลด์ · 180 นาที)</h3>
            <button type="button" class="st2-btn" id="st2OvClose">✕ ปิดภาพรวม</button>
          </div>
          <div class="st2-ov-grid">
            ${slides.map((s, si) => `<button type="button" class="st2-ov-card ${si === idx ? "is-current" : ""}" data-st2-go="${si}">
              <span class="st2-ov-num"><span>${String(si + 1).padStart(2, "0")}</span><span>${partAt(si) ? "ช่วง " + partNumber(partAt(si)) : "ST2"}</span></span>
              <span class="st2-ov-title">${esc(s.range ? s.range + " · " + s.title : s.title)}</span>
            </button>`).join("")}
          </div>
        </div>` : ""}
      </div>

      <div class="st2-bottombar">
        <div class="st2-progress-track"><div class="st2-progress-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <div class="st2-nav-group">
          <button type="button" class="st2-btn" id="st2PrevBtn" ${idx === 0 && state.subStep <= 1 ? "disabled" : ""}>‹ ย้อน</button>
          <span class="st2-counter">${idx + 1} / ${slides.length}</span>
          <button type="button" class="st2-btn is-active" id="st2NextBtn" ${idx === slides.length - 1 ? "disabled" : ""}>${nextAction(slide)} ›</button>
          ${stepDots}
          ${slide.maxSteps > 1 ? `<span class="st2-mobile-counter">ขั้น ${state.subStep}/${slide.maxSteps}</span>` : ""}
        </div>
        <div class="st2-act-pills">${actPills}</div>
        <div class="st2-nav-group st2-advance-hint" title="O ภาพรวม · N บทบรรยาย · T ธีม · F เต็มจอ">
          <span>คลิกขวาเพื่อไปต่อ · Space · ← / →</span>
        </div>
      </div>

      ${state.timer.running && !slide.timerPresetSec && slide.layout !== "fieldVoices" ? `<div class="st2-timer-float">⏱ ${formatTime(state.timer.remainingSec)}</div>` : ""}
      ${state.blackoutActive ? `<div class="st2-blackout" id="st2Blackout">กด K หรือ Esc เพื่อกลับสู่สไลด์</div>` : ""}
      ${state.laserActive ? `<div class="st2-laser" id="st2LaserDot" style="left:-40px;top:-40px;"></div>` : ""}
    `;

    wireEvents(modal, slide);
    requestAnimationFrame(scaleCanvas);
  }

  function wireStage(stage) {
    // Keep a drag, a selection or a press that starts on a control out of slide navigation.
    const interactive = "a, button, input, textarea, select, label, summary, video, audio, [contenteditable], [role=button], .st2-quiz-shell, .st2-sim-controls";
    let origin, ignoreClick = false;
    stage.addEventListener("pointerdown", e => {
      origin = e;
      ignoreClick = !e.isPrimary || (!!e.target.closest(interactive) && !(e.button === 2 && e.target.closest(".st2-plan-list, .st2-film-poster")));
    });
    stage.addEventListener("pointermove", e => {
      if (origin && Math.hypot(e.clientX - origin.clientX, e.clientY - origin.clientY) > 8) ignoreClick = true;
    });
    stage.addEventListener("pointercancel", () => { ignoreClick = true; origin = null; });
    stage.addEventListener("pointerup", () => { origin = null; });
    function advance(e) {
      if (!stage.isConnected || state.dlMenuOpen || state.overviewOpen || state.blackoutActive) return;
      if (ignoreClick || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest(interactive) && !(e.type === "contextmenu" && e.target.closest(".st2-plan-list, .st2-film-poster"))) return;
      if (window.getSelection()?.isCollapsed === false) return;
      if (e.type === "contextmenu") {
        // Leave touch long-press and keyboard context menus to the browser.
        if (e.button !== 2 || e.pointerType === "touch") return;
        e.preventDefault();
      } else if (e.button !== 0) return;
      step(1);
    }
    stage.addEventListener("click", advance);
    stage.addEventListener("contextmenu", advance);
  }

  function wireEvents(modal, slide) {
    if (!state.exportMode) wireStage(modal.querySelector("#st2StageWrap"));
    const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
    bind("st2CloseBtn", close);
    bind("st2PrevBtn", () => step(-1));
    bind("st2NextBtn", () => step(1));
    bind("st2PlayFilm", () => playFilm(modal, slide));
    modal.querySelector("[data-st2-alma]")?.addEventListener("click", () => showAlma(true));
    bind("st2BotReplay", () => {
      modal.querySelectorAll(".st2-book-plot svg *").forEach(el => el.getAnimations().forEach(a => {a.currentTime = 0; a.play();}));
    });
    bind("st2ZoomMap", () => {
      state.mapZoom = !state.mapZoom;
      render();
    });
    bind("st2OvBtn", () => { state.overviewOpen = !state.overviewOpen; state.dlMenuOpen = false; render(); });
    bind("st2OvClose", () => { state.overviewOpen = false; render(); });
    bind("st2NotesBtn", () => { state.notesOpen = !state.notesOpen; state.dlMenuOpen = false; render(); });
    bind("st2NotesClose", () => { state.notesOpen = false; render(); });
    bind("st2ThemeBtn", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveTheme(state.theme); render(); });
    bind("st2LaserBtn", () => { state.laserActive = !state.laserActive; render(); });
    bind("st2FsBtn", () => {
      if (!document.fullscreenElement) modal.requestFullscreen && modal.requestFullscreen().catch(() => {});
      else document.exitFullscreen && document.exitFullscreen().catch(() => {});
    });
    bind("st2DlBtn", (e) => { e.stopPropagation(); state.dlMenuOpen = !state.dlMenuOpen; render(); });
    bind("st2Blackout", () => { state.blackoutActive = false; render(); });

    modal.querySelectorAll("[data-st2-go]").forEach((b) => b.addEventListener("click", () => {
      goTo(Number(b.getAttribute("data-st2-go")));
      state.overviewOpen = false;
      render();
    }));
    modal.querySelectorAll("[data-st2-step]").forEach((b) => b.addEventListener("click", () => {
      state.subStep = Number(b.getAttribute("data-st2-step"));
      if (state.subStep === 1) state.mapZoom = false;
      render();
    }));

    modal.querySelectorAll("[data-st2-write]").forEach(b => b.addEventListener("click", () =>
      window.RACM_ST2_WRITER.open(modal, b.dataset.st2Write, !!b.closest(".st2-field-voices"))));

    modal.querySelectorAll("[data-st2-field]").forEach(b => b.addEventListener("click", () => {
      window.RACM_ST2_WORKSHOP.open(modal, b.dataset.st2Field, kind => {
        goTo(DATA.SLIDES.findIndex(s => s.patternKind === kind && s.example === 0));
        state.subStep = DATA.SLIDES[state.slideIdx].maxSteps;
        render();
      }, !!b.closest(".st2-field-voices"));
    }));

    // Quiz handlers
    modal.querySelectorAll("[data-st2-qidx]").forEach((b) => b.addEventListener("click", () => {
      state.quizIdx = Number(b.getAttribute("data-st2-qidx"));
      render();
    }));
    modal.querySelectorAll("[data-st2-opt]").forEach((b) => b.addEventListener("click", () => {
      const q = DATA.QUIZ_CASES[state.quizIdx];
      if (!q) return;
      state.quizAnswers[q.id] = Number(b.getAttribute("data-st2-opt"));
      saveQuiz();
      render();
    }));

    // Simulator handlers
    modal.querySelectorAll("[data-st2-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = b.getAttribute("data-st2-preset");
      state.sim.preset = p;
      if (p === "harder") { state.sim.harderBias = 0.88; state.sim.improveDelay = 8; state.sim.pressure = 1.05; }
      else if (p === "smarter") { state.sim.harderBias = 0.22; state.sim.improveDelay = 6; state.sim.pressure = 1.0; }
      else { state.sim.harderBias = 0.55; state.sim.improveDelay = 6; state.sim.pressure = 1.0; }
      render();
    }));
    const bindRange = (id, key, div) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => {
        state.sim.preset = "custom";
        state.sim[key] = Number(el.value) / div;
        render();
      });
    };
    bindRange("st2SimHarder", "harderBias", 100);
    bindRange("st2SimDelay", "improveDelay", 1);
    bindRange("st2SimPressure", "pressure", 100);

    // Timer handlers
    bind("st2TimerStartBtn", () => toggleTimer(slide.timerPresetSec || 300));
    bind("st2TimerResetBtn", () => resetTimer(slide.timerPresetSec || 300));
    modal.querySelectorAll("[data-st2-tadd]").forEach((b) => b.addEventListener("click", () => {
      state.timer.remainingSec = Math.max(0, state.timer.remainingSec + Number(b.getAttribute("data-st2-tadd")));
      if (state.timer.running) state.timer.deadline = Date.now() + 1000 * state.timer.remainingSec;
      updateTimerDisplay();
    }));

    // Close dropdown on stage click
    if (state.dlMenuOpen) {
      setTimeout(() => {
        const once = () => { state.dlMenuOpen = false; const m = document.getElementById("st2DlMenu"); if (m) m.remove(); document.removeEventListener("click", once); };
        document.addEventListener("click", once);
      }, 0);
    }

    // Laser pointer tracking
    if (state.laserActive) {
      modal.onmousemove = (e) => {
        const dot = document.getElementById("st2LaserDot");
        if (dot) { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }
      };
    } else {
      modal.onmousemove = null;
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById("st2TimerDigits");
    if (el) {
      el.textContent = formatTime(state.timer.remainingSec);
      el.classList.toggle("is-low", state.timer.remainingSec <= 30 && state.timer.remainingSec > 0);
    }
    const fl = document.querySelector(".st2-timer-float");
    if (fl) fl.textContent = `⏱ ${formatTime(state.timer.remainingSec)}`;
  }

  function toggleTimer(preset) {
    if (state.timer.running) {
      clearInterval(state.timer.intervalId);
      state.timer.running = false;
      state.timer.intervalId = null;
    } else {
      if (state.timer.remainingSec <= 0) state.timer.remainingSec = preset;
      state.timer.presetSec = preset;
      state.timer.running = true;
      // Drive can be in the foreground while the projector is showing a group's CLD.
      state.timer.deadline = Date.now() + 1000 * state.timer.remainingSec;
      state.timer.intervalId = setInterval(() => {
        state.timer.remainingSec = Math.max(0, Math.ceil((state.timer.deadline - Date.now()) / 1000));
        updateTimerDisplay();
        if (state.timer.remainingSec === 0) {
          clearInterval(state.timer.intervalId);
          state.timer.running = false;
          state.timer.intervalId = null;
          const dialog = document.querySelector("#st2DeckModal dialog[open]");
          if (dialog) dialog.addEventListener("close", () => { if (state.isOpen) render(); }, {once:true});
          else if (state.isOpen) render();
        }
      }, 1000);
    }
    render();
  }

  function resetTimer(preset) {
    clearInterval(state.timer.intervalId);
    state.timer.running = false;
    state.timer.intervalId = null;
    state.timer.presetSec = preset;
    state.timer.remainingSec = preset;
    render();
  }

  function goTo(i) {
    state.slideIdx = Math.max(0, Math.min(DATA.SLIDES.length - 1, Number(i) || 0));
    state.mapZoom = false;
    state.subStep = state.exportMode ? 99 : 1;
  }

  // The case study sits between the stress loops and the farm exercise.
  // Closing it leaves the final example available for review, without a replay loop.
  function showAlma(play) {
    const resume = state.almaStatus !== "new";
    state.almaStatus = "presented";
    state.subStep = DATA.SLIDES[state.slideIdx].maxSteps;
    render();
    alma.open(ensureModal(), { play, resume, version: ASSET_VER, onBack() {
      // Back pauses the lesson. Unlike closing it, the next step resumes the clip.
      state.almaStatus = "paused";
      render();
      ensureModal().querySelector("[data-st2-alma]")?.focus({ preventScroll: true });
    } });
  }

  function step(dir) {
    const cur = DATA.SLIDES[state.slideIdx];
    const maxS = cur.maxSteps || 1;
    if (dir > 0) {
      if (state.subStep < maxS) { state.subStep += 1; render(); return; }
      if (cur.layout === "cldBasics" && !state.exportMode && state.almaStatus !== "presented") return showAlma(true);
      if (state.slideIdx < DATA.SLIDES.length - 1) { goTo(state.slideIdx + 1); render(); }
    } else {
      if (state.subStep > 1) { state.subStep -= 1; render(); return; }
      if (state.slideIdx > 0) {
        goTo(state.slideIdx - 1);
        state.subStep = DATA.SLIDES[state.slideIdx].maxSteps || 1;
        render();
      }
    }
  }

  function open(initialIdx, opts) {
    const o = opts || {};
    state.isOpen = true;
    state.almaStatus = "new";
    state.exportMode = Boolean(o.exportMode);
    if (o.theme) state.theme = o.theme;
    goTo(typeof initialIdx === "number" ? initialIdx : 0);
    if (o.jumpQuiz) {
      const qi = DATA.SLIDES.findIndex((s) => s.id === "s30-quiz-hub");
      if (qi >= 0) goTo(qi);
    }
    render();
  }

  function close() {
    state.isOpen = false;
    clearInterval(state.timer.intervalId);
    state.timer.running = false;
    state.timer.intervalId = null;
    state.overviewOpen = false;
    state.dlMenuOpen = false;
    state.laserActive = false;
    state.blackoutActive = false;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    document.body.classList.remove("st2-deck-open");
    const m = document.getElementById("st2DeckModal");
    if (m) { m.hidden = true; m.innerHTML = ""; }
    const h = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    if (slideHashes.has(h) || h.startsWith("st2-reflection") ||
        ["st2-field", "st2-cld", "st2-alma", "st2-alma-video", "st2", "st2-slides", "st2-quiz"].includes(h)) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  window.addEventListener("keydown", (e) => {
    if (!state.isOpen || state.exportMode || document.querySelector("#st2DeckModal dialog[open]")) return;
    if (e.key === " " && e.target?.closest("button, summary")) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key;
    if (k === "Escape") {
      if (state.blackoutActive) { state.blackoutActive = false; render(); }
      else if (state.overviewOpen) { state.overviewOpen = false; render(); }
      else close();
    } else if (k === "ArrowRight" || k === "PageDown" || k === " ") {
      e.preventDefault(); step(1);
    } else if (k === "ArrowLeft" || k === "PageUp") {
      e.preventDefault(); step(-1);
    } else if (k === "Home") { goTo(0); render(); }
    else if (k === "End") { goTo(DATA.SLIDES.length - 1); render(); }
    else if (k === "o" || k === "O") { state.overviewOpen = !state.overviewOpen; render(); }
    else if (k === "n" || k === "N" || k === "b" || k === "B") { state.notesOpen = !state.notesOpen; render(); }
    else if (k === "t" || k === "T") { state.theme = state.theme === "dark" ? "light" : "dark"; saveTheme(state.theme); render(); }
    else if (k === "l" || k === "L") { state.laserActive = !state.laserActive; render(); }
    else if (k === "k" || k === "K" || k === ".") { state.blackoutActive = !state.blackoutActive; render(); }
    else if (k === "f" || k === "F") {
      const m = ensureModal();
      if (!document.fullscreenElement) m.requestFullscreen && m.requestFullscreen().catch(() => {});
      else document.exitFullscreen && document.exitFullscreen().catch(() => {});
    }
  });

  window.addEventListener("resize", () => { if (state.isOpen) scaleCanvas(); });

  window.RACM_ST2_DECK = {
    open,
    close,
    goTo: (i) => { goTo(i); render(); },
    goToId: (id) => { goTo(slideIndex(id)); render(); },
    step,
    setSubStep: (s) => {
      const maxStep = DATA.SLIDES[state.slideIdx].maxSteps || 1;
      state.subStep = Math.max(1, Math.min(maxStep, Math.trunc(s) || 1));
      render();
    },
    setSimPreset: (p) => {
      state.sim.preset = p;
      if (p === "harder") { state.sim.harderBias = 0.88; state.sim.improveDelay = 8; state.sim.pressure = 1.05; }
      else if (p === "smarter") { state.sim.harderBias = 0.22; state.sim.improveDelay = 6; state.sim.pressure = 1.0; }
      else { state.sim.harderBias = 0.55; state.sim.improveDelay = 6; state.sim.pressure = 1.0; }
      render();
    },
    getSlides: () => DATA.SLIDES,
    getSlideCount: () => DATA.SLIDES.length,
    pdfHref: PDF_SLIDES_HREF,
    pptxHref: PPTX_SLIDES_HREF,
    summaryHref: PDF_SUMMARY_HREF,
    worksheetHref: PDF_WORKSHEET_HREF
  };

  function checkAutoOpen() {
    const params = new URLSearchParams(window.location.search);
    const h = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    if (params.get("st2_export") === "1") {
      const idx = Number(params.get("slide") || 0);
      open(idx, { exportMode: true, theme: params.get("theme") || "light" });
      return;
    }
    if (h === "st2-alma" || h === "st2-alma-video") {
      setTimeout(() => {
        if (h === "st2-alma") open(slideIndex("stories"));
        else { open(slideIndex("s02-cld-basics")); showAlma(false); }
      }, 60);
      return;
    }
    if (slideHashes.has(h)) {
      setTimeout(() => open(slideIndex(h.slice(4))), 60);
      return;
    }
    const writing = h.match(/^st2-reflection(?:-([1-9]|1[01]))?$/);
    if (writing) {
      setTimeout(() => {
        open(0);
        window.RACM_ST2_WRITER.open(document.getElementById("st2DeckModal"), archetypes[Number(writing[1])-1]?.svgKind);
      }, 60);
      return;
    }
    if (h === "st2-field" || h === "st2-cld") {
      setTimeout(() => {
        open(slideIndex(h === "st2-field" ? "s07-warmup" : "cld-intro"));
        if (h === "st2-field") document.querySelector("#st2DeckModal [data-st2-field]").click();
      }, 60);
      return;
    }
    if (params.get("page") === "st2" || h === "st2" || h === "st2-slides" || h === "st2-quiz") {
      setTimeout(() => open(0, { jumpQuiz: h === "st2-quiz" }), 60);
    }
  }

  window.addEventListener("hashchange", checkAutoOpen);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", checkAutoOpen);
  else checkAutoOpen();
})();
