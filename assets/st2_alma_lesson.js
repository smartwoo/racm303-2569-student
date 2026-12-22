/* Show just the opening vaccine story, then introduce the diagram. */
(function (root) {
  "use strict";
  const { scenes, videoUrl, render, source, overview, debrief } = root.RACM_ST2_ALMA;
  const bilingual = (thai, en) => thai.replace(/\n/g, " ") + (en ? " (" + en.replace(/\n/g, " ") + ")" : "");
  const credit = "© The University of Melbourne · Nossal Institute for Global Health ร่วมกับ UNICEF · ใช้เพื่อการศึกษา";
  const action = (id, label, primary = false, disabled = false) =>
    `<button type="button" class="sw-button${primary ? " sw-primary" : ""}" data-alma="${id}"${disabled ? " disabled" : ""}>${label}</button>`;
  const prompt = '<span class="alma-tip">คลิกขวาทีละขั้น · Space · ← / →</span>';
  let watched = false, index = 0, step = 0, position = 0;
  function open(parent, options) {
    if (parent.querySelector("dialog[open]")) return;
    if (!options.resume) {
      watched = false;
      index = step = position = 0;
    }
    const dialog = document.createElement("dialog");
    dialog.className = "st2-workshop st2-alma";
    dialog.setAttribute("aria-labelledby", "almaTitle");
    parent.append(dialog);
    const find = s => dialog.querySelector(s);
    const handout = `<a href="exports/pdf/RACM303_2569_ST2_Alma.pdf?v=${options.version}" target="_blank" rel="noopener">PDF</a> <a href="exports/pptx/RACM303_2569_ST2_Alma.pptx?v=${options.version}" download>PowerPoint</a>`;

    function page(title, stage, content, nav, backLabel = "") {
      dialog.classList.remove("alma-zoom");
      const oldVideo = find("video");
      if (oldVideo) oldVideo.pause();
      dialog.innerHTML = `<header>
        ${backLabel ? `<button type="button" data-alma="back" class="alma-back"
          aria-label="${backLabel}" title="${backLabel} (←)" aria-keyshortcuts="ArrowLeft PageUp">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
          <span>ย้อนกลับ</span>
        </button>` : ""}
        <div class="sw-kicker">ALMA &nbsp; / &nbsp; ${stage}</div>
        ${watched ? handout : ""}
        <button type="button" data-action="close" data-alma="close" aria-label="ปิดกิจกรรม Alma">×</button>
      </header>
      <div class="sw-body">
        <h2 id="almaTitle" tabindex="-1">${title}</h2>
        ${content}
      </div>
      <footer>${nav}</footer>`;
      find("h2").focus({ preventScroll: true });
    }

    function film(startPlaying, origin = "deck") {
      const review = origin === "scene";
      const scene = scenes[index];
      const [minutes, seconds] = scene.time.split(":").map(Number);
      const from = review ? Math.max(0, minutes * 60 + seconds - 9) : position;
      page(review ? scene.title : "Alma กับโครงการวัคซีนฟรี", review ? "ย้อนดูฉาก " + scene.time : '01 &nbsp; ช่วง <span class="alma-range">00:00–02:20</span>',
        `${review ? "" : "<p>ลองสังเกตว่าผลลัพธ์ใดทำให้ Alma แปลกใจ เก็บคำอธิบายไว้คุยกันหลังจบคลิป</p>"}
        <video playsinline controls preload="metadata" poster="assets/alma/poster.webp" aria-label="Alma ช่วงต้นถึง 02:20 พร้อมคำบรรยายไทยและอังกฤษ" src="assets/alma/alma-intro.mp4"></video>
        <p class="alma-error" role="alert" hidden>เครื่องนี้เล่นวิดีโอไม่ได้ ลองเปิดต้นฉบับจาก Drive แล้วกลับมาที่นี่เมื่อถึง 02:20</p>
        <small>${credit}</small>`,
        `<a href="${videoUrl}" target="_blank" rel="noopener">ต้นฉบับบน Drive</a>
        <span class="alma-tip">${review ? "คลิกขวาเพื่อกลับไปดูแผนภาพ" : "คลิกขวาเพื่อไปสไลด์ถัดไป"}</span>${review ?
          action("return", "กลับไปดูแผนภาพ", true) : watched ?
          action("return", "ทบทวนฉากคู่ CLD", true) :
          action("external", "ดูถึง 02:20 แล้ว") }${action("play", "เล่นคลิป", true)}`,
        review ? "ย้อนกลับไปยังแผนภาพเดิม" : origin === "replay" ? "ย้อนกลับไปยังหน้าหลังชมคลิป" : "ย้อนกลับไปยังสไลด์พื้นฐาน CLD");
      const video = find("video");
      video.dataset.origin = origin;
      if (from) video.currentTime = from;
      video.addEventListener("playing", () => {
        if (video.isConnected) find('[data-alma="play"]').hidden = true;
      }, {once:true});
      video.addEventListener("error", () => {
        if (!video.isConnected) return;
        find(".alma-error").hidden = false;
        find('[data-alma="play"]').hidden = true;
      });
      video.addEventListener("timeupdate", () => {
        if (video.isConnected && !review && !video.ended) position = video.currentTime;
      });
      video.addEventListener("ended", () => finishFilm(video));
      // Autoplay with sound is allowed only from a direct user gesture.
      if (startPlaying) video.play().catch(() => video.focus());
    }

    function finishFilm(video) {
      if (!dialog.open || !video.isConnected) return;
      if (video.dataset.origin === "scene") pair();
      else bridge();
    }

    function bridge() {
      watched = true;
      position = 0;
      index = step = 0;
      page("จากเรื่องของ Alma สู่แผนภาพ", "02 &nbsp; หลังชม · 02:20",
        `<div class="alma-bridge">
          <img src="assets/alma/health-systems.webp" width="1280" height="720" alt="ภาพท้ายเรื่องที่ Alma พบว่าระบบสุขภาพมีความสัมพันธ์ซับซ้อน">
          <p>ปรากฏการณ์ที่เห็นในเรื่องของ Alma สามารถนำมาเขียนเป็น<strong>แผนภาพวงจรเหตุและผล</strong> (Causal Loop Diagram หรือ CLD) ได้</p>
        </div>
        <small>${credit}</small>`,
        action("replay", "↺ ดูอีกครั้ง") + prompt + action("advance", "เริ่มตั้งคำถาม →", true));
    }

    function recall() {
      page("แจกวัคซีนฟรีแล้วเกิดอะไรขึ้นบ้าง?", "02 &nbsp; ทบทวนหลังชม",
        `<p>จับคู่กับเพื่อน เลือกหนึ่งเหตุการณ์จากโครงการวัคซีนของ Alma แยกสิ่งที่เห็นจากคำอธิบายที่เราตั้งขึ้น</p>
        <div class="alma-recall">
          <div><b>01 &nbsp; ตัวแปร</b><p>อะไรเพิ่มหรือลดได้ ถ้าต้องวัด จะนับอะไรต่อวันหรือต่อเดือน?</p></div>
          <div><b>02 &nbsp; ลูกศร</b><p>เมื่อปัจจัยอื่นคงเดิม ถ้าต้นทางเพิ่ม ปลายทางจะสูงขึ้น (+) หรือต่ำลง (−) กว่าที่ควรจะเป็น?</p></div>
          <div><b>03 &nbsp; วงจร</b><p>ผลย้อนถึงตัวแรกหรือยัง? ถ้าย้อนถึงแล้ว การเปลี่ยนแปลงเดิมถูกขยาย (R) หรือถูกถ่วง (B)?</p></div>
        </div>
        <p>ลองวาดเองก่อนดูคำอธิบาย คลิกขวาครั้งแรกเพื่อดูลูกศร ลองทายว่าปลายทางจะเปลี่ยนอย่างไร แล้วคลิกอีกครั้งเพื่อดูเครื่องหมาย</p>
        <small>${source}</small>`,
        action("back", "← ย้อน") + prompt + action("advance", "เปิดภาพแรก →", true));
    }

    function pair() {
      const s = scenes[index];
      const n = index + 1;
      const choices = scenes.map((scene, i) =>
        `<option value="${i}"${i === index ? " selected" : ""}>${i + 1} · ${scene.time} &nbsp; ${scene.title}</option>`).join("");
      page(s.title, `03 &nbsp; ภาพที่ ${n} / ${scenes.length}`,
        `<div class="alma-pair">
          <section>
            <div class="alma-label"><strong>ภาพจากคลิป · ${s.time}</strong>${action("review", "↺ ดูช่วงนี้")}</div>
            <img src="${s.image}" width="1280" height="720" alt="${s.observed}">
            <p>${s.observed}</p>
            <div class="alma-question"><b>ลองวาดก่อนเปิดดู</b><p>${s.ask}</p></div>
          </section>
          <section class="alma-explain" aria-label="แผนภาพจากกรณีศึกษา">
            <div class="alma-label"><strong>ลองเขียน CLD</strong>${action("zoom","ขยายภาพ")}</div>
            <div class="alma-board"></div>
            <div class="alma-build"></div>
            <div class="alma-reading" aria-live="polite"></div>
          </section>
        </div><small>${credit}<br>${source}</small>`,
        action("back", "← ย้อน") + `<select aria-label="เลือกภาพในบทเรียน">${choices}</select>` +
        prompt + action("advance", "ถัดไป →", true));
      draw();
    }

    function draw() {
      const s = scenes[index], max = s.steps.length;
      const now = s.steps[step - 1], done = step === max;
      const text = i => s.labels[i].replace("\n", " ");
      const link = now?.edge || now?.polarity;
      const next = s.steps[step];
      const hint = done && s.shortcut ? "ตัดลูกศรลัดออก · กลไกยังไม่ครบ"
        : link ? `${text(link.from)} → ${now.polarity ? "(" + link.sign + ") " : ""}${text(link.to)}`
        : now?.loop ? "ลองตั้งชื่อวงจรนี้"
        : now?.loopName ? "ชื่อวงจร"
        : now?.node ? "ตัวแปร · " + bilingual(now.node.label, now.node.en) : "คลิกขวา แตะภาพ หรือกด → เพื่อเริ่ม";
      const board = find(".alma-board");
      // Keep remote/keyboard navigation active when a reveal replaces the focused button.
      if (board.contains(document.activeElement) || find(".alma-build").contains(document.activeElement)) {
        find("h2").focus({preventScroll: true});
      }
      const continued = !!(s.keep || s.known);
      board.innerHTML = step || continued ? render(index, step) :
        `<div><b>ตัวแปรแรกของคุณคืออะไร?</b><p>ตั้งชื่อให้เพิ่มหรือลดได้ แล้วลองบอกว่ามันส่งผลต่ออะไร</p>${action("advance", "เปิดตัวแปรแรก →", true)}</div>`;
      const zoom = find('[data-alma="zoom"]');
      zoom.hidden = !step && !continued;
      if (!dialog.classList.contains("alma-zoom")) zoom.textContent = "ขยายภาพ";
      const nextLabel = done ? index < 2 ? "ภาพถัดไป" : "ต่อเข้าภาพรวม"
        : next.loop ? "เปิดรหัสวงจร" : next.loopName ? "เปิดชื่อวงจร"
        : next.polarity ? "เปิดเครื่องหมาย" : next.edge ? "เปิดลูกศร" : "เปิดตัวแปร";
      find('footer [data-alma="advance"]').textContent = nextLabel + " →";
      find(".alma-build").innerHTML = `<span>ขั้น ${step} / ${max}</span>` +
        (done ? action("reset", "เริ่มวาดใหม่") : action("all", "เปิดครบทุกเส้น"));
      const predict = s.shortcut && next?.polarity ? "ลูกศรนี้สมมติว่าผลเปลี่ยนทางไหน และข้ามกลไกใดไปบ้าง?"
        : next?.polarity ? `ถ้า${text(link.from)}เพิ่มขึ้น ${text(link.to)}จะสูงขึ้นหรือต่ำลงเมื่อปัจจัยอื่นคงเดิม?`
        : next?.loop ? "ลองนับเครื่องหมายลบรอบวง ผลที่ย้อนกลับมาถ่วงหรือเสริมการเปลี่ยนแปลงเดิม?"
        : next?.loopName ? "ถ้าจะเล่ากลไกของวงนี้ด้วยคำสั้น ๆ จะตั้งชื่อว่าอะไร?"
        : next?.edge ? "ตัวแปรใดเป็นเหตุ ตัวแปรใดเป็นผล ลองชี้ทิศลูกศรก่อนคลิก"
        : "ตัวแปรไหนน่าจะเปลี่ยนไปด้วย เพราะอะไร?";
      find(".alma-reading").innerHTML = `<b>${hint}</b>${done ? `<p><strong>${s.id || ""} ${bilingual(s.name, s.en)}</strong> &nbsp;${s.mechanism}</p>
        <p><strong>ชวนตรวจสอบ</strong> &nbsp;${s.test}</p>` : step ? `<p>${predict}</p>` : ""}`;
      if (dialog.classList.contains("alma-zoom")) {
        const item = board.querySelector(".is-new");
        if (item) board.scrollLeft += item.getBoundingClientRect().left - board.getBoundingClientRect().left +
          (item.getBoundingClientRect().width - board.clientWidth) / 2;
      }
      if (step && matchMedia("(max-width: 800px)").matches) {
        find(".alma-explain").scrollIntoView({block:"start"});
      }
    }

    function map(highlight) {
      const final = index === scenes.length - 1;
      const picked = scenes[index].id || "shock";
      if (highlight === undefined) highlight = final ? "" : picked;
      const trace = scenes.slice(2, index + 1);
      const tabs = [{id:"", name:"ทุกเส้น"}, ...trace].map(s => {
        const key = s.id ?? "shock";
        return `<button type="button" class="sw-button" aria-pressed="${key === highlight}" data-trace="${key}" title="${bilingual(s.name, s.en)}">${key === "shock" ? "น้ำท่วม" : key || s.name}</button>`;
      }).join("");
      page(final ? "แผนภาพงานของ Alma ทั้ง 5 วงจร" : "นำเส้นที่เพิ่งวาดมาเชื่อมกับระบบ", "04 &nbsp; A CLD of Alma’s Work",
        `<div class="alma-traces" aria-label="เลือกเส้นทางเพื่อเน้น">${tabs}${action("mapZoom","ขยายภาพ")}</div>
        <div class="alma-integrated" tabindex="0" aria-label="เลื่อนดูแผนภาพรวม"></div>
        <p class="alma-key" aria-live="polite"></p><small>${source}</small>`,
        action("back", "← ย้อน") + prompt + action("advance", final ? "อธิบายสิ่งที่เห็น →" : "ภาพถัดไป →", true));
      traceMap(highlight);
    }

    function traceMap(highlight) {
      const board = find(".alma-integrated");
      const current = highlight && scenes.find(s => (s.id || (s === scenes[5] ? "shock" : "")) === highlight);
      board.innerHTML = overview(index, highlight);
      board.style.setProperty("--alma-width", board.querySelector("svg").viewBox.baseVal.width + "px");
      dialog.querySelectorAll("[data-trace]").forEach(b => b.setAttribute("aria-pressed", b.dataset.trace === highlight));
      find(".alma-key").innerHTML = current ? `<strong>${current.id || ""} ${bilingual(current.name, current.en)}</strong> &nbsp;${current.mechanism}` :
        "เลือกชื่อวงเพื่อไล่ลูกศรทีละวง" + (index >= 5 ? " เส้นสีส้มแสดงผลของน้ำท่วมต่อเวลารอฉีดวัคซีน" : "");
      if (board.scrollWidth > board.clientWidth) {
        const focus = current?.id ? [...board.querySelectorAll(".st2-loop")].find(x => x.querySelector(".st2-loop-id").textContent === highlight) :
          board.querySelector(highlight ? '[data-node="9"]' : '[data-node="0"]');
        if (focus) board.scrollLeft += focus.getBoundingClientRect().left - board.getBoundingClientRect().left +
          (focus.getBoundingClientRect().width - board.clientWidth) / 2;
      }
    }

    function dynamicComplexity() {
      const { title, lead, items, question } = debrief[0];
      page(title, "05 &nbsp; มองผลที่เปลี่ยนไปตามเวลา",
        `<p class="alma-lead">${lead}</p>
        <div class="alma-effects">${items.map(({scene, heading, body}) => {
          const s = scenes[scene];
          return `<section>
            <img src="${s.image}" width="1280" height="720" alt="${s.observed}">
            <h3><span>${s.time}</span> ${heading}</h3>
            <p>${body}</p>
          </section>`;
        }).join("")}</div>
        <div class="alma-question"><b>${question}</b></div><small>${credit}</small>`,
        action("back", "← ภาพรวม") + prompt + action("advance", "ทำไมต้องใช้ CLD? →", true));
    }

    function whyCLD() {
      const { title, lead, items, question } = debrief[1];
      page(title, "06 &nbsp; Why CLD for Dynamic Complexity?",
        `<p class="alma-lead">${lead}</p>
        <div class="alma-why">
          <div>
            <div class="alma-example" aria-live="polite"></div>
            ${action("exampleZoom", "ขยายภาพ")}
          </div>
          <div>${items.map(({scene, heading, body}) => `
            <section>
              <h3><button type="button" data-example="${scene}" data-type="${scenes[scene].id[0]}">
                <span>${scenes[scene].id}</span> ${heading}
              </button></h3>
              <p>${body}</p>
            </section>`).join("")}</div>
        </div>
        <div class="alma-question"><b>${question}</b></div>
        <small>เลือกหัวข้อ B1, R1 หรือ R3 เพื่อดูวงจรประกอบคำถาม</small>`,
        action("back", "← ย้อน") + prompt + action("advance", "เชื่อมกับภาคสนาม →", true));
      showExample(items[0].scene);
    }

    function showExample(scene) {
      const board = find(".alma-example");
      board.innerHTML = render(scene);
      board.scrollLeft = (board.scrollWidth - board.clientWidth) / 2;
      dialog.querySelectorAll("[data-example]").forEach(button =>
        button.setAttribute("aria-pressed", Number(button.dataset.example) === scene));
    }

    function transfer() {
      page("ตอนลงภาคสนาม เคยเจอเหตุการณ์คล้ายกับ Alma ไหม?", "07 &nbsp; เชื่อมกับภาคสนาม",
        `<p>เลือกหนึ่งมาตรการในพื้นที่ แล้วลองวาดวงจรที่อธิบายทั้งผลที่ตั้งใจและผลที่ตามมา</p>
        <div class="alma-recall">
          <div><b>ผลที่ตั้งใจ · B1</b><p>มาตรการนี้ตั้งใจลดอะไร? ใครต้องทำอะไรบ้างจึงจะเกิดผล?</p></div>
          <div><b>การตอบสนอง · R1 และ R2</b><p>คนกลุ่มไหนเปลี่ยนพฤติกรรมหลังมีมาตรการ แล้วความต้องการบริการย้ายไปอยู่ที่ใด?</p></div>
          <div><b>งานที่ตกค้าง · R3 และ R4</b><p>งานใครเพิ่ม งานอะไรถูกเลื่อน และสิ่งเหล่านั้นกลับมากระทบทีมเดิมอย่างไร?</p></div>
        </div>
        <div class="alma-question"><b>มีเหตุภายนอกแบบน้ำท่วมเข้ามาที่ตัวแปรไหน?</b>
        <p>วงลูกศรที่ยังไม่แน่ใจหนึ่งเส้น ระบุว่าจะไปถามใครหรือดูข้อมูลอะไร แล้วเลือกแม่แบบที่อธิบายโครงสร้างนี้ได้</p></div>`,
        action("back", "← ย้อน") + "<span></span>" + action("continue", "ฝึกวาด CLD ฟาร์มไก่ →", true) +
        action("field", "เปิดป้ายภาคสนาม") + action("compare", "ฝึกเขียน 11 แม่แบบ"));
    }

    // A click, a slide remote and the footer use the same reversible sequence.
    function move(direction) {
      const forward = direction > 0;
      const video = find("video");
      if (video) {
        if (forward) return finishFilm(video);
        if (video.dataset.origin === "scene") return pair();
        if (video.dataset.origin === "replay") return bridge();
        video.pause();
        position = video.currentTime;
        watched = false;
        dialog.close();
        return options.onBack();
      }
      if (find(".alma-integrated")) {
        if (!forward) return pair();
        if (index === scenes.length - 1) return dynamicComplexity();
        index++;
        step = 0;
        return pair();
      }
      if (!find(".alma-pair")) {
        if (find(".alma-bridge")) return forward ? recall() : film(false);
        if (find(".alma-effects")) return forward ? whyCLD() : map();
        if (find(".alma-why")) return forward ? transfer() : dynamicComplexity();
        if (!find('[data-alma="field"]')) return forward ? pair() : bridge();
        if (!forward) return whyCLD();
        dialog.close();
        return root.RACM_ST2_DECK.goToId("farm");
      }
      const max = scenes[index].steps.length;
      if (forward && step === max) {
        if (index >= 2) return map();
        index++;
        step = 0;
        return pair();
      }
      if (!forward && step === 0) {
        if (index === 0) return recall();
        index--;
        step = scenes[index].steps.length;
        return index >= 2 ? map() : pair();
      }
      step += direction;
      if (!step) dialog.classList.remove("alma-zoom");
      draw();
    }

    dialog.addEventListener("change", e => {
      if (e.target.tagName !== "SELECT") return;
      index = Number(e.target.value);
      step = 0;
      pair();
    });
    dialog.addEventListener("keydown", e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.target.closest("input,select,textarea")) return;
      // Leave the player's own seek and playback controls available when focused.
      if (find("video") && e.key !== "PageUp" && (e.key !== "ArrowLeft" || e.target.closest("video"))) return;
      if (e.key === " " && e.target.closest("button, a") && !e.target.closest('[data-alma="advance"]')) return;
      if (!["ArrowRight", "ArrowLeft", "PageDown", "PageUp", " "].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) move(["ArrowLeft", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey) ? -1 : 1);
    });
    let origin;
    const control = "a,button,select,input,textarea,[contenteditable]";
    dialog.addEventListener("pointerdown", e => { origin = e; });
    dialog.addEventListener("pointercancel", () => { origin = null; });
    dialog.addEventListener("contextmenu", e => {
      if (e.button !== 2 || e.pointerType === "touch" || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey ||
          e.defaultPrevented || e.target.closest(control) ||
          window.getSelection()?.toString()) return;
      const video = find("video");
      if (!e.target.closest(".sw-body") && !(video && e.target.closest("header,footer"))) return;
      e.preventDefault();
      move(1);
    }, {capture:true});
    dialog.addEventListener("click", e => {
      const trace = e.target.closest("[data-trace]");
      if (trace) return traceMap(trace.dataset.trace);
      const example = e.target.closest("[data-example]");
      if (example) {
        showExample(Number(example.dataset.example));
        if (matchMedia("(max-width: 800px)").matches) find(".alma-example").scrollIntoView({block:"nearest"});
        return;
      }
      const btn = e.target.closest("[data-alma]");
      if (!btn) {
        if (!find("video") && e.target.closest(".sw-body") && !e.target.closest(control) && !e.defaultPrevented &&
            !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey && !window.getSelection()?.toString() &&
            (!e.detail || (origin?.isPrimary && !origin.target.closest(control) &&
              Math.hypot(e.clientX - origin.clientX, e.clientY - origin.clientY) < 8))) move(1);
        return;
      }
      switch (btn.dataset.alma) {
        case "close": dialog.close(); break;
        case "play": find("video").play().catch(() => find("video")?.focus()); break;
        case "external": bridge(); break;
        case "return": pair(); break;
        case "replay": position = 0; film(true, "replay"); break;
        case "review": film(true, "scene"); break;
        case "advance": move(1); break;
        case "back": move(-1); break;
        case "all": step = scenes[index].steps.length; draw(); break;
        case "reset": step = 0; dialog.classList.remove("alma-zoom"); draw(); break;
        case "exampleZoom": {
          const board = find(".alma-example");
          btn.textContent = board.classList.toggle("is-large") ? "ย่อภาพ" : "ขยายภาพ";
          board.scrollLeft = (board.scrollWidth - board.clientWidth) / 2;
          break;
        }
        case "zoom":
          btn.textContent = dialog.classList.toggle("alma-zoom") ? "ย่อภาพ" : "ขยายภาพ";
          find(".alma-explain").scrollIntoView({block:"nearest"});
          break;
        case "mapZoom": {
          const board = find(".alma-integrated");
          btn.textContent = board.classList.toggle("is-large") ? "ย่อภาพ" : "ขยายภาพ";
          traceMap(find('[data-trace][aria-pressed="true"]').dataset.trace);
          break;
        }
        case "continue": move(1); break;
        case "field": case "compare":
          dialog.close();
          root.RACM_ST2_DECK.goToId("s03-roadmap");
          if (btn.dataset.alma === "field") parent.querySelector("[data-st2-field]").click();
          else root.RACM_ST2_WRITER.open(parent);
          break;
      }
    });
    dialog.addEventListener("close", () => {
      find("video")?.pause();
      dialog.remove();
      if (location.hash === "#st2-alma" || location.hash === "#st2-alma-video") history.replaceState(null, "", "#st2");
    }, { once: true });
    dialog.showModal();
    if (watched && options.play) pair();
    else film(options.play);
  }
  root.RACM_ST2_ALMA_LESSON = { open };
})(window);
