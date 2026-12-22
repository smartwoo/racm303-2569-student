/* Teaching adaptation of A CLD of Alma’s Work, Borwornsom Leerapan.
   Causal Loop Diagram (CLD) & Systems Archetypes, 19 Sep 2023, slides 21–33.
   The eight stills below are from Alma, © The University of Melbourne. */
(function (root) {
  "use strict";
  const videoUrl = "https://drive.google.com/file/d/1M8iQibPFseudeTPv0XKQIl2QrsF0vAH-/view?usp=sharing";
  const source = "ดัดแปลงจาก A CLD of Alma’s Work · รศ.ดร.นพ.บวรศม ลีระพันธ์ · CLD & Systems Archetypes (2566) สไลด์ 21–33 และเอกสาร RACM303 (2568) หน้า 25";
  const labels = [
    "การจัดวัคซีนฟรี\nโดยภาครัฐ", "จำนวนที่ฉีดได้จริง\nในสถานพยาบาลรัฐ",
    "ระดับภูมิคุ้มกัน\nของประชากร", "ระดับการระบาด\nของโรคติดเชื้อ",
    "ความต้องการวัคซีนฟรี\nในสถานพยาบาลรัฐ", "ภาระงานของบุคลากร\nในสถานพยาบาลรัฐ",
    "เวลารอฉีดวัคซีน", "การจ่ายค่าวัคซีน\nของประกันเอกชน",
    "ความรุนแรงของน้ำท่วม", "ความล่าช้าในการจัดส่ง\nเวชภัณฑ์",
    "เวลารอของผู้ป่วย\nโรคอื่น", "ความต้องการรักษา\nที่ยังไม่ได้รับการตอบสนอง",
    "ความพึงพอใจในงาน\nของบุคลากร", "ภาวะหมดไฟและ\nการลาออกของบุคลากร"
  ];
  // Original CLD terminology. Explicit line breaks keep the text clear of arrows.
  const labelEn = [
    "Free vaccination\nby the government", "Vaccinations delivered\nat public facilities",
    "Immunity in the population", "Outbreak of\ninfectious diseases",
    "Demand for free vaccines\nat public facilities", "Health worker workload\nat public facilities",
    "Waiting time for vaccination", "Private insurance\npayments for vaccines",
    "Flood severity", "Delays in medical\nsupply delivery",
    "Waiting time for\nother patients", "Unmet health needs",
    "Health worker job satisfaction", "Health worker burnout\nand turnover"
  ];
  // One source of truth for both views. The final map has no direct 0 → 3 link.
  // The fourth value controls only the curvature on the combined map.
  const links = [
    [0,1,"+",57], [1,2,"+",55], [2,3,"−",49], [3,0,"+",57],
    [0,4,"+",17], [4,5,"+",43], [5,6,"+",19], [6,1,"−",48],
    [0,7,"−",46], [7,4,"−",59],
    [8,9,"+",62], [9,6,"+",-61],
    [5,10,"+",31], [10,11,"+",75], [11,5,"+",33],
    [5,12,"−",75], [12,13,"−",56], [13,5,"+",17]
  ];
  // Fan the links out around the workload and demand boxes so the arcs
  // of R1, R3 and R4 have separate entrances and exits.
  const overviewPorts = {
    "0-4": [1, .17, -1, -.2],
    "5-6": [-1, -.15, 1, -.18],
    "5-10": [.77, -1, -1, -.14],
    "11-5": [-1, .44, 1, .45],
    "13-5": [-.08, -1, -.76, 1]
  };
  const routes = {
    B1: [0,1,2,3],
    R1: [0,4,5,6,1,2,3],
    R2: [0,7,4,5,6,1,2,3],
    R3: [5,10,11],
    R4: [5,12,13]
  };
  const positions = {
    0:[435,213,158], 1:[250,366], 2:[103,213,150], 3:[252,54],
    4:[750,249,198], 5:[733,427,198], 6:[438,456,160], 7:[614,56],
    8:[116,683,204], 9:[299,565,194], 10:[1112,255], 11:[1115,578,222],
    12:[779,697,194], 13:[532,621,202]
  };
  const loopCenters = { B1:[266,188], R1:[552,328], R2:[604,129], R3:[1003,398], R4:[694,517] };
  const b1 = {0:[538,202], 1:[325,355], 2:[112,202], 3:[325,51]};
  const shared = {
    0:[278,51,164], 7:[513,51,170], 4:[671,154,194], 5:[668,320,194],
    6:[495,433,172], 1:[256,433], 2:[106,316], 3:[106,155]
  };
  const scenes = [
    {
      time:"00:42", title:"แจกวัคซีนฟรีแล้วการระบาดจะลดทันทีหรือ?", name:"ลองตรวจลูกศรลัด",
      observed:"Alma เล่าถึงความเชื่อว่าเมื่อทำ X ก็จะได้ Y เสมอ ลองแทน X ด้วยนโยบายวัคซีนฟรี และ Y ด้วยระดับการระบาด",
      ask:"ระหว่างประกาศให้ฉีดฟรีกับคนป่วยน้อยลง มีอะไรต้องเกิดขึ้นก่อน?",
      mechanism:"กากบาทชี้ว่าลูกศรลัดนี้ข้ามกลไกสำคัญ ต้องอธิบายก่อนว่ามีคนได้ฉีดจริงและเกิดภูมิคุ้มกันอย่างไร จึงตัดเส้นนี้ออกจากแผนภาพรวม",
      test:"ถ้าประกาศให้ฉีดฟรี แต่ยังไม่มีใครได้รับวัคซีน จะเกิดผลต่อการระบาดผ่านทางนี้ไหม?",
      points:{0:[133,206],3:[517,206]}, shortcut:true
    },
    {
      time:"01:11", title:"จากสิทธิฉีดฟรีไปถึงภูมิคุ้มกัน", name:"ผลที่คาดจากมาตรการ",
      observed:"หลังไข้หวัดใหญ่ระบาด รัฐให้ประชาชนรับวัคซีนฟรีที่โรงพยาบาลรัฐ และจ่ายค่าตอบแทนให้พยาบาลที่ฉีดวัคซีน",
      ask:"นโยบาย จำนวนที่ฉีดได้จริง และภูมิคุ้มกันของประชากร ต่างกันอย่างไร?",
      mechanism:"เมื่อปัจจัยอื่นคงที่ การจัดวัคซีนฟรีเอื้อให้ฉีดได้จริงมากขึ้น ยิ่งฉีดได้มาก ระดับภูมิคุ้มกันของประชากรก็มีแนวโน้มสูงขึ้น",
      test:"จะใช้ข้อมูลใดแยกจำนวนคนที่มีสิทธิออกจากจำนวนคนที่ได้รับวัคซีนจริง?",
      points:{0:b1[0],1:b1[1],2:b1[2]}, add:[0,1], bends:[65,65]
    },
    {
      time:"01:17", title:"อะไรทำให้รัฐต้องเร่งมาตรการอีกครั้ง?", name:"ประสิทธิผลของมาตรการ", id:"B1", en:"Intervention’s effectiveness",
      observed:"ตอนแรก Alma มองว่าการตอบสนองต่อการระบาดครั้งนี้น่าจะทำได้ง่าย",
      ask:"เมื่อภูมิคุ้มกันเพิ่ม การระบาดจะเปลี่ยนอย่างไร แล้วถ้าระบาดมากขึ้น รัฐจะทำอะไรเพิ่ม?",
      mechanism:"ภูมิคุ้มกันที่สูงขึ้นช่วยลดการระบาด ส่วนการระบาดที่รุนแรงขึ้นกระตุ้นให้รัฐจัดวัคซีนฟรีเพิ่ม วง B1 จึงถ่วงการเพิ่มของการระบาด",
      test:"ถ้ารัฐคงปริมาณวัคซีนฟรีเท่าเดิมทุกปี ลูกศรเส้นไหนต้องทบทวน?",
      points:b1, keep:[0,1], add:[2,3], bends:[65,65,65,65]
    },
    {
      time:"01:23", title:"ทำไมคนอยากฉีดมากขึ้น แต่ฉีดได้ไม่ทัน?", name:"เวลารอฉีดวัคซีน", id:"R1", en:"Waiting time for vaccines",
      observed:"มีคนจำนวนมากมาที่โรงพยาบาลรัฐเพื่อขอรับวัคซีนฟรีจนเกิดคิวยาว",
      ask:"ถ้ากำลังคนเท่าเดิม คิวที่ยาวขึ้นอาจย้อนกลับไปกระทบจำนวนที่ฉีดได้จริงอย่างไร?",
      mechanism:"ความต้องการเพิ่มภาระงานและเวลารอ ถ้ารอนานจนฉีดได้น้อยลง ภูมิคุ้มกันก็ลด การระบาดจึงอาจมากขึ้นจนรัฐต้องเร่งจัดวัคซีนฟรีอีก",
      test:"คนรอนานแล้วกลับก่อนฉีดจริงกี่คน และคนเหล่านั้นกลับมาฉีดภายหลังหรือไม่?",
      points:{...shared,7:null}, viewBox:"780 504", keep:[1,2,3], add:[4,5,6,7],
      bends:[44,40,46,66,44,50,12]
    },
    {
      time:"01:33", title:"เมื่อประกันเอกชนหยุดจ่าย ใครมารอเพิ่ม?", name:"การจ่ายของประกันเอกชน", id:"R2", en:"Private insurance payments",
      observed:"คลิปเล่าว่าบริษัทประกันเอกชนหยุดจ่ายค่าวัคซีน ผู้เอาประกันจึงมารับวัคซีนที่โรงพยาบาลรัฐ",
      ask:"เมื่อรัฐจัดวัคซีนฟรีเพิ่ม ประกันเอกชนจะจ่ายมากขึ้นหรือน้อยลง แล้วความต้องการในโรงพยาบาลรัฐจะเปลี่ยนอย่างไร?",
      mechanism:"เมื่อรัฐจัดวัคซีนฟรี ประกันเอกชนอาจจ่ายน้อยลง ยิ่งประกันจ่ายน้อย ความต้องการในภาครัฐยิ่งมาก จากนั้น R2 ย้อนผ่านภาระงาน เวลารอ การฉีด ภูมิคุ้มกัน และการระบาด เช่นเดียวกับ R1",
      test:"มีผู้มารับบริการเพิ่มจากกลุ่มที่เดิมใช้สิทธิประกันเอกชนเท่าไร?",
      points:shared, viewBox:"780 504", keep:[1,2,3,5,6,7], add:[8,9],
      bends:[44,40,46,44,50,12,12,49]
    },
    {
      time:"01:41", title:"น้ำท่วมเข้ามาเปลี่ยนระบบตรงไหน?", name:"เหตุสะเทือนระบบจากภายนอก",
      observed:"น้ำท่วมถนนจนรถส่งวัคซีนไปไม่ถึงบางพื้นที่ในเขตที่ Alma ดูแล",
      ask:"น้ำท่วมทำให้ขั้นตอนไหนล่าช้า และไปเพิ่มเวลารอของใคร? มีลูกศรย้อนกลับมาทำให้น้ำท่วมอีกไหม?",
      mechanism:"น้ำท่วมทำให้การจัดส่งเวชภัณฑ์ล่าช้า จึงเพิ่มเวลารอฉีดวัคซีน จุดนี้เป็นเหตุสะเทือนจากภายนอก (Systems Shock) ที่เข้ามาใน R1 และ R2",
      test:"จะเทียบวันส่งของกับเวลารออย่างไร เพื่อแยกปัญหาการขนส่งออกจากปัญหากำลังคน?",
      points:{8:[127,298,202],9:[325,88,200],6:[534,298,172]}, known:[6], add:[10,11], bends:[69,69]
    },
    {
      time:"01:28", title:"ย้อนดูคิวเดิม แล้วผู้ป่วยโรคอื่นล่ะ?", name:"คุณภาพการให้บริการ", id:"R3", en:"Quality of health service delivery",
      observed:"แพทย์และพยาบาลต้องละจากงานอื่นมาช่วยฉีดวัคซีน ผู้ป่วยโรคอื่นจึงไม่ได้รับการดูแลบางส่วน",
      ask:"งานที่เลื่อนออกไปวันนี้ จะย้อนกลับมาเพิ่มภาระงานของทีมเดิมในวันหน้าได้อย่างไร?",
      mechanism:"ภาระงานที่สูงทำให้ผู้ป่วยโรคอื่นรอนานขึ้น หากความต้องการรักษาที่ยังไม่ได้รับการตอบสนองสะสม งานที่ต้องดูแลต่อก็เพิ่มขึ้นอีก",
      test:"มีคนไข้กลุ่มใดต้องกลับมาซ้ำหรือมีอาการหนักขึ้นหลังจากรอ?",
      points:{5:[126,208,198],10:[461,74],11:[475,340,224]}, known:[5], add:[12,13,14], bends:[92,78,95]
    },
    {
      time:"01:49", title:"ภาระงานย้อนกลับมาที่ทีมอย่างไร?", name:"ขวัญกำลังใจของบุคลากร", id:"R4", en:"Health workforce morale",
      observed:"Alma ต้องรับมือกับเจ้าหน้าที่ที่ไม่พอใจเพราะพลาดค่าตอบแทน คลิปไม่ได้บอกว่ามีใครลาออกจริง",
      ask:"เมื่อภาระงานสูงขึ้น ความพอใจในงานจะเป็นอย่างไร และถ้ามีคนหมดไฟหรือลาออก ใครจะรับงานต่อ?",
      mechanism:"แผนภาพเสนอว่าภาระงานที่เพิ่มลดความพอใจในงาน ความพอใจที่ลดอาจเพิ่มภาวะหมดไฟและการลาออก งานจึงกลับมากระจุกตัวที่คนที่เหลือ",
      test:"มีหลักฐานอะไรที่แยกความไม่พอใจเรื่องค่าตอบแทนออกจากความเหนื่อยล้าเพราะภาระงาน?",
      points:{5:[325,48,198],12:[509,289,198],13:[141,289,204]}, known:[5], add:[15,16,17], bends:[77,86,77]
    }
  ];
  function focus(s, index) {
    const keep = s.keep || [];
    const known = (s.known || []).concat(keep.flatMap(i => links[i].slice(0,2)));
    const tone = s.id ? s.id[0].toLowerCase() : "k";
    const path = s.shortcut ? [[0,3,"−",80,"k",{crossed:true}]] :
      keep.concat(s.add).map((i, j) => {
        const [from,to,sign] = links[i];
        const ports = i === 7 ? [-1, .32, 1, .22] : i === 8 ? [1, .25, -1, .25] : null;
        return [from,to,sign,s.bends[j],tone,{known:j < keep.length, ports}];
      });
    const points = Object.fromEntries(Object.entries(s.points).filter(([,p]) => p));
    const [x,y] = s.viewBox ? [390,222] : [s.id === "R3" ? 345 : 325,184];
    return root.RACM_ST2_SVG.sequenceDiagram({
      uid:"alma-" + index, labels, labelEn, positions:points, viewBox:s.viewBox || "650 406",
      links:path, known, loops:s.id ? [[s.id,x,y,routes[s.id],s.name,false,s.en]] : []
    });
  }

  const diagrams = scenes.map((s, i) => {
    s.image = "assets/alma/vaccine-0" + (i + 1) + ".webp";
    const diagram = focus(s, i);
    s.steps = diagram.steps;
    s.labels = labels;
    return diagram;
  });

  // Reuse the very same directed links. The two insurance links replace
  // the direct demand link only when tracing R2, not in the overall CLD.
  function overview(index = scenes.length - 1, highlight = "") {
    const stages = scenes.slice(1, index + 1);
    const ids = stages.flatMap(s => s.add);
    const nodes = new Set(ids.flatMap(i => links[i].slice(0,2)));
    const route = routes[highlight] || [];
    const path = ids.map(i => {
      const [from,to,sign,bend] = links[i];
      const j = route.indexOf(from);
      const active = j >= 0 && route[(j+1) % route.length] === to;
      const shock = i === 10 || i === 11;
      const tone = highlight ? active ? highlight[0].toLowerCase() : shock && highlight === "shock" ? "d" : "k"
        : shock ? "d" : i < 4 ? "b" : "r";
      return [from,to,sign,bend,tone,{inside: [4, 6, 13, 14, 17].includes(i), ports: overviewPorts[from + "-" + to]}];
    });
    // Keep the first loop large enough to read before the other branches appear.
    const viewBox = index <= 2 ? "544 415" : index <= 4 ? "870 515" : index === 5 ? "870 742" : "1260 760";
    return root.RACM_ST2_SVG.sequenceDiagram({
      uid:"alma-overview", labels, labelEn, viewBox,
      positions:Object.fromEntries([...nodes].map(i => [i,positions[i]])),
      links:path, loops:stages.filter(s => s.id).map(s => [s.id,...loopCenters[s.id],routes[s.id],s.name,false,s.en])
    }).render();
  }
  // Shared debrief for the live lesson and its print / presentation versions.
  const debrief = [
    {
      title: "นี่คือความซับซ้อนเชิงพลวัต (Dynamic Complexity)",
      lead: "มาตรการเดียวกันอาจให้ผลต่างกันเมื่อเวลาผ่านไป เพราะหลายวงจรทำงานพร้อมกัน และผลบางอย่างต้องใช้เวลากว่าจะปรากฏ",
      items: [
        { scene: 2, heading: "ผลที่ตั้งใจ", body: "รัฐจัดวัคซีนฟรี หวังให้คนได้ฉีดมากขึ้น แต่ต้องรอให้เกิดภูมิคุ้มกันก่อนจึงจะช่วยลดการระบาด" },
        { scene: 3, heading: "ผลที่เกิดขึ้นทันที", body: "คนมาขอฉีดเพิ่มจนคิวยาว ถ้าบางคนรอไม่ไหว จำนวนที่ฉีดได้จริงอาจต่ำกว่าที่คาด" },
        { scene: 6, heading: "ผลที่อาจย้อนกลับมา", body: "เมื่อทีมไปช่วยฉีดวัคซีน ผู้ป่วยโรคอื่นต้องรอ งานที่เลื่อนออกไปอาจกลับมาเพิ่มภาระให้ทีมเดิม" }
      ],
      question: "ถ้าวัดแค่จำนวนคนที่มาขอฉีดวันแรก เราจะพลาดผลอะไรที่อาจเกิดขึ้นในอีกหนึ่งเดือน?"
    },
    {
      title: "ทำไมจึงใช้ CLD อธิบายความซับซ้อนเชิงพลวัต?",
      lead: "CLD ช่วยให้ทีมเห็นว่าต่างคนอธิบายเหตุและผลอย่างไร แล้วเลือกสมมติฐานที่จะตรวจสอบร่วมกัน",
      items: [
        { scene: 2, heading: "มองหาผลที่เกิดช้า", body: "จากการฉีดจริงไปถึงการลดการระบาด ต้องผ่านตัวแปรใด และควรรอนานแค่ไหนจึงวัดผล?" },
        { scene: 3, heading: "เทียบวงจรที่ให้ผลสวนกัน", body: "ทำไมเปิดให้ฉีดฟรีแล้วคนมามากขึ้น แต่เวลารอที่นานขึ้นอาจทำให้ฉีดได้จริงน้อยกว่าที่คาด?" },
        { scene: 6, heading: "ตามผลย้อนกลับแล้วหาหลักฐาน", body: "งานที่เลื่อนวันนี้กลับมาเพิ่มภาระวันหน้าจริงไหม? ลองเทียบจำนวนผู้ป่วยที่เลื่อนนัดกับภาระงานในสัปดาห์ถัดไป" }
      ],
      question: "CLD แสดงสมมติฐาน เราจะเลือกตรวจลูกศรเส้นไหนก่อน และข้อมูลแบบใดจะทำให้เราวาดใหม่?"
    }
  ];
  root.RACM_ST2_ALMA = {
    scenes, videoUrl, source, labels, labelEn, routes, overview, debrief,
    render:(index, step) => diagrams[index].render(step)
  };
})(typeof window !== "undefined" ? window : globalThis);
