/* Personal CLD draft. The worked solution is consulted only when comparing. */
(function () {
  "use strict";
  const svg = window.RACM_ST2_SVG;
  const escape = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function empty({ edges, loops }) {
    return {
      index: 0, signs: edges.map(() => null), delays: edges.map(() => false),
      loops: loops.map(() => null), loopNames: loops.map(() => ""),
      reasons: Array(edges.length + loops.length).fill("")
    };
  }

  function progress(draft, kind) {
    const { edges, loops } = svg.graphs[kind];
    const answers = draft.cld;
    const done = answers ? answers.signs.filter(Boolean).length + answers.loops.filter(Boolean).length : 0;
    return { done, total: edges.length + loops.length };
  }

  function routeEdges(graph, loop) {
    return loop.route.map((from, i, route) =>
      graph.edges.findIndex(e => e.from === from && e.to === route[(i + 1) % route.length]));
  }

  const directionOf = loop => loop.clockwise ? "ตามเข็มนาฬิกา" : "ทวนเข็มนาฬิกา";
  const reasonLabel = text => text.trim() ? "ทบทวนเหตุผลที่เขียนไว้" : "จดเหตุผลของคุณ (ถ้ามี)";

  // Keep the full student names readable even if an SVG label is abbreviated.
  function namedLoops(graph, answers, loopLimit) {
    const rows = graph.loops.slice(0, loopLimit).map((loop, i) => {
      const name = answers.loopNames?.[i]?.trim();
      if (!name) return "";
      return `<div><dt>วงที่ ${i + 1} · ${escape(answers.loops[i] || "?")}</dt>
        <dd>${escape(name)} <small>${directionOf(loop)}</small></dd></div>`;
    }).join("");
    return rows ? `<dl class="sw-cld-names" aria-label="ชื่อวงจรของคุณ">${rows}</dl>` : "";
  }

  function draw(kind, labels, answers, highlight = [], limits = {}) {
    const description = svg.graphs[kind].edges.slice(0, limits.edgeLimit).map(({from, to}, i) => {
      const sign = answers.signs[i];
      const direction = sign === "+" ? "ทิศเดียวกัน" : sign === "−" ? "สวนทางกัน" : "ยังไม่ระบุทิศ";
      return `${labels[from]} ไปยัง ${labels[to]} ${direction}${answers.delays[i] ? " มีผลล่าช้า" : ""}`;
    });
    return svg.renderCLD(kind, { labels, annotations: answers, highlight, ...limits, description: description.join(" · ") });
  }

  function questionAt(kind, index) {
    const guide = window.RACM_ST2_REFLECTION?.[kind];
    const count = svg.graphs[kind].edges.length;
    return index < count
      ? guide?.edges?.[index] || "อะไรทำให้คุณคิดว่าสองตัวแปรนี้ส่งผลต่อกัน? จะตรวจจากอะไรในพื้นที่?"
      : guide?.loops?.[index - count] || "เมื่อไล่จนครบวง การตัดสินใจของเรามีส่วนทำให้ผลที่ตามมาต่างจากที่ตั้งใจอย่างไร?";
  }

  function reasonNotes(kind, labels, answers) {
    const {edges} = svg.graphs[kind];
    const notes = [];
    answers.reasons?.forEach((reason, i) => {
      if (!reason?.trim()) return;
      const link = edges[i], j = i - edges.length;
      const title = link
        ? `ลูกศรที่ ${i + 1} · ${labels[link.from]} (${answers.signs[i] || "?"}) → ${labels[link.to]}${answers.delays[i] ? " ||" : ""}`
        : `วงที่ ${j + 1} · ${answers.loops[j] || "?"} ${answers.loopNames?.[j]?.trim() || ""}`;
      notes.push(`<div><dt><strong>${escape(title)}</strong>${escape(questionAt(kind, i))}</dt>
        <dd>${escape(reason.trim())}</dd></div>`);
    });
    return notes.length ? `<details class="sw-cld-reasons">
      <summary>ทบทวนเหตุผลที่บันทึกไว้ ${notes.length} ข้อ</summary>
      <dl>${notes.join("")}</dl></details>` : "";
  }

  // This check uses only the signs the student chose, including for a new field story.
  function loopHint(graph, answers, i) {
    const choice = answers.loops[i];
    if (!choice) return "ลูกศรวงกลมบอกทิศทางที่ไล่อ่าน ส่วน R/B ดูจากผลที่ย้อนกลับมา";
    const signs = routeEdges(graph, graph.loops[i]).map(k => answers.signs[k]);
    if (signs.some(sign => !sign)) return "วงนี้ยังมีเครื่องหมาย ? ลองเติมให้ครบแล้วกลับมานับเครื่องหมายลบอีกครั้ง";
    const count = signs.filter(sign => sign === "−").length;
    const type = count % 2 ? "B" : "R";
    const why = `ตามที่คุณเขียน วงนี้มีเครื่องหมายลบ ${count} เส้น (จำนวน${count % 2 ? "คี่" : "คู่"}) จึงเป็นวง ${type}`;
    return type === choice ? `${why} ตรงกับที่คุณเลือก` :
      `${why} คุณเลือก ${choice} ลองทวนเครื่องหมายกับผลที่ย้อนกลับมาอีกครั้ง`;
  }

  function preview(draft, kind, labels) {
    const graph = svg.graphs[kind];
    const answers = draft.cld || empty(graph);
    return `<div class="sw-cld-view">${draw(kind, labels, answers)}</div>
      ${namedLoops(graph, answers)}${reasonNotes(kind, labels, answers)}`;
  }

  function feedback(draft, kind) {
    const graph = svg.graphs[kind];
    const example = window.RACM_ST2_CASES[kind].items.map(item => escape(item.example));
    const answers = draft.cld || empty(graph);
    const differences = [];
    const compare = (mine, reference) => `คุณเลือก <b>${escape(mine || "?")}</b> · ตัวอย่างใช้ <b>${reference}</b>`;

    graph.edges.forEach(({from, to, sign, delay}, i) => {
      const points = [];
      if (answers.signs[i] !== sign) points.push(compare(answers.signs[i], sign));
      if (answers.delays[i] !== delay) {
        points.push(delay ? "ตัวอย่างใส่ || เพราะต้องรอจึงจะเห็นผล" : "คุณใส่ || ไว้ที่เส้นนี้ ตัวอย่างไม่ได้ใส่");
      }
      if (points.length) differences.push(`<li><strong>${example[from]} → ${example[to]}</strong> · ${points.join(" · ")}</li>`);
    });
    graph.loops.forEach(({id, negatives, route}, i) => {
      if (answers.loops[i] === id[0]) return;
      const path = [...route, route[0]].map(n => example[n]).join(" → ");
      differences.push(`<li><strong>วงที่ ${i+1}</strong> · ${path}<br>${compare(answers.loops[i], id)} (มีลบ ${negatives} เส้น)</li>`);
    });
    if (!differences.length) {
      return "<p>เครื่องหมาย จุดล่าช้า และชนิดวงจรตรงกับตัวอย่าง ลองอธิบายให้เพื่อนฟังว่ากราฟช่วงไหนสนับสนุนข้อสรุปนี้</p>";
    }
    return `<details class="sw-cld-feedback"><summary>เทียบกับแผนภาพตัวอย่าง · ชวนทบทวน ${differences.length} จุด</summary>
      <p>ชื่อด้านล่างอ้างอิงตัวแปรจากป้าย หากเรื่องในพื้นที่ต่างออกไป มีข้อมูลอะไรสนับสนุนสิ่งที่คุณเลือก?</p>
      <ul>${differences.join("")}</ul></details>`;
  }

  function mount(container, draft, kind, labels, options = {}) {
    const graph = svg.graphs[kind], {edges, loops} = graph;
    const answers = draft.cld || (draft.cld = empty(graph));
    answers.loopNames ??= loops.map(() => "");
    const total = edges.length + loops.length;
    answers.reasons ??= Array(total).fill("");
    const names = labels.map(escape);
    const editor = document.createElement("div");
    editor.className = "sw-cld-editor";
    editor.innerHTML = `<div class="sw-cld-map">
        <div class="sw-cld-caption"><span>เส้นสีน้ำเงินคือส่วนที่กำลังพิจารณา</span>
          <button type="button" data-cld-zoom aria-pressed="false">ขยายภาพ</button></div>
        <div class="sw-cld-view" tabindex="0" role="region" aria-label="แผนภาพของคุณ"></div>
        <div class="sw-cld-reflection" aria-live="polite"></div>
      </div>
      <div class="sw-cld-card">
        <div class="sw-cld-status">
          <select aria-label="เลือกลูกศรหรือวงจร"></select><span role="status"></span>
        </div>
        <div class="sw-cld-prompt" aria-live="polite"></div>
        <div class="sw-cld-nav">
          <button type="button" data-cld-prev>‹ ย้อน</button>
          <button type="button" data-cld-next></button>
        </div>
      </div>
      <div class="sw-cld-key"></div>`;
    container.replaceChildren(editor);
    const find = selector => editor.querySelector(selector);
    const view = find(".sw-cld-view");
    const select = find("select");
    const prev = find("[data-cld-prev]"), next = find("[data-cld-next]");
    const loopIndex = () => answers.index - edges.length;
    const isLink = () => answers.index < edges.length;
    const choiceButtons = (a, first, b, second) =>
      `<div class="sw-cld-options">${[[a,first], [b,second]].map(([key, label]) =>
        `<button type="button" data-cld-set="${key}"><b>${key}</b> ${label}</button>`).join("")}</div>`;

    function center() {
      const focus = view.querySelector(".st2-loop.is-focused") || view.querySelector(".is-focused");
      if (!focus || view.scrollWidth <= view.clientWidth) return;
      const rect = focus.getBoundingClientRect();
      view.scrollLeft += rect.left + rect.width / 2 - view.getBoundingClientRect().left - view.clientWidth / 2;
    }

    function update() {
      const {index, signs, delays} = answers;
      const highlight = isLink() ? [index] : routeEdges(graph, loops[loopIndex()]);
      const limits = options.progressive ? {
        edgeLimit: Math.min(edges.length, index + 1),
        loopLimit: Math.max(0, index - edges.length + 1)
      } : {};
      view.innerHTML = draw(kind, labels, answers, highlight, limits);
      find(".sw-cld-key").innerHTML = namedLoops(graph, answers, limits.loopLimit);
      if (!isLink()) find(".sw-cld-hint").textContent = loopHint(graph, answers, loopIndex());
      view.querySelectorAll(".st2-link, .st2-loop").forEach((node, i) => {
        node.dataset.cldPick = i;
        if (i === index || highlight.includes(i)) node.classList.add("is-focused");
      });
      const choices = [...signs, ...answers.loops];
      select.innerHTML = choices.map((choice,i) => {
        const title = i < edges.length ? `ลูกศร ${i+1}/${edges.length}` : `วงจร ${i-edges.length+1}/${loops.length}`;
        return `<option value="${i}">${title}　${escape(choice || "?")}${delays[i] ? " ||" : ""}</option>`;
      }).join("");
      select.value = String(index);
      find("[role=status]").textContent = `เติมแล้ว ${progress(draft,kind).done}/${total}`;
      editor.querySelectorAll("[data-cld-set]").forEach(btn =>
        btn.setAttribute("aria-pressed", choices[index] === btn.dataset.cldSet));
      prev.disabled = !index && !options.onBack;
      next.textContent = index === total - 1 ? (options.onFinish ? "ทบทวนความเชื่อ ›" : "เทียบกับกราฟ ↓") :
        !choices[index] ? "ข้ามไปก่อน ›" : index === edges.length - 1 ? "เริ่มไล่วงจร ›" :
        isLink() ? "ลูกศรถัดไป ›" : "วงจรถัดไป ›";
      center();
    }

    function show(index) {
      if (!Number.isInteger(index) || index < 0 || index >= total) return;
      answers.index = index;
      const reason = answers.reasons[index] || "";
      const step = isLink() ? `ลูกศรที่ ${index + 1}` : `วงที่ ${loopIndex() + 1}`;
      find(".sw-cld-reflection").innerHTML = `<strong>ชวนคิด · ${step}</strong>
        <div>${escape(questionAt(kind, index))}</div>
        <details><summary>${reasonLabel(reason)}</summary>
          <label class="sw-field">เหตุผลของคุณสำหรับ${step}
            <textarea rows="2" maxlength="500" data-cld-reason autocomplete="off"
              placeholder="ฉันคิดว่า… เพราะ… สิ่งที่อยากตรวจสอบคือ…">${escape(reason)}</textarea>
          </label>
        </details>`;
      const prompt = find(".sw-cld-prompt");
      if (isLink()) {
        const {from, to} = edges[index];
        prompt.innerHTML = `<p>เมื่อปัจจัยอื่นคงที่ ถ้า <strong>${names[from]}</strong> เพิ่มขึ้น
          <strong>${names[to]}</strong> จะเปลี่ยนอย่างไร?</p>
          ${choiceButtons("+","เพิ่มขึ้น","−","ลดลง")}
          <label><input type="checkbox" data-cld-delay ${answers.delays[index] ? "checked" : ""}>
            <span><b>||</b> ต้องรอจึงเห็นผลของลูกศรนี้</span></label>`;
      } else {
        const loop = loops[loopIndex()];
        const path = routeEdges(graph, loop).map(i =>
          `${names[edges[i].from]} <b>(${escape(answers.signs[i] || "?")}) →</b>`).join(" ");
        prompt.innerHTML = `<div class="sw-cld-route">${path} ${names[loop.route[0]]}</div>
          <p>ไล่ลูกศร${directionOf(loop)}จนครบวง ผลที่ย้อนกลับมาเสริมหรือต้านการเปลี่ยนแปลงแรก?</p>
          ${choiceButtons("R","เสริมแรง","B","ปรับสมดุล")}
          <label class="sw-field">คุณจะตั้งชื่อวงที่ ${loopIndex() + 1} ว่าอะไร?
            <input type="text" data-cld-name maxlength="64" autocomplete="off"
              placeholder="ตั้งชื่อสั้น ๆ ให้เห็นว่าอะไรเกิดซ้ำ" value="${escape(answers.loopNames[loopIndex()])}">
          </label>
          <small class="sw-cld-hint"></small>`;
      }
      update();
      options.onMove?.(index);
    }

    function keepControlsVisible() {
      find(".sw-cld-card").scrollIntoView({block:"nearest"});
    }

    function advance(delta = 1) {
      const target = answers.index + delta;
      if (target < 0) return options.onBack?.();
      if (target < total) {
        show(target);
        find(".sw-cld-reflection").scrollIntoView({block:"nearest"});
        keepControlsVisible();
        if (prev.disabled && document.activeElement === document.body) next.focus({preventScroll:true});
        return;
      }
      if (options.onFinish) return options.onFinish();
      const walk = document.getElementById("st2Walk");
      if (walk) {
        const field = walk.querySelector("textarea") || walk;
        walk.scrollIntoView({block:"nearest"});
        field.scrollIntoView({block:"nearest"});
        field.focus({preventScroll:true});
      }
    }

    function record(keepVisible = true) {
      update();
      if (keepVisible) keepControlsVisible();
      container.dispatchEvent(new CustomEvent("st2cldchange", {bubbles:true}));
    }

    editor.addEventListener("click", e => {
      const control = e.target.closest("button, [data-cld-pick]");
      if (!control) return;
      e.stopPropagation();
      const data = control.dataset;
      if (control === prev) return advance(-1);
      if (control === next) return advance(1);
      if (data.cldPick != null) return show(Number(data.cldPick));
      if (data.cldZoom != null) {
        const zoom = view.classList.toggle("is-large");
        control.setAttribute("aria-pressed", zoom);
        control.textContent = zoom ? "ย่อภาพ" : "ขยายภาพ";
        center();
      }
      if (data.cldSet) {
        const list = isLink() ? answers.signs : answers.loops;
        const i = isLink() ? answers.index : loopIndex();
        list[i] = list[i] === data.cldSet ? null : data.cldSet;
        record();
      }
    });
    editor.addEventListener("input", e => {
      if (e.target.matches("[data-cld-reason]")) {
        answers.reasons[answers.index] = e.target.value;
        container.dispatchEvent(new CustomEvent("st2cldchange", {bubbles:true}));
        return;
      }
      if (!e.target.matches("[data-cld-name]")) return;
      answers.loopNames[loopIndex()] = e.target.value;
      record(false);
    });
    editor.addEventListener("change", e => {
      if (e.target === select) show(Number(select.value));
      if (e.target.matches("[data-cld-reason]")) {
        find(".sw-cld-reflection summary").textContent = reasonLabel(e.target.value);
      }
      if (e.target.matches("[data-cld-delay]")) {
        answers.delays[answers.index] = e.target.checked;
        record();
      }
    });
    editor.addEventListener("keydown", e => {
      if (e.target === select || e.target === view || e.target.matches("[data-cld-name], [data-cld-reason]") || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      advance(e.key === "ArrowRight" ? 1 : -1);
      if (!editor.contains(document.activeElement) && !document.activeElement.closest("#st2Walk")) next.focus({preventScroll:true});
    });
    show(answers.index ?? 0);
    return { show, advance };
  }

  window.RACM_ST2_PRACTICE = { mount, preview, feedback, progress };
})();
