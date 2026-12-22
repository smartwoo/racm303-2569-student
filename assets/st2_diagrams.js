/* ==========================================================================
   RACM 303 (2569) — ST2: Precision Vector SVG Library (CLDs, BOTs, Blank Templates)
   Mathematically verified polarity parity: Even (−) = Reinforcing (R), Odd (−) = Balancing (B)
   Notation: + / − · || = Time Delay
   ========================================================================== */
(function (root) {
  "use strict";

  // Helper: SVG defs for crisp arrowheads & soft markers (unique prefix per diagram)
  function defs(uid) {
    return `<defs>
      <marker id="${uid}-arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-b)"/>
      </marker>
      <marker id="${uid}-arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-r)"/>
      </marker>
      <marker id="${uid}-arr-e" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-exit)"/>
      </marker>
      <marker id="${uid}-arr-d" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-delay)"/>
      </marker>
      <marker id="${uid}-arr-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-vio)"/>
      </marker>
      <marker id="${uid}-arr-k" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 L2.8,5 Z" fill="var(--st2-ink-2)"/>
      </marker>
    </defs>`;
  }

  // Each signed bend is the height of a circular arc from centre to centre.
  // Positive bends travel clockwise. Node order also defines the worksheet slots.
  const variable = (x, y, label, w = 148) => ({ x, y, label, w, h: 54 });
  // Use the inner side where adjacent arrows converge or the arc hugs the frame.
  const edge = (from, to, sign, bend, tone, options) => ({ from, to, sign, bend, tone, delay: false, ...options });
  const loop = (id, x, y, route, name, compact = false, en) => ({ id, x, y, route, name, compact, en });
  const dual = (a, b, c, y = 180) => [
    variable(340, y, a), variable(96, y, b), variable(584, y, c)
  ];
  const relief = (symptom, fix, solution, ability, names) => ({
    nodes: [...dual(symptom, fix, solution, 142), variable(340, 326, ability, 182)],
    edges: [
      edge(0, 1, "+", -110, "b"), edge(1, 0, "−", -85, "b"),
      edge(0, 2, "+", 110, "b"), edge(2, 0, "−", 85, "b", { delay: true }),
      edge(1, 3, "−", -75, "r"), edge(3, 2, "+", -75, "r")
    ],
    loops: [loop("B1", 218, 142, [0,1], names[0]),
        loop("B2", 462, 142, [0,2], names[1]),
        loop("R1", 340, 227, [0,1,3,2], names[2])]
  });
  // B4 follows one ellipse through the transit, car ownership and traffic boxes.
  const transitArc = (start, end) => ({cx:936, cy:318, rx:365, ry:211, start, end});
  const graphs = {
    traffic: {
      viewBox: "1400 554",
      nodes: [
        variable(402, 306, "เวลาเดินทาง", 132),
        variable(232, 174, "แรงกดดันให้\nลดรถติด", 176),
        variable(88, 306, "การสร้างถนน", 152),
        variable(232, 462, "ความจุของถนน", 160),
        variable(612, 199, "ความน่าดึงดูด\nของการขับรถ", 184),
        variable(750, 317, "จำนวนเที่ยวต่อวัน", 146),
        variable(609, 453, "ปริมาณการจราจร", 166),
        variable(1011, 317, "ระยะทางเฉลี่ย\nต่อเที่ยว", 144),
        variable(1088, 120, "จำนวนผู้ใช้\nขนส่งสาธารณะ", 170),
        variable(1301, 314, "จำนวนรถต่อคน", 154),
        variable(1062, 509, "จำนวนรถในพื้นที่", 168),
        variable(1300, 493, "ประชากรและ\nเศรษฐกิจในพื้นที่", 180),
        variable(220, 42, "เวลาเดินทางเป้าหมาย", 186),
        variable(459, 58, "ค่าโดยสารสาธารณะ", 174),
        variable(770, 49, "ความเพียงพอของ\nขนส่งสาธารณะ", 194)
      ],
      edges: [
        edge(0, 1, "+", -45, "b"), edge(1, 2, "+", -39, "b"),
        edge(2, 3, "+", -48, "b", { delay: true }), edge(3, 0, "−", -46, "b", { inside: true }),
        edge(0, 4, "−", 49, "k", { inside: true }), edge(4, 5, "+", 32, "k", { inside: true }),
        edge(5, 6, "+", 32, "k", { inside: true }), edge(6, 0, "+", 50, "k"),
        edge(4, 7, "+", 73, "k"), edge(7, 6, "+", 46, "k", { inside: true, ports: [-.37,1,1,-.16] }),
        edge(4, 8, "−", 0, "k", { delay:true, ellipse:transitArc(-131.3,-80.4) }),
        edge(8, 9, "−", 0, "k", { ellipse:transitArc(-48.2,-9.9) }),
        edge(9, 10, "+", 0, "k", { ellipse:transitArc(8.1,53.65), inside:true }),
        edge(10, 6, "+", 0, "k", { ellipse:transitArc(84.4,130.7) }),
        edge(12, 1, "−", -26, "k", { signDistance: 21 }),
        edge(11, 9, "+", 19, "k", { signDistance: 20, ports: [.48,-1,.44,1] }),
        edge(13, 4, "+", -28, "d", { ports: [.18,1,-.64,-1], signDistance: 26, inside: true }),
        edge(14, 4, "−", -24, "d", { ports: [-.28,1,.2,-1], signDistance: 22 })
      ],
      loops: [
        loop("B1", 235, 290, [0,1,2,3], "ขยายถนน"),
        loop("B2", 607, 309, [0,4,5,6], "ขับบ่อยขึ้น"),
        loop("B3", 881, 303, [0,4,7,6], "ขับไกลขึ้น"),
        loop("B4", 1154, 303, [0,4,8,9,10,6], "เลือกใช้รถสาธารณะ")
      ]
    },
    farm: {
      viewBox: "800 380",
      nodes: [
        variable(412, 244, "จำนวนไก่", 112),
        variable(736, 244, "จำนวนไข่", 108),
        variable(88, 244, "จำนวนสุนัขจิ้งจอก", 154)
      ],
      edges: [
        edge(0, 1, "+", 113, "r", { inside: true }),
        edge(1, 0, "+", 113, "r"),
        edge(0, 2, "+", 113, "b", { delay: true, delayLast: true }),
        edge(2, 0, "−", 113, "b", { inside: true }),
        edge(2, 1, "−", 194, "b", { ports: [-.54, -1, .58, -1], signDistance: 45 })
      ],
      loops: [
        loop("R1", 574, 225, [0,1], "การเพิ่มจำนวนไก่"),
        loop("B1", 250, 225, [0,2], "การล่าไก่"),
        loop("B2", 412, 61, [2,1,0], "การกินไข่")
      ]
    },
    coping: {
      nodes: [variable(114, 200, "ระดับความเครียด\nจากงาน", 200), variable(486, 200, "การใช้วิธี\nรับมือความเครียด", 206)],
      edges: [edge(0, 1, "+", 172, "b"), edge(1, 0, "−", 172, "b", { delay: true })],
      loops: [loop("B", 300, 187, [0,1], "คลายเครียด")],
      width: 600, height: 400
    },
    limitsToGrowth: {
      nodes: [
        variable(96, 208, "ความพยายาม\nขยายบริการ"), variable(340, 208, "ผลสำเร็จ\nของบริการ"),
        variable(584, 208, "แรงกดดัน\nจากข้อจำกัด"), variable(584, 44, "ความขาดแคลน\nทรัพยากร")
      ],
      edges: [
        edge(0, 1, "+", 118, "r", { inside: true }), edge(1, 0, "+", 118, "r"),
        edge(1, 2, "+", 118, "b"), edge(2, 1, "−", 118, "b", { delay: true, inside: true }), edge(3, 2, "+", 29, "d")
      ],
      loops: [loop("R1", 218, 208, [0,1], "ขยายบริการ"),
        loop("B1", 462, 208, [1,2], "ติดข้อจำกัด")]
    },
    growthUnderinvestment: {
      nodes: [
        variable(86, 178, "ความพยายาม\nขยายบริการ"), variable(302, 178, "ผลงานจริง"),
        variable(194, 324, "ภาระเกินกำลัง"), variable(590, 178, "ช่องว่างผลงาน"),
        variable(440, 324, "การลงทุน\nเพิ่มกำลังบริการ"), variable(475, 42, "มาตรฐานบริการ")
      ],
      edges: [
        edge(0, 1, "+", 121, "r"), edge(1, 0, "+", 14, "r", { inside: true, ports: [-1, .6, 1, .5] }),
        edge(0, 2, "+", -42, "b"), edge(2, 1, "−", -22, "b", { inside: true, signDistance: 38 }),
        edge(1, 3, "−", 15, "b", { inside: true, ports: [1, -.1, -1, -.1] }), edge(3, 4, "+", 46, "b"), edge(4, 1, "+", 26, "b", { delay: true, inside: true }),
        edge(5, 3, "+", 67, "b"), edge(3, 5, "−", 44, "b"), edge(1, 5, "+", 45, "r", { delay: true })
      ],
      loops: [
        loop("R1", 194, 84, [0,1], "ขยายงาน"),
        loop("B1", 194, 238, [1,0,2], "งานล้น", true),
        loop("B2", 440, 228, [1,3,4], "ลงทุนเพิ่ม"),
        loop("B3", 559, 91, [3,5], "ลดเกณฑ์", true),
        loop("R2", 400, 87, [1,5,3,4], "งบตามเป้า")
      ]
    },
    attractivenessPrinciple: {
      viewBox: "680 416",
      nodes: [
        variable(153, 204, "แรงดึงดูด\nของบริการ"), variable(527, 204, "จำนวนผู้รับบริการ"),
        variable(340, 39, "เวลารอคิว"), variable(340, 373, "แรงกดดัน\nต่อคุณภาพ")
      ],
      edges: [
        edge(0, 1, "+", 48, "r"), edge(1, 0, "+", 48, "r"),
        edge(1, 2, "+", -46, "b"), edge(2, 0, "−", -46, "b"),
        edge(1, 3, "+", 46, "b"), edge(3, 0, "−", 46, "b", { delay: true })
      ],
      loops: [loop("R1", 340, 186, [0,1], "แรงดึงดูด"),
        loop("B2", 340, 90, [0,1,2], "คิวยาว", true),
        loop("B3", 340, 279, [0,1,3], "คุณภาพลด", true)]
    },
    fixesThatFail: {
      nodes: [
        variable(146, 153, "ความรุนแรง\nของปัญหา", 170), variable(534, 153, "การแก้ปัญหา\nเฉพาะหน้า", 170),
        variable(340, 324, "ผลข้างเคียง\nที่ไม่ตั้งใจ", 184)
      ],
      edges: [
        edge(0, 1, "+", 127, "b"), edge(1, 0, "−", 43, "b"),
        edge(1, 2, "+", 65, "r", { delay: true }), edge(2, 0, "+", 65, "r")
      ],
      loops: [loop("B1", 340, 126, [0,1], "บรรเทาอาการ"),
        loop("R1", 340, 226, [0,1,2], "ปัญหาย้อนกลับ")]
    },
    shiftingTheBurden: relief("ความรุนแรง\nของปัญหา", "การแก้ปลายเหตุ", "การแก้ที่ต้นเหตุ", "ศักยภาพในการ\nแก้ที่ต้นเหตุ", ["แก้ปลายเหตุ", "แก้ต้นเหตุ", "พึ่งทางลัด"]),
    erodingGoals: {
      nodes: [
        variable(340, 183, "ช่องว่างผลงาน"), variable(566, 77, "ความพยายาม\nปรับปรุงงาน"),
        variable(566, 289, "ผลงานจริง"), variable(114, 289, "แรงกดดัน\nให้ลดเป้าหมาย"),
        variable(114, 77, "ระดับเป้าหมาย")
      ],
      edges: [
        edge(0, 1, "+", 76, "b"), edge(1, 2, "+", 50, "b", { delay: true }), edge(2, 0, "−", 76, "b", { inside: true }),
        edge(0, 3, "+", 76, "b"), edge(3, 4, "−", 50, "b"), edge(4, 0, "+", 76, "b", { inside: true })
      ],
      loops: [loop("B1", 485, 183, [0,1,2], "ยกระดับงาน"),
        loop("B2", 195, 183, [0,3,4], "ลดมาตรฐาน")]
    },
    capabilityTrap: {
      nodes: [
        variable(340, 46, "ช่องว่างผลงาน"), variable(104, 177, "การเร่งทำงาน"),
        variable(576, 94, "เวลาปรับปรุงงาน", 172), variable(576, 274, "ขีดความสามารถ\nของระบบ", 172),
        variable(340, 321, "ผลงานจริง")
      ],
      edges: [
        edge(0, 1, "+", -67, "b"), edge(1, 4, "+", -67, "b"), edge(4, 0, "−", 30, "b"),
        edge(0, 2, "+", 39, "b"), edge(2, 3, "+", 46, "b", { delay: true }), edge(3, 4, "+", 39, "b", { inside: true }),
        edge(1, 2, "−", -44, "r")
      ],
      loops: [loop("B1", 207, 214, [0,1,4], "เร่งทำงาน"),
        loop("B2", 443, 189, [0,2,3,4], "พัฒนาทักษะ"),
        loop("R1", 224, 96, [0,1,2,3,4], "ยิ่งเร่งยิ่งพลาด")]
    },
    escalation: {
      nodes: [
        variable(220, 68, "ภัยที่ A รับรู้"), variable(220, 298, "การตอบโต้ของ A"),
        variable(460, 298, "ภัยที่ B รับรู้"), variable(460, 68, "การตอบโต้ของ B")
      ],
      edges: [
        edge(0, 1, "+", -110, "b"), edge(1, 0, "−", -76, "b"),
        edge(2, 3, "+", -110, "b"), edge(3, 2, "−", -76, "b"),
        edge(1, 2, "+", -43, "r", { inside: true, signDistance: 38 }), edge(3, 0, "+", -43, "r", { inside: true, signDistance: 38 })
      ],
      loops: [loop("B1", 203, 183, [0,1], "A ตั้งรับ"),
        loop("B2", 477, 183, [2,3], "B ตั้งรับ"),
        loop("R1", 340, 183, [0,1,2,3], "แข่งตอบโต้", true)]
    },
    successToSuccessful: {
      nodes: dual("สัดส่วนทรัพยากร\nที่ให้ A เทียบกับ B", "ความสำเร็จของ A", "ความสำเร็จของ B"),
      edges: [
        edge(0, 1, "+", -120, "r"), edge(1, 0, "+", -120, "r", { inside: true }),
        edge(0, 2, "−", 120, "r"), edge(2, 0, "−", 120, "r", { inside: true })
      ],
      loops: [loop("R1", 218, 180, [0,1], "แต้มต่อของ A"),
        loop("R2", 462, 180, [0,2], "แต้มต่อของ B")]
    },
    tragedyOfCommons: {
      nodes: [
        variable(112, 91, "กิจกรรมของ A"), variable(112, 277, "ผลได้ของ A"),
        variable(568, 91, "กิจกรรมของ B"), variable(568, 277, "ผลได้ของ B"),
        variable(340, 60, "ปริมาณการใช้รวม", 166), variable(340, 308, "ทรัพยากรคงเหลือ", 166)
      ],
      edges: [
        edge(0, 1, "+", -86, "r"), edge(1, 0, "+", -78, "r"),
        edge(2, 3, "+", 86, "r"), edge(3, 2, "+", 78, "r"),
        edge(0, 4, "+", 43, "b", { inside: true }), edge(2, 4, "+", -43, "b", { inside: true }),
        edge(4, 5, "−", 32, "b", { delay: true, inside: true }), edge(5, 1, "+", 43, "b"), edge(5, 3, "+", -43, "b")
      ],
      loops: [loop("R1", 112, 184, [0,1], "ผลได้ของ A"),
        loop("R2", 568, 184, [2,3], "ผลได้ของ B"),
        loop("B1", 268, 184, [0,4,5,1], "ข้อจำกัดของ A"),
        loop("B2", 416, 184, [2,4,5,3], "ข้อจำกัดของ B")]
    },
    accidentalAdversaries: {
      nodes: [
        variable(212, 183, "ผลงานของ A"), variable(468, 183, "ผลงานของ B"),
        variable(212, 45, "ทางแก้ด่วนของ A"), variable(468, 321, "ทางแก้ด่วนของ B")
      ],
      edges: [
        edge(0, 1, "+", 44, "r"), edge(1, 0, "+", 44, "r"),
        edge(0, 2, "−", -50, "b"), edge(2, 0, "+", -53, "b"),
        edge(1, 3, "−", -50, "b"), edge(3, 1, "+", -53, "b"),
        edge(2, 1, "−", 83, "r", { delay: true }), edge(3, 0, "−", 83, "r", { delay: true })
      ],
      loops: [loop("R1", 340, 163, [0,1], "ช่วยกันทำงาน"),
        loop("B1", 209, 101, [0,2], "A แก้ด่วน", true),
        loop("B2", 471, 239, [1,3], "B แก้ด่วน", true),
        loop("R2", 335, 56, [0,2,1,3], "ขัดขากัน")]
    },
    krtThailand: {
      nodes: [
        variable(93, 45, "การเข้าถึง\nการฟอกเลือด HD"), variable(340, 122, "จำนวนผู้รอ HD"),
        variable(584, 122, "การผ่อนเกณฑ์ QA"), variable(584, 316, "คุณภาพบริการ HD"),
        variable(340, 316, "ภาระจาก\nภาวะแทรกซ้อน"), variable(93, 253, "การลงทุนใน PD")
      ],
      edges: [
        edge(0, 1, "+", 41, "d"), edge(1, 2, "+", 97, "b"), edge(2, 1, "−", 72, "b"),
        edge(2, 3, "−", 46, "r", { delay: true }), edge(3, 4, "−", 16, "r", { inside: true, ports: [-1, 0, 1, 0] }), edge(4, 1, "+", 34, "r", { inside: true }),
        edge(1, 5, "−", 39, "r"), edge(5, 1, "−", 87, "r", { delay: true })
      ],
      loops: [loop("B1", 462, 116, [1,2], "ผ่อนเกณฑ์"),
        loop("R1", 462, 230, [1,2,3,4], "ภาระแทรกซ้อน"),
        loop("R2", 185, 154, [1,5], "ลดงบ PD")]
    },
    districtNcdEr: relief("ความแออัด\nในห้องฉุกเฉิน", "ชั่วโมง OT\nในห้องฉุกเฉิน", "การดูแล NCD\nในชุมชน", "เวลาที่ทีมมี\nสำหรับเยี่ยมบ้าน", ["เพิ่มเวร", "ดูแลชุมชน", "พึ่งโอที"])
  };

  // Read the left loop first, then extend the same stress variable to the right.
  const coping = graphs.coping;
  const spacing = coping.nodes[1].x - coping.nodes[0].x;
  graphs.stress = {
    nodes: [
      ...coping.nodes.map(n => ({ ...n, x: n.x + spacing })),
      variable(coping.nodes[0].x, 200, "เวลาที่ใช้\nคิดวนเรื่องงาน", 206)
    ],
    edges: [
      // The two return arrows converge. Keep their signs inside their own loops.
      edge(0, 2, "+", -172, "r"), edge(2, 0, "+", -172, "r", {inside: true}),
      ...coping.edges.map(e => ({ ...e, inside: e.to === 0 }))
    ],
    loops: [
      loop("R", 300, 187, [0,2], "ยิ่งคิดยิ่งเครียด"),
      { ...coping.loops[0], x: coping.loops[0].x + spacing }
    ],
    width: coping.width + spacing, height: coping.height
  };
  // Keep node IDs stable. Node 1 has no links or reveal step in the isolated view.
  graphs.rumination = {
    nodes: graphs.stress.nodes.map(n => ({ ...n })),
    edges: graphs.stress.edges.slice(0, 2).map(e => ({ ...e })),
    loops: [{ ...graphs.stress.loops[0] }],
    width: coping.width, height: coping.height
  };

  // English captions follow the node and loop order of each diagram.
  const english = {
    traffic: {
      nodes: ["Travel time", "Pressure to reduce congestion", "Road construction", "Road capacity",
        "Attractiveness of driving", "Trips per day", "Traffic volume", "Average trip length",
        "Transit ridership", "Cars per person", "Cars in the region", "Population & economy",
        "Desired travel time", "Transit fare", "Transit adequacy"],
      loops: ["Capacity Expansion", "Discretionary Trips", "Extra Miles", "Take the Bus"]
    },
    farm: {
      nodes: ["Chickens", "Eggs", "Foxes"],
      loops: ["Chicken–Egg Reproduction", "Fox Predation", "Egg Predation"]
    },
    coping: {
      nodes: ["Job stress level", "Coping strategy use"],
      loops: ["Stress relief"]
    },
    stress: {
      nodes: ["Job stress level", "Coping strategy use", "Time spent ruminating"],
      loops: ["Stress spiral", "Stress relief"]
    },
    limitsToGrowth: {
      nodes: ["Expansion effort", "Service performance", "Capacity pressure", "Resource shortage"],
      loops: ["Service growth", "Growth limits"]
    },
    growthUnderinvestment: {
      nodes: ["Expansion effort", "Actual performance", "Work overload", "Performance gap", "Capacity investment", "Service standard"],
      loops: ["Expansion", "Overload", "Investment", "Lower target", "Funding by goal"]
    },
    attractivenessPrinciple: {
      nodes: ["Service appeal", "Number of users", "Waiting time", "Pressure on quality"],
      loops: ["Appeal", "Long waits", "Quality loss"]
    },
    fixesThatFail: {
      nodes: ["Problem severity", "Quick fixes", "Unintended effects"],
      loops: ["Symptom relief", "Recurrence"]
    },
    shiftingTheBurden: {
      nodes: ["Problem severity", "Symptomatic solution", "Fundamental solution", "Capacity to fix causes"],
      loops: ["Symptom relief", "Lasting fix", "Dependence"]
    },
    erodingGoals: {
      nodes: ["Performance gap", "Improvement effort", "Actual performance", "Pressure to lower goal", "Target level"],
      loops: ["Improvement", "Standards slip"]
    },
    capabilityTrap: {
      nodes: ["Performance gap", "Work harder", "Work smarter", "System capability", "Actual performance"],
      loops: ["Working harder", "Skill building", "Cost of haste"]
    },
    escalation: {
      nodes: ["Threat felt by A", "A’s response", "Threat felt by B", "B’s response"],
      loops: ["A’s defense", "B’s defense", "Tit for tat"]
    },
    successToSuccessful: {
      nodes: ["A/B resource ratio", "A’s success", "B’s success"],
      loops: ["A’s advantage", "B’s advantage"]
    },
    tragedyOfCommons: {
      nodes: ["A’s activity", "A’s gains", "B’s activity", "B’s gains", "Total resource use", "Resources left"],
      loops: ["A’s gains", "B’s gains", "Limits on A", "Limits on B"]
    },
    accidentalAdversaries: {
      nodes: ["A’s performance", "B’s performance", "A’s quick fix", "B’s quick fix"],
      loops: ["Cooperation", "A’s fix", "B’s fix", "Mutual harm"]
    },
    krtThailand: {
      nodes: ["Access to HD", "Patients awaiting HD", "Relaxation of QA rules", "HD service quality", "Complication burden", "Investment in PD"],
      loops: ["Easing QA rules", "Complications", "PD budget cuts"]
    },
    districtNcdEr: {
      nodes: ["ER crowding", "ER overtime hours", "Community NCD care", "Time for home visits"],
      loops: ["Extra shifts", "Community care", "Reliance on OT"]
    }
  };
  english.rumination = english.stress;
  for (const [kind, graph] of Object.entries(graphs)) {
    graph.nodes.forEach((node, i) => { node.en = english[kind].nodes[i]; });
    graph.loops.forEach((loop, i) => { loop.en = english[kind].loops[i]; });
  }

  // Follow the arcs around the label, including two-node loops and crossed routes.
  // The SVG y-axis runs downwards, so positive winding means clockwise.
  function runsClockwise(label, links, nodes) {
    let turn = 0;
    for (const e of links) {
      const { at } = arc(nodes[e.from], nodes[e.to], e, 0);
      let a = at(0);
      for (let i = 1; i <= 16; i++) {
        const b = at(i / 16);
        const x1 = a.x - label.x, y1 = a.y - label.y;
        const x2 = b.x - label.x, y2 = b.y - label.y;
        turn += Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2);
        a = b;
      }
    }
    return turn > 0;
  }

  // The same edges drive the drawing, teaching sequence and loop polarity.
  const LOOP_CHECKS = {};
  function prepareGraph(graph) {
    const { nodes, edges, loops } = graph;
    // Reserve space before computing any clipping points so arrows stay put.
    nodes.forEach(n => {
      if (n.en) n.h = graph.width ? 82 : (n.label.includes("\n") ? 66 : 54) + (n.en.includes("\n") ? 14 : 0);
    });
    // One link can close several loops. Reveal each ID and its name separately.
    const closing = new Map();
    const checks = loops.map(l => {
      const links = l.route.map((from, i, route) =>
        edges.find(e => e.from === from && e.to === route[(i + 1) % route.length]));
      l.clockwise = runsClockwise(l, links, nodes);
      const signs = links.map(e => e.sign);
      l.negatives = signs.filter(s => s === "−").length;
      const type = l.negatives % 2 ? "B" : "R";
      const last = Math.max(...links.map(e => e.known ? -1 : edges.indexOf(e)));
      if (last < 0) l.step = l.nameStep = -1;
      else {
        if (!closing.has(last)) closing.set(last, []);
        closing.get(last).push(l);
      }
      const desc = links.map(e => nodes[e.from].label + " →(" + e.sign + ") ").join("") + nodes[l.route[0]].label;
      return { id: l.id, type, signs, desc };
    });
    graph.steps = [];
    edges.forEach((e, index) => {
      for (const i of [e.from, e.to]) {
        const n = nodes[i];
        if (!n.step) n.step = graph.steps.push({ node: n });
      }
      e.step = e.known ? -1 : graph.steps.push({ edge: e });
      e.polarityStep = e.known ? -1 : graph.steps.push({ polarity: e });
      for (const l of closing.get(index) || []) {
        l.step = graph.steps.push({ loop: l });
        l.nameStep = graph.steps.push({ loopName: l });
      }
    });
    // A timing question can follow the complete map without revealing the delay early.
    for (const e of edges) {
      if (e.delayLast) e.delayStep = graph.steps.push({ delay: e });
    }
    return checks;
  }

  for (const [kind, graph] of Object.entries(graphs)) LOOP_CHECKS[kind] = prepareGraph(graph);

  // Case studies can keep known variables and links as a starting point.
  // The same node IDs work for both an isolated path and the combined map.
  function sequenceDiagram({ uid, viewBox, positions, labels, labelEn, links, loops, known = [] }) {
    const nodes = [];
    for (const [id, point] of Object.entries(positions)) {
      nodes[id] = variable(point[0], point[1], labels[id], point[2] || 180);
      nodes[id].en = labelEn?.[id];
      if (known.includes(Number(id))) nodes[id].step = -1;
    }
    const graph = { nodes, viewBox, loops: loops.map(l => loop(...l)), edges: links.map(e => edge(...e)) };
    prepareGraph(graph);
    return { steps: graph.steps, render: step => renderGraph(graph, uid, {
      step, neutral: step < graph.steps.length && !graph.steps[step - 1]?.loop
    }) };
  }

  // Trim the arc to the label boxes. Only the delay crosses the line.
  // Offset the polarity along the radius so it stays upright beside the arrow.
  function ellipseArc({cx,cy,rx,ry,start,end}, signDistance, signOffset) {
    // Offset the sign from the tangent, so it stays clear of the arrowhead.
    function at(t, normal = 0) {
      const a = (start + (end-start)*t) * Math.PI / 180;
      const angle = Math.atan2(ry*Math.cos(a), -rx*Math.sin(a));
      return { x:cx+rx*Math.cos(a)+normal*Math.sin(angle),
        y:cy+ry*Math.sin(a)-normal*Math.cos(angle), tangent:angle*180/Math.PI };
    }
    const p=at(0), q=at(1);
    const gap=Math.min(.5,signDistance/Math.hypot(q.x-p.x,q.y-p.y));
    return {at, d:`M${p.x} ${p.y} A${rx} ${ry} 0 0 1 ${q.x} ${q.y}`,
      polarity:at(1-gap,signOffset), delay:at(.36)};
  }

  function arc(a, b, {bend, ports, ellipse}, signDistance, signOffset = 0, allowDelay = false) {
    if (ellipse) return ellipseArc(ellipse,signDistance,signOffset);
    // In dense layouts choose a free side of each box, then draw the arc
    // between those ports. ±1 denotes the corresponding box boundary.
    if (ports) {
      const port = (n, u, v) => ({ x: n.x + u * (n.w / 2 + 6), y: n.y + v * (n.h / 2 + 6) });
      a = port(a, ports[0], ports[1]);
      b = port(b, ports[2], ports[3]);
    }
    const dx = b.x - a.x, dy = b.y - a.y, chord = Math.hypot(dx, dy);
    const offset = (chord * chord / (8 * bend) - bend / 2) / chord;
    const cx = (a.x + b.x) / 2 - dy * offset, cy = (a.y + b.y) / 2 + dx * offset;
    const radius = Math.hypot(a.x - cx, a.y - cy);
    const start = Math.atan2(a.y - cy, a.x - cx);
    const span = 4 * Math.atan(2 * bend / chord);
    function at(t, radialOffset = 0) {
      const theta = start + span * t;
      const r = radius + radialOffset;
      return { x: cx + r * Math.cos(theta), y: cy + r * Math.sin(theta),
        tangent: theta * 180 / Math.PI + Math.sign(bend) * 90 };
    }
    function boundary(n, inside, outside) {
      for (let i = 0; i < 16; i++) {
        const t = (inside + outside) / 2, p = at(t);
        if (Math.abs(p.x - n.x) < n.w / 2 + 5 && Math.abs(p.y - n.y) < n.h / 2 + 5) inside = t;
        else outside = t;
      }
      return outside;
    }
    const first = ports ? 0 : boundary(a, 0, 1), last = ports ? 1 : boundary(b, 1, 0);
    const p = at(first), q = at(last);
    const length = radius * Math.abs(span) * (last - first);
    const large = length > Math.PI * radius ? 1 : 0;
    return {
      at,
      d: `M${p.x} ${p.y} A${radius} ${radius} 0 ${large} ${bend > 0 ? 1 : 0} ${q.x} ${q.y}`,
      polarity: at(last - (last - first) * Math.min(0.5, signDistance / length), signOffset),
      delay: at(first + (last - first) * (allowDelay && length < 100 ? 0.18 : 0.36))
    };
  }

  function escapeXml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showDelay(edge, step, options) {
    return edge.delay && !options.hideDelay && (!edge.delayStep || step >= edge.delayStep);
  }

  function renderEdge(graph, e, uid, step, options) {
    const drawing = step === e.step;
    const current = drawing || step === e.polarityStep;
    const {d, polarity, delay, at} = arc(graph.nodes[e.from], graph.nodes[e.to], e,
      graph.width ? 40 : e.signDistance ?? 30, (graph.width ? 27 : 18) * (e.inside ? -1 : 1),
      options.annotations && e.delay);
    const tone = drawing || options.neutral || (options.labels && options.hideLoops) ? "k" : e.tone;
    const color = tone === "k" ? "var(--st2-ink-2)" : tone === "d" ? "var(--st2-delay)" : `var(--st2-${tone})`;
    const width = graph.width ? 4 : current ? 3.6 : 2.7;
    const size = graph.width ? 34 : 23;
    const arrow = `<path class="st2-arc" d="${d}" pathLength="1" stroke="${color}" stroke-width="${width}" fill="none"
      stroke-linecap="round" marker-end="url(#${uid}-arr-${tone})"/>`;
    if (drawing) {
      // A travelling arrowhead follows the same arc as the stroke. The marker
      // remains the fallback for static exports and reduced motion.
      return `<g data-link="${e.from}-${e.to}" class="st2-link is-new is-drawing">
        ${arrow}
        <path class="st2-moving-tip" display="none" fill="${color}" d="M-18 -8 L1 0 L-18 8 L-14 0 Z"
          style="offset-path:path('${d}')"/>
      </g>`;
    }
    return `<g data-link="${e.from}-${e.to}" class="st2-link${current ? " is-new" : ""}">
      ${arrow}
      <g class="st2-polarity" transform="translate(${polarity.x} ${polarity.y})">
        <text text-anchor="middle" y="${size * 0.32}" font-size="${size}" font-weight="800" fill="${color}">${options.blank ? "?" : e.sign}</text>
      </g>
      ${e.crossed ? `<g transform="translate(${at(.5).x} ${at(.5).y})">
        <path d="M-15 -20L15 20 M-15 20L15 -20" stroke="var(--st2-r)" stroke-width="6" stroke-linecap="round"/>
      </g>` : ""}
      ${showDelay(e, step, options) ? `<g class="st2-delay" transform="translate(${delay.x} ${delay.y}) rotate(${delay.tangent})">
        <rect x="-9" y="-12" width="18" height="24" rx="4" fill="var(--st2-canvas)"/>
        <path d="M-4 -10v20 M4 -10v20" stroke="var(--st2-delay)" stroke-linecap="round" stroke-width="3.5"/>
      </g>` : ""}
    </g>`;
  }

  // Keep handwritten Thai examples inside the diagram without splitting marks.
  function wrapVariable(label) {
    const text = label.trim().replace(/\s+/g, " ");
    if (text.length <= 16) return [text];
    const parts = typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter("th", {granularity:"word"}).segment(text), s => s.index)
      : [];
    const mid = Math.ceil(text.length / 2);
    const cut = parts.sort((a,b) => Math.abs(mid-a) - Math.abs(mid-b))[0];
    let split = Math.abs(mid - cut) < 5 ? cut : mid;
    while (split < text.length && /[\p{Mark}\uDC00-\uDFFF]/u.test(text[split])) split++;
    return [text.slice(0, split).trim(), text.slice(split).trim()];
  }

  function englishCaption(cls, en, baseline, size, color, width) {
    if (!en) return "";
    const lines = ("(" + en + ")").split("\n");
    const text = lines.map((line, i) => {
      const fit = width && line.length * size * .52 > width ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"` : "";
      return `<tspan x="0" y="${baseline + i * (size + 2)}"${fit}>${escapeXml(line)}</tspan>`;
    }).join(" ");
    return `<text class="${cls}" lang="en" text-anchor="middle" font-size="${size}" font-weight="500" fill="${color}">${text}</text>`;
  }

  function renderVariable(n, index, options, current, basic) {
    const {x, y, w, h} = n;
    const custom = options.labels && options.labels[index];
    const en = options.blank ? "" : options.labels ? options.labelEn?.[index] : n.en;
    const lines = options.blank ? [""] : custom ? wrapVariable(String(custom)) : n.label.split("\n");
    const size = basic ? 19 : 15;
    const captionSize = basic ? 15 : 12;
    const lineHeight = en ? size + 4 : size + 5;
    const shift = en ? en.split("\n").length * (captionSize + 2) / 2 + 1 : 0;
    const yStart = size * .34 - (lines.length - 1) * lineHeight / 2 - shift;
    const captionY = yStart + (lines.length - 1) * lineHeight + captionSize + 5;
    const stroke = current ? "var(--st2-b)" : "var(--st2-border-strong)";
    const label = lines.map((line, i) => {
      const length = Array.from(line.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g,"")).length;
      const fit = custom && length * size * 0.62 > w - 16 ? ` textLength="${w-16}" lengthAdjust="spacingAndGlyphs"` : "";
      return `<tspan x="0" y="${yStart + i * lineHeight}"${fit}>${escapeXml(line)}</tspan>`;
    }).join("");
    return `<g transform="translate(${x} ${y})" class="st2-variable${current ? " is-new" : ""}" data-node="${index}">
      ${current ? `<rect x="${-w/2-4}" y="${-h/2-4}" width="${w+8}" height="${h+8}" rx="16" fill="var(--st2-b-bg)" stroke="var(--st2-b-bd)"/>` : ""}
      ${basic && !current ? "" : `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="12"
        fill="var(--st2-canvas)" stroke="${stroke}" stroke-width="${current ? 2.4 : 1.6}" ${options.blank ? 'stroke-dasharray="5 4"' : ""}/>`}
      <text text-anchor="middle" font-family="var(--st2-font-display)" font-size="${size}" font-weight="700" fill="var(--st2-ink)">${label}</text>
      ${englishCaption("st2-variable-en", en, captionY, captionSize, "var(--st2-ink-2)", w - 12)}
    </g>`;
  }

  function shortName(name) {
    const chars = typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter("th").segment(name), part => part.segment)
      : Array.from(name);
    return chars.length > 9 ? chars.slice(0, 8).join("") + "…" : name;
  }

  function renderBadge(l, basic, blank, current, draft) {
    const tone = blank || draft ? "ink-2" : l.id[0].toLowerCase();
    const color = `var(--st2-${tone})`;
    const bg = blank || draft ? "var(--st2-surface-2)" : `var(--st2-${tone}-bg)`;
    const scale = basic ? 1.9 : l.compact ? 0.76 : 0.9;
    const nameY = basic ? 65 : l.compact ? 31 : 37;
    const name = draft ? shortName(l.name) : l.name;
    const fit = draft && name.length > 5 ? ` textLength="${l.compact ? 48 : 72}" lengthAdjust="spacingAndGlyphs"` : "";
    const title = [l.id, l.name, l.en, l.clockwise ? "ตามเข็มนาฬิกา" : "ทวนเข็มนาฬิกา"].filter(Boolean).join(" · ");
    return `<g class="st2-loop${current ? " is-new" : ""}" transform="translate(${l.x} ${l.y})"
        data-direction="${l.clockwise ? "cw" : "ccw"}" aria-label="${escapeXml(title)}">
      <circle r="${scale * 18}" fill="${bg}"/>
      <g class="st2-loop-arrow" transform="scale(${l.clockwise ? scale : -scale} ${scale})" fill="${color}">
        <path d="M17.32 10 A20 20 0 1 1 14.14 -14.14" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M19.2 -5.6 L8.6 -12.1 L18.5 -18.6 Z"/>
      </g>
      <text class="st2-loop-id" text-anchor="middle" font-size="${basic ? 36 : l.compact ? 14 : 16}" font-weight="800" y="${basic ? 12 : 5.5}" fill="${color}">${escapeXml(l.id)}</text>
      ${blank ? `<path d="M-27 ${nameY}h54" stroke="var(--st2-muted)" stroke-dasharray="3 3" fill="none"/>` :
        name ? `<text class="st2-loop-name${l.revealName ? " is-new" : ""}" text-anchor="middle" y="${nameY}" font-size="${basic ? 21 : l.compact ? 13 : 14}" font-weight="650" fill="${color}"${fit}>${escapeXml(name)}</text>` : ""}
      ${englishCaption("st2-loop-name-en", l.en, nameY + (basic ? 22 : 15), basic ? 16 : l.compact ? 10.5 : 11.5, color, l.compact ? 68 : 0)}
    </g>`;
  }

  function renderGraph(graph, uid, options) {
    const {nodes} = graph;
    const answers = options.annotations;
    // A draft must not inherit the example's colors, delays, signs or loop types.
    const edges = answers ? graph.edges.slice(0, options.edgeLimit).map((e, i) => ({
      ...e, sign: ["+", "−"].includes(answers.signs[i]) ? answers.signs[i] : "?",
      delay: !!answers.delays[i], tone: options.highlight?.includes(i) ? "b" : "k"
    })) : graph.edges;
    const st = options.blank ? Infinity : options.step ?? Infinity;
    const basic = !!graph.width;
    const active = graph.steps[st - 1];
    const loops = options.hideLoops ? [] : graph.loops.slice(0, options.loopLimit).map((l, i) => ({
      ...l,
      id: options.blank ? "?" : answers ? (answers.loops[i] || "?") : l.id,
      revealName: st === l.nameStep,
      en: options.blank || answers || st < l.nameStep ? "" : options.loopNames ? options.loopNameEn?.[i] : l.en,
      name: options.blank || st < l.nameStep ? "" : answers ? (answers.loopNames?.[i]?.trim() || "") : (options.loopNames?.[i] || l.name)
    })).filter(l => l.step <= st);
    const linkText = edges.filter(e => e.step <= st).map(e =>
      [nodes[e.from].label, e.polarityStep <= st ? e.sign : "ส่งผลต่อ", nodes[e.to].label,
        e.polarityStep <= st && showDelay(e, st, options) ? "มีความล่าช้า" : ""].join(" "));
    const shown = nodes.filter(n => n.step <= st).map(n => n.label + (n.en ? " (" + n.en + ")" : ""));
    const description = options.description || (options.blank || options.labels ? "แม่แบบแผนภาพวงจรเหตุและผล" : [...shown, ...linkText].join(" · "));
    const alt = [description, ...loops.map(l => [l.id, l.name, l.en, l.clockwise ? "ตามเข็มนาฬิกา" : "ทวนเข็มนาฬิกา"].join(" "))].join(" · ");
    const guides = basic ? edges.filter(e => e.step > st).map(e =>
      `<path d="${arc(nodes[e.from], nodes[e.to], e, 52).d}" stroke="var(--st2-border-strong)"
        stroke-width="2" fill="none" stroke-dasharray="5 7"/>`).join("") : "";
    const bounds = graph.viewBox || [graph.width || 680, graph.height || 368].join(" ");
    const frame = options.frame || "0 0 " + bounds;
    return `<svg viewBox="${escapeXml(frame)}" class="st2-map"
      xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(alt)}">${defs(uid)}
      ${guides}
      ${edges.filter(e => e.step <= st).map(e => renderEdge(graph, e, uid, st, options)).join("")}
      ${nodes.map((n, i) => n.step <= st ? renderVariable(n, i, options, active?.node === n || options.focusNode === i, basic) : "").join("")}
      ${loops.map(l => renderBadge(l, basic, options.blank, l.step === st, !!answers)).join("")}
    </svg>`;
  }

  const conversationIcons = {
    words: `<circle r="43" fill="#ffebd3"/>
      <g stroke="#183348" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="#fff">
        <path d="M-25 32V19Q-25 5-9 5Q6 5 6 20V32Z"/>
        <circle cx="-10" cy="-9" r="18"/>
        <path d="M-16-2Q-11-13-4-2Z" fill="#f59174"/>
        <path d="M-16-12v1m12-1v1" stroke-width="4"/>
        <path d="M3 14Q13 27 20 6L29 9Q20 42 1 26"/>
        <path d="M18 8L16-1Q18-5 22 0L25-8Q30-11 30-4L32 5Q29 15 18 8Z"/>
        <path d="M8-44H38Q44-44 44-38V-24Q44-18 38-18H21L10-11L12-18H8Q3-18 3-23V-38Q3-44 8-44Z"/>
        <path d="M11-31H21M16-36V-26M28-36v6m8-6v6M28-25v.2M36-25v.2" stroke="#bb4236"/>
      </g>`,
    anger: `<circle r="43" fill="#ffe2dd"/>
      <g stroke="#183348" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="#fff">
        <path d="M-15 33V19Q-15 5 0 5Q15 5 15 19V33Z"/>
        <path d="M-11 12Q-27 18-31-3H-41Q-37 31-12 24M12 12Q34 15 20 29L13 24"/>
        <rect x="-42" y="-12" width="13" height="13" rx="5"/>
        <circle cy="-5" r="19"/>
        <path d="M-11-12l7 5m15-5-7 5M-7 4q7-8 14 0" fill="none"/>
        <path d="M-7-6v1M7-6v1" stroke-width="4"/>
        <path d="M-21-22l-10-3q-9-9 1-10q2-12 11-4q10-2 6 7Z
          M21-22l10-3q9-9-1-10q-2-12-11-4q-10-2-6 7Z" stroke-width="2.8"/>
        <path d="M0-32v-9M-6-28l-2-5m14 5 2-5" stroke="#ca4236"/>
      </g>`
  };

  const hungryIcon = `<circle r="43" fill="#d9f5ef"/>
    <g stroke="#183348" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" fill="#fff">
      <path d="M-17 33L-14 16Q-13 5 0 5Q13 5 15 16L18 33Z"/>
      <path d="M-9 9Q-39 22-14 32L-9 24Q-16 22-7 19"/>
      <path d="M-16 29Q-16 21-9 21L0 25Q5 32-2 34H-11Q-16 34-16 29Z"/>
      <circle cx="1" cy="-10" r="18"/>
      <path d="M-10-16l6 3-6 2m22-5-6 3 6 2M-6-2Q1-9 8-2" fill="none"/>
      <path d="M16 19Q27 24 20 7L27 3Q43 33 17 31M20 8L13-1Q12-7 18-6L27 3Q28 9 20 8Z"/>
      <path d="M-2 18l6-5 3 6 6-5m10 17 5-6 4 5 6-7" stroke="#07877a" fill="none"/>
      <g stroke-width="2.3">
        <ellipse cx="-34" cy="-39" rx="20" ry="13"/>
        <circle cx="-25" cy="-21" r="2.8"/><circle cx="-20" cy="-15" r="1.6"/>
        <path d="M-44-39Q-44-45-38-45Q-32-51-27-44Q-23-44-23-39" stroke-width="1.9"/>
        <path d="M-46-39H-21Q-25-27-42-33Z" fill="#f6b860"/>
      </g>
    </g>`;

  function illustratedLoop(slide, step) {
    const uid = slide.id;
    const balancing = slide.signs.filter(sign => sign === "−").length % 2 === 1;
    const tone = balancing ? "b" : "r";
    const graph = { width: 800, nodes: [variable(136,179,"",144), variable(664,179,"",144)] };
    const links = [edge(0,1,slide.signs[0],69,tone,{ports:[.8,-1.88,-.8,-1.88],step:2,polarityStep:3}),
      edge(1,0,slide.signs[1],69,tone,{ports:[-.9,2.67,.9,2.67],step:4,polarityStep:5})];
    const badge = loop(tone.toUpperCase(),400,149,[0,1],slide.loopName,false,balancing ? "Balancing Loop" : "Reinforcing Loop");
    badge.clockwise = true;
    const description = [slide.variables[0][1],step>=3?slide.signs[0]:"",slide.variables[1][1],
      step>=4?"ย้อนกลับ":"",step>=5?slide.signs[1]:""].join(" ");
    return `<svg viewBox="0 0 800 363" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(description)}" class="st2-map" text-anchor="middle">
      ${defs(uid)}
      ${slide.variables.map(([id,th,en],i)=>`
        <g class="st2-variable" data-node="${i}" transform="translate(${graph.nodes[i].x} 133)">
          <g transform="scale(1.46)">${illustratedIcons[id]}</g>
          <text font-size="23" font-weight="700" fill="var(--st2-ink)" y="86">${escapeXml(th)}</text>
          <text font-size="17" fill="var(--st2-ink-2)" y="109">${escapeXml(en)}</text>
        </g>`).join("")}
      ${links.filter(l=>step>=l.step).map(l=>renderEdge(graph,l,uid,step,{neutral:step<6})).join("")}
      ${step>=6?renderBadge(badge,true,false,step===6,false):""}
    </svg>`;
  }

  const intakeIcons = {
    eating: `<g stroke="#183348" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" fill="none"><circle r="43" fill="#fff0d6" stroke="none"/><path fill="#fff" d="M-18 31v-9q0-15 12-15H6q12 0 12 15v9Z"/>
      <circle cy="-11" r="17" fill="#fff"/>
      <g fill="#183348" stroke="none"><circle cx="-6" cy="-12" r="2.1"/><circle cx="6" cy="-12" r="2.1"/></g>
      <path d="M-5-5q5 6 10 0" fill="none" stroke-width="2.6"/><g transform="scale(1 1)">
      <path d="M13 10Q19 11 22 20L27 8Q31 5 36 11Q34 34 22 32Q18 32 14 27" fill="#fff"/>
      <circle cx="32" cy="7" r="6" fill="#fff"/></g><g transform="scale(-1 1)">
      <path d="M13 10Q19 11 22 20L27 8Q31 5 36 11Q34 34 22 32Q18 32 14 27" fill="#fff"/>
      <circle cx="32" cy="7" r="6" fill="#fff"/></g><path d="M-32 2v-15M-38-21v8q0 4 6 4t6-4v-8m-6 0v10 M32 2V-9" fill="none"/>
      <ellipse cx="32" cy="-16" rx="5.5" ry="8" fill="#fff"/><path d="M-20 22Q-19 13-11 14Q-5 7 1 12Q10 9 13 16Q19 15 20 22" fill="#fff"/>
      <path d="M-23 21H23Q20 37 0 37Q-20 37-23 21Z" fill="#f8ad42"/>
      <path d="M-9 37H9" stroke-width="4"/></g>`,
    weight: `<g stroke="#183348" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" fill="none"><circle r="43" fill="#e4eeff" stroke="none"/><path d="M-22-28H22Q29-28 30-20L34 20Q35 31 25 31H-25Q-35 31-34 20L-30-20Q-29-28-22-28Z" fill="#fff"/>
      <path d="M-22-13Q0-30 22-13L13 3H-13Z" fill="#ffe5a3"/>
      <path d="M-15-12l2 3M0-17v4M15-12l-2 3" stroke-width="2.5"/>
      <path d="M0 0L8-12" stroke="#db4d42" stroke-width="3.6"/>
      <circle r="3.7" fill="#183348" stroke="none"/>
      <path d="M-22 11H-7Q-5 11-5 13V23H-25V14Q-25 11-22 11ZM22 11H7Q5 11 5 13V23H25V14Q25 11 22 11Z" stroke="none" fill="#a6e2db"/></g>`,
    exercise: `<g stroke="#183348" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" fill="none"><circle r="43" fill="#d9f5de" stroke="none"/><path fill="#fff" d="M-18 31v-9q0-15 12-15H6q12 0 12 15v9Z"/>
      <circle cy="-11" r="17" fill="#fff"/>
      <g fill="#183348" stroke="none"><circle cx="-6" cy="-12" r="2.1"/><circle cx="6" cy="-12" r="2.1"/></g>
      <path d="M-5-5q5 6 10 0" fill="none" stroke-width="2.6"/><g transform="scale(1 1)">
      <path d="M13 10Q18 11 22 18L26-7H37L35 19Q34 31 25 31Q18 31 14 25" fill="#fff"/>
      <g transform="translate(34.55 -10) rotate(11)"><path d="M-12 0H12" stroke-width="4"/>
      <g fill="#38c4b1"><rect x="-13" y="-8" width="7" height="16" rx="2.8"/><rect x="6" y="-8" width="7" height="16" rx="2.8"/></g>
      <rect x="-5" y="-4" width="10" height="10" rx="4" fill="#fff"/></g></g><g transform="scale(-1 1)">
      <path d="M13 10Q18 11 22 18L26-7H37L35 19Q34 31 25 31Q18 31 14 25" fill="#fff"/>
      <g transform="translate(34.55 -10) rotate(11)"><path d="M-12 0H12" stroke-width="4"/>
      <g fill="#38c4b1"><rect x="-13" y="-8" width="7" height="16" rx="2.8"/><rect x="6" y="-8" width="7" height="16" rx="2.8"/></g>
      <rect x="-5" y="-4" width="10" height="10" rx="4" fill="#fff"/></g></g></g>`
  };
  const illustratedIcons = { ...conversationIcons, hungry: hungryIcon, eating: intakeIcons.eating };

  // Keep weight on the right as the second cause is introduced.
  function renderIntake(step = 8) {
    const two = step >= 5;
    const visual = (id, x, y, scale, labelY, label, unit) => `
      <g class="st2-variable" data-node="${id}" transform="translate(${x} ${y})">
        <g transform="scale(${scale})">${intakeIcons[id]}</g>
        <text y="${labelY}" font-size="25" font-weight="700" fill="var(--st2-ink)">${label}</text>
        <text y="${labelY+25}" font-size="17" fill="var(--st2-ink-2)">${unit}</text>
      </g>`;
    const nodes = two ? [variable(200,62,"",176), variable(805,157,"",146), variable(200,250,"",196)]
                      : [variable(210,152,"",194), variable(790,152,"",194)];
    const graph = { nodes, width: 1000 };
    const link = (from, sign, bend, reveal, ports) => step < reveal ? "" :
      renderEdge(graph, edge(from, 1, sign, bend, "b", {
        ports, step:reveal, polarityStep:reveal+1
      }), "intake", step, {});
    const key = (x,y,th,en) => `
      <g transform="translate(${x} ${y})">
        <text fill="var(--st2-b)" font-weight="700" font-size="22">${th}</text>
        <text fill="var(--st2-ink-2)" y="24" font-size="17">${en}</text>
      </g>`;
    const cause = step === 1 ? "การกิน" : "พลังงานจากอาหารต่อวัน";
    const effect = "น้ำหนักตัว";
    const exercise = "พลังงานที่ใช้ในการออกกำลังกายต่อวัน";
    const parts = [cause, step >= 3 ? "ส่งผลต่อ" : "และ", effect];
    if (step >= 4) parts.push("ทิศเดียวกัน (+)");
    if (two) parts.push(exercise);
    if (step >= 6) parts.push("ส่งผลต่อ", effect);
    if (step >= 7) parts.push("ทิศตรงข้าม (−)");
    return `<svg class="st2-map" viewBox="0 0 1000 368" role="img" aria-label="${parts.join(" ")}"
      xmlns="http://www.w3.org/2000/svg" text-anchor="middle">${defs("intake")}
      ${visual("eating",nodes[0].x,nodes[0].y,two?1.28:1.88,two?83:116,cause,
        step===1 ? "Eating" : "Energy intake · กิโลแคลอรี/วัน")}
      ${visual("weight",nodes[1].x,nodes[1].y,two?1.7:1.88,two?104:116,effect,
        step===1 ? "Body weight" : "Body weight · กิโลกรัม")}
      ${two ? visual("exercise",200,250,1.28,82,exercise,"Exercise energy expenditure · กิโลแคลอรี/วัน") : ""}
      ${two ? link(0,"+",55,3,[1,0,-1,-1.3]) : link(0,"+",86,3,[1,-.76,-1,-.76])}
      ${link(2,"−",-55,6,[1,0,-1,1.35])}
      ${step === 3 ? key(374,164,"หางลูกศร · เหตุ","Cause") + key(627,164,"หัวลูกศร · ผล","Effect") : ""}
      ${step >= 4 ? key(505,two?103:153,"แปรผันตรง · ทิศเดียวกัน","Same direction") : ""}
      ${step >= 7 ? key(505,211,"แปรผกผัน · ทิศตรงข้าม","Opposite direction") : ""}
    </svg>`;
  }


  function renderCLD(kind, opts = {}) {
    if (kind === "stress" && !opts.blank && opts.step <= graphs.rumination.steps.length) kind = "rumination";
    if (kind === "rumination" && opts.step === 0 && !opts.blank) {
      return `<svg viewBox="0 0 600 400" class="st2-map" xmlns="http://www.w3.org/2000/svg"
        role="img" aria-label="วงกลมเส้นประสำหรับเริ่มวาดวงจรเหตุและผล">
        <circle cx="300" cy="200" r="179" fill="none" stroke="var(--st2-border-strong)"
          stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"/>
      </svg>`;
    }
    const uid = (opts.uid || `cld-${kind}-${Math.random().toString(36).slice(2, 8)}`).replace(/[^a-zA-Z0-9_-]/g, "");
    if (graphs[kind]) return renderGraph(graphs[kind], uid, opts);
    switch (kind) {
      case "ostromCommons":
        return `<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg">${defs(uid)}
          <rect x="24" y="24" width="196" height="252" rx="14" fill="var(--st2-r-bg)" stroke="var(--st2-r-bd)" stroke-width="1.5"/>
          <text x="122" y="54" text-anchor="middle" font-family="var(--st2-font-display)" font-size="14" font-weight="800" fill="var(--st2-r)">1. แปรรูปเป็นของเอกชน</text>
          <text x="122" y="76" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10" fill="var(--st2-muted)">PRIVATIZATION</text>
          <circle cx="122" cy="148" r="46" fill="var(--st2-canvas)" stroke="var(--st2-r)" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="76" y1="148" x2="168" y2="148" stroke="var(--st2-r)" stroke-width="1.5"/>
          <line x1="122" y1="102" x2="122" y2="194" stroke="var(--st2-r)" stroke-width="1.5"/>
          <text x="122" y="226" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" fill="var(--st2-ink-2)">แบ่งรั้วแยกส่วน — เสี่ยง</text>
          <text x="122" y="244" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" fill="var(--st2-ink-2)">เหลื่อมล้ำ &amp; เข้าถึงไม่เป็นธรรม</text>

          <rect x="242" y="24" width="196" height="252" rx="14" fill="var(--st2-b-bg)" stroke="var(--st2-b-bd)" stroke-width="1.5"/>
          <text x="340" y="54" text-anchor="middle" font-family="var(--st2-font-display)" font-size="14" font-weight="800" fill="var(--st2-b)">2. รัฐสั่งการจากส่วนกลาง</text>
          <text x="340" y="76" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10" fill="var(--st2-muted)">TOP-DOWN CONTROL</text>
          <polygon points="340,104 388,184 292,184" fill="var(--st2-canvas)" stroke="var(--st2-b)" stroke-width="2"/>
          <circle cx="340" cy="126" r="10" fill="var(--st2-b)"/>
          <text x="340" y="226" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" fill="var(--st2-ink-2)">ควบคุมเข้มแข็ง — แต่มัก</text>
          <text x="340" y="244" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" fill="var(--st2-ink-2)">ขาดบริบทพื้นที่ &amp; ต้นทุนตรวจสูง</text>

          <rect x="460" y="14" width="198" height="272" rx="16" fill="var(--st2-exit-bg)" stroke="var(--st2-exit)" stroke-width="2.2"/>
          <text x="559" y="48" text-anchor="middle" font-family="var(--st2-font-display)" font-size="14.5" font-weight="800" fill="var(--st2-exit)">3. ชุมชนร่วมกำกับพหุศูนย์</text>
          <text x="559" y="70" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10" font-weight="700" fill="var(--st2-exit)">OSTROM (1990) · DHS/กปท.</text>
          <circle cx="559" cy="148" r="24" fill="var(--st2-exit)" opacity="0.2" stroke="var(--st2-exit)" stroke-width="2"/>
          <circle cx="515" cy="116" r="13" fill="var(--st2-canvas)" stroke="var(--st2-exit)" stroke-width="1.8"/>
          <circle cx="603" cy="116" r="13" fill="var(--st2-canvas)" stroke="var(--st2-exit)" stroke-width="1.8"/>
          <circle cx="515" cy="182" r="13" fill="var(--st2-canvas)" stroke="var(--st2-exit)" stroke-width="1.8"/>
          <circle cx="603" cy="182" r="13" fill="var(--st2-canvas)" stroke="var(--st2-exit)" stroke-width="1.8"/>
          <line x1="526" y1="124" x2="542" y2="136" stroke="var(--st2-exit)" stroke-width="1.6"/>
          <line x1="592" y1="124" x2="576" y2="136" stroke="var(--st2-exit)" stroke-width="1.6"/>
          <line x1="526" y1="174" x2="542" y2="160" stroke="var(--st2-exit)" stroke-width="1.6"/>
          <line x1="592" y1="174" x2="576" y2="160" stroke="var(--st2-exit)" stroke-width="1.6"/>
          <text x="559" y="218" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" font-weight="600" fill="var(--st2-ink)">• ขอบเขต &amp; กติการ่วมชัดเจน</text>
          <text x="559" y="236" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" font-weight="600" fill="var(--st2-ink)">• เห็นข้อมูลใช้ร่วมแบบโปร่งใส</text>
          <text x="559" y="254" text-anchor="middle" font-family="var(--st2-font-body)" font-size="11.5" font-weight="600" fill="var(--st2-ink)">• ปรับบทลงโทษตามระดับ &amp; ยุติธรรม</text>
        </svg>`;

      case "icebergLeverage":
        return `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
          <!-- Waterline -->
          <rect x="0" y="112" width="640" height="308" fill="var(--st2-b-bg)" opacity="0.55"/>
          <line x1="0" y1="112" x2="640" y2="112" stroke="var(--st2-b)" stroke-width="2" stroke-dasharray="8 5"/>
          <!-- Iceberg silhouette -->
          <polygon points="168,26 232,112 104,112" fill="var(--st2-canvas)" stroke="var(--st2-b)" stroke-width="2.2"/>
          <polygon points="104,112 232,112 262,196 74,196" fill="var(--st2-b-bg)" stroke="var(--st2-b)" stroke-width="2"/>
          <polygon points="74,196 262,196 286,296 50,296" fill="var(--st2-vio-bg)" stroke="var(--st2-vio)" stroke-width="2"/>
          <polygon points="50,296 286,296 218,396 118,396" fill="var(--st2-exit-bg)" stroke="var(--st2-exit)" stroke-width="2.4"/>
          <!-- Layer Labels Inside Iceberg -->
          <text x="168" y="88" text-anchor="middle" font-family="var(--st2-font-display)" font-size="13" font-weight="800" fill="var(--st2-ink)">เหตุการณ์</text>
          <text x="168" y="150" text-anchor="middle" font-family="var(--st2-font-display)" font-size="13.5" font-weight="800" fill="var(--st2-b)">รูปแบบแนวโน้ม</text>
          <text x="168" y="170" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-muted)">BOT Graphs</text>
          <text x="168" y="242" text-anchor="middle" font-family="var(--st2-font-display)" font-size="14" font-weight="800" fill="var(--st2-vio)">โครงสร้างระบบ</text>
          <text x="168" y="262" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-muted)">CLD &amp; 11 Archetypes</text>
          <text x="168" y="340" text-anchor="middle" font-family="var(--st2-font-display)" font-size="14" font-weight="800" fill="var(--st2-exit)">กรอบความคิด</text>
          <text x="168" y="360" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" fill="var(--st2-exit)">Mental Models</text>
          <!-- Right-side Meadows 4-Tier Mapping -->
          <g transform="translate(308,36)">
            <rect width="310" height="64" rx="10" fill="var(--st2-canvas)" stroke="var(--st2-border-strong)" stroke-width="1.5"/>
            <text x="14" y="22" font-family="var(--st2-font-mono)" font-size="10.5" font-weight="800" fill="var(--st2-muted)">12–10 · PARAMETERS (คานงัดต่ำสุด)</text>
            <text x="14" y="42" font-family="var(--st2-font-body)" font-size="12.5" fill="var(--st2-ink)">งบประมาณ · จำนวนเตียง · ค่าปรับ · สต็อกยา</text>
            <text x="14" y="57" font-family="var(--st2-font-body)" font-size="10.5" fill="var(--st2-muted)">แก้ไวแต่มักถูกวงจรเดิมดูดกลับ (React)</text>
          </g>
          <g transform="translate(308,122)">
            <rect width="310" height="66" rx="10" fill="var(--st2-canvas)" stroke="var(--st2-b)" stroke-width="1.6"/>
            <text x="14" y="22" font-family="var(--st2-font-mono)" font-size="10.5" font-weight="800" fill="var(--st2-b)">9–7 · FEEDBACKS &amp; DELAYS</text>
            <text x="14" y="42" font-family="var(--st2-font-body)" font-size="12.5" fill="var(--st2-ink)">ลดเวลาล่าช้า · เสริมวงจร B · เบรกวงจร R</text>
            <text x="14" y="57" font-family="var(--st2-font-body)" font-size="10.5" fill="var(--st2-muted)">เห็นล่วงหน้าและปรับตัวทันเวลา (Anticipate)</text>
          </g>
          <g transform="translate(308,210)">
            <rect width="310" height="78" rx="10" fill="var(--st2-canvas)" stroke="var(--st2-vio)" stroke-width="1.8"/>
            <text x="14" y="22" font-family="var(--st2-font-mono)" font-size="10.5" font-weight="800" fill="var(--st2-vio)">6–4 · DESIGN (INFO · RULES · POWER)</text>
            <text x="14" y="42" font-family="var(--st2-font-body)" font-size="12.5" fill="var(--st2-ink)">การไหลของข้อมูล · กติกาการจ่ายเงิน/KPI</text>
            <text x="14" y="58" font-family="var(--st2-font-body)" font-size="12.5" fill="var(--st2-ink)">อำนาจปรับโครงสร้างเอง (Self-organization)</text>
            <text x="14" y="72" font-family="var(--st2-font-body)" font-size="10.5" fill="var(--st2-muted)">ออกแบบระบบใหม่ (Redesign)</text>
          </g>
          <g transform="translate(308,308)">
            <rect width="310" height="84" rx="10" fill="var(--st2-exit-bg)" stroke="var(--st2-exit)" stroke-width="2.2"/>
            <text x="14" y="23" font-family="var(--st2-font-mono)" font-size="10.5" font-weight="800" fill="var(--st2-exit)">3–1 · INTENT (คานงัดสูงสุด!)</text>
            <text x="14" y="44" font-family="var(--st2-font-body)" font-size="13" font-weight="700" fill="var(--st2-ink)">3. เป้าหมายระบบ (Goals)</text>
            <text x="14" y="61" font-family="var(--st2-font-body)" font-size="13" font-weight="700" fill="var(--st2-ink)">2. กระบวนทัศน์ (Paradigm) · 1. ก้าวข้ามกรอบ</text>
            <text x="14" y="76" font-family="var(--st2-font-body)" font-size="10.5" fill="var(--st2-exit)">เปลี่ยนทั้งระบบอย่างยั่งยืน (Transform)</text>
          </g>
          <line x1="232" y1="68" x2="306" y2="68" stroke="var(--st2-border-strong)" stroke-width="1.5"/>
          <line x1="248" y1="154" x2="306" y2="154" stroke="var(--st2-b)" stroke-width="1.5"/>
          <line x1="274" y1="248" x2="306" y2="248" stroke="var(--st2-vio)" stroke-width="1.6"/>
          <line x1="256" y1="348" x2="306" y2="348" stroke="var(--st2-exit)" stroke-width="2"/>
          <!-- Lever Power Arrow -->
          <text x="20" y="34" font-family="var(--st2-font-mono)" font-size="9.5" font-weight="700" fill="var(--st2-muted)">ต่ำ</text>
          <line x1="20" y1="42" x2="20" y2="378" stroke="var(--st2-exit)" stroke-width="2.5"/>
          <polygon points="14,376 26,376 20,390" fill="var(--st2-exit)"/>
          <text x="20" y="408" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="9.5" font-weight="800" fill="var(--st2-exit)">สูง</text>
        </svg>`;

      case "icebergBridge":
        return `<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg">${defs(uid)}
          <g transform="translate(20,55)">
            <rect width="142" height="190" rx="14" fill="var(--st2-surface)" stroke="var(--st2-border-strong)" stroke-width="1.6"/>
            <text x="71" y="34" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="11" font-weight="800" fill="var(--st2-muted)">STEP 1</text>
            <text x="71" y="72" text-anchor="middle" font-family="var(--st2-font-display)" font-size="18" font-weight="800" fill="var(--st2-ink)">เรื่องเล่า &amp;</text>
            <text x="71" y="96" text-anchor="middle" font-family="var(--st2-font-display)" font-size="18" font-weight="800" fill="var(--st2-ink)">เหตุการณ์</text>
            <text x="71" y="132" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-muted)">อาการหน้างาน</text>
            <text x="71" y="150" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-muted)">"เกิดอะไรขึ้น?"</text>
          </g>
          <path d="M 164 150 L 188 150" stroke="var(--st2-b)" stroke-width="2.3" marker-end="url(#${uid}-arr-b)"/>
          <g transform="translate(192,55)">
            <rect width="142" height="190" rx="14" fill="var(--st2-b-bg)" stroke="var(--st2-b)" stroke-width="1.8"/>
            <text x="71" y="34" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="11" font-weight="800" fill="var(--st2-b)">STEP 2</text>
            <text x="71" y="72" text-anchor="middle" font-family="var(--st2-font-display)" font-size="18" font-weight="800" fill="var(--st2-ink)">กราฟ BOT</text>
            <path d="M 26 122 Q 52 86 74 114 T 118 100" fill="none" stroke="var(--st2-b)" stroke-width="2.8"/>
            <line x1="22" y1="132" x2="120" y2="132" stroke="var(--st2-muted)" stroke-width="1.2"/>
            <text x="71" y="160" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-ink-2)">"ซ้ำแบบไหนตามเวลา?"</text>
          </g>
          <path d="M 336 150 L 360 150" stroke="var(--st2-vio)" stroke-width="2.3" marker-end="url(#${uid}-arr-v)"/>
          <g transform="translate(364,55)">
            <rect width="142" height="190" rx="14" fill="var(--st2-vio-bg)" stroke="var(--st2-vio)" stroke-width="2.2"/>
            <text x="71" y="34" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="11" font-weight="800" fill="var(--st2-vio)">STEP 3 · ST2</text>
            <text x="71" y="72" text-anchor="middle" font-family="var(--st2-font-display)" font-size="17" font-weight="800" fill="var(--st2-ink)">CLD &amp;</text>
            <text x="71" y="95" text-anchor="middle" font-family="var(--st2-font-display)" font-size="17" font-weight="800" fill="var(--st2-vio)">Archetypes</text>
            <circle cx="52" cy="128" r="14" fill="none" stroke="var(--st2-r)" stroke-width="2"/>
            <circle cx="88" cy="128" r="14" fill="none" stroke="var(--st2-b)" stroke-width="2"/>
            <text x="71" y="162" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-ink-2)">"โครงสร้างใดขับเคลื่อน?"</text>
          </g>
          <path d="M 508 150 L 532 150" stroke="var(--st2-exit)" stroke-width="2.3" marker-end="url(#${uid}-arr-e)"/>
          <g transform="translate(536,55)">
            <rect width="128" height="190" rx="14" fill="var(--st2-exit-bg)" stroke="var(--st2-exit)" stroke-width="2"/>
            <text x="64" y="34" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="11" font-weight="800" fill="var(--st2-exit)">STEP 4</text>
            <text x="64" y="72" text-anchor="middle" font-family="var(--st2-font-display)" font-size="17" font-weight="800" fill="var(--st2-ink)">จุดคานงัด</text>
            <text x="64" y="95" text-anchor="middle" font-family="var(--st2-font-display)" font-size="16" font-weight="800" fill="var(--st2-exit)">&amp; Form 3A</text>
            <text x="64" y="132" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-ink-2)">Mental Models</text>
            <text x="64" y="150" text-anchor="middle" font-family="var(--st2-font-body)" font-size="12" fill="var(--st2-ink-2)">&amp; Redesign</text>
          </g>
          <text x="340" y="280" text-anchor="middle" font-family="var(--st2-font-mono)" font-size="10.5" font-weight="700" fill="var(--st2-muted)">ST1 (25 พ.ย. 69): Foundations &amp; Warped Juggle  →  ST2 (22 ธ.ค. 69): From Story to Structure (Kim &amp; Anderson, 1998)</text>
        </svg>`;

      default:
        return "";
    }
  }

  // =========================================================================
  // BEHAVIOR-OVER-TIME (BOT) MINI-SVG GRAPHS
  // =========================================================================
  function renderBOT(kind) {
    const ax = `<line x1="28" y1="82" x2="288" y2="82" stroke="var(--st2-border-strong)" stroke-width="1.3"/>
      <line x1="28" y1="12" x2="28" y2="82" stroke="var(--st2-border-strong)" stroke-width="1.3"/>
      <text x="288" y="94" text-anchor="end" font-family="var(--st2-font-mono)" font-size="8.5" fill="var(--st2-muted)">เวลา (Time) →</text>`;
    const maps = {
      limitsToGrowth: `
        <path d="M 32 76 Q 112 72 150 38 T 280 22" fill="none" stroke="var(--st2-b)" stroke-width="2.6"/>
        <line x1="28" y1="20" x2="284" y2="20" stroke="var(--st2-delay)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="282" y="16" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-delay)">เพดานขีดจำกัด</text>
        <text x="195" y="45" font-size="9" font-weight="700" fill="var(--st2-b)">โตไว → ชะลอ/นิ่ง</text>`,
      growthUnderinvestment: `
        <path d="M 32 72 Q 95 58 130 34 Q 165 24 195 44 T 280 58" fill="none" stroke="var(--st2-r)" stroke-width="2.5"/>
        <path d="M 32 22 L 150 22 Q 200 28 280 50" fill="none" stroke="var(--st2-delay)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="278" y="34" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-delay)">มาตรฐานกร่อนลง</text>
        <text x="278" y="74" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-r)">ผลงานตกต่ำเรื้อรัง</text>`,
      attractivenessPrinciple: `
        <path d="M 32 74 Q 90 68 132 30 Q 158 22 184 36 Q 212 20 236 38 Q 258 26 280 36" fill="none" stroke="var(--st2-v, var(--st2-vio))" stroke-width="2.5"/>
        <line x1="28" y1="22" x2="284" y2="22" stroke="var(--st2-b)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="280" y="16" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-b)">สลับกันแตะข้อจำกัด #1, #2</text>`,
      fixesThatFail: `
        <path d="M 32 54 Q 62 34 86 58 Q 112 72 134 40 Q 156 26 180 54 Q 204 20 232 48 Q 256 14 282 28" fill="none" stroke="var(--st2-r)" stroke-width="2.5"/>
        <text x="38" y="24" font-size="8.5" font-weight="700" fill="var(--st2-b)">ลงชั่วคราว</text>
        <text x="278" y="16" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-r)">กลับมาหนักกว่าเดิม ↑</text>`,
      shiftingTheBurden: `
        <path d="M 32 58 Q 70 40 100 58 T 180 56 T 280 52" fill="none" stroke="var(--st2-b)" stroke-width="2.2"/>
        <path d="M 32 36 Q 130 40 205 60 T 280 76" fill="none" stroke="var(--st2-r)" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="280" y="45" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-b)">อาการดูสงบชั่วคราว</text>
        <text x="280" y="72" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-r)">ศักยภาพแก้เองดิ่งลง ↓</text>`,
      erodingGoals: `
        <path d="M 32 22 L 88 22 L 150 38 L 210 52 L 280 62" fill="none" stroke="var(--st2-delay)" stroke-width="2.4" stroke-dasharray="5 3"/>
        <path d="M 32 62 L 120 62 L 200 66 L 280 68" fill="none" stroke="var(--st2-b)" stroke-width="2.3"/>
        <text x="278" y="46" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-delay)">เป้าหมายไหลลง ↓</text>
        <text x="278" y="78" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-b)">ผลงานจริงไม่ดีขึ้น</text>`,
      capabilityTrap: `
        <path d="M 32 34 Q 70 28 96 42 Q 160 66 280 76" fill="none" stroke="var(--st2-r)" stroke-width="2.4"/>
        <path d="M 32 34 Q 74 52 108 46 Q 170 22 280 14" fill="none" stroke="var(--st2-exit)" stroke-width="2.6"/>
        <text x="278" y="34" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-exit)">Work Smarter (แย่ก่อนดี!)</text>
        <text x="278" y="61" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-r)">Work Harder (ดิ่งถาวร)</text>`,
      escalation: `
        <path d="M 32 68 Q 92 60 156 40 T 280 14" fill="none" stroke="var(--st2-r)" stroke-width="2.5"/>
        <path d="M 32 76 Q 92 68 156 48 T 280 22" fill="none" stroke="var(--st2-b)" stroke-width="2.3" stroke-dasharray="4 3"/>
        <text x="150" y="24" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--st2-r)">A และ B เร่งโต้ตอบกันพุ่งขึ้นไม่หยุด</text>`,
      successToSuccessful: `
        <path d="M 32 48 Q 130 40 280 14" fill="none" stroke="var(--st2-exit)" stroke-width="2.5"/>
        <path d="M 32 52 Q 130 62 280 78" fill="none" stroke="var(--st2-r)" stroke-width="2.5"/>
        <text x="278" y="28" text-anchor="end" font-size="8.8" font-weight="700" fill="var(--st2-exit)">ผู้ชนะ (A) โตเร่ง</text>
        <text x="278" y="72" text-anchor="end" font-size="8.8" font-weight="700" fill="var(--st2-r)">ผู้แพ้ (B) ฝ่อลง</text>`,
      tragedyOfCommons: `
        <path d="M 32 72 Q 120 48 188 18 Q 222 14 246 42 Q 264 68 282 78" fill="none" stroke="var(--st2-r)" stroke-width="2.5"/>
        <path d="M 32 22 L 155 24 Q 205 32 232 58 Q 252 74 282 80" fill="none" stroke="var(--st2-b)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="115" y="34" font-size="8.5" font-weight="700" fill="var(--st2-r)">ผลรวมพุ่ง</text>
        <text x="278" y="34" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-b)">ทรัพยากรล่มสลาย ↓</text>`,
      accidentalAdversaries: `
        <path d="M 32 34 Q 84 26 116 48 Q 160 66 280 74" fill="none" stroke="var(--st2-r)" stroke-width="2.4"/>
        <path d="M 32 42 Q 84 36 116 54 Q 160 70 280 78" fill="none" stroke="var(--st2-b)" stroke-width="2.2" stroke-dasharray="4 3"/>
        <text x="278" y="28" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--st2-r)">จากร่วมมือ → ขัดแย้ง &amp; ตกคู่</text>`
    };
    return `<svg viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg">${ax}${maps[kind] || ""}</svg>`;
  }

  // Each book example has its own variables, delays and loop numbers.
  // Keep them separate from the editable fieldwork diagrams.
  function bookDiagram(data, uid = "st2-book") {
    const graph = {
      viewBox: data.viewBox,
      nodes: data.nodes.map(([x,y,label,w,en]) => ({...variable(x,y,label,w), en})),
      edges: data.edges.map(link => edge(...link)),
      loops: data.loops.map(([id,x,y,route,name,en]) => loop(id,x,y,route,name,true,en))
    };
    const checks = prepareGraph(graph);
    for (const {id,type} of checks) {
      if (!id.startsWith(type)) throw new Error(data.title + " · " + id + " ≠ " + type);
    }
    return { graph, render: (step = 99) => renderGraph(graph, uid, { step }) };
  }

  root.RACM_ST2_SVG = {
    bookDiagram,
    graphs,
    sequenceDiagram,
    renderCLD,
    renderIntake,
    illustratedLoop,
    renderBOT,
    LOOP_CHECKS
  };
})(typeof window !== "undefined" ? window : globalThis);
