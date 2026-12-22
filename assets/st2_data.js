/* ==========================================================================
   RACM 303 (2569) — ST2: System Archetypes Curriculum Data (180 min)
   Session: อ. 22 ธ.ค. 2569 · 13.00–16.30 น. · ห้อง 2C2-03 · นศพ.ปี 3 (169 คน)
   Exercises adapted from Kim & Anderson (1998), "Systems Archetype Basics: From Story to Structure"
   8 workbook archetypes + 3 ST2 extensions (Attractiveness Principle, Capability Trap, Accidental Adversaries)
   ========================================================================== */
(function (root) {
  "use strict";

  // Keep the same Thai-first titles on slides, cards, worksheets and quizzes.
  const term = (thai, english, theme, micro) => ({
    thai, english, theme, micro, title: `${thai} (${english})`
  });
  const TERMS = {
    A: term("ขีดจำกัดและการเติบโต", "Limits & Growth",
      "อยากโตแต่ติดเพดาน", "ยิ่งเร่งเครื่องโดยไม่แก้คอขวด ระบบยิ่งต้านกลับ"),
    limitsToGrowth: term("ขีดจำกัดของความสำเร็จ", "Limits to Success",
      "ยิ่งเร่งเครื่อง ยิ่งชนเพดาน", "ยิ่งโหมใช้วิธีเดิมที่เคยสำเร็จ ยิ่งพุ่งชนเพดานข้อจำกัดที่มองไม่เห็น"),
    growthUnderinvestment: term("โตแต่ไม่ลงทุนขยายฐาน", "Growth & Underinvestment",
      "ขยายยอดแต่ไม่ขยายฐาน", "กั๊กการลงทุนในวันที่กำลังจะโต จนคุณภาพตกและเสียโอกาสเติบโตจริง"),
    attractivenessPrinciple: term("ข้อจำกัดหลายด้านพร้อมกัน", "Attractiveness Principle",
      "ติดคอขวดรอบด้าน ต้องกล้าเลือก", "ชนเพดานหลายด้านพร้อมกัน แก้ทุกจุดไม่ได้ ต้องเลือกสละเพื่อไปต่อ"),
    B: term("ทางลัดและกับดักขีดความสามารถ", "Quick Fixes & Traps",
      "สุขชั่วคราว หนี้ระบบทบต้น", "แก้ผ้าเอาหน้ารอดวันนี้ สร้างปัญหาทบต้นในวันหน้า"),
    fixesThatFail: term("แก้ปัญหาแบบลิงแก้แห", "Fixes That Fail",
      "ดับไฟตรงหน้า ทิ้งระเบิดไว้ข้างหลัง", "ทางแก้ที่เห็นผลไวในวันนี้ แอบสร้างผลข้างเคียงที่กลับมาซ้ำเติมหนักกว่าเดิม"),
    shiftingTheBurden: term("ผลักภาระ / เสพติดทางลัด", "Shifting the Burden",
      "กินยาแก้ปวดจนลืมวิธีรักษา", "พึ่งทางลัดดับแต่อาการเฉพาะหน้า จนความสามารถในการแก้ที่ต้นเหตุฝ่อลง"),
    erodingGoals: term("มาตรฐานที่ค่อย ๆ กร่อนลง", "Drifting / Eroding Goals",
      "ขยับเป้าเตี้ยลงมาหาผลงาน", "เมื่อทำผลงานให้ถึงเป้ามันยาก ก็แอบลดมาตรฐานลงเรื่อย ๆ แบบกบต้ม"),
    capabilityTrap: term("กับดักขีดความสามารถเสื่อมถอย", "Capability Trap",
      "ยุ่งเลื่อยไม้จนไม่มีเวลาลับเลื่อย", "โหมปั่นงานด่วนจนไม่พัฒนาคนและระบบ ยิ่งขยันทำ ขีดความสามารถยิ่งพัง"),
    C: term("การแข่งขัน ทรัพยากรร่วม และความขัดแย้ง", "Competition & Commons",
      "รอดเดี่ยวแต่พังหมู่", "ต่างฝ่ายต่างทำสิ่งที่สมเหตุสมผลในมุมตัวเอง แต่ผลรวมพังทั้งกระดาน"),
    escalation: term("การตอบโต้บานปลาย", "Escalation",
      "สงครามเกทับไม่รู้จบ", "ผลัดกันเอาคืนเพื่อไม่ให้เสียเปรียบ จนบานปลายและเจ็บหนักทั้งสองฝ่าย"),
    successToSuccessful: term("ผู้ชนะกินรวบ", "Success to the Successful",
      "ดาวรุ่งกินรวบ ดาวร่วงหมดโอกาส", "ระบบเททรัพยากรให้ผู้ที่นำก่อน จนคนชนะยิ่งทิ้งห่าง คนตามยิ่งแพ้ซ้ำ"),
    tragedyOfCommons: term("โศกนาฏกรรมทรัพยากรส่วนรวม", "Tragedy of the Commons",
      "ต่างคนต่างตักจนบ่อน้ำแห้ง", "ต่างคนต่างเร่งตักตวงของส่วนรวมเพื่อตัวเอง จนสุดท้ายล่มสลายไม่เหลือให้ใคร"),
    accidentalAdversaries: term("พันธมิตรเป็นศัตรูโดยไม่ตั้งใจ", "Accidental Adversaries",
      "แก้บ้านเราแต่ไปพังบ้านเพื่อน", "เริ่มจากจับมือเป็นคู่ค้า แต่ทางลัดแก้ปัญหาของแต่ละฝ่ายดันไปทำลายกันเอง")
  };
  // ชื่อวิชาการ ภาษาพูด และสำนวนช่วยจำของห้องเรียนนี้
  const thaiNames = {
    limitsToGrowth: ["ขีดจำกัดของความสำเร็จ", "ยิ่งโตยิ่งช้า", "ชนเพดาน"],
    growthUnderinvestment: ["การเติบโตที่ลงทุนไม่เพียงพอ", "โตแต่ไม่ลงทุนขยายฐาน", "ตัวโตแต่เสื้อคับ"],
    attractivenessPrinciple: ["หลักความดึงดูด", "ข้อจำกัดหลายด้านพร้อมกัน", "กดหัว ท้ายกระดก"],
    fixesThatFail: ["การแก้ปัญหาที่ส่งผลย้อนกลับ", "ยิ่งแก้ยิ่งแย่", "ลิงแก้แห"],
    shiftingTheBurden: ["การผลักภาระ", "พึ่งทางลัดจนติด", "กินยาแก้ปวดจนลืมรักษา"],
    erodingGoals: ["การลดระดับเป้าหมาย", "มาตรฐานค่อย ๆ ลดลง", "เลื่อนเส้นชัยเข้าหาตัว"],
    capabilityTrap: ["กับดักขีดความสามารถเสื่อมถอย", "ยิ่งเร่งยิ่งพัฒนาไม่ทัน", "ไม่มีเวลาลับเลื่อย"],
    escalation: ["การตอบโต้บานปลาย", "ต่างฝ่ายต่างเกทับ", "ขิงก็รา ข่าก็แรง"],
    successToSuccessful: ["ความได้เปรียบสะสมของผู้ชนะ", "คนได้ก่อนยิ่งได้เพิ่ม", "ผู้ชนะกินรวบ"],
    tragedyOfCommons: ["โศกนาฏกรรมทรัพยากรส่วนรวม", "ยิ่งแย่งใช้ยิ่งขาด", "ต่างคนต่างตักจนบ่อแห้ง"],
    accidentalAdversaries: ["พันธมิตรเป็นศัตรูโดยไม่ตั้งใจ", "ต่างฝ่ายต่างขัดขากัน", "จากคู่คิดเป็นคู่กรณี"]
  };
  for (const [kind,names] of Object.entries(thaiNames)) TERMS[kind].names = names;
  const atlasCell = t => `<strong>${t.names[0]}</strong> (${t.english})<br><span class="st2-alias">${t.names.slice(1).join(" · ")}</span>`;
  const titleCell = t => `<strong>${t.thai}</strong> (${t.english})`;

  // Stable targets keep the agenda and direct links independent of slide numbers.
  const AGENDA = [
    { id: "orientation", th: "ตั้งต้นจากสิ่งที่อยากสร้าง", en: "The Creative Orientation" },
    { id: "borneo", th: "จากแมวบอร์เนียวสู่การคิดเชิงระบบเพื่อแก้ปัญหาซับซ้อน", en: "Conventional vs. Systems Thinking · Types of Problems" },
    { id: "stories", th: "เมื่อความตั้งใจดีอย่างเดียวยังไม่พอ", en: "Good Intentions Are Not Enough" },
    { id: "iceberg", th: "จากภูเขาน้ำแข็งสู่วงจรรถติดของเมือง A และ B", en: "The Iceberg · City A and City B" },
    { id: "cld-intro", th: "เรียนภาษาของการคิดเชิงระบบด้วย CLD และแม่แบบระบบ", en: "Language of Systems Thinking" },
    { id: "field-guide", th: "สังเคราะห์เหตุการณ์ภาคสนามเป็น CLD และนำเสนอ", en: "Fieldwork · 60 min + 7 min per group" },
    { id: "mental", th: "สำรวจอิทธิพลของกรอบความคิด", en: "The Power of Mental Models" },
    { id: "s32-act4-div", th: "วินิจฉัยจุดคานงัด", en: "Leverage Points" },
    { id: "change", th: "นำการเปลี่ยนแปลงเชิงระบบ", en: "Leading Systems Change" },
    { id: "s45-humility", th: "สรุปและสะท้อนการเรียนรู้", en: "Closing" }
  ];

  // 14 Verified Academic References (all real original URLs / DOIs checked)
  const REFERENCES = [
    {
      apa: 'Botwright, S., Teerawattananon, Y., Yongphiphatwong, N., Phannajit, J., Chavarina, K. K., Sutawong, J., Nguyen, L. K. N., et al. (2025). Understanding healthcare demand and supply through causal loop diagrams and system archetypes: policy implications for kidney replacement therapy in Thailand. <em>BMC Medicine</em>, 23(1), 231.',
      url: "https://doi.org/10.1186/s12916-025-04054-6",
      label: "doi.org/10.1186/s12916-025-04054-6"
    },
    {
      apa: 'Braun, W. (2002). <em>The system archetypes</em>. System Dynamics Society / University of Calgary.',
      url: "https://www.researchgate.net/publication/265348674_The_System_Archetypes_The_System_Archetypes",
      label: "researchgate.net/publication/265348674"
    },
    {
      apa: 'de Savigny, D., &amp; Adam, T. (Eds.). (2009). <em>Systems thinking for health systems strengthening</em>. Alliance for Health Policy and Systems Research, World Health Organization.',
      url: "https://www.gov.uk/research-for-development-outputs/systems-thinking-for-health-systems-strengthening",
      label: "gov.uk/.../systems-thinking-for-health-systems-strengthening"
    },
    {
      apa: 'Goodman, M., &amp; Kim, D. H. (1992). The "attractiveness principle": Trying to be all things to all people. <em>The Systems Thinker</em>. Pegasus Communications.',
      url: "https://thesystemsthinker.com/the-attractiveness-principle-trying-to-be-all-things-to-all-people/",
      label: "thesystemsthinker.com/...attractiveness-principle"
    },
    {
      apa: 'Hardin, G. (1968). The tragedy of the commons. <em>Science</em>, 162(3859), 1243–1248.',
      url: "https://doi.org/10.1126/science.162.3859.1243",
      label: "doi.org/10.1126/science.162.3859.1243"
    },
    {
      apa: 'Kim, D. H. (1992). <em>Systems archetypes I: Diagnosing systemic issues and designing high-leverage interventions</em>. Pegasus Communications.',
      url: "https://thesystemsthinker.com/",
      label: "thesystemsthinker.com"
    },
    {
      apa: 'Kim, D. H., &amp; Anderson, V. (1998). <em>Systems archetype basics: From story to structure</em>. Pegasus Communications.',
      url: "https://thesystemsthinker.com/wp-content/uploads/2016/03/Systems-Archetypes-Basics-WB002E.pdf",
      label: "The Systems Thinker · WB002E (PDF)"
    },
    {
      apa: 'Leerapan, B., Teekasap, P., Urwannachotima, N., Jaichuen, W., Chiangchaisakulthai, K., Udomaksorn, K., et al. (2021). System dynamics modelling of health workforce planning to address future challenges of Thailand\'s Universal Health Coverage. <em>Human Resources for Health</em>, 19(1), 31.',
      url: "https://doi.org/10.1186/s12960-021-00572-5",
      label: "doi.org/10.1186/s12960-021-00572-5"
    },
    {
      apa: 'Meadows, D. H. (1999). <em>Leverage points: Places to intervene in a system</em>. The Sustainability Institute.',
      url: "https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/",
      label: "donellameadows.org/.../leverage-points"
    },
    {
      apa: 'Ostrom, E. (1990). <em>Governing the commons: The evolution of institutions for collective action</em>. Cambridge University Press.',
      url: "https://doi.org/10.1017/CBO9780511807763",
      label: "doi.org/10.1017/CBO9780511807763"
    },
    {
      apa: 'Peters, D. H. (2014). The application of systems thinking in health: why use systems thinking? <em>Health Research Policy and Systems</em>, 12, 51.',
      url: "https://doi.org/10.1186/1478-4505-12-51",
      label: "doi.org/10.1186/1478-4505-12-51"
    },
    {
      apa: 'Repenning, N. P., &amp; Sterman, J. D. (2001). Nobody ever gets credit for fixing problems that never happened: Creating and sustaining process improvement. <em>California Management Review</em>, 43(4), 64–88.',
      url: "https://doi.org/10.2307/41166101",
      label: "doi.org/10.2307/41166101"
    },
    {
      apa: 'Repenning, N. P., &amp; Sterman, J. D. (2002). Capability traps and self-confirming attribution errors in the dynamics of process improvement. <em>Administrative Science Quarterly</em>, 47(2), 265–295.',
      url: "https://doi.org/10.2307/3094806",
      label: "doi.org/10.2307/3094806"
    },
    {
      apa: 'Senge, P. M. (2006). <em>The fifth discipline: The art and practice of the learning organization</em> (Rev. ed.). Currency Doubleday.',
      url: "https://books.google.com/books/about/Systems_Thinking_for_Health_Systems_Stre.html?id=dyydaVwf4WkC",
      label: "ISBN 978-0-385-51725-6 (orig. 1990)"
    },
    {
      apa: 'Stroh, D. P. (2015). <em>Systems thinking for social change</em>. Chelsea Green Publishing. · Wolstenholme, E. F. (2003). Towards the definition and use of a core set of archetypal structures in system dynamics. <em>System Dynamics Review</em>, 19(1), 7–26.',
      url: "https://doi.org/10.1002/sdr.259",
      label: "doi.org/10.1002/sdr.259"
    }
  ];

  // Fix Senge URL note (clean direct reference without mis-linking to WHO book)
  REFERENCES[13].url = "";
  REFERENCES[13].label = "ISBN 978-0-385-51725-6 (orig. 1990)";

  // 6 Interactive Diagnostic Quiz Cases (Clinical & Thai Health Systems)
  const QUIZ_CASES = [
    {
      id: "q1",
      tag: "กรณีที่ 1 · คลินิก & ยา",
      title: "จ่ายยาปฏิชีวนะครอบคลุมกว้างเพื่อจบเคสไว",
      stem: "ในห้องตรวจ OPD ที่มีผู้ป่วยวันละ 90 คน แพทย์เลือกจ่ายยาปฏิชีวนะชนิดครอบคลุมกว้างในผู้ป่วยอาการคล้ายหวัดเพื่อให้ผู้ป่วยสบายใจและตรวจจบเร็ว ระยะสั้นจำนวนคนไข้กลับมาซ้ำลดลง แต่ 2–3 ปีต่อมาเชื้อดื้อยา (AMR) สูงขึ้น ทำให้ต้องใช้ยาแรงขึ้นและผู้ป่วยกลับมาติดเชื้อซ้ำหนักกว่าเดิม",
      options: [TERMS.fixesThatFail.title, TERMS.successToSuccessful.title, TERMS.escalation.title, TERMS.erodingGoals.title],
      correct: 0,
      archetype: TERMS.fixesThatFail.title,
      micro: TERMS.fixesThatFail.micro,
      explanation: "การจ่ายยาแรงคือ Quick Fix ที่กดอาการปัญหา (B1) ได้ไวมาก แต่มีผลข้างเคียงที่ล่าช้า (||) คือเชื้อดื้อยา (R1) ซึ่งย้อนกลับมาทำให้อาการปัญหาหนักกว่าเดิมในระยะยาว — คานงัดคือเปลี่ยนจากจ่ายเพื่อความอุ่นใจชั่วคราวเป็น Antibiotic Stewardship & การสื่อสารผู้ป่วย"
    },
    {
      id: "q2",
      tag: "กรณีที่ 2 · โรงพยาบาลชุมชน",
      title: "รอคอยนานจนกลายเป็น 'เรื่องปกติ'",
      stem: "รพช. ตั้งเป้าเวลารอตรวจ OPD ไม่เกิน 60 นาที แต่เมื่อคนไข้เพิ่มเป็น 2 เท่า เวลารอพุ่งเป็น 150 นาที ทีมจึงค่อยๆ ขยับเกณฑ์รับได้เป็น 120 นาที แล้วเป็น 180 นาที โดยบอกว่า 'โรงพยาบาลรัฐก็รอแบบนี้แหละ' ทำให้แรงกดดันในการปรับระบบคัดกรองลดหายไป",
      options: [TERMS.tragedyOfCommons.title, TERMS.erodingGoals.title, TERMS.accidentalAdversaries.title, TERMS.escalation.title],
      correct: 1,
      archetype: TERMS.erodingGoals.title,
      micro: TERMS.erodingGoals.micro,
      explanation: "เมื่อเกิดช่องว่างระหว่างเป้า (60 นาที) กับความเป็นจริง (150 นาที) ระบบเลือกปิดช่องว่างผ่านวงจร B2 ที่เร็วกว่า (ลดมาตรฐาน!) แทนวงจร B1 ที่ต้องลงทุนเวลาปรับระบบจริง — สัญญาณเตือนคือประโยค 'ใครๆ เขาก็รอแบบนี้'"
    },
    {
      id: "q3",
      tag: "กรณีที่ 3 · คุณภาพบริการ",
      title: "ยุ่งจนไม่มีเวลาปรับปรุงระบบ",
      stem: "ทีมพยาบาลคลินิก NCD ทำงานหนักขึ้นเรื่อยๆ เพราะผู้ป่วยควบคุมน้ำตาลไม่ได้เพิ่มสูง ทีมจึงงดประชุมทบทวนเคส งดเยี่ยมบ้านเชิงรุก และลดเวลาสอนผู้ป่วย เพื่อรีบเคลียร์คิวตรวจให้หมดทุกวัน ยิ่งทำแบบนี้ 6 เดือนต่อมาผู้ป่วยกลับมาแอดมิตมากขึ้น และทีมยิ่งไม่มีเวลาปรับระบบมากขึ้นอีก",
      options: [TERMS.limitsToGrowth.title, TERMS.successToSuccessful.title, TERMS.capabilityTrap.title, TERMS.escalation.title],
      correct: 2,
      archetype: TERMS.capabilityTrap.title,
      micro: TERMS.capabilityTrap.micro,
      explanation: "นี่คือความตึงเครียดระหว่าง Work Harder (B1: เร่งเคลียร์คิวทันทีโดยตัดเวลาพัฒนา) กับ Work Smarter (B2: ลงทุนพัฒนาขีดความสามารถซึ่งเห็นผลช้า) ผลคือ R1 กัดกิน Capability ลงเรื่อยๆ — ทางออกคือคุ้มครองเวลาปรับปรุงระบบและยอมรับช่วง Worse-Before-Better"
    },
    {
      id: "q4",
      tag: "กรณีที่ 4 · รพช. ↔ รพ.สต.",
      title: "สองทีมที่อยากช่วยผู้ป่วยแต่กลับขัดแย้งกัน",
      stem: "หลังถ่ายโอน รพ.สต. ไป อบจ. ทีม รพช. กังวลว่าคุณภาพคุมเบาหวานจะตก จึงออกกติกาให้ผู้ป่วยต้องมารับยาที่ รพช. แทนเพื่อลดความเสี่ยง ด้าน รพ.สต. เห็นว่าคนไข้ลดลงและถูกไม่ไว้วางใจ จึงหันไปเน้นงานโครงการที่เห็นตัวเลขไวในชุมชนและลดการส่งข้อมูลกลับ รพช. สุดท้ายทั้งสองฝ่ายเหนื่อยและผู้ป่วยตกหล่นมากขึ้น",
      options: [TERMS.accidentalAdversaries.title, TERMS.fixesThatFail.title, TERMS.attractivenessPrinciple.title, TERMS.erodingGoals.title],
      correct: 0,
      archetype: TERMS.accidentalAdversaries.title,
      micro: TERMS.accidentalAdversaries.micro,
      explanation: "เดิมที รพช. และ รพ.สต. คือพันธมิตรที่มีเป้าหมายร่วมคือสุขภาพผู้ป่วย (R1) แต่มาตรการป้องกันตัวเองของแต่ละฝ่าย (B1, B2) กลับไปขัดขวางการทำงานของอีกฝ่ายโดยไม่ตั้งใจ (ลูกศร − 4 เส้น เป็นวงเสริมแรง R2) คานงัดคือทบทวน Mental Model ร่วมกันและเชื่อมข้อมูล/แรงจูงใจข้ามสังกัด"
    },
    {
      id: "q5",
      tag: "กรณีที่ 5 · ทรัพยากรร่วม",
      title: "ทุกคนสั่ง Lab & CT เพื่อความปลอดภัยของคนไข้ตน",
      stem: "แพทย์ทุกแผนกในโรงพยาบาลสั่งตรวจ Lab/CT เพิ่มขึ้นเรื่อยๆ เพราะกลัววินิจฉัยพลาดและอยากดูแลคนไข้ของตัวเองดีที่สุด ในช่วงแรกแต่ละทีมรู้สึกปลอดภัย แต่ไม่นานงบประมาณกองกลางและคิวเครื่อง CT เต็มจนผู้ป่วยฉุกเฉินตัวจริงต้องรอนานขึ้นทั้งโรงพยาบาล",
      options: [TERMS.shiftingTheBurden.title, TERMS.tragedyOfCommons.title, TERMS.growthUnderinvestment.title, TERMS.limitsToGrowth.title],
      correct: 1,
      archetype: TERMS.tragedyOfCommons.title,
      micro: TERMS.tragedyOfCommons.micro,
      explanation: "การตัดสินใจที่ 'มีเหตุผลที่สุด' ของแพทย์แต่ละคนเมื่อรวมกันกลับทำให้ทรัพยากรส่วนรวม (คิว CT & งบ UC/โรงพยาบาล) เสื่อมลงและกระทบทุกคนพร้อมกัน — ทางออกตาม Ostrom (1990) คือสร้างความโปร่งใสของข้อมูลการใช้ร่วม และกติกาเกณฑ์ข้อบ่งชี้ที่ทุกแผนกร่วมออกแบบ"
    },
    {
      id: "q6",
      tag: "กรณีที่ 6 · การจัดสรรงบ & กำลังคน",
      title: "รพ.ศูนย์ที่เก่งอยู่แล้วจึงได้งบเพิ่มเสมอ",
      stem: "ผู้บริหารจัดสรรงบพัฒนาเครื่องมือและโควตาแพทย์ใหม่ตาม 'ปริมาณผู้ป่วยและผลงานที่เด่นชัด' ส่งผลให้ รพ.ใหญ่ได้คนและงบมากขึ้น จึงดูแลเคสซับซ้อนได้ดีขึ้นและดึงคนไข้เพิ่มขึ้นอีก ส่วน รพ.สต. ที่งบน้อยและคนขาด ผลงานจึงดูตกต่ำ และยิ่งถูกตัดงบลงเรื่อยๆ ปีแล้วปีเล่า",
      options: [TERMS.escalation.title, TERMS.successToSuccessful.title, TERMS.fixesThatFail.title, TERMS.capabilityTrap.title],
      correct: 1,
      archetype: TERMS.successToSuccessful.title,
      micro: TERMS.successToSuccessful.micro,
      explanation: "งบและกำลังคนเป็นทรัพยากรจำกัดแบบ Zero-Sum (R1 โตเร่ง vs R2 ฝ่อลง) กติกาที่ผูกงบกับ 'ผลงานปริมาณในอดีต' ทำให้เกิดคำทำนายที่สร้างจริงเอง (Self-fulfilling prophecy) — เชื่อมตรงกับงานของ Leerapan et al. (2021) ที่ชี้ว่าโรงพยาบาลดึงทรัพยากรออกจากปฐมภูมิ!"
    }
  ];

  // =========================================================================
  // Discussion prompts from City A and Stroh & Paul (2025), p. 6.
  const OPENING = {
    title: "เรื่องเหล่านี้มีอะไรเหมือนกัน?",
    subtitle: "What do these stories have in common?",
    headlines: [
      "ขยายถนนแล้ว ทำไมรถยังติด?",
      "แจกอาหารแล้ว ทำไมคนยังอดอยากมากขึ้น?",
      "เพิ่มโทษจำคุกแล้ว ทำไมคนยังกลัวอาชญากรรม?",
      "ปราบยาเสพติดหนักขึ้น ทำไมคดีที่เกี่ยวกับยากลับเพิ่ม?",
      "เปิดอบรมอาชีพเพิ่ม ทำไมคนว่างงานกลับมากขึ้น?"
    ],
    source: "ดัดแปลงจาก Stroh & Paul (2025) หน้า 6 และคลิป Systems Thinking · City A"
  };

  const ICEBERG = {
    title: "ทำไมความตั้งใจดีอย่างเดียวจึงยังไม่พอ?",
    subtitle: "Why Good Intentions Are Not Enough",
    image: "assets/alma/iceberg.svg",
    context: "กรณีรถติด · City A",
    levels: [
      { th: "เหตุการณ์", en: "Events",
        question: "เช้านี้เกิดอะไรขึ้น เมืองทำอะไรเพื่อแก้ปัญหา?",
        body: "รถติดจนคนไปทำงานสาย เมืองจึงขยายถนนเพื่อให้คนเดินทางได้เร็วขึ้น" },
      { th: "รูปแบบที่เกิดซ้ำ", en: "Patterns",
        question: "หลังเปิดถนนใหม่ เวลาเดินทางเปลี่ยนไปอย่างไร?",
        body: "ช่วงแรกรถคล่องขึ้น ต่อมารถกลับมาติดอีก ลองวาดกราฟเวลาเดินทางในชั่วโมงเร่งด่วนก่อนขยายถนนและหลังเปิดใช้หลายเดือน" },
      { th: "โครงสร้างระบบ", en: "Systemic Structure",
        question: "ถ้าขับรถแล้วถึงเร็วขึ้น คุณจะยังนั่งรถเมล์ไหม?",
        body: "บางคนอาจเปลี่ยนจากนั่งรถเมล์มาขับรถเอง คนที่ขับอยู่แล้วก็อาจขับบ่อยขึ้น",
        feedback: "พอหลายคนเลือกแบบเดียวกัน รถก็อาจกลับมาติด จนเวลาที่เคยประหยัดได้หายไป" }
    ],
    prompts: [
      "ถ้าวัดผลแค่วันเปิดถนน เราอาจพลาดอะไร?",
      "เราจะเทียบเวลาเดินทางกับจำนวนรถช่วงไหนบ้าง จึงจะเห็นว่ารถกลับมาติดอีก?",
      "ถนนเปลี่ยน คนก็เปลี่ยนวิธีเดินทาง ผ่านไปอีกหกเดือน เรายังไปถึงที่ทำงานเร็วขึ้นไหม?"
    ],
    bridge: "ลองเล่าต่อว่า เมื่อถนนโล่งขึ้น ใครจะหันมาขับรถ และจะเกิดอะไรขึ้นถ้าหลายคนคิดเหมือนกัน"
  };

  // Workshop slides
  // =========================================================================
  // Fieldwork cards and the writing exercise share this order, independent of slide numbers.
  const FIELD_CASES = [
    {
      id: "s09-arch1-limits",
      layout: "archetype",
      accent: "b",
      durationMin: 3,
      kicker: "ARCHETYPE #1 · FAMILY A (LIMITS & GROWTH) · SENGE (1990) · KIM (1998)",
      title: TERMS.limitsToGrowth.title,
      subtitle: TERMS.limitsToGrowth.micro,
      theme: TERMS.limitsToGrowth.theme,
      svgKind: "limitsToGrowth",
      botKind: "limitsToGrowth",
      story: "รพ.ชุมชนเปิดคลินิกเบาหวานวันเสาร์จนคนไข้ชื่นชมและแห่มากันล้น (R1) แต่ไม่นานเวลาแพทย์/พื้นที่/ยาหมดโควตา (B1) ทำให้คุณภาพเริ่มตกและความพึงพอใจชะงัก",
      openingStory: "รพ.ชุมชนเปิดคลินิกเบาหวานวันเสาร์ คนไข้บอกต่อกันจนต้องเพิ่มรอบตรวจ หลายเดือนต่อมา แม้เปิดเพิ่มอีกหนึ่งรอบ จำนวนคนที่ตรวจได้ก็แทบเท่าเดิม",
      storyQuestion: "เคยเจอแบบนี้ตอนลงพื้นที่ไหม ช่วงแรกอะไรทำให้คนมาเพิ่ม แล้วอะไรเปลี่ยนไปในเดือนหลัง ๆ?",
      trendQuestion: "ลองวาดจำนวนคนที่ตรวจได้ในแต่ละสัปดาห์ เส้นเริ่มเปลี่ยนความชันตรงไหนเมื่อเพิ่มรอบตรวจ?",
      warning: "สัญญาณเตือน: “เมื่อก่อนวิธีนี้เวิร์กมาก ทำไมยิ่งทุ่มแรงเพิ่มอีกเท่าตัว ผลลัพธ์กลับแทบไม่ขยับ?”",
      leverage: "อย่าดันแรงขับ R1 ให้หนักขึ้น — ให้ระบุและคลายข้อจำกัดในวงจร B1 ล่วงหน้า (ก่อนชนเพดาน!)",
      notes: {
        timing: "3 นาที",
        keyMessage: "จำง่ายๆ: ไม่มีการเติบโตแบบ Exponential ใดๆ ที่ไม่มีวันชนเพดาน — จุดคานงัดอยู่ที่วงจร B ไม่ใช่ R",
        script: "แรงขับความสำเร็จ (R1) เร่งตัวจนไปชนข้อจำกัดบางอย่าง (B1) ทำให้ยิ่งออกแรงเท่าเดิม ผลตอบแทนกลับชะลอหรือหยุดโต ให้เล่าจุดเปลี่ยนก่อนเปิดกราฟ ถ้าคนพอใจมากขึ้น จะบอกต่อและกลับมาใช้บริการอย่างไร? เมื่อคนมาเพิ่ม เวลาแพทย์ต่อคนเปลี่ยนอย่างไร? ไล่ลูกศรกลับถึงความพึงพอใจ แล้วดูว่าวงใดอธิบายกราฟช่วงแรกและช่วงหลังได้",
        prompt: "จะดูข้อมูลอะไรเพื่อแยกว่าคนอยากมาน้อยลง หรืออยากมาแต่ไม่มีคิว? ถ้าเพิ่มห้องตรวจอย่างเดียวจะช่วยไหม?",
        transition: "คราวนี้ลองนั่งในที่ประชุมที่กำลังพิจารณาคำขอเพิ่มคนครับ"
      }
    },
    {
      id: "s10-arch2-gui",
      layout: "archetype",
      accent: "b",
      durationMin: 4,
      kicker: "ARCHETYPE #2 · FAMILY A · SENGE (1990) · KIM & ANDERSON (1998)",
      title: TERMS.growthUnderinvestment.title,
      subtitle: TERMS.growthUnderinvestment.micro,
      theme: TERMS.growthUnderinvestment.theme,
      svgKind: "growthUnderinvestment",
      botKind: "growthUnderinvestment",
      story: "รพ.ขยายคลินิกและยอดผู้ป่วยโตเร็ว (R1) แต่ไม่เพิ่มพยาบาลและระบบปฐมภูมิ (Delay ||) พอคิวเริ่มนาน ทีมค่อยๆ ลดมาตรฐานการรอ (B3) ทำให้ดู 'ไม่จำเป็นต้องลงทุน' (R2)",
      openingStory: "โรงพยาบาลขยายคลินิก คนมารับบริการมากขึ้นแต่พยาบาลยังเท่าเดิม คิวเริ่มยาวขึ้น ทีมต้องตัดสินใจว่าจะขอคนเพิ่มหรือปรับเกณฑ์เวลารอ",
      storyQuestion: "ถ้าเป็นคนอนุมัติคำขอ คุณจะดูอะไรเพื่อตัดสินว่าคลินิกนี้ต้องเพิ่มคนแค่ไหน?",
      trendQuestion: "วาดเวลารอจริงกับเวลารอที่ยอมรับได้ ถ้าเริ่มขอคนวันนี้ จะเห็นผลบนกราฟเดือนไหน?",
      warning: "สัญญาณเตือน: “เรายังรอได้ / ปีหน้าค่อยขอคนเพิ่มก็ได้” พร้อมๆ กับยอดผู้ป่วยเริ่มหนีหรือคุณภาพตก",
      leverage: "ยึดมั่นมาตรฐานหลัก (Hold the standard!) และลงทุนขยายขีดความสามารถล่วงหน้าก่อนความต้องการล้น",
      notes: {
        timing: "4 นาที",
        keyMessage: "อันตรายที่สุดของแม่แบบนี้คือการลดมาตรฐาน → ทำให้ 'ความรู้สึกจำเป็นต้องลงทุน' หายไป!",
        script: "ต่อยอดจาก Limits to Success: เมื่อผลงานตกเพราะกำลังคน/ระบบไม่พอ หากยอมลดมาตรฐาน (B3) แทนลงทุนเพิ่ม (B2) จะติดหล่มถาวร ให้เทียบสองเส้นทางจากช่องว่างเดียวกัน ถ้ายึดเกณฑ์เดิม ความจำเป็นที่ทีมมองเห็นจะนำไปสู่การขอคนอย่างไร? ใส่ || ระหว่างอนุมัติกับเริ่มงานจริง ถ้าผ่อนเกณฑ์แทน คำขอจะเปลี่ยนไปอย่างไร? เดินวงกลับไปหาเวลารอของคนไข้",
        prompt: "ถ้ารอจนยอดคนไข้ลดแล้วจึงพิจารณางบ เราอาจตีความตัวเลขผิดอย่างไร? ตัวชี้วัดใดจะเตือนให้ลงทุนได้ทัน?",
        transition: "ลองฟังเหตุผลของคนไข้ที่เลือกโรงพยาบาลดูบ้างครับ"
      }
    },
    {
      id: "s11-arch3-attractiveness",
      layout: "archetype",
      accent: "vio",
      durationMin: 3,
      kicker: "ARCHETYPE #3 · FAMILY A · GOODMAN & KIM (1992) · FORRESTER",
      title: TERMS.attractivenessPrinciple.title,
      subtitle: TERMS.attractivenessPrinciple.micro,
      theme: TERMS.attractivenessPrinciple.theme,
      svgKind: "attractivenessPrinciple",
      botKind: "attractivenessPrinciple",
      story: "รพ.มีชื่อเสียงว่า 'ถูก-เร็ว-เก่ง-ครบ' คนไข้จึงไหลมาไม่ขาดสาย (R1) จนชนทั้งคิวยาว (B2) และคุณภาพตก (B3) พอแก้คิวจนเร็วขึ้น คนยิ่งแห่มาใหม่จนขาดแพทย์/งบอีกด้าน (whack-a-mole!)",
      openingStory: "คนในอำเภอบอกว่าโรงพยาบาลนี้ราคาไม่แพง ตรวจเร็ว และมีแพทย์หลายสาขา พอคิวยาว ทีมจัดระบบให้รอสั้นลง ไม่นานก็เริ่มหาคิวนัดแพทย์เฉพาะทางยาก",
      storyQuestion: "ถ้าถามคนไข้ว่าอะไรทำให้เลือกที่นี่ คำตอบก่อนกับหลังปรับคิวจะต่างกันอย่างไร?",
      trendQuestion: "วาดจำนวนผู้มาใช้บริการตามเวลา แล้วทำเครื่องหมายช่วงที่คิวสั้นลงกับช่วงที่เริ่มนัดยากได้ไหม?",
      warning: "สัญญาณเตือน: วิ่งอุดรอยรั่วเหมือนเกมตีตัวตุ่น — พอแก้คิวเสร็จ คุณภาพตก; พอแก้คุณภาพเสร็จ งบบาน!",
      leverage: "ตัดสินใจเชิงยุทธศาสตร์ (Trade-off!) เลือกจุดเด่นที่ระบบจะมุ่งมั่นรักษา และกล้ากระจายภาระไปเครือข่ายปฐมภูมิ/รพ.รอง",
      notes: {
        timing: "3 นาที",
        keyMessage: "คำคมจาก Goodman & Kim (1992): 'Trying to be all things to all people' คือกับดัก — ต้องเลือก Trade-off อย่างมีสติ",
        script: "ไม่มีระบบหรือโรงพยาบาลใดเป็น 'ทุกสิ่งที่ดีที่สุดสำหรับทุกคน' ได้พร้อมกัน — ยิ่งไล่แก้ทีละข้อจำกัด ยิ่งดึงดูดคนจนล้นอีกด้าน! ให้กลุ่มตั้งชื่อตัวแปรแทนคำว่า ‘สะดวก’ และ ‘คุณภาพดี’ ถ้ารอสั้นลงจะมีคนมาเพิ่มเท่าไร? เมื่อคนมาเพิ่ม เวลาต่อรายกับคิวนัดเปลี่ยนอย่างไร? ลองตามแต่ละเส้นกลับไปยังการตัดสินใจมาใช้บริการ แล้วดูว่าข้อใดเริ่มมีผลก่อน",
        prompt: "หากต้องรักษาคุณภาพการตรวจไว้ จะเสนอให้เครือข่ายช่วยงานใด และจะรู้ได้อย่างไรว่าผู้ป่วยยังเข้าถึงบริการ?",
        transition: "ลองเปลี่ยนมุมมองมาอยู่ในห้องตรวจช่วงที่คิวแน่นครับ"
      }
    },
    {
      id: "s12-arch4-fixes",
      layout: "archetype",
      accent: "r",
      durationMin: 4,
      kicker: "ARCHETYPE #4 · FAMILY B (QUICK FIXES) · KIM & ANDERSON (1998, SEC. 2)",
      title: TERMS.fixesThatFail.title,
      subtitle: TERMS.fixesThatFail.micro,
      theme: TERMS.fixesThatFail.theme,
      svgKind: "fixesThatFail",
      botKind: "fixesThatFail",
      story: "ในกรณีสมมติ ทีมจ่ายยาปฏิชีวนะให้ผู้ป่วยหวัดจากไวรัสเพื่อจบการตรวจเร็วขึ้น (B1) สองปีต่อมาพบเชื้อดื้อยามากขึ้น จึงตั้งสมมติฐานว่าการใช้ยาเกินจำเป็นอาจทำให้ภาระรักษาการติดเชื้อแบคทีเรียเพิ่มขึ้นในภายหลัง (R1, ||)",
      openingStory: "วันที่คิวแน่น ทีมตรวจจ่ายยาปฏิชีวนะให้คนไข้หวัดที่คาดหวังจะได้ยาเพื่อให้จบการตรวจเร็ว สองปีต่อมา ทีมต้องใช้เวลาดูแลผู้ป่วยติดเชื้อแบคทีเรียดื้อยามากขึ้น",
      storyQuestion: "ทีมอยากให้ปัญหาอะไรเบาลงในวันนั้น แล้วสองปีต่อมาภาระงานส่วนไหนเปลี่ยนไป?",
      trendQuestion: "ถ้าวาดภาระงานของทีมตั้งแต่เริ่มจ่ายยาถึงสองปีถัดมา เส้นที่คาดหวังกับเส้นที่อาจเกิดขึ้นต่างกันตรงไหน?",
      warning: "สัญญาณเตือน: “ทำไมเราแก้เรื่องนี้แล้วเมื่อปีก่อน ปีนี้มันกลับมาแรงกว่าเดิม?” (กราฟซิกแซ็กไต่ขึ้น!)",
      leverage: "ยอมรับผลข้างเคียงที่มองไม่เห็น ขยายกรอบเวลาประเมินให้ยาวพอ และจับคู่วิธีแก้ระยะสั้นกับแผนจัดการต้นเหตุ",
      notes: {
        timing: "4 นาที",
        keyMessage: "หัวใจคือ Delay || : ตอนจ่าย Fix เรารู้สึกเป็นฮีโร่ แต่ตอนผลข้างเคียงมาถึง มักเปลี่ยนทีมผู้รับผิดชอบไปแล้ว!",
        script: "วิธีแก้เฉพาะหน้า (B1) กดอาการได้เร็ว แต่สร้างผลข้างเคียงที่ล่าช้า (R1) ให้ปัญหาเดิมกลับมาหนักกว่าเดิม ชวนเติมประโยค ‘เมื่อ ___ มากขึ้น ทีมจึง ___ ตอนแรก ___ แต่ต่อมา ___’ ถามว่าเส้นไหนมีผลทันทีและเส้นไหนต้องใส่ || ย้ำว่ายาปฏิชีวนะไม่รักษาหวัดจากไวรัส ผลระยะสั้นที่ทีมคาดคือเวลาตรวจที่ลดลง ส่วนความเชื่อมโยงกับภาระงานภายหลังยังต้องตรวจสอบ",
        prompt: "ต้องดูข้อมูลการใช้ยา การดื้อยา และภาระงานอะไรบ้าง? มีเหตุอื่นที่ทำให้เคสหนักเพิ่มขึ้นในสองปีนี้ไหม?",
        transition: "ลองอ่านภาพลิงแก้แหด้วยวง B1 และ R1 ที่เพิ่งวาดไป"
      }
    },
    {
      id: "s13-arch5-shifting",
      layout: "archetype",
      accent: "r",
      durationMin: 4,
      kicker: "ARCHETYPE #5 · FAMILY B · KIM & ANDERSON (1998, SEC. 3)",
      title: TERMS.shiftingTheBurden.title,
      subtitle: TERMS.shiftingTheBurden.micro,
      theme: TERMS.shiftingTheBurden.theme,
      svgKind: "shiftingTheBurden",
      botKind: "shiftingTheBurden",
      story: "ห้องฉุกเฉินล้น → รพ.แก้ด้วยเปิด OT & ขยายเตียง ER ชั่วคราว (B1) แทนเสริมกำลังปฐมภูมิและคุม NCD (B2) → ผลคือทั้งงบและคนถูกดูดมา ER และชุมชนยิ่งพึ่ง ER (R1)",
      openingStory: "ห้องฉุกเฉินแน่น โรงพยาบาลเปิดเตียงชั่วคราวและขอให้ทีมขึ้นเวรเพิ่ม หลายเดือนต่อมา ตารางเวรพิเศษยังเต็ม ส่วนการนัดติดตามคนไข้โรคเรื้อรังในชุมชนเริ่มห่างออกไป",
      storyQuestion: "เมื่อคนชุดเดียวกันขึ้นเวรเพิ่ม งานไหนยังทำได้เหมือนเดิม งานไหนทำได้น้อยลง?",
      trendQuestion: "ลองวาดความแออัดในห้องฉุกเฉินกับชั่วโมงติดตามผู้ป่วยในชุมชน เส้นไหนเปลี่ยนก่อนหลังเปิดเวรเพิ่ม?",
      warning: "สัญญาณเตือน: ต้องใช้ 'มาตรการฉุกเฉิน/ชั่วคราว' ซ้ำไปเรื่อยๆ และเริ่มขาดมันไม่ได้แล้ว (Addiction!)",
      leverage: "เน้นลงทุนเสริมแรงในวงจรต้นเหตุ (B2) ให้แข็งแรงจริง พร้อมค่อยๆ ลดการพึ่งพาทางแก้ปลายเหตุ (B1) — ห้ามตัด B1 ห้วนๆ ก่อน B2 พร้อม!",
      notes: {
        timing: "4 นาที",
        keyMessage: "Shifting the Burden เพิ่ม 'ทางแก้ต้นเหตุ (B2)' เข้ามาจาก Fixes That Fail — ความเสียหายคือ B2 ฝ่อลง!",
        script: "เมื่อมีทั้งทางแก้ปลายเหตุ (B1 · เร็ว) และทางแก้ต้นเหตุ (B2 · ช้า) การพึ่ง B1 จะทำให้ศักยภาพของ B2 เสื่อมถอย (R1 = Addiction!) เริ่มจากความแออัด ถ้าเปิดเตียงเพิ่มคืนนี้อะไรจะเปลี่ยนก่อน? ถ้าติดตามโรคเรื้อรังสม่ำเสมอจะใช้เวลานานเท่าไรจึงเห็นผล? ตามเวลาที่ถูกดึงไปขึ้นเวรจนกลับมาถึงจำนวนคนที่ต้องมา ER แล้วตรวจว่าจังหวะสอดคล้องกับกราฟไหม",
        prompt: "ถ้าจะค่อย ๆ ลดเวรเสริม ต้องฟื้นงานชุมชนส่วนไหนก่อน และดูข้อมูลใดเพื่อให้มั่นใจว่าผู้ป่วยยังปลอดภัย?",
        transition: "ลองใช้คำถามเดียวกันกับการดูแลผู้ป่วยและการตัดสินใจระดับนโยบายครับ"
      }
    },
    {
      id: "s15-arch6-drifting",
      layout: "archetype",
      accent: "d",
      durationMin: 3,
      kicker: "ARCHETYPE #6 · FAMILY B · KIM & ANDERSON (1998, SEC. 5)",
      title: TERMS.erodingGoals.title,
      subtitle: TERMS.erodingGoals.micro,
      theme: TERMS.erodingGoals.theme,
      svgKind: "erodingGoals",
      botKind: "erodingGoals",
      story: "รพ.ตั้งเป้าเวลารอรับยา OPD 30 นาที แต่เมื่อยาขาด/คนล้นจึงรอ 90 นาที ทีมค่อยๆ ปรับเกณฑ์ KPI เป็น 60 แล้ว 90 นาที พร้อมเปลี่ยนนิยามการนับเวลา จนรายงานทุกเดือน 'ผ่านเกณฑ์สีเขียว'",
      openingStory: "โรงพยาบาลตั้งเป้าให้คนไข้รอรับยาไม่เกิน 30 นาที หลายคนยังรอถึง 90 นาที แต่รายงานเดือนล่าสุดกลับแสดงว่าผ่านเกณฑ์",
      storyQuestion: "ถ้าคนไข้บอกว่ารอนานเท่าเดิม คุณจะขอดูอะไรในรายงานแต่ละเดือนเพื่ออธิบายผลที่ต่างกัน?",
      trendQuestion: "ถ้านับเวลาจากจุดเริ่มเดียวกันทุกเดือน เส้นเวลารอจริงกับเกณฑ์ที่ยอมรับได้ขยับเข้าหากันอย่างไร?",
      warning: "สัญญาณเตือน: “เป้าหมายเดิมมันอุดมคติเกินไป” / “แค่นี้ก็ดีกว่า รพ. ข้างๆ แล้ว” / เปลี่ยนนิยาม KPI บ่อย",
      leverage: "ยึดเหนี่ยวเป้าหมายกับมาตรฐานภายนอก/ผู้ป่วย (Anchor the goal!) และทำให้การปรับลดเป้าหมายต้องโปร่งใสต่อผู้มีส่วนได้ส่วนเสีย",
      notes: {
        timing: "3 นาที",
        keyMessage: "เทียบกบต้ม: เป้าหมายไม่ได้พังในวันเดียว แต่มันไหลลงช้าๆ ทีละนิดจนทุกคนชิน",
        script: "เมื่อเกิดช่องว่างระหว่าง 'เป้าหมาย' กับ 'ความเป็นจริง' ระบบเลือกปิดช่องว่างด้วยวิธีที่ง่ายกว่า: เลื่อนเป้าหมายลงมาหาความจริง! ให้กลุ่มอธิบายได้ทั้งกรณีที่รอจริงสั้นลงและกรณีที่เกณฑ์ผ่อนลง ก่อนเปิดตัวเลข 30 → 60 → 90 นาที ยิ่งยอมให้รอนาน มาตรฐานยิ่งต่ำ ถ้าใช้ ‘ความเข้มงวดของมาตรฐาน’ ในแผนภาพ ให้ตรวจทิศทางอีกครั้ง แล้วตามแรงกดดันให้ปรับปรุงงานเมื่อช่องว่างแคบลง",
        prompt: "ถ้าจะใช้เกณฑ์เดียวกันเปรียบเทียบย้อนหลัง ควรเริ่มจับเวลาตั้งแต่เมื่อไร และใครควรร่วมตัดสินใจ?",
        transition: "ลองแยกเรื่องของเกณฑ์ออกจากสองกรณีก่อนหน้าด้วยคำถามสั้น ๆ ครับ"
      }
    },
    {
      id: "s17-arch7-captrap",
      layout: "archetype",
      accent: "r",
      durationMin: 4,
      kicker: "SPOTLIGHT ARCHETYPE #7 · REPENNING & STERMAN (2001, 2002)",
      title: TERMS.capabilityTrap.title,
      subtitle: TERMS.capabilityTrap.micro,
      theme: TERMS.capabilityTrap.theme,
      svgKind: "capabilityTrap",
      botKind: "capabilityTrap",
      story: "รพ.มีภาระงานล้น → สั่งเพิ่มโอที ตัดเวลาประชุมทบทวนเคส (HA/QA/อบรม) เพื่อเคลียร์งานตรงหน้า (B1) → 6 เดือนต่อมาความผิดพลาดและเคสรีแอดมิตพุ่ง (R1) → ยิ่งต้องเร่งงานหนักขึ้นอีก!",
      openingStory: "งานในโรงพยาบาลค้างมาก ทีมเพิ่มโอทีและงดประชุมทบทวนเคส จบสัปดาห์แรกงานค้างลดลง หกเดือนผ่านไปกลับมีงานแก้ไขและคนไข้กลับมานอนซ้ำมากขึ้น",
      storyQuestion: "การงดทบทวนเคสทำให้ทีมมีเวลาทำอะไรเพิ่มในสัปดาห์แรก แล้วงานที่ต้องทำในเดือนหลัง ๆ มาจากไหน?",
      trendQuestion: "วาดจำนวนงานค้างในหกเดือน แล้วลองเติมอีกเส้นถ้าทีมกันเวลาทบทวนเคสไว้ตั้งแต่เดือนแรก จะต่างกันเมื่อไร?",
      warning: "สัญญาณเตือน: “ยุ่งมากจนไม่มีเวลาปรับปรุงวิธีทำงาน” — ติดหล่ม Firefighting ถาวร!",
      leverage: "คุ้มครองเวลา/งบประมาณของ Work Smarter (Protected Time!) และยอมให้ผลงาน 'แย่ลงชั่วคราวก่อนดีขึ้น' (Worse-Before-Better)",
      notes: {
        timing: "4 นาที",
        keyMessage: "Capability Trap อธิบายได้ชัดเจนที่สุดว่าทำไมทีมที่ขยันสุดๆ ถึง Burnout และงานแย่ลง!",
        script: "เมื่อผลงานตก ทีมมักเลือก 'เร่งงาน/ตัดขั้นตอน' (B1) ที่ได้ผลไว โดยไปกินเวลาพัฒนา/เรียนรู้ (B2) ทำให้ขีดความสามารถระบบดิ่งลงเรื่อยๆ (R1) ให้ระบุงานที่เสร็จวันนี้กับทักษะที่ต้องสะสมหลายเดือน ถ้าเวลาทบทวนน้อยลง ความผิดพลาดที่เกิดซ้ำและงานที่ต้องแก้จะเปลี่ยนอย่างไร? ทำเครื่องหมาย || แล้วตามลูกศรกลับไปหาการตัดสินใจเพิ่มโอที เทียบกับกราฟทั้งสองเส้น",
        prompt: "ถ้าคืนเวลาทบทวนแล้วงานค้างเพิ่มช่วงแรก จะดูข้อมูลอะไรบ้างก่อนตัดสินใจว่าจะทำต่อ?",
        transition: "ลองดูว่าหัวหน้าทีมจะตีความผลงานช่วงแรกอย่างไรครับ"
      }
    },
    {
      id: "s24-arch8-escalation",
      layout: "archetype",
      accent: "r",
      durationMin: 3,
      kicker: "ARCHETYPE #8 · FAMILY C · KIM & ANDERSON (1998, SEC. 8)",
      title: TERMS.escalation.title,
      subtitle: TERMS.escalation.micro,
      theme: TERMS.escalation.theme,
      svgKind: "escalation",
      botKind: "escalation",
      story: "รพ.ข้างเคียงซื้อเครื่อง MRI/หุ่นยนต์ผ่าตัด → อีก รพ. รู้สึกเสียเปรียบจึงซื้อรุ่นแพงกว่า → ฝ่ายแรกอัดโปรโมชันตอบโต้ → ต้นทุนระบบพุ่งทั้งคู่ (หรือ Defensive Medicine vs ฟ้องร้อง!)",
      openingStory: "โรงพยาบาลแห่งหนึ่งซื้อเครื่องตรวจเอ็มอาร์ไอแห่งใหม่ โรงพยาบาลใกล้กันจึงสั่งซื้อรุ่นที่แพงกว่า ไม่นานโรงพยาบาลแรกก็ออกโปรโมชันค่าตรวจ",
      storyQuestion: "ลองสลับกันเป็นผู้อำนวยการแต่ละแห่ง คุณกังวลเรื่องอะไรตอนเห็นสิ่งที่อีกฝ่ายทำ?",
      trendQuestion: "วาดค่าใช้จ่ายสะสมของโรงพยาบาลทั้งสองแห่ง จุดที่แต่ละเส้นขยับตามหลังการตัดสินใจของใคร?",
      warning: "สัญญาณเตือน: “เราไม่ได้อยากเริ่ม แต่เขาทำก่อน เราเลยต้องทำตามเพื่อไม่ให้เสียเปรียบ!”",
      leverage: "ฝ่ายใดฝ่ายหนึ่งกล้า 'ลดระดับฝ่ายเดียว' อย่างมีเงื่อนไข (De-escalate) และสร้างกติกา/ตัวชี้วัดชัยชนะร่วมกัน",
      notes: {
        timing: "3 นาที",
        keyMessage: "ทุกฝ่ายรู้สึกว่าตนเอง 'เป็นฝ่ายรับ' — ไม่มีใครมองเห็นวงจร R1 รูปเลขแปดตรงกลาง!",
        script: "แต่ละฝ่ายมองว่าตัวเองแค่ 'ป้องกันตัว' (B1, B2) แต่เมื่อเชื่อมเข้าด้วยกัน กลับกลายเป็นเลขแปดเสริมแรง (R1 — Arms Race!) ให้แต่ละฝ่ายบอกว่าใช้เกณฑ์อะไรตัดสินว่าตัวเองตามหลัง ถ้าเราลงทุนเพิ่ม ความรู้สึกเสียเปรียบของเรากับของอีกฝ่ายเปลี่ยนไปทางใด? ต่อสองมุมมองเข้าด้วยกันแล้วเดินตามเหตุการณ์หนึ่งรอบเพื่ออธิบายกราฟ",
        prompt: "ถ้าทั้งสองแห่งหันมาดูเวลารอตรวจของผู้ป่วยทั้งอำเภอ การซื้อเครื่องครั้งถัดไปจะเปลี่ยนไหม?",
        transition: "คราวนี้ให้ทั้งสองหน่วยบริการมาอยู่ในที่ประชุมจัดสรรงบเดียวกันครับ"
      }
    },
    {
      id: "s25-arch9-success",
      layout: "archetype",
      accent: "d",
      durationMin: 3,
      kicker: "ARCHETYPE #9 · FAMILY C · KIM & ANDERSON (1998, SEC. 7)",
      title: TERMS.successToSuccessful.title,
      subtitle: TERMS.successToSuccessful.micro,
      theme: TERMS.successToSuccessful.theme,
      svgKind: "successToSuccessful",
      botKind: "successToSuccessful",
      story: "รพ.ศูนย์ที่มีหมอครบและผลงานสูงจึงได้งบ/โควตาเพิ่มทุกปี (R1) ขณะที่ รพ.สต. ที่ขาดคนผลงานจึงตก และถูกตัดงบลงอีก (R2) — เชื่อมตรงกับงานวิจัยกำลังคนสุขภาพไทย (Leerapan et al., 2021)",
      openingStory: "รพ.ศูนย์มีแพทย์หลายสาขาและทำผลงานได้สูง ส่วน รพ.สต. มีคนไม่ครบและให้บริการได้น้อย ทุกปีทั้งสองหน่วยต้องยื่นผลงานเพื่อขอส่วนแบ่งจากงบก้อนเดียวกัน",
      storyQuestion: "ก่อนเทียบผลงานปีนี้ อยากรู้ว่าแต่ละหน่วยเริ่มต้นด้วยอะไรบ้าง แล้วใครใช้ผลงานนี้ตัดสินใจเรื่องใด?",
      trendQuestion: "ลองวาดผลงานของทั้งสองหน่วยต่อกันสามรอบงบประมาณ ระยะห่างระหว่างสองเส้นจะเปลี่ยนอย่างไร?",
      warning: "สัญญาณเตือน: คำทำนายที่สร้างจริงเอง — “ให้เงิน A ไปเถอะ A ทำเก่งกว่า B อยู่แล้ว!” (โดยลืมดูว่าใครได้ทรัพยากรก่อน)",
      leverage: "ทบทวนเกณฑ์จัดสรรว่ายุติธรรมจริงไหม แยกงบ 'สร้างฐาน' ออกจากงบ 'แข่งขันตามผลงาน' เพื่อรักษาความหลากหลายในระบบ",
      notes: {
        timing: "3 นาที",
        keyMessage: "Matthew Effect ในระบบสุขภาพ: ใช้แยกความเหลื่อมล้ำเชิงโครงสร้างออกจาก 'ความสามารถที่แท้จริง' ได้เฉียบคม!",
        script: "เมื่อทรัพยากรรวมมีจำกัด (Zero-Sum) การให้รางวัลตามผลงานในอดีตจะทำให้ผู้ชนะ (A) โตเร่ง และผู้แพ้ (B) ยิ่งฝ่อลงจนเหมือน 'ขี้แพ้จริง' ลองเพิ่มส่วนแบ่งงบให้ รพ.ศูนย์ โดยคงงบรวมไว้ ถามว่าอีกหน่วยจะเหลือเท่าไร แล้วตามผลของงบต่อกำลังคน ผลงาน และส่วนแบ่งรอบถัดไปทั้งสองฝั่ง เทียบกับกราฟที่วาดไว้ ระบุด้วยว่ากติกาจัดสรรนี้เป็นสมมติฐานของกรณีศึกษา",
        prompt: "ถ้ากันงบพื้นฐานให้แต่ละพื้นที่ตามความจำเป็นก่อนเทียบผลงาน กราฟปีถัดไปอาจเปลี่ยนตรงไหน?",
        transition: "ต่อไปลองดูการตัดสินใจในห้องตรวจหลายแห่งที่เกี่ยวข้องกันโดยไม่มีการแบ่งงบครับ"
      }
    },
    {
      id: "s26-arch10-commons",
      layout: "archetype",
      accent: "b",
      durationMin: 4,
      kicker: "ARCHETYPE #10 · FAMILY C · HARDIN (1968) · KIM & ANDERSON (1998, SEC. 9)",
      title: TERMS.tragedyOfCommons.title,
      subtitle: TERMS.tragedyOfCommons.micro,
      theme: TERMS.tragedyOfCommons.theme,
      svgKind: "tragedyOfCommons",
      botKind: "tragedyOfCommons",
      story: "แพทย์หลายแห่งในพื้นที่เดียวกันสั่งยาปฏิชีวนะเผื่อไว้ เมื่อใช้เกินจำเป็นรวมกันมากขึ้น อาจเพิ่มแรงคัดเลือกเชื้อดื้อยา ทำให้โอกาสที่ยาตัวเดิมจะใช้ได้ผลลดลงทั้งพื้นที่ เราจะดูแลประสิทธิผลของยาร่วมกันอย่างไร?",
      openingStory: "คลินิกหลายแห่งในอำเภอใช้ยาปฏิชีวนะตัวเดียวกัน แพทย์บางคนสั่งเผื่อไว้แม้ยังไม่แน่ใจว่าจำเป็น ต่อมาห้องปฏิบัติการพบว่าเชื้อชนิดเดิมไวต่อยานี้น้อยลง",
      storyQuestion: "สิ่งที่แพทย์แต่ละคนหวังจากการสั่งยาคืออะไร แล้วใครบ้างจะได้รับผลเมื่อเชื้อไวต่อยาน้อยลง?",
      trendQuestion: "วาดปริมาณใช้ยารวมกับสัดส่วนเชื้อที่ไวต่อยาตามเวลา คาดว่าเส้นไหนจะขยับก่อน และนานเท่าไร?",
      warning: "สัญญาณเตือน: ทุกคนทำตามเหตุผลที่สมเหตุสมผลที่สุดของตัวเอง แต่ผลลัพธ์รวมแย่ลงทุกปี",
      leverage: "ทำให้ทุกคน 'เห็นข้อมูลสภาพทรัพยากรร่วม' แบบเรียลไทม์ + สร้างกติกาการจัดสรร/บทลงโทษที่ยุติธรรมร่วมกัน",
      notes: {
        timing: "4 นาที",
        keyMessage: "คำศัพท์สำคัญ: 'Private benefit vs Socialized cost' — ผลได้เป็นของฉัน ต้นทุนถูกหารให้ทุกคน!",
        script: "แต่ละฝ่ายได้ประโยชน์เต็มๆ จากการใช้ทรัพยากรร่วม (R1, R2) แต่ผลเสียถูกเฉลี่ยและล่าช้า (B1, B2) → จุดจบคือล่มสลายด้วยกันทั้งระบบ ให้เล่าจากคลินิกเดียวก่อน แล้วรวมปริมาณใช้ยาทุกแห่ง สิ่งที่ทุกคนต้องการรักษาไว้คืออะไร? ลองตามผลที่อาจล่าช้าจากการใช้ยารวมไปยังความไวของเชื้อและโอกาสรักษาได้ผลของแต่ละคลินิก ถามว่ายังมีปัจจัยใดที่ต้องตรวจสอบก่อนสรุปเหตุ",
        prompt: "ถ้าคลินิกหนึ่งลดการใช้ยาที่ไม่จำเป็นเพียงแห่งเดียวจะเห็นผลไหม? ข้อมูลหรือข้อตกลงใดควรใช้ร่วมกัน?",
        transition: "ลองดูว่าผู้ใช้ทรัพยากรร่วมกันจะออกแบบกติกาได้อย่างไรครับ"
      }
    },
    {
      id: "s28-arch11-adversaries",
      layout: "archetype",
      accent: "vio",
      durationMin: 4,
      kicker: "ARCHETYPE #11 · FAMILY C · KIM (1994) · PEGASUS II",
      title: TERMS.accidentalAdversaries.title,
      subtitle: TERMS.accidentalAdversaries.micro,
      theme: TERMS.accidentalAdversaries.theme,
      svgKind: "accidentalAdversaries",
      botKind: "accidentalAdversaries",
      story: "ทีม ER ต้องการส่งคนไข้ขึ้นวอร์ดเร็ว จึงส่งข้อมูลก่อนผลตรวจครบ วอร์ดอายุรกรรมขอให้รอผลเพิ่มก่อนรับผู้ป่วย คิว ER จึงยาวและทีมยิ่งเร่งส่งต่อ ลองเทียบกับการประสานงานระหว่าง รพช. กับ รพ.สต. หลังถ่ายโอน",
      openingStory: "ทีมฉุกเฉินกับวอร์ดอายุรกรรมเคยรับส่งคนไข้กันได้คล่อง ระยะหลังทีมฉุกเฉินขอส่งต่อก่อนผลตรวจครบ ส่วนวอร์ดขอให้รอผลเพิ่ม บางรายต้องโทรกลับไปมาหลายรอบ",
      storyQuestion: "ถ้าฟังทีละทีม แต่ละฝ่ายอยากให้การส่งต่อเป็นอย่างไร แล้วต้องทำงานอะไรเพิ่มเพราะอีกฝ่าย?",
      trendQuestion: "ลองวาดเวลารอส่งขึ้นวอร์ดกับเวลาที่วอร์ดใช้ตามข้อมูล ช่วงไหนที่สองทีมเริ่มใช้เวลามากขึ้น?",
      warning: "สัญญาณเตือน: “เราเคยทำงานด้วยกันได้ดีมากนะ ทำไมเดี๋ยวนี้ต่างฝ่ายต่างรู้สึกว่าอีกฝั่งเห็นแก่ตัว?”",
      leverage: "ทวนเป้าหมายร่วม (Shared Vision) · ทำให้ต่างฝ่ายเห็นว่า 'ทางแก้ของฉันไปกระทบเธออย่างไร' · เลิกแก้ต่างคนต่างทำ",
      notes: {
        timing: "4 นาที",
        keyMessage: "สำคัญมากสำหรับหมอจบใหม่: ปัญหา ER vs Ward หรือ รพช. vs รพ.สต. แทบทั้งหมดไม่ใช่เพราะนิสัยไม่ดี แต่เป็น Accidental Adversaries!",
        script: "สองฝ่ายที่ช่วยกันทำผลงาน (R1) แต่ต่างคนต่างใช้วิธีแก้เฉพาะหน้าในกรอบของตน (B1, B2) จนเผลอทำลายอีกฝ่าย (วงนอกมี − 4 เส้น จึงเป็น R2) เริ่มจากตอนที่การส่งต่อคล่อง ทั้งสองฝ่ายช่วยกันอย่างไร? จากนั้นให้แต่ละทีมเล่าผลที่ตั้งใจกับงานที่อีกทีมต้องทำเพิ่ม ต่อเส้นข้ามทีม แล้วเดินย้อนกลับถึงคิว ER ตรวจว่ากราฟอธิบายช่วงที่ความร่วมมือเปลี่ยนไปได้ไหม",
        prompt: "ถ้าตกลงข้อมูลขั้นต่ำที่จำเป็นต่อการส่งต่ออย่างปลอดภัยร่วมกัน จะวัดผลต่อทั้งสองทีมและคนไข้อย่างไร?",
        transition: "ครบทั้ง 11 เรื่องแล้ว ลองทบทวนว่าคำถามข้อไหนช่วยแยกเรื่องที่ดูคล้ายกันได้ครับ"
      }
    },
  ];

  const SLIDES = [
    {
      id: "s01-cover",
      layout: "cover",
      accent: "mix",
      durationMin: 2,
      kicker: "RACM 303 · COMMUNITY MEDICINE I · AY 2569",
      title: "Workshop: CLD, System Archetypes",
      titleTh: "ถอดรหัสแม่แบบพลวัตของระบบ\nจากเรื่องเล่าสู่การสังเคราะห์โครงสร้างระบบและการวินิจฉัยจุดคานงัด\nเพื่อวางกลยุทธ์แก้ปัญหาซับซ้อนอย่างมีทิศทาง",
      desc: "เริ่มจากเป้าหมายร่วม สำรวจพาดหัวข่าว 5 เรื่อง ฝึกอ่าน CLD จากเรื่องของ Alma แล้วลองวาดวงจรจากเหตุการณ์ที่พบในพื้นที่",
      meta: [
        { k: "วันและเวลา", v: "อังคาร 22 ธ.ค. 2569 · 13.00–16.30 น. (3 ชม.)" },
        { k: "สถานที่ / ผู้เรียน", v: "ห้อง 2C2-03 · นศพ.ปี 3 (169 คน)" },
        { k: "ผู้สอน", v: "อ. นพ.ณัฐวุฒิ เอี่ยงธนรัตน์ (เวชศาสตร์ชุมชน)" },
        { k: "รหัสคาบเรียน", v: "ST2 · Synthesis from Dynamic Complexity" }
      ],
      notes: {
        timing: "2 นาที",
        keyMessage: "เรื่องเล่าบอกว่าเกิดอะไรขึ้น ลองมองหาสิ่งที่เกิดซ้ำ แล้ววาดวงจรที่อาจอธิบายรูปแบบนั้น เพื่อเลือกจุดคานงัดและวางกลยุทธ์ที่ตรวจสอบผลได้",
        script: "สวัสดีนักศึกษาแพทย์ปี 3 ครับ เราจะทบทวนวิธีอ่านตัวแปรกับลูกศรจาก ST1 แล้วใช้เรื่องที่ได้ยินตอนไปภาคสนามฝึกตั้งคำถาม คาบนี้ดัดแปลงแนวทางจาก Systems Archetype Basics: From Story to Structure ของ Kim และ Anderson (1998) ให้เข้ากับระบบสุขภาพไทยครับ",
        prompt: "ให้แต่ละกลุ่มเลือกเรื่องที่พบซ้ำในพื้นที่หนึ่งเรื่อง แล้วชวนทุกคนอธิบายว่าอยากเห็นอะไรเปลี่ยนไป",
        transition: "เริ่มจากคำถามว่าอยากเห็นอะไรเปลี่ยน แล้วไล่ตามกิจกรรมทั้งสิบช่วง"
      }
    },
    {
      id: "agenda", layout: "agenda", title: "ลำดับกิจกรรม (Agenda)",
      notes: {
        keyMessage: "จากภาพอนาคตที่อยากเห็น สู่การออกแบบวิธีเปลี่ยนระบบร่วมกัน",
        script: "ขอให้แต่ละกลุ่มเลือกเรื่องที่พบซ้ำหนึ่งเรื่อง เมื่อสรุปครบ 11 แม่แบบ ให้ข้ามไปวาระ 06 เพื่อทำงานกลุ่ม 60 นาทีและนำเสนอทุกกลุ่ม กลุ่มละ 7 นาที หากมี 9 กลุ่ม ให้กันเวลาไว้ 123 นาทีบวกเวลาเปลี่ยนกลุ่ม เลือกตัวอย่างและแบบฝึกอื่นตามเวลาที่เหลือ เมื่อจบเวิร์กช็อป เราจะมีแผนภาพวงจรและข้อเสนอที่ทดลองได้",
        prompt: "เมื่อจบคาบนี้ กลุ่มอยากตอบคำถามอะไรเกี่ยวกับพื้นที่ของเรา?",
        transition: "เมื่อมีปัญหาเร่งด่วน อะไรเป็นตัวกำหนดว่าเราจะทำอะไรต่อ?"
      }
    },
    {
      id: "orientation", layout: "orientation", maxSteps: 2,
      title: "อะไรเป็นตัวกำหนดวิธีที่เราแก้ปัญหา?",
      subtitle: "Reactive vs. Creative Orientation",
      questions: [
        ["ตั้งรับ", "Reactive", "เขาต้องการอะไรตอนนี้?", "ใครหรืออะไรทำให้เราเจอปัญหานี้?"],
        ["ร่วมสร้าง", "Creative", "เรามีส่วนทำให้เกิดสถานการณ์นี้อย่างไร?", "เราอยากเห็นผลแบบไหน แล้วเราจะสร้างมันได้อย่างไร?"]
      ],
      prompts: ["นึกถึงเรื่องที่พบในพื้นที่ ครั้งนั้นอะไรผลักให้ทีมตัดสินใจ?", "วันนี้ทีมเรากำลังทำตามแรงกดดันตรงหน้า หรือกำลังมุ่งไปสู่ผลลัพธ์ที่ตกลงร่วมกัน?"],
      notes: {
        keyMessage: "เรารับมือเหตุฉุกเฉินไปพร้อมกับกำหนดอนาคตที่อยากสร้างได้",
        script: "เปิดคำถามฝั่งตั้งรับก่อน ให้แต่ละคนเล่าประสบการณ์สั้น ๆ แล้วเปิดฝั่งร่วมสร้าง ชวนเปลี่ยนคำถามจากการหาคนผิดเป็นการมองว่าสิ่งที่เราทำกระทบผู้อื่นอย่างไร",
        prompt: "ถ้าไม่มีใครเร่งเรา พรุ่งนี้เรายังอยากทำอะไรเพื่อคนในพื้นที่?",
        transition: "เมื่อรู้ว่าอยากสร้างอะไร ลองวางภาพนั้นข้างความจริงที่เห็นในวันนี้"
      }
    },
    {
      id: "tension", layout: "tension", maxSteps: 5,
      title: "แรงตึงที่พาเราไปสู่สิ่งที่อยากสร้าง",
      subtitle: "The Power of Creative Tension",
      rows: [
        ["ภาพที่อยากเห็น", "วิสัยทัศน์ พันธกิจ และคุณค่าที่เรายึดถือ", "ใครควรได้ประโยชน์ และชีวิตเขาจะเปลี่ยนไปอย่างไร?"],
        ["ความจริงในวันนี้", "ข้อมูลที่มีและเสียงของคนในพื้นที่", "ตอนนี้เกิดอะไรขึ้นจริง เรารู้จากหลักฐานใด?"],
        ["แรงตึงเดียวกัน", "แรงตึงเชิงสร้างสรรค์", "เราอยากให้เด็กถึงโรงเรียนตรงเวลา แต่เด็กยังเข้าเรียนสายหลายวันต่อสัปดาห์"],
        ["มองเป็นช่องว่าง (Gap)", "พลังงานเชิงลบ", "“ทำไมเด็กยังมาสายอีก ใครผิด?”"],
        ["มองเป็นโอกาสในการพัฒนา (OFI)", "พลังงานเชิงสร้างสรรค์", "“เราจะลองเปลี่ยนอะไรให้เด็กถึงโรงเรียนตรงเวลาและปลอดภัย?”"]
      ],
      prompts: [
        "ลองเติมประโยค “เราอยากให้คนในชุมชน…”",
        "ลองเติมประโยค “แต่ตอนนี้ข้อมูลและคนในพื้นที่บอกเราว่า…”",
        "เมื่อเห็นภาพที่อยากสร้างกับความจริงพร้อมกัน คุณรู้สึกอย่างไร? คำถามแรกที่อยากถามทีมคืออะไร?",
        "เมื่อทีมมองช่องว่างเป็นความผิดพลาด ความกดดันส่งผลต่อการตัดสินใจอย่างไร?",
        "ลองเปลี่ยนกรอบคิด (Reframe) จาก Gap เป็น OFI โดยใช้ข้อเท็จจริงเดิม คุณจะถามทีมว่าอย่างไร?"
      ],
      notes: {
        keyMessage: "แรงตึงระหว่างภาพที่อยากเห็นกับความจริงยังคงอยู่ การมอง Gap เป็นความล้มเหลวอาจทำให้เกิดพลังงานเชิงลบ การเปลี่ยนกรอบเป็นโอกาสในการพัฒนา (Opportunity for Improvement: OFI) ช่วยให้ทีมใช้แรงตึงเดียวกันเป็นพลังงานเชิงสร้างสรรค์",
        script: "เปิดภาพที่อยากเห็นและความจริงทีละส่วน ชี้แรงตึงเชิงสร้างสรรค์ (Creative Tension) ระหว่างสองภาพ จากนั้นเปิด Gap แล้วเปิด OFI ชวนฟังความต่างของคำถามโดยคงข้อเท็จจริงและเป้าหมายไว้เหมือนเดิม เมื่อเปลี่ยนกรอบคิด เราจะลงมือทำต่างกันอย่างไร?",
        prompt: "คำถามแบบไหนทำให้ทีมกล้าเล่าความจริงและอยากทดลองวิธีใหม่?",
        transition: "คนอื่นในทีมเห็นช่องว่างเดียวกับเราหรือเปล่า?"
      }
    },
    {
      id: "shared", layout: "shared", maxSteps: 2,
      title: "ทีมจะพัฒนาผลลัพธ์ร่วมกันได้อย่างไร?",
      subtitle: "Foundation of Collective Performance Improvement",
      prompts: ["ถ้าแต่ละฝ่ายวัดความสำเร็จคนละอย่าง การตัดสินใจจะพาเราไปคนละทางอย่างไร?", "ให้คนละฝ่ายเติม “เราอยากเห็น…” และ “วันนี้เราเห็น…” แล้ววงสิ่งที่เห็นตรงกันกับข้อมูลที่ยังต้องหา"],
      notes: {
        keyMessage: "ทีมต้องตกลงทั้งภาพอนาคตและข้อเท็จจริงที่ใช้เป็นจุดเริ่มต้น แม้จะทำหน้าที่ต่างกัน",
        script: "ลองให้โรงเรียน ผู้ปกครอง และคนขับรถรับส่งเล่าว่าความสำเร็จคืออะไร เทียบจำนวนรถที่ผ่านหน้าโรงเรียนได้ในหนึ่งนาทีกับสัดส่วนเด็กที่มาถึงตรงเวลาและปลอดภัย แล้วเลือกสิ่งที่อยากติดตามร่วมกัน",
        prompt: "เสียงของใครยังหายไปจากภาพที่ทีมคิดว่าตรงกัน?",
        transition: "ลองดูเรื่องแมวบนเกาะบอร์เนียวก่อน แล้วค่อยคุยว่าคนที่ตัดสินใจหวังอะไร และเกิดผลอะไรตามมา"
      }
    },
    {
      id: "borneo", layout: "video",
      title: "แมวบนเกาะบอร์เนียว",
      subtitle: "Systems thinking – Cats in Borneo",
      poster: "assets/st2_borneo.svg",
      videoId: "GWgYKPpCfgc",
      url: "https://youtu.be/GWgYKPpCfgc?si=i11VNfPRTjstYQZy",
      duration: "03:09",
      credit: "Natthawut Iangtanarat",
      notes: {
        keyMessage: "ให้ทุกคนเห็นเรื่องเดียวกันก่อน แล้วฟังว่าคนแต่ละคนสังเกตเห็นอะไร",
        script: "เปิดคลิปให้ดูจนจบ โดยยังไม่เฉลยความเชื่อมโยงหรืออธิบายวิธีคิดทั้งสองแบบ ถ้าตัวเล่นไม่ทำงาน ให้เปิดบน YouTube แล้วกลับมาที่สไลด์นี้",
        prompt: "หลังคลิปจบ ให้แต่ละคนเลือกหนึ่งเหตุการณ์ที่ตัวเองคาดไม่ถึง เพราะอะไรจึงเลือกเหตุการณ์นั้น?",
        transition: "ชวนคนหนึ่งเล่าจุดเริ่มต้น อีกคนเล่าตอนจบ แล้วคลิกไปดูว่าเราจะตั้งคำถามกับเรื่องเดียวกันได้อย่างไร"
      }
    },
    {
      id: "thinking", layout: "inquiry", maxSteps: 3,
      title: "จากยุงถึงแมว เรามองปัญหาต่างกันอย่างไร?",
      subtitle: "Cats in Borneo · Conventional Thinking vs. Systems Thinking",
      columns: ["คิดแบบทั่วไป (Conventional Thinking)", "คิดเชิงระบบ (Systems Thinking)"],
      rows: [
        ["ตั้งโจทย์", "ถ้าอยากลดมาลาเรีย เราจะกำจัดยุงให้เร็วที่สุดได้อย่างไร?", "ถ้าพ่นสารกำจัดแมลง ใครหรือสิ่งมีชีวิตใดบ้างอาจได้รับผลไปด้วย?"],
        ["ไล่เหตุและผล", "เมื่อหนูเพิ่มขึ้น เราจะลดจำนวนหนูได้อย่างไร?", "แมวเกี่ยวข้องกับจำนวนหนูอย่างไร? ลองไล่ย้อนจากแมวไปถึงการพ่นสารในตอนต้นเรื่อง"],
        ["วัดความสำเร็จ", "หลังพ่นสาร มีผู้ป่วยมาลาเรียลดลงเท่าไร?", "อีกหกเดือน เราจะติดตามอะไรทั้งในคน สัตว์ และสิ่งแวดล้อม เพื่อรู้ว่าชุมชนปลอดภัยขึ้นจริง?"]
      ],
      prompts: ["ตอนดูคลิป เหตุการณ์ไหนทำให้คุณแปลกใจที่สุด? ตอนแรกคุณคิดว่าจะเกิดอะไรขึ้น?", "ลองวาดลูกศรจากการพ่นสารไปถึงจำนวนหนู ตรงไหนที่คลิปเล่าไว้ และตรงไหนที่เราต้องหาหลักฐานเพิ่ม?", "ถ้าย้อนกลับไปวางแผนกับชุมชน คุณจะเปลี่ยนการตัดสินใจข้อไหน และจะรู้ได้อย่างไรว่าวิธีใหม่ได้ผล?"],
      notes: {
        keyMessage: "คำถามแบบทั่วไปช่วยให้เห็นเป้าหมายเฉพาะหน้า การคิดเชิงระบบขยายไปถึงผลทางอ้อม ผู้ที่ได้รับผล และสิ่งที่เปลี่ยนเมื่อเวลาผ่านไป",
        script: "ให้ผู้เรียนเล่าจุดที่คาดไม่ถึง แล้วเปิดทีละแถว ชวนกลุ่มหนึ่งตอบคำถามฝั่งซ้าย อีกกลุ่มถามต่อจากฝั่งขวา ลองวาดความสัมพันธ์ระหว่างการพ่นสาร แมลง สัตว์ที่กินแมลง แมว และหนูตามเรื่องที่ได้ยิน ทำเครื่องหมายคำถามไว้ที่ลูกศรที่ยังต้องตรวจสอบ เรื่องเล่าในคลิปใช้สำหรับตั้งสมมติฐาน",
        prompt: "ถ้ารายงานมีแค่จำนวนผู้ป่วยมาลาเรีย เราจะรู้เรื่องผลกระทบใดช้าเกินไป? ต้องชวนใครมาช่วยสังเกต?",
        transition: "เราทำตามขั้นตอนการพ่นสารได้ แล้วเราจะคาดผลที่เกิดกับทั้งชุมชนได้แม่นพอกันไหม? ลองเทียบกับโจทย์สามแบบ"
      }
    },
    {
      id: "problem-types", layout: "problemTypes", maxSteps: 4,
      title: "ทำเค้ก ส่งจรวด เลี้ยงเด็ก ใช้วิธีแก้ปัญหาแบบเดียวกันได้ไหม?",
      subtitle: "Types of Problems · Simple, Complicated and Complex",
      credit: "แนวคิดจาก Glouberman & Zimmerman (2002) · Complicated and Complex Systems",
      examples: [
        ["cake", "เรียบง่าย", "Simple", "ทำเค้กตามสูตร"],
        ["rocket", "ยุ่งยาก", "Complicated", "ส่งจรวดขึ้นสู่อวกาศ"],
        ["child", "ซับซ้อน", "Complex", "เลี้ยงเด็กคนหนึ่ง"]
      ],
      rows: [
        ["ผลที่คาดได้", "กำหนดหน้าตาและรสชาติได้ค่อนข้างชัด", "กำหนดภารกิจได้ แต่หลายระบบต้องทำงานประสานกัน", "เด็กแต่ละคนมีพื้นฐานต่างกัน ผลเปลี่ยนไปตามบริบทและเวลา"],
        ["วิธีทำ", "ใช้สูตรเดิมเมื่อวัตถุดิบและอุปกรณ์เหมือนเดิม", "แยกงาน ออกแบบแต่ละส่วน แล้วทดสอบร่วมกัน", "สังเกตว่าเด็กตอบสนองอย่างไร แล้วปรับวิธีดูแลไปด้วยกัน"],
        ["ผู้เชี่ยวชาญ", "มือใหม่ทำตามขั้นตอนได้ ประสบการณ์ช่วยให้ทำได้ดีขึ้น", "ต้องอาศัยผู้เชี่ยวชาญหลายสาขาร่วมกัน", "คำแนะนำช่วยได้ ต้องฟังเด็กและคนใกล้ชิดด้วย"],
        ["เมื่อทำซ้ำ", "ทำตามสูตรในสภาพเดิม มักได้ผลใกล้เคียงเดิม", "ข้อมูลจากการทดสอบช่วยลดความเสี่ยงในครั้งต่อไป", "วิธีที่ได้ผลกับพี่อาจใช้กับน้องไม่ได้ แม้อยู่บ้านเดียวกัน"]
      ],
      prompts: [
        "ก่อนเริ่มทำ เราบอกได้แค่ไหนว่าผลสุดท้ายจะออกมาอย่างไร?",
        "โจทย์ไหนเขียนเป็นคู่มือได้? โจทย์ไหนต้องคอยดูว่าอีกฝ่ายตอบสนองอย่างไร?",
        "ถ้ามีผู้เชี่ยวชาญครบทุกด้าน เรายังต้องฟังใครอีกเพื่อให้เข้าใจสถานการณ์?",
        "อะไรทำให้การเลี้ยงลูกคนที่สองต่างจากการส่งจรวดลำที่สอง?"
      ],
      notes: {
        keyMessage: "งานยุ่งยากอาจแยกเป็นส่วนให้ผู้เชี่ยวชาญทดสอบและประกอบกลับได้ ส่วนปัญหาซับซ้อนเปลี่ยนไปเมื่อผู้เกี่ยวข้องปรับตัวต่อกัน",
        script: "ให้กลุ่มทายว่าประสบการณ์จากครั้งแรกจะช่วยครั้งต่อไปเพียงใด แล้วเปิดทีละแถว ทั้งสามภาพเป็นอุปมา ลองเปลี่ยนขอบเขตโจทย์ เช่น การชั่งแป้งกับการบริหารร้านเค้กอาจเป็นคนละแบบ อ้างอิง Glouberman และ Zimmerman (2002) เรื่อง Complicated and Complex Systems",
        prompt: "นึกถึงงานในพื้นที่หนึ่งงาน ส่วนไหนทำตามคู่มือได้ ส่วนไหนต้องประสานความรู้ และส่วนไหนต้องเรียนรู้กับคนในพื้นที่?",
        transition: "ลองแยกสามโจทย์ที่อยู่ในโครงการป้องกันมาลาเรียเดียวกัน"
      }
    },
    {
      id: "why-systems", layout: "whySystems", maxSteps: 3,
      title: "ทำไมการคิดเชิงระบบจึงช่วยแก้ปัญหาซับซ้อน?",
      subtitle: "Why Systems Thinking for Complex Problem Solving?",
      context: "กรณีสมมติ · โครงการแจกมุ้งป้องกันมาลาเรีย",
      tasks: [
        ["ตรวจว่าจำนวนมุ้งที่รับมาตรงกับใบส่งของไหม", "เรียบง่าย (Simple)", "ตรวจนับตามขั้นตอน"],
        ["จัดรถและเส้นทางให้ส่งมุ้งครบทุกหมู่บ้านก่อนฤดูฝน", "ยุ่งยาก (Complicated)", "ประสานคน รถ และเวลา"],
        ["ทำอย่างไรให้ครอบครัวใช้มุ้งต่อเนื่อง แม้คนป่วยน้อยลง?", "ซับซ้อน (Complex)", "เรียนรู้กับครอบครัว"]
      ],
      insights: [
        ["แจกมุ้งครบทุกบ้าน ถือว่าสำเร็จแล้วหรือยัง?", "จำนวนมุ้งที่ส่งถึงบ้านบอกว่าทีมทำอะไรไปแล้ว ถ้าอยากรู้ว่าคนปลอดภัยขึ้น เราต้องตามดูอะไรต่อ?"],
        ["มองหาผลย้อนกลับ", "สมมติว่าเมื่อคนป่วยน้อยลง บางบ้านรู้สึกว่าเสี่ยงน้อยลง จึงกางมุ้งน้อยลง เมื่อเวลาผ่านไป ความเสี่ยงอาจเพิ่มขึ้นอีก"],
        ["ลองเปลี่ยนแล้วติดตามผล", "ถามครอบครัวว่าอะไรทำให้เลิกกางมุ้ง ลองแก้อุปสรรคหนึ่งข้อร่วมกัน ติดตามจำนวนคืนที่ใช้มุ้งและแนวโน้มผู้ป่วยข้ามฤดูกาล"]
      ],
      prompts: [
        "จับคู่แต่ละงานกับปัญหา 3 แบบ คุณใช้เกณฑ์อะไรตัดสิน?",
        "ถ้าครอบครัวเลิกกางมุ้งเพราะอากาศร้อน เราจะตรวจสอบคำอธิบายสองแบบนี้อย่างไร?",
        "ถ้าการส่งมุ้งทำได้ครบ แต่คนยังป่วย เราจะชวนใครมาช่วยหาจุดที่ควรเปลี่ยนก่อน?"
      ],
      notes: {
        keyMessage: "เมื่อคนปรับพฤติกรรมตามผลที่เกิดขึ้น การตัดสินใจวันนี้อาจเปลี่ยนเงื่อนไขของวันหน้า การคิดเชิงระบบช่วยตามผลย้อนกลับที่มาช้าและหาจุดทดลองร่วมกับคนในพื้นที่",
        script: "ให้กลุ่มจัดประเภทก่อนคลิกเฉลย อธิบายว่าการจัดเส้นทางตัวอย่างนี้มีข้อมูลถนนและทรัพยากรที่ทราบล่วงหน้า หากเงื่อนไขเปลี่ยน ประเภทของโจทย์ก็เปลี่ยนได้ จากนั้นไล่สมมติฐานเรื่องการรับรู้ความเสี่ยง แยกสิ่งที่ต้องตรวจจากสิ่งที่รู้ แล้วค่อยเปิดแนวทางทดลอง",
        prompt: "ถ้าจำนวนคืนที่ใช้มุ้งเพิ่มขึ้น แต่ผู้ป่วยยังไม่ลดทันที มีระยะหน่วงหรือปัจจัยตามฤดูกาลอะไรที่ต้องดูก่อนสรุป?",
        transition: "ถ้าเป็นงานในพื้นที่ของเราเอง มีสัญญาณอะไรบ้างที่บอกว่าควรใช้การคิดเชิงระบบ?"
      }
    },
    {
      id: "when-systems", layout: "whenSystems",
      title: "เมื่อไรควรใช้การคิดเชิงระบบ?",
      subtitle: "When to Use Systems Thinking",
      credit: "David Peter Stroh (2015) · Systems Thinking for Social Change · บทที่ 2 · PDF หน้า 38–39",
      signals: [
        ["ปัญหาเรื้อรัง", "พยายามแก้หลายครั้งแล้ว ทำไมปัญหาเดิมยังกลับมา?"],
        ["ทำงานคนละทาง", "แม้เป้าหมายตรงกัน ทุกฝ่ายยังประสานงานกันยากไหม?"],
        ["สำเร็จเฉพาะส่วน", "ทีมเราทำได้ตามเป้า แล้วเรารู้ไหมว่าทั้งระบบดีขึ้นหรือยัง?"],
        ["ผลดีระยะสั้น", "วิธีที่ได้ผลวันนี้อาจขัดกับเป้าหมายระยะยาวไหม?"],
        ["โครงการกระจัดกระจาย", "หลายโครงการที่ทำพร้อมกัน เชื่อมโยงกันตรงไหนบ้าง?"],
        ["ยึดติดกับวิธีสำเร็จรูป", "เราทำตามต้นแบบจนลืมเรียนรู้และปรับวิธีตามผลที่เห็นไหม?"]
      ],
      prompts: ["ในงานภาคสนามของคุณ สัญญาณข้อไหนชัดที่สุด? ลองเล่าเหตุการณ์หนึ่งที่ทำให้คิดเช่นนั้น"],
      notes: {
        keyMessage: "สัญญาณทั้งหกช่วยชี้ว่าเมื่อใดควรมองความสัมพันธ์และผลที่เกิดกับระบบโดยรวม",
        script: "ให้แต่ละคนเลือกหนึ่งข้อจากงานจริง แล้วแลกเปลี่ยนหลักฐานกับเพื่อน ตัวอย่างเช่น ทีมส่งมุ้งทำได้ตามเป้า แต่เรารู้อะไรบ้างเกี่ยวกับการใช้มุ้งและการป่วยในชุมชน? ใช้คำถามเหล่านี้เพื่อเปิดการสนทนาโดยไม่ต้องนับคะแนน",
        prompt: "ถ้าถามคนอีกฝ่าย เขาจะอธิบายเหตุการณ์นี้เหมือนเราหรือไม่ เพราะอะไร?",
        transition: "ลองอ่านห้าพาดหัวแล้วมองหาสัญญาณเหล่านี้ในเรื่องที่ดูต่างกัน\n\nที่มา David Peter Stroh (2015), Systems Thinking for Social Change, บทที่ 2 หัวข้อ When to Use Systems Thinking, PDF หน้า 38–39"
      }
    },
    {
      id: "stories", layout: "stories", title: OPENING.title,
      notes: {
        keyMessage: "การแก้ปัญหาอาจสร้างผลย้อนกลับที่คนตัดสินใจคาดไม่ถึง",
        script: "ให้เวลาอ่านทั้งห้าพาดหัวพร้อมกัน พาดหัวเหล่านี้ใช้ชวนตั้งสมมติฐาน ยังต้องตรวจหลักฐานในแต่ละบริบท",
        prompt: OPENING.title, transition: "เริ่มจากพาดหัวแรก ลองดูว่าเมือง A เลือกแก้รถติดอย่างไร แล้วคนในเมืองทำอะไรต่อ"
      }
    },
    {
      id: "traffic", layout: "video",
      title: "เมือง A และเมือง B มองปัญหารถติดต่างกันอย่างไร?",
      subtitle: "Systems Thinking · City A and City B",
      poster: "assets/st2_traffic.svg",
      videoId: "KOaq51_gk5A",
      url: "https://youtu.be/KOaq51_gk5A?si=ItlKz8idY-j9BP4j",
      duration: "02:59",
      credit: "Natthawut Iangtanarat",
      notes: {
        keyMessage: "คนในเมืองปรับวิธีเดินทางเมื่อเงื่อนไขเปลี่ยนไป การตอบสนองของคนจึงเป็นส่วนหนึ่งของผลที่เกิดขึ้น",
        script: "เปิดคลิป Systems Thinking ให้ดูจนจบ ชวนจดสองอย่างแยกกันว่าเมืองทำอะไรและผู้เดินทางตัดสินใจอย่างไร หากตัวเล่นไม่ทำงานให้เปิดบน YouTube แล้วกลับมาที่สไลด์นี้",
        prompt: "การตัดสินใจของใครทำให้คุณแปลกใจที่สุด เพราะอะไร?",
        transition: "ลองเลือกมาตรการหนึ่งจากเรื่องนี้ แล้วเทียบสิ่งที่เมืองหวังกับผลที่ตามมา"
      }
    },
    {
      id: "failed", layout: "inquiry", maxSteps: 5,
      title: "ทางแก้ที่ได้ผลไม่นานมักมีอะไรเหมือนกัน?",
      subtitle: "Failed Solutions Have Common Characteristics",
      columns: ["สิ่งที่อาจเกิดขึ้น", "ลองตรวจจากเรื่องรถติดในเมือง A"],
      rows: [
        ["แก้ที่อาการ", "เราจัดการกับสิ่งที่เห็น โดยยังไม่รู้ว่าอะไรทำให้เกิดซ้ำ", "การเพิ่มถนนช่วยให้รถวิ่งได้มากขึ้น แล้วอะไรทำให้คนต้องขับรถ?"],
        ["เห็นผลเร็ว", "วิธีที่นึกออกง่ายมักช่วยได้จริงในระยะสั้น", "ถ้ารถคล่องขึ้นในสัปดาห์แรก เราสรุปได้หรือยังว่าแก้รถติดได้แล้ว?"],
        ["ผลตามมาช้า", "ผลระยะยาวอาจหักล้างสิ่งที่ทำได้ในช่วงแรก", "ถ้าหลายเดือนต่อมารถกลับมาติดอีก คนเปลี่ยนวิธีเดินทางไปอย่างไรบ้าง?"],
        ["พลาดผลข้างเคียง", "ตอนตัดสินใจ เราอาจลืมดูว่าภาระไปตกกับใคร", "ถ้าใช้กฎทะเบียนคู่–คี่ บางบ้านอาจซื้อรถอีกคัน แล้วบ้านที่ซื้อไม่ได้ล่ะ?"],
        ["มองข้ามบทบาทเรา", "พอปัญหากลับมา เราอาจมองเห็นแต่ปัจจัยภายนอก", "นโยบายใดของเมืองอาจทำให้คนอยากใช้รถส่วนตัวมากขึ้น?"]
      ],
      prompts: ["ในคลิป เมือง A วัดความสำเร็จจากอะไร?", "อะไรทำให้ทีมอยากใช้วิธีเดิมอีก?", "ต้องติดตามนานแค่ไหนจึงจะเห็นผลที่ตามมา?", "ใครได้รับผลกระทบแต่ยังไม่มีโอกาสเล่า?", "ลองเลือกหนึ่งข้อที่คล้ายงานภาคสนาม แล้วตั้งคำถามที่ช่วยให้เราเห็นผลของการตัดสินใจตัวเอง"],
      notes: {
        keyMessage: "ความสำเร็จระยะสั้นอาจซ่อนผลที่ตามมาช้าและทำให้ปัญหาวนกลับมา",
        script: "เปิดทีละข้อ ให้กลุ่มยกตัวอย่างจากการเพิ่มถนนหรือกฎทะเบียนคู่–คี่ แยกสิ่งที่เห็นในคลิปออกจากข้อสันนิษฐาน ชวนตรวจทั้งผลดีทันที ผลที่ตามมาภายหลัง และส่วนที่เราอาจมีโดยไม่ตั้งใจ",
        prompt: "เรามีหลักฐานอะไรบ้าง และข้อไหนยังเป็นเพียงข้อสันนิษฐาน?",
        transition: "ถ้าขยายขอบเขตเวลาและผู้เกี่ยวข้อง เราจะถามเรื่องเดิมต่างออกไปอย่างไร?"
      }
    },
    {
      id: "intentions", layout: "quote", maxSteps: 2,
      title: "ความตั้งใจดีอย่างเดียวยังไม่พอ",
      subtitle: "Good Intentions Are Not Enough",
      quote: "If you want to fix something you are first obliged to understand … the whole system.",
      thai: "ถ้าอยากแก้บางสิ่ง เราต้องเริ่มจากทำความเข้าใจระบบทั้งหมดที่สิ่งนั้นเป็นส่วนหนึ่ง",
      credit: "Lewis Thomas · อ้างในสไลด์ของ Bridgeway Partners (2025)",
      prompts: ["ถ้าเห็นรถติดที่แยกเดียว เราจะรู้ได้อย่างไรว่าอะไรทำให้คนเลือกขับรถมาทางนี้?", "ก่อนขยายถนนครั้งต่อไป เราจะชวนใครมาคุย และจะติดตามผลที่เกิดขึ้นกับถนนสายอื่นอย่างไร?"],
      notes: {
        keyMessage: "ความตั้งใจช่วยอาจทำให้เราลงมือก่อนเห็นความสัมพันธ์ของทั้งระบบ",
        script: "ให้เวลาอ่านคำพูดของ Lewis Thomas แล้วถามว่าคนที่เดินเท้ากับคนที่ขึ้นรถโดยสารอาจเห็นปัญหาต่างจากคนขับรถอย่างไร กดอีกครั้งเพื่อเชื่อมกับการตรวจผลในระยะยาว",
        prompt: "ถ้าถนนโล่งขึ้น แต่คนรอรถโดยสารนานขึ้น เราจะบอกว่าใครเดินทางสะดวกขึ้นบ้าง?",
        transition: "ถ้ารถติดเช้านี้เป็นเพียงยอดภูเขาน้ำแข็ง ใต้ผิวน้ำมีอะไรทำให้รถกลับมาติดอีก?"
      }
    },
    {
      id: "iceberg", layout: "iceberg", maxSteps: 3,
      title: ICEBERG.title, subtitle: "The Iceberg · " + ICEBERG.subtitle,
      notes: {
        keyMessage: "ขยายถนนแล้วเราอาจถึงเร็วขึ้นในช่วงแรก แต่ถ้าคนหันมาขับรถมากขึ้น เราก็อาจกลับมาใช้เวลาเท่าเดิม",
        script: ICEBERG.levels.map(l => [l.question, l.body, l.feedback].filter(Boolean).join(" ")).join("\n") + "\nให้ลองยกมือว่าใครจะเปลี่ยนมาขับรถเอง แล้วถามว่าถ้าเพื่อนครึ่งห้องทำเหมือนกันจะเกิดอะไรขึ้น เมื่อเวลาเดินทางสั้นลง คนอาจขับรถมากขึ้นจนเวลาเดินทางยาวขึ้นอีก ผลที่ตามมาจึงหักล้างสิ่งที่เกิดขึ้นตอนแรก นี่คือสิ่งที่เรียกว่าวงจรปรับสมดุล หรือ B",
        prompt: "คนขับรถเพิ่มขึ้นเพราะอะไร เราต้องถามใครและดูข้อมูลอะไรจึงจะแยกผลของถนนใหม่ออกจากการเติบโตของเมืองได้?",
        transition: "ลองเล่าเรื่องขยายถนนสองครั้ง ครั้งแรกหยุดตอนที่รถคล่องขึ้น ครั้งที่สองตามดูว่าคนเปลี่ยนวิธีเดินทางอย่างไร"
      }
    },
    {
      id: "circular", layout: "circular", maxSteps: 5,
      title: "ขยายถนนแล้วรถคล่องขึ้น จะคล่องไปอีกนานแค่ไหน?",
      subtitle: "City A and City B · From Linear Thinking to Feedback Loops",
      credit: "Systems Thinking · Natthawut Iangtanarat",
      linear: [["ปัญหา", "รถติด"], ["ลงมือแก้", "ขยายถนน"], ["ผลที่หวัง", "รถคล่อง"]],
      shortTerm: "ช่วงแรก คนใช้เวลาเดินทางน้อยลง",
      stages: [
        ["รถติด"],
        ["ขยายถนน"],
        ["ขับรถสะดวกขึ้น"],
        ["คนหันมาใช้", "รถยนต์มากขึ้น"]
      ],
      prompts: [
        "ถ้าวัดผลแค่สัปดาห์แรก เราจะสรุปว่าขยายถนนแล้วได้ผลไหม?",
        "เมื่อถนนรองรับรถได้มากขึ้น เวลาเดินทางเปลี่ยนอย่างไร?",
        "ถ้าขับรถไปถึงเร็วขึ้น คนที่เคยนั่งรถโดยสารอาจตัดสินใจอย่างไร?",
        "เมื่อคนขับรถมากขึ้น จะเกิดอะไรขึ้นกับเวลาเดินทางบนถนนเส้นเดิม?",
        "ถนนที่โล่งขึ้นอาจจูงใจให้คนขับรถมากขึ้น จนรถกลับมาติดอีก เราจึงต้องติดตามทั้งเวลาเดินทางและการเลือกใช้รถ"
      ],
      notes: {
        keyMessage: "ผลที่ได้จากการขยายถนนเปลี่ยนการตัดสินใจของผู้เดินทาง และการตัดสินใจนั้นย้อนกลับมาเปลี่ยนสภาพการจราจรได้",
        script: "เริ่มที่เส้นตรงทางซ้าย แล้วตามเส้นโค้งทีละช่วง ถ้าขับรถได้เร็วขึ้น คนอาจเปลี่ยนจากรถโดยสารมาขับเอง ขับบ่อยขึ้น หรือเดินทางไกลขึ้น เมื่อปริมาณรถเพิ่ม เวลาเดินทางอาจกลับมานานอีก นี่เป็นสมมติฐานเรื่องอุปสงค์เหนี่ยวนำ (Induced Demand) ให้กลุ่มแยกการเดินทางที่เพิ่มขึ้นจริงออกจากการย้ายเส้นทาง ภาพนี้เป็นเรื่องเล่าก่อนฝึกเขียนตัวแปรและเครื่องหมายใน CLD",
        prompt: "ถ้ารถสาธารณะมาตรงเวลาและต่อรถสะดวก ความสัมพันธ์ช่วงไหนอาจเปลี่ยนไป? เราจะตรวจจากข้อมูลอะไร?",
        transition: "ลองสวมบทผู้บริหารเมือง A แล้วดูว่าความต่างระหว่างเป้าหมายกับเวลาที่ใช้จริงนำไปสู่การตัดสินใจอย่างไร"
      }
    },
    {
      id: "city-a", layout: "cityConcept", maxSteps: 4,
      title: "เมือง A เห็นรถติด จึงตัดสินใจสร้างถนน",
      subtitle: "City A · Linear Thinking · ตัวอย่างเวลาเดินทางสมมติ",
      prompts: [
        "เมืองตั้งเป้าให้เดินทางถึงใน 30 นาที แต่วันนี้ใช้ 50 นาที สองตัวเลขนี้บอกอะไรเรา?",
        "เวลาเกินเป้า 20 นาที ถ้าคุณเป็นผู้บริหารเมือง จะตัดสินใจทำอะไร?",
        "เมืองเลือกสร้างถนนเพิ่ม คาดว่าจะเกิดอะไรขึ้นเมื่อเปิดใช้?",
        "ถ้าวัดผลในวันเปิดถนน เราจะรู้ได้อย่างไรว่าคนจะเลือกเดินทางแบบเดิมในอีกหนึ่งปี?"
      ],
      notes: {
        keyMessage: "การคิดเป็นเส้นตรงเริ่มจากเป้าหมายเทียบกับสถานการณ์ เห็นส่วนต่าง แล้วเลือกมาตรการเพื่อให้ได้ผลที่ต้องการ",
        script: "ให้กลุ่มลองคำนวณเวลาที่เกินเป้าจากตัวเลขสมมติ 50 ลบ 30 นาที ก่อนเปิดการตัดสินใจและผลที่คาด ถามว่าในภาพนี้เราหยุดติดตามผลที่จุดใด",
        prompt: "เรากำลังวัดจำนวนถนนหรือเวลาที่คนใช้เดินทางจริง?",
        transition: "เมือง B มองไปอีกหนึ่งขั้น ใครปรับตัวหลังถนนเปิด และการตัดสินใจของเขาย้อนกลับมาหาเมืองอย่างไร?"
      }
    },
    {
      id: "city-b", layout: "cityConcept", maxSteps: 5,
      title: "เมือง B มองทั้งคนวางแผนและคนเดินทาง",
      subtitle: "City B · Non-linear Thinking · A Feedback Perspective",
      prompts: [
        "เมืองดูเวลาเดินทางจริงเทียบกับเป้าหมาย ถ้าห่างกันมากขึ้น เมืองจะทำอะไร?",
        "เมื่อถนนรองรับรถได้มากขึ้น เวลาเดินทางรอบถัดไปจะเปลี่ยนไปอย่างไร?",
        "คนที่ต้องไปให้ทันเวลากำลังเปรียบเทียบอะไร ตอนเลือกว่าจะขับรถหรือนั่งรถโดยสาร?",
        "ถ้าเส้นทางนี้เร็วขึ้น ใครอาจเปลี่ยนมาขับรถเอง?",
        "เมื่อหลายคนตัดสินใจแบบเดียวกัน เวลาเดินทางของทั้งเมืองจะเปลี่ยนอย่างไร?"
      ],
      notes: {
        keyMessage: "ทั้งเมืองและผู้เดินทางต่างมีเป้าหมาย ตัดสินใจ และปรับตัวตามผลที่เห็น ผลจากฝ่ายหนึ่งกลายเป็นเงื่อนไขของอีกฝ่าย",
        script: "ให้ครึ่งห้องเป็นคนวางแผน อีกครึ่งเป็นคนเดินทาง ไล่วงของแต่ละฝ่ายก่อน แล้วตามลูกศรข้ามฝ่ายไปและกลับ อธิบายว่าการขับรถเพิ่มขึ้นเป็นสมมติฐานหนึ่งที่ต้องตรวจจากข้อมูล",
        prompt: "ถ้ามองเฉพาะวงของเมือง เราจะพลาดการตัดสินใจของใคร?",
        transition: "ก่อนวาดแผนภาพทั้งเมือง ลองเริ่มจากเรื่องใกล้ตัว เราจะเปลี่ยนคำว่า ‘กิน’ ให้เป็นสิ่งที่วัดได้อย่างไร?"
      }
    },
    {
      id: "cld-intro", layout: "cldIntro",
      title: "ลูกศรบอกอะไรเกี่ยวกับการกินและน้ำหนักตัว?",
      subtitle: "Basic CLD · เหตุ ผล และเครื่องหมายบนลูกศร (Polarity)",
      lessons: [
        { tag: "สังเกต", body: "คนสองคนกินวันละ 3 มื้อเท่ากัน จะบอกได้ไหมว่าใครได้รับพลังงานมากกว่า?",
          ask: "ลองเปลี่ยนคำว่า “การกิน” ให้เป็นสิ่งที่วัดได้" },
        { tag: "ตัวแปร", body: "วัดพลังงานที่ได้จากอาหารเป็นกิโลแคลอรีต่อวัน และชั่งน้ำหนักตัวเป็นกิโลกรัม",
          ask: "ถ้าเราสนใจผลของการกินต่อน้ำหนัก จะเริ่มลากลูกศรจากฝั่งไหน?" },
        { tag: "เหตุและผล", body: "หางลูกศรอยู่ที่เหตุ (Cause) หัวลูกศรชี้ไปที่ผล (Effect)",
          ask: "ถ้าใช้พลังงานเท่าเดิม แต่ได้พลังงานจากอาหารมากขึ้นต่อเนื่อง น้ำหนักจะต่างจากกรณีที่กินเท่าเดิมอย่างไร?" },
        { tag: "ทิศเดียวกัน", body: "ถ้าใช้พลังงานเท่าเดิม การได้รับพลังงานมากขึ้นทำให้น้ำหนักมีแนวโน้มสูงกว่ากรณีเดิม",
          ask: "ถ้าได้รับพลังงานน้อยลง น้ำหนักก็มีแนวโน้มต่ำลงเมื่อเทียบกับกรณีเดิม ลูกศรจึงยังเป็น +" },
        { tag: "เพิ่มตัวแปร", body: "ลองเพิ่มการออกกำลังกาย โดยวัดพลังงานที่ใช้ต่อวัน",
          ask: "ถ้าได้พลังงานจากอาหารเท่าเดิม แต่ใช้พลังงานจากการออกกำลังกายมากขึ้น จะเกิดอะไรขึ้นกับน้ำหนัก?" },
        { tag: "ทายเครื่องหมาย", body: "ลูกศรทั้งสองชี้ไปที่น้ำหนักตัวเหมือนกัน ผลจะไปในทิศเดียวกันไหม?",
          ask: "ลองเลือก + หรือ − ให้ลูกศรเส้นล่าง แล้วอธิบายว่าปัจจัยใดบ้างที่เราสมมติให้คงเดิม" },
        { tag: "ทิศตรงข้าม", body: "ถ้ากินเท่าเดิม ยิ่งใช้พลังงานออกกำลังกายมาก น้ำหนักยิ่งมีแนวโน้มต่ำกว่ากรณีเดิม",
          ask: "ถ้าใช้พลังงานออกกำลังกายน้อยลง น้ำหนักจะมีแนวโน้มสูงขึ้นเมื่อเทียบกับกรณีเดิม ลูกศรจึงยังเป็น −" },
        { tag: "อ่านเครื่องหมาย", body: "หางลูกศรคือเหตุ หัวลูกศรคือผล ส่วน + และ − บอกทิศทางเมื่อปัจจัยอื่นคงเดิม",
          ask: "ทั้งสองเส้นยังไม่ปิดวง เพราะผลยังไม่ย้อนกลับไปเปลี่ยนเหตุ แล้วถ้าคำพูดกับความโกรธส่งผลถึงกันล่ะ?" }
      ],
      notes: {
        keyMessage: "อ่านจากหางไปหัว หางคือเหตุ หัวคือผล เครื่องหมายบอกว่าผลเปลี่ยนไปทางเดียวกับเหตุ (+) หรือสวนทางกัน (−)",
        script: "ให้ผู้เรียนเสนอวิธีวัดการกิน แล้วค่อยเปิดตัวแปรและหน่วย เลือกน้ำหนักตัวแทนการแบ่งคนว่าอ้วนหรือไม่อ้วน ให้เทียบคนคนเดียวกันในช่วงหลายสัปดาห์ เปลี่ยนเพียงปัจจัยเดียวและถือว่าปัจจัยอื่นคงเดิม เริ่มที่พลังงานจากอาหาร แล้วค่อยเพิ่มพลังงานที่ใช้ในการออกกำลังกาย ถามก่อนเปิดเครื่องหมายทุกครั้ง",
        prompt: "ถ้าลดพลังงานจากอาหาร เครื่องหมาย + ต้องเปลี่ยนไหม? ในที่นี้แปรผันตรงและแปรผกผันหมายถึงทิศทางเท่านั้น ไม่ได้กำหนดสัดส่วนหรือบอกว่าผลดีหรือเสีย หากคนหนึ่งยังใช้พลังงานมากกว่าที่กิน การกินเพิ่มอาจเพียงทำให้น้ำหนักลดช้าลง",
        transition: "ในภาพนี้ลูกศรมาบรรจบกันที่น้ำหนักตัว ลองดูอีกเรื่องที่ผลย้อนกลับมาถึงต้นทางได้จริง คือการโต้เถียงกันของเพื่อนสองคน"
      }
    },

    {
      id: "cld-anger", layout: "illustratedLoop",
      title: "ทำไมยิ่งเถียงกัน คำพูดยิ่งแรงขึ้น?",
      subtitle: "Basic CLD · เมื่อผลย้อนกลับไปเปลี่ยนเหตุ",
      variables: [
        ["words", "ความแรงของคำพูด", "Harshness of words"],
        ["anger", "ระดับความโกรธ", "Anger level"]
      ],
      signs: ["+", "+"], loopName: "ยิ่งโกรธ ยิ่งพูดแรง",
      lessons: [
        { tag: "ตัวแปรสองตัว", body: "ระหว่างที่เพื่อนสองคนเถียงกัน ลองสังเกตคำพูดและอารมณ์ของทั้งคู่",
          ask: "ถ้าคนหนึ่งเริ่มใช้คำพูดแรงขึ้น อีกคนจะรู้สึกอย่างไร?" },
        { tag: "ลูกศรไป", body: "เริ่มจากความแรงของคำพูด แล้วลากลูกศรไปที่ระดับความโกรธของคนฟัง",
          ask: "เมื่อคำพูดแรงขึ้น คนฟังมีแนวโน้มโกรธมากขึ้นหรือน้อยลง?" },
        { tag: "ทิศเดียวกัน", body: "ยิ่งพูดแรง คนฟังยิ่งมีแนวโน้มโกรธมากขึ้น จึงใส่ + ที่หัวลูกศร",
          ask: "เมื่อคนฟังกลายเป็นคนตอบ ความโกรธจะส่งผลต่อคำพูดถัดไปอย่างไร?" },
        { tag: "ลูกศรกลับ", body: "คราวนี้ความโกรธเป็นเหตุ เราจึงลากลูกศรกลับไปที่ความแรงของคำพูด",
          ask: "ถ้ายิ่งโกรธก็ยิ่งตอบโต้แรงขึ้น หัวลูกศรเส้นล่างควรใส่เครื่องหมายอะไร?" },
        { tag: "ปิดวง", body: "ยิ่งโกรธ ยิ่งพูดแรง คำตอบนั้นอาจยิ่งทำให้อีกฝ่ายโกรธ จึงได้ + ทั้งสองเส้น",
          ask: "ลองอ่านให้ครบหนึ่งรอบ เมื่อกลับมาที่คำพูด ผลที่ย้อนกลับมาทำให้คำพูดเบาลงหรือแรงขึ้น?" },
        { tag: "วงจรเสริมแรง", body: "วงจรเสริมแรง (Reinforcing Loop) ขยายการเปลี่ยนแปลงที่เริ่มขึ้น",
          ask: "ถ้าฝ่ายหนึ่งลดความแรงของคำพูดลง อีกฝ่ายอาจตอบอย่างไร? ลองวาดเส้นความโกรธตามเวลา" },
        { tag: "จาก CLD สู่ BOT", body: "ยิ่งพูดแรง ยิ่งโกรธและยิ่งตอบแรง แต่ถ้าพูดเบาลง ความโกรธก็อาจลดลงและคำตอบก็เบาลงด้วย",
          ask: "วง R เสริมได้ทั้งขาขึ้นและขาลง เส้นทั้งสองเป็นคนละสถานการณ์ ถ้าอยากเปลี่ยนทิศ คุณจะลองเปลี่ยนคำพูดตรงไหน?" }
      ],
      notes: {
        keyMessage: "เมื่อความโกรธทำให้คำพูดถัดไปแรงขึ้น คำพูดนั้นก็กลับไปเพิ่มความโกรธ วงจรเดียวกันช่วยให้ทั้งสองฝ่ายค่อย ๆ สงบลงได้",
        script: "ให้คนหนึ่งพูด อีกคนฟัง แล้วสลับบทบาทในประโยคถัดไป ชี้ว่าตัวแปรทั้งสองวัดระดับการโต้ตอบของคู่สนทนา ให้ทายเครื่องหมายทั้งสองครั้ง คำพูดแรงเป็นสิ่งที่ไม่พึงประสงค์ แต่ลูกศรยังเป็นบวก เพราะทั้งสองตัวแปรเปลี่ยนไปทางเดียวกัน ในวงนี้ไม่มีลิงก์ลบ ผลกลับมาเสริมสิ่งที่เริ่มขึ้น จึงเป็น R",
        prompt: "ลองให้ครึ่งห้องวาดกราฟกรณีพูดแรงขึ้น อีกครึ่งวาดกรณีที่คนหนึ่งตั้งใจใช้คำอ่อนลง อ่านเส้นจากระดับเริ่มต้นเดียวกัน กราฟเป็นภาพสมมติ ไม่ได้ทำนายอารมณ์ของใคร",
        transition: "เมื่อโกรธแล้วพูดแรง ความโกรธอาจยิ่งเพิ่มขึ้น ลองเปลี่ยนเป็นความหิวดูบ้าง พอเรากินแล้ว ความหิวจะเป็นอย่างไร?"
      }
    },

    {
      id: "cld-hunger", layout: "illustratedLoop",
      title: "จากหิวจนอิ่ม เราหยุดกินตอนไหน?",
      subtitle: "Basic CLD · ความหิวกับการกิน",
      variables: [
        ["hungry", "ระดับความหิว", "Hunger level"],
        ["eating", "ปริมาณที่กินต่อมื้อ", "Food per meal"]
      ],
      signs: ["+", "−"], loopName: "กินคลายหิว",
      lessons: [
        { tag: "ตัวแปรสองตัว", body: "ลองนึกถึงมื้อเที่ยงวันที่กินข้าวเช้ามาเต็มที่ เทียบกับวันที่ไม่ได้กินข้าวเช้า",
          ask: "ถ้าอาหารเที่ยงเหมือนกัน วันไหนคุณน่าจะหิวกว่า แล้วจะกินมากแค่ไหน?" },
        { tag: "ลูกศรไป", body: "เริ่มจากความหิวก่อนมื้ออาหาร แล้วลากลูกศรไปที่ปริมาณที่กิน",
          ask: "ถ้าหิวมากขึ้น เรามักกินมากขึ้นหรือน้อยลง? ลองเลือก + หรือ −" },
        { tag: "ทิศเดียวกัน", body: "ยิ่งหิวมาก เรามักกินมากขึ้น ถ้าหิวน้อยก็มักกินน้อยลง จึงใส่ +",
          ask: "ลองนึกถึงตอนกินไปแล้วครึ่งจาน คราวนี้อะไรเป็นเหตุ อะไรเป็นผล?" },
        { tag: "ลูกศรกลับ", body: "คราวนี้ให้ปริมาณที่กินเป็นเหตุ แล้วลากลูกศรกลับไปที่ความหิว",
          ask: "ถ้าเริ่มหิวพอ ๆ กัน กินเต็มจานกับกินแค่สองคำ แบบไหนจะเหลือความหิวมากกว่า?" },
        { tag: "ทิศตรงข้าม", body: "ยิ่งกินมาก ยิ่งเหลือความหิวน้อย ถ้ากินน้อย ก็ยังหิวมากกว่า จึงใส่ −",
          ask: "ลองไล่ครบหนึ่งรอบ ผลที่ย้อนกลับมาทำให้ความหิวเพิ่มขึ้นเหมือนความโกรธ หรือช่วยลดความหิวลง?" },
        { tag: "วงจรปรับสมดุล", body: "หิวจึงกิน พอหิวน้อยลงก็เริ่มชะลอ จนอิ่มพอดีแล้วหยุด นี่คือวงจรปรับสมดุล (Balancing Loop)",
          ask: "ถ้ากินเร็วมากจนรู้ตัวว่าอิ่มช้าไป เราอาจกินเลยจุดที่พอดีไปแค่ไหน?" },
        { tag: "จาก CLD สู่ BOT", body: "วง B ช่วยพาเรากลับมาที่จุดพอดี ถ้ารู้สึกอิ่มช้า เราอาจกินเกินแล้วต้องปรับอีกครั้ง",
          ask: "เส้นประคือระดับที่สบายท้อง ลองเทียบสามกรณี ถ้าเริ่มจากหิวมาก อิ่มเกินไป หรือรู้ตัวว่าอิ่มช้า กราฟจะต่างกันอย่างไร?" }
      ],
      notes: {
        keyMessage: "ยิ่งหิว ยิ่งกิน (+) ยิ่งกิน ความหิวที่เหลือยิ่งน้อย (−) ผลจึงย้อนมาลดสิ่งที่เริ่มต้น ต่างจากวง R ที่คำพูดแรงกลับไปเพิ่มความโกรธ",
        script: "ให้ผู้เรียนลองทายเครื่องหมายก่อนเปิดทั้งสองครั้ง เทียบมื้ออาหารของคนคนเดียวกันเมื่อปัจจัยอื่นคงเดิม ลูกศรแรกเริ่มที่ความหิวก่อนกิน ลูกศรกลับดูความหิวหลังกิน เมื่อหิวน้อยลง ความอยากกินต่อก็ลดลง วงนี้มีเครื่องหมายลบหนึ่งตำแหน่ง จึงเป็น B",
        prompt: "กราฟเป็นภาพสมมติสามกรณีตามเวลา เส้นประคือระดับที่รู้สึกสบายท้อง ถ้าหิวมาก เรากินแล้วความหิวค่อย ๆ ลดลง ถ้าอิ่มเกินไป เราพักกินจนเริ่มหิวขึ้นตามเวลา ถ้ารับรู้ความอิ่มช้าและปรับมากเกินไป ระดับความหิวอาจแกว่งรอบจุดพอดีในหลายมื้อได้ ลองชี้ว่าช่วงใดอยู่เหนือหรือต่ำกว่าเส้นประ",
        transition: "วง R ทำให้ความโกรธเพิ่มขึ้นได้ ส่วนวง B ทำให้ความหิวลดลง แล้วถ้าความเครียดจากงานอยู่ในทั้งสองวงพร้อมกัน จะเกิดอะไรขึ้น?"
      }
    },

    {
      id: "s02-cld-basics",
      layout: "cldBasics",
      accent: "b",
      durationMin: 4,
      kicker: "CLD BASICS · CAUSAL LOOP DIAGRAM",
      title: "พื้นฐาน CLD · เมื่อเครียดจากงาน เรารับมืออย่างไร?",
      subtitle: "แผนภาพวงจรเหตุและผล (Causal Loop Diagram) แสดงว่าเมื่อสิ่งหนึ่งเปลี่ยนไป จะส่งผลต่อสิ่งอื่นและย้อนกลับมาที่จุดเริ่มต้นได้อย่างไร",
      lessons: [
        {
          tag: "เริ่มจากเรื่องเล่า", title: "หลังเลิกเวร เคยหยุดคิดเรื่องงานไม่ได้ไหม?",
          body: "งานจบไปแล้ว แต่เรายังนึกถึงสิ่งที่เกิดขึ้นซ้ำ ๆ จนรู้สึกเครียดกว่าเดิม ถ้าจะเล่าเรื่องนี้ด้วยวงจรหนึ่งวง จะเริ่มจากอะไร?",
          tip: "ลองบอกเพื่อนว่ามีอะไรในเรื่องนี้ที่วัดได้และเปลี่ยนไปในแต่ละวัน"
        },
        {
          tag: "ตัวแปรแรก", title: "อะไรเพิ่มหรือลดได้?",
          body: "หลังจบเวร ลองให้คะแนนความเครียดจากงาน 0–10 คะแนนนี้อาจเปลี่ยนไปในแต่ละวัน เราจึงใช้ “ระดับความเครียดจากงาน” เป็นตัวแปร",
          tip: "ตั้งชื่อด้วยคำนามที่เป็นกลาง เก็บคำว่า “เพิ่มขึ้น” หรือ “ลดลง” ไว้อธิบายความสัมพันธ์"
        },
        {
          tag: "ตัวแปรที่สอง", title: "เราจะวัดการคิดวนได้อย่างไร?",
          body: "ลองนับจำนวนนาทีที่ใช้คิดเรื่องงานซ้ำ ๆ หลังเลิกเวรแต่ละวัน วางเวลาที่ใช้คิดวนไว้ทางซ้ายของระดับความเครียด",
          tip: "ถ้าความเครียดทำให้เราคิดวน ลูกศรควรเริ่มจากตัวแปรใดและชี้ไปทางไหน?"
        },
        {
          tag: "เปิดลูกศรเส้นแรก", title: "ความเครียดส่งผลต่อเวลาที่คิดวนอย่างไร?",
          body: "ตามลูกศรเส้นบนจากความเครียดไปยังเวลาที่คิดวนทางซ้าย เทียบสองวันที่มีเวลาหลังเลิกเวรเท่ากัน โดยให้ปัจจัยอื่นคงที่",
          tip: "ถ้าเครียดกว่าเดิม คิดว่าจะใช้เวลาคิดวนมากขึ้นหรือน้อยลง? ลองเลือก + หรือ − แล้วบอกเหตุผล"
        },
        {
          tag: "เปิดเครื่องหมาย", title: "+ เปลี่ยนไปทางเดียวกัน",
          body: "ในตัวอย่างนี้ เมื่อเครียดมากขึ้น เราใช้เวลาคิดเรื่องงานซ้ำมากขึ้น ทั้งสองตัวแปรจึงเปลี่ยนไปทางเดียวกัน",
          tip: "เครื่องหมายบอกทิศทางการเปลี่ยนแปลง ถ้าความเครียดลดลง เวลาที่คิดวนจะเปลี่ยนอย่างไร?"
        },
        {
          tag: "เปิดลูกศรย้อนกลับ", title: "คิดวนนานขึ้นแล้วเครียดมากขึ้นหรือน้อยลง?",
          body: "ตามลูกศรเส้นล่างจากการคิดวนทางซ้ายกลับมาที่ความเครียด ลองเทียบกับวันที่หยุดคิดเรื่องงานได้เร็วกว่า โดยให้ภาระงานเท่ากัน",
          tip: "เมื่อตัวแปรต้นทางเพิ่มขึ้น ผลปลายทางจะสูงขึ้นหรือต่ำลง? ลองเลือกเครื่องหมายก่อนคลิกอีกครั้ง"
        },
        {
          tag: "เปิดเครื่องหมาย", title: "+ ผลย้อนกลับไปทางเดียวกัน",
          body: "ในกรณีนี้ เมื่อใช้เวลาคิดวนนานขึ้น ความเครียดก็สูงขึ้น เมื่อคิดวนน้อยลง ความเครียดก็ลดลง",
          tip: "นับเครื่องหมายลบในวงนี้มีกี่ตัว? ถ้าเริ่มจากเครียดมากขึ้น ผลที่วนกลับมาจะขยาย (R) หรือถ่วง (B) การเปลี่ยนแปลงเดิม?"
        },
        {
          tag: "เปิด R/B", title: "วงจรเสริมแรง (R · Reinforcing)",
          body: "ความเครียดทำให้เราคิดวนมากขึ้น การคิดวนส่งผลให้ความเครียดสูงขึ้นอีก วงนี้มีลบ 0 ตัว เป็นจำนวนคู่ จึงเป็น R",
          tip: "ลองตั้งชื่อวงด้วยคำสั้น ๆ ให้คนที่ไม่ได้เห็นแผนภาพเข้าใจว่าเหตุและผลเสริมกันอย่างไร"
        },
        {
          tag: "เปิดชื่อวง", title: "วง R · ยิ่งคิดยิ่งเครียด (Stress spiral)",
          body: "เริ่มจากความเครียด อ่านทวนเข็มนาฬิกาไปยังเวลาที่คิดวน แล้วกลับมาที่ความเครียด ชื่อนี้อธิบายสิ่งที่เกิดซ้ำได้อย่างไร?",
          tip: "ถ้าเราใช้เวลาหลังเลิกเวรอีกแบบ ผลที่ย้อนกลับมาจะยังเหมือนเดิมไหม?"
        },
        {
          tag: "เพิ่มตัวแปรทางขวา", title: "เมื่อเครียด เรารับมืออย่างไรบ้าง?",
          body: "เก็บวง R ไว้ทางซ้าย แล้วเพิ่มการใช้วิธีรับมือทางขวา ลองนับจำนวนครั้งที่เราพักสั้น ๆ หรือคุยกับเพื่อนในแต่ละสัปดาห์",
          tip: "ถ้าความเครียดตรงกลางมีผลต่อการใช้วิธีรับมือ เราจะลากลูกศรไปทางไหน?"
        },
        {
          tag: "เปิดลูกศรทางขวา", title: "เมื่อเครียดมากขึ้น เราจะรับมือบ่อยขึ้นหรือน้อยลง?",
          body: "อ่านจากระดับความเครียดไปยังการใช้วิธีรับมือ ลองนึกถึงสัปดาห์ที่งานหนักกว่าปกติ โดยที่เวลาพักและคนช่วยยังเท่าเดิม",
          tip: "ลูกศรบอกว่าอะไรส่งผลต่ออะไร ลองเลือกเครื่องหมายแล้วอธิบายเหตุผล ก่อนคลิกอีกครั้งเพื่อดูคำตอบ"
        },
        {
          tag: "เปิดเครื่องหมาย", title: "+ เปลี่ยนไปทางเดียวกัน",
          body: "สมมติว่ายิ่งเครียด เราก็ยิ่งใช้วิธีรับมือบ่อยขึ้น ถ้าเครียดน้อยลงก็ใช้วิธีรับมือน้อยลง ลูกศรจึงชี้จากความเครียดไปยังการรับมือ",
          tip: "พิจารณาทีละเส้นโดยให้ปัจจัยอื่นคงที่ เครื่องหมายบอกทิศทางการเปลี่ยนแปลง ไม่ได้บอกว่าดีหรือร้าย"
        },
        {
          tag: "เปิดลูกศรย้อนกลับ", title: "เมื่อใช้วิธีรับมือบ่อยขึ้น ความเครียดจะเปลี่ยนอย่างไร?",
          body: "ตามลูกศรเส้นล่างจากการใช้วิธีรับมือกลับมาที่ความเครียด ลองเทียบสองวันที่ภาระงานเท่ากัน แต่เราพักหรือคุยกับเพื่อนต่างกัน",
          tip: "ผลจะสูงขึ้นหรือต่ำลงเมื่อเทียบกับวันที่ไม่ได้พัก? จะเห็นผลทันทีหรือต้องรอ?"
        },
        {
          tag: "เปิดเครื่องหมาย", title: "− เปลี่ยนไปคนละทาง",
          body: "ถ้าวิธีที่เลือกช่วยได้จริง ยิ่งใช้บ่อย ความเครียดก็ยิ่งต่ำกว่าที่ควรจะเป็น หากใช้น้อยลง ความเครียดก็สูงขึ้นเมื่อเทียบกับเดิม",
          tip: "ขีดคู่ || บอกว่าอาจต้องพักต่อเนื่องหลายวันจึงเห็นผล ลองนับเครื่องหมายลบทั้งวง ผลที่ย้อนกลับมาขยาย (R) หรือถ่วง (B) การเปลี่ยนแปลงแรก?"
        },
        {
          tag: "เปิด R/B", title: "วงจรปรับสมดุล (B · Balancing)",
          body: "เมื่อความเครียดเพิ่ม เราใช้วิธีรับมือมากขึ้น ผลที่ย้อนกลับมาช่วยลดความเครียด จึงต้านการเปลี่ยนแปลงแรก",
          tip: "มีลบ 1 ตัว เป็นจำนวนคี่ จึงเป็น B ลูกศรวงกลมบอกทิศที่อ่าน ลองตั้งชื่อสั้น ๆ ให้เพื่อนนึกออกว่าวงนี้ทำอะไร"
        },
        {
          tag: "เปิดชื่อวง", title: "วง B · คลายเครียด (Stress relief)",
          body: "เริ่มที่ความเครียดตรงกลาง อ่านวง R ทางซ้ายทวนเข็ม แล้วอ่านวง B ทางขวาตามเข็ม ผลของแต่ละวงย้อนมาที่ตัวแปรเดิมอย่างไร?",
          tip: "ถ้าการรับมือต้องใช้เวลาจึงเห็นผล วงไหนอาจมีอิทธิพลมากกว่าในช่วงแรก? เราจะสังเกตได้จากอะไร?"
        }
      ],
      notes: {
        timing: "4 นาที",
        keyMessage: "เริ่มจากตัวแปรสองตัว อ่านเหตุไปหาผลทีละเส้น แล้วจึงนับเครื่องหมายลบในวง",
        script: "เริ่มที่วงเส้นประเปล่า ให้ผู้เรียนเล่าเรื่องหลังเวร ตั้งชื่อตัวแปรสองตัว แล้วค่อย ๆ เปิดลูกศร ถามทิศทางก่อนเปิดเครื่องหมายทุกครั้ง ให้ทายชนิดวงก่อนเปิด R และชวนตั้งชื่อก่อนเปิดชื่อวง เสร็จแล้วคงวง R ทางซ้ายไว้ เพิ่มการรับมือทางขวาโดยใช้ระดับความเครียดร่วมกัน ทำซ้ำจนเปิด B แล้วชวนเทียบทั้งสองวง",
        prompt: "วง R ด้านซ้ายหมุนทวนเข็ม วง B ด้านขวาหมุนตามเข็ม ถ้ากลับทิศการวาดโดยคงเหตุ ผล และเครื่องหมายทุกเส้นไว้ ชนิดวงจะเปลี่ยนไหม? ลูกศรวงกลมบอกทางเดิน ส่วนจำนวนเครื่องหมายลบบอก R/B",
        transition: "ต่อไปชมเรื่องของ Alma ถึง 02:20 ลองสังเกตว่าผลอะไรเกิดขึ้นทันที และผลอะไรอาจย้อนกลับมาภายหลัง"
      }
    },
    {
      id: "farm", layout: "farm",
      title: "ทำไมจำนวนไก่ในฟาร์มจึงขึ้น ๆ ลง ๆ?",
      subtitle: "Basic CLD · ลองวาดจากเรื่องเล่า",
      lead: "ลูกค้าอยากซื้อไก่ตลอด แต่บางช่วงเจ้าของฟาร์มกลับมีไก่ไม่พอขาย",
      story: [
        "ยิ่งในฟาร์มมีไก่มาก ก็ยิ่งมีไข่ฟักเป็นลูกไก่มาเติมให้ฝูงขยายใหญ่ขึ้นเรื่อย ๆ",
        "เมื่อไก่ชุกชุมต่อเนื่อง ประชากรสุนัขจิ้งจอกจึงค่อย ๆ เพิ่มจำนวนตามมาทีหลัง แล้วเข้ามากินทั้งไก่ที่พร้อมขายและไข่ที่จะฟักเป็นรุ่นต่อไป",
        "แม้ไก่จะเริ่มขาดแคลน แต่ฝูงจิ้งจอกยังไม่ลดลงในทันที ไก่และไข่จึงถูกล่าต่อจนฟาร์มมีไก่ไม่พอขาย — จนเมื่ออาหารร่อยหรอไปสักพักและฝูงจิ้งจอกลดจำนวนลง ไก่ที่เหลือรอดจึงค่อย ๆ ออกไข่ขยายฝูงกลับมาใหม่ วนเป็นวัฏจักรซ้ำรอยเดิม"
      ],
      task: "ลองวาด CLD ด้วยตัวแปร 3 ตัว ลากลูกศร ใส่ + หรือ − แล้วตั้งชื่อแต่ละวง ตรงไหนควรใส่เครื่องหมายหน่วงเวลา (||)?",
      notes: {
        keyMessage: "โจทย์คืออธิบายว่าทำไมจำนวนไก่จึงขึ้นลง ทั้งที่ยังมีคนต้องการซื้อ",
        script: "หลังดูกรณี Alma ให้แต่ละคนร่างแผนภาพก่อนเห็นเฉลย เริ่มจากนับสิ่งที่เปลี่ยนจำนวนได้ในฟาร์ม สมมติว่าความต้องการซื้อและเงื่อนไขอื่นคงเดิม แล้วจับคู่ผลัดกันอ่านลูกศร",
        prompt: "ถ้าไก่ลดลงวันนี้ อะไรจะเปลี่ยนตามทันที และอะไรยังต้องรอ?",
        transition: "เทียบภาพของกลุ่มกับเฉลยทีละเส้น อธิบายเหตุผลก่อนเปิดเครื่องหมายทุกครั้ง"
      }
    },
    {
      id: "farm-solution", layout: "farmSolution", svgKind: "farm",
      title: "ไก่ ไข่ และสุนัขจิ้งจอก",
      subtitle: "Basic CLD · เฉลยทีละขั้น",
      lessons: [
        { tag: "ตัวแปรแรก", body: "เริ่มจากจำนวนไก่ที่มีอยู่ในฟาร์มวันนี้", ask: "ไก่ผลิตอะไรที่เรานับได้อีก?" },
        { tag: "ตัวแปรที่สอง", body: "นับไข่ที่ยังอยู่ในรังและมีโอกาสฟักเป็นลูกไก่", ask: "ถ้าเริ่มจากการออกไข่ ลูกศรควรชี้จากอะไรไปหาอะไร?" },
        { tag: "ลูกศร", body: "จำนวนไก่ส่งผลต่อจำนวนไข่", ask: "ถ้าสัดส่วนแม่ไก่เท่าเดิม เมื่อมีไก่มากขึ้น เราจะได้ไข่มากขึ้นหรือน้อยลง?" },
        { tag: "เครื่องหมาย", body: "ไก่มากขึ้นก็มีแม่ไก่ที่ออกไข่มากขึ้น จึงใช้เครื่องหมาย +", ask: "เมื่อไข่ฟัก ผลจะย้อนกลับไปที่ตัวแปรไหน?" },
        { tag: "ลูกศร", body: "ลากจากจำนวนไข่กลับไปหาจำนวนไก่", ask: "ถ้าไข่ฟักสำเร็จในสัดส่วนเท่าเดิม เมื่อมีไข่มากขึ้นจะได้ลูกไก่กี่ตัวเมื่อเทียบกับเดิม?" },
        { tag: "เครื่องหมาย", body: "ไข่มากขึ้นก็ฟักได้ลูกไก่มากขึ้น จึงใช้เครื่องหมาย +", ask: "เริ่มจากไก่เพิ่ม เมื่อวนกลับมา ผลจะเสริมหรือถ่วงการเพิ่มของไก่?" },
        { tag: "ชนิดวง", body: "R1 เป็นวงจรเสริมแรง เพราะไม่มีลูกศรที่มีเครื่องหมายลบ", ask: "ลองตั้งชื่อสั้น ๆ ให้คนฟังนึกออกว่าไก่เพิ่มขึ้นได้อย่างไร" },
        { tag: "ชื่อวง", body: "ไก่ออกไข่ ไข่ฟักเป็นลูกไก่ วงนี้จึงช่วยให้ฝูงใหญ่ขึ้น", ask: "ในเรื่องมีสัตว์อะไรอีกที่เปลี่ยนจำนวนตามไก่?" },
        { tag: "ตัวแปรที่สาม", body: "เพิ่มจำนวนสุนัขจิ้งจอกที่อาศัยอยู่รอบฟาร์ม", ask: "ถ้าไก่เป็นอาหารของสุนัขจิ้งจอก เราจะลากลูกศรจากตัวไหนก่อน?" },
        { tag: "ลูกศร", body: "ลากจากจำนวนไก่ไปหาจำนวนสุนัขจิ้งจอก", ask: "ถ้ามีอาหารมากขึ้น จำนวนสุนัขจิ้งจอกจะเปลี่ยนไปทางไหน?" },
        { tag: "เครื่องหมาย", body: "เมื่อมีไก่มากขึ้น สุนัขจิ้งจอกมีอาหารมากขึ้น จึงเพิ่มจำนวนได้ (+)", ask: "สุนัขจิ้งจอกส่งผลกลับมาที่ฝูงไก่อย่างไร?" },
        { tag: "ลูกศร", body: "ลากจากจำนวนสุนัขจิ้งจอกกลับไปหาจำนวนไก่", ask: "ถ้ามีผู้ล่ามากขึ้น จะเหลือไก่ในฟาร์มมากขึ้นหรือน้อยลง?" },
        { tag: "เครื่องหมาย", body: "สุนัขจิ้งจอกมากขึ้น ล่าไก่มากขึ้น ไก่จึงเหลือน้อยลง (−)", ask: "วงด้านซ้ายมีเครื่องหมายลบกี่ตัว เป็นวง R หรือ B?" },
        { tag: "ชนิดวง", body: "B1 เป็นวงจรปรับสมดุล มีลบหนึ่งตัว ผลย้อนกลับจึงถ่วงการเพิ่มของไก่", ask: "จะตั้งชื่อวงนี้ให้เห็นบทบาทของผู้ล่าได้อย่างไร?" },
        { tag: "ชื่อวง", body: "วงการล่าไก่ช่วยอธิบายว่าทำไมไก่ที่มีอยู่จึงลดลง", ask: "สุนัขจิ้งจอกยังกินอะไรที่ทำให้ไก่รุ่นต่อไปลดลงด้วย?" },
        { tag: "ลูกศร", body: "ลากเส้นโค้งด้านบนจากสุนัขจิ้งจอกไปหาไข่", ask: "ถ้าแม่ไก่ออกไข่เท่าเดิม แต่สุนัขจิ้งจอกเพิ่มขึ้น จะเหลือไข่ให้ฟักเท่าไร?" },
        { tag: "เครื่องหมาย", body: "สุนัขจิ้งจอกมากขึ้น กินไข่มากขึ้น ไข่จึงเหลือน้อยลง (−)", ask: "ลองตามเส้นจากไข่ไปหาไก่ ต่อไปยังสุนัขจิ้งจอก แล้วกลับมาที่ไข่ วงนี้เป็นวงชนิดใด?" },
        { tag: "ชนิดวง", body: "B2 เป็นวงจรปรับสมดุล มีลบหนึ่งตัวและบวกสองตัว", ask: "วงนี้ลดจำนวนไก่ต่างจากวง B1 อย่างไร?" },
        { tag: "ชื่อวง", body: "การล่าลดไก่ที่มีอยู่ ส่วนการกินไข่ทำให้ลูกไก่รุ่นถัดไปเกิดน้อยลง", ask: "เมื่ออาหารลดลง จำนวนผู้ล่ายังไม่ลดทันที ควรใส่เครื่องหมาย || บนเส้นไหน?" },
        { tag: "ระยะหน่วง", body: "จำนวนสุนัขจิ้งจอกปรับตัวช้ากว่าจำนวนไก่ จึงใส่ || บนเส้นจากไก่ไปสุนัขจิ้งจอก", ask: "ไก่เหลือน้อยแต่ยังถูกล่าต่อ ฝูงไก่จะฟื้นตัวอย่างไร? ลองวาดกราฟจำนวนสัตว์ทั้งสองตามเวลา" }
      ],
      notes: {
        keyMessage: "R1 เพิ่มจำนวนไก่ ส่วน B1 ลดไก่ที่มีอยู่ และ B2 ลดลูกไก่รุ่นถัดไป การตอบสนองที่ล่าช้าของผู้ล่าอาจทำให้ฝูงไก่ฟื้นช้าและจำนวนไก่ขึ้นลง",
        script: "เปิดทีละตัวแปร ให้ผู้เรียนบอกเหตุและผล จากนั้นคลิกแสดงลูกศร รอคำตอบก่อนเปิดเครื่องหมาย พอครบวงจึงเปิด R1, B1 หรือ B2 แล้วค่อยตั้งชื่อ แยกสัดส่วนแม่ไก่และอัตราฟักให้คงที่เมื่อพิจารณาทีละเส้น จบด้วยระยะหน่วงที่โจทย์เน้นจากไก่ไปยังสุนัขจิ้งจอก",
        prompt: "ถ้ามีข้อมูลรายสัปดาห์ เราคาดว่าจำนวนสัตว์ชนิดไหนจะถึงจุดสูงสุดก่อน? CLD นี้เสนอคำอธิบายที่ต้องทดสอบ ยังบอกขนาดหรือคาบการแกว่งไม่ได้",
        transition: "ในฟาร์มเราตามลูกศรกลับมาที่จำนวนไก่ คราวนี้กลับไปเมือง B แล้วลองตามผลของการขยายถนนกลับมาที่เวลาเดินทาง"
      }
    },

    {
      id: "city-cld", layout: "cityMap", svgKind: "traffic",
      title: "เมือง B ทำไมถนนใหม่จึงอาจโล่งได้ไม่นาน?",
      subtitle: "City B · Causal Loop Diagram",
      effects: [
        "ยิ่งเดินทางนานเกินเป้า คนยิ่งเรียกร้องให้เมืองแก้รถติด",
        "เมื่อแรงกดดันสูงขึ้น เมืองมีแนวโน้มสร้างถนนมากขึ้น",
        "ถนนรองรับรถได้มากขึ้นเมื่อสร้างเสร็จ ต้องรอระยะหนึ่ง (||)",
        "ถ้าปริมาณรถเท่าเดิม ถนนที่รองรับรถได้มากขึ้นจะลดเวลาเดินทาง",
        "เมื่อขับรถใช้เวลานานขึ้น คนอยากขับรถน้อยลง แล้วถ้าใช้เวลาสั้นลงล่ะ?",
        "เมื่อขับรถสะดวก คนอาจเพิ่มเที่ยวที่เคยงดไว้",
        "ยิ่งขับหลายเที่ยว ปริมาณการจราจรรวมก็ยิ่งเพิ่ม",
        "ถ้าความจุถนนคงเดิม ยิ่งมีรถใช้ถนนมาก เวลาเดินทางยิ่งนาน",
        "เมื่อขับรถสะดวก คนอาจเลือกจุดหมายที่ไกลขึ้น",
        "แม้จำนวนเที่ยวคงเดิม การขับไกลขึ้นก็ทำให้รถใช้ถนนมากขึ้น",
        "เมื่อขับรถสะดวกขึ้น คนบางส่วนอาจค่อย ๆ เลิกใช้รถสาธารณะ (||)",
        "เมื่อคนใช้ขนส่งสาธารณะมากขึ้น ความจำเป็นต้องมีรถส่วนตัวอาจลดลง",
        "ถ้าจำนวนคนคงเดิม เมื่อมีรถต่อคนมากขึ้น จำนวนรถในเมืองก็เพิ่ม",
        "ถ้าใช้รถแต่ละคันบ่อยเท่าเดิม ยิ่งมีรถมาก ปริมาณการจราจรยิ่งเพิ่ม",
        "ยิ่งตั้งเป้าเวลาไว้นานขึ้น ส่วนที่เกินเป้ายิ่งน้อย แรงกดดันจึงลดลง",
        "เมื่อเมืองเติบโตและรายได้เพิ่ม คนอาจมีรถต่อคนมากขึ้น ลองตรวจด้วยข้อมูลในพื้นที่",
        "ถ้าค่าโดยสารแพงขึ้น การขับรถเองอาจน่าสนใจขึ้นเมื่อเทียบกัน",
        "รถสาธารณะที่เพียงพอช่วยลดแรงจูงใจให้ขับรถเอง ลองเทียบผลของการเพิ่มเที่ยวรถกับการลดค่าโดยสาร"
      ],
      loopQuestions: [
        "ถ้าขยายถนนแล้วคนไปถึงเร็วขึ้น คนจะยังเรียกร้องให้ขยายถนนอีกเท่าเดิมไหม?",
        "ถ้าถนนโล่งจนหลายคนขับรถออกจากบ้านบ่อยขึ้น ถนนจะยังโล่งอยู่ไหม?",
        "ถ้าเราขับวันละสองเที่ยวเท่าเดิม แต่ไปไกลกว่าเดิม รถจะอยู่บนถนนนานขึ้นไหม?",
        "ถ้าคนที่เคยนั่งรถเมล์หันมาขับรถเองมากขึ้น เราจะยังไปถึงเร็วเหมือนเดิมไหม?"
      ],
      readLoops: [
        "พอคนไปถึงเร็วขึ้น เสียงเรียกร้องให้ขยายถนนอีกก็เบาลง",
        "เวลาเดินทางที่สั้นลงอาจชวนให้ขับรถบ่อยขึ้น จนเวลาที่ประหยัดได้ลดลง",
        "แม้จำนวนเที่ยวเท่าเดิม การขับไกลขึ้นก็อาจทำให้รถกลับมาติดอีก",
        "เมื่อคนหันมาขับรถเอง ผู้ใช้รถสาธารณะอาจลดลง และจำนวนรถในเมืองอาจเพิ่มขึ้น"
      ],
      notes: {
        keyMessage: "พอไปถึงเร็วขึ้น คนก็เรียกร้องให้ขยายถนนน้อยลง (B1) แต่ถ้าคนขับบ่อยขึ้น ขับไกลขึ้น หรือเปลี่ยนมาขับรถเอง (B2–B4) เวลาที่ประหยัดได้ก็อาจหายไป",
        script: "ชวนกลับไปดูเป้าหมาย 30 นาทีของเมือง B ที่ตอนนี้เดินทางจริง 50 นาที เริ่มจากเวลาเดินทาง เมื่อเปิดลูกศรให้ทายเครื่องหมายโดยถือว่าปัจจัยอื่นคงที่ B1 เพิ่มความจุถนน B2 เพิ่มจำนวนเที่ยว B3 ขับไกลขึ้น และ B4 เปลี่ยนวิธีเดินทาง ปริมาณการจราจรในภาพรวมทั้งจำนวนเที่ยวและระยะทางที่รถวิ่งในพื้นที่ จากนั้นเปิดปัจจัยภายนอกและมาตรการที่เมืองทดลองได้ สีเหลืองชี้จุดคานงัด สีส้มชี้ทางเลือกเชิงนโยบาย",
        prompt: "เลือกมาตรการหนึ่ง เช่น เพิ่มเที่ยวรถโดยสารหรือลดค่าโดยสาร ไล่ผลไปถึงเวลาเดินทาง ใครได้ประโยชน์ จะวัดผลหลังเริ่มนานแค่ไหน และจะใช้อะไรหักล้างสมมติฐาน?",
        transition: "เมืองสร้างถนน แต่ผู้เดินทางเลือกว่าจะใช้รถอย่างไร ในเรื่องของ Alma ใครเปลี่ยนพฤติกรรมเมื่อมีวัคซีนฟรี? ลองเทียบกับเหตุการณ์ที่พบในพื้นที่"
      }
    },

    {
      id: "s03-roadmap",
      layout: "inquiry", maxSteps: 3,
      title: "จากเรื่องของ Alma สู่โจทย์ภาคสนามของเรา",
      subtitle: "Language of Systems Thinking · From Story to Structure",
      columns: ["สิ่งที่เราเรียนจาก Alma", "คำถามสำหรับกลุ่ม"],
      rows: [
        ["ภาพที่อยากเห็น", "Alma อยากให้คนมีภูมิคุ้มกันมากขึ้นและโรคระบาดน้อยลง", "ใครควรได้ประโยชน์จากมาตรการในพื้นที่ ทีมกับคนในชุมชนอยากเห็นผลเดียวกันไหม?"],
        ["ความจริงวันนี้", "จำนวนคนที่มาขอวัคซีนกับจำนวนคนที่ได้รับวัคซีนจริงอาจต่างกัน", "ลองวาดกราฟแนวโน้มของผลลัพธ์ที่กลุ่มสนใจ ข้อมูลช่วงใดที่ยังขาด?"],
        ["โครงสร้างระบบ", "เมื่อภาระงานเพิ่ม คิวอาจยาวขึ้นและคนบางส่วนอาจกลับโดยไม่ได้ฉีด", "วาด CLD เลือกหนึ่งใน 11 แม่แบบที่อาจอธิบายเรื่องนี้ได้ แล้วระบุลูกศรที่ต้องตรวจสอบกับคนในพื้นที่"]
      ],
      prompts: ["เลือกเรื่องที่เกิดซ้ำในพื้นที่หนึ่งเรื่อง ลองให้เพื่อนอีกคนเล่าจากมุมผู้รับบริการ", "ถ้าไม่มีตัวเลข เราจะถามใครเพื่อทบทวนแนวโน้มก่อน?", "สำหรับ Form 3A ลองเสนอว่ากติกาหรือกรอบความคิดใดควรเปลี่ยน แล้วจะสังเกตผลอย่างไร"],
      notes: {
        timing: "2 นาที",
        keyMessage: "เตรียม Form 3A วันที่ 29 ธ.ค. 69 เชื่อมเกณฑ์การคิดวิเคราะห์และสังเคราะห์ 20 คะแนน กับการปรับกระบวนทัศน์ 20 คะแนน",
        script: "ลองใช้สิ่งที่เรียนจากเรื่อง Alma ระบุเหตุการณ์ รูปแบบที่เกิดซ้ำ และโครงสร้างที่อาจทำให้เกิดรูปแบบนั้น เลือกหนึ่งลูกศรที่อยากตรวจสอบก่อนร่างข้อเสนอ Form 3A",
        prompt: "ดาวน์โหลดใบสรุป (Summary PDF) และใบงาน (Worksheet PDF) ได้ที่เมนู 'ดาวน์โหลด' มุมขวาบนครับ",
        transition: "เริ่มจากทบทวนสะพานเชื่อมจาก ST1 กันครับ"
      }
    },
    {
      id: "s04-st1-bridge",
      layout: "svgFull",
      accent: "b",
      durationMin: 3,
      kicker: "BRIDGE FROM ST1 (25 NOV 2569) · ICEBERG MODEL",
      title: "ใต้ผิวน้ำมีอะไรอีกบ้างที่กำหนดวิธีตัดสินใจของเรา?",
      subtitle: "บทบาทของ System Archetypes คือ 'ภาษากลาง' ที่เชื่อมกราฟแนวโน้ม (BOT) เข้ากับแผนผังเหตุปัจจัย (CLD) และกรอบความคิด",
      svgKind: "icebergBridge",
      callout: `ใน ST1 เราเล่นเกม <em>Warped Juggle</em> แล้วเห็นแม่แบบ ${titleCell(TERMS.limitsToGrowth)} และ ${titleCell(TERMS.growthUnderinvestment)} วันนี้จะลองใช้ทั้ง 11 แม่แบบกับระบบสุขภาพไทย`,
      notes: {
        timing: "3 นาที",
        keyMessage: "ST1 ให้ 'แว่นสายตา' — ST2 ให้ 'แคตตาล็อกโรคเชิงโครงสร้าง' 11 แม่แบบเพื่อวินิจฉัยระบบ",
        script: "จำภูเขาน้ำแข็งจาก ST1 ได้ไหมครับ? ถ้าได้ยินว่าคนไข้ล้นห้องฉุกเฉินเมื่อวาน จะถามอะไรต่อเพื่อรู้ว่าเป็นเหตุการณ์ครั้งเดียวหรือเกิดซ้ำ? ลองขยายช่วงเวลา วาดสิ่งที่เปลี่ยนไปบนกราฟ BOT แล้วมองหาโครงสร้างที่อาจอธิบายรูปกราฟนั้นได้",
        prompt: "ยกมือหน่อยครับ: มีใครยังจำได้ไหมว่าทีมเราในเกม Warped Juggle ติดกับดักสมมติฐานอะไร?",
        transition: "จากวงจรง่าย ๆ ลองดูว่าโครงสร้างแบบไหนเกิดซ้ำในหลายพื้นที่บ้าง"
      }
    },
    {
      id: "s05-what-are-archetypes",
      layout: "definition",
      accent: "b",
      durationMin: 4,
      kicker: "CONCEPT DEFINITION · KIM & ANDERSON (1998) · SENGE (1990)",
      title: "System Archetypes คืออะไร และเปรียบได้กับ 'กลุ่มอาการโรค' ของระบบอย่างไร?",
      subtitle: "ในทางคลินิก แพทย์ไม่ท่องอาการคนไข้ 10,000 รายแยกกัน แต่รู้จัก 'Syndrome' — ในทางระบบสุขภาพ เราใช้ Archetypes ในแบบเดียวกัน",
      definition: {
        tone: "is-b",
        k: "DEFINITION (DEFINITION-FIRST)",
        h: "แม่แบบเชิงระบบ (System Archetype)",
        p: "หมายถึง <strong>โครงสร้างวงจรป้อนกลับแบบสามัญที่เกิดซ้ำ</strong> ข้ามบริบท ข้ามองค์กร และข้ามระดับชั้น (ตั้งแต่ตัวบุคคลจนถึงนโยบายระดับชาติ) ซึ่งประกอบขึ้นจากวงจร R และ B ที่สร้าง <strong>พฤติกรรมที่คาดเดาได้ตามเวลา</strong> (Senge, 1990/2006; Kim & Anderson, 1998).",
        items: [
          "เหมือน <strong>'นิทานเตือนใจ'</strong> เชิงระบบ: สอนเรื่องทางลัด การเสพติด ขีดจำกัด และการแข่งขัน",
          "<strong>Diagnostic Lens:</strong> ใช้ย้อนมองว่าเหตุใดปัญหาเดิมจึงวนกลับมาไม่รู้จบ",
          "<strong>Prospective Radar:</strong> ใช้คาดการณ์ผลข้างเคียงที่ยังซ่อนอยู่ <em>ก่อน</em> ออกนโยบาย"
        ]
      },
      notes: {
        timing: "4 นาที",
        keyMessage: "เทียบ Archetype กับ Clinical Syndrome — ทำให้นักศึกษาแพทย์เข้าใจทันทีใน 10 วินาที",
        script: "นึกภาพตอนขึ้นวอร์ดครับ เวลาเห็นคนไข้บวม ไข้ ปัสสาวะเป็นฟอง เราไม่นั่งท่องทุกตัวแปรใหม่หมด เรานึกถึง 'Nephrotic Syndrome' แล้วรู้ทันทีว่าต้องตรวจอะไรต่อ System Archetype ก็คือ 'Syndrome ของระบบองค์กรและระบบสุขภาพ' ครับ",
        prompt: "นึกถึงปัญหาที่เจอซ้ำในวอร์ดหนึ่งเรื่อง ถ้าจะเปลี่ยนวิธีแก้ เราอยากรู้ผลข้างเคียงอะไรล่วงหน้า?",
        transition: "มาดูแผนที่รวมทั้ง 11 แม่แบบที่จัดเป็น 3 ครอบครัวให้จำได้โดยไม่ต้องท่องครับ"
      }
    },
    {
      id: "s06-atlas-11",
      layout: "cards3",
      accent: "mix",
      durationMin: 3,
      kicker: "MASTER TAXONOMY · 3 FAMILIES · 11 ARCHETYPES",
      title: "แผนที่ 11 แม่แบบใน 3 ครอบครัว",
      subtitle: "ชื่อไทยเรียงจากชื่อวิชาการ ตามด้วยภาษาพูดและสำนวน ลองเลือกชื่อที่ทำให้นึกถึงเรื่องที่เคยพบในพื้นที่",
      cards: [
        {
          tone: "is-b",
          k: `ครอบครัว A · ${TERMS.A.theme}`,
          h: TERMS.A.title,
          items: [
            `1. ${atlasCell(TERMS.limitsToGrowth)}`,
            `2. ${atlasCell(TERMS.growthUnderinvestment)}`,
            `3. ${atlasCell(TERMS.attractivenessPrinciple)}`
          ],
          foot: TERMS.A.micro
        },
        {
          tone: "is-r",
          k: `ครอบครัว B · ${TERMS.B.theme}`,
          h: TERMS.B.title,
          items: [
            `4. ${atlasCell(TERMS.fixesThatFail)}`,
            `5. ${atlasCell(TERMS.shiftingTheBurden)}`,
            `6. ${atlasCell(TERMS.erodingGoals)}`,
            `7. ${atlasCell(TERMS.capabilityTrap)}`
          ],
          foot: TERMS.B.micro
        },
        {
          tone: "is-v",
          k: `ครอบครัว C · ${TERMS.C.theme}`,
          h: TERMS.C.title,
          items: [
            `8. ${atlasCell(TERMS.escalation)}`,
            `9. ${atlasCell(TERMS.successToSuccessful)}`,
            `10. ${atlasCell(TERMS.tragedyOfCommons)}`,
            `11. ${atlasCell(TERMS.accidentalAdversaries)}`
          ],
          foot: TERMS.C.micro
        }
      ],
      callout: "<strong>ชวนคิด</strong> · ลองจับธีมเรื่องเล่า ไล่ลูกศร แล้วหาวง R/B และช่วงที่เห็นผลช้า เรื่องเดียวอาจมีหลายแม่แบบร่วมกัน",
      notes: {
        timing: "3 นาที",
        keyMessage: "เห็นแผนที่ภาพรวม 3 ครอบครัวก่อนจะเดินดูทีละแม่แบบ (3 + 4 + 4 = 11 แม่แบบ!)",
        script: "แบบฝึกหัดของ Kim และ Anderson ใช้แม่แบบหลัก 8 แบบ ส่วน ST2 เพิ่ม Attractiveness Principle, Capability Trap และ Accidental Adversaries รวมเป็น 11 แบบ เราจัดเป็น 3 กลุ่มเพื่อให้ลองเปรียบเทียบเรื่องที่ดูคล้ายกัน เก็บข้อสันนิษฐานไว้ก่อนแล้วตรวจด้วยเรื่องเล่าและกราฟครับ การจัดกลุ่มนี้เทียบเคียงกับ Underachievement, Out-of-Control, Relative Control และ Relative Achievement ของ Wolstenholme",
        prompt: "เมื่อเห็นกราฟของแต่ละเรื่อง เราจะรู้ได้อย่างไรว่าวงจรไหนกำลังส่งผลมากที่สุด?",
        transition: "ก่อนเริ่มแม่แบบแรก ลองเลือกป้ายเหตุการณ์ภาคสนาม แล้วคุยกัน 2 นาทีครับ"
      }
    },
    {
      id: "s07-warmup",
      layout: "prompt",
      accent: "d",
      durationMin: 2,
      kicker: "FIELDWORK · THINK / PAIR / SHARE",
      title: "ตอนลงภาคสนาม เคยเจอเหตุการณ์แบบนี้ไหม?",
      subtitle: "เลือกเปิดหนึ่งป้าย เล่าเรื่องที่คล้ายกันในพื้นที่ให้เพื่อนฟัง 2–3 ประโยค โดยเว้นชื่อและข้อมูลที่ระบุตัวบุคคลได้",
      questions: [
        "อะไรเกิดซ้ำ ใครได้รับผล และทีมเคยลองทำอะไรไปแล้ว?",
        "อะไรเปลี่ยนทันที อะไรเปลี่ยนทีหลัง คุณคิดว่าเป็นเพราะอะไร?"
      ],
      timerPresetSec: 120,
      notes: {
        timing: "2 นาที",
        keyMessage: "เริ่มด้วยเรื่องที่พบซ้ำ แยกสิ่งที่เห็นออกจากคำอธิบายที่ยังต้องทดสอบ",
        script: "ให้แต่ละคู่เลือกป้ายเดียว ผลัดกันเล่าว่าใครเจออะไร ทีมทำอะไรไปแล้ว และเกิดอะไรตามมา ให้ผู้ฟังทวนเรื่องหนึ่งประโยคแล้วถามว่าเข้าใจตรงกันไหม ถ้ายังไม่มีประสบการณ์ตรงให้ใช้เรื่องบนป้ายได้ครับ",
        prompt: "ให้สองคู่แชร์สั้น ๆ คู่ละ 20 วินาที ประโยคไหนเป็นสิ่งที่สังเกตได้ ประโยคไหนเป็นข้อสันนิษฐาน?",
        transition: "เก็บข้อสันนิษฐานนี้ไว้ แล้วเทียบกับกลไกที่คาดว่าจะทำให้เกิดรูปแบบซ้ำตามเวลา"
      }
    },

    {
      id: "s08-act2-div",
      layout: "divider",
      accent: "r",
      durationMin: 1,
      divNum: "A + B + C",
      title: "11 แม่แบบเชิงระบบ",
      sub: "ดูโครงสร้างทีละวง ลองทายแนวโน้ม แล้วเทียบแผนภาพ CLD กับกราฟ BOT ในตัวอย่าง",
      chips: [
        { txt: `1. ${TERMS.limitsToGrowth.title}`, tone: "is-b" },
        { txt: `2. ${TERMS.growthUnderinvestment.title}`, tone: "is-b" },
        { txt: `3. ${TERMS.attractivenessPrinciple.title}`, tone: "is-v" },
        { txt: `4. ${TERMS.fixesThatFail.title}`, tone: "is-r" },
        { txt: `5. ${TERMS.shiftingTheBurden.title}`, tone: "is-r" },
        { txt: `6. ${TERMS.erodingGoals.title}`, tone: "is-d" },
        { txt: `7. ${TERMS.capabilityTrap.title}`, tone: "is-r" },
        { txt: `8. ${TERMS.escalation.title}`, tone: "is-r" },
        { txt: `9. ${TERMS.successToSuccessful.title}`, tone: "is-d" },
        { txt: `10. ${TERMS.tragedyOfCommons.title}`, tone: "is-b" },
        { txt: `11. ${TERMS.accidentalAdversaries.title}`, tone: "is-v" }
      ],
      notes: {
        timing: "1 นาที",
        keyMessage: "แต่ละแม่แบบมีสองหน้า ให้ลองอ่านโครงสร้างก่อนดูตัวอย่างหนึ่งเรื่อง",
        script: "แต่ละเรื่องเริ่มจากโครงสร้าง เปิดตัวแปร ลูกศร และเครื่องหมายทีละขั้น ให้กลุ่มทายกราฟก่อนดูผล แล้วชวนดูตัวอย่างที่วาง CLD คู่กับกราฟ BOT ก่อนขึ้นแม่แบบถัดไป",
        prompt: "ถ้าตัวแปรต้นเพิ่ม โดยอย่างอื่นคงเดิม ตัวแปรปลายจะสูงขึ้นหรือต่ำกว่าที่ควรเป็น? เห็นผลทันทีไหม?",
        transition: "เริ่มจากวงเติบโตและข้อจำกัด แล้วดูตัวอย่างยอดขาย ImagePhone"
      }
    },
    {
      id: "s29-at-a-glance",
      layout: "compactTable",
      accent: "mix",
      durationMin: 3,
      kicker: "MICRO-SUMMARY · ทบทวน 3 ครอบครัว",
      title: "สรุป 11 แม่แบบจากเรื่องเล่าภาคสนาม",
      subtitle: "ฟังเรื่องที่คนในพื้นที่เล่า แล้วเทียบกับประโยคจำสั้นก่อนเสนอจุดที่อยากเปลี่ยน",
      headers: ["#", "แม่แบบ (Archetype)", "เสียงจากพื้นที่", "ประโยคจำสั้น (Micro-Summary)", "จุดคานงัดแรก"],
      rows: [
        ["1", `${titleCell(TERMS.limitsToGrowth)}`, "“เมื่อก่อนเวิร์กมาก ทำไมยิ่งทุ่มยิ่งไม่ขยับ?”", TERMS.limitsToGrowth.micro, "หาและคลายข้อจำกัดในวงจร B แทนดัน R"],
        ["2", `${titleCell(TERMS.growthUnderinvestment)}`, "“ยอดคนไข้โตไว แต่ไว้ปีหน้าค่อยขอคนเพิ่ม”", TERMS.growthUnderinvestment.micro, "ยึดมาตรฐานหลัก &amp; ลงทุน Capacity ล่วงหน้า"],
        ["3", `${titleCell(TERMS.attractivenessPrinciple)}`, "“พอแก้คิว คุณภาพตก; แก้คุณภาพ งบบาน”", TERMS.attractivenessPrinciple.micro, "เลือก Trade-off จุดเด่น &amp; กระจายภาระเครือข่าย"],
        ["4", `${titleCell(TERMS.fixesThatFail)}`, "“แก้ตั้งหลายรอบ ทำไมกลับมาหนักกว่าเดิม?”", TERMS.fixesThatFail.micro, "มองผลข้างเคียงระยะยาว &amp; หยุด Quick Fix"],
        ["5", `${titleCell(TERMS.shiftingTheBurden)}`, "“ต้องอัด OT/ยาแรงไปก่อน ไม่มีเวลาแก้ต้นเหตุ”", TERMS.shiftingTheBurden.micro, "เสริม B2 ให้แข็งแรงจริงก่อนค่อยถอย B1"],
        ["6", `${titleCell(TERMS.erodingGoals)}`, "“เกณฑ์เดิมอุดมคติไป ปรับ KPI ให้สมจริงดีกว่า”", TERMS.erodingGoals.micro, "ตรึงเป้ากับมาตรฐานภายนอกที่โปร่งใส"],
        ["7", `${titleCell(TERMS.capabilityTrap)}`, "“ยุ่งจนไม่มีเวลาประชุมปรับปรุง/อบรมทีม”", TERMS.capabilityTrap.micro, "Protected Time + ยอม Worse-Before-Better"],
        ["8", `${titleCell(TERMS.escalation)}`, "“ไม่ได้อยากแข่ง แต่เขาซื้อ/ทำก่อน!”", TERMS.escalation.micro, "De-escalate ฝ่ายเดียว + เปลี่ยนเป็นกติการ่วม"],
        ["9", `${titleCell(TERMS.successToSuccessful)}`, "“ให้เงินที่เดิมเถอะ เขาทำเก่งกว่าอยู่แล้ว”", TERMS.successToSuccessful.micro, "แยกงบสร้างฐานออกจากงบแข่งขันผลงาน"],
        ["10", `${titleCell(TERMS.tragedyOfCommons)}`, "“แต่ละคนก็แค่ทำดีที่สุดสำหรับเคสตัวเอง”", TERMS.tragedyOfCommons.micro, "เห็นข้อมูลร่วมโปร่งใส + กติกาแบบ Ostrom"],
        ["11", `${titleCell(TERMS.accidentalAdversaries)}`, "“เมื่อก่อนร่วมมือดี ทำไมตอนนี้ต่างคนต่างกันท่า?”", TERMS.accidentalAdversaries.micro, "ทวนเป้าหมายร่วม &amp; เปิดเผยผลข้ามแผนก"]
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "ตารางนี้คือหน้าสรุปสำคัญที่สุดในใบสรุปผู้เรียน (Summary Handout PDF) เก็บไว้ใช้ได้ตลอดชีวิตการเป็นแพทย์!",
        script: "ไม่ต้องจำทั้งหมดวันนี้ครับ ให้พกหน้านี้ไว้เวลาลงวอร์ดหรือไปคุยกับ ผอ.รพช. ทันทีที่ได้ยิน 'ประโยคในคอลัมน์ที่ 3' ให้สมองกระตุกเอะใจว่า 'อ๋อ นี่เสียงของแม่แบบตัวนี้นี่เอง!'",
        prompt: "เหตุการณ์ที่เจอในพื้นที่คล้ายกับแม่แบบไหนในตารางนี้?",
        transition: "เปิด QR คู่มือ แล้วให้แต่ละกลุ่มเลือกเหตุการณ์จริงมาวาด CLD"
      }
    },
    {
      id: "field-guide", layout: "fieldTask", task: 1, timerPresetSec: 3600,
      title: "จากเหตุการณ์ในพื้นที่สู่แม่แบบระบบ (System Archetype)",
      subtitle: "เลือก 1 เหตุการณ์ภาคสนาม สังเคราะห์เป็น 1 แม่แบบ แล้ววาด CLD",
      label: "ทำงานกลุ่ม 60 นาที", action: "สแกนเพื่อเปิดคู่มือแต่ละแม่แบบ",
      caption: "เปิดไฟล์ตามชื่อแม่แบบ หรือเริ่มที่ 00 เพื่อทบทวน CLD",
      rows: [
        ["0–10", "ทบทวนเหตุการณ์ที่พบจริง", "ใครทำอะไร แล้วผลที่ตามมาต่างจากที่คาดอย่างไร?"],
        ["10–20", "เลือกแม่แบบที่อธิบายเรื่องนี้ได้ดีที่สุด", "เทียบเรื่องที่เล่ากับวงจรในคู่มือ แล้วเลือกเพียง 1 แม่แบบ"],
        ["20–50", "วาดวงจรเหตุและผล (CLD)", "ตั้งชื่อตัวแปร ลากลูกศร ใส่ + หรือ − กำกับวง R/B และระบุ || เมื่อผลเกิดช้า"],
        ["50–60", "ตรวจภาพแล้วส่งงาน", "ลองเล่าตามลูกศรให้ครบวง แล้วถ่ายรูปส่งผ่าน QR หน้าถัดไป"]
      ],
      notes: {
        timing: "60 นาที รวมเวลาตรวจและส่งภาพ",
        keyMessage: "หนึ่งกลุ่มเลือกเหตุการณ์จริงหนึ่งเรื่อง อธิบายด้วยแม่แบบเดียว และส่งภาพ CLD หนึ่งภาพ",
        script: "ให้สแกน QR คู่มือก่อนเริ่มจับเวลา เลือกตามชื่อภาษาอังกฤษ เพราะเลขไฟล์ต่างจากลำดับในสไลด์ ถ้ายังไม่แน่ใจ ให้เปิดไฟล์ 00 ทบทวนพื้นฐาน กลุ่มที่เลือก Attractiveness Principle หรือ Capability Trap ใช้ภาพโครงสร้างจากสไลด์ร่วมด้วย เมื่อเหลือ 10 นาทีให้เปิด QR ส่งงาน นาฬิกาจะเดินต่อจากหน้าเดิม",
        prompt: "ถ้าสลับไปใช้แม่แบบอื่น มีเหตุการณ์ส่วนใดที่แม่แบบนั้นอธิบายไม่ได้?",
        transition: "ตรวจเครื่องหมายที่หัวลูกศรและทิศทางของผลย้อนกลับ แล้วถ่ายภาพให้เห็นทั้งวง"
      }
    },
    {
      id: "field-submit", layout: "fieldTask", task: 2, timerPresetSec: 3600,
      title: "ส่งภาพ CLD ของกลุ่มลง Google Drive",
      subtitle: "ส่งภายในเวลา 60 นาที ภาพที่ส่งจะใช้ฉายบนจอหน้าเวที",
      label: "ส่งงานก่อนหมดเวลา", action: "สแกนเพื่อส่งภาพ CLD",
      caption: "โฟลเดอร์รับงาน · Draft CLD by each group",
      rows: [
        ["01", "ถ่ายภาพ CLD ให้ครบทั้งแผ่น", "ให้เห็นชื่อแม่แบบ ตัวแปร ลูกศร และเครื่องหมายชัดเจน ลบชื่อหรือข้อมูลที่ระบุตัวบุคคลได้"],
        ["02", "ระบุกลุ่มในชื่อไฟล์", "ตัวอย่าง  S3_คิวรับยา.jpg  เพื่อให้ผู้สอนหาภาพของกลุ่มได้ทันที"],
        ["03", "อัปโหลดภาพ 1 ภาพ แล้วเปิดตรวจ", "สแกน QR เลือกเพิ่มไฟล์ แล้วอัปโหลดภาพของกลุ่ม ลองเปิดภาพจากโฟลเดอร์อีกครั้งก่อนขึ้นเวที"]
      ],
      notes: {
        timing: "ช่วงท้ายของชั่วโมงทำงานกลุ่ม",
        keyMessage: "ใช้ภาพที่ส่งในโฟลเดอร์นี้ฉายจริง ให้ทั้งห้องอ่านตัวแปรและลูกศรได้",
        script: "เปิด QR ส่งงานค้างไว้ในช่วงท้ายของ 60 นาที ย้ำว่าโฟลเดอร์นี้ใช้ร่วมกันทุกกลุ่ม ส่งเฉพาะแผนภาพที่ไม่มีชื่อผู้ป่วย ผู้ให้ข้อมูล หรือรายละเอียดที่ชี้ตัวบุคคล หากอัปโหลดไม่ได้ให้ตรวจว่าลงชื่อเข้าใช้ Google แล้ว",
        prompt: "กลุ่มอื่นอ่านชื่อแม่แบบและเครื่องหมายที่ปลายลูกศรได้ครบไหม?",
        transition: "เปิดโฟลเดอร์รับงาน เลือกภาพของกลุ่มแรก แล้วฉายภาพเต็มจอ"
      }
    },
    {
      id: "field-present", layout: "fieldTask", task: 3, timerPresetSec: 420,
      title: "นำเสนอหน้าเวที กลุ่มละ 7 นาที",
      subtitle: "ผู้สอนจะเปิดภาพ CLD ที่แต่ละกลุ่มส่งใน Google Drive ขึ้นจอ",
      label: "นำเสนอกลุ่มละ 7 นาที", action: "เปิดภาพ CLD สำหรับฉายขึ้นจอ",
      caption: "เลือกไฟล์ของกลุ่มที่กำลังนำเสนอ แล้วขยายเต็มจอ",
      rows: [
        ["1 นาที", "เล่าเหตุการณ์จากพื้นที่", "เกิดอะไรขึ้น ใครเกี่ยวข้อง และอะไรทำให้กลุ่มสนใจเรื่องนี้?"],
        ["4 นาที", "ชี้ภาพแล้วเล่าตามลูกศร", "เริ่มจากตัวแปรหนึ่งตัว ไล่เหตุและผลจนกลับมาที่จุดเริ่ม วงใดเสริมแรง วงใดปรับสมดุล และผลใดเกิดช้า?"],
        ["2 นาที", "อธิบายว่าทำไมจึงเลือกแม่แบบนี้", "ชี้หลักฐานจากพื้นที่ที่ตรงกับวงจร และบอกว่าจุดใดยังเป็นข้อสันนิษฐานของกลุ่ม"]
      ],
      notes: {
        timing: "7 นาทีต่อกลุ่ม · 9 กลุ่มใช้เวลา 63 นาที ไม่รวมเวลาเปลี่ยนกลุ่ม",
        keyMessage: "ทุกกลุ่มขึ้นเวทีโดยใช้ภาพที่ส่งไว้ ชี้ให้เห็นว่าโครงสร้างของวงจรอธิบายสิ่งที่พบได้อย่างไร",
        script: "คลิก QR เปิดโฟลเดอร์ในแท็บใหม่ เลือกภาพตามชื่อกลุ่ม เริ่มจับเวลา 7 นาทีแล้วฉายภาพนั้น เมื่อกลุ่มถัดไปพร้อมให้รีเซ็ตนาฬิกาและสลับภาพ แบ่งเวลาพูด 1 / 4 / 2 นาทีได้ตามความเหมาะสม",
        prompt: "จุดไหนในภาพที่ทำให้เราเข้าใจเหตุการณ์ต่างจากตอนแรก?",
        transition: "ลองนำข้อสังเกตจากการฟังเพื่อนมาใช้กับใบงานส่วนที่ 1"
      }
    },
    {
      id: "s21-ex-a",
      layout: "exerciseA",
      accent: "d",
      durationMin: 3,
      kicker: "EXERCISE A · ST2 · ดัดแปลงจาก KIM & ANDERSON (1998) บทที่ 2–3",
      title: "Exercise A · จากประโยคที่เติม สู่กล่องตัวแปรในใบงานส่วนที่ 1",
      subtitle: "ทำ A1 กับเพื่อน แล้วลอง A2 หลังพัก คำไหนเปลี่ยนเป็นคำนามที่เพิ่มหรือลดได้? ใส่ลงกล่องแล้วลองเชื่อมลูกศร",
      cases: [
        {
          tag: "A1 · ขาดดุลงบประมาณ",
          body: "โรงพยาบาลขาดดุล จึงชะลอการซ่อมเครื่องมือและการอบรมเพื่อลดรายจ่ายสิ้นปี ปีต่อมาเครื่องเสียบ่อยขึ้น ต้องส่งต่อเอกชนในราคาสูง และมีคนลาออกเพิ่ม",
          blanks: "เมื่อ ___ เพิ่ม ทีมจึง ___ หวังให้ ___ ลดลง แต่หลังจาก ___ กลับเกิด ___ ซึ่งทำให้ปัญหาเดิม ___"
        },
        {
          tag: "A2 · การดูแลผู้สูงอายุที่บ้าน",
          body: "เมื่อผู้สูงอายุหกล้มหรือหลงลืม ครอบครัวมักพาไปนอนโรงพยาบาล บางรายได้รับยานอนหลับ ขณะเดียวกันแผนสร้างเครือข่ายผู้ดูแลและปรับบ้านถูกเลื่อนออกไป",
          blanks: "เมื่อเจอ ___ ครอบครัวพึ่ง ___ ระยะยาวอาจช่วยได้ด้วย ___ การพึ่งวิธีแรกบ่อย ๆ กระทบวิธีหลังอย่างไร? ___"
        }
      ],
      timerPresetSec: 180,
      notes: {
        timing: "3 นาที",
        keyMessage: "เปลี่ยนเรื่องเป็นประโยคสั้น เลือกตัวแปร แล้วตามผลกลับมาหาปัญหาตั้งต้น",
        script: "ให้เวลา 2 นาทีเติม A1 กับเพื่อน ถ้าคำตอบคือ ‘ลดรายจ่าย’ ลองเปลี่ยนเป็น ‘รายจ่าย’ แล้วร่างเส้นที่ทีมหวังเทียบกับที่อาจเกิดจริง ใน 1 นาทีสุดท้ายให้ชี้ + หรือ − ใกล้หัวลูกศรและ || ตรงผลที่มาช้า แล้วทวนว่าทำไมช่องว่างงบประมาณจึงเปลี่ยนอีกครั้ง",
        prompt: "A1 ค่าใช้จ่ายส่วนไหนอาจย้อนกลับมา และเมื่อไร? A2 ถ้าพึ่งโรงพยาบาลบ่อยขึ้น ครอบครัวยังมีโอกาสพัฒนาวิธีดูแลที่บ้านแค่ไหน? แยกการวิเคราะห์ระบบออกจากคำแนะนำรักษาผู้ป่วยรายบุคคล",
        transition: "พัก 15 นาที แล้วกลับมาทำแบบทดสอบและใบงานส่วนที่ 2 กัน"
      }
    },
    {
      id: "s22-break",
      layout: "break",
      accent: "d",
      durationMin: 15,
      kicker: "INTERMISSION · 15 MINUTES",
      title: "พัก 15 นาที ก่อนทำแบบทดสอบ",
      subtitle: "ระหว่างพักลองนึกถึง 'อีก 1 เรื่องเล่าจากอำเภอภาคสนาม' ที่เกี่ยวกับการแย่งงบ/ทรัพยากรร่วม หรือความขัดแย้งระหว่างทีม!",
      timerPresetSec: 900,
      notes: {
        timing: "15 นาที",
        keyMessage: "พักจริง 15 นาที — เปิดตัวนับถอยหลังทิ้งไว้บนจอโปรเจกเตอร์ให้ทั้งห้องเห็นตรงกัน",
        script: "หลังพัก ลองทบทวน A2 แล้วใช้แม่แบบที่เรียนมาอธิบายกรณีในแบบทดสอบ",
        prompt: "กดปุ่ม Start บนนาฬิกาได้เลยครับ",
        transition: "เมื่อครบเวลา เปิดแบบทดสอบแล้วให้แต่ละกลุ่มโหวต"
      }
    },

    {
      id: "s30-quiz-hub",
      layout: "quiz",
      accent: "b",
      durationMin: 8,
      kicker: "INTERACTIVE DIAGNOSTIC LAB · 6 CLINICAL & THAI HEALTH CASES",
      title: "Diagnostic Quiz: วินิจฉัยแม่แบบจาก 6 กรณีศึกษาคลินิกและระบบสุขภาพไทย",
      subtitle: "ยกมือโหวตทั้งห้องก่อนกดเลือกตัวเลือก (A/B/C/D) — สังเกตเหตุผลและวงจรหลังเฉลย",
      notes: {
        timing: "8 นาที",
        keyMessage: "ให้นักศึกษาอภิปรายสั้นๆ ก่อนเฉลยทุกข้อ เพื่อฝึกให้เห็น 'ทำไมตัวเลือกหลอกจึงไม่ตรงเท่าตัวเลือกจริง'",
        script: "เราจะลองทำสดด้วยกันสัก 4–6 ข้อครับ กติกาคืออ่านเคส 20 วินาที แล้วชู 1-2-3-4 นิ้วพร้อมกันทั้งห้อง 2C2-03 เลย! จากนั้นค่อยกดคลิกเฉลยและอ่านวงจรเหตุปัจจัยร่วมกัน (ข้อที่เหลือกลับไปทบทวนเองที่บ้านในโหมด Quiz ได้เลยครับ)",
        prompt: "อาจารย์ที่เปิดพอร์ทัลฝั่ง Faculty จะเห็นลิ้นชัก Facilitator Debrief Hints แยกต่างหากด้านขวา",
        transition: "พอวินิจฉัยแม่แบบเดี่ยวๆ แม่นแล้ว ไปเจอของจริงที่ซับซ้อนขึ้นใน Exercise B (Section 11 Style) กันครับ!"
      }
    },

    {
      id: "s31-ex-b",
      layout: "exerciseB",
      accent: "vio",
      durationMin: 6,
      kicker: "EXERCISE B · ST2 · ดัดแปลงจาก KIM & ANDERSON (1998) บทที่ 11",
      title: "Exercise B · เรื่องเดียวกันอธิบายได้กี่แบบ?",
      subtitle: "เลือกหนึ่งเรื่องในใบงานส่วนที่ 2 ทำคู่ 5 นาที ผลัดกันเสนอคำอธิบาย แล้วชี้หลักฐานจากเรื่องที่ทำให้เชื่อหรือเปลี่ยนใจ",
      cases: [
        {
          id: "B1",
          tone: "is-r",
          tag: "กรณี B1",
          h: "คลินิกโรคเรื้อรัง",
          p: "คนไข้เพิ่มแต่จำนวนพยาบาลเท่าเดิม ทีมลดเวลาพักและข้ามการให้คำปรึกษา ช่วงแรกตรวจได้มากขึ้น ต่อมาเริ่มล้า ผิดพลาด และมีคนกลับมานอนซ้ำ ทำไมคุณภาพจึงขึ้น ๆ ลง ๆ?"
        },
        {
          id: "B2",
          tone: "is-d",
          tag: "กรณี B2",
          h: "ยอดคัดกรองรายไตรมาส",
          p: "ทีมที่ออกหน่วยจนคัดกรองครบเป้าได้งบปีหน้าเต็มจำนวน ทุกอำเภอจึงทุ่มคนไปออกหน่วย แต่พอใกล้สิ้นไตรมาสก็ต้องเรียกทีมเฉพาะกิจอีก กติกาให้งบส่งผลต่องานประจำอย่างไร?"
        },
        {
          id: "B3",
          tone: "is-b",
          tag: "กรณี B3",
          h: "เวลาของนักศึกษาแพทย์และแพทย์ใช้ทุน",
          p: "ยิ่งรับเวรและทำงานวอร์ดได้เร็ว ก็ยิ่งได้คำชมและรับงานเพิ่ม เวลานอน อ่านหนังสือ และดูแลครอบครัวลดลง จนเริ่มหมดไฟและทำงานพลาด ถ้าแต่ละวันมีเวลาเท่าเดิม ผลจะย้อนมาถึงงานวอร์ดเมื่อไร?"
        }
      ],
      callout: "<strong>ฝึก 7 ขั้นของ ST2</strong> สรุปเรื่องและลองคาดเหตุ → ตั้งชื่อตัวแปร → วาด BOT → เดินตาม CLD (+/−, ||, R/B) เทียบกราฟ → เทียบแม่แบบ → คาดสิ่งที่อาจตามมา → เลือกสิ่งที่จะลองเปลี่ยนในพื้นที่",
      timerPresetSec: 300,
      notes: {
        timing: "6 นาที",
        keyMessage: "เริ่มจากสมมติฐานชั่วคราว แล้วเปิดโอกาสให้เรื่องเล่า กราฟ และวงจรเปลี่ยนคำอธิบายของเรา",
        script: "นาทีแรกให้แต่ละคู่สรุปเรื่องและเดาว่าอะไรทำให้เกิดซ้ำ สองนาทีถัดมาร่างตัวแปร กราฟ และวงจร จากนั้นใช้สองนาทีเทียบอีกคำอธิบาย คาดผลถ้าทำต่อ และเสนอสิ่งที่จะเปลี่ยน ชวนแชร์ในนาทีสุดท้าย แล้วทำอีกสองเรื่องต่อในใบงาน",
        prompt: "ถ้าคลินิกยอมรับความผิดพลาดมากขึ้นเรื่อย ๆ จะเห็นอะไรเปลี่ยนก่อน? ถ้าทีมยังใช้เกณฑ์เดิม เราจะอธิบายด้วยวิธีใดได้อีก?",
        transition: "ก่อนเลือกจุดคานงัด ลองดูว่าอะไรทำให้คนในระบบตัดสินใจแบบเดิมซ้ำ ๆ"
      }
    },
    {
      id: "mental", layout: "inquiry", maxSteps: 3, title: "เราเชื่ออะไรจึงเลือกวิธีนี้ซ้ำ ๆ?",
      subtitle: "The Power of Mental Models",
      columns: ["สิ่งที่ทีมอาจเชื่อ", "คำถามที่ช่วยทดสอบความเชื่อ"],
      rows: [
        ["วิธีแก้ด่วน", "“รถติดก็ต้องขยายถนน”", "รถคล่องขึ้นนานเท่าไร แล้วคนที่ไม่มีรถเดินทางเร็วขึ้นด้วยไหม?"],
        ["วิธีระยะยาว", "“ถึงเพิ่มรถโดยสาร คนก็ยังเลือกขับรถเอง”", "ถ้ารถโดยสารมาตรงเวลาและต่อรถง่าย ใครจะลองเปลี่ยนวิธีเดินทาง?"],
        ["การมีส่วนร่วม", "“รถติดเพราะคนชอบขับรถเอง”", "การออกแบบถนนและเส้นทางรถโดยสารของเรามีส่วนทำให้คนเลือกขับรถอย่างไร?"]
      ],
      prompts: ["ลองเติม “เราเลือกทำแบบนี้เพราะเชื่อว่า…”", "ถ้าเปลี่ยนความเชื่อหนึ่งข้อ ลูกศรเส้นไหนใน CLD ของเราจะเปลี่ยน?", "ให้ทีมเขียนความเชื่อข้างลูกศรที่เกี่ยวข้อง พร้อมระบุหลักฐานหนึ่งอย่างที่จะทำให้เปลี่ยนใจ"],
      notes: {
        keyMessage: "ความเชื่อกำหนดสิ่งที่เราวัด วิธีที่เราเลือก และผลที่เราอาจมองข้าม",
        script: "กลับไปดูการขยายถนนและการตัดสินใจของคนในเมือง A แล้วสวมบทผู้ตัดสินใจ อธิบายว่าทำไมทางแก้ด่วนจึงน่าสนใจ อะไรทำให้วิธีระยะยาวลงมือยาก",
        prompt: "คนเดินทางกับคนวางแผนจราจรเข้าใจคำว่าสำเร็จตรงกันไหม?",
        transition: "เมื่อเห็นความเชื่อที่กำกับการตัดสินใจแล้ว เราจะเปลี่ยนกติกาตรงไหน?"
      }
    },
    {
      id: "s32-act4-div",
      layout: "divider",
      accent: "e",
      durationMin: 1,
      divNum: "08",
      title: "จาก 'วินิจฉัยโครงสร้าง' สู่ 'จุดคานงัด' และปฏิบัติการภาคสนาม",
      sub: "เปลี่ยนข้อมูลจาก 9 อำเภอให้กลายเป็น 1 CLD + 1 แม่แบบ + 1 ข้อเสนอจุดคานงัดที่เฉียบคมสำหรับ Form 3A",
      chips: [
        { txt: "Meadows' 12 Leverage Points", tone: "is-e" },
        { txt: "ST2 · 7 ขั้นจากเรื่องสู่โครงสร้าง", tone: "is-b" },
        { txt: "ทบทวน CLD ของกลุ่ม", tone: "is-d" },
        { txt: "ออกแบบการทดลองในพื้นที่", tone: "is-v" }
      ],
      notes: {
        timing: "1 นาที",
        keyMessage: "เลือกจุดคานงัดและวางแผนทดลองร่วมกันใน ช่วงที่สำคัญที่สุดสำหรับผลงานของกลุ่มทั้ง 9 พื้นที่!",
        script: "รู้ชื่อแม่แบบอย่างเดียวไม่พอ ถ้าหมอวินิจฉัยโรคเก่งแต่สั่งยาผิดระดับ ช่วงนี้เราจะเอากรอบจุดคานงัด 12 ระดับของ Donella Meadows มาประกบกับแม่แบบ แล้วลงมือวาดของจริงจากพื้นที่ภาคสนามกันครับ!",
        prompt: "",
        transition: "มาดูภูเขาน้ำแข็งคู่กับจุดคานงัด 12 ระดับของ Meadows (1999) กันครับ"
      }
    },
    {
      id: "s33-meadows-lp",
      layout: "svgFull",
      accent: "e",
      durationMin: 4,
      kicker: "DONELLA MEADOWS (1999) · 12 LEVERAGE POINTS × 4 ICEBERG TIERS",
      title: "ยิ่งลงลึกใต้ผิวน้ำ ยิ่งเปลี่ยนได้มากด้วยแรงที่น้อยลง (และยิ่งต้านทานสูงขึ้น!)",
      subtitle: "ข้อเสนอส่วนใหญ่ของนักศึกษามักติดอยู่แค่ระดับ 12 (เพิ่มงบ/เพิ่มคน/เพิ่ม KPI) — ลองขยับลงมาที่ระดับ 6–2",
      svgKind: "icebergLeverage",
      notes: {
        timing: "4 นาที",
        keyMessage: "จุดคานงัดไม่ใช่เรื่อง 'ยากง่าย' อย่างเดียว แต่ต้องดูระดับผลกระทบ: Parameters (12) ง่ายแต่แผ่ว, Rules/Goals/Paradigm (5–2) แรงแต่ต้องใช้ความร่วมมือ",
        script: "Donella Meadows นักคิดระบบผู้ยิ่งใหญ่จัดลำดับ 12 จุดแทรกแซงจาก 'อ่อนสุด' (#12 ตัวเลข/งบประมาณ/จำนวนเตียง) ไปสู่ 'ทรงพลังสุด' (#3 เป้าหมายระบบ, #2 กระบวนทัศน์/Paradigm!) — นี่แหละครับเหตุผลที่ Form 3A ให้คะแนนข้อ 'ปรับเปลี่ยนกระบวนทัศน์ (Paradigm)' ถึง 20 คะแนน!",
        prompt: "ลองเช็กข้อเสนอของกลุ่มตัวเองตอนนี้: ยังเป็นแค่ 'ขอเพิ่มแพทย์/เพิ่มงบ' อยู่ไหม?",
        transition: "จับคู่ทุกแม่แบบกับ 'กับดักคานงัดต่ำ' vs 'ทางออกคานงัดสูง' ในหน้าเดียวครับ"
      }
    },
    {
      id: "s34-arch-to-lp",
      layout: "table",
      accent: "e",
      durationMin: 3,
      kicker: "HIGH-LEVERAGE REDESIGN · LOW vs HIGH LEVERAGE",
      title: "เปรียบเทียบข้อเสนอ 'คานงัดต่ำ' vs 'คานงัดสูง' ในแม่แบบยอดฮิต",
      subtitle: "Checklist เช็กความเฉียบคมของข้อเสนอก่อนขึ้นนำเสนอ Form 3A วันที่ 29 ธ.ค. 69",
      headers: ["แม่แบบ (Archetype)", "กับดักคานงัดต่ำ (Low · #12–10)", "ทางออกคานงัดสูง (High · #6–2)"],
      rows: [
        [`${titleCell(TERMS.fixesThatFail)}`, "เพิ่มงบดับไฟ / เปลี่ยนยี่ห้อยาแรงขึ้น", "<strong>Information (#6) &amp; Goal (#3):</strong> เปิดเผยต้นทุนผลข้างเคียงระยะยาว &amp; ปรับแรงจูงใจการสั่งยา"],
        [`${titleCell(TERMS.shiftingTheBurden)}`, "เพิ่มเตียง ER และงบ OT ต่อไปเรื่อยๆ", "<strong>Structure (#7–5):</strong> คุ้มครองงบ/เวลาปฐมภูมิ (B2) ควบคู่ระบบส่งต่อไร้รอยต่อ"],
        [`${titleCell(TERMS.erodingGoals)}`, "ปรับสูตร KPI ให้ผ่านง่ายขึ้นทุกปี", "<strong>Rules &amp; Goal (#5, #3):</strong> ตรึงมาตรฐานกับผู้ป่วย/ข้อมูลภายนอก &amp; โปร่งใสเมื่อปรับเป้า"],
        [`${titleCell(TERMS.capabilityTrap)}`, "กดดันให้ทีมทำงานหนักขึ้น/ตำหนิทัศนคติ", "<strong>Rules &amp; Mindset (#5, #2):</strong> Protected Time สำหรับปรับระบบ &amp; เลิกโทษคนเมื่อข้ามหุบเขา"],
        [`${titleCell(TERMS.tragedyOfCommons)}`, "เขียนป้ายรณรงค์ 'ช่วยกันประหยัดหน่อย'", "<strong>Info &amp; Self-Org (#6, #4):</strong> แดชบอร์ดข้อมูลใช้ร่วม + กติกาพหุศูนย์แบบ Ostrom (กปท./DHS)"],
        [`${titleCell(TERMS.accidentalAdversaries)}`, "ส่งหนังสือเวียนสั่งให้อีกหน่วยงานทำตาม", "<strong>Paradigm &amp; Goal (#2, #3):</strong> Joint dashboard &amp; เป้าหมายผลลัพธ์ผู้ป่วยร่วมข้ามสังกัด"]
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "เกณฑ์ตรวจข้อเสนอของตัวเองง่ายๆ: ถ้าข้อเสนอเราเปลี่ยนแค่ 'จำนวนเงิน/คน' โดยไม่แตะกติกา/ข้อมูล/เป้าหมาย แปลว่ายังตื้นไป!",
        script: "ตารางนี้คือเครื่องมืออัพเกรดสไลด์สุดท้ายของ Form 3A จากคะแนน 12/20 ให้ทะลุ 19/20 ครับ สังเกตคอลัมน์ขวา มันไม่ได้แปลว่า 'ไม่ต้องของบ' แต่ให้ของบไปพร้อมกับ 'การเปลี่ยนกติกา การไหลของข้อมูล หรือเป้าหมายร่วม'",
        prompt: "ย้อนดูภาพที่นำเสนอไปแล้ว ข้อเสนอของกลุ่มจะเปลี่ยนลูกศรเส้นไหน?",
        transition: "ลองใช้คำถาม 7 ขั้นที่เราดัดแปลงสำหรับ ST2 เพื่อหาจุดคานงัดจากเรื่องจริงในพื้นที่ครับ"
      }
    },
    {
      id: "s35-7step-protocol",
      layout: "steps7",
      accent: "b",
      durationMin: 3,
      kicker: "ST2 · 7 ขั้นดัดแปลงจาก KIM & ANDERSON (1998) บทที่ 10–11",
      title: "จากเรื่องที่พบในพื้นที่สู่โครงสร้างระบบ",
      subtitle: "ใช้คำถาม 7 ขั้นนี้ในใบงานส่วนที่ 3 ลองตอบก่อน แล้วกลับมาแก้ข้อสันนิษฐานเมื่อได้ข้อมูลเพิ่ม",
      steps: [
        { n: "1", t: "เล่าเรื่องและตั้งสมมติฐาน", d: "สรุป 2–3 ประโยค อะไรเกิดซ้ำ เพราะอะไรจึงคิดเช่นนั้น?" },
        { n: "2", t: "จัดตัวแปรลงกล่อง", d: "อะไรเปลี่ยนได้บ้าง? ตั้งชื่อเป็นคำนามกลาง ๆ แล้วรวมคำซ้ำ" },
        { n: "3", t: "ร่างกราฟตามเวลา (BOT)", d: "ช่วงไหนเปลี่ยนเร็วหรือช้า? เส้นที่หวังต่างจากที่เห็นอย่างไร?" },
        { n: "4", t: "เดินเรื่องตาม CLD", d: "เติม +/−, || และ R/B วงใดอธิบายจุดเปลี่ยนบนกราฟ?" },
        { n: "5", t: "เทียบคำอธิบาย", d: "แม่แบบใดสอดคล้องที่สุด? มีแบบอื่นที่เป็นไปได้ไหม?" },
        { n: "6", t: "มองไปข้างหน้า", d: "ถ้าทำแบบเดิมต่อไป อาจเกิดรูปแบบใดตามมา เพราะอะไร?" },
        { n: "7", t: "เลือกจุดคานงัด", d: "ในพื้นที่ของเรา ใครจะลองเปลี่ยนอะไร และดูผลจากอะไร?" }
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "แยกสิ่งที่สังเกตได้จากสิ่งที่เราคิดว่าเป็นสาเหตุ แล้วทดสอบคำอธิบายกับกราฟและคนหน้างาน",
        script: "ST2 เรียบเรียงคำถามจากบทที่ 10–11 ให้เป็น 7 ขั้นสำหรับภาคสนาม เริ่มจากเรื่องสั้นและข้อสันนิษฐาน เลือกตัวแปรแล้ววาดกราฟ ถามทีละลูกศรว่าเมื่ออย่างอื่นคงเดิม ตัวปลายจะสูงหรือต่ำกว่าที่ควรเป็น? ช้าแค่ไหน? พอปิดวงให้เล่าเรื่องตามภาพอีกครั้ง ตรงไหนขัดกับกราฟให้ย้อนกลับไปตรวจ",
        prompt: "มีแม่แบบอื่นที่อธิบายเรื่องเดียวกันได้ไหม? ถ้าเส้นทางที่เราคาดกำลังจะเกิด ใครจะสังเกตเห็นอะไรเป็นอย่างแรก?",
        transition: "มาดูตัวอย่างการสังเคราะห์ครบวงจร 1 อำเภอจำลองกันก่อนลงมือจริงครับ"
      }
    },
    {
      id: "s36-worked-example",
      layout: "archetypeWide",
      accent: "e",
      durationMin: 3,
      kicker: "WORKED EXAMPLE · FROM FIELD INTERVIEWS TO FORM 3A",
      title: "ตัวอย่างฉบับสมบูรณ์: ห้องฉุกเฉินล้น & NCD ในอำเภอชนบท",
      subtitle: "จากเสียงสัมภาษณ์ชาวบ้านและพยาบาล สู่แผนภาพสองแม่แบบที่เกิดร่วมกันและแผนจุดคานงัด",
      svgKind: "districtNcdEr",
      caseContext: "ทีมโรงพยาบาลต้องจัดเวรช่วงเย็นในห้องฉุกเฉินและออกเยี่ยมบ้านผู้ป่วยโรคเรื้อรัง (NCD) ในพื้นที่ ลองดูว่าการจัดเวลาของทีมเชื่อมงานสองส่วนนี้อย่างไร",
      traceQuestion: "เราควรเทียบตารางเวร บันทึกการเยี่ยมบ้าน และข้อมูลผู้มาห้องฉุกเฉินในช่วงไหน จึงจะเห็นผลที่อาจตามมาภายหลัง?",
      bullets: [
        { k: "เสียงเล่าจากพื้นที่", v: "“NCD มาห้องฉุกเฉินทุกเย็น ทีมเลยต้องเปิด OT และเพิ่มเตียงสังเกตอาการ จนไม่มีเวลาลงเยี่ยมบ้านกับ อสม.”" },
        { k: "BOT Pattern", v: "ยอด ER Crowding ทรงตัวสูงไม่ลด · สัดส่วนชั่วโมงเยี่ยมบ้านปฐมภูมิดิ่งลงต่อเนื่องใน 3 ปี" },
        { k: "แม่แบบที่เกิดร่วมกัน", v: `${titleCell(TERMS.shiftingTheBurden)} ซ้อนกับ ${titleCell(TERMS.capabilityTrap)} เมื่อการเพิ่มเวรดึงเวลาเยี่ยมบ้านไป` },
        { k: "ข้อเสนอระดับ Form 3A", v: "ระยะสั้น: คัดกรอง Fast-track · ระยะกลาง: คุ้มครองเวลา/งบ (Protected Time) ของทีมปฐมภูมิ-อสม. · ระยะยาว: ร่วมกำกับข้อมูลส่งต่อ รพช.–รพ.สต. (Meadows #6, #5, #3)" }
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "ใช้เรื่องเดียวทดสอบแม่แบบมากกว่าหนึ่งแบบ แล้วหาข้อมูลที่จะแยกคำอธิบายเหล่านั้น",
        script: "ลองทวนเรื่องจากชั่วโมงเยี่ยมบ้านผ่านอาการกำเริบของคนไข้ไปถึงจำนวนคนที่มา ER ผลช่วงใดน่าจะช้าที่สุด? ถ้าอธิบายว่าเร่งงานจนทีมพัฒนาวิธีดูแลได้น้อยลง ต้องเพิ่มตัวแปรอะไร และต้องถามใครเพื่อยืนยัน? ตรวจว่าข้อเสนอแต่ละระยะจะขยับลูกศรเส้นไหน",
        prompt: "ถ้าคืนเวลาเยี่ยมบ้านแล้ว ER ยังแน่นอยู่ ควรรอนานแค่ไหน และจะดูอะไรอีกก่อนทบทวนสมมติฐาน?",
        transition: "ลองตรวจแผนภาพของกลุ่มอีกครั้งด้วยข้อสังเกต 5 ข้อนี้"
      }
    },
    {
      id: "s37-cld-mistakes",
      layout: "cards3",
      accent: "d",
      durationMin: 2,
      kicker: "QUALITY CLINIC · 5 COMMON CLD PITFALLS",
      title: "เช็ก 5 ข้อผิดพลาดยอดฮิตก่อนวาดวงจรจริง",
      subtitle: "ถ้าตรวจพบข้อใดข้อหนึ่งในกลุ่มตัวเอง แก้ตั้งแต่ในกระดาษร่างจะประหยัดเวลาไปได้มาก",
      cards: [
        {
          tone: "is-r",
          k: "PITFALL 1 & 2",
          h: "ตัวแปรไม่ใช่คำนาม · ขาดการปิดวง",
          items: [
            "✗ เขียนว่า “แพทย์ไม่พอ/สื่อสารแย่” → ✓ “ความเพียงพอของแพทย์” / “คุณภาพการสื่อสาร”",
            "✗ วาดแค่เส้นตรง A → B → C (Cause Tree) แต่ไม่ลากย้อนกลับมาปิด Feedback Loop!"
          ]
        },
        {
          tone: "is-d",
          k: "PITFALL 3 & 4",
          h: "นับขั้ว − พลาด · ข้ามขีด ||",
          items: [
            "✗ ทดสอบวงจรแบบกระโดดข้ามขั้น → ✓ เดินทีละลูกศรโดยพูดว่า “ถ้า X เพิ่ม Y จะเพิ่มหรือลด?”",
            "✗ ไม่ใส่ || ทั้งที่ผลลัพธ์ใช้เวลา 6 เดือน–3 ปีกว่าจะปรากฏ (เช่น เชื้อดื้อยา, การสร้างบุคลากร)"
          ]
        },
        {
          tone: "is-b",
          k: "PITFALL 5",
          h: "ทำจานสปาเก็ตตี้ & โทษบุคคล",
          items: [
            "✗ ยัด 20 ตัวแปรจนอ่านไม่ออก → ✓ ยุบรวมเหลือ <strong>5–8 ตัวแปรแกนกลาง</strong>",
            "✗ โทษ “ผู้ป่วยดื้อ / นิสัยหัวหน้า” → ✓ แปลงเป็น <strong>โครงสร้างแรงจูงใจ ข้อมูล และเวลา</strong>"
          ]
        }
      ],
      notes: {
        timing: "2 นาที",
        keyMessage: "ตรวจว่าชื่อตัวแปร เครื่องหมาย และทิศทางลูกศรทำให้คนอื่นอ่านแผนภาพเข้าใจได้",
        script: "อาจารย์สรุป 5 จุดพลาดที่เห็นบ่อยที่สุดตลอดหลายรุ่นไว้ให้ตรงนี้ครับ โดยเฉพาะการเขียนตัวแปรแบบกริยา/มีทิศทางในตัว และการไม่ปิดวงจร ถ้าทำครบ 5 ข้อนี้ แผนผังจะเฉียบคมระดับตีพิมพ์เลยครับ",
        prompt: "ถ้าให้ปรับภาพที่นำเสนอไปแล้วหนึ่งจุด อยากปรับอะไร?",
        transition: "เมื่อปรับภาพแล้ว ลองเลือกการเปลี่ยนแปลงที่ทีมทดสอบกับคนในพื้นที่ได้"
      }
    },
    {
      id: "change", layout: "inquiry", maxSteps: 3,
      title: "จะเปลี่ยนจุดคานงัดให้เป็นการทดลองร่วมกันได้อย่างไร?",
      subtitle: "Leading Systems Change",
      columns: ["ตัวอย่างการทดลองแก้รถติด", "ออกแบบการทดลองในพื้นที่ของกลุ่ม"],
      rows: [
        ["ตกลงเป้าหมาย", "โรงเรียน ผู้ปกครอง และผู้ให้บริการรถโดยสารอยากให้เด็กถึงโรงเรียนตรงเวลาและปลอดภัย", "ใครต้องร่วมตัดสินใจ อะไรคือผลลัพธ์ร่วม และข้อมูลใดบอกจุดเริ่มต้น?"],
        ["ทดลองเปลี่ยน", "ผู้ให้บริการเพิ่มเที่ยวรถช่วงก่อนเข้าเรียนในเส้นทางเดียว ทดลอง 4 สัปดาห์", "ใครจะเปลี่ยนกติกาอะไร เริ่มเมื่อไร และคาดว่าลูกศรใดใน CLD จะเปลี่ยน?"],
        ["เรียนรู้จากผล", "เทียบเวลาเดินทาง จำนวนรถหน้าโรงเรียน เด็กที่มาทัน และเหตุเกือบเกิดอุบัติเหตุทุกสัปดาห์", "ถ้าเด็กมาทันมากขึ้นแต่ข้ามถนนอันตรายขึ้น เราจะรู้ได้อย่างไร ใครจะตัดสินใจปรับหรือหยุด?"]
      ],
      prompts: ["มุมมองของใครยังขาดไป?", "ฝ่ายใดต้องยอมเปลี่ยนวิธีทำงานเพื่อให้ทั้งระบบดีขึ้น?", "เขียนหนึ่งข้อเสนอที่ระบุผู้รับผิดชอบ สิ่งที่จะทดลอง ผลข้างเคียงที่ต้องเฝ้าดู และวันทบทวน"],
      notes: {
        keyMessage: "กำหนดผลร่วม ทดลองในขอบเขตที่ดูแลได้ และตกลงล่วงหน้าว่าจะปรับเมื่อเห็นสัญญาณใด",
        script: "ให้ทีมจับคู่ผู้ได้รับผลกับผู้เปลี่ยนกติกาได้ แล้วเขียนสิ่งที่ทั้งสองฝ่ายจะติดตามหลังเริ่มทดลอง",
        prompt: "ถ้าผลต่างจากที่คาด ทีมจะแก้ภาพ CLD ตรงไหน?",
        transition: "ลองใช้วงจรกับข้อเสนอของกลุ่มเล่าเรื่องใน Form 3A"
      }
    },
    {
      id: "s41-form3a-tip",
      layout: "cards3",
      accent: "e",
      durationMin: 0,
      kicker: "BONUS PLAYBOOK · EMBEDDING ST2 INTO FORM 3A (TUE 29 DEC 2569)",
      title: "สูตรใส่ CLD & แม่แบบลงในสไลด์นำเสนอ 10 นาที (ไม่ให้กรรมการตาลาย)",
      subtitle: "อ้างอิงเวลาจริง Form 3A: นำเสนอ 10 นาที · อภิปราย 20 นาที — ให้ใช้ไม่เกิน 1–2 สไลด์สำหรับแผนผังระบบ!",
      cards: [
        {
          tone: "is-b",
          k: "SLIDE A · THE STORY & CLD",
          h: "1 ภาพ · 5–8 กล่อง · Reveal ทีละวง",
          p: "อย่าแปะ CLD เต็มหน้าทันที ให้ค่อยๆ เปิดวงจร B1 ก่อน แล้วค่อยเปิดวงจรผลข้างเคียง R1 พร้อมวงกลมสีแดงชี้จุดคานงัด กรรมการจะร้อง “อ๋อ!” พร้อมกัน"
        },
        {
          tone: "is-v",
          k: "SLIDE B · PARADIGM SHIFT (20 PTS)",
          h: "กล่อง 'จากกรอบคิดเดิม → ใหม่'",
          p: "เทียบ 1 บรรทัดชัดเจน: <em>จากเดิม</em> “มองว่าคนไข้ไม่ดูแลตัวเอง / เตียงไม่พอ” → <em>สู่กรอบใหม่</em> “เห็นกับดักขีดความสามารถเสื่อมถอย (Capability Trap) และระบบจ่ายเงินที่ไม่เอื้อปฐมภูมิ”"
        },
        {
          tone: "is-e",
          k: "BACKUP SLIDE · EVIDENCE",
          h: "เตรียมคำตอบไว้ช่วง Q&amp;A 20 นาที",
          p: "เก็บคำพูดสัมภาษณ์จริง (Anonymized quotes!), กราฟสถิติ รพ., และแม่แบบถัดไปที่อาจเกิด (Step 6) ไว้ใน Backup Slide เพื่อตอบคำถามกรรมการอย่างมั่นใจ"
        }
      ],
      notes: {
        timing: "สไลด์เสริมสำหรับดูย้อนหลัง (อ้างอิงตอนทำกลุ่มย่อยครั้งที่ 7–12)",
        keyMessage: "1 ภาพสวยสะอาด > 30 กล่องยุ่งเหยิง!",
        script: "สไลด์นี้เก็บไว้เป็น Playbook ตอนพวกคุณทำสไลด์นำเสนอสัปดาห์หน้าครับ ใช้ CLD แค่ 1–2 สไลด์ เปิดทีละวงจร และจับคู่กับ Mental Model Shift ให้ชัด รับรองคะแนน Form 3A ข้อ 2–3 พุ่งแน่นอนครับ",
        prompt: "",
        transition: "เช็กความเข้าใจเรื่อง 'แม่แบบลูกโซ่' อีก 1 นาทีครับ"
      }
    },
    {
      id: "s42-what-next",
      layout: "table",
      accent: "vio",
      durationMin: 0,
      kicker: "คำถามเสริม · ST2 ขั้นที่ 6 · ดัดแปลงจาก KIM & ANDERSON (1998) บทที่ 10–11",
      title: "ถ้าทีมทำแบบเดิมต่อไป แม่แบบใดอาจเกิดขึ้นตามมา?",
      subtitle: "เลือกหนึ่งแถว ลองระบุเงื่อนไขที่ต้องเกิดก่อน แล้ววาดต่ออีกหนึ่งเส้นถ้าทีมเปลี่ยนวิธีทำงานวันนี้",
      headers: ["แม่แบบที่เห็นตอนนี้", "รูปแบบที่อาจตามมา", "ตัวอย่างสมมติในระบบสุขภาพ"],
      rows: [
        [`${titleCell(TERMS.successToSuccessful)}`, `→ ${titleCell(TERMS.limitsToGrowth)}`, "รพ.ใหญ่ได้งบหมดจนคนไข้ล้นเกินเตียง/แพทย์ Burnout"],
        [`${titleCell(TERMS.fixesThatFail)}`, `→ ${titleCell(TERMS.shiftingTheBurden)}`, "ใช้ยาแรง/เปิด OT แก้ซ้ำ จนสูญเสียระบบป้องกันและเลิกไม่ได้"],
        [`${titleCell(TERMS.limitsToGrowth)}`, `→ ${titleCell(TERMS.growthUnderinvestment)}<br>→ ${titleCell(TERMS.erodingGoals)}`, "คลินิกโตชนเพดาน → ไม่กล้าลงทุนเพิ่ม → ค่อยๆ ลดมาตรฐานรอคอย"],
        [`${titleCell(TERMS.capabilityTrap)}`, `→ ${titleCell(TERMS.accidentalAdversaries)}`, "ทุกแผนกเหนื่อยหนัก → โยนงาน/ออกกฎกันตัว → เริ่มโทษกันข้ามวอร์ด"],
        [`${titleCell(TERMS.escalation)}`, `→ ${titleCell(TERMS.tragedyOfCommons)}`, "ทุก รพ. แข่งซื้อเทคโนโลยีแพง → สูบงบ UC และกำลังคนเฉพาะทางหมดประเทศ"]
      ],
      notes: {
        timing: "สไลด์เสริม / สรุปสั้นๆ 1 นาทีหากเวลาเหลือ",
        keyMessage: "การคาดการณ์ขึ้นอยู่กับเงื่อนไขที่ระบุและตรวจสอบได้",
        script: "ให้กลุ่มเลือกตัวอย่างหนึ่งแถว ชี้ว่าลูกศรเส้นใดต้องเปลี่ยนหรือเพิ่มจึงจะเกิดแม่แบบถัดไป ชวนอีกกลุ่มเสนออนาคตที่ต่างออกไป แล้วระบุข้อมูลที่ต้องติดตามเพื่อแยกสองเส้นทางนี้",
        prompt: "ถ้าคลินิกเพิ่มคนได้ทันก่อนคิวยาว กราฟจะเปลี่ยนตรงไหน? ยังจำเป็นต้องปรับเกณฑ์เวลารอไหม?",
        transition: "เช็กข้อมูลแนวทางเฉลยของ Exercise A & B ครับ"
      }
    },
    {
      id: "s43-ex-debrief-note",
      layout: "twoCol",
      accent: "b",
      durationMin: 0,
      kicker: "EXERCISE DEBRIEF · KIM & ANDERSON (1998) · APPENDIX A",
      title: "Exercise A และ B · ถ้าเพื่อนอธิบายต่างกัน เราจะตรวจสอบอย่างไร?",
      subtitle: "ภาคผนวก A ใช้คำว่า Potential Responses ลองเทียบคำตอบที่เป็นไปได้โดยใช้เหตุการณ์จริงและกราฟเป็นหลักฐาน",
      left: {
        tone: "is-b",
        k: "KEY PRINCIPLE · PLURALITY",
        h: "ลองทดสอบสองคำอธิบายกับเรื่องเดียวกัน",
        items: [
          "ต่างกันแค่ชื่อตัวแปร หรือทำนายผลคนละทิศ? ไล่ทีละลูกศรแล้วชี้จุดที่เห็นต่าง",
          "แต่ละแบบอธิบายช่วงใดของกราฟได้ดี? ข้อมูลอะไรอาจทำให้เปลี่ยนใจ? ถ้าคำอธิบายเปลี่ยน จุดที่อยากลงมือจะเปลี่ยนไหม?"
        ]
      },
      right: {
        tone: "is-e",
        k: "HOW TO CHECK ANSWERS",
        h: "แหล่งทบทวน &amp; แนวคำตอบตัวอย่าง",
        items: [
          "<strong>นักศึกษา:</strong> ใช้ใบสรุป PDF + Quiz 6 ข้อ + ทบทวนภาพ CLD ที่เพื่อนนำเสนอ",
          "<strong>คณาจารย์ (Faculty Portal เท่านั้น):</strong> ดูชุด <em>Potential Responses</em> ของ A1–A2, B1–B3 และ Coaching Cues ทั้ง 9 อำเภอในแผง Facilitator Key / คู่มืออาจารย์ PDF"
        ]
      },
      notes: {
        timing: "สไลด์เสริม / ใช้ตอนจบช่วง Exercise",
        keyMessage: "ย้ำความเป็นนักวิชาการที่ถ่อมตน (Epistemic Humility): แบบจำลองทั้งหมดคือสมมติฐานที่ต้องทดสอบกับข้อมูลจริง",
        script: "ให้คู่ที่ได้คำตอบต่างกันเริ่มจากตัวแปรเดียวกัน ผลัดกันเดินตามวงจรจนกลับมาที่เดิม แล้วเทียบจังหวะกับกราฟ ระบุให้ชัดว่าลูกศรไหนมีข้อมูลรองรับ และลูกศรไหนยังเป็นข้อสันนิษฐาน",
        prompt: "ถ้าได้กลับไปถามคนในพื้นที่อีกครั้ง คุณจะถามอะไรเพื่อแยกสองคำอธิบายนี้?",
        transition: "เข้าสู่ช่วงสรุป (10 นาทีสุดท้าย) ครับ"
      }
    },
    {
      id: "s44-resources-card",
      layout: "downloads",
      accent: "b",
      durationMin: 0,
      kicker: "WORKSHOP KIT · RACM 303 ST2",
      title: "ชุดสื่อประกอบคาบ ST2 ทั้งหมด (พร้อมใช้งานและดาวน์โหลด)",
      subtitle: "ทุกไฟล์เชื่อมโยงสอดคล้องกันทั้งในห้องเรียนและตอนทำงานกลุ่มย่อยครั้งที่ 7–12",
      notes: {
        timing: "เปิดแสดงค้างไว้ช่วงจบคาบ/ก่อนสแกนหรือโหลดไฟล์",
        keyMessage: "ชี้เป้าไฟล์ครบชุดในพอร์ทัล RACM 303 (`#st2`)",
        script: "ดาวน์โหลดสไลด์ ใบสรุป 11 แม่แบบ และใบงาน 7 ขั้นของ ST2 ไปฝึกด้วยข้อมูลภาคสนามได้ครับ สำหรับคณาจารย์มีคู่มือและแนวคำตอบที่เป็นไปได้ใน Faculty Portal",
        prompt: "",
        transition: "ไปดูสไลด์ข้อจำกัดและความถ่อมตนทางวิชาการกันครับ"
      }
    },

    {
      id: "s45-humility",
      layout: "twoCol",
      accent: "d",
      durationMin: 3,
      kicker: "CRITICAL THINKING & EPISTEMIC HUMILITY · STERMAN (2000)",
      title: "ข้อควรระวังและความถ่อมตนทางวิชาการ: อย่าใช้แม่แบบเป็น 'ตราประทับ'",
      subtitle: "“All models are wrong, but some are useful.” — George Box (cited in Sterman, 2000)",
      left: {
        tone: "is-d",
        k: "LIMITATIONS OF QUALITATIVE CLDs",
        h: "สิ่งที่ System Archetypes <strong>ทำไม่ได้</strong>",
        items: [
          "<strong>ไม่ใช่หลักฐานเชิงสาเหตุเชิงปริมาณ:</strong> CLD เสนอ <em>สมมติฐาน</em> ของโครงสร้าง แต่บอกขนาดผล (effect size) หรือเวลาล่าช้าจริงไม่ได้",
          "<strong>เสี่ยงยืนยันอคติเดิม (Confirmation Bias):</strong> ถ้าเราปักใจว่าเป็นแม่แบบไหน อาจมองข้ามข้อมูลที่ขัดแย้ง",
          "<strong>ไม่สามารถแทนการฟังผู้มีส่วนได้ส่วนเสีย:</strong> คนที่อยู่ในระบบจริงอาจมี Mental Model ที่ต่างจากเราโดยสิ้นเชิง"
        ]
      },
      right: {
        tone: "is-e",
        k: "GOOD SCIENTIFIC HABITS",
        h: "วิธีใช้แม่แบบอย่างมืออาชีพ",
        items: [
          "<strong>Triangulate:</strong> ตรวจแผนผังกับข้อมูลเชิงปริมาณ (สถิติ รพ., สปสช.) + สัมภาษณ์หลายฝ่าย",
          "<strong>Invite disconfirmation:</strong> ถามเสมอว่า “ข้อมูลอะไรที่จะพิสูจน์ว่าแผนผังนี้ผิด?”",
          "<strong>Upgrade when needed:</strong> ถ้าต้องทำนายตัวเลขระยะยาว (เช่น นโยบายการคลังปฐมภูมิ) ขยับสู่ <em>Stock-and-Flow Simulation</em> (Sterman, 2000)!"
        ]
      },
      notes: {
        timing: "3 นาที",
        keyMessage: "สร้างนักวิทยาศาสตร์และแพทย์ที่คิดวิพากษ์ ไม่ใช่คนท่องคำศัพท์เท่ๆ ไปแปะปัญหาทุกอย่าง",
        script: "ขอเบรกความคึกคักไว้ 1 นาทีเพื่อเตือนสติทางวิชาการครับ การเรียน System Archetypes ทำให้เราหลงใหลและอยากแปะป้ายทุกเรื่องว่า 'นี่มัน Shifting the Burden!' — อย่าหยุดแค่นั้นครับ จำไว้ว่า CLD คือสมมติฐานที่เราต้องเอาไปตรวจสอบกับคนหน้างานและข้อมูลตัวเลขจริงเสมอ และเมื่ออยากทดสอบนโยบายเชิงตัวเลขค่อยต่อยอดเป็น Stock-and-Flow Model ครับ",
        prompt: "",
        transition: "5 แก่นความคิดที่อยากให้พกออกจากห้อง 2C2-03 วันนี้ครับ"
      }
    },
    {
      id: "s46-takeaways",
      layout: "takeaways",
      accent: "mix",
      durationMin: 3,
      kicker: "CORE CONCEPTUAL TAKEAWAYS",
      title: "แก่นสำคัญที่จะเปลี่ยนวิธีมองปัญหาสุขภาพของคุณไปตลอดอาชีพ",
      subtitle: "จำความหมายและโครงสร้าง ไม่ใช่ท่องจำชื่อหรือจำนวนข้อ",
      items: [
        { t: "1. โครงสร้างเป็นตัวสร้างพฤติกรรม", d: "ปัญหาที่เกิดซ้ำไม่ได้เกิดจากคนไม่ดีหรือความบังเอิญ แต่เกิดจากวงจรป้อนกลับ (R/B) ความล่าช้า (||) และขอบเขตองค์กรที่ซ่อนผลข้างเคียงไว้" },
        { t: "2. ความสำเร็จวันนี้มักสร้างข้อจำกัดหรือผลข้างเคียงพรุ่งนี้", d: "ขีดจำกัดของความสำเร็จ การแก้ปัญหาแบบลิงแก้แห และการผลักภาระ ล้วนชวนให้มองต้นทุนที่อาจตามมาภายหลัง" },
        { t: "3. ยุ่งจนไม่มีเวลาปรับปรุงระบบคือกับดักที่หลอกคนเก่งได้ง่ายที่สุด", d: "กับดักขีดความสามารถเสื่อมถอย (Capability Trap) ชวนให้กันเวลาพัฒนาระบบ และเผื่อเวลารอให้ผลงานดีขึ้น" },
        { t: "4. เมื่อหลายคนใช้ทรัพยากรร่วม กติกาและการมองเห็นข้อมูลคือตัวชี้ขาด", d: "เมื่อเกิดโศกนาฏกรรมทรัพยากรส่วนรวมหรือพันธมิตรเป็นศัตรูโดยไม่ตั้งใจ ลองออกแบบกติกาและเป้าหมายร่วมกันตามแนวคิดของ Ostrom" },
        { t: "5. เปลี่ยนระบบที่ยั่งยืนที่สุด ต้องขยับให้ลึกกว่าระดับตัวเลข", d: "ใช้ Meadows' Leverage Points ยกระดับข้อเสนอจาก #12 (ขอเพิ่มงบ/คน) สู่การไหลของข้อมูล กติกา เป้าหมาย และกรอบความคิดใหม่" }
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "5 ประโยคที่เป็น substantive conceptual insights แท้ๆ ตามแนวทาง Guided Learning",
        script: "ไม่ต้องจำทุกสไลด์ครับ ขอแค่พก 5 แก่นคิดนี้กลับไปใช้ทั้งตอนเตรียมสไลด์ Form 3A สัปดาห์หน้า และตลอดชีวิตการเป็นแพทย์เวชปฏิบัติ/ผู้บริหารระบบสุขภาพครับ",
        prompt: "",
        transition: "ให้เวลา 2 นาทีสุดท้ายเขียน Exit Ticket & เชื่อมกับ SRN 2 ของตัวเองครับ"
      }
    },
    {
      id: "s47-exit-ticket",
      layout: "prompt",
      accent: "e",
      durationMin: 4,
      kicker: "EXIT TICKET & SRN 2 COMMITMENT (4 MIN)",
      title: "สะท้อนคิดก่อนออกจากห้อง 2C2-03: คำถาม 2 ข้อสำหรับ SRN 2 และกลุ่มย่อย",
      subtitle: "จดไว้ในสมุด/iPad ของตัวเอง แล้วนำไปเติมในบันทึกสะท้อนคิด (SRN 2) และเตรียมคุยในการประชุมกลุ่มย่อยครั้งที่ 7 พรุ่งนี้!",
      questions: [
        "1. <strong>One Insight:</strong> จาก 11 แม่แบบวันนี้ แม่แบบไหนที่อธิบาย 'ปัญหาซับซ้อนในชีวิตจริงหรือในอำเภอภาคสนามของฉัน' ได้ชัดที่สุด เพราะเหตุใด?",
        "2. <strong>One Question for Tomorrow:</strong> พรุ่งนี้ในกลุ่มย่อย ฉันจะชวนเพื่อนตรวจสอบ <em>Unintended Consequence</em> หรือ <em>Mental Model</em> ข้อไหนก่อนสรุปข้อเสนอ Form 3A?"
      ],
      timerPresetSec: 180,
      notes: {
        timing: "4 นาที",
        keyMessage: "ปิดคาบอย่างอบอุ่นและเชื่อมต่อไปสู่การประชุมกลุ่มย่อยครั้งที่ 7 และ SRN 2!",
        script: "ขอขอบคุณ นศพ.ปี 3 ทั้ง 169 คนมากครับ วันนี้ทุกคนวาดและถกกันได้เข้มข้นมาก! ก่อนเก็บกระเป๋าให้เวลา 2–3 นาทีจดคำตอบ 2 ข้อนี้เก็บไว้ เป็นของขวัญให้ตัวเองตอนเขียน SRN 2 และเตรียมนำเสนอ Form 3A วันอังคารหน้าครับ สไลด์ PDF, PPTX, ใบสรุป และใบงานทั้งหมดอยู่ในพอร์ทัล RACM 303 แฮชแท็ก #st2 แล้ว!",
        prompt: "สไลด์ถัดไปคือรายการเอกสารอ้างอิง APA 7 ฉบับสมบูรณ์พร้อม DOI คลิกได้",
        transition: "จบคาบการสอน — ขอให้โชคดีกับการเตรียมนำเสนอ Form 3A ครับ!"
      }
    },
    {
      id: "s48-references",
      layout: "references",
      accent: "b",
      durationMin: 0,
      kicker: "ACADEMIC REFERENCES · APA 7 (VERIFIED ORIGINAL SOURCES)",
      title: "เอกสารอ้างอิง (References)",
      subtitle: "อ่านต่อใน <em>Systems Archetype Basics: From Story to Structure</em> ของ Kim และ Anderson (1998) และงานวิจัยระบบสุขภาพไทย",
      notes: {
        timing: "สไลด์อ้างอิง (Reference Appendix)",
        keyMessage: "เชื่อมคำถามที่ใช้ในห้องเรียนกับแหล่งอ่านต้นฉบับและงานวิจัยไทย",
        script: "เปิดไฟล์ WB002E จาก The Systems Thinker อ่านแนวใช้แบบฝึกหน้า vii–viii ตามด้วยตัวอย่างแม่แบบหลัก 8 แบบในบทที่ 2–9 บทที่ 10–11 ชวนวิเคราะห์หลายมุมและฝึกกับเรื่องที่ยังไม่ระบุชื่อแม่แบบ เทียบแนวคำตอบในภาคผนวก A แล้วลองกลับมาทดสอบกับกรณีศึกษาไทยของ Botwright และคณะ และ Leerapan และคณะ",
        prompt: "",
        transition: ""
      }
    },

    // Optional teaching material stays after the references, outside the 11 pairs.
    {
      id: "fixes-reflection", layout: "fixesComic",
      title: "ลิงแก้แห · ทำไมยิ่งช่วย แหยิ่งพัน?",
      subtitle: "ภาคผนวก · Fixes That Fail",
      image: "assets/alma/monkey-net.jpg",
      captionImage: "assets/alma/monkey-net-caption.png",
      alt: "ลิงตัวหนึ่งพยายามช่วยเพื่อนแก้แห แต่ยิ่งดึงก็ยิ่งพันกันจนติดแหทั้งคู่ คำบรรยายภาพ ลิงคงไม่รู้จักคำว่า “ลิงแก้แห”",
      credit: "ปรับคำบรรยายจาก สวนสัตว์การเมือง · ผู้จัดการออนไลน์ · 25 เม.ย. 2562",
      url: "https://mgronline.com/pjkkuan/detail/9620000040150",
      questions: [
        ["B1 · ผลที่ตั้งใจ", "ลิงคิดว่าการดึงแหจะช่วยเพื่อนอย่างไร?"],
        ["R1 · ผลที่ย้อนกลับมา", "ยิ่งดึง แหยิ่งพัน แล้วอะไรทำให้ทั้งคู่ยิ่งดิ้น?"],
        ["ลองเทียบกับงานในพื้นที่", "มีวิธีไหนที่ช่วยได้ในวันแรก แต่ต่อมากลับทำให้ทีมต้องใช้วิธีเดิมบ่อยขึ้น?"]
      ],
      notes: {
        keyMessage: "ผู้ช่วยเองอาจเข้าไปเป็นส่วนหนึ่งของวงจรที่ทำให้ปัญหาหนักขึ้น",
        script: "ชวนกลุ่มชี้ให้เห็นความต่างระหว่างผลที่ลิงคาดว่าจะเกิดกับผลที่เห็นในภาพ แล้วเทียบกับเรื่องการจ่ายยาก่อนหน้านี้ ภาพการ์ตูนแสดงผลย้อนกลับทันที ส่วนในงานจริงผลข้างเคียงอาจใช้เวลานานกว่าจะเห็น",
        prompt: "ถ้าเราอยากช่วยเพื่อนโดยไม่ทำให้แหพันมากขึ้น เราต้องรู้อะไรก่อนลงมือ?",
        transition: "ถ้าการแก้เฉพาะหน้าซ้ำ ๆ ยังทำให้แก้ที่ต้นเหตุยากขึ้นอีก จะเกิดอะไรขึ้นกับทีม?"
      }
    },
    {
      id: "s14-shifting-deep",
      layout: "twoCol",
      accent: "r",
      durationMin: 3,
      kicker: "การประยุกต์ใช้ในระบบสุขภาพ · ผลักภาระ / เสพติดทางลัด (Shifting the Burden)",
      title: "สองระดับของ 'การเสพติดทางลัด' ในเวชปฏิบัติและนโยบายสุขภาพไทย",
      subtitle: "โครงสร้างเดียวกันเกิดซ้ำได้ตั้งแต่ในห้องตรวจผู้ป่วยนอก ไปจนถึงงบประมาณระดับประเทศ",
      left: {
        tone: "is-b",
        k: "CLINICAL LEVEL · NCDs & POLYPHARMACY",
        h: "ระดับผู้ป่วย: ยาเม็ด vs ปรับวิถีชีวิต",
        items: [
          "<strong>อาการ:</strong> น้ำตาล/ความดันสูง, ปวดหลังเรื้อรัง, นอนไม่หลับ",
          "<strong>B1 (ปลายเหตุ):</strong> เพิ่มขนาดยา / สั่งยาแก้ปวด / ยานอนหลับ → ตัวเลขสวยเร็วใน 2 สัปดาห์",
          "<strong>B2 (ต้นเหตุ, ||):</strong> ปรับโภชนาการลดเค็ม ออกกำลังกาย กายภาพบำบัด สุขอนามัยการนอน",
          "<strong>R1 (ผลข้างเคียง):</strong> ผู้ป่วยเชื่อว่า 'เดี๋ยวหมอก็เพิ่มยาให้' → ทักษะดูแลตัวเองถดถอย &amp; Polypharmacy"
        ]
      },
      right: {
        tone: "is-e",
        k: "POLICY LEVEL · HOSPITAL vs PRIMARY CARE",
        h: "ระดับระบบ: รพ.ตติยภูมิ vs ปฐมภูมิ",
        items: [
          "<strong>อาการ:</strong> ผู้ป่วยล้น รพ.ศูนย์/รพ.ทั่วไป และขาดแคลนแพทย์",
          "<strong>B1 (ปลายเหตุ):</strong> สร้างตึกเพิ่ม ขยาย ICU จ้างแพทย์ OT เพิ่มโควตาผลิตแพทย์โรงพยาบาล",
          "<strong>B2 (ต้นเหตุ, ||):</strong> เสริมระบบปฐมภูมิ การป้องกันโรค LTC และทีมสหวิชาชีพในชุมชน",
          "<strong>R1 (หลักฐานไทย):</strong> <em>Leerapan et al. (2021)</em> ชี้ว่าโมเดลโรงพยาบาลดึงอุปสงค์และกำลังคนออกจากปฐมภูมิไม่รู้จบ!"
        ]
      },
      callout: "<strong>คำถามชวนคิด:</strong> เวลาหมอให้คำแนะนำ 2 นาทีใน OPD เราได้วางแผนค่อยๆ พาผู้ป่วยสร้าง <strong>B2</strong> ไปควบคู่กับการใช้ <strong>B1</strong> หรือยัง?",
      notes: {
        timing: "3 นาที",
        keyMessage: "เชื่อมโครงสร้าง Shifting the Burden กับทั้งคลินิก (NCD) และงานวิจัยระบบสุขภาพไทย (Leerapan et al., 2021)",
        script: "แม่แบบนี้เป็นแม่แบบที่แพทย์ต้องระวังมากที่สุดในชีวิตครับ เราไม่ได้ต่อต้านยา (B1) หรือการสร้างโรงพยาบาล แต่ต้องไม่หลงลืม B2 และไม่ปล่อยให้ B1 กลายเป็นสิ่งเสพติดที่ทำลายศักยภาพการดูแลตนเองของผู้ป่วยและชุมชน",
        prompt: "เชื่อมกับกรณีศึกษาภาคสนาม 'กุดหว้า' หรืออำเภอของตัวเองที่มีผู้ป่วย NCD กินยาครบแต่เค็ม/หวานไม่ลด!",
        transition: "ต่อไปลองเทียบสามวิธีที่ช่วยให้ปัญหาดูเบาลงในระยะสั้น"
      }
    },
    {
      id: "s16-compare-3",
      layout: "table",
      accent: "b",
      durationMin: 3,
      kicker: "DIAGNOSTIC COMPARISON · 30-SECOND TEST",
      title: "ทางลัด 3 แบบให้ผลต่างกันอย่างไร?",
      subtitle: "เรื่องเล่าหนึ่งเรื่องอาจมองได้หลายมุม — ตารางนี้ช่วยให้ทีมเลือกแม่แบบที่ 'ตรงจุดคานงัดที่สุด'",
      headers: ["มิติเทียบเคียง", TERMS.fixesThatFail.title, TERMS.shiftingTheBurden.title, TERMS.erodingGoals.title],
      rows: [
        ["<strong>คำถามหัวใจ</strong>", "ทางลัดนี้สร้าง<strong>ผลข้างเคียงอะไรย้อนกลับมา</strong>?", "ทางลัดนี้กำลัง<strong>แย่งทรัพยากร/ความสามารถจากทางแก้ต้นเหตุ</strong>ไหม?", "เรากำลัง<strong>ขยับเสาประตู (เป้า) ลงมา</strong>เพื่อไม่ต้องแก้จริงหรือเปล่า?"],
        ["<strong>จำนวนวงจรหลัก</strong>", "2 วงจร (B1 เร็ว + R1 ผลข้างเคียงล่าช้า)", "3 วงจร (B1 ปลายเหตุ + B2 ต้นเหตุ + R1 เสพติด)", "2 วงจร B แข่งกัน (B1 แก้จริง vs B2 ลดเป้า)"],
        ["<strong>ลักษณะกราฟ BOT</strong>", "ลงชั่วคราวแล้วดีดขึ้นสูงกว่าเดิม (ซิกแซ็ก)", "อาการดูนิ่งๆ แต่ศักยภาพแก้เองดิ่งลงต่อเนื่อง", "เส้นเป้าหมายค่อยๆ ไหลลงมาหาเส้นจริง"],
        ["<strong>ประโยคติดปาก</strong>", "“แก้ตั้งหลายรอบ ทำไมมันยิ่งหนัก?”", "“เราต้องใช้ OT/ยาแรงไปก่อน ยังไม่มีเวลาทำระบบ”", "“เกณฑ์เดิมมันเกินจริง ปรับเป้าให้พอดีดีกว่า”"],
        ["<strong>จุดคานงัดแรก</strong>", "เปิดเผยผลข้างเคียงล่าช้า &amp; หยุด Quick Fix", "เสริมกำลัง B2 ก่อนค่อยถอย B1", "ตรึงเป้าไว้กับมาตรฐานภายนอกที่โปร่งใส"]
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "ตารางนี้คือโพยช่วยวินิจฉัยชั้นเยี่ยมสำหรับตอนทำ Lab และสอบอภิปราย Form 3A",
        script: "อาจารย์มักโดนถามว่า 'ER ล้นนี่เป็น Fixes That Fail หรือ Shifting the Burden?' คำตอบคือ ขึ้นอยู่กับ 'คำถาม' ที่เราต้องการตอบครับ ถ้าเน้นผลข้างเคียงโดยตรง (เช่น สร้างถนนเพิ่ม → รถติดหนักขึ้น) ใช้ Fixes That Fail แต่ถ้ามีทางเลือก 'ต้นเหตุ' ชัดเจน (ปฐมภูมิ vs เตียง ER) Shifting the Burden จะเห็นจุดคานงัดชัดกว่าครับ",
        prompt: "เก็บตารางนี้ไว้ในใบสรุป PDF เปิดเทียบตอนทำ Exercise A และ B ได้เลยครับ",
        transition: "ถ้าวันนี้มีงานค้างเต็มโต๊ะ ทีมจะจัดเวลาสัปดาห์นี้อย่างไร? ลองดูกรณีถัดไปครับ"
      }
    },
    {
      id: "s18-captrap-attribution",
      layout: "twoCol",
      accent: "r",
      durationMin: 3,
      kicker: "REPENNING & STERMAN (2001, 2002) · WHY GOOD LEADERS GET TRAPPED",
      title: "“ไม่มีใครได้เครดิตจากการแก้ปัญหาที่ยังไม่เคยเกิดขึ้น”",
      subtitle: "กับดักทางความคิด 2 ชั้นที่ทำให้ขีดความสามารถของทีมเสื่อมถอย (Capability Trap)",
      left: {
        tone: "is-r",
        k: "SELF-CONFIRMING ATTRIBUTION ERROR",
        h: "ความผิดพลาดในการโยนโทษที่ 'ดูเหมือนจริง'",
        p: "เมื่อขีดความสามารถระบบเสื่อมลงจนผลงานตก ผู้บริหารมักสรุปว่า <strong>'บุคลากรไม่ขยัน/ไม่ตั้งใจ/ไม่ยอมเปลี่ยน'</strong> จึงยิ่งเพิ่มการควบคุม กวดขัน และสั่งทำงานหนักขึ้น (Work Harder) → ซึ่งยิ่งตัดเวลาพัฒนา → ผลงานยิ่งตก → ยิ่ง 'พิสูจน์' ความเชื่อเดิมว่าทีมแย่จริง!",
        items: [
          "โทษนิสัยคน (Dispositional) แทนเห็นโครงสร้าง (Systemic)",
          "<strong>Nobody gets credit for prevention:</strong> หมอที่คุมเบาหวานได้ดีจนไม่ต้องตัดขา ไม่ได้เบิก DRG สูงเท่าคนผ่าตัดใหญ่!"
        ]
      },
      right: {
        tone: "is-e",
        k: "THE WORSE-BEFORE-BETTER VALLEY",
        h: "หุบเขา 'แย่ลงก่อนดีขึ้น' ที่ต้องกล้าข้าม",
        p: "ทันทีที่องค์กรตัดสินใจดึงเวลาจาก Work Harder มาลงทุนใน Work Smarter ผลลัพธ์ระยะสั้นจะ <strong>ตกลงชั่วคราว</strong> (Backlog บวมชั่วครู่) เพราะแรงงานถูกย้ายไปสร้างระบบใหม่ — ถ้าผู้บริหารตกใจแล้วสั่งถอยกลับตอนอยู่ก้นหุบเขา ทีมจะยิ่งหมดศรัทธาต่อการปฏิรูป!",
        items: [
          "<strong>เกราะป้องกัน 1:</strong> ตั้งเป้าชั่วคราวที่สื่อสารชัดเจนล่วงหน้าว่าจะมีช่วงปรับตัว",
          "<strong>เกราะป้องกัน 2:</strong> วัดตัวชี้วัดนำ (Leading indicators) ของ Capability ไม่ใช่วัดแค่ยอดปริมาณรายวัน"
        ]
      },
      notes: {
        timing: "3 นาที",
        keyMessage: "คำว่า 'Self-Confirming Attribution Error' จาก Repenning & Sterman (2002) คือจุดเชื่อมชั้นยอดระหว่าง Mental Models กับ CLD",
        script: "ประโยคหัวสไลด์นี้คือชื่อเปเปอร์เลยครับ: 'Nobody Ever Gets Credit for Fixing Problems That Never Happened' ในโรงพยาบาลก็จริงมาก คนดับไฟได้เหรียญ คนป้องกันไฟไหม้เงียบๆ ไม่มีใครเห็น! ถ้าเข้าใจกลไก Attribution Error เราจะเลิกโทษบุคลากรหน้างาน แล้วหันมาคุ้มครอง 'เวลาเรียนรู้' ของระบบครับ",
        prompt: "สไลด์ถัดไปเราจะลองกด Simulator ดู 'หุบเขา Worse-Before-Better' ให้เห็นด้วยตาตัวเองสดๆ!",
        transition: "เปิด Interactive Capability Trap Mini-Simulator กันเลยครับ"
      }
    },
    {
      id: "s19-captrap-sim",
      layout: "simulator",
      accent: "e",
      durationMin: 4,
      kicker: "INTERACTIVE DYNAMIC SIMULATOR · LIVE IN ROOM 2C2-03",
      title: "ทดลองปรับเวลาทำงานและเวลาพัฒนาระบบตลอด 60 เดือน",
      subtitle: "จำลองกับดักขีดความสามารถเสื่อมถอย (Capability Trap) — สังเกต 'หุบเขาแย่ลงก่อนดีขึ้น' เมื่อเพิ่มเวลาปรับปรุงระบบและความล่าช้า (Delay)",
      notes: {
        timing: "4 นาที",
        keyMessage: "ให้ตัวเลขและกราฟเคลื่อนไหวพิสูจน์ว่า 'เร่งงาน 100%' ทำให้ผลงานพังจริง และ 'Protected Work Smarter' ต้องผ่านหุบเขาก่อนพุ่ง!",
        script: "ลองกดปุ่มที่ 1 'Fire-Fighting เท่านั้น' ก่อนครับ — สังเกตเส้น Performance พุ่งขึ้นตอนเดือน 1–6 แต่ Capability ค่อยๆ กัดกร่อนจนตกต่ำถาวร! จากนั้นลองกดปุ่มที่ 3 'Protected Work Smarter' — สังเกตเดือน 2–10 ผลงานแอบตกนิดหนึ่ง (Worse-before-better!) แล้วพุ่งทะลุ 115%! สุดท้ายลองลาก Slider ความล่าช้า (Delay) ไปสูงสุดดูว่าทำไมหลาย รพ. ถอดใจกลางทาง",
        prompt: "ถามนักศึกษา: 'ถ้าคุณเป็น ผอ.รพ. ตอนเดือนที่ 6 ที่คิวแอบยาวขึ้น คุณจะทนเสียงบ่นเพื่อข้ามหุบเขาไปเดือนที่ 24 ได้ไหม?'",
        transition: "จาก Simulator ไปดูงานวิจัยจริงในนโยบายระบบสุขภาพไทยปี 2025 กันครับ!"
      }
    },
    {
      id: "s20-thailand-krt",
      layout: "archetypeWide",
      accent: "r",
      durationMin: 3,
      kicker: "REAL THAI HEALTH POLICY CASE · BOTWRIGHT ET AL. (2025), BMC MEDICINE 23:231",
      title: "กรณีศึกษาจริงของไทย: นโยบายฟอกเลือด 2565 กับกับดักทางลัดและการไม่ลงทุนใน PD",
      subtitle: "งานวิจัยตีพิมพ์ใน <em>BMC Medicine</em> (เม.ย. 2025) ใช้ CLD และ System Archetypes ถอดรหัสเหตุใดงบพุ่งเป็น 10% ของ สปสช. และอัตราตายสูงกว่าที่คาด 50%",
      svgKind: "krtThailand",
      caseContext: "ปี 2565 มีการเปลี่ยนเกณฑ์สิทธิฟอกเลือด (HD) ลองตามเส้นทางของผู้ป่วยตั้งแต่ขอรับบริการ การรอคิว จนถึงผลหลังการรักษา",
      traceQuestion: "ถ้าดูแค่คิวในเดือนแรก เราจะพลาดอะไรบ้าง? ต้องติดตามผู้ป่วยและงบลงทุนในระบบล้างไตทางช่องท้อง (PD) อีกนานแค่ไหน?",
      bullets: [
        { k: "บริบท", v: "ปี 2565 ยกเลิกเกณฑ์จำกัดสิทธิ์ฟอกเลือด (HD) แบบเดิม → ผู้ป่วยแห่เลือก HD พุ่งสูงเกินกำลังบริการและผ่าตัดเส้นเลือด (Vascular access)" },
        { k: "ทางลัด (Out-of-Control)", v: "มาตรการผ่อนปรนชั่วคราวและลดมาตรฐาน QA เพื่อรับคิวล้น → คุณภาพลดลง &amp; ภาวะแทรกซ้อนเพิ่ม → ดันอัตราตายปี 2567 สูงกว่าคาด 50% และงบพุ่งเท่าตัว!" },
        { k: TERMS.growthUnderinvestment.title, v: "เร่งขยายศูนย์ HD เอกชน แต่ลงทุนต่ำกว่าเกณฑ์ในระบบล้างไตทางช่องท้อง (PD) ทั้งที่คุ้มค่าและทำที่บ้านได้" },
        { k: "ข้อเสนอจุดคานงัด", v: "ตั้ง KPI คุ้มครอง QA เป็นอิสระจากคิว · เปลี่ยนการจ่ายเงินจาก Fee-per-session เป็น Patient-level ผูกคุณภาพ · ลงทุนเสริมศักยภาพ PD" }
      ],
      notes: {
        timing: "3 นาที",
        keyMessage: "นี่คืองานวิจัยระดับ BMC Medicine ของไทยที่พิสูจน์ว่า CLD + System Archetypes ช่วยวิเคราะห์นโยบายสาธารณะจริงที่ซับซ้อนและอ่อนไหวทางการเมืองได้!",
        script: "ไม่ต้องเชื่อแค่นิทานฝรั่งนะครับ งานวิจัยของ Botwright, Yot Teerawattananon และคณะ (2025) ใช้ System Archetypes แบบเดียวกับที่เราเรียนวันนี้เลย ผ่าตัดนโยบายล้างไตปี 2565 ของไทย พบครบทั้ง Out-of-Control, Drifting Goals (ผ่อนปรน QA) และ Underinvestment (ละเลย PD) — น่าทึ่งตรงที่ไม่มีใครมีเจตนาร้ายเลย แต่โครงสร้างระบบและระบบจ่ายเงินดันให้ผลลัพธ์ตรงข้ามกับเป้าหมาย!",
        prompt: "ชี้ลิงก์ DOI ในหน้าสุดท้ายสำหรับคนที่สนใจนำไปอ้างอิงในรายงาน Form 3A",
        transition: "ถ้าทุกคนต้องใช้ทรัพยากรร่วมกัน ใครควรเป็นคนตั้งกติกา?"
      }
    },
    {
      id: "s27-ostrom-exit",
      layout: "svgFull",
      accent: "e",
      durationMin: 3,
      kicker: "BEYOND HARDIN · ELINOR OSTROM (1990) · NOBEL PRIZE IN ECONOMICS",
      title: "ทางออกจากโศกนาฏกรรมทรัพยากรร่วม: ไม่ใช่แค่ 'แปรรูป' หรือ 'สั่งการจากบนลงล่าง'",
      subtitle: "Elinor Ostrom (1990) พิสูจน์ว่าชุมชนที่เชื่อมโยงกันสามารถ 'ร่วมกำกับพหุศูนย์' (Polycentric Governance) ได้อย่างยั่งยืน — เชื่อมตรงกับ DHS และ กปท.!",
      svgKind: "ostromCommons",
      callout: "<strong>เชื่อมสู่ระบบสุขภาพอำเภอไทย (DHS / กปท.):</strong> เมื่อ อปท., รพช., รพ.สต., อสม. และชุมชนร่วมกันเห็นข้อมูลจริง (เช่น รายจ่าย UC รายปี หรือจุดเสี่ยงอุบัติเหตุในตำบล) และร่วมออกแบบกติกาเอง จะลดพฤติกรรมเบียดเบียนทรัพยากรได้ดีกว่าคำสั่งส่วนกลางเพียงอย่างเดียว",
      notes: {
        timing: "3 นาที",
        keyMessage: "เพิ่มมิติความถ่อมตนทางวิชาการ: Hardin (1968) มองโลกแง่ร้ายไปนิด Ostrom (1990) ให้ทางออกที่ปฏิบัติได้จริงในชุมชนไทย!",
        script: "นี่คือเหตุผลที่วิชาเวชศาสตร์ชุมชนเน้นการทำงานกับชุมชนและกองทุนหลักประกันสุขภาพระดับท้องถิ่น (กปท.) ครับ Ostrom ศึกษาชลประทาน ป่าชุมชน และประมงทั่วโลก แล้วสรุปหลักการร่วมกำกับ: ขอบเขตชัดเจน กติกาเข้ากับบริบท มีส่วนร่วมตั้งกติกา ตรวจสอบได้จริง และมีบทลงโทษจากเบาไปหนัก",
        prompt: "ใครเคยลงพื้นที่แล้วเห็น 'กองทุนชุมชน' หรือ 'กปท.' ช่วยดูแล Commons ได้ดี ลองจดไว้ใส่ Form 3A นะครับ",
        transition: "ชวนทีมลองออกแบบกติกาสักข้อสำหรับทรัพยากรที่ใช้ร่วมกันในพื้นที่"
      }
    },
  ];

  root.RACM_ST2_DATA = {
    OPENING, ICEBERG,
    AGENDA,
    FIELD_CASES,
    SLIDES,
    QUIZ_CASES,
    TERMS,
    REFERENCES
  };
})(typeof window !== "undefined" ? window : globalThis);
