/* Key ideas shared by the fieldwork cards and the CLD/BOT lesson. */
(function (root) {
  "use strict";

  const { SLIDES, FIELD_CASES, TERMS } = root.RACM_ST2_DATA;
  const SVG = root.RACM_ST2_SVG;
  const models = root.RACM_ST2_PATTERNS;
  const reference = "Kim & Anderson (1998) หน้า 136–137 · Stroh (2015) ตาราง 4.1";
  const esc = str => String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Concept, mechanism and a question that could challenge the explanation.
  const theories = {
    reinforcing: ["Reinforcing Process", "ผลที่ได้ย้อนกลับมาเสริมเหตุเดิม จึงยิ่งเพิ่มหรือยิ่งลดได้ทั้งสองทาง", "ถ้าจุดเริ่มเปลี่ยนไปในทางกลับกัน วงนี้จะพาเราไปทางไหน?"],
    balancing: ["Balancing Process", "เมื่อผลจริงต่างจากเป้า เราลงมือปรับเพื่อลดช่องว่างนั้น", "เป้าหมายของใครกำหนดว่าต้องปรับมากน้อยแค่ไหน?"],
    fixesThatFail: ["ผลข้างเคียงย้อนกลับ", "วิธีแก้ช่วยบรรเทาอาการได้ทันที แต่ผลที่ตามมาอาจทำให้ปัญหาเดิมหนักขึ้น", "หลังอาการดีขึ้น มีอะไรเกิดขึ้นช้ากว่าและทำให้ปัญหาเดิมกลับมา?"],
    shiftingTheBurden: ["พึ่งทางลัดมากขึ้น", "เมื่อทางลัดช่วยได้เร็ว แรงจูงใจและความสามารถในการแก้ที่ต้นเหตุอาจลดลง", "ถ้าหยุดใช้ทางลัดวันนี้ ทีมยังแก้ต้นเหตุได้มากเท่าเดิมไหม?"],
    limitsToGrowth: ["ข้อจำกัดที่เริ่มปรากฏ", "ช่วงแรกความสำเร็จช่วยให้เติบโต พอใกล้ขีดจำกัด แรงต้านก็เริ่มชะลอการเติบโต", "เมื่อเพิ่มความพยายามเท่าเดิม ผลลัพธ์เริ่มเพิ่มช้าลงตอนไหน?"],
    erodingGoals: ["มาตรฐานค่อย ๆ ลดลง", "การลดเป้าทำให้ช่องว่างดูเล็กลง เมื่อทำซ้ำ ทั้งเป้าและผลงานจริงอาจลดลง", "ถ้าใช้เป้าเดิมตลอดช่วงเวลา ผลงานจริงจะยังดูดีขึ้นไหม?"],
    growthUnderinvestment: ["ขีดจำกัดที่เราสร้างเอง", "เมื่อโตเกินกำลัง การยอมรับผลงานที่ต่ำลงอาจทำให้ลงทุนเพิ่มช้าเกินไป", "ตอนตัดสินใจลงทุน ทีมอิงมาตรฐานเดิมหรือผลงานที่ลดลงแล้ว?"],
    successToSuccessful: ["ความได้เปรียบสะสม", "เมื่อทรัพยากรมีจำกัด ฝ่ายที่ทำได้ดีก่อนมักได้ส่วนแบ่งเพิ่มจนอีกฝ่ายตามไม่ทัน", "ผลงานสองฝ่ายต่างกันก่อนหรือหลังเริ่มจัดสรรทรัพยากรต่างกัน?"],
    escalation: ["ตอบโต้กันแรงขึ้น", "แต่ละฝ่ายพยายามไม่ให้ตนเสียเปรียบ การตอบโต้จึงผลักให้อีกฝ่ายเพิ่มแรงกดดัน", "สิ่งที่ฝ่ายหนึ่งมองว่าป้องกันตัว อีกฝ่ายตีความอย่างไร?"],
    tragedyOfCommons: ["ประโยชน์ส่วนตนกับต้นทุนร่วม", "แต่ละฝ่ายได้ประโยชน์จากการใช้เพิ่ม แต่เมื่อใช้รวมกันเกินกำลัง ทุกฝ่ายกลับได้น้อยลง", "การใช้รวมเริ่มเกินกำลังเมื่อไร และผลตอบแทนต่อครั้งเปลี่ยนไปอย่างไร?"],
    accidentalAdversaries: ["จากร่วมมือเป็นระแวง", "การช่วยงานของฝ่ายตนอาจขัดขวางคู่ร่วมงาน จนต่างฝ่ายเริ่มลดความร่วมมือ", "มีการตัดสินใจใดที่ตั้งใจช่วยทีมเรา แต่เพิ่มงานให้อีกทีมโดยไม่รู้ตัว?"],
    competing: ["Competing Goals", "เป้าหมายที่ขัดกันหรือมีมากเกินไปแย่งเวลาและทรัพยากร จนอาจไปไม่ถึงสักเป้า", "การไล่ตามเป้าหนึ่งดึงทรัพยากรจากเป้าใด?"],
    attractivenessPrinciple: ["ข้อจำกัดหลายด้าน", "เมื่อแก้ข้อจำกัดหนึ่งได้ ความต้องการอาจเพิ่มจนไปชนข้อจำกัดอีกด้าน", "หลังแก้ปัญหาแรกได้ มีข้อจำกัดใดเริ่มส่งผลต่อการใช้บริการแทน?"],
    capabilityTrap: ["เร่งวันนี้จนพัฒนางานไม่ทัน", "การเร่งงานกินเวลาพัฒนาทีม เมื่อขีดความสามารถลดลงจึงต้องเร่งงานมากขึ้นอีก", "ช่วงที่เร่งงาน ทีมเลื่อนกิจกรรมพัฒนาอะไร และเห็นผลตามมาเมื่อไร?"]
  };
  const extra = key => ["capabilityTrap", "attractivenessPrinciple"].includes(key);
  const name = key => TERMS[key]?.english || theories[key][0];
  const basics = {
    reinforcing: ["วงจรเสริมแรง", "ยิ่งทำยิ่งทวีผล", "ลูกบอลหิมะ"],
    balancing: ["วงจรปรับสมดุล", "ปรับให้เข้าใกล้เป้า", "เครื่องปรับอากาศตัดเมื่อเย็นพอ"],
    competing: ["เป้าหมายที่แข่งขันกัน", "หลายเป้าแย่งทรัพยากร", "จับปลาสองมือ"]
  };
  const names = key => TERMS[key]?.names || basics[key];
  const theoryPages = [
    ["theory", "วงจรที่ซ่อนอยู่ทำให้ปัญหาเปลี่ยนไปอย่างไร?", "ลองทายว่าจะเกิดอะไรต่อ ถ้าเรายังตัดสินใจแบบเดิม", Object.keys(theories).slice(0,7)],
    ["theory-2", "เมื่อหลายฝ่ายตัดสินใจ ผลจะย้อนกลับมาหาใคร?", "ลองเทียบสิ่งที่แต่ละฝ่ายหวังกับผลที่เกิดขึ้นเมื่อเวลาผ่านไป", Object.keys(theories).slice(7)]
  ];

  function addLessons() {
    const lessons = SLIDES.flatMap(s => {
      if (s.layout === "fieldVoices" && !s.matching && s.offset + s.keys.length === FIELD_CASES.length) {
        return [s, ...theoryPages.map(([id,title,intro,keys],i)=>({
          id, layout: "theory", title, intro, keys, accent:"b",
          kicker: "Archetypes as Dynamic Theories · " + (i+1) + "/2",
          credit: reference + (i ? " · * แม่แบบเสริม ST2" : ""),
          notes: {
            keyMessage: "แม่แบบคือสมมติฐานว่าโครงสร้างหนึ่งอาจสร้างรูปแบบการเปลี่ยนแปลงแบบใด",
            script: keys.map(k=>name(k)+" · "+names(k).join(" · ")+" · "+theories[k][1]).join("\n"),
            prompt: "เลือกเรื่องจากป้ายหนึ่งเรื่อง ข้อมูลอะไรจะช่วยแยกคำอธิบายสองแบบออกจากกัน?",
            transition: i ? "ลองอ่านตัวแปรทีละตัว แล้ววาดกราฟจากกลไกที่คาดไว้" : "เมื่อคนหลายฝ่ายมีเป้าของตัวเอง ผลรวมจะเป็นอย่างไร?"
          }
        }))];
      }
      if (s.id !== "s08-act2-div") return [s];
      return [s, ...FIELD_CASES.flatMap(chapterSlides)];
    });
    SLIDES.splice(0,SLIDES.length,...lessons);
  }

  function chapterSlides(field, index) {
    const kind = field.svgKind;
    const nextKind = FIELD_CASES[index+1]?.svgKind;
    const [structure, example] = models[kind];
    const slug = kind.replace(/[A-Z]/g, c=>"-"+c.toLowerCase());
    const title = name(kind);
    const label = "ตัวอย่างจากหนังสือ";
    const t = TERMS[kind];
    const intro = {
      id: slug+"-intro", layout:"patternIntro", key:kind, number:index+1, title:t.title, accent:"b",
      notes: {
        keyMessage:t.micro,
        script:[t.title, "“"+t.voice+"”", t.micro, t.start].join("\n"),
        prompt:theories[kind][2], transition:structure.title
      }
    };
    const pair = [structure, example].map((pattern, i) => {
      const id = slug + (i ? "-example" : "");
      const diagram = SVG.bookDiagram(pattern, id);
      const {graph} = diagram;
      const lines = graph.edges.map(e => [graph.nodes[e.from].label.replace(/\n/g,""), e.sign,
        graph.nodes[e.to].label.replace(/\n/g,""), e.delay ? "(มีระยะหน่วง)" : ""].join(" "));
      const heading = i ? (pattern.url ? "ตัวอย่างจากบทความ" : label) : "โครงสร้างระบบ";
      const segue = !i ? example.title : nextKind ? TERMS[nextKind].title : "ทบทวนทั้ง 11 แม่แบบ แล้วเลือกเรื่องที่พบในพื้นที่มาวาด CLD";
      return { id, layout:"bookPattern", patternKind: kind, pattern, diagram, example: i, heading,
        title: pattern.title, kicker: title, accent:field.accent, credit: pattern.source,
        maxSteps: i ? 1 : graph.steps.length+1, follow: !i ? "ดูตัวอย่าง" : nextKind ? "แม่แบบถัดไป" : "สรุป 11 แม่แบบ",
        notes:{
          keyMessage: pattern.takeaway,
          script: [names(kind).join(" · "), pattern.intro, pattern.notes || "", "s หมายถึงทิศเดียวกัน (+) และ o หมายถึงทิศตรงข้าม (−)",
            i ? "ชวนดู CLD คู่กับกราฟ BOT แล้วหาว่าวงจรไหนอธิบายแนวโน้มแต่ละช่วง" : "ให้ผู้เรียนออกเสียงความสัมพันธ์ทีละเส้น โดยถือว่าปัจจัยอื่นคงที่", ...lines,
            i ? "เส้นกราฟแสดงแนวโน้มที่คาดจากโครงสร้างนี้ ลองถามว่าจะใช้ข้อมูลอะไรตรวจสอบ" : "เมื่อครบวง ให้ทายแนวโน้มก่อนเปิดกราฟ เส้นแสดงสมมติฐานเชิงคุณภาพ", pattern.source].join("\n"),
          prompt:pattern.ask, transition:segue
        }
      };
    });
    return [intro, ...pair];
  }

  function introSlide(s) {
    const t = TERMS[s.key];
    return `<section class="st2-study st2-pattern-intro">
      <header>
        <div>System Archetypes <span>${String(s.number).padStart(2,"0")} / ${FIELD_CASES.length}</span></div>
        <h2 lang="en">${esc(t.english)}</h2>
        <h3>${esc(t.thai)}</h3>
      </header>
      <blockquote><span aria-hidden="true">“</span><div><strong>เสียงสะท้อนที่มักได้ยิน</strong>${esc(t.voice)}</div></blockquote>
      <div class="st2-pattern-reading">
        <div><h4>ภาพรวมของสิ่งที่เกิดขึ้น</h4><p>${esc(t.micro)}</p></div>
        <div><h4>จุดเริ่มต้นของการคลี่คลาย</h4><p>${esc(t.start)}</p></div>
      </div>
    </section>`;
  }

  function reviewSlide(s) {
    const labels = ["รูปแบบของสถานการณ์","เสียงสะท้อนที่มักได้ยิน","ภาพรวมของสิ่งที่เกิดขึ้น (ประโยคจำสั้น)","จุดเริ่มต้นของการคลี่คลาย"];
    const rows = s.keys.map((key, i) => {
      const t = TERMS[key];
      const values = [`<span>${String(s.offset+i+1).padStart(2,"0")}</span><strong>${esc(t.thai)}</strong><small lang="en">${esc(t.english)}</small>`,
        `“${esc(t.voice)}”`, esc(t.micro), esc(t.start)];
      return `<tr>${values.map((v,n) => `<td data-label="${labels[n]}">${v}</td>`).join("")}</tr>`;
    });
    return `<section class="st2-study st2-pattern-review">
      <header><div>System Archetypes · ทบทวนภาพรวม</div><h2>${esc(s.title)}</h2></header>
      <table><thead><tr>${labels.map(t=>`<th scope="col">${t}</th>`).join("")}</tr></thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </section>`;
  }


  function theorySlide(s,exporting) {
    return `<section class="st2-study st2-theory">
      <header><div>${esc(s.kicker)}</div><h2>${esc(s.title)}</h2><p>${esc(s.intro)}</p></header>
      <div class="st2-theory-list">${s.keys.map(key => {
        const target = SLIDES.findIndex(p=>p.layout==="patternIntro" && p.key===key);
        const row = `<strong>${esc(name(key))}${extra(key)?" *":""}${TERMS[key] ? `<small>${esc(TERMS[key].thai)}</small>` : ""}</strong><span><b>${esc(names(key).join(" · "))}</b>${esc(theories[key][1])}</span>`;
        return !exporting && target>=0 ? `<button type="button" data-st2-go="${target}">${row}</button>` : `<div>${row}</div>`;
      }).join("")}</div>
    </section>`;
  }

  const shade = code => "var(--st2-" + (code==="d" ? "delay" : code) + ")";
  // Figure 2.1 uses opposite directions for two symptoms. Separate the axes
  // so the intersection of different units cannot suggest a break-even point.
  function pairedPlot({series,markers}, shown) {
    const rows = series.map(([title,c,d],i)=>{
      const y=135+i*129;
      const trend=i ? "M0 90 Q75 90 100 8":"M0 9 Q75 9 100 91";
      return `<g>
        <text x="8" y="${y-94}" font-size="15.5" font-weight="700" fill="${shade(c)}">${esc(title)}</text>
        <path d="M12 ${y-82}v82h353" stroke="currentColor" stroke-width="1.35" fill="none"/>
        <text x="369" y="${y+15}" text-anchor="end" font-size="13" fill="currentColor">เวลา</text>
        ${shown?`<g transform="translate(12 ${y}) scale(3.5 -.85)" fill="none">
          <path d="${trend}" vector-effect="non-scaling-stroke" stroke="var(--st2-muted)" stroke-width="1.45" stroke-dasharray="4 3"/>
          <path class="st2-bot-curve" pathLength="1" d="${esc(d)}" stroke="${shade(c)}" stroke-width="3.3" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
        </g>`:'<text x="190" y="'+(y-33)+'" fill="var(--st2-muted)" text-anchor="middle" font-size="16">หลังแก้แต่ละครั้ง เส้นจะไปทางไหน?</text>'}
      </g>`;
    }).join("");
    const actions = markers.map(([x,y,t],i)=>{
      const cx=12+3.5*x, first=135-y*.85,second=264-[44,33,22][i]*.85;
      return `<g class="st2-bot-mark" style="--at:${x*18}ms">
        <text x="${cx}" y="19" font-size="14.5" text-anchor="middle" fill="currentColor" font-weight="600">${esc(t)}</text>
        <path d="M${cx} 26 V${second}" stroke="currentColor" stroke-dasharray="2 4" stroke-width="1.15"/>
        <circle cx="${cx}" cy="${first}" r="4" fill="var(--st2-r)"/>
        <circle cx="${cx}" cy="${second}" r="4" fill="var(--st2-b)"/>
      </g>`;
    }).join("");
    return `<svg viewBox="0 0 382 286" role="img" aria-label="แนวโน้มข้อร้องเรียนและกำไรหลังแก้ปัญหาแต่ละครั้ง" xmlns="http://www.w3.org/2000/svg">${rows}${shown?actions:""}</svg>`;
  }


  function plot({series, markers=[]}, shown, replay, paired) {
    const legend = series.map(([s,c],i)=>`<span style="--line:${shade(c)}" class="line-${i}">${esc(s)}</span>`).join("");
    // Normalized coordinates use a bottom-left origin. Keep labels and strokes unscaled.
    const lines = series.map(([s,c,d],i)=>`<path class="st2-bot-curve" pathLength="1" d="${esc(d)}"
      transform="translate(33 210) scale(3.22 -1.8)" fill="none" stroke="${shade(c)}"
      stroke-width="3.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round">
      <title>${esc(s)}</title></path>`).join("");
    const marks = markers.map(([x,y,text])=>{
      const cx=33+x*3.22, cy=210-y*1.8, labelY=cy<52?cy+36:cy-30;
      return `<g class="st2-bot-mark" style="--at:${x*18}ms">
        <path d="M${cx} ${cy} V${labelY+(cy<52?-14:5)}" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="${cx}" cy="${cy}" r="4.6" fill="currentColor" stroke="var(--st2-canvas)" stroke-width="1.5"/>
        <text x="${Math.min(313,Math.max(cx,69))}" y="${labelY}" text-anchor="middle" font-weight="650" font-size="14">${esc(text)}</text></g>`;
    }).join("");
    const frame = paired ? pairedPlot({series,markers},shown) : `<div class="st2-book-series">${legend}</div>
      <svg viewBox="0 0 382 245" role="img" aria-label="${esc(series.map(x=>x[0]).join(" · "))} ตามเวลา" xmlns="http://www.w3.org/2000/svg">
        <g stroke="var(--st2-border)" stroke-dasharray="4 5"><path d="M33 75H355 M33 120H355 M33 165H355"/></g>
        <path d="M33 19V210H366 M27 26L33 18L39 26 M358 204L366 210L358 216" fill="none" stroke="var(--st2-ink-2)" stroke-width="1.8"/>
        <g font-size="14" fill="var(--st2-muted)"><text x="6" y="18">สูง</text><text x="6" y="211">ต่ำ</text><text x="363" y="233" text-anchor="end">เวลา</text></g>
        ${shown?lines+marks:'<text x="195" y="113" text-anchor="middle" fill="var(--st2-ink-2)" font-size="18" font-weight="600">ลองวาดเส้นที่คาดไว้</text><text x="195" y="141" text-anchor="middle" fill="var(--st2-muted)" font-size="15">จุดเปลี่ยนจะเกิดขึ้นเมื่อไร?</text>'}
      </svg>`;
    return `<div class="st2-book-plot">${frame}
      <div class="st2-plot-caption">${paired ? "กราฟสมมติ · เส้นประคือแนวโน้มโดยรวม" : "แนวโน้มสมมติ · อ่านทิศทางของแต่ละเส้น"}${replay ? '<button type="button" id="st2BotReplay">เล่นซ้ำ ↻</button>' : ""}</div>
    </div>`;
  }

  const label = n => n.label.replace(/\n/g,"");
  function guidance(s,step) {
    const {graph:g} = s.diagram;
    const active = g.steps[step-1];
    if (!active) return ["อ่านกราฟ",s.pattern.takeaway];
    if (step===g.steps.length) return ["ทายแนวโน้ม",s.pattern.ask];
    const {node,edge,polarity,loop,loopName} = active;
    if (node) return ["ตัวแปร",label(node)+" · เราจะใช้ข้อมูลอะไรบอกว่าตัวแปรนี้เพิ่มขึ้นหรือลดลง?"];
    if (edge) return ["ลูกศร",label(g.nodes[edge.from])+" → "+label(g.nodes[edge.to])+" · ถ้าต้นทางเพิ่มและปัจจัยอื่นคงที่ ปลายทางจะเปลี่ยนไปทางไหน?"];
    if (polarity) return ["ทิศทาง",label(g.nodes[polarity.from])+" → ("+polarity.sign+") "+label(g.nodes[polarity.to])+" · "+
      (polarity.sign==="+"?"เปลี่ยนไปในทิศเดียวกัน":"เปลี่ยนไปคนละทิศ")+(polarity.delay?" · || ต้องรอจึงเห็นผล":"")];
    if (loop) return [loop.id+" · "+(loop.negatives%2?"ปรับสมดุล":"เสริมแรง"), "มีเครื่องหมายลบ "+loop.negatives+" ตัว ลองอ่านตามลูกศรให้ครบวงแล้วตั้งชื่อจากผลที่ย้อนกลับมา"];
    return [loopName.id+" · "+loopName.name, loopName.route.concat(loopName.route[0]).map(n=>label(g.nodes[n])).join(" → ")];
  }
  function next(s,step) {
    if (step===s.maxSteps) return s.follow;
    const upcoming = s.diagram.graph.steps[step];
    if (!upcoming) return "เปิดกราฟ BOT";
    if (upcoming.node) return "เปิดตัวแปร";
    if (upcoming.edge) return "เปิดลูกศร";
    if (upcoming.polarity) return "เปิดเครื่องหมาย";
    return upcoming.loop ? "เปิด R/B" : "เปิดชื่อวง";
  }
  function lesson(s,state) {
    if (s.layout==="patternIntro") return introSlide(s);
    if (s.layout==="patternReview") return reviewSlide(s);
    if (s.layout==="theory") return theorySlide(s,state.exportMode);
    const step=Math.min(state.subStep,s.maxSteps), complete=step===s.maxSteps;
    // Examples have one navigable step, mapped to the fully drawn CLD and BOT.
    const frame = complete ? s.diagram.graph.steps.length + 1 : step;
    const [tag,message]=guidance(s,frame);
    const button=(n,text)=>`<button class="st2-btn${step===n?" is-active":""}" type="button" data-st2-step="${n}">${text}</button>`;
    const controls = s.example ? "" : button(1,"เริ่มใหม่")+button(s.maxSteps-1,"ครบวง")+button(s.maxSteps,"ดู BOT");
    const heading=s.example?s.heading:"The Systemic Structure Behind";
    return `<section class="st2-study st2-book${s.example?" st2-book-example":""}">
      <header><div>${esc(heading)} · ${esc(s.kicker)}<span class="st2-thai-names">${esc(names(s.patternKind).join(" · "))}</span></div><h2>${esc(s.title)}</h2><p>${esc(s.pattern.intro)}</p></header>
      <div class="st2-book-pair">
        <section class="st2-book-cld">
          <div class="st2-book-label"><strong>วงจรเหตุและผล <span>CLD</span></strong>
            ${state.exportMode?"":`<div>${controls}<button id="st2ZoomMap" aria-pressed="${state.mapZoom}" class="st2-btn">${state.mapZoom?"ย่อภาพ":"ขยายภาพ"}</button></div>`}
          </div>
          <div class="st2-book-graph${state.mapZoom?" is-large":""}">${s.diagram.render(frame)}</div>
          <div class="st2-book-signs"><span>+ ทิศเดียวกัน</span><span>− ทิศตรงข้าม</span><span>|| ผลล่าช้า</span></div>
        </section>
        <section class="st2-book-bot">
          <div class="st2-book-label"><strong>พฤติกรรมตามเวลา <span>BOT</span></strong></div>
          ${plot(s.pattern.bot,complete,complete&&!s.example&&!state.exportMode,s.id==="fixes-that-fail")}
        </section>
      </div>
      <div class="st2-book-tip" aria-live="polite"><strong>${esc(tag)}</strong><span>${esc(message)}</span></div>
    </section>`;
  }
  addLessons();
  root.RACM_ST2_BOOK = { theories, name, names, reference, lesson, next };
})(window);
