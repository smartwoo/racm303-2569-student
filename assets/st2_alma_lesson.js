/* The complete film plays without overlays. Stills are loaded only for discussion. */
(function (root) {
  "use strict";
  const { scenes, videoUrl, render } = root.RACM_ST2_ALMA;
  const credit = "© The University of Melbourne · Nossal Institute for Global Health ร่วมกับ UNICEF · ใช้เพื่อการศึกษา";
  const action = (id, label, primary = false, disabled = false) =>
    `<button type="button" class="sw-button${primary ? " sw-primary" : ""}" data-alma="${id}"${disabled ? " disabled" : ""}>${label}</button>`;
  let watched = false, index = 0, step = 0, position = 0;
  const cover = () => `<div class="st2-cover-art">
    <button class="alma-cover" type="button" data-st2-alma>
      <img src="assets/alma/poster.webp" width="1280" height="720" alt="Alma ผู้วางแผนงานสุขภาพ">
      <span><b>▶︎ &nbsp;${watched ? "ทบทวน 9 ฉากคู่กับ CLD" : "เริ่มชม Alma เต็มเรื่อง"}</b><strong>10:40</strong></span>
    </button>
    <span>เสียงอังกฤษ · คำบรรยายไทยและอังกฤษ</span>
  </div>`;
  function open(parent, options) {
    if (parent.querySelector("dialog[open]")) return;
    const dialog = document.createElement("dialog");
    dialog.className = "st2-workshop st2-alma";
    dialog.setAttribute("aria-labelledby", "almaTitle");
    parent.append(dialog);
    const find = s => dialog.querySelector(s);
    const handout = `<a href="exports/pdf/RACM303_2569_ST2_Alma.pdf?v=${options.version}" target="_blank" rel="noopener">ภาพคู่ CLD · PDF</a>`;

    function page(title, stage, content, nav) {
      dialog.classList.remove("alma-zoom");
      const oldVideo = find("video");
      if (oldVideo) oldVideo.pause();
      dialog.innerHTML = `<header>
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

    function film(startPlaying, review = false) {
      const scene = scenes[index];
      const [minutes, seconds] = scene.time.split(":").map(Number);
      const from = review ? Math.max(0, minutes * 60 + seconds - 9) : position;
      page(review ? scene.title : "ชม Alma ให้จบเรื่องก่อน", review ? "ย้อนดูฉาก " + scene.time : "01 &nbsp; ชมเต็มเรื่อง · 10:40",
        `${review ? "" : "<p>ลองสังเกตว่าผลลัพธ์ใดทำให้ Alma แปลกใจ เก็บคำอธิบายไว้คุยกันหลังจบคลิป</p>"}
        <video playsinline controls preload="metadata" poster="assets/alma/poster.webp" aria-label="Alma ฉบับเต็มพร้อมคำบรรยายไทยและอังกฤษ" src="assets/alma/alma.mp4"></video>
        <p class="alma-error" role="alert" hidden>เครื่องนี้เล่นวิดีโอไม่ได้ ลองเปิดต้นฉบับจาก Drive แล้วกลับมาที่นี่เมื่อดูจบ</p>
        <small>${credit}</small>`,
        `<a href="${videoUrl}" target="_blank" rel="noopener">ต้นฉบับบน Drive</a><span></span>${review ?
          action("return", "กลับไปดูแผนภาพ", true) : watched ?
          action("return", "ทบทวนฉากคู่ CLD", true) :
          action("external", "ดูจบบน Drive แล้ว") }${action("play", "เล่นคลิป", true)}`);
      const video = find("video");
      if (from) video.currentTime = from;
      video.addEventListener("playing", () => { find('[data-alma="play"]').hidden = true; }, {once:true});
      video.addEventListener("error", () => {
        if (!video.isConnected) return;
        find(".alma-error").hidden = false;
        find('[data-alma="play"]').hidden = true;
      });
      video.addEventListener("timeupdate", () => {
        if (!review && !video.ended) position = video.currentTime;
      });
      video.addEventListener("ended", () => {
        if (!dialog.open || !video.isConnected) return;
        if (review) pair();
        else recall();
      });
      // Autoplay with sound is allowed only from a direct user gesture.
      if (startPlaying) video.play().catch(() => video.focus());
    }

    function recall() {
      watched = true;
      position = 0;
      index = step = 0;
      page("ฉากไหนทำให้คุณเปลี่ยนใจ?", "02 &nbsp; ทบทวนหลังชม",
        `<p>จับคู่กับเพื่อน เล่าเหตุการณ์หนึ่งฉาก แล้วลองแยกสิ่งที่เห็นออกจากสิ่งที่เราคิดว่าเป็นสาเหตุ</p>
        <div class="alma-recall">
          <div><b>01 &nbsp; ตัวแปร</b><p>อะไรเพิ่มหรือลดได้ ถ้าต้องวัด จะนับอะไรต่อวันหรือต่อเดือน?</p></div>
          <div><b>02 &nbsp; ลูกศร</b><p>เมื่อปัจจัยอื่นคงเดิม ถ้าต้นทางเพิ่ม ปลายทางจะสูงขึ้น (+) หรือต่ำลง (−) กว่าที่ควรจะเป็น? ต้องรอผล (‖) ไหม?</p></div>
          <div><b>03 &nbsp; วงจร</b><p>ผลย้อนถึงตัวแรกหรือยัง? ถ้าย้อนถึงแล้ว การเปลี่ยนแปลงเดิมถูกขยาย (R) หรือถูกถ่วง (B)?</p></div>
        </div>
        <p>ภาพจากคลิปอยู่คู่กับแผนภาพวงจรเหตุและผล (CLD) ที่เสนอไว้ให้ทดสอบ ลองวาดเองก่อนเปิดดูทีละเส้น</p>`,
        action("replay", "↺ ดูอีกครั้ง") + "<span></span>" + action("return", "เปิดภาพแรกจาก 9 ฉาก →", true));
    }

    function pair() {
      const s = scenes[index];
      const n = index + 1;
      const choices = scenes.map((scene, i) =>
        `<option value="${i}"${i === index ? " selected" : ""}>${i + 1} · ${scene.time} &nbsp; ${scene.title}</option>`).join("");
      page(s.title, `03 &nbsp; ฉากที่ ${n} / ${scenes.length}`,
        `<div class="alma-pair">
          <section>
            <div class="alma-label"><strong>ภาพจากคลิป · ${s.time}</strong>${action("review", "↺ ดูช่วงนี้")}</div>
            <img src="${s.image}" width="1280" height="720" alt="${s.observed}">
            <p>${s.observed}</p>
            <div class="alma-question"><b>ลองวาดก่อนเปิดดู</b><p>${s.ask}</p></div>
          </section>
          <section class="alma-explain" aria-label="สมมติฐานจากฉาก">
            <div class="alma-label"><strong>ลองเขียน CLD</strong>${action("zoom","ขยายภาพ")}</div>
            <div class="alma-board"></div>
            <div class="alma-build"></div>
            <div class="alma-reading" aria-live="polite"></div>
          </section>
        </div><small>${credit}</small>`,
        action("prev", "← ก่อนหน้า", false, !index) +
        `<select aria-label="เลือกฉาก">${choices}</select>` +
        action("next", n === scenes.length ? "สรุป →" : "ฉากถัดไป →", true));
      draw();
    }

    function draw(focus) {
      const s = scenes[index], max = s.steps.length;
      const now = s.steps[step - 1], done = step === max;
      const text = i => s.labels[i].replace("\n", " ");
      const link = now?.edge;
      const hint = link ? `${text(link.from)} → (${link.sign}) ${text(link.to)}${link.delay ? " · มีระยะหน่วง ‖" : ""}`
        : now ? "ตัวแปร · " + now.node.label.replace("\n", " ") : "เริ่มจากสิ่งที่สังเกตได้และเปลี่ยนระดับได้";
      const board = find(".alma-board");
      board.innerHTML = step ? render(index, step) :
        `<div><b>ตัวแปรแรกของคุณคืออะไร?</b><p>ตั้งชื่อให้เพิ่มหรือลดได้ แล้วลองบอกว่ามันส่งผลต่ออะไร</p>${action("add", "เปิดตัวแปรแรก →", true)}</div>`;
      find('[data-alma="zoom"]').hidden = !step;
      find(".alma-build").innerHTML = (step ? action("less", "← ย้อน") : "") +
        `<span>${step} / ${max}</span>` +
        (done ? action("reset", "เริ่มวาดใหม่") : action("all", "ดูภาพรวม")) +
        (!step || done ? "" : action("add", s.steps[step].node ? "เปิดตัวแปร" : "เปิดลูกศร", true));
      const next = s.steps[step]?.edge;
      const predict = next ? `ถ้า${text(next.from)}เพิ่มขึ้น ${text(next.to)}จะสูงขึ้นหรือต่ำลงเมื่อปัจจัยอื่นคงเดิม?`
        : "ตัวแปรไหนน่าจะเปลี่ยนไปด้วย เพราะอะไร?";
      const tag = s.kind ? `<p>${action("compare", "ลองเทียบกับ " + root.RACM_ST2_DATA.TERMS[s.kind].title + " →")}</p>` : "";
      find(".alma-reading").innerHTML = `<b>${hint}</b>${done ? `<p><strong>สมมติฐาน</strong> &nbsp;${s.mechanism}</p>
        <p><strong>ชวนตรวจสอบ</strong> &nbsp;${s.test}</p>${tag}` : step ? `<p>${predict}</p>` : ""}`;
      if (focus) {
        const target = find(`[data-alma="${focus}"]`) || find(done ? '[data-alma="reset"]' : '[data-alma="add"]');
        target.focus({ preventScroll: true });
        if (done && find(".alma-explain").clientHeight <= find(".sw-body").clientHeight) {
          find(".alma-explain").scrollIntoView({ block: "nearest" });
        } else target.scrollIntoView({block: "nearest"});
      }
    }

    function transfer() {
      page("ตอนลงภาคสนาม เคยเจอเหตุการณ์คล้ายกันไหม?", "04 &nbsp; เชื่อมกับภาคสนาม",
        `<p>ลองเทียบสองฉากจากมาตรการลดค่ารักษาเดียวกัน</p>
        <div class="alma-pair alma-compare">${[3, 4].map(i =>
          `<section><div class="alma-label"><strong>${scenes[i].time} · ${scenes[i].name}</strong></div>
            ${render(i)}<p>${scenes[i].mechanism}</p></section>`).join("")}</div>
        <div class="alma-question"><b>ถ้ามองแค่เดือนแรก เราจะพลาดผลอะไร?</b>
        <p>เลือกหนึ่งเหตุการณ์ในพื้นที่ ระบุว่าใครตัดสินใจบนความเชื่ออะไร แล้ววงลูกศรที่ยังต้องกลับไปถามเจ้าของเรื่อง</p></div>`,
        action("return", "← ฉากสุดท้าย") + "<span></span>" + action("basics", "พื้นฐาน CLD") +
        action("field", "เปิดป้ายภาคสนาม") + action("compare", "ฝึกเขียน 11 แม่แบบ →", true));
    }

    dialog.addEventListener("change", e => {
      if (e.target.tagName !== "SELECT") return;
      index = Number(e.target.value);
      step = 0;
      pair();
    });
    dialog.addEventListener("click", e => {
      const btn = e.target.closest("[data-alma]");
      if (!btn) return;
      const id = btn.dataset.alma;
      switch (id) {
        case "close": dialog.close(); break;
        case "play": find("video").play().catch(() => find("video")?.focus()); break;
        case "external": recall(); break;
        case "return": pair(); break;
        case "replay": position = 0; film(true); break;
        case "review": film(true, true); break;
        case "prev": case "next":
          if (id === "next" && index === scenes.length - 1) return transfer();
          index += id === "next" ? 1 : -1;
          step = 0;
          pair();
          break;
        case "all": case "reset": case "less": case "add":
          step = id === "all" ? scenes[index].steps.length : id === "reset" ? 0 : step + (id === "less" ? -1 : 1);
          if (!step) {
            dialog.classList.remove("alma-zoom");
            find('[data-alma="zoom"]').textContent = "ขยายภาพ";
          }
          draw(id);
          break;
        case "zoom":
          btn.textContent = dialog.classList.toggle("alma-zoom") ? "ย่อภาพ" : "ขยายภาพ";
          find(".alma-explain").scrollIntoView({block:"nearest"});
          break;
        case "basics": case "field": case "compare":
          dialog.close();
          if (id === "basics") root.RACM_ST2_DECK.goTo(1);
          else if (id === "field") parent.querySelector("[data-st2-field]").click();
          else root.RACM_ST2_WRITER.open(parent, btn.closest(".alma-reading") ? scenes[index].kind : undefined);
          break;
      }
    });
    dialog.addEventListener("close", () => {
      find("video")?.pause();
      dialog.remove();
      const button = parent.querySelector("[data-st2-alma]");
      if (button && watched) button.querySelector("b").textContent = "▶︎  ทบทวน 9 ฉากคู่กับ CLD";
      if (location.hash === "#st2-alma") history.replaceState(null, "", "#st2");
    }, { once: true });
    dialog.showModal();
    if (watched && options.play) pair();
    else film(options.play);
  }
  root.RACM_ST2_ALMA_LESSON = { open, cover, hasWatched: () => watched };
})(window);
