/* Personal CLD draft. The worked solution is consulted only when comparing. */
(function () {
  "use strict";
  const svg = window.RACM_ST2_SVG;
  const escape = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function empty({ edges, loops }) {
    return {
      index: 0, signs: edges.map(() => null), delays: edges.map(() => false),
      loops: loops.map(() => null), loopNames: loops.map(() => "")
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

  // Keep the full student names readable even if an SVG label is abbreviated.
  function namedLoops(graph, answers) {
    const rows = graph.loops.map((loop, i) => {
      const name = answers.loopNames?.[i]?.trim();
      if (!name) return "";
      return `<div><dt>วงที่ ${i + 1} · ${escape(answers.loops[i] || "?")}</dt>
        <dd>${escape(name)} <small>${directionOf(loop)}</small></dd></div>`;
    }).join("");
    return rows ? `<dl class="sw-cld-names" aria-label="ชื่อวงจรของคุณ">${rows}</dl>` : "";
  }

  function draw(kind, labels, answers, highlight = []) {
    const description = svg.graphs[kind].edges.map(({from, to}, i) => {
      const sign = answers.signs[i];
      const direction = sign === "+" ? "ทิศเดียวกัน" : sign === "−" ? "สวนทางกัน" : "ยังไม่ระบุทิศ";
      return `${labels[from]} ไปยัง ${labels[to]} ${direction}${answers.delays[i] ? " มีผลล่าช้า" : ""}`;
    });
    return svg.renderCLD(kind, { labels, annotations: answers, highlight, description: description.join(" · ") });
  }

  function preview(draft, kind, labels) {
    const graph = svg.graphs[kind];
    const answers = draft.cld || empty(graph);
    return `<div class="sw-cld-view">${draw(kind, labels, answers)}</div>${namedLoops(graph, answers)}`;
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

  function mount(container, draft, kind, labels) {
    const graph = svg.graphs[kind], {edges, loops} = graph;
    const answers = draft.cld || (draft.cld = empty(graph));
    answers.loopNames ??= loops.map(() => "");
    const total = edges.length + loops.length;
    const names = labels.map(escape);
    const editor = document.createElement("div");
    editor.className = "sw-cld-editor";
    editor.innerHTML = `<div class="sw-cld-map">
        <div class="sw-cld-caption"><span>เส้นสีน้ำเงินคือส่วนที่กำลังพิจารณา</span>
          <button type="button" data-cld-zoom aria-pressed="false">ขยายภาพ</button></div>
        <div class="sw-cld-view" tabindex="0" role="region" aria-label="แผนภาพของคุณ"></div>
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
    const options = (a, first, b, second) =>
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
      view.innerHTML = draw(kind, labels, answers, highlight);
      find(".sw-cld-key").innerHTML = namedLoops(graph, answers);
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
      prev.disabled = !index;
      next.textContent = index === total - 1 ? "เทียบกับกราฟ ↓" :
        !choices[index] ? "ข้ามไปก่อน ›" : index === edges.length - 1 ? "เริ่มไล่วงจร ›" :
        isLink() ? "ลูกศรถัดไป ›" : "วงจรถัดไป ›";
      center();
    }

    function show(index) {
      answers.index = index;
      const prompt = find(".sw-cld-prompt");
      if (isLink()) {
        const {from, to} = edges[index];
        prompt.innerHTML = `<p>เมื่อปัจจัยอื่นคงที่ ถ้า <strong>${names[from]}</strong> เพิ่มขึ้น
          <strong>${names[to]}</strong> จะเปลี่ยนอย่างไร?</p>
          ${options("+","เพิ่มขึ้น","−","ลดลง")}
          <label><input type="checkbox" data-cld-delay ${answers.delays[index] ? "checked" : ""}>
            <span><b>||</b> ต้องรอจึงเห็นผลของลูกศรนี้</span></label>`;
      } else {
        const loop = loops[loopIndex()];
        const path = routeEdges(graph, loop).map(i =>
          `${names[edges[i].from]} <b>(${escape(answers.signs[i] || "?")}) →</b>`).join(" ");
        prompt.innerHTML = `<div class="sw-cld-route">${path} ${names[loop.route[0]]}</div>
          <p>ไล่ลูกศร${directionOf(loop)}จนครบวง ผลที่ย้อนกลับมาเสริมหรือต้านการเปลี่ยนแปลงแรก?</p>
          ${options("R","เสริมแรง","B","ปรับสมดุล")}
          <label class="sw-field">คุณจะตั้งชื่อวงที่ ${loopIndex() + 1} ว่าอะไร?
            <input type="text" data-cld-name maxlength="64" autocomplete="off"
              placeholder="ตั้งชื่อสั้น ๆ ให้เห็นว่าอะไรเกิดซ้ำ" value="${escape(answers.loopNames[loopIndex()])}">
          </label>
          <small>ลูกศรวงกลมบอกทิศทางที่ไล่อ่าน ส่วน R/B ดูจากผลที่ย้อนกลับมา</small>`;
      }
      update();
    }

    function keepControlsVisible() {
      find(".sw-cld-card").scrollIntoView({block:"nearest"});
    }

    function advance(delta) {
      const target = answers.index + delta;
      if (target < 0) return;
      if (target < total) {
        show(target);
        keepControlsVisible();
        if (prev.disabled && document.activeElement === document.body) next.focus({preventScroll:true});
        return;
      }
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
      if (!e.target.matches("[data-cld-name]")) return;
      answers.loopNames[loopIndex()] = e.target.value;
      record(false);
    });
    editor.addEventListener("change", e => {
      if (e.target === select) show(Number(select.value));
      if (e.target.matches("[data-cld-delay]")) {
        answers.delays[answers.index] = e.target.checked;
        record();
      }
    });
    editor.addEventListener("keydown", e => {
      if (e.target === select || e.target === view || e.target.matches("[data-cld-name]") || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      advance(e.key === "ArrowRight" ? 1 : -1);
      if (!editor.contains(document.activeElement) && !document.activeElement.closest("#st2Walk")) next.focus({preventScroll:true});
    });
    show(answers.index);
  }

  window.RACM_ST2_PRACTICE = { mount, preview, feedback, progress };
})();
