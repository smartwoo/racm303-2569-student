// Conceptual decision maps. The signed causal loops follow on a separate slide.
(function () {
  "use strict";

  let instance = 0;
  function render(id, step = 1) {
    if (id !== "city-a" && id !== "city-b") return "";
    const stage = Math.max(1, Number(step) || 1);
    const uid = `st2-concept-${++instance}`;
    const descriptions = [];
    const ink = tone => `var(--st2-${tone})`;
    const marker = tone => `<marker id="${uid}-${tone}" viewBox="0 0 12 12" markerWidth="5" markerHeight="5" refX="11" refY="6" orient="auto">
      <path d="M0 0 12 6 0 12 3 6Z" fill="${ink(tone)}"/></marker>`;
    const arrow = (d, tone, width = 3) =>
      `<path d="${d}" stroke="${ink(tone)}" fill="none" stroke-linecap="round" stroke-width="${width}" marker-end="url(#${uid}-${tone})"/>`;
    const text = (x, y, label, size, tone = "ink", weight = 700) =>
      `<text x="${x}" y="${y}" font-weight="${weight}" font-size="${size}" fill="${ink(tone)}">${label}</text>`;

    function box(x, y, width, tone, lines, caption, size = 22) {
      const height = lines.length === 1 ? 78 : 106;
      return `<g transform="translate(${x} ${y})" data-width="${width}">
        <rect x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}" rx="16"
          fill="${ink(tone + '-bg')}" stroke="${ink(tone + '-bd')}" stroke-width="2"/>
        ${lines.map((line, i) => text(0, 12 - height / 2 + size + i * 28, line, size, "ink")).join("")}
        ${text(0, height / 2 - 15, `(${caption})`, 16, tone, 600)}
      </g>`;
    }

    function linear() {
      const frame = (x, w, tone, th, en) => `
        <rect x="${x}" y="22" width="${w}" height="369" rx="26" stroke="${ink(tone)}"
          fill="none" stroke-width="2" stroke-dasharray="8 7" opacity=".68"/>
        ${text(x + w / 2, 61, th, 25, tone)}
        ${text(x + w / 2, 86, `(${en})`, 17, "ink-2", 500)}`;

      descriptions.push("เมือง A ตั้งเป้าเดินทาง 30 นาที ใช้เวลาจริง 50 นาที");
      let problem = frame(10, 488, "r", "ปัญหาที่เห็นเป็นเหตุการณ์", "Problem as an event");
      const column = stage < 2 ? 254 : 125;
      problem += box(column, 166, 202, "b", ["เป้าหมาย 30 นาที"], "Goal", 23)
        + box(column, 306, 202, "r", ["ใช้จริง 50 นาที"], "Actual travel time", 23);

      if (stage >= 2) {
        descriptions.push("นานกว่าเป้าหมาย 20 นาที");
        problem += arrow("M229 166 Q257 166 284 207", "ink-2")
          + arrow("M229 306 Q257 306 284 265", "ink-2")
          + box(385, 236, 192, "r", ["เกินเป้า 20 นาที"], "Discrepancy", 23);
      }
      if (stage < 3) return `<g transform="translate(321 0)">${problem}</g>`;

      descriptions.push("เมืองตัดสินใจสร้างถนนเพิ่ม");
      const decision = stage < 4 ? 842 : 678;
      let fix = frame(545, 595, "b", "วิธีแก้เฉพาะหน้า", "Solution as a fix")
        + arrow("M486 236 H" + (decision - 111), "b", 4)
        + box(decision, 236, 210, "b", ["ตัดสินใจ", "สร้างถนนเพิ่ม"], "Decision", 24);
      if (stage >= 4) {
        descriptions.push("ขยายความจุถนนเพื่อให้รองรับรถได้มากขึ้น โดยคาดว่าจะเดินทางเร็วขึ้น");
        fix += arrow("M788 236 Q816 236 845 180", "b")
          + box(987, 160, 272, "b", ["ขยายถนน", "ให้รองรับรถได้มากขึ้น"], "Action", 22)
          + arrow("M987 218 V258", "b")
          + box(987, 302, 272, "b", ["คาดว่าเดินทางเร็วขึ้น"], "Intended result", 23);
      }
      return problem + fix;
    }

    function systemic() {
      descriptions.push("เมือง B ตั้งเป้าเดินทาง 30 นาที เทียบกับเวลาจริง 50 นาที เกินเป้า 20 นาที");
      let city = text(777, 39, "เมือง", 26, "b") + text(777, 64, "(City)", 17, "ink-2", 500)
        + box(1035, 64, 208, "b", ["เป้าหมาย 30 นาที"], "Goal")
        + box(777, 153, 204, "b", ["ใช้จริง 50 นาที"], "Actual travel time")
        + box(1035, 212, 208, "b", ["เกินเป้า 20 นาที"], "Discrepancy")
        + arrow("M1035 109 V168", "b")
        + arrow("M884 154 Q908 154 926 182", "b");
      if (stage >= 2) {
        descriptions.push("เมื่อเกินเป้า เมืองเลือกสร้างถนนเพิ่ม ถนนรองรับรถมากขึ้น การเดินทางจึงเร็วขึ้น ส่งผลต่อเวลาที่ใช้จริง");
        city += box(1035, 352, 208, "b", ["สร้างถนนเพิ่ม"], "Decision")
          + box(777, 352, 204, "b", ["รองรับรถได้มากขึ้น", "เดินทางเร็วขึ้น"], "Action and result", 20)
          + arrow("M1035 257 V307", "b")
          + arrow("M926 352 H884", "b")
          + arrow("M777 294 Q756 245 777 198", "b");
      }
      if (stage < 3) return `<g transform="translate(-332 ${stage < 2 ? 70 : 0})">${city}</g>`;

      descriptions.push("ผู้เดินทางอยากถึงตรงเวลา เทียบเวลาที่ต้องใช้กับเวลาที่มี จึงเลือกวิธีเดินทาง การขับรถเองมากขึ้นเปลี่ยนเวลาที่ต้องใช้");
      const traveler = text(373, 39, "ผู้เดินทาง", 26, "vio") + text(373, 64, "(Commuter)", 17, "ink-2", 500)
        + box(115, 64, 208, "vio", ["อยากถึงตรงเวลา"], "Goal")
        + box(373, 153, 204, "vio", ["เวลาเดินทางจริง"], "Actual travel time", 21)
        + box(115, 212, 208, "vio", ["เวลาที่ต้องใช้", "เกินเวลาที่มีเท่าไร?"], "Discrepancy", 21)
        + box(115, 352, 208, "vio", ["เลือกวิธีเดินทาง"], "Decision")
        + box(373, 352, 204, "vio", ["ขับรถส่วนตัวมากขึ้น"], "Action", 20)
        + arrow("M115 109 V153", "vio")
        + arrow("M266 154 Q242 154 224 178", "vio")
        + arrow("M115 270 V307", "vio")
        + arrow("M224 352 H266", "vio")
        + arrow("M373 307 Q394 245 373 198", "vio");

      let links = "";
      if (stage >= 4) {
        descriptions.push("เมื่อถนนโล่งขึ้น เวลาที่ผู้เดินทางใช้ขับรถก็ลดลง");
        links += arrow("M670 340 C565 337 607 156 480 153", "b", 4)
          + text(575, 117, "ขับรถใช้เวลา", 19, "b") + text(575, 141, "น้อยลง", 19, "b");
      }
      if (stage >= 5) {
        descriptions.push("เมื่อคนใช้รถส่วนตัวมากขึ้น รถติดมากขึ้น เวลาเดินทางของเมืองก็เพิ่มขึ้น");
        const path = "M480 340 C585 337 543 156 670 153";
        links += `<path d="${path}" fill="none" stroke="${ink('canvas')}" stroke-width="13"/>`
          + arrow(path, "vio", 4)
          + text(575, 364, "รถติดมากขึ้น", 19, "vio");
      }
      return city + traveler + links;
    }

    const content = id === "city-a" ? linear() : systemic();
    const label = descriptions.join(" · ");
    return `<svg class="st2-map" viewBox="0 0 1150 413" role="img" aria-label="${label}"
      font-family="var(--st2-font-display)" text-anchor="middle" xmlns="http://www.w3.org/2000/svg">
      <title>${label}</title>
      <defs>${["ink-2", "b", "vio"].map(marker).join("")}</defs>
      ${content}
    </svg>`;
  }

  window.RACM_ST2_CITY_CONCEPTS = { render };
})();
