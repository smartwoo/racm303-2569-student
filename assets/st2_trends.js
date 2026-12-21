// The learner's qualitative sketch is separate from the illustrative BOTs in the deck.
(function () {
  "use strict";

  const levels = ["ต่ำมาก", "ต่ำ", "กลาง", "สูง", "สูงมาก"];
  const phases = ["เริ่มต้น", "ช่วงที่ 2", "ช่วงที่ 3", "ช่วงที่ 4", "ล่าสุด"];
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const time = (t, i) => t.times[i].trim() || phases[i];
  const drawn = line => line.some(v => v !== null);
  const x = i => (i + 0.5) * 100 / phases.length;
  const y = v => (levels.length - 0.5 - v) * 100 / levels.length;

  function paths(t, indices) {
    return indices.map(i => {
      const points = t.lines[i];
      // Preserve gaps in the story. Never interpolate across unknown periods.
      const d = points.map((v, k) => v === null ? "" :
        `${points[k - 1] == null ? "M" : "L"}${x(k)} ${y(v)}`).join(" ");
      return `<div class="sbt-line sbt-${i}" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="${d}" vector-effect="non-scaling-stroke" stroke="currentColor" fill="none" stroke-linejoin="round"/>
        </svg>
        ${points.map((v, k) => v === null ? "" : `<i style="left:${x(k)}%;top:${y(v)}%"></i>`).join("")}
      </div>`;
    }).join("");
  }

  function axes(t, contents) {
    return `<div class="sbt-axes">
      <div class="sbt-scale">${levels.slice().reverse().map(level => `<span>${level}</span>`).join("")}</div>
      <div class="sbt-plot">
        ${levels.map((_, i) => `<i style="top:${y(i)}%"></i>`).join("")}
        <div class="sbt-lines">${paths(t, t.order)}</div>
        ${contents}
      </div>
      <div class="sbt-time">${phases.map((_, i) => `<span>${esc(time(t, i))}</span>`).join("")}</div>
    </div>`;
  }

  function preview(draft, labels) {
    const t = draft.trends;
    if (!t?.lines.some(drawn)) return "<p>ยังไม่ได้วาดกราฟ</p>";
    const legend = t.order.filter(i => drawn(t.lines[i])).map(i => {
      const alt = t.lines[i].map((v, k) => time(t, k) + " " + (levels[v] || "ยังไม่ระบุ")).join(" · ");
      return `<span class="sbt-${i}" role="img" aria-label="${esc(labels[i] + " " + alt)}"><b></b>${esc(labels[i])}</span>`;
    }).join("");
    return `<div class="sbt sbt-preview">
      <div class="sbt-key">${legend}</div>${axes(t, "")}
    </div>`;
  }

  function mount(container, draft, labels, suggestedIndices = []) {
    const ids = labels.map((_, i) => i);
    if (!draft.trends) {
      const order = [...new Set([...suggestedIndices.filter(i => ids.includes(i)), ...ids])];
      draft.trends = { order, active: order[0], lines: ids.map(() => phases.map(() => null)), times: phases.map(() => "") };
    }
    const t = draft.trends;
    const get = selector => container.querySelector(selector);
    const cells = levels.slice().reverse().map((level, row) => phases.map((_, k) =>
      `<button type="button" data-time="${k}" data-level="${levels.length - 1 - row}" tabindex="-1"></button>`).join("")).join("");
    container.innerHTML = `<div class="sbt sbt-editor">
      <div class="sbt-tools">
        <strong>เลือกตัวแปรที่จะวาด</strong>
        <div class="sbt-key">${t.order.map(i => `<button type="button" class="sbt-${i}" data-series="${i}">
          <b></b><span>${esc(labels[i])}</span><small></small></button>`).join("")}
        </div>
      </div>
      <div class="sbt-canvas">
        <div class="sbt-head">
          <strong>ระดับของแต่ละตัวแปรตามเวลา</strong>
          <button type="button" data-clear-line>ล้างเส้นนี้</button>
        </div>
        ${axes(t, `<div class="sbt-cells" role="group">${cells}</div>`)}
        <p>แตะจุดหรือลากเส้น แตะซ้ำเพื่อลบ เว้นว่างถ้าไม่แน่ใจ ถ้าหน่วยต่างกัน ให้เทียบระดับต่ำ–สูงของแต่ละตัวแปรแยกกัน</p>
        <details><summary>ตั้งชื่อช่วงเวลาให้ตรงกับเหตุการณ์</summary>
          <div class="sbt-dates">${phases.map((phase, i) =>
            `<input type="text" data-phase="${i}" autocomplete="off" maxlength="18" aria-label="ชื่อช่วงเวลาที่ ${i+1}" placeholder="${phase}" value="${esc(t.times[i])}">`).join("")}
          </div>
        </details>
      </div>
    </div>`;

    const root = get(".sbt-editor");
    const grid = get(".sbt-cells");
    const clear = get("[data-clear-line]");
    const cellsList = [...grid.children];
    function update() {
      get(".sbt-lines").innerHTML = paths(t, [...t.order.filter(i => i !== t.active), t.active]);
      root.querySelectorAll("[data-series]").forEach(btn => {
        const i = Number(btn.dataset.series);
        btn.setAttribute("aria-pressed", i === t.active);
        btn.querySelector("small").textContent = t.lines[i].filter(v => v !== null).length + "/5";
      });
      grid.className = "sbt-cells sbt-" + t.active;
      grid.setAttribute("aria-label", labels[t.active] + " ใช้ลูกศรเลื่อนจุด กด Enter เพื่อวางหรือนำจุดออก");
      cellsList.forEach(btn => {
        const i = Number(btn.dataset.time);
        const v = Number(btn.dataset.level);
        btn.setAttribute("aria-pressed", t.lines[t.active][i] === v);
        btn.classList.toggle("sbt-used", t.lines.some(line => line[i] === v));
        btn.setAttribute("aria-label", `${labels[t.active]} · ${time(t, i)} · ${levels[v]}`);
      });
      clear.disabled = !drawn(t.lines[t.active]);
    }

    function toggle(cell) {
      const { time: k, level } = cell.dataset;
      const line = t.lines[t.active];
      line[k] = line[k] === Number(level) ? null : Number(level);
      update();
    }

    root.querySelectorAll("[data-series]").forEach(btn => btn.addEventListener("click", () => {
      t.active = Number(btn.dataset.series);
      update();
    }));
    clear.addEventListener("click", () => {
      t.lines[t.active].fill(null);
      update();
    });
    root.querySelectorAll("[data-phase]").forEach((input, i) => input.addEventListener("input", () => {
      t.times[i] = input.value;
      get(".sbt-time").children[i].textContent = time(t, i);
      update();
    }));

    // Keep a single tab stop. Arrow keys move freely without changing the sketch.
    cellsList[Math.floor(levels.length / 2) * phases.length].tabIndex = 0;
    grid.addEventListener("keydown", event => {
      const moves = { ArrowUp: -phases.length, ArrowDown: phases.length, ArrowLeft: -1, ArrowRight: 1 };
      const move = moves[event.key];
      if (!move) return;
      event.preventDefault();
      const i = cellsList.indexOf(event.target);
      const next = cellsList[i + move];
      if (!next || (Math.abs(move) === 1 && next.dataset.level !== event.target.dataset.level)) return;
      event.target.tabIndex = -1;
      next.tabIndex = 0;
      next.focus({ preventScroll: true });
    });

    // Let native button clicks handle keyboard and single taps. Drag across columns
    // on the same grid, without synthesizing an extra click at the end of the drag.
    let stroke = null;
    grid.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0 || event.target.parentNode !== grid) return;
      stroke = { cell: event.target, dragged: false };
      grid.setPointerCapture(event.pointerId);
    });
    function trace(event) {
      if (!stroke || !grid.hasPointerCapture(event.pointerId)) return;
      const cell = document.elementFromPoint(event.clientX, event.clientY);
      if (cell?.parentNode !== grid || cell === stroke.cell) return;
      // Ignore jitter at cell boundaries, especially on a diagonal stroke.
      const box = cell.getBoundingClientRect();
      if (event.type !== "pointerup" && Math.abs(event.clientX - box.left - box.width / 2) > box.width * .4) return;
      const from = Number(stroke.cell.dataset.time);
      const to = Number(cell.dataset.time);
      const a = Number(stroke.cell.dataset.level);
      const b = Number(cell.dataset.level);
      const line = t.lines[t.active];
      // Include columns crossed between pointer events on a quick swipe.
      for (let i = from; i !== to; i += Math.sign(to - from)) {
        line[i] = Math.round(a + (b - a) * (i - from) / (to - from));
      }
      line[to] = b;
      stroke = { cell, dragged: true };
      update();
    }
    grid.addEventListener("pointermove", trace);
    grid.addEventListener("pointerup", event => {
      if (!stroke || !grid.hasPointerCapture(event.pointerId)) return;
      trace(event);
      if (!stroke.dragged) toggle(stroke.cell);
      stroke = null;
    });
    grid.addEventListener("lostpointercapture", () => { stroke = null; });
    grid.addEventListener("click", event => {
      if (event.detail === 0 && event.target.parentNode === grid) toggle(event.target);
    });
    update();
  }

  // Illustrative hypotheses for the opening stories. The vertical axis is
  // qualitative. When units differ, each series uses its own low–high range.
  const stories = {
    limitsToGrowth: {
      lines: [["จำนวนคนที่ตรวจได้ต่อสัปดาห์", "M36 115 C105 112 126 93 175 69 S255 43 304 42 L399 41"]],
      events: [[36, "เปิดคลินิก"], [175, "เพิ่มรอบตรวจ"], [304, "เพิ่มอีกหนึ่งรอบ"]],
      alt: "จำนวนคนที่ตรวจได้เพิ่มเร็วในช่วงแรก ก่อนค่อย ๆ ทรงตัวแม้เพิ่มรอบอีก"
    },
    growthUnderinvestment: {
      lines: [["เวลารอจริง", "M36 106 C100 105 126 79 155 67 S235 39 272 40 C314 41 322 95 399 97"],
        ["เวลารอที่ยอมรับได้", "M36 94 H399"]],
      events: [[36, "ขยายคลินิก"], [155, "ขอคนเพิ่ม"], [272, "เริ่มงาน"], [399, "เดือนถัดมา"]],
      alt: "ถ้าคงเกณฑ์เดิม เวลารอจริงอาจเพิ่มต่อหลังขอคน แล้วค่อยลดเมื่อคนใหม่เริ่มงาน"
    },
    attractivenessPrinciple: {
      lines: [["จำนวนผู้มาใช้บริการ", "M36 115 C95 102 110 78 173 79 S250 43 312 42 Q360 41 399 49"]],
      events: [[36, "เริ่มต้น"], [173, "คิวสั้นลง"], [312, "เริ่มนัดยาก"]],
      alt: "จำนวนผู้มาใช้บริการเพิ่มขึ้นอีกเมื่อคิวสั้นลง แล้วชะลอเมื่อเริ่มนัดยาก"
    },
    fixesThatFail: {
      lines: [["ภาระงานที่อาจเกิดขึ้น", "M36 56 C75 98 95 108 150 101 S280 76 399 39"],
        ["ภาระงานที่คาดหวัง", "M36 56 Q82 107 150 109 H399"]],
      events: [[36, "เริ่มจ่ายยา"], [399, "สองปีถัดมา"]],
      alt: "ทีมหวังให้ภาระงานลดลงต่อเนื่อง แต่ภาระงานอาจลดชั่วคราวแล้วกลับมาสูงขึ้นในสองปี"
    },
    shiftingTheBurden: {
      lines: [["ความแออัดในห้องฉุกเฉิน", "M36 55 Q75 43 122 40 C149 41 150 103 210 100 S300 58 399 45"],
        ["ชั่วโมงติดตามผู้ป่วยในชุมชน", "M36 64 H195 C268 64 318 103 399 111"]],
      events: [[36, "ก่อน"], [122, "เพิ่มเวร"], [399, "หลายเดือนต่อมา"]],
      alt: "ห้องฉุกเฉินแออัดน้อยลงก่อน ชั่วโมงติดตามในชุมชนลดลงภายหลัง แล้วห้องฉุกเฉินกลับมาแน่น",
      mixedUnits: true
    },
    erodingGoals: {
      lines: [["เวลารอรับยาจริง", "M36 43 H399"], ["เกณฑ์เวลารอ", "M36 109 H172 V76 H300 V43 H399"]],
      events: [[36, "เกณฑ์ 30 นาที"], [172, "60 นาที"], [300, "90 นาที"]],
      alt: "เวลารอจริงยังอยู่ที่ 90 นาที เกณฑ์ปรับจาก 30 เป็น 60 แล้วเป็น 90 นาที จนเส้นทับกัน"
    },
    capabilityTrap: {
      lines: [["งานค้างเมื่องดทบทวน", "M36 60 C68 94 90 106 125 106 S266 76 399 39"],
        ["งานค้างเมื่อกันเวลาทบทวน", "M36 60 C85 45 115 42 165 53 S300 110 399 113"]],
      events: [[36, "เริ่มต้น"], [125, "สัปดาห์แรก"], [399, "ครบหกเดือน"]],
      alt: "งดทบทวนแล้วงานค้างลดเร็วแต่กลับเพิ่มขึ้น ถ้ากันเวลาทบทวน งานค้างอาจเพิ่มช่วงแรกแล้วลดในระยะยาว"
    },
    escalation: {
      lines: [["ค่าใช้จ่ายสะสม รพ. ก", "M36 115 H90 V66 H332 V55 H399"],
        ["ค่าใช้จ่ายสะสม รพ. ข", "M36 115 H210 V40 H399"]],
      events: [[90, "ก ซื้อเครื่อง"], [210, "ข ซื้อรุ่นแพงกว่า"], [332, "ก ทำโปรโมชัน"]],
      alt: "ค่าใช้จ่ายสะสมเพิ่มเป็นขั้นตามลำดับ โรงพยาบาล ก ซื้อเครื่อง ข ซื้อรุ่นแพงกว่า แล้ว ก จัดโปรโมชัน"
    },
    successToSuccessful: {
      lines: [["ผลงาน รพ.ศูนย์", "M36 68 L217 55 L399 37"], ["ผลงาน รพ.สต.", "M36 85 L217 96 L399 114"]],
      events: [[36, "ปีงบประมาณ 1"], [217, "ปีที่ 2"], [399, "ปีที่ 3"]],
      alt: "ผลงานโรงพยาบาลศูนย์เพิ่มขึ้น ขณะที่ผลงาน รพ.สต. ลดลง ช่องว่างกว้างขึ้นทุกปี"
    },
    tragedyOfCommons: {
      lines: [["ปริมาณใช้ยารวม", "M36 112 C150 105 205 60 399 41"],
        ["สัดส่วนเชื้อที่ไวต่อยา", "M36 42 H170 C253 42 305 97 399 111"]],
      events: [[36, "ช่วงแรก"], [170, "เริ่มพบการเปลี่ยนแปลง"], [399, "ระยะหลัง"]],
      alt: "ปริมาณใช้ยารวมเพิ่มก่อน สัดส่วนเชื้อที่ไวต่อยาเริ่มลดลงภายหลัง",
      mixedUnits: true
    },
    accidentalAdversaries: {
      lines: [["เวลารอส่งขึ้นวอร์ด", "M36 96 H170 C270 96 291 72 399 38"],
        ["เวลาที่วอร์ดใช้ตามข้อมูล", "M36 115 H170 C212 115 237 80 290 77 S359 63 399 60"]],
      events: [[36, "ช่วงแรก"], [170, "เริ่มส่งก่อนผลครบ"], [399, "โทรตามหลายรอบ"]],
      alt: "เวลาที่วอร์ดใช้ตามข้อมูลเริ่มเพิ่มหลังขอส่งต่อก่อนผลครบ ต่อมาเวลารอส่งขึ้นวอร์ดก็เพิ่มขึ้นด้วย"
    }
  };

  function storyGraph(kind) {
    const story = stories[kind];
    if (!story?.lines) return "";
    const guides = story.events.map(([x, label]) => {
      const anchor = x === 36 ? "start" : x === 399 ? "end" : "middle";
      return `<path d="M${x} 34 V125" stroke="var(--st2-border-strong)" stroke-dasharray="3 4"/>
        <text y="143" x="${x}" text-anchor="${anchor}">${esc(label)}</text>`;
    }).join("");
    const series = story.lines.map(([label, d], i) => {
      const left = i ? 205 : 8;
      const pen = i ? "var(--st2-r)" : "var(--st2-b)";
      return `<g stroke="${pen}" stroke-width="3" fill="none" stroke-linejoin="round"
          stroke-linecap="round" ${i ? 'stroke-dasharray="7 6"' : ""}>
          <path d="M${left} 15 h25"/><path d="${d}"/>
        </g>
        <text x="${left + 33}" y="20" font-size="15" font-weight="600" fill="var(--st2-ink)">${esc(label)}</text>`;
    }).join("");
    return `<svg viewBox="0 0 420 178" style="display:block;width:100%;max-height:240px;font-family:var(--st2-font-body)"
        role="img" aria-label="กราฟสมมติ · ${esc(story.alt)}" font-size="14" fill="var(--st2-ink-2)">
      <path d="M36 43 H399 M36 77 H399 M36 111 H399" stroke="var(--st2-border)" stroke-dasharray="4 3"/>
      <path d="M36 32 V123 H412 l-5 -4 M412 123 l-5 4" stroke="var(--st2-muted)" fill="none"/>
      <text x="4" y="48">สูง</text><text x="4" y="116">ต่ำ</text>
      ${guides}${series}
      <text x="8" y="170" font-size="13">ภาพสมมติ · ${story.mixedUnits ? "เทียบระดับต่ำ–สูงของแต่ละตัวแปรแยกกัน" : "แสดงแนวโน้มตามเวลา"}</text>
      <text x="409" y="170" text-anchor="end">เวลา →</text>
    </svg>`;
  }

  window.RACM_ST2_TRENDS = { mount, preview, storyGraph };
})();
