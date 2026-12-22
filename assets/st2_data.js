/* ==========================================================================
   RACM 303 (2569) — ST2: System Archetypes Curriculum Data (48 Slides · 180 min)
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
  const titleCell = t => `<strong>${t.thai}</strong> (${t.english})`;

  const ACTS = [
    { id: "act1", label: "I · ปูฐาน (20น.)", short: "Act I" },
    { id: "act2", label: "II · ขีดจำกัด & ทางลัด (45น.)", short: "Act II" },
    { id: "act3", label: "III · แข่งขัน & ทรัพยากรร่วม (35น.)", short: "Act III" },
    { id: "act4", label: "IV · คานงัด & ปฏิบัติการ (70น.)", short: "Act IV" },
    { id: "act5", label: "V · สังเคราะห์ & อ้างอิง (10น.)", short: "Act V" }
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
  // Discussion prompts, adapted from the five headlines in Stroh & Paul (2025), p. 6.
  const OPENING = {
    title: "เรื่องเหล่านี้มีอะไรเหมือนกัน?",
    subtitle: "What do these stories have in common?",
    headlines: [
      "เปิดศูนย์พักพิงแล้ว ทำไมคนยังไร้บ้าน?",
      "แจกอาหารแล้ว ทำไมคนยังอดอยากมากขึ้น?",
      "เพิ่มโทษจำคุกแล้ว ทำไมคนยังกลัวอาชญากรรม?",
      "ปราบยาเสพติดหนักขึ้น ทำไมคดีที่เกี่ยวกับยากลับเพิ่ม?",
      "เปิดอบรมอาชีพเพิ่ม ทำไมคนว่างงานกลับมากขึ้น?"
    ],
    image: "assets/alma/monkey-net.jpg",
    alt: "ลิงตัวหนึ่งพยายามช่วยเพื่อนแก้แห แต่ยิ่งดึงก็ยิ่งพันกันจนติดแหทั้งคู่",
    caption: "ลิงตั้งใจช่วยเพื่อนแก้แห แล้วเกิดอะไรขึ้นกับทั้งคู่?",
    prompt: "เลือกหนึ่งพาดหัว ลองเล่าว่าคนแก้ปัญหาหวังอะไร แล้วผลที่เกิดขึ้นต่างจากที่หวังอย่างไร",
    bridge: "ความพยายามแก้ปัญหาอาจส่งผลย้อนกลับมาทำให้ปัญหาเดิมหนักขึ้น ลองใช้ CLD ตามดูว่าผลนั้นย้อนกลับมาทางไหน",
    source: "ดัดแปลงพาดหัวเพื่ออภิปรายจาก Stroh & Paul (2025) หน้า 6",
    credit: "การ์ตูน สวนสัตว์การเมือง · ผู้จัดการออนไลน์ · 25 เม.ย. 2562",
    url: "https://mgronline.com/pjkkuan/detail/9620000040150"
  };

  // 48 SLIDES (180 Minutes — 5 Acts)
  // =========================================================================
  const SLIDES = [
    // ---------- ACT I: Bridge from ST1 & Anatomy (20 min · Slides 1–7) ----------
    {
      id: "s01-cover",
      act: "act1",
      layout: "cover",
      maxSteps: 3,
      accent: "mix",
      durationMin: 2,
      kicker: "RACM 303 · COMMUNITY MEDICINE I · AY 2569",
      title: "System Archetypes",
      titleTh: "ถอดรหัสแม่แบบพลวัตของระบบสุขภาพ\nจากเรื่องเล่าภาคสนามสู่โครงสร้างและจุดคานงัด",
      desc: "เริ่มจากวงจรความเครียดและการรับมือ ฝึกอ่านลูกศรทีละเส้น แล้วเลือกเหตุการณ์จากภาคสนามมาลองจับคู่กับ 11 แม่แบบของระบบ",
      meta: [
        { k: "วันและเวลา", v: "อังคาร 22 ธ.ค. 2569 · 13.00–16.30 น. (3 ชม.)" },
        { k: "สถานที่ / ผู้เรียน", v: "ห้อง 2C2-03 · นศพ.ปี 3 (169 คน)" },
        { k: "ผู้สอน", v: "อ. นพ.ณัฐวุฒิ เอี่ยงธนรัตน์ (เวชศาสตร์ชุมชน)" },
        { k: "รหัสคาบเรียน", v: "ST2 · Synthesis from Dynamic Complexity" }
      ],
      notes: {
        timing: "0:00 – 0:02 (2 นาที)",
        keyMessage: "ยินดีต้อนรับกลับจาก 9 พื้นที่ภาคสนาม — วันนี้เราจะเปลี่ยน 'เรื่องเล่าที่แก้ไม่หาย' ให้กลายเป็น 'แผนผังโครงสร้างและจุดคานงัดระดับ Form 3A'",
        script: "สวัสดีนักศึกษาแพทย์ปี 3 ครับ เราจะทบทวนวิธีอ่านตัวแปรกับลูกศรจาก ST1 แล้วใช้เรื่องที่ได้ยินตอนไปภาคสนามฝึกตั้งคำถาม คาบนี้ดัดแปลงแนวทางจาก Systems Archetype Basics: From Story to Structure ของ Kim และ Anderson (1998) ให้เข้ากับระบบสุขภาพไทยครับ",
        prompt: "ให้แต่ละกลุ่มเตรียมโน้ต/ปัญหาที่เจอซ้ำๆ จากพื้นที่ภาคสนามไว้อย่างน้อย 1 เรื่อง เดี๋ยวเราจะเอามาผ่าด้วยแม่แบบกันสดๆ",
        transition: OPENING.prompt + " " + OPENING.bridge + " ลองวาดวงจรแรกจากความเครียดหลังจบเวรกันครับ"
      }
    },
    {
      id: "s02-cld-basics",
      act: "act1",
      layout: "cldBasics",
      accent: "b",
      durationMin: 4,
      kicker: "CLD BASICS · CAUSAL LOOP DIAGRAM",
      title: "พื้นฐาน CLD · เมื่อเครียดจากงาน เรารับมืออย่างไร?",
      subtitle: "แผนภาพวงจรเหตุและผล (Causal Loop Diagram) แสดงว่าเมื่อสิ่งหนึ่งเปลี่ยนไป จะส่งผลต่อสิ่งอื่นและย้อนกลับมาที่จุดเริ่มต้นได้อย่างไร",
      lessons: [
        {
          tag: "ตัวแปรแรก", title: "อะไรเพิ่มหรือลดได้?",
          body: "หลังจบเวร ลองให้คะแนนความเครียดจากงาน 0–10 คะแนนนี้อาจเปลี่ยนไปในแต่ละวัน เราจึงใช้ “ระดับความเครียดจากงาน” เป็นตัวแปร",
          tip: "ตั้งชื่อด้วยคำนามที่เป็นกลาง เก็บคำว่า “เพิ่มขึ้น” หรือ “ลดลง” ไว้อธิบายความสัมพันธ์"
        },
        {
          tag: "ตัวแปรที่สอง", title: "เมื่อเครียด เราทำอะไรบ้าง?",
          body: "บางคนพักสั้น ๆ หรือคุยกับเพื่อนร่วมทีม ลองนับจำนวนครั้งที่ใช้วิธีเหล่านี้ในแต่ละสัปดาห์",
          tip: "ลูกศรเส้นแรกควรเริ่มจากตัวแปรใดและชี้ไปที่ตัวแปรใด เพราะอะไร?"
        },
        {
          tag: "เปิดลูกศรเส้นแรก", title: "เมื่อเครียดมากขึ้น เราจะรับมือบ่อยขึ้นหรือน้อยลง?",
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
          body: "ตามหัวลูกศรเส้นล่างกลับไปที่ความเครียด ลองเทียบสองวันที่ภาระงานเท่ากัน แต่เราพักหรือคุยกับเพื่อนต่างกัน",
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
          body: "ชื่อนี้สื่อว่าการรับมือช่วยให้ความเครียดที่เพิ่มขึ้นกลับลดลง ลองอ่านตามลูกศรตามเข็มนาฬิกาให้ครบหนึ่งรอบ",
          tip: "ชื่อที่กลุ่มตั้งเน้นอะไรต่างจากตัวอย่างนี้? ถ้าเราใช้เวลาหลังเลิกเวรอีกแบบ ผลจะยังเหมือนเดิมไหม?"
        },
        {
          tag: "เปลี่ยนตัวแปร", title: "ถ้าเรากลับมาคิดเรื่องงานซ้ำ ๆ ล่ะ?",
          body: "คงระดับความเครียดจากงานไว้เป็นตัวแปรแรก แล้วเปลี่ยนตัวแปรที่สองเป็นเวลาที่ใช้คิดวนเรื่องงานหลังเลิกเวร",
          tip: "ถ้าอยากวัดการคิดวน เราจะนับอะไรและนับในช่วงเวลาไหน?"
        },
        {
          tag: "เปิดลูกศรเส้นแรก", title: "ความเครียดส่งผลต่อเวลาที่คิดวนอย่างไร?",
          body: "มองจากความเครียดทางซ้ายไปยังเวลาที่คิดวนทางขวา เทียบสองวันที่มีเวลาหลังเลิกเวรเท่ากัน",
          tip: "ถ้าวันนี้เครียดกว่าปกติ คิดว่าจะใช้เวลาคิดวนมากขึ้นหรือน้อยลง?"
        },
        {
          tag: "เปิดเครื่องหมาย", title: "+ ยิ่งเครียด ยิ่งใช้เวลาคิดวน",
          body: "ในตัวอย่างนี้ เมื่อเครียดมากขึ้น เราใช้เวลาคิดเรื่องงานซ้ำมากขึ้น ทั้งสองตัวแปรจึงเปลี่ยนไปทางเดียวกัน",
          tip: "เวลาที่คิดวนจะย้อนกลับมาส่งผลต่อความเครียดได้อย่างไร?"
        },
        {
          tag: "เปิดลูกศรย้อนกลับ", title: "คิดวนนานขึ้นแล้วเครียดมากขึ้นหรือน้อยลง?",
          body: "ตามลูกศรเส้นล่างกลับมาที่ความเครียด ลองเทียบกับคนที่เลิกคิดเรื่องงานได้เร็วกว่า โดยให้ภาระงานเท่ากัน",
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
          body: "ชื่อวงเล่าว่าความเครียดกับการคิดวนเสริมกันอย่างไร ลองเทียบกับวง B ที่การรับมือช่วยลดความเครียด",
          tip: "สองวงนี้หมุนตามเข็มเหมือนกัน แต่ผลย้อนกลับต่างกัน หากวาดวงเดิมให้หมุนทวนเข็ม ชนิดของวงจะเปลี่ยนไหม?"
        }
      ],
      notes: {
        timing: "0:02 – 0:06 (4 นาที)",
        keyMessage: "เริ่มจากตัวแปรสองตัว อ่านเหตุไปหาผลทีละเส้น แล้วจึงนับเครื่องหมายลบในวง",
        script: "ให้ผู้เรียนลองตั้งชื่อตัวแปร คลิกครั้งแรกเพื่อวาดลูกศร ให้กลุ่มทายทิศทางของผล แล้วคลิกอีกครั้งเพื่อเปิดเครื่องหมาย เมื่อปิดวงให้กลุ่มทาย R/B ก่อนคลิกเปิดชนิดของวง จากนั้นให้ลองตั้งชื่อวงก่อนคลิกเปิดชื่อตัวอย่าง เปรียบเทียบการรับมือกับการคิดวนเรื่องงาน",
        prompt: "ถ้าวาดวงเดิมให้หมุนทวนเข็ม ชนิดวงจะเปลี่ยนไหม? ลูกศรวงกลมบอกทางเดิน ส่วนจำนวนเครื่องหมายลบบอก R/B ลองตั้งชื่อวงให้สื่อถึงพฤติกรรมที่เกิดซ้ำ",
        transition: "ต่อไปชมเรื่องของ Alma ถึง 02:20 ลองสังเกตว่าผลอะไรเกิดขึ้นทันที และผลอะไรอาจย้อนกลับมาภายหลัง"
      }
    },
    {
      id: "s03-roadmap",
      act: "act1",
      layout: "roadmap",
      accent: "b",
      durationMin: 2,
      kicker: "SESSION BLUEPRINT · 180 MINUTES",
      title: "แผนการเดินทาง 3 ชั่วโมง: จากเรื่องเล่าภาคสนามสู่ข้อเสนอ Form 3A",
      subtitle: "แบ่งเวลาเรียน-ลงมือทำแบบลงจังหวะ เพื่อให้ทุกกลุ่มได้ทั้ง 'เลนส์ทฤษฎี' และ 'ร่าง CLD ของอำเภอตนเอง' กลับไป",
      segments: [
        { min: "0:00–0:20", name: "Act I · ปูฐาน", sub: "พื้นฐาน CLD (+/−) · ทบทวน ST1 · แผนที่ 11 แม่แบบ", tone: "" },
        { min: "0:20–1:05", name: "Act II · ขีดจำกัด & ทางลัด", sub: "7 แม่แบบ · จำลองกับดักขีดความสามารถ · เคสไตไทย · Ex. A", tone: "is-r" },
        { min: "1:05–1:20", name: "พัก 15 นาที", sub: "ดื่มน้ำ · ทวนเรื่องเล่าภาคสนามของกลุ่ม", tone: "is-brk" },
        { min: "1:20–1:55", name: "Act III · แข่งขัน & ร่วมใช้", sub: "4 แม่แบบ + Ostrom + Quiz 6 เคส + Ex. B", tone: "is-v" },
        { min: "1:55–2:50", name: "Act IV · คานงัด & Lab", sub: "Meadows · 7 ขั้น · Ex. C ภาคสนาม (25น.) · Peer & Pitch", tone: "is-e" },
        { min: "2:50–3:00", name: "Act V · สรุป", sub: "ข้อจำกัด · 5 แก่น · Exit Ticket & SRN 2", tone: "is-d" }
      ],
      cards: [
        { tone: "is-b", k: "LEARNING OUTCOME 1", h: "วินิจฉัยเรื่องเล่าสู่โครงสร้าง", p: "แปลงอาการปัญหาในคลินิกและอำเภอภาคสนามเป็นกราฟ BOT และ CLD พร้อมระบุแม่แบบได้ครบ 11 รูปแบบ" },
        { tone: "is-r", k: "LEARNING OUTCOME 2", h: "มองเห็นผลข้างเคียงล่วงหน้า", p: "คาดการณ์ผลที่ล่าช้า (Delay) และแม่แบบถัดไปที่อาจตามมา ก่อนติดกับดักขีดความสามารถเสื่อมถอยหรือแก้ปัญหาแบบลิงแก้แห" },
        { tone: "is-e", k: "FORM 3A ALIGNMENT · 40 คะแนน", h: "ตอบเกณฑ์นำเสนอ 29 ธ.ค. 69", p: "เชื่อมตรงเกณฑ์ข้อ 2 (คิดวิเคราะห์และสังเคราะห์ 20 คะแนน) และข้อ 3 (ปรับกระบวนทัศน์ / Paradigm 20 คะแนน)" }
      ],
      notes: {
        timing: "0:06 – 0:08 (2 นาที)",
        keyMessage: "วันนี้ไม่ออกสอบข้อเขียน แต่คือเครื่องมือหลักที่จะยกระดับคะแนน Form 3A (40 คะแนน) และ SRN 2 ของกลุ่มคุณ",
        script: "เราแบ่ง 180 นาทีออกเป็น 5 ช่วงชัดๆ มีพัก 15 นาทีตรงกลาง และมีช่วง Lab ให้ลงมือเขียน CLD ของอำเภอจริงถึง 50 นาทีใน Act IV จบคาบนี้ทุกกลุ่มจะมีโครงร่างภาพเดียวจบสำหรับสไลด์ Form 3A วันอังคารหน้าครับ",
        prompt: "ดาวน์โหลดใบสรุป (Summary PDF) และใบงาน (Worksheet PDF) ได้ที่เมนู 'ดาวน์โหลด' มุมขวาบนครับ",
        transition: "เริ่มจากทบทวนสะพานเชื่อมจาก ST1 กันครับ"
      }
    },
    {
      id: "s04-st1-bridge",
      act: "act1",
      layout: "svgFull",
      accent: "b",
      durationMin: 3,
      kicker: "BRIDGE FROM ST1 (25 NOV 2569) · ICEBERG MODEL",
      title: "ต่อยอดจาก ST1: เราไม่ได้แก้เหตุการณ์โดดๆ แต่เปลี่ยนโครงสร้างใต้ผิวน้ำ",
      subtitle: "บทบาทของ System Archetypes คือ 'ภาษากลาง' ที่เชื่อมกราฟแนวโน้ม (BOT) เข้ากับแผนผังเหตุปัจจัย (CLD) และกรอบความคิด",
      svgKind: "icebergBridge",
      callout: `ใน ST1 เราเล่นเกม <em>Warped Juggle</em> แล้วเห็นแม่แบบ ${titleCell(TERMS.limitsToGrowth)} และ ${titleCell(TERMS.growthUnderinvestment)} วันนี้จะลองใช้ทั้ง 11 แม่แบบกับระบบสุขภาพไทย`,
      notes: {
        timing: "0:08 – 0:11 (3 นาที)",
        keyMessage: "ST1 ให้ 'แว่นสายตา' — ST2 ให้ 'แคตตาล็อกโรคเชิงโครงสร้าง' 11 แม่แบบเพื่อวินิจฉัยระบบ",
        script: "จำภูเขาน้ำแข็งจาก ST1 ได้ไหมครับ? ถ้าได้ยินว่าคนไข้ล้นห้องฉุกเฉินเมื่อวาน จะถามอะไรต่อเพื่อรู้ว่าเป็นเหตุการณ์ครั้งเดียวหรือเกิดซ้ำ? ลองขยายช่วงเวลา วาดสิ่งที่เปลี่ยนไปบนกราฟ BOT แล้วมองหาโครงสร้างที่อาจอธิบายรูปกราฟนั้นได้",
        prompt: "ยกมือหน่อยครับ: มีใครยังจำได้ไหมว่าทีมเราในเกม Warped Juggle ติดกับดักสมมติฐานอะไร?",
        transition: "จากวงจรง่าย ๆ ลองดูว่าโครงสร้างแบบไหนเกิดซ้ำในหลายพื้นที่บ้าง"
      }
    },
    {
      id: "s05-what-are-archetypes",
      act: "act1",
      layout: "twoCol",
      accent: "b",
      durationMin: 4,
      kicker: "CONCEPT DEFINITION · KIM & ANDERSON (1998) · SENGE (1990)",
      title: "System Archetypes คืออะไร และเปรียบได้กับ 'กลุ่มอาการโรค' ของระบบอย่างไร?",
      subtitle: "ในทางคลินิก แพทย์ไม่ท่องอาการคนไข้ 10,000 รายแยกกัน แต่รู้จัก 'Syndrome' — ในทางระบบสุขภาพ เราใช้ Archetypes ในแบบเดียวกัน",
      left: {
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
      right: {
        tone: "is-v",
        k: "WOLSTENHOLME (2003) · CORE INSIGHT",
        h: "ความลับของทุกแม่แบบ: วงจรข้ามเส้นแบ่ง",
        p: "ทุกแม่แบบประกอบด้วย <strong>2 วงจรขึ้นไปที่ขัดแย้งกันข้ามขอบเขตองค์กร (System Boundary)</strong> — ผู้สั่งการมักเห็นแค่วงจรผลลัพธ์ที่ตั้งใจ (Intended Consequence) แต่ <strong>ผลที่ไม่ตั้งใจ (Unintended Consequence)</strong> ไปโผล่อีกแผนกหรืออีก 2 ปีข้างหน้า!",
        items: [
          "เช่น <strong>ผู้บริหารเห็น:</strong> จำนวนเคสที่ปิดจบเร็ว ↑",
          "<strong>แต่ไม่เห็น (หลังขอบเขต):</strong> ความเหนื่อยล้า / เชื้อดื้อยา / ค่าใช้จ่าย รพ.สต. พุ่ง ↑",
          "<em>“System archetypes help us make time and boundaries explicit.”</em>"
        ]
      },
      notes: {
        timing: "0:11 – 0:15 (4 นาที)",
        keyMessage: "เทียบ Archetype กับ Clinical Syndrome — ทำให้นักศึกษาแพทย์เข้าใจทันทีใน 10 วินาที",
        script: "นึกภาพตอนขึ้นวอร์ดครับ เวลาเห็นคนไข้บวม ไข้ ปัสสาวะเป็นฟอง เราไม่นั่งท่องทุกตัวแปรใหม่หมด เรานึกถึง 'Nephrotic Syndrome' แล้วรู้ทันทีว่าต้องตรวจอะไรต่อ System Archetype ก็คือ 'Syndrome ของระบบองค์กรและระบบสุขภาพ' ครับ แถม Wolstenholme (2003) สรุปคมมากว่าทุกแม่แบบซ่อน Unintended Consequence ไว้ 'หลังเส้นแบ่ง' กับ 'หลังเวลาล่าช้า'",
        prompt: "ชวนคิดว่าในระบบสุขภาพไทย 'เส้นแบ่ง' ที่ทำให้คนหนึ่งไม่เห็นผลกระทบของอีกคน เช่น เส้นแบ่งระหว่าง สธ. กับ อบจ. หรือ ER กับ OPD",
        transition: "มาดูแผนที่รวมทั้ง 11 แม่แบบที่จัดเป็น 3 ครอบครัวให้จำได้โดยไม่ต้องท่องครับ"
      }
    },
    {
      id: "s06-atlas-11",
      act: "act1",
      layout: "cards3",
      accent: "mix",
      durationMin: 3,
      kicker: "MASTER TAXONOMY · 3 FAMILIES · 11 ARCHETYPES",
      title: "แผนที่ 11 แม่แบบใน 3 ครอบครัว",
      subtitle: "อ่านชื่อไทยก่อน แล้วลองนึกถึงเรื่องที่เคยพบในพื้นที่ แต่ละครอบครัวมีพฤติกรรมร่วมกันอย่างไร?",
      cards: [
        {
          tone: "is-b",
          k: `ครอบครัว A · ${TERMS.A.theme}`,
          h: TERMS.A.title,
          items: [
            `1. ${titleCell(TERMS.limitsToGrowth)}`,
            `2. ${titleCell(TERMS.growthUnderinvestment)}`,
            `3. ${titleCell(TERMS.attractivenessPrinciple)}`
          ],
          foot: TERMS.A.micro
        },
        {
          tone: "is-r",
          k: `ครอบครัว B · ${TERMS.B.theme}`,
          h: TERMS.B.title,
          items: [
            `4. ${titleCell(TERMS.fixesThatFail)}`,
            `5. ${titleCell(TERMS.shiftingTheBurden)}`,
            `6. ${titleCell(TERMS.erodingGoals)}`,
            `7. ${titleCell(TERMS.capabilityTrap)}`
          ],
          foot: TERMS.B.micro
        },
        {
          tone: "is-v",
          k: `ครอบครัว C · ${TERMS.C.theme}`,
          h: TERMS.C.title,
          items: [
            `8. ${titleCell(TERMS.escalation)}`,
            `9. ${titleCell(TERMS.successToSuccessful)}`,
            `10. ${titleCell(TERMS.tragedyOfCommons)}`,
            `11. ${titleCell(TERMS.accidentalAdversaries)}`
          ],
          foot: TERMS.C.micro
        }
      ],
      callout: "<strong>ชวนคิด</strong> · ลองจับธีมเรื่องเล่า ไล่ลูกศร แล้วหาวง R/B และช่วงที่เห็นผลช้า เรื่องเดียวอาจมีหลายแม่แบบร่วมกัน",
      notes: {
        timing: "0:15 – 0:18 (3 นาที)",
        keyMessage: "เห็นแผนที่ภาพรวม 3 ครอบครัวก่อนจะเดินดูทีละแม่แบบ (3 + 4 + 4 = 11 แม่แบบ!)",
        script: "แบบฝึกหัดของ Kim และ Anderson ใช้แม่แบบหลัก 8 แบบ ส่วน ST2 เพิ่ม Attractiveness Principle, Capability Trap และ Accidental Adversaries รวมเป็น 11 แบบ เราจัดเป็น 3 กลุ่มเพื่อให้ลองเปรียบเทียบเรื่องที่ดูคล้ายกัน เก็บข้อสันนิษฐานไว้ก่อนแล้วตรวจด้วยเรื่องเล่าและกราฟครับ การจัดกลุ่มนี้เทียบเคียงกับ Underachievement, Out-of-Control, Relative Control และ Relative Achievement ของ Wolstenholme",
        prompt: "เดี๋ยวเราจะเรียนตระกูล A+B ใน Act II แล้วพัก 15 นาที จากนั้นลุยตระกูล C ใน Act III",
        transition: "ก่อนเริ่มแม่แบบแรก ลองเลือกป้ายเหตุการณ์ภาคสนาม แล้วคุยกัน 2 นาทีครับ"
      }
    },
    {
      id: "s07-warmup",
      act: "act1",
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
        timing: "0:18 – 0:20 (2 นาที)",
        keyMessage: "เริ่มด้วยเรื่องที่พบซ้ำ แยกสิ่งที่เห็นออกจากคำอธิบายที่ยังต้องทดสอบ",
        script: "ให้แต่ละคู่เลือกป้ายเดียว ผลัดกันเล่าว่าใครเจออะไร ทีมทำอะไรไปแล้ว และเกิดอะไรตามมา ให้ผู้ฟังทวนเรื่องหนึ่งประโยคแล้วถามว่าเข้าใจตรงกันไหม ถ้ายังไม่มีประสบการณ์ตรงให้ใช้เรื่องบนป้ายได้ครับ",
        prompt: "ให้สองคู่แชร์สั้น ๆ คู่ละ 20 วินาที ประโยคไหนเป็นสิ่งที่สังเกตได้ ประโยคไหนเป็นข้อสันนิษฐาน?",
        transition: "เก็บเรื่องกับข้อสันนิษฐานนี้ไว้กลับมาทดลองในกิจกรรมภาคสนามครับ"
      }
    },

    // ---------- ACT II: Family A & B Core Archetypes (45 min · Slides 8–22) ----------
    {
      id: "s08-act2-div",
      act: "act2",
      layout: "divider",
      accent: "r",
      durationMin: 1,
      divNum: "ACT II",
      title: "ขีดจำกัด ทางลัด และกับดักขีดความสามารถ",
      sub: "ทำไมความพยายามที่เต็มไปด้วยความหวังดีและการเร่งงานเฉพาะหน้า จึงมักพาระบบถอยหลังลงกว่าเดิมในระยะยาว?",
      chips: [
        { txt: `1. ${TERMS.limitsToGrowth.title}`, tone: "is-b" },
        { txt: `2. ${TERMS.growthUnderinvestment.title}`, tone: "is-b" },
        { txt: `3. ${TERMS.attractivenessPrinciple.title}`, tone: "is-v" },
        { txt: `4. ${TERMS.fixesThatFail.title}`, tone: "is-r" },
        { txt: `5. ${TERMS.shiftingTheBurden.title}`, tone: "is-r" },
        { txt: `6. ${TERMS.erodingGoals.title}`, tone: "is-d" },
        { txt: `7. ${TERMS.capabilityTrap.title}`, tone: "is-r" }
      ],
      notes: {
        timing: "0:20 – 0:21 (1 นาที)",
        keyMessage: "เปิดฉาก Act II (45 นาที): 7 แม่แบบที่เจอบ่อยที่สุดในคลินิกและโรงพยาบาลชุมชน",
        script: "เริ่มทีละเรื่อง ให้ผู้เรียนเล่าจุดเปลี่ยนและลองร่างกราฟตามเวลาก่อนเปิดกราฟตัวอย่าง ชวนตั้งชื่อตัวแปร แล้วตามลูกศรทีละเส้นจนกลับมาจุดเริ่ม ให้กลุ่มเสนอชื่อแม่แบบพร้อมหลักฐานก่อนเฉลย",
        prompt: "ถ้าตัวแปรต้นเพิ่ม โดยอย่างอื่นคงเดิม ตัวแปรปลายจะสูงขึ้นหรือต่ำกว่าที่ควรเป็น? เห็นผลทันทีไหม?",
        transition: "เริ่มจากเรื่องคลินิกเบาหวานที่เปิดเพิ่มวันเสาร์ครับ"
      }
    },
    {
      id: "s09-arch1-limits",
      act: "act2",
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
        timing: "0:21 – 0:24 (3 นาที)",
        keyMessage: "จำง่ายๆ: ไม่มีการเติบโตแบบ Exponential ใดๆ ที่ไม่มีวันชนเพดาน — จุดคานงัดอยู่ที่วงจร B ไม่ใช่ R",
        script: "แรงขับความสำเร็จ (R1) เร่งตัวจนไปชนข้อจำกัดบางอย่าง (B1) ทำให้ยิ่งออกแรงเท่าเดิม ผลตอบแทนกลับชะลอหรือหยุดโต ให้เล่าจุดเปลี่ยนก่อนเปิดกราฟ ถ้าคนพอใจมากขึ้น จะบอกต่อและกลับมาใช้บริการอย่างไร? เมื่อคนมาเพิ่ม เวลาแพทย์ต่อคนเปลี่ยนอย่างไร? ไล่ลูกศรกลับถึงความพึงพอใจ แล้วดูว่าวงใดอธิบายกราฟช่วงแรกและช่วงหลังได้",
        prompt: "จะดูข้อมูลอะไรเพื่อแยกว่าคนอยากมาน้อยลง หรืออยากมาแต่ไม่มีคิว? ถ้าเพิ่มห้องตรวจอย่างเดียวจะช่วยไหม?",
        transition: "คราวนี้ลองนั่งในที่ประชุมที่กำลังพิจารณาคำขอเพิ่มคนครับ"
      }
    },
    {
      id: "s10-arch2-gui",
      act: "act2",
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
        timing: "0:24 – 0:28 (4 นาที)",
        keyMessage: "อันตรายที่สุดของแม่แบบนี้คือการลดมาตรฐาน → ทำให้ 'ความรู้สึกจำเป็นต้องลงทุน' หายไป!",
        script: "ต่อยอดจาก Limits to Success: เมื่อผลงานตกเพราะกำลังคน/ระบบไม่พอ หากยอมลดมาตรฐาน (B3) แทนลงทุนเพิ่ม (B2) จะติดหล่มถาวร ให้เทียบสองเส้นทางจากช่องว่างเดียวกัน ถ้ายึดเกณฑ์เดิม ความจำเป็นที่ทีมมองเห็นจะนำไปสู่การขอคนอย่างไร? ใส่ || ระหว่างอนุมัติกับเริ่มงานจริง ถ้าผ่อนเกณฑ์แทน คำขอจะเปลี่ยนไปอย่างไร? เดินวงกลับไปหาเวลารอของคนไข้",
        prompt: "ถ้ารอจนยอดคนไข้ลดแล้วจึงพิจารณางบ เราอาจตีความตัวเลขผิดอย่างไร? ตัวชี้วัดใดจะเตือนให้ลงทุนได้ทัน?",
        transition: "ลองฟังเหตุผลของคนไข้ที่เลือกโรงพยาบาลดูบ้างครับ"
      }
    },
    {
      id: "s11-arch3-attractiveness",
      act: "act2",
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
        timing: "0:28 – 0:31 (3 นาที)",
        keyMessage: "คำคมจาก Goodman & Kim (1992): 'Trying to be all things to all people' คือกับดัก — ต้องเลือก Trade-off อย่างมีสติ",
        script: "ไม่มีระบบหรือโรงพยาบาลใดเป็น 'ทุกสิ่งที่ดีที่สุดสำหรับทุกคน' ได้พร้อมกัน — ยิ่งไล่แก้ทีละข้อจำกัด ยิ่งดึงดูดคนจนล้นอีกด้าน! ให้กลุ่มตั้งชื่อตัวแปรแทนคำว่า ‘สะดวก’ และ ‘คุณภาพดี’ ถ้ารอสั้นลงจะมีคนมาเพิ่มเท่าไร? เมื่อคนมาเพิ่ม เวลาต่อรายกับคิวนัดเปลี่ยนอย่างไร? ลองตามแต่ละเส้นกลับไปยังการตัดสินใจมาใช้บริการ แล้วดูว่าข้อใดเริ่มมีผลก่อน",
        prompt: "หากต้องรักษาคุณภาพการตรวจไว้ จะเสนอให้เครือข่ายช่วยงานใด และจะรู้ได้อย่างไรว่าผู้ป่วยยังเข้าถึงบริการ?",
        transition: "ลองเปลี่ยนมุมมองมาอยู่ในห้องตรวจช่วงที่คิวแน่นครับ"
      }
    },
    {
      id: "s12-arch4-fixes",
      act: "act2",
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
        timing: "0:31 – 0:35 (4 นาที)",
        keyMessage: "หัวใจคือ Delay || : ตอนจ่าย Fix เรารู้สึกเป็นฮีโร่ แต่ตอนผลข้างเคียงมาถึง มักเปลี่ยนทีมผู้รับผิดชอบไปแล้ว!",
        script: "วิธีแก้เฉพาะหน้า (B1) กดอาการได้เร็ว แต่สร้างผลข้างเคียงที่ล่าช้า (R1) ให้ปัญหาเดิมกลับมาหนักกว่าเดิม ชวนเติมประโยค ‘เมื่อ ___ มากขึ้น ทีมจึง ___ ตอนแรก ___ แต่ต่อมา ___’ ถามว่าเส้นไหนมีผลทันทีและเส้นไหนต้องใส่ || ย้ำว่ายาปฏิชีวนะไม่รักษาหวัดจากไวรัส ผลระยะสั้นที่ทีมคาดคือเวลาตรวจที่ลดลง ส่วนความเชื่อมโยงกับภาระงานภายหลังยังต้องตรวจสอบ",
        prompt: "ต้องดูข้อมูลการใช้ยา การดื้อยา และภาระงานอะไรบ้าง? มีเหตุอื่นที่ทำให้เคสหนักเพิ่มขึ้นในสองปีนี้ไหม?",
        transition: "ต่อไปลองดูว่าทีมใช้เวลาอย่างไรเมื่อห้องฉุกเฉินเต็มครับ"
      }
    },
    {
      id: "s13-arch5-shifting",
      act: "act2",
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
        timing: "0:35 – 0:39 (4 นาที)",
        keyMessage: "Shifting the Burden เพิ่ม 'ทางแก้ต้นเหตุ (B2)' เข้ามาจาก Fixes That Fail — ความเสียหายคือ B2 ฝ่อลง!",
        script: "เมื่อมีทั้งทางแก้ปลายเหตุ (B1 · เร็ว) และทางแก้ต้นเหตุ (B2 · ช้า) การพึ่ง B1 จะทำให้ศักยภาพของ B2 เสื่อมถอย (R1 = Addiction!) เริ่มจากความแออัด ถ้าเปิดเตียงเพิ่มคืนนี้อะไรจะเปลี่ยนก่อน? ถ้าติดตามโรคเรื้อรังสม่ำเสมอจะใช้เวลานานเท่าไรจึงเห็นผล? ตามเวลาที่ถูกดึงไปขึ้นเวรจนกลับมาถึงจำนวนคนที่ต้องมา ER แล้วตรวจว่าจังหวะสอดคล้องกับกราฟไหม",
        prompt: "ถ้าจะค่อย ๆ ลดเวรเสริม ต้องฟื้นงานชุมชนส่วนไหนก่อน และดูข้อมูลใดเพื่อให้มั่นใจว่าผู้ป่วยยังปลอดภัย?",
        transition: "ลองใช้คำถามเดียวกันกับการดูแลผู้ป่วยและการตัดสินใจระดับนโยบายครับ"
      }
    },
    {
      id: "s14-shifting-deep",
      act: "act2",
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
        timing: "0:39 – 0:42 (3 นาที)",
        keyMessage: "เชื่อมโครงสร้าง Shifting the Burden กับทั้งคลินิก (NCD) และงานวิจัยระบบสุขภาพไทย (Leerapan et al., 2021)",
        script: "แม่แบบนี้เป็นแม่แบบที่แพทย์ต้องระวังมากที่สุดในชีวิตครับ เราไม่ได้ต่อต้านยา (B1) หรือการสร้างโรงพยาบาล แต่ต้องไม่หลงลืม B2 และไม่ปล่อยให้ B1 กลายเป็นสิ่งเสพติดที่ทำลายศักยภาพการดูแลตนเองของผู้ป่วยและชุมชน",
        prompt: "เชื่อมกับกรณีศึกษาภาคสนาม 'กุดหว้า' หรืออำเภอของตัวเองที่มีผู้ป่วย NCD กินยาครบแต่เค็ม/หวานไม่ลด!",
        transition: "ลองไปที่หน้าห้องยา แล้วเทียบสิ่งที่คนไข้เจอกับสิ่งที่รายงานบอกเราครับ"
      }
    },
    {
      id: "s15-arch6-drifting",
      act: "act2",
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
        timing: "0:42 – 0:45 (3 นาที)",
        keyMessage: "เทียบกบต้ม: เป้าหมายไม่ได้พังในวันเดียว แต่มันไหลลงช้าๆ ทีละนิดจนทุกคนชิน",
        script: "เมื่อเกิดช่องว่างระหว่าง 'เป้าหมาย' กับ 'ความเป็นจริง' ระบบเลือกปิดช่องว่างด้วยวิธีที่ง่ายกว่า: เลื่อนเป้าหมายลงมาหาความจริง! ให้กลุ่มอธิบายได้ทั้งกรณีที่รอจริงสั้นลงและกรณีที่เกณฑ์ผ่อนลง ก่อนเปิดตัวเลข 30 → 60 → 90 นาที ยิ่งยอมให้รอนาน มาตรฐานยิ่งต่ำ ถ้าใช้ ‘ความเข้มงวดของมาตรฐาน’ ในแผนภาพ ให้ตรวจทิศทางอีกครั้ง แล้วตามแรงกดดันให้ปรับปรุงงานเมื่อช่องว่างแคบลง",
        prompt: "ถ้าจะใช้เกณฑ์เดียวกันเปรียบเทียบย้อนหลัง ควรเริ่มจับเวลาตั้งแต่เมื่อไร และใครควรร่วมตัดสินใจ?",
        transition: "ลองแยกเรื่องของเกณฑ์ออกจากสองกรณีก่อนหน้าด้วยคำถามสั้น ๆ ครับ"
      }
    },
    {
      id: "s16-compare-3",
      act: "act2",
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
        timing: "0:45 – 0:48 (3 นาที)",
        keyMessage: "ตารางนี้คือโพยช่วยวินิจฉัยชั้นเยี่ยมสำหรับตอนทำ Lab และสอบอภิปราย Form 3A",
        script: "อาจารย์มักโดนถามว่า 'ER ล้นนี่เป็น Fixes That Fail หรือ Shifting the Burden?' คำตอบคือ ขึ้นอยู่กับ 'คำถาม' ที่เราต้องการตอบครับ ถ้าเน้นผลข้างเคียงโดยตรง (เช่น สร้างถนนเพิ่ม → รถติดหนักขึ้น) ใช้ Fixes That Fail แต่ถ้ามีทางเลือก 'ต้นเหตุ' ชัดเจน (ปฐมภูมิ vs เตียง ER) Shifting the Burden จะเห็นจุดคานงัดชัดกว่าครับ",
        prompt: "เก็บตารางนี้ไว้ในใบสรุป PDF เปิดเทียบตอนทำ Exercise A และ B ได้เลยครับ",
        transition: "ถ้าวันนี้มีงานค้างเต็มโต๊ะ ทีมจะจัดเวลาสัปดาห์นี้อย่างไร? ลองดูกรณีถัดไปครับ"
      }
    },
    {
      id: "s17-arch7-captrap",
      act: "act2",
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
        timing: "0:48 – 0:52 (4 นาที)",
        keyMessage: "Capability Trap อธิบายได้ชัดเจนที่สุดว่าทำไมทีมที่ขยันสุดๆ ถึง Burnout และงานแย่ลง!",
        script: "เมื่อผลงานตก ทีมมักเลือก 'เร่งงาน/ตัดขั้นตอน' (B1) ที่ได้ผลไว โดยไปกินเวลาพัฒนา/เรียนรู้ (B2) ทำให้ขีดความสามารถระบบดิ่งลงเรื่อยๆ (R1) ให้ระบุงานที่เสร็จวันนี้กับทักษะที่ต้องสะสมหลายเดือน ถ้าเวลาทบทวนน้อยลง ความผิดพลาดที่เกิดซ้ำและงานที่ต้องแก้จะเปลี่ยนอย่างไร? ทำเครื่องหมาย || แล้วตามลูกศรกลับไปหาการตัดสินใจเพิ่มโอที เทียบกับกราฟทั้งสองเส้น",
        prompt: "ถ้าคืนเวลาทบทวนแล้วงานค้างเพิ่มช่วงแรก จะดูข้อมูลอะไรบ้างก่อนตัดสินใจว่าจะทำต่อ?",
        transition: "ลองดูว่าหัวหน้าทีมจะตีความผลงานช่วงแรกอย่างไรครับ"
      }
    },
    {
      id: "s18-captrap-attribution",
      act: "act2",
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
        timing: "0:52 – 0:55 (3 นาที)",
        keyMessage: "คำว่า 'Self-Confirming Attribution Error' จาก Repenning & Sterman (2002) คือจุดเชื่อมชั้นยอดระหว่าง Mental Models กับ CLD",
        script: "ประโยคหัวสไลด์นี้คือชื่อเปเปอร์เลยครับ: 'Nobody Ever Gets Credit for Fixing Problems That Never Happened' ในโรงพยาบาลก็จริงมาก คนดับไฟได้เหรียญ คนป้องกันไฟไหม้เงียบๆ ไม่มีใครเห็น! ถ้าเข้าใจกลไก Attribution Error เราจะเลิกโทษบุคลากรหน้างาน แล้วหันมาคุ้มครอง 'เวลาเรียนรู้' ของระบบครับ",
        prompt: "สไลด์ถัดไปเราจะลองกด Simulator ดู 'หุบเขา Worse-Before-Better' ให้เห็นด้วยตาตัวเองสดๆ!",
        transition: "เปิด Interactive Capability Trap Mini-Simulator กันเลยครับ"
      }
    },
    {
      id: "s19-captrap-sim",
      act: "act2",
      layout: "simulator",
      accent: "e",
      durationMin: 4,
      kicker: "INTERACTIVE DYNAMIC SIMULATOR · LIVE IN ROOM 2C2-03",
      title: "ทดลองปรับเวลาทำงานและเวลาพัฒนาระบบตลอด 60 เดือน",
      subtitle: "จำลองกับดักขีดความสามารถเสื่อมถอย (Capability Trap) — สังเกต 'หุบเขาแย่ลงก่อนดีขึ้น' เมื่อเพิ่มเวลาปรับปรุงระบบและความล่าช้า (Delay)",
      notes: {
        timing: "0:55 – 0:59 (4 นาที)",
        keyMessage: "ให้ตัวเลขและกราฟเคลื่อนไหวพิสูจน์ว่า 'เร่งงาน 100%' ทำให้ผลงานพังจริง และ 'Protected Work Smarter' ต้องผ่านหุบเขาก่อนพุ่ง!",
        script: "ลองกดปุ่มที่ 1 'Fire-Fighting เท่านั้น' ก่อนครับ — สังเกตเส้น Performance พุ่งขึ้นตอนเดือน 1–6 แต่ Capability ค่อยๆ กัดกร่อนจนตกต่ำถาวร! จากนั้นลองกดปุ่มที่ 3 'Protected Work Smarter' — สังเกตเดือน 2–10 ผลงานแอบตกนิดหนึ่ง (Worse-before-better!) แล้วพุ่งทะลุ 115%! สุดท้ายลองลาก Slider ความล่าช้า (Delay) ไปสูงสุดดูว่าทำไมหลาย รพ. ถอดใจกลางทาง",
        prompt: "ถามนักศึกษา: 'ถ้าคุณเป็น ผอ.รพ. ตอนเดือนที่ 6 ที่คิวแอบยาวขึ้น คุณจะทนเสียงบ่นเพื่อข้ามหุบเขาไปเดือนที่ 24 ได้ไหม?'",
        transition: "จาก Simulator ไปดูงานวิจัยจริงในนโยบายระบบสุขภาพไทยปี 2025 กันครับ!"
      }
    },
    {
      id: "s20-thailand-krt",
      act: "act2",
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
        timing: "0:59 – 1:02 (3 นาที)",
        keyMessage: "นี่คืองานวิจัยระดับ BMC Medicine ของไทยที่พิสูจน์ว่า CLD + System Archetypes ช่วยวิเคราะห์นโยบายสาธารณะจริงที่ซับซ้อนและอ่อนไหวทางการเมืองได้!",
        script: "ไม่ต้องเชื่อแค่นิทานฝรั่งนะครับ งานวิจัยของ Botwright, Yot Teerawattananon และคณะ (2025) ใช้ System Archetypes แบบเดียวกับที่เราเรียนวันนี้เลย ผ่าตัดนโยบายล้างไตปี 2565 ของไทย พบครบทั้ง Out-of-Control, Drifting Goals (ผ่อนปรน QA) และ Underinvestment (ละเลย PD) — น่าทึ่งตรงที่ไม่มีใครมีเจตนาร้ายเลย แต่โครงสร้างระบบและระบบจ่ายเงินดันให้ผลลัพธ์ตรงข้ามกับเป้าหมาย!",
        prompt: "ชี้ลิงก์ DOI ในหน้าสุดท้ายสำหรับคนที่สนใจนำไปอ้างอิงในรายงาน Form 3A",
        transition: "ก่อนพัก ลองจับคู่แล้วเติมประโยคจากเรื่องของโรงพยาบาลใน Exercise A ครับ"
      }
    },
    {
      id: "s21-ex-a",
      act: "act2",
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
        timing: "1:02 – 1:05 (3 นาที)",
        keyMessage: "เปลี่ยนเรื่องเป็นประโยคสั้น เลือกตัวแปร แล้วตามผลกลับมาหาปัญหาตั้งต้น",
        script: "ให้เวลา 2 นาทีเติม A1 กับเพื่อน ถ้าคำตอบคือ ‘ลดรายจ่าย’ ลองเปลี่ยนเป็น ‘รายจ่าย’ แล้วร่างเส้นที่ทีมหวังเทียบกับที่อาจเกิดจริง ใน 1 นาทีสุดท้ายให้ชี้ + หรือ − ใกล้หัวลูกศรและ || ตรงผลที่มาช้า แล้วทวนว่าทำไมช่องว่างงบประมาณจึงเปลี่ยนอีกครั้ง",
        prompt: "A1 ค่าใช้จ่ายส่วนไหนอาจย้อนกลับมา และเมื่อไร? A2 ถ้าพึ่งโรงพยาบาลบ่อยขึ้น ครอบครัวยังมีโอกาสพัฒนาวิธีดูแลที่บ้านแค่ไหน? แยกการวิเคราะห์ระบบออกจากคำแนะนำรักษาผู้ป่วยรายบุคคล",
        transition: "เก่งมากครับ! พัก 15 นาทีตรงเวลา เดี๋ยวกลับมาลุยตระกูล C และ Exercise B กัน!"
      }
    },
    {
      id: "s22-break",
      act: "act2",
      layout: "break",
      accent: "d",
      durationMin: 15,
      kicker: "INTERMISSION · 15 MINUTES",
      title: "พักเบรก 15 นาที — เติมพลังก่อนเข้าสู่ตระกูล C และ Lab ภาคสนาม",
      subtitle: "กลับมาเวลา 14.20 น. · ระหว่างพักลองนึกถึง 'อีก 1 เรื่องเล่าจากอำเภอภาคสนาม' ที่เกี่ยวกับการแย่งงบ/ทรัพยากรร่วม หรือความขัดแย้งระหว่างทีม!",
      timerPresetSec: 900,
      notes: {
        timing: "1:05 – 1:20 (15 นาที)",
        keyMessage: "พักจริง 15 นาที — เปิดตัวนับถอยหลังทิ้งไว้บนจอโปรเจกเตอร์ให้ทั้งห้องเห็นตรงกัน",
        script: "พักผ่อน เข้าห้องน้ำ ดื่มน้ำครับ กลับมาพร้อมกันเวลา 14.20 น. เราจะเริ่ม Act III ด้วยตระกูล C (Escalation, Success to the Successful, Tragedy of the Commons, Accidental Adversaries) แล้วต่อด้วย Quiz 6 เคส และ Exercise B/C",
        prompt: "กดปุ่ม Start บนนาฬิกาได้เลยครับ",
        transition: "เมื่อครบเวลา เปิด Act III ที่สไลด์ 23 ครับ"
      }
    },

    // ---------- ACT III: Family C + Quiz + Exercise B (35 min · Slides 23–30) ----------
    {
      id: "s23-act3-div",
      act: "act3",
      layout: "divider",
      accent: "vio",
      durationMin: 1,
      divNum: "ACT III",
      title: "เมื่อ 'ทุกคนทำดีที่สุดในมุมของตน' แต่ระบบกลับพังร่วมกัน",
      sub: "ตระกูล C: แม่แบบที่เกิดจากปฏิสัมพันธ์ระหว่าง 2 ฝ่ายขึ้นไป — การแข่งขัน การจัดสรรแบบ Zero-Sum และทรัพยากรส่วนรวม",
      chips: [
        { txt: `8. ${TERMS.escalation.title}`, tone: "is-r" },
        { txt: `9. ${TERMS.successToSuccessful.title}`, tone: "is-d" },
        { txt: `10. ${TERMS.tragedyOfCommons.title}`, tone: "is-b" },
        { txt: "Ostrom Polycentric Exit", tone: "is-e" },
        { txt: `11. ${TERMS.accidentalAdversaries.title}`, tone: "is-v" }
      ],
      notes: {
        timing: "1:20 – 1:21 (1 นาที)",
        keyMessage: "ยกระดับจาก 'คนเดียว/ทีมเดียวติดกับดัก' → 'หลายทีมฉุดกันลงเหวทั้งๆ ที่หวังดี'",
        script: "รอบนี้ให้แบ่งเป็นสองฝ่าย ผลัดกันเล่าเหตุผลที่ตัดสินใจแบบนั้น แล้วให้เพื่อนอีกกลุ่มทวนว่าผลที่มาถึงตนคืออะไร ลองวาดแนวโน้มของทั้งสองฝ่ายบนช่วงเวลาเดียวกัน ก่อนตามลูกศรที่เชื่อมกันครับ",
        prompt: "อะไรคือสิ่งที่แต่ละฝ่ายตั้งใจให้เกิด และอีกฝ่ายรับรู้สิ่งเดียวกันอย่างไร?",
        transition: "เริ่มจากโรงพยาบาลสองแห่งที่อยู่ใกล้กันครับ"
      }
    },
    {
      id: "s24-arch8-escalation",
      act: "act3",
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
        timing: "1:21 – 1:24 (3 นาที)",
        keyMessage: "ทุกฝ่ายรู้สึกว่าตนเอง 'เป็นฝ่ายรับ' — ไม่มีใครมองเห็นวงจร R1 รูปเลขแปดตรงกลาง!",
        script: "แต่ละฝ่ายมองว่าตัวเองแค่ 'ป้องกันตัว' (B1, B2) แต่เมื่อเชื่อมเข้าด้วยกัน กลับกลายเป็นเลขแปดเสริมแรง (R1 — Arms Race!) ให้แต่ละฝ่ายบอกว่าใช้เกณฑ์อะไรตัดสินว่าตัวเองตามหลัง ถ้าเราลงทุนเพิ่ม ความรู้สึกเสียเปรียบของเรากับของอีกฝ่ายเปลี่ยนไปทางใด? ต่อสองมุมมองเข้าด้วยกันแล้วเดินตามเหตุการณ์หนึ่งรอบเพื่ออธิบายกราฟ",
        prompt: "ถ้าทั้งสองแห่งหันมาดูเวลารอตรวจของผู้ป่วยทั้งอำเภอ การซื้อเครื่องครั้งถัดไปจะเปลี่ยนไหม?",
        transition: "คราวนี้ให้ทั้งสองหน่วยบริการมาอยู่ในที่ประชุมจัดสรรงบเดียวกันครับ"
      }
    },
    {
      id: "s25-arch9-success",
      act: "act3",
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
        timing: "1:24 – 1:27 (3 นาที)",
        keyMessage: "Matthew Effect ในระบบสุขภาพ: ใช้แยกความเหลื่อมล้ำเชิงโครงสร้างออกจาก 'ความสามารถที่แท้จริง' ได้เฉียบคม!",
        script: "เมื่อทรัพยากรรวมมีจำกัด (Zero-Sum) การให้รางวัลตามผลงานในอดีตจะทำให้ผู้ชนะ (A) โตเร่ง และผู้แพ้ (B) ยิ่งฝ่อลงจนเหมือน 'ขี้แพ้จริง' ลองเพิ่มส่วนแบ่งงบให้ รพ.ศูนย์ โดยคงงบรวมไว้ ถามว่าอีกหน่วยจะเหลือเท่าไร แล้วตามผลของงบต่อกำลังคน ผลงาน และส่วนแบ่งรอบถัดไปทั้งสองฝั่ง เทียบกับกราฟที่วาดไว้ ระบุด้วยว่ากติกาจัดสรรนี้เป็นสมมติฐานของกรณีศึกษา",
        prompt: "ถ้ากันงบพื้นฐานให้แต่ละพื้นที่ตามความจำเป็นก่อนเทียบผลงาน กราฟปีถัดไปอาจเปลี่ยนตรงไหน?",
        transition: "ต่อไปลองดูการตัดสินใจในห้องตรวจหลายแห่งที่เกี่ยวข้องกันโดยไม่มีการแบ่งงบครับ"
      }
    },
    {
      id: "s26-arch10-commons",
      act: "act3",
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
        timing: "1:27 – 1:31 (4 นาที)",
        keyMessage: "คำศัพท์สำคัญ: 'Private benefit vs Socialized cost' — ผลได้เป็นของฉัน ต้นทุนถูกหารให้ทุกคน!",
        script: "แต่ละฝ่ายได้ประโยชน์เต็มๆ จากการใช้ทรัพยากรร่วม (R1, R2) แต่ผลเสียถูกเฉลี่ยและล่าช้า (B1, B2) → จุดจบคือล่มสลายด้วยกันทั้งระบบ ให้เล่าจากคลินิกเดียวก่อน แล้วรวมปริมาณใช้ยาทุกแห่ง สิ่งที่ทุกคนต้องการรักษาไว้คืออะไร? ลองตามผลที่อาจล่าช้าจากการใช้ยารวมไปยังความไวของเชื้อและโอกาสรักษาได้ผลของแต่ละคลินิก ถามว่ายังมีปัจจัยใดที่ต้องตรวจสอบก่อนสรุปเหตุ",
        prompt: "ถ้าคลินิกหนึ่งลดการใช้ยาที่ไม่จำเป็นเพียงแห่งเดียวจะเห็นผลไหม? ข้อมูลหรือข้อตกลงใดควรใช้ร่วมกัน?",
        transition: "ลองดูว่าผู้ใช้ทรัพยากรร่วมกันจะออกแบบกติกาได้อย่างไรครับ"
      }
    },
    {
      id: "s27-ostrom-exit",
      act: "act3",
      layout: "svgFull",
      accent: "e",
      durationMin: 3,
      kicker: "BEYOND HARDIN · ELINOR OSTROM (1990) · NOBEL PRIZE IN ECONOMICS",
      title: "ทางออกจากโศกนาฏกรรมทรัพยากรร่วม: ไม่ใช่แค่ 'แปรรูป' หรือ 'สั่งการจากบนลงล่าง'",
      subtitle: "Elinor Ostrom (1990) พิสูจน์ว่าชุมชนที่เชื่อมโยงกันสามารถ 'ร่วมกำกับพหุศูนย์' (Polycentric Governance) ได้อย่างยั่งยืน — เชื่อมตรงกับ DHS และ กปท.!",
      svgKind: "ostromCommons",
      callout: "<strong>เชื่อมสู่ระบบสุขภาพอำเภอไทย (DHS / กปท.):</strong> เมื่อ อปท., รพช., รพ.สต., อสม. และชุมชนร่วมกันเห็นข้อมูลจริง (เช่น รายจ่าย UC รายปี หรือจุดเสี่ยงอุบัติเหตุในตำบล) และร่วมออกแบบกติกาเอง จะลดพฤติกรรมเบียดเบียนทรัพยากรได้ดีกว่าคำสั่งส่วนกลางเพียงอย่างเดียว",
      notes: {
        timing: "1:31 – 1:34 (3 นาที)",
        keyMessage: "เพิ่มมิติความถ่อมตนทางวิชาการ: Hardin (1968) มองโลกแง่ร้ายไปนิด Ostrom (1990) ให้ทางออกที่ปฏิบัติได้จริงในชุมชนไทย!",
        script: "นี่คือเหตุผลที่วิชาเวชศาสตร์ชุมชนเน้นการทำงานกับชุมชนและกองทุนหลักประกันสุขภาพระดับท้องถิ่น (กปท.) ครับ Ostrom ศึกษาชลประทาน ป่าชุมชน และประมงทั่วโลก แล้วสรุปหลักการร่วมกำกับ: ขอบเขตชัดเจน กติกาเข้ากับบริบท มีส่วนร่วมตั้งกติกา ตรวจสอบได้จริง และมีบทลงโทษจากเบาไปหนัก",
        prompt: "ใครเคยลงพื้นที่แล้วเห็น 'กองทุนชุมชน' หรือ 'กปท.' ช่วยดูแล Commons ได้ดี ลองจดไว้ใส่ Form 3A นะครับ",
        transition: "ลองดูอีกกรณีหนึ่งในโรงพยาบาล ตั้งแต่ทีมฉุกเฉินขอส่งคนไข้ไปจนถึงตอนที่วอร์ดรับผู้ป่วยครับ"
      }
    },
    {
      id: "s28-arch11-adversaries",
      act: "act3",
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
        timing: "1:34 – 1:38 (4 นาที)",
        keyMessage: "สำคัญมากสำหรับหมอจบใหม่: ปัญหา ER vs Ward หรือ รพช. vs รพ.สต. แทบทั้งหมดไม่ใช่เพราะนิสัยไม่ดี แต่เป็น Accidental Adversaries!",
        script: "สองฝ่ายที่ช่วยกันทำผลงาน (R1) แต่ต่างคนต่างใช้วิธีแก้เฉพาะหน้าในกรอบของตน (B1, B2) จนเผลอทำลายอีกฝ่าย (วงนอกมี − 4 เส้น จึงเป็น R2) เริ่มจากตอนที่การส่งต่อคล่อง ทั้งสองฝ่ายช่วยกันอย่างไร? จากนั้นให้แต่ละทีมเล่าผลที่ตั้งใจกับงานที่อีกทีมต้องทำเพิ่ม ต่อเส้นข้ามทีม แล้วเดินย้อนกลับถึงคิว ER ตรวจว่ากราฟอธิบายช่วงที่ความร่วมมือเปลี่ยนไปได้ไหม",
        prompt: "ถ้าตกลงข้อมูลขั้นต่ำที่จำเป็นต่อการส่งต่ออย่างปลอดภัยร่วมกัน จะวัดผลต่อทั้งสองทีมและคนไข้อย่างไร?",
        transition: "ครบทั้ง 11 เรื่องแล้ว ลองทบทวนว่าคำถามข้อไหนช่วยแยกเรื่องที่ดูคล้ายกันได้ครับ"
      }
    },
    {
      id: "s29-at-a-glance",
      act: "act3",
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
        timing: "1:38 – 1:41 (3 นาที)",
        keyMessage: "ตารางนี้คือหน้าสรุปสำคัญที่สุดในใบสรุปผู้เรียน (Summary Handout PDF) เก็บไว้ใช้ได้ตลอดชีวิตการเป็นแพทย์!",
        script: "ไม่ต้องจำทั้งหมดวันนี้ครับ ให้พกหน้านี้ไว้เวลาลงวอร์ดหรือไปคุยกับ ผอ.รพช. ทันทีที่ได้ยิน 'ประโยคในคอลัมน์ที่ 3' ให้สมองกระตุกเอะใจว่า 'อ๋อ นี่เสียงของแม่แบบตัวนี้นี่เอง!'",
        prompt: "ตอนนี้ลองมาทดสอบสัญชาตญาณหมอระบบสุขภาพกันใน Diagnostic Quiz 6 เคสเลยครับ!",
        transition: "เปิด Quiz โต้ตอบหน้าจอ (Cases 1–6) กันครับ"
      }
    },
    {
      id: "s30-quiz-hub",
      act: "act3",
      layout: "quiz",
      accent: "b",
      durationMin: 8,
      kicker: "INTERACTIVE DIAGNOSTIC LAB · 6 CLINICAL & THAI HEALTH CASES",
      title: "Diagnostic Quiz: วินิจฉัยแม่แบบจาก 6 กรณีศึกษาคลินิกและระบบสุขภาพไทย",
      subtitle: "ยกมือโหวตทั้งห้องก่อนกดเลือกตัวเลือก (A/B/C/D) — สังเกตเหตุผลและวงจรหลังเฉลย",
      notes: {
        timing: "1:41 – 1:49 (8 นาที)",
        keyMessage: "ให้นักศึกษาอภิปรายสั้นๆ ก่อนเฉลยทุกข้อ เพื่อฝึกให้เห็น 'ทำไมตัวเลือกหลอกจึงไม่ตรงเท่าตัวเลือกจริง'",
        script: "เราจะลองทำสดด้วยกันสัก 4–6 ข้อครับ กติกาคืออ่านเคส 20 วินาที แล้วชู 1-2-3-4 นิ้วพร้อมกันทั้งห้อง 2C2-03 เลย! จากนั้นค่อยกดคลิกเฉลยและอ่านวงจรเหตุปัจจัยร่วมกัน (ข้อที่เหลือกลับไปทบทวนเองที่บ้านในโหมด Quiz ได้เลยครับ)",
        prompt: "อาจารย์ที่เปิดพอร์ทัลฝั่ง Faculty จะเห็นลิ้นชัก Facilitator Debrief Hints แยกต่างหากด้านขวา",
        transition: "พอวินิจฉัยแม่แบบเดี่ยวๆ แม่นแล้ว ไปเจอของจริงที่ซับซ้อนขึ้นใน Exercise B (Section 11 Style) กันครับ!"
      }
    },

    // ---------- ACT IV: Leverage Points + Ex B & C Lab (70 min · Slides 31–44) ----------
    {
      id: "s31-ex-b",
      act: "act3",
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
        timing: "1:49 – 1:55 (6 นาที)",
        keyMessage: "เริ่มจากสมมติฐานชั่วคราว แล้วเปิดโอกาสให้เรื่องเล่า กราฟ และวงจรเปลี่ยนคำอธิบายของเรา",
        script: "นาทีแรกให้แต่ละคู่สรุปเรื่องและเดาว่าอะไรทำให้เกิดซ้ำ สองนาทีถัดมาร่างตัวแปร กราฟ และวงจร จากนั้นใช้สองนาทีเทียบอีกคำอธิบาย คาดผลถ้าทำต่อ และเสนอสิ่งที่จะเปลี่ยน ชวนแชร์ในนาทีสุดท้าย แล้วทำอีกสองเรื่องต่อในใบงาน",
        prompt: "ถ้าคลินิกยอมรับความผิดพลาดมากขึ้นเรื่อย ๆ จะเห็นอะไรเปลี่ยนก่อน? ถ้าทีมยังใช้เกณฑ์เดิม เราจะอธิบายด้วยวิธีใดได้อีก?",
        transition: "เอาล่ะครับ เข้าสู่ Act IV หัวใจของการเปลี่ยนแปลง: Leverage Points และการลงมือสังเคราะห์ข้อมูลภาคสนามของจริง!"
      }
    },
    {
      id: "s32-act4-div",
      act: "act4",
      layout: "divider",
      accent: "e",
      durationMin: 1,
      divNum: "ACT IV",
      title: "จาก 'วินิจฉัยโครงสร้าง' สู่ 'จุดคานงัด' และปฏิบัติการภาคสนาม",
      sub: "เปลี่ยนข้อมูลจาก 9 อำเภอให้กลายเป็น 1 CLD + 1 แม่แบบ + 1 ข้อเสนอจุดคานงัดที่เฉียบคมสำหรับ Form 3A",
      chips: [
        { txt: "Meadows' 12 Leverage Points", tone: "is-e" },
        { txt: "ST2 · 7 ขั้นจากเรื่องสู่โครงสร้าง", tone: "is-b" },
        { txt: "Exercise C: 9 Districts (25 min)", tone: "is-d" },
        { txt: "Peer Critique & Lightning Pitch", tone: "is-v" }
      ],
      notes: {
        timing: "1:55 – 1:56 (1 นาที)",
        keyMessage: "เปิดฉาก Act IV (55 นาที + 10 นาทีสรุป = 65 นาที): ช่วงที่สำคัญที่สุดสำหรับผลงานของกลุ่มทั้ง 9 พื้นที่!",
        script: "รู้ชื่อแม่แบบอย่างเดียวไม่พอ ถ้าหมอวินิจฉัยโรคเก่งแต่สั่งยาผิดระดับ ช่วงนี้เราจะเอากรอบจุดคานงัด 12 ระดับของ Donella Meadows มาประกบกับแม่แบบ แล้วลงมือวาดของจริงจากพื้นที่ภาคสนามกันครับ!",
        prompt: "",
        transition: "มาดูภูเขาน้ำแข็งคู่กับจุดคานงัด 12 ระดับของ Meadows (1999) กันครับ"
      }
    },
    {
      id: "s33-meadows-lp",
      act: "act4",
      layout: "svgFull",
      accent: "e",
      durationMin: 4,
      kicker: "DONELLA MEADOWS (1999) · 12 LEVERAGE POINTS × 4 ICEBERG TIERS",
      title: "ยิ่งลงลึกใต้ผิวน้ำ ยิ่งเปลี่ยนได้มากด้วยแรงที่น้อยลง (และยิ่งต้านทานสูงขึ้น!)",
      subtitle: "ข้อเสนอส่วนใหญ่ของนักศึกษามักติดอยู่แค่ระดับ 12 (เพิ่มงบ/เพิ่มคน/เพิ่ม KPI) — ลองขยับลงมาที่ระดับ 6–2",
      svgKind: "icebergLeverage",
      notes: {
        timing: "1:56 – 2:00 (4 นาที)",
        keyMessage: "จุดคานงัดไม่ใช่เรื่อง 'ยากง่าย' อย่างเดียว แต่ต้องดูระดับผลกระทบ: Parameters (12) ง่ายแต่แผ่ว, Rules/Goals/Paradigm (5–2) แรงแต่ต้องใช้ความร่วมมือ",
        script: "Donella Meadows นักคิดระบบผู้ยิ่งใหญ่จัดลำดับ 12 จุดแทรกแซงจาก 'อ่อนสุด' (#12 ตัวเลข/งบประมาณ/จำนวนเตียง) ไปสู่ 'ทรงพลังสุด' (#3 เป้าหมายระบบ, #2 กระบวนทัศน์/Paradigm!) — นี่แหละครับเหตุผลที่ Form 3A ให้คะแนนข้อ 'ปรับเปลี่ยนกระบวนทัศน์ (Paradigm)' ถึง 20 คะแนน!",
        prompt: "ลองเช็กข้อเสนอของกลุ่มตัวเองตอนนี้: ยังเป็นแค่ 'ขอเพิ่มแพทย์/เพิ่มงบ' อยู่ไหม?",
        transition: "จับคู่ทุกแม่แบบกับ 'กับดักคานงัดต่ำ' vs 'ทางออกคานงัดสูง' ในหน้าเดียวครับ"
      }
    },
    {
      id: "s34-arch-to-lp",
      act: "act4",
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
        timing: "2:00 – 2:03 (3 นาที)",
        keyMessage: "เกณฑ์ตรวจข้อเสนอของตัวเองง่ายๆ: ถ้าข้อเสนอเราเปลี่ยนแค่ 'จำนวนเงิน/คน' โดยไม่แตะกติกา/ข้อมูล/เป้าหมาย แปลว่ายังตื้นไป!",
        script: "ตารางนี้คือเครื่องมืออัพเกรดสไลด์สุดท้ายของ Form 3A จากคะแนน 12/20 ให้ทะลุ 19/20 ครับ สังเกตคอลัมน์ขวา มันไม่ได้แปลว่า 'ไม่ต้องของบ' แต่ให้ของบไปพร้อมกับ 'การเปลี่ยนกติกา การไหลของข้อมูล หรือเป้าหมายร่วม'",
        prompt: "เก็บสไลด์นี้ไว้เทียบกับคำแนะนำของกลุ่มตนเองตอนช่วง Studio Sprint ครับ",
        transition: "ลองใช้คำถาม 7 ขั้นที่เราดัดแปลงสำหรับ ST2 เพื่อหาจุดคานงัดจากเรื่องจริงในพื้นที่ครับ"
      }
    },
    {
      id: "s35-7step-protocol",
      act: "act4",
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
        timing: "2:03 – 2:06 (3 นาที)",
        keyMessage: "แยกสิ่งที่สังเกตได้จากสิ่งที่เราคิดว่าเป็นสาเหตุ แล้วทดสอบคำอธิบายกับกราฟและคนหน้างาน",
        script: "ST2 เรียบเรียงคำถามจากบทที่ 10–11 ให้เป็น 7 ขั้นสำหรับภาคสนาม เริ่มจากเรื่องสั้นและข้อสันนิษฐาน เลือกตัวแปรแล้ววาดกราฟ ถามทีละลูกศรว่าเมื่ออย่างอื่นคงเดิม ตัวปลายจะสูงหรือต่ำกว่าที่ควรเป็น? ช้าแค่ไหน? พอปิดวงให้เล่าเรื่องตามภาพอีกครั้ง ตรงไหนขัดกับกราฟให้ย้อนกลับไปตรวจ",
        prompt: "มีแม่แบบอื่นที่อธิบายเรื่องเดียวกันได้ไหม? ถ้าเส้นทางที่เราคาดกำลังจะเกิด ใครจะสังเกตเห็นอะไรเป็นอย่างแรก?",
        transition: "มาดูตัวอย่างการสังเคราะห์ครบวงจร 1 อำเภอจำลองกันก่อนลงมือจริงครับ"
      }
    },
    {
      id: "s36-worked-example",
      act: "act4",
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
        timing: "2:06 – 2:09 (3 นาที)",
        keyMessage: "ใช้เรื่องเดียวทดสอบแม่แบบมากกว่าหนึ่งแบบ แล้วหาข้อมูลที่จะแยกคำอธิบายเหล่านั้น",
        script: "ลองทวนเรื่องจากชั่วโมงเยี่ยมบ้านผ่านอาการกำเริบของคนไข้ไปถึงจำนวนคนที่มา ER ผลช่วงใดน่าจะช้าที่สุด? ถ้าอธิบายว่าเร่งงานจนทีมพัฒนาวิธีดูแลได้น้อยลง ต้องเพิ่มตัวแปรอะไร และต้องถามใครเพื่อยืนยัน? ตรวจว่าข้อเสนอแต่ละระยะจะขยับลูกศรเส้นไหน",
        prompt: "ถ้าคืนเวลาเยี่ยมบ้านแล้ว ER ยังแน่นอยู่ ควรรอนานแค่ไหน และจะดูอะไรอีกก่อนทบทวนสมมติฐาน?",
        transition: "ก่อนแจกเวลาทำ Lab 25 นาที ขอเช็ก 5 ข้อผิดพลาดยอดฮิตที่ควรหลีกเลี่ยงครับ"
      }
    },
    {
      id: "s37-cld-mistakes",
      act: "act4",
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
        timing: "2:09 – 2:11 (2 นาที)",
        keyMessage: "เกณฑ์สั้นๆ ที่ทีมจะได้ใช้ตรวจงานเพื่อนใน Peer Critique ด้วย!",
        script: "อาจารย์สรุป 5 จุดพลาดที่เห็นบ่อยที่สุดตลอดหลายรุ่นไว้ให้ตรงนี้ครับ โดยเฉพาะการเขียนตัวแปรแบบกริยา/มีทิศทางในตัว และการไม่ปิดวงจร ถ้าทำครบ 5 ข้อนี้ แผนผังจะเฉียบคมระดับตีพิมพ์เลยครับ",
        prompt: "พร้อมแล้ว! แยกวงตาม 9 พื้นที่ภาคสนาม เข้าสู่ Exercise C (Studio Sprint 25 นาที)!",
        transition: "เปิดนาฬิกาจับเวลา 25 นาทีครับ!"
      }
    },
    {
      id: "s38-ex-c-sprint",
      act: "act4",
      layout: "sprint",
      accent: "e",
      durationMin: 25,
      kicker: "EXERCISE C · LIVE GROUP STUDIO SPRINT (25 MIN) · 9 FIELDWORK SITES",
      title: "Exercise C · ระบบในพื้นที่ของเราทำให้ปัญหาเดิมเกิดซ้ำได้อย่างไร?",
      subtitle: "แต่ละกลุ่มจาก 9 พื้นที่เลือกหนึ่งเรื่องจริงที่เล่าได้โดยไม่ระบุตัวบุคคล ทำ 7 ขั้นในใบงานส่วนที่ 3 หรือบนกระดาษชาร์ตหรือแท็บเล็ต",
      sites: ["1. กุฉินารายณ์", "2. ด่านซ้าย", "3. ตะกั่วป่า", "4. ท่าวังผา", "5. เพชรบูรณ์ 1", "6. เพชรบูรณ์ 2", "7. อุบลรัตน์", "8. ท่าสองยาง", "9. อุ้มผาง"],
      tasks: [
        "<strong>นาที 0–5</strong> เล่าเรื่อง ตั้งสมมติฐาน เลือกและตั้งชื่อตัวแปรลงกล่อง",
        "<strong>นาที 5–15</strong> ร่าง BOT แล้วเดินตาม CLD (+/−, ||, R/B) เทียบจุดเปลี่ยนบนกราฟ",
        "<strong>นาที 15–20</strong> เทียบแม่แบบกับคำอธิบายอื่น ถ้าทำต่อ อะไรอาจเกิดขึ้น?",
        "<strong>นาที 20–25</strong> เลือกจุดคานงัดของ Meadows วางแผนสั้น กลาง ยาว ใครจะติดตามผล?"
      ],
      timerPresetSec: 1500,
      notes: {
        timing: "2:11 – 2:36 (25 นาที)",
        keyMessage: "ให้ทุกกลุ่มมีทั้งคำอธิบายที่ทดสอบได้และวิธีตรวจสอบร่วมกับคนในพื้นที่",
        script: "จับเวลา 25 นาทีครับ กลุ่มใหญ่อาจแบ่งเป็นกลุ่มย่อย เล่าเรื่องเดียวกันจากมุมผู้ป่วย ทีมหน้างาน และผู้จัดบริการ ลองตั้งชื่อตัวแปรให้แต่ละฝ่ายเข้าใจตรงกัน แล้วเทียบกราฟและเหตุผลของลูกศร เมื่อเห็นต่างกันให้จดว่าต้องใช้ข้อมูลอะไรตัดสิน",
        prompt: "ถ้าเอาลูกศรนี้ออก เรายังอธิบายกราฟได้ไหม? ผลที่ตามมาเกินขอบเขตของทีมใด? อยากให้ใครในพื้นที่ช่วยทวนเรื่องนี้?",
        transition: "ครบ 25 นาทีแล้ว สลับงานให้กลุ่มข้างๆ เป็น 'Archetype Doctor' ตรวจให้กัน 7 นาทีครับ!"
      }
    },
    {
      id: "s39-peer-critique",
      act: "act4",
      layout: "checklistTimer",
      accent: "vio",
      durationMin: 7,
      kicker: "PEER CRITIQUE · 'ARCHETYPE DOCTOR' (7 MIN)",
      title: "เพื่อนอีกกลุ่มอ่านแผนภาพแล้วเล่าเรื่องเดียวกันได้ไหม?",
      subtitle: "จับคู่ข้ามกลุ่ม 1↔2, 3↔4, 5↔6, 7→8→9→7 ใช้เวลาอ่าน 3 นาที สะท้อนกลับ 2 นาที และแก้ภาพ 2 นาที",
      checks: [
        "<strong>1. เรื่องกับกราฟ</strong> จุดเปลี่ยนสำคัญเกิดเมื่อไร? วงจรไหนอธิบายจุดนั้นได้?",
        "<strong>2. ตัวแปร</strong> คำในกล่องเพิ่มหรือลดได้ไหม? คนในพื้นที่จะเรียกสิ่งเดียวกันว่าอะไร?",
        "<strong>3. ลูกศร</strong> +/− ถูกทิศไหม? ใส่ || ตรงไหน? จำนวน − ในวงสอดคล้องกับ R/B ไหม?",
        "<strong>4. คำอธิบาย</strong> มีแม่แบบอื่นที่อธิบายได้ไหม? แต่ละแบบคาดว่าจะเกิดอะไรต่อ?",
        "<strong>5. จุดคานงัด</strong> ถ้าเปลี่ยนกติกา ข้อมูล หรือเป้าหมาย กราฟเส้นใดจะเริ่มเปลี่ยนก่อน?"
      ],
      timerPresetSec: 420,
      notes: {
        timing: "2:36 – 2:43 (7 นาที)",
        keyMessage: "Peer feedback ทำให้ทุกกลุ่มได้ตรวจสอบ Parity และ Logic ก่อนขึ้นพูดจริง!",
        script: "ส่งเรื่อง กราฟ และแผนภาพให้เพื่อน ลองปิดชื่อแม่แบบไว้ ให้ผู้อ่านเล่าเรื่องตามลูกศรเองก่อน แล้วเทียบว่าเข้าใจตรงกับเจ้าของภาพตรงไหน ขอให้เสนอหนึ่งเส้นที่อยากทดสอบเพิ่ม และให้เจ้าของภาพลองปรับตามเหตุผลที่ได้รับ",
        prompt: "คู่กลุ่มที่ 7–8–9 วนสามเส้า 7→8, 8→9, 9→7 ครับ",
        transition: "เชิญ 3 กลุ่มอาสา/สุ่มขึ้น Lightning Share กลุ่มละ 2 นาทีครับ!"
      }
    },
    {
      id: "s40-gallery-pitch",
      act: "act4",
      layout: "checklistTimer",
      accent: "b",
      durationMin: 7,
      kicker: "LIGHTNING SHARE · 3 GROUPS × 2 MIN + FEEDBACK",
      title: "แชร์สายฟ้าแลบ: 1 ปัญหา · 1 แม่แบบ · 1 จุดคานงัด (ใน 90–120 วินาที!)",
      subtitle: "ซ้อมจังหวะพูดแบบกระชับสำหรับเวทีนำเสนอ Form 3A วันที่ 29 ธ.ค. 69 — ใช้สูตรเล่า 4 ประโยค",
      checks: [
        "<strong>ประโยค 1 (Story &amp; BOT · 20 วิ):</strong> “ในอำเภอ... อาการปัญหาที่เกิดซ้ำตลอดคือ... (ชี้กราฟ BOT)”",
        "<strong>ประโยค 2 (Structure · 40 วิ):</strong> “เราพบแม่แบบ... เพราะวงจร ___ ผลักดัน... แต่เกิดผลข้างเคียงล่าช้าที่...”",
        "<strong>ประโยค 3 (Mental Model · 20 วิ):</strong> “กรอบความคิดเดิมที่ล็อกปัญหานี้ไว้คือ...”",
        "<strong>ประโยค 4 (High-Leverage · 30 วิ):</strong> “จึงเสนอจุดคานงัดระดับ ___ (Meadows) ด้วยการเปลี่ยน...”"
      ],
      timerPresetSec: 120,
      notes: {
        timing: "2:43 – 2:50 (7 นาที)",
        keyMessage: "ซ้อมเล่า CLD ให้จบใน 2 นาที — ถ้าพูดเกิน 2 นาที แปลว่าสไลด์ Form 3A จะกินเวลาส่วนอื่นจนล้น!",
        script: "สุ่มหรือขออาสา 3 กลุ่ม (เช่น 1 พื้นที่ภาคอีสาน, 1 ภาคเหนือ/ชายแดน, 1 ภาคใต้) ขึ้นเล่าด้วยโครง 4 ประโยคนี้ครับ อาจารย์กดจับเวลากลุ่มละ 2 นาทีเป๊ะ แล้วสะท้อนกลับเร็วๆ 20 วินาที!",
        prompt: "ชื่นชมจุดที่กลุ่มเชื่อม 'ข้อมูลภาคสนาม → แม่แบบ → Paradigm' ได้จริง และชี้ 1 จุดที่ทำให้คมขึ้นได้อีก",
        transition: "ไปดูวิธีเอาภาพนี้ไปใส่ในสไลด์ Form 3A 10 นาทีสัปดาห์หน้าอย่างสวยงาม!"
      }
    },
    {
      id: "s41-form3a-tip",
      act: "act4",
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
      act: "act4",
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
      act: "act4",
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
          "<strong>นักศึกษา:</strong> ใช้ใบสรุป PDF + Quiz 6 ข้อ + เปรียบเทียบกับเพื่อนใน Peer Critique",
          "<strong>คณาจารย์ (Faculty Portal เท่านั้น):</strong> ดูชุด <em>Potential Responses</em> ของ A1–A2, B1–B3 และ Coaching Cues ทั้ง 9 อำเภอในแผง Facilitator Key / คู่มืออาจารย์ PDF"
        ]
      },
      notes: {
        timing: "สไลด์เสริม / ใช้ตอนจบช่วง Exercise",
        keyMessage: "ย้ำความเป็นนักวิชาการที่ถ่อมตน (Epistemic Humility): แบบจำลองทั้งหมดคือสมมติฐานที่ต้องทดสอบกับข้อมูลจริง",
        script: "ให้คู่ที่ได้คำตอบต่างกันเริ่มจากตัวแปรเดียวกัน ผลัดกันเดินตามวงจรจนกลับมาที่เดิม แล้วเทียบจังหวะกับกราฟ ระบุให้ชัดว่าลูกศรไหนมีข้อมูลรองรับ และลูกศรไหนยังเป็นข้อสันนิษฐาน",
        prompt: "ถ้าได้กลับไปถามคนในพื้นที่อีกครั้ง คุณจะถามอะไรเพื่อแยกสองคำอธิบายนี้?",
        transition: "เข้าสู่ช่วงสรุป Act V (10 นาทีสุดท้าย) ครับ"
      }
    },
    {
      id: "s44-resources-card",
      act: "act4",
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

    // ---------- ACT V: Epistemic Humility, Takeaways & References (10 min · Slides 45–48) ----------
    {
      id: "s45-humility",
      act: "act5",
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
        timing: "2:50 – 2:53 (3 นาที)",
        keyMessage: "สร้างนักวิทยาศาสตร์และแพทย์ที่คิดวิพากษ์ ไม่ใช่คนท่องคำศัพท์เท่ๆ ไปแปะปัญหาทุกอย่าง",
        script: "ขอเบรกความคึกคักไว้ 1 นาทีเพื่อเตือนสติทางวิชาการครับ การเรียน System Archetypes ทำให้เราหลงใหลและอยากแปะป้ายทุกเรื่องว่า 'นี่มัน Shifting the Burden!' — อย่าหยุดแค่นั้นครับ จำไว้ว่า CLD คือสมมติฐานที่เราต้องเอาไปตรวจสอบกับคนหน้างานและข้อมูลตัวเลขจริงเสมอ และเมื่ออยากทดสอบนโยบายเชิงตัวเลขค่อยต่อยอดเป็น Stock-and-Flow Model ครับ",
        prompt: "",
        transition: "5 แก่นความคิดที่อยากให้พกออกจากห้อง 2C2-03 วันนี้ครับ"
      }
    },
    {
      id: "s46-takeaways",
      act: "act5",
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
        timing: "2:53 – 2:56 (3 นาที)",
        keyMessage: "5 ประโยคที่เป็น substantive conceptual insights แท้ๆ ตามแนวทาง Guided Learning",
        script: "ไม่ต้องจำทุกสไลด์ครับ ขอแค่พก 5 แก่นคิดนี้กลับไปใช้ทั้งตอนเตรียมสไลด์ Form 3A สัปดาห์หน้า และตลอดชีวิตการเป็นแพทย์เวชปฏิบัติ/ผู้บริหารระบบสุขภาพครับ",
        prompt: "",
        transition: "ให้เวลา 2 นาทีสุดท้ายเขียน Exit Ticket & เชื่อมกับ SRN 2 ของตัวเองครับ"
      }
    },
    {
      id: "s47-exit-ticket",
      act: "act5",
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
        timing: "2:56 – 3:00 (4 นาที)",
        keyMessage: "ปิดคาบอย่างอบอุ่นและเชื่อมต่อไปสู่การประชุมกลุ่มย่อยครั้งที่ 7 และ SRN 2!",
        script: "ขอขอบคุณ นศพ.ปี 3 ทั้ง 169 คนมากครับ วันนี้ทุกคนวาดและถกกันได้เข้มข้นมาก! ก่อนเก็บกระเป๋าให้เวลา 2–3 นาทีจดคำตอบ 2 ข้อนี้เก็บไว้ เป็นของขวัญให้ตัวเองตอนเขียน SRN 2 และเตรียมนำเสนอ Form 3A วันอังคารหน้าครับ สไลด์ PDF, PPTX, ใบสรุป และใบงานทั้งหมดอยู่ในพอร์ทัล RACM 303 แฮชแท็ก #st2 แล้ว!",
        prompt: "สไลด์ถัดไปคือรายการเอกสารอ้างอิง APA 7 ฉบับสมบูรณ์พร้อม DOI คลิกได้",
        transition: "จบคาบการสอน — ขอให้โชคดีกับการเตรียมนำเสนอ Form 3A ครับ!"
      }
    },
    {
      id: "s48-references",
      act: "act5",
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
    }
  ];

  root.RACM_ST2_DATA = {
    OPENING,
    ACTS,
    SLIDES,
    QUIZ_CASES,
    TERMS,
    REFERENCES
  };
})(typeof window !== "undefined" ? window : globalThis);
