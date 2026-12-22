/* Guided reflection for an issue chosen by the student. No draft leaves the tab. */
(function () {
  "use strict";
  const { FIELD_CASES, TERMS } = window.RACM_ST2_DATA;
  const svg = window.RACM_ST2_SVG;
  const practice = window.RACM_ST2_PRACTICE;
  const kinds = FIELD_CASES.map(s => s.svgKind);
  const stages = ["เหตุการณ์", "ตัวแปร", "ลูกศร", "วงจร", "ความเชื่อ", "ภาพที่หวัง", "ลองเปลี่ยน"];
  const drafts = new Map();
  const esc = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const num = i => String(i + 1).padStart(2, "0");
  const button = (name, label, primary = false) =>
    `<button type="button" class="sw-button${primary ? " sw-primary" : ""}" data-action="${name}">${label}</button>`;
  const source = `<small class="sw-source">ดัดแปลงจาก Stroh &amp; Paul (2025) · <i>Systems Thinking for Climate Action</i>
    หน้า 33–44 และขยายแนวคำถามให้ครบ 11 แม่แบบ</small>`;

  function open(parent, initial, asTable = false) {
    if (parent.querySelector("dialog[open]")) return;
    const dialog = document.createElement("dialog");
    dialog.className = "st2-workshop st2-writer";
    dialog.setAttribute("aria-labelledby", "writerTitle");
    parent.append(dialog);
    let kind, graph, guide, draft;
    const find = selector => dialog.querySelector(selector);
    const index = () => kinds.indexOf(kind);
    const labels = () => draft.names.map((s,i) => s.trim() || `ตัวแปร ${i+1}`);
    const link = i => {
      const {from, to} = graph.edges[i], names = labels();
      return `${names[from]} → ${names[to]}`;
    };
    const note = (key, text, example, rows = 2) =>
      `<label class="sw-field">${esc(text)}
        <textarea data-write="${key}" maxlength="500" rows="${rows}" autocomplete="off"
          placeholder="${esc(example)}">${esc(draft.notes[key])}</textarea></label>`;
    const response = (key, label) => draft.notes[key]?.trim()
      ? `<p class="sw-observation"><b>${esc(label)}</b> · ${esc(draft.notes[key])}</p>` : "";
    const pageLink = () => `<a href="${window.RACM_ST2_DECK.worksheetHref}#page=${8+index()}"
      target="_blank" rel="noopener">ใบงานหน้า ${8+index()} ↗</a>`;

    function picker() {
      if (asTable) return `<h2 id="writerTitle">${esc(window.RACM_ST2_DATA.matchingQuestion)}</h2>
        <p>เลือกแถวที่ตรงที่สุดเพื่อเริ่มเขียน CLD จากเรื่องจริงของกลุ่ม</p>
        ${button("voices","เลือกจากชื่อแม่แบบ")}
        ${window.RACM_ST2_WORKSHOP.voiceTable(null, "data-writer-kind")}`;
      return `<h2 id="writerTitle">อยากใช้แม่แบบไหนเล่าเรื่องจากพื้นที่?</h2>
        <p>เลือก 1 แม่แบบ แล้วตอบทีละคำถามเพื่อวาดวงจรของคุณเอง</p>
        ${button("voices","เทียบเรื่องกับตารางเสียงสะท้อนทั้ง 11 แบบ")}
        <div class="wr-families">${["A","B","C"].map((family,i) => `
          <section><h3>${family} · ${esc(TERMS[family].theme)}</h3>
          ${kinds.slice([0,3,7][i],[3,7,11][i]).map(key => {
            const t = TERMS[key];
            return `<button type="button" data-writer-kind="${key}">
              <span>${num(kinds.indexOf(key))}</span>
              <strong>${esc(t.thai)} <small>(${esc(t.english)})</small>
                <small>${esc(t.names.join(" · "))}</small></strong>
              <em>${drafts.has(key) ? "ทำต่อ" : "›"}</em></button>`;
          }).join("")}</section>`).join("")}</div>${source}`;
    }

    function issue() {
      const t = TERMS[kind];
      return `<div class="sw-reflect">
        <div class="sw-scene">
          <span class="sw-kicker">แม่แบบ ${num(index())} · ${pageLink()}</span>
          <h2 id="writerTitle">${esc(t.thai)} (${esc(t.english)})</h2>
          <strong>${esc(t.names.join(" · "))}</strong><p>${esc(t.micro)}</p>
          <hr><strong>ยังนึกเรื่องไม่ออก?</strong><p>${esc(window.RACM_ST2_CASES[kind].scene)}</p>
        </div>
        <div class="sw-infer">
          <h3>ปัญหาอะไรยังเกิดซ้ำ แม้พยายามแก้แล้ว?</h3>
          ${note("issue", "นึกถึงเหตุการณ์ตอนลงพื้นที่ ใครทำอะไร แล้วเกิดอะไรตามมา?", "ในช่วง… ทีมลอง… เพราะ… ต่อมาพบว่า…", 3)}
          ${note("trend", "เมื่อมองย้อนหลายสัปดาห์หรือหลายเดือน อะไรเปลี่ยนไปตั้งแต่เมื่อไร?", "ช่วงแรก… หลังจาก… จุดที่เริ่มเปลี่ยนคือ…", 2)}
          <small>ใช้เรื่องของคุณหรือกรณีตัวอย่างก็ได้ งดข้อมูลที่ระบุตัวคน คำตอบจะอยู่ในแท็บนี้จนกว่าจะรีเฟรชหรือปิดหน้าเว็บ</small>
        </div></div>`;
    }

    function variables() {
      const i = draft.node;
      const item = window.RACM_ST2_CASES[kind].items[i];
      return `<div class="wr-split">
        <div class="wr-board">
          <div class="wr-map" aria-label="ตำแหน่งตัวแปรของคุณ"></div>
          <div class="wr-slots">${graph.nodes.map((_,n) =>
            `<button type="button" data-writer-node="${n}" ${n===i ? 'aria-current="step"' : ""}>
              ${num(n)}<span></span></button>`).join("")}</div>
        </div>
        <div class="sw-infer">
          <span class="sw-kicker">ตัวแปร ${i+1} / ${graph.nodes.length}</span>
          <h2 id="writerTitle">${esc(guide.nodes[i])}</h2>
          <label class="sw-field">ตั้งชื่อสั้น ๆ เป็นสิ่งที่เพิ่มหรือลดได้
            <input data-variable maxlength="36" autocomplete="off" placeholder="เช่น จำนวน… ระยะเวลา… ระดับ…"
              value="${esc(draft.names[i])}"></label>
          <details class="sw-recall"><summary>ขอคำใบ้จากป้ายภาคสนาม</summary>
            <p>${esc(item.ask)}</p>${button("example", "ใช้คำว่า “" + esc(item.example) + "”")}</details>
          ${note("measure"+i, "จะรู้ได้อย่างไรว่าตัวแปรนี้เปลี่ยน?", "วัดจาก… ทุก… หรือสอบถาม…", 1)}
          ${response("issue","เรื่องของคุณ")}
        </div></div>`;
    }

    function drawNodes() {
      find(".wr-map").innerHTML = svg.renderCLD(kind, {
        uid: "reflection-nodes", labels: labels(), focusNode: draft.node,
        annotations: {}, edgeLimit: 0, loopLimit: 0, description: labels().join(" · ")
      });
      dialog.querySelectorAll("[data-writer-node] span").forEach((el, i) => {
        el.textContent = draft.names[i].trim() ? " ✓" : "";
      });
      find('[data-action="next"]').disabled = !draft.names[draft.node].trim();
    }

    function reflect() {
      const q = draft.stage;
      const questions = q === 5 ? `
        <h2 id="writerTitle">เราเลือกทำแบบนี้เพราะอะไร?</h2>
        ${note("because",guide.beliefs[0],"เราทำแบบนี้เพราะเชื่อว่า…")}
        ${note("avoid",guide.beliefs[1],"เรายังไม่ทำอีกวิธีเพราะเชื่อว่า…")}
        ${note("counter","สิ่งที่เราทำอาจทำให้ปัญหาวนกลับมาอย่างไร มีหลักฐานใดที่ทำให้ต้องทบทวนความเชื่อนี้?","ลองชี้ที่ลูกศรเส้นหนึ่ง แล้วเขียนว่า…")}`
        : q === 6 ? `
        <h2 id="writerTitle">ถ้าระบบดีขึ้นจริง ใครจะเห็นอะไรเปลี่ยนไป?</h2>
        ${note("vision","อีกหกเดือนอยากเห็นผลแบบไหนสำหรับทุกฝ่าย?","อยากให้… วัดได้จาก…",3)}
        ${note("trade",guide.goal,"สิ่งที่เรายอมลดหรือเลิกทำคือ… เพื่อให้…",3)}
        ${response("avoid","สิ่งที่ทำให้ลังเล")}` : `
        <h2 id="writerTitle">${esc(guide.change)}</h2>
        <label class="sw-field">เลือกหนึ่งเส้นที่ทีมอยากลองเปลี่ยน
          <select data-writer-link><option value="">เลือกลูกศรในภาพ</option>
            ${graph.edges.map((_,i)=>`<option value="${i}" ${draft.link === i ? "selected" : ""}>${esc(link(i))}</option>`).join("")}
          </select></label>
        ${note("plan","จะเปลี่ยนวิธีทำงานตรงนี้อย่างไร?","ให้… ทดลอง… เพื่อให้ผลของลูกศรนี้…")}
        ${note("risk","ผลข้างเคียงอะไรอาจตามมา ใครได้รับผล และเมื่อไรเราจะกลับมาตรวจสอบ?","เฝ้าดู… เทียบกับ… หลังจาก…")}
        ${response("vision","ภาพที่อยากเห็น")}`;
      return `<div class="wr-split">
        <div class="wr-board">${practice.preview(draft,kind,labels())}
          ${response("issue","เรื่องของคุณ")}</div>
        <div class="sw-infer">${questions}</div></div>`;
    }

    function highlight() {
      find(".wr-board").classList.toggle("wr-selected", draft.link !== null);
      dialog.querySelectorAll(".wr-board .st2-link").forEach((el, i) => {
        el.classList.toggle("wr-focus", i === draft.link);
      });
    }

    function summary() {
      const missing = [...draft.cld.signs, ...draft.cld.loops].filter(x=>!x).length;
      return `<h2 id="writerTitle">วงจรของคุณ · ${esc(TERMS[kind].title)}</h2>
        ${response("issue","เหตุการณ์")}${response("trend","แนวโน้ม")}
        <div class="wr-split sw-section">
          <div class="wr-board">${practice.preview(draft,kind,labels())}
            ${missing ? `<p>ยังมี ? อีก ${missing} จุด ย้อนกลับไปเติมได้ที่ขั้น 3 และ 4</p>` : ""}
            ${draft.names.map((s,i) => response("measure"+i,s)).join("")}
          </div>
          <div class="wr-results"><h3>ความเชื่อและสิ่งที่อยากเปลี่ยน</h3>
            ${response("because","เราเลือกทำเพราะ")}${response("avoid","เราลังเลเพราะ")}${response("counter","สิ่งที่ต้องทบทวน")}
            ${response("vision","ผลที่อยากเห็น")}${response("trade","สิ่งที่ยอมแลก")}
            ${draft.link !== null ? `<p><b>ลูกศรที่เลือก</b> · ${esc(link(draft.link))}</p>` : ""}
            ${response("plan","การทดลอง")}${response("risk","ผลข้างเคียงและการติดตาม")}
            <small>ลองให้เพื่อนเดินตามลูกศรแล้วเล่ากลับว่าเกิดอะไรขึ้น หากติดตรงไหน ให้แก้ที่ตัวแปรหรืออธิบายกลไกเพิ่ม</small>
          </div>
        </div>
        <details class="sw-recall wr-reference"><summary>เปรียบเทียบกับตัวอย่างจากบทเรียน</summary>
          <p>เรื่องในพื้นที่อาจต่างจากตัวอย่าง ลองอธิบายความต่างด้วยหลักฐาน</p>
          ${svg.renderCLD(kind,{uid:"reflection-reference"})}
        </details>${source}`;
    }

    function choose(key) {
      kind = key;
      graph = svg.graphs[kind];
      guide = window.RACM_ST2_REFLECTION[kind];
      if (!drafts.has(kind)) drafts.set(kind, {
        stage: 1, node: 0, visited: 1, names: graph.nodes.map(() => ""), notes: {}, link: null
      });
      draft = drafts.get(kind);
      render();
    }

    function updateNav(stage) {
      draft.stage = stage;
      draft.visited = Math.max(stage, draft.visited);
      const allNamed = draft.names.every(s => s.trim());
      find(".sw-step").textContent = stage === 8 ? "รวมคำตอบ" : `ขั้น ${stage} / 7 · ${stages[stage-1]}`;
      dialog.querySelectorAll("[data-writer-stage]").forEach(b => {
        const n = Number(b.dataset.writerStage);
        if (stage === n) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
        b.disabled = n > draft.visited || (n > 2 && !allNamed);
      });
    }

    function render() {
      const stage = draft?.stage || 0;
      const writing = stage === 3 || stage === 4;
      const moreNodes = stage === 2 && draft.node < draft.names.length - 1;
      const body = !stage ? picker() : stage === 1 ? issue() : stage === 2 ? variables()
        : writing ? `<h2 id="writerTitle">${esc(TERMS[kind].title)}</h2><div class="sw-practice"></div>`
        : stage === 8 ? summary() : reflect();
      const next = moreNodes ? "ตัวแปรถัดไป" : stage === 2 ? "เริ่มวาดลูกศร" :
        stage === 7 ? "รวมคำตอบ" : stages[stage];
      dialog.innerHTML = `<header>
        ${stage ? button("pick", "‹ เปลี่ยนแม่แบบ") + '<span class="sw-step"></span>' :
          '<span class="sw-kicker">ST2 · ฝึกเขียน CLD ทีละคำถาม</span>'}
        <button type="button" data-action="close" aria-label="ปิดแบบฝึก">×</button></header>
        ${stage ? `<nav class="sw-nav" aria-label="ขั้นฝึกเขียน CLD">${stages.map((s,i)=>
          `<button type="button" data-writer-stage="${i+1}" aria-label="ขั้น ${i+1} ${s}"><b>${i+1}</b><span>${s}</span></button>`
        ).join("")}</nav>` : ""}
        <div class="sw-body">${body}</div>
        ${!stage || writing ? "" : `<footer>${button("back","‹ ย้อน")}${button("reset","เริ่มใหม่")}<span></span>
          ${stage === 8 ? button("save","บันทึกใบงาน",true) : button("next",next + " ›",true)}</footer>`}`;
      if (stage) updateNav(stage);
      if (stage === 2) drawNodes();
      if (stage === 7 || stage === 8) highlight();
      if (writing) practice.mount(find(".sw-practice"),draft,kind,labels(),{
        progressive: true,
        onMove: i => updateNav(i < graph.edges.length ? 3 : 4),
        onFinish: () => go(5),
        onBack: () => { draft.node = draft.names.length-1; go(2); }
      });
      find("#writerTitle").tabIndex = -1;
      find("#writerTitle").focus({preventScroll:true});
    }

    function go(stage, nav = false) {
      if (stage === 0) draft = null;
      else {
        if (stage === 3 && draft.cld) draft.cld.index = 0;
        if (stage === 4) draft.cld.index = graph.edges.length + (nav ? 0 : graph.loops.length-1);
        draft.stage = stage;
      }
      render();
    }

    function move(delta) {
      if (draft.stage !== 2) return go(draft.stage + delta);
      const n = draft.node + delta;
      if (delta > 0 && n === draft.names.length) {
        const missing = draft.names.findIndex(s => !s.trim());
        if (missing < 0) return go(3);
        draft.node = missing;
      } else if (n < 0) return go(1);
      else draft.node = n;
      render();
    }

    // Standalone, script-free copy of the student's diagram and reasoning, also printable.
    function save() {
      const copy = find(".sw-body").cloneNode(true);
      copy.querySelector(".wr-reference").remove();
      copy.querySelectorAll("details").forEach(el => el.open = true);
      const sheet = `<!DOCTYPE html><html lang="th"><meta charset="UTF-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>ST2 · ${esc(TERMS[kind].title)}</title><style>
        body{--st2-ink:#0f172a;--st2-ink-2:#334155;--st2-border-strong:#94a3b8;--st2-surface-2:#f1f5f9;
          --st2-delay:#d97706;--st2-b:#1d4ed8;--st2-canvas:white;--st2-font-display:inherit;
          color:#0f172a;font:16px/1.6 system-ui,sans-serif;margin:4% auto;padding:0 5%;max-width:900px;overflow-wrap:anywhere}
        svg{width:100%;max-width:800px;break-inside:avoid} h2,h3,b,dt{color:#1d4ed8}
        p{white-space:pre-wrap}dt,dd{display:inline;margin:0 8px 0 0} small{color:#475569}
        .wr-focus .st2-arc{stroke:#1d4ed8;stroke-width:4} @media print{body{font-size:11pt;margin:0}svg{max-height:100mm}}
        </style><body>${copy.innerHTML}</body></html>`;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([sheet], {type:"text/html;charset=utf-8"}));
      a.download = `ST2-CLD-${num(index())}.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    }

    dialog.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || b.closest(".sw-practice")) return;
      const {action,writerKind,writerNode,writerStage} = b.dataset;
      if (writerKind) return choose(writerKind);
      if (writerNode !== undefined) { draft.node = Number(writerNode); return render(); }
      if (writerStage) return go(Number(writerStage), true);
      switch (action) {
        case "close": dialog.close(); break;
        case "voices": asTable = !asTable; render(); break;
        case "pick": go(0); break;
        case "reset":
          if (window.confirm("ลบคำตอบของแม่แบบนี้แล้วเริ่มใหม่หรือไม่?")) {
            drafts.delete(kind); choose(kind);
          }
          break;
        case "example": {
          const input = find("[data-variable]");
          input.value = window.RACM_ST2_CASES[kind].items[draft.node].example;
          input.dispatchEvent(new Event("input",{bubbles:true}));
          input.focus();
          break;
        }
        case "back": move(-1); break;
        case "next": move(1); break;
        case "save": save(); break;
      }
    });
    dialog.addEventListener("input", ({target}) => {
      if (target.dataset.write) draft.notes[target.dataset.write] = target.value;
      if (target.matches("[data-variable]")) {
        draft.names[draft.node] = target.value;
        drawNodes();
        updateNav(2);
      }
      if (target.matches("[data-writer-link]")) {
        draft.link = target.value === "" ? null : Number(target.value);
        highlight();
      }
    });
    dialog.addEventListener("keydown", e => {
      e.stopPropagation();
      if (!e.isComposing && e.key === "Enter" && e.target.matches("[data-variable]") && e.target.value.trim()) {
        e.preventDefault(); move(1);
      }
    });
    dialog.addEventListener("close", () => dialog.remove(), {once:true});
    if (kinds.includes(initial)) choose(initial);
    else render();
    dialog.showModal();
    find("#writerTitle").focus({preventScroll:true});
  }

  window.RACM_ST2_WRITER = {open};
})();
