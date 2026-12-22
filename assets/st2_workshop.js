/* ST2 fieldwork workshop. Drafts only live in this tab's memory. */
(function () {
  "use strict";

  const drafts = new Map();
  const escape = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const number = (i) => String(i + 1).padStart(2, "0");

  // The same table opens a practice case in the warm-up and the group's own
  // diagram in the matching activity. Use the kind, not the tile number.
  function voiceTable(keys, control) {
    const { FIELD_CASES, TERMS, FIELD_VOICES } = window.RACM_ST2_DATA;
    const order = FIELD_CASES.map(s => s.svgKind);
    const rows = (keys || order).map(key => {
      const { thai, english } = TERMS[key];
      const label = `<strong>${escape(thai)}</strong><em lang="en">(${escape(english)})</em>`;
      const action = control?.includes("write") ? "เขียน CLD" : "เปิดป้าย";
      const name = control
        ? `<button type="button" ${control}="${key}" aria-label="${action} · ${escape(thai)} (${escape(english)})">${label}</button>`
        : label;
      return `<tr>
        <th scope="row">${number(order.indexOf(key))}</th>
        <td>“${escape(FIELD_VOICES[key])}”</td>
        <td>${name}</td>
      </tr>`;
    });
    return `<table class="st2-voice-table">
      <thead><tr><th scope="col">#</th><th scope="col">เสียงสะท้อนที่มักได้ยิน</th>
        <th scope="col">รูปแบบของสถานการณ์ <span lang="en">(Systems Archetype)</span></th></tr></thead>
      <tbody>${rows.join("")}</tbody></table>`;
  }


  function newDraft(items) {
    const order = items.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((v, i) => v === i)) order.push(order.shift());
    return { order, stage: 1, visited: 1, review: false, slots: items.map(() => null), names: [], notes: {}, guess: "", revealed: false };
  }

  function open(modal, initialKind, onStudy, asTable = false) {
    if (modal.querySelector(".st2-workshop[open]")) return;
    const cases = window.RACM_ST2_CASES;
    const lenses = window.RACM_ST2_LENSES;
    const slides = window.RACM_ST2_DATA.FIELD_CASES.filter(s => cases[s.svgKind])
      .sort((a, b) => (cases[a.svgKind].section || 99) - (cases[b.svgKind].section || 99));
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

    const book = window.RACM_ST2_BOOK;
    function theoryGuide() {
      return `<details class="sw-theory-guide">
        <summary>เทียบแม่แบบและสมมติฐาน · Archetypes as Dynamic Theories</summary>
        <p>ลองอธิบายเหตุการณ์เดียวกันด้วยสองแม่แบบ แล้วดูว่าคำอธิบายไหนตรงกับสิ่งที่เกิดขึ้นตามเวลา</p>
        <dl>${Object.entries(book.theories).map(([key,[,mechanism]])=>
          `<div><dt>${escape(book.name(key))}${window.RACM_ST2_DATA.TERMS[key] ? " · " + escape(window.RACM_ST2_DATA.TERMS[key].thai) : ""}${["capabilityTrap","attractivenessPrinciple"].includes(key)?" *":""}</dt><dd><strong>${escape(book.names(key).join(" · "))}</strong><br>${escape(mechanism)}</dd></div>`).join("")}</dl>
        <small>${escape(book.reference)} · * แม่แบบเสริม ST2</small>
      </details>`;
    }
    function hypothesis(showName = false) {
      const { thai:idea, micro:mechanism, start } = window.RACM_ST2_DATA.TERMS[kind];
      const challenge = book.theories[kind][2];
      const slide = window.RACM_ST2_DATA.SLIDES.find(s=>s.patternKind===kind);
      const aliases = `<div class="sw-aliases"><strong>${escape(book.name(kind))}</strong>
        ${book.names(kind).map((word,i) => `<div><span>${["ชื่อวิชาการ","ภาษาพูด","สำนวน"][i]}</span>${escape(word)}</div>`).join("")}</div>`;
      return `<aside class="sw-theory">
        <span class="sw-kicker">สมมติฐานที่ลองตรวจสอบได้</span>
        <h3>${escape(idea)}</h3>
        <p>${escape(mechanism)}</p>
        <p><b>จุดเริ่มต้นของการคลี่คลาย</b> · ${escape(start)}</p>
        <p><strong>${escape(challenge)}</strong></p>
        ${showName ? aliases : `<details><summary>ดูชื่อไทย 3 แบบของแม่แบบนี้</summary>${aliases}</details>`}
        ${showName ? `<small>${escape(slide.credit)}</small>
        ${button("book","ดูโครงสร้าง CLD และกราฟ BOT ›")}` : ""}
      </aside>`;
    }

    function picker() {
      const title = `<h2 id="st2WorkTitle">${escape(window.RACM_ST2_DATA.fieldQuestion)}</h2>`;
      if (asTable) return `${title}
        <p>เลือกแถวที่ใกล้กับเรื่องของคุณเพื่อเปิดป้ายตัวอย่าง แล้วผลัดกันเล่าโดยเว้นข้อมูลที่ระบุตัวบุคคลได้</p>
        ${button("voices", "เลือกจากป้ายเหตุการณ์")}
        ${voiceTable(null, "data-kind")}`;
      return `${title}
        <p>เลือกเปิด 1 ป้ายที่ชวนให้นึกถึงพื้นที่ของคุณ แล้วลองเล่าเรื่อง วาดกราฟ และเขียนวงจร</p>
        <small>ถ้าฝึกครั้งแรก ลองป้าย 01 คิวรับยา คู่กับ
          <a href="${window.RACM_ST2_DECK.worksheetHref}#page=6" target="_blank" rel="noopener">ใบงานหน้า 6–7 ↗</a>
        </small>
        ${button("voices", "ดูตารางเสียงสะท้อนทั้ง 11 แบบ")}
        ${button("writer", "มีเรื่องของตัวเองแล้ว? เลือกแม่แบบเพื่อฝึกเขียน CLD ›")}
        ${theoryGuide()}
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

    const labels = () => current.items.map((item, i) =>
      draft.names[i]?.trim() || current.items[draft.slots[i]]?.example || item.role);
    const nameOf = key => slides.find(s => s.svgKind === key)?.title || "ยังไม่แน่ใจ";
    const options = (key, empty, exclude) => `<option value="">${empty}</option>` +
      slides.filter(s => s.svgKind !== exclude).sort((a, b) => a.title.localeCompare(b.title, "th")).map(s =>
        `<option value="${s.svgKind}" ${s.svgKind === key ? "selected" : ""}>${escape(nameOf(s.svgKind))}</option>`).join("");
    const answer = (key, label) => draft.notes[key]?.trim()
      ? `<p class="sw-observation"><strong>${label}</strong> · ${escape(draft.notes[key])}</p>` : "";
    const otherLens = () => draft.notes.lens
      ? `<p>อีกแม่แบบที่พิจารณา · <strong>${escape(nameOf(draft.notes.lens))}</strong></p>` : "";
    const story = () => `<details class="sw-recall">
      <summary>ทบทวนเรื่อง · ${escape(current.title)}</summary>
      <p>${escape(current.scene)}</p>${answer("theme", "ใจความที่คุณสรุป")}${answer("observation", "สิ่งที่พบในพื้นที่")}
    </details>`;
    const source = () => `<small class="sw-source">ดัดแปลงคำถามจาก
      <a href="https://thesystemsthinker.com/wp-content/uploads/2016/03/Systems-Archetypes-Basics-WB002E.pdf" target="_blank" rel="noopener">Kim &amp; Anderson (1998) · Systems Archetype Basics ↗</a>
      ${current.section ? `บทที่ ${current.section} และ 10–11` : "บทที่ 10–11 · ใช้กับแม่แบบเสริมของ ST2"}
      · คำถามสะท้อนคิดประยุกต์จาก Stroh &amp; Paul (2025) หน้า 33–44</small>`;

    function reflect() {
      return `<div class="sw-reflect">
        <div class="sw-scene">
          <span class="sw-kicker">${asTable ? "ป้ายตัวอย่าง" : "ป้าย " + number(kinds.indexOf(kind))} · เหตุการณ์สมมติ</span>
          <h2 id="st2WorkTitle">${escape(current.title)}</h2>
          <p>${escape(current.scene)}</p>
          ${hypothesis()}
          <hr><strong>${escape(current.prompt)}</strong>
          <small>ใช้เรื่องบนป้ายหรือประสบการณ์ของคุณ งดข้อมูลที่ระบุตัวบุคคลได้</small>
        </div>
        <div class="sw-infer">
          ${note("observation", "คุณเห็นหรือได้ยินอะไรในพื้นที่?", "จดสิ่งที่เกิดขึ้น ใครทำอะไร แล้วเกิดอะไรตามมา…")}
          ${note("theme", current.theme + " ลองสรุปใน 2–3 ประโยค", current.storyFrame, 3)}
          <label class="sw-field">ตอนนี้คุณนึกถึงแม่แบบใด?
            <select data-note="initial">${options(draft.notes.initial, "ยังไม่แน่ใจ ลองสำรวจเรื่องก่อน")}</select>
          </label>
          <small>กลับมาแก้คำตอบได้ตลอด คำตอบอยู่ในแท็บนี้จนกว่าจะรีเฟรชหรือปิดหน้าเว็บ</small>
        </div>
      </div>`;
    }

    function match() {
      return `<h2 id="st2WorkTitle">อะไรในเรื่องนี้เพิ่มหรือลดได้บ้าง?</h2>
        <p><strong>${escape(current.title)}</strong> · ${escape(current.scene)}</p>
        ${answer("theme", "ใจความของคุณ")}
        <div class="sw-board">
          <div class="sw-bank">
            <h3>ตัวแปรจากเรื่อง</h3>
            <p>ลากคำลงกล่อง หรือแตะคำแล้วแตะกล่อง แตะซ้ำเพื่อนำออก</p>
            <div class="sw-pieces">
              ${draft.order.map(i => `<button type="button" class="sw-piece" data-item="${i}" draggable="true"
                aria-pressed="false">${escape(current.items[i].example)}</button>`).join("")}
            </div>
            <div class="sw-progress" role="status"></div>
            ${button("suggest", "เติมตัวอย่างในช่องว่าง")}
            <p>ถ้าใช้เรื่องจากพื้นที่ พิมพ์ชื่อตัวแปรของคุณใต้คำถาม แล้วนำชื่อนั้นไปวาดกราฟและวงจร</p>
          </div>
          <div class="sw-boxes">
            ${current.items.map((item, i) => `<div class="sw-slot">
              <button type="button" class="sw-box" data-slot="${i}">
                <strong><b>${number(i)}</b> ${escape(item.ask)}</strong><span></span>
              </button>
              <input data-name="${i}" maxlength="36" autocomplete="off" aria-label="ตั้งชื่อตัวแปรข้อ ${i+1} · ${escape(item.role)}"
                placeholder="หรือตั้งชื่อตัวแปรเอง" value="${escape(draft.names[i])}">
            </div>`).join("")}
          </div>
        </div>
        <details class="sw-suggestions"><summary>เทียบกับการจัดกล่องแบบหนึ่ง</summary>
          <p>ถ้าคุณวางต่างออกไป ลองอธิบายให้เพื่อนฟังว่าเหตุใดชื่อนี้จึงเหมาะกับเรื่องของคุณ</p>
          <ol>${current.items.map(item => `<li>${escape(item.role)} · <strong>${escape(item.example)}</strong></li>`).join("")}</ol>
        </details>`;
    }

    function updateBoard() {
      const count = draft.slots.filter((v, i) => v !== null || draft.names[i]?.trim()).length;
      const total = draft.slots.length;
      dialog.querySelectorAll("[data-item]").forEach(token => {
        const i = Number(token.dataset.item);
        token.hidden = draft.slots.includes(i);
        token.setAttribute("aria-pressed", i === selected);
      });
      dialog.querySelectorAll("[data-slot]").forEach((box, i) => {
        const v = draft.slots[i], custom = draft.names[i]?.trim();
        box.dataset.state = custom || v !== null ? "filled" : "empty";
        box.querySelector("span").textContent = custom ? "ใช้ชื่อที่คุณตั้ง" :
          v === null ? "＋ วางตัวแปร" : current.items[v].example;
      });
      find(".sw-progress").textContent = selected !== null ? `เลือกแล้ว · ${current.items[selected].example}` :
        `ระบุตัวแปรแล้ว ${count} จาก ${total} กล่อง`;
      find('[data-action="next"]').disabled = count < total;
      dialog.querySelectorAll("[data-stage]").forEach(b => {
        b.disabled = Number(b.dataset.stage) > (count < total ? 2 : draft.visited);
      });
      find('[data-action="suggest"]').hidden = count === total;
    }

    function place(slot, item) {
      if (draft.names[slot]?.trim()) {
        find(".sw-progress").textContent = "ลบชื่อที่คุณพิมพ์ในช่องนี้ก่อน หากต้องการใช้คำจากป้าย";
        find(`[data-name="${slot}"]`).focus();
        return;
      }
      if (item === null && draft.slots[slot] === null) {
        find(".sw-progress").textContent = "เลือกคำจากตัวแปรก่อนวางลงกล่อง";
        return;
      }
      draft.slots[slot] = item;
      selected = null;
      updateBoard();
      if (item !== null) find(`[data-slot="${slot}"]`).focus({ preventScroll: true });
    }

    function trends() {
      return `<h2 id="st2WorkTitle">ตัวแปรเปลี่ยนไปอย่างไรตามเวลา?</h2>
        <p>${escape(current.trend)}</p>${story()}
        <div class="sw-trends"></div>
        ${note("pattern", "จุดไหนของกราฟที่คุณกับเพื่อนเห็นตรงกัน จุดไหนยังต้องหาข้อมูล?", "ช่วงที่เส้นเปลี่ยนทิศคือ… เราจะตรวจจาก…")}`;
    }

    function annotate() {
      return `<h2 id="st2WorkTitle">ตัวแปรเหล่านี้ส่งผลต่อกันอย่างไร?</h2>
        ${story()}
        <div class="sw-practice"></div>
        <div id="st2Walk" class="sw-walk">
          <h3>ลองเล่าวงจรให้เพื่อนฟัง แล้วเทียบกับกราฟของคุณ</h3>
          ${window.RACM_ST2_TRENDS.preview(draft, labels())}
          ${answer("pattern", "ข้อสังเกตจากกราฟ")}
          ${note("walk", current.walk, "ตามลูกศรจาก… กลับมาที่… ช่วงที่ตรงกับกราฟคือ… ส่วนที่ยังอธิบายไม่ได้คือ…")}
          <small>ถ้าเรื่องกับกราฟไม่ตรงกัน ลองกลับไปแก้ตัวแปร เส้นกราฟ หรือเครื่องหมายข้างหัวลูกศร</small>
          ${note("missing", "ถ้ากล่องที่ให้มายังเล่าเรื่องได้ไม่ครบ ต้องเพิ่มตัวแปรหรือลูกศรอะไร?", "ลองเขียนชื่อและทิศของลูกศรที่อยากเพิ่ม แล้วร่างส่วนนี้ลงในใบงาน")}
        </div>`;
    }

    function mapCard(title, html) {
      return `<div class="sw-map"><div class="sw-map-title"><strong>${title}</strong>${button("zoom", "ขยายภาพ")}</div>
        <div class="sw-graph" tabindex="0" role="region" aria-label="${title}">${html}</div></div>`;
    }

    function myMap() {
      return mapCard("วงจรของคุณ", window.RACM_ST2_PRACTICE.preview(draft, kind, labels()));
    }

    function identify() {
      return `<h2 id="st2WorkTitle">เมื่อเห็นวงจรแล้ว คุณยังคิดเหมือนเดิมไหม?</h2>
        ${story()}
        <div class="sw-synthesis">
          <div>
            ${myMap()}
            ${window.RACM_ST2_TRENDS.preview(draft, labels())}
            ${answer("walk", "เมื่อเดินตามวงจร")}${answer("missing", "ส่วนที่อยากเพิ่ม")}
          </div>
          <div class="sw-infer">
            <p>สมมติฐานแรก · <strong>${escape(nameOf(draft.notes.initial))}</strong></p>
            <label class="sw-field">แม่แบบใดอธิบายสิ่งที่เกิดขึ้นได้ดี?
              <select id="st2WorkGuess">${options(draft.guess, "ยังไม่แน่ใจ")}</select>
            </label>
            ${note("evidence", "ช่วงใดของกราฟและวงจรใดสนับสนุนข้อสรุปนี้?", "เพราะเมื่อ… จึง…")}
            <label class="sw-field">ลองมองเรื่องเดิมผ่านแม่แบบอื่น
              <select data-note="lens">${options(draft.notes.lens, "เลือกอีกแม่แบบเพื่อลองตั้งคำถาม", draft.guess)}</select>
            </label>
            <div class="sw-lens" aria-live="polite"></div>
            ${note("other", current.other, "อีกแม่แบบที่อาจเกิดร่วมกันคือ… หลักฐานที่ต้องหาเพิ่มคือ…")}
            ${button("compare", "เทียบกับตัวอย่างจากป้าย", "sw-primary")}
          </div>
        </div>
        <div class="sw-feedback" tabindex="-1" hidden></div>`;
    }

    function updateLens() {
      const key = draft.notes.lens;
      const question = find(".sw-lens");
      question.hidden = !key;
      question.textContent = lenses[key] || "";
    }

    function compare() {
      updateLens();
      const feedback = find(".sw-feedback");
      feedback.hidden = !draft.revealed;
      find('[data-action="compare"]').hidden = draft.revealed;
      if (!draft.revealed) return;
      const sample = window.RACM_ST2_SVG.renderCLD(kind, {
        uid: "sw-example",
        loopNames: current.loopNames,
        loopNameEn: current.loopNamesEn,
        labels: current.items.map(item => item.example),
        labelEn: current.items.map(item => item.exampleEn)
      });
      feedback.innerHTML = `<div>
        <span class="sw-kicker">${draft.guess === kind ? "มองเห็นแม่แบบเดียวกัน" : "ลองพิจารณาอีกคำอธิบาย"}</span>
        <h3>${escape(nameOf(kind))}</h3>
        ${hypothesis(true)}
        <p>${escape(current.reason)}</p>
        <p>นี่เป็นวิธีหนึ่งในการอธิบายเหตุการณ์บนป้าย ถ้าใช้เรื่องจากพื้นที่ ลองตรวจสมมติฐานของคุณกับคนที่เกี่ยวข้อง</p>
        ${source()}
      </div>
      <div>${mapCard("วงจรตัวอย่างจากป้าย", sample)}
        ${window.RACM_ST2_PRACTICE.feedback(draft, kind)}
      </div>`;
    }

    function forecast() {
      const guide = window.RACM_ST2_REFLECTION[kind];
      return `<h2 id="st2WorkTitle">ถ้ายังทำแบบเดิมต่อไป จะเกิดอะไรขึ้น?</h2>
        ${story()}
        <div class="sw-reflect sw-section">
          <div>${window.RACM_ST2_TRENDS.preview(draft, labels())}${answer("pattern", "สิ่งที่เห็น")}${otherLens()}${answer("other", "อีกมุมที่เสนอ")}</div>
          <div class="sw-infer">
            ${note("because", guide.beliefs[0], "เราเลือกทำแบบนี้เพราะเชื่อว่า…")}
            ${note("avoid", guide.beliefs[1], "เรายังไม่เลือกอีกทางเพราะเชื่อว่า…")}
            ${note("future", current.future, "ในอีก… ถ้ายัง… ตัวแปรที่น่าจะเปลี่ยนก่อนคือ… เพราะ…", 3)}
            ${note("nextPattern", "แม่แบบใดอาจเกิดตามมา หรือวงเดิมจะยังคงอยู่?", "สิ่งที่จะช่วยแยกสองความเป็นไปได้นี้คือ…", 3)}
          </div>
        </div>`;
    }

    function actionPlan() {
      return `<h2 id="st2WorkTitle">ถ้ากลับไปที่พื้นที่ คุณจะลองเปลี่ยนอะไร?</h2>
        ${story()}
        <div class="sw-reflect sw-section">
          <div>${myMap()}${answer("future", "สิ่งที่คาดว่าจะเกิด")}${answer("observation", "สิ่งที่คุณพบ")}</div>
          <div class="sw-infer">
            ${note("goal", window.RACM_ST2_REFLECTION[kind].goal, "สิ่งที่อยากเห็นคือ… เพื่อให้เกิดขึ้น เรายอม…")}
            ${note("leverage", current.leverage, "ชวน… ลองปรับ… เพราะจะเปลี่ยนผลของ… ต่อ…")}
            ${note("test", "คุณจะรู้ได้อย่างไรว่าวิธีนี้ได้ผล หรือมีผลข้างเคียง?", "ติดตาม… หลังจาก… แล้วเทียบกับ…")}
            ${note("transfer", current.transfer, "เหตุการณ์ที่คล้ายกันคือ… สิ่งที่ต่างคือ… ฉันจะกลับไปถาม…")}
          </div>
        </div>`;
    }

    function summary() {
      return `<h2 id="st2WorkTitle">ใบงานของคุณ · ${escape(current.title)}</h2>
        ${answer("observation", "สิ่งที่พบ")}${answer("theme", "แก่นเรื่อง")}
        <div class="sw-reflect sw-section">
          <div>${window.RACM_ST2_TRENDS.preview(draft, labels())}${answer("pattern", "ข้อสังเกตจากกราฟ")}</div>
          <div>${myMap()}${answer("walk", "เดินตามวงจร")}${answer("missing", "ส่วนที่อยากเพิ่ม")}</div>
        </div>
        <p>สมมติฐานแรก · ${escape(nameOf(draft.notes.initial))}　→　หลังวิเคราะห์ · <strong>${escape(nameOf(draft.guess))}</strong></p>
        ${answer("evidence", "หลักฐาน")}
        ${otherLens()}
        ${answer("other", "หลักฐานที่ต้องตรวจเพิ่ม")}${answer("future", "สิ่งที่อาจเกิด")}${answer("nextPattern", "แม่แบบถัดไป")}
        ${answer("because", "ความเชื่อที่ทำให้เราเลือกทำ")}${answer("avoid", "ความเชื่อที่ทำให้ลังเล")}${answer("goal", "ผลที่อยากเห็นและสิ่งที่ยอมแลก")}
        ${answer("leverage", "จุดที่อยากเปลี่ยน")}${answer("test", "วิธีติดตาม")}${answer("transfer", "นำกลับไปใช้ในพื้นที่")}
        <small>ลองผลัดกันเล่าจากกราฟและวงจร แล้วให้เพื่อนชี้ลูกศรที่อยากตรวจสอบ คำตอบจะหายเมื่อรีเฟรชหรือปิดหน้าเว็บ</small>
        ${source()}`;
    }

    const steps = [
      { title: "เลือกป้าย", view: picker },
      { title: "จับใจความ", view: reflect },
      { title: "หาตัวแปร", view: match },
      { title: "วาดกราฟ", view: trends },
      { title: "เขียนวงจร", view: annotate },
      { title: "หาแม่แบบ", view: identify },
      { title: "คาดการณ์", view: forecast },
      { title: "วางแผน", view: actionPlan }
    ];

    function render() {
      selected = null;
      dragged = null;
      const stage = draft?.stage || 0;
      const review = draft?.review;
      const next = review ? button("study", "เปิดสไลด์แม่แบบ ›", "sw-primary")
        : button("next", stage === 7 ? "รวมคำตอบ" : `${steps[stage + 1].title} ›`, "sw-primary");
      dialog.innerHTML = `<header>
          ${stage ? button("pick", "‹ เปลี่ยนป้าย") : '<span class="sw-kicker">ST2 · ฝึกคิดจากภาคสนาม</span>'}
          ${stage ? `<span class="sw-step">${review ? "รวมคำตอบ" : `ขั้น ${stage} / 7 · ${steps[stage].title}`}</span>` : ""}
          <button type="button" data-action="close" aria-label="ปิดกิจกรรม">×</button>
        </header>
        ${stage ? `<nav class="sw-nav" aria-label="ขั้นตอนฝึกคิด">${steps.slice(1).map((s,i) =>
          `<button type="button" data-stage="${i+1}" ${i+1 === stage && !review ? 'aria-current="step"' : ""}
          ${i+1 > draft.visited ? "disabled" : ""} aria-label="ขั้น ${i+1} ${s.title}"><b>${i+1}</b><span>${s.title}</span></button>`).join("")}</nav>` : ""}
        <div class="sw-body">${review ? summary() : steps[stage].view()}</div>
        ${stage ? `<footer>${button("back", stage === 1 ? "‹ เลือกป้าย" : "‹ ย้อนกลับ")}${button("reset", "เริ่มใหม่")}<span></span>${next}</footer>` : ""}`;
      if (!review) {
        if (stage === 2) updateBoard();
        if (stage === 3) window.RACM_ST2_TRENDS.mount(find(".sw-trends"), draft, labels(), current.series);
        if (stage === 4) window.RACM_ST2_PRACTICE.mount(find(".sw-practice"), draft, kind, labels());
        if (stage === 5) compare();
      }
      const heading = find("#st2WorkTitle");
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
      if (!target || target.closest(".sw-practice, .sw-trends")) return;
      if (target.dataset.stage) {
        draft.stage = Number(target.dataset.stage);
        draft.review = false;
        return render();
      }
      const { action, kind: chosen, item, slot } = target.dataset;
      if (chosen) return choose(chosen);
      if (item !== undefined) {
        selected = selected === Number(item) ? null : Number(item);
        return updateBoard();
      }
      if (slot !== undefined) return place(Number(slot), selected);
      switch (action) {
        case "close": return dialog.close();
        case "writer":
          dialog.close();
          return window.RACM_ST2_WRITER.open(modal);
        case "voices": asTable = !asTable; break;
        case "pick": draft = null; break;
        case "random": return choose(kinds[Math.floor(Math.random() * kinds.length)]);
        case "reset":
          if (!window.confirm("เริ่มป้ายนี้ใหม่และลบคำตอบของป้ายนี้ทั้งหมดหรือไม่?")) return;
          drafts.delete(kind);
          return choose(kind);
        case "back":
          if (draft.review) draft.review = false;
          else if (draft.stage === 1) draft = null;
          else draft.stage--;
          break;
        case "next":
          if (draft.stage === 7) draft.review = true;
          else draft.stage++;
          draft.visited = Math.max(draft.stage, draft.visited);
          break;
        case "suggest": {
          const empty = draft.order.filter(i => draft.slots[i] === null && !draft.names[i]?.trim());
          const free = current.items.map((_, i) => i).filter(i => !draft.slots.includes(i));
          // Give each blank its original example if still available. Preserve all student entries.
          for (const i of empty) {
            if (free.includes(i)) draft.slots[i] = free.splice(free.indexOf(i), 1)[0];
          }
          for (const i of empty) if (draft.slots[i] === null) draft.slots[i] = free.shift();
          selected = null;
          return updateBoard();
        }
        case "compare":
          draft.revealed = true;
          compare();
          find(".sw-feedback").focus();
          find(".sw-feedback").scrollIntoView({ block: "nearest" });
          return;
        case "zoom":
          target.textContent = target.closest(".sw-map").querySelector(".sw-graph").classList.toggle("is-large") ? "ย่อภาพ" : "ขยายภาพ";
          return;
        case "book": {
          const slide = window.RACM_ST2_DATA.SLIDES.find(s=>s.patternKind===kind);
          dialog.close();
          return window.RACM_ST2_DECK.goToId(slide.id);
        }
        case "study": dialog.close(); return onStudy(kind);
        default: return;
      }
      render();
    });

    dialog.addEventListener("input", ({ target }) => {
      if (target.closest(".sw-practice, .sw-trends")) return;
      if (target.dataset.note) draft.notes[target.dataset.note] = target.value;
      if (target.dataset.note === "lens") updateLens();
      if (target.dataset.name !== undefined) {
        const i = Number(target.dataset.name);
        draft.names[i] = target.value;
        if (target.value.trim()) draft.slots[i] = null;
        updateBoard();
      }
      if (target.id === "st2WorkGuess") {
        draft.guess = target.value;
        if (draft.notes.lens === draft.guess) draft.notes.lens = "";
        find('[data-note="lens"]').innerHTML = options(draft.notes.lens, "เลือกอีกแม่แบบเพื่อลองตั้งคำถาม", draft.guess);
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

  window.RACM_ST2_WORKSHOP = { open, voiceTable };
})();
