/* ST2 fieldwork workshop. Drafts only live in this tab's memory. */
(function () {
  "use strict";

  const drafts = new Map();
  const escape = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const number = (i) => String(i + 1).padStart(2, "0");

  function newDraft(items) {
    const order = items.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((v, i) => v === i)) order.push(order.shift());
    return { order, stage: 1, slots: items.map(() => null), names: [], notes: {}, guess: "", revealed: false };
  }

  function open(modal, initialKind, onStudy) {
    if (modal.querySelector(".st2-workshop[open]")) return;
    const cases = window.RACM_ST2_CASES;
    const slides = window.RACM_ST2_DATA.SLIDES.filter((s) => s.layout === "archetype" && cases[s.svgKind]);
    const kinds = slides.map((s) => s.svgKind);
    const dialog = document.createElement("dialog");
    dialog.className = "st2-workshop";
    dialog.setAttribute("aria-labelledby", "st2WorkTitle");
    modal.append(dialog);

    let kind, current, draft, selected = null, dragged = null;
    const find = (selector) => dialog.querySelector(selector);
    const button = (action, text, style = "") =>
      `<button type="button" data-action="${action}" class="sw-button ${style}">${text}</button>`;
    const note = (key, label, placeholder, rows = 2) =>
      `<label class="sw-field">${escape(label)}
        <textarea rows="${rows}" maxlength="500" data-note="${key}" autocomplete="off"
          placeholder="${escape(placeholder)}">${escape(draft.notes[key])}</textarea>
      </label>`;

    function picker() {
      return `<h2 id="st2WorkTitle">ตอนลงภาคสนาม เคยเจอเหตุการณ์แบบนี้ไหม?</h2>
        <p>เลือกเปิด 1 ป้ายที่ชวนให้นึกถึงพื้นที่ของคุณ แล้วลองเปลี่ยนเรื่องที่พบเป็นวงจรเหตุและผล</p>
        <div class="sw-tiles">
          ${kinds.map((key, i) => `
            <button type="button" class="sw-tile" data-kind="${key}">
              <span><b>${number(i)}</b>${drafts.has(key) ? "ทำต่อ" : "เปิดป้าย"}</span>
              <strong>${escape(cases[key].title)}</strong>
            </button>`).join("")}
          <button type="button" class="sw-tile sw-random" data-action="random">
            <span><b>?</b> ลองวัดใจ</span>
            <strong>สุ่มเหตุการณ์</strong>
          </button>
        </div>`;
    }

    function reflect() {
      return `<div class="sw-reflect">
        <div class="sw-scene">
          <span class="sw-kicker">ป้าย ${number(kinds.indexOf(kind))} · เหตุการณ์สมมติ</span>
          <h2 id="st2WorkTitle">${escape(current.title)}</h2>
          <p>${escape(current.scene)}</p>
        </div>
        <div>
          <h3>เคยเจอเรื่องคล้ายกันในพื้นที่ไหม?</h3>
          <p>เล่าจากสิ่งที่เห็นหรือได้ยิน ถ้ายังไม่เคยเจอ ลองใช้เหตุการณ์บนป้ายได้เลย</p>
          ${note("observation", current.prompt, "สิ่งที่สังเกตได้คือ… เมื่อทีมลอง… ผลที่ตามมาคือ…", 4)}
          <small>งดระบุชื่อหรือข้อมูลที่บอกตัวบุคคลได้ คำตอบจะหายเมื่อรีเฟรชหรือปิดหน้าเว็บ</small>
        </div>
      </div>`;
    }

    function match() {
      return `<h2 id="st2WorkTitle">ตัวแปรไหนอยู่กล่องไหน?</h2>
        <p><strong>${escape(current.title)}</strong> · ${escape(current.scene)}</p>
        <div class="sw-board">
          <div class="sw-bank">
            <h3>ตัวแปรจากเรื่อง</h3>
            <p>ลากใส่กล่อง หรือแตะคำแล้วแตะกล่อง แตะคำในกล่องเพื่อนำออก</p>
            <div class="sw-pieces">
              ${draft.order.map((i) => `<button type="button" class="sw-piece" data-item="${i}" draggable="true"
                aria-pressed="false">${escape(current.items[i].example)}</button>`).join("")}
            </div>
            <div class="sw-progress" role="status"></div>
          </div>
          <div class="sw-boxes">
            ${current.items.map((item, i) => `<button type="button" class="sw-box" data-slot="${i}">
              <strong><b>${number(i)}</b> ${escape(item.role)}</strong><span></span>
            </button>`).join("")}
          </div>
        </div>`;
    }

    function updateBoard(review = false) {
      const count = draft.slots.filter((v) => v !== null).length;
      const score = draft.slots.filter((v, i) => v === i).length;
      const total = draft.slots.length;
      dialog.querySelectorAll("[data-item]").forEach((token) => {
        const i = Number(token.dataset.item);
        token.hidden = draft.slots.includes(i);
        token.setAttribute("aria-pressed", i === selected);
      });
      dialog.querySelectorAll("[data-slot]").forEach((box, i) => {
        const v = draft.slots[i];
        box.dataset.state = review ? (v === i ? "right" : "wrong") : v === null ? "empty" : "filled";
        box.querySelector("span").textContent = v === null ? "＋ วางตัวแปร" :
          (review ? (i === v ? "✓ " : "ลองทบทวน · ") : "") + current.items[v].example;
      });
      find(".sw-progress").textContent = review ? `ตรงกับตัวอย่าง ${score} จาก ${total} กล่อง` :
        selected !== null ? `เลือกแล้ว · ${current.items[selected].example}` : `วางแล้ว ${count} จาก ${total} กล่อง`;
      find('[data-action="check"]').disabled = count < total;
      find('[data-action="check"]').textContent = review && score === total ? "ดูแผนภาพ ›" : "ตรวจการจัดกล่อง ›";
      find('[data-action="example"]').hidden = !review || score === total;
    }

    function place(slot, item) {
      const previous = draft.slots[slot];
      if (item === null && previous === null) {
        find(".sw-progress").textContent = "เลือกคำจากตัวแปรก่อนวางลงกล่อง";
        return;
      }
      draft.slots[slot] = item;
      selected = null;
      updateBoard();
      if (item !== null) find(`[data-slot="${slot}"]`).focus({ preventScroll: true });
    }

    function synthesis() {
      return `<h2 id="st2WorkTitle">เรื่องนี้เข้ากับแม่แบบใด?</h2>
        <p>ตามลูกศรกลับมาที่ตัวแปรเดิม แล้วลองเลือกแม่แบบเพื่อดูชนิดวงจรและจุดที่เกิดผลล่าช้า</p>
        <div class="sw-synthesis">
          <div>
            <div class="sw-map">
              <div class="sw-map-title"><strong>${escape(current.title)}</strong>${button("zoom", "ขยายภาพ")}</div>
              <div class="sw-graph" tabindex="0" role="region" aria-label="วงจรเหตุและผล"></div>
              <p>+ ทิศเดียวกัน　− ทิศตรงข้าม　|| ผลล่าช้า</p>
            </div>
            <details class="sw-names">
              <summary>เปลี่ยนชื่อตัวแปรในภาพให้ตรงกับพื้นที่ของคุณ</summary>
              ${draft.notes.observation ? `<p class="sw-observation"><strong>เรื่องที่คุณเล่า</strong> · ${escape(draft.notes.observation)}</p>` : ""}
              <p>ตั้งชื่อสิ่งที่เพิ่มหรือลดได้ เว้นว่างเพื่อใช้คำจากป้าย</p>
              <div>${current.items.map((item, i) => `<label class="sw-field">${escape(item.role)}
                <input data-name="${i}" maxlength="36" autocomplete="off" placeholder="${escape(item.example)}"
                  value="${escape(draft.names[i])}">
              </label>`).join("")}</div>
            </details>
          </div>
          <div class="sw-infer">
            ${note("loop", "เลือก 1 วงจร วงนี้เสริมแรงหรือดึงกลับ? เพราะอะไร?", "เมื่อ… เพิ่มขึ้น จะทำให้… จนย้อนกลับมา…")}
            ${note("delay", "ผลใดเกิดช้า แล้วจะสังเกตได้เมื่อไร?", "ลองระบุคู่ตัวแปรและช่วงเวลา หรือสิ่งที่ยังไม่แน่ใจ")}
            <label class="sw-field">แม่แบบที่คิดว่าใกล้เคียงที่สุด
              <select id="st2WorkGuess">
                <option value="">เลือก System Archetype</option>
                ${[...slides].sort((a, b) => a.title.localeCompare(b.title)).map((s) => `<option value="${s.svgKind}" ${s.svgKind === draft.guess ? "selected" : ""}>
                  ${escape(s.title.split(" (")[0])}</option>`).join("")}
              </select>
            </label>
            ${button("compare", "เทียบกับตัวอย่าง", "sw-primary")}
          </div>
        </div>
        <div class="sw-feedback" tabindex="-1" hidden></div>`;
    }

    function drawGraph() {
      const labels = current.items.map((item, i) => draft.names[i]?.trim() || item.example);
      const svg = window.RACM_ST2_SVG;
      find(".sw-graph").innerHTML = svg.renderCLD(kind, {
        uid: "st2-work-" + kind, labels,
        hideLoops: !draft.revealed, hideDelay: !draft.revealed
      });
      const links = svg.graphs[kind].edges.map(({ from, to, sign, delay }) =>
        `${labels[from]} ส่งผล${sign === "+" ? "ทิศเดียวกับ" : "ตรงข้ามกับ"}${labels[to]}${delay && draft.revealed ? " มีความล่าช้า" : ""}`);
      find(".sw-graph svg").setAttribute("aria-label", links.join(" · "));
    }

    function compare() {
      drawGraph();
      const feedback = find(".sw-feedback");
      feedback.hidden = !draft.revealed;
      find('[data-action="compare"]').disabled = !draft.guess;
      find('[data-action="study"]').hidden = !draft.revealed || !onStudy;
      if (!draft.revealed) return;
      feedback.innerHTML = `<div>
        <span class="sw-kicker">${draft.guess === kind ? "ตรงกับตัวอย่าง" : "ลองเทียบกับอีกมุมหนึ่ง"}</span>
        <h3>${escape(slides[kinds.indexOf(kind)].title)}</h3>
        <p>${escape(current.reason)}</p>
      </div>
      <div>
        ${note("leverage", "จะเปลี่ยนอะไรในระบบ และติดตามผลอย่างไร?", "ถ้าเราเปลี่ยน… วงจรจะ… สังเกตได้จาก…", 3)}
        <details><summary>ดูแนวคิดเรื่องจุดคานงัด</summary><p>${escape(current.leverage)}</p></details>
      </div>`;
    }

    function render() {
      selected = null;
      dragged = null;
      const stage = draft?.stage || 0;
      const back = button("back", stage === 1 ? "‹ เปลี่ยนป้าย" : "‹ ย้อนกลับ");
      const next = [
        "", button("next", "จัดตัวแปรลงกล่อง ›", "sw-primary"),
        button("example", "ดูตัวอย่างการจัด") + button("check", "ตรวจการจัดกล่อง ›", "sw-primary"),
        button("study", "เปิดสไลด์แม่แบบ ›", "sw-primary")
      ][stage];
      dialog.innerHTML = `<header>
          ${stage > 1 ? button("pick", "‹ เลือกป้ายอื่น") : '<span class="sw-kicker">ST2 · ฝึกคิดจากภาคสนาม</span>'}
          ${stage ? `<span class="sw-step">${stage} / 3 · ${["", "เล่าเรื่อง", "จัดตัวแปร", "สังเคราะห์"][stage]}</span>` : ""}
          <button type="button" data-action="close" aria-label="ปิดกิจกรรม">×</button>
        </header>
        <div class="sw-body">${[picker, reflect, match, synthesis][stage]()}</div>
        ${stage ? `<footer>${back}${button("reset", "เริ่มใหม่")}<span></span>${next}</footer>` : ""}`;
      if (stage === 2) updateBoard();
      if (stage === 3) compare();
      const heading = find("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }

    function choose(key) {
      kind = key;
      current = cases[key];
      if (!drafts.has(key)) drafts.set(key, newDraft(current.items));
      draft = drafts.get(key);
      render();
    }

    dialog.addEventListener("click", (e) => {
      const target = e.target.closest("button");
      if (!target) return;
      const { action, kind: chosen, item, slot } = target.dataset;
      if (chosen) return choose(chosen);
      if (item !== undefined) {
        selected = selected === Number(item) ? null : Number(item);
        return updateBoard();
      }
      if (slot !== undefined) return place(Number(slot), selected);
      switch (action) {
        case "close": return dialog.close();
        case "pick": draft = null; break;
        case "random": return choose(kinds[Math.floor(Math.random() * kinds.length)]);
        case "reset":
          if (!window.confirm("เริ่มป้ายนี้ใหม่และลบคำตอบของป้ายนี้ทั้งหมดหรือไม่?")) return;
          drafts.delete(kind);
          return choose(kind);
        case "back":
          if (draft.stage === 1) draft = null;
          else draft.stage--;
          break;
        case "next": draft.stage++; break;
        case "check":
          if (!draft.slots.every((v, i) => v === i)) return updateBoard(true);
          draft.stage = 3;
          break;
        case "example":
          draft.slots = current.items.map((_, i) => i);
          updateBoard(true);
          return;
        case "compare":
          draft.revealed = true;
          compare();
          find(".sw-feedback").focus();
          find(".sw-feedback").scrollIntoView({ block: "nearest" });
          return;
        case "zoom":
          target.textContent = find(".sw-graph").classList.toggle("is-large") ? "ย่อภาพ" : "ขยายภาพ";
          return;
        case "study": dialog.close(); return onStudy(kind);
        default: return;
      }
      render();
    });

    dialog.addEventListener("input", ({ target }) => {
      if (target.dataset.note) draft.notes[target.dataset.note] = target.value;
      if (target.dataset.name !== undefined) {
        draft.names[Number(target.dataset.name)] = target.value;
        drawGraph();
      }
      if (target.id === "st2WorkGuess") {
        draft.guess = target.value;
        draft.revealed = false;
        compare();
      }
    });
    dialog.addEventListener("dragstart", (e) => {
      const token = e.target.closest("[data-item]");
      if (!token) return;
      dragged = Number(token.dataset.item);
      e.dataTransfer.setData("text/plain", token.textContent);
      e.dataTransfer.effectAllowed = "move";
    });
    dialog.addEventListener("dragover", (e) => {
      const box = e.target.closest("[data-slot]");
      if (box && dragged !== null) {
        e.preventDefault();
        box.classList.add("is-over");
      }
    });
    dialog.addEventListener("dragleave", (e) => e.target.closest("[data-slot]")?.classList.remove("is-over"));
    dialog.addEventListener("drop", (e) => {
      const box = e.target.closest("[data-slot]");
      if (box && dragged !== null) {
        e.preventDefault();
        place(Number(box.dataset.slot), dragged);
      }
    });
    dialog.addEventListener("dragend", () => {
      dragged = null;
      dialog.querySelectorAll(".is-over").forEach((box) => box.classList.remove("is-over"));
    });
    dialog.addEventListener("keydown", (e) => e.stopPropagation());
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    if (kinds.includes(initialKind)) choose(initialKind);
    else render();
    dialog.showModal();
    find("h2").focus({ preventScroll: true });
  }

  window.RACM_ST2_WORKSHOP = { open };
})();
