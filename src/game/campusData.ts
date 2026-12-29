import { GAME_ASSETS } from './assets';
import { NpcDef, RoomDef, WallRect } from './types';

export const WORLD_WIDTH = 3160;
export const WORLD_HEIGHT = 2260;

export const ROOMS: RoomDef[] = [
  // ================= TOP WING =================
  {
    id: 'principal',
    code: 'A-01',
    name: { bn: 'অধ্যক্ষের কক্ষ', en: "Principal's Chamber" },
    shortTag: { bn: 'অধ্যক্ষ কক্ষ', en: 'Principal' },
    semesterTag: 'HQ',
    x: 80,
    y: 70,
    w: 460,
    h: 410,
    floor: 'wood_office',
    accentColor: '#92400E',
    spawnX: 310,
    spawnY: 360,
    props: [
      { id: 'pr_rug', type: 'rug', x: 170, y: 175, w: 280, h: 170, collidable: false },
      { id: 'pr_desk', type: 'desk_principal', x: 220, y: 195, w: 180, h: 66, collidable: true },
      { id: 'pr_bs1', type: 'bookshelf', x: 105, y: 95, w: 110, h: 42, collidable: true },
      { id: 'pr_bs2', type: 'bookshelf', x: 405, y: 95, w: 110, h: 42, collidable: true },
      { id: 'pr_trophy', type: 'trophy_case', x: 255, y: 95, w: 110, h: 40, collidable: true },
      { id: 'pr_sofa', type: 'sofa', x: 110, y: 310, w: 80, h: 42, collidable: true },
      { id: 'pr_plant', type: 'planter', x: 470, y: 390, w: 40, h: 40, collidable: true },
    ],
  },
  {
    id: 'room101',
    code: 'R-101',
    name: { bn: 'শিশু বিকাশ কক্ষ (Room 101)', en: 'Child Development Hall' },
    shortTag: { bn: 'কক্ষ ১০১ · শিশু বিকাশ', en: 'Room 101 · Child Dev' },
    semesterTag: 'SEM 1',
    x: 560,
    y: 70,
    w: 500,
    h: 410,
    floor: 'terrazzo',
    accentColor: '#1E40AF',
    spawnX: 810,
    spawnY: 380,
    props: [
      { id: 'r1_bb', type: 'blackboard', x: 670, y: 84, w: 280, h: 24, collidable: true },
      { id: 'r1_podium', type: 'podium', x: 782, y: 145, w: 56, h: 40, collidable: true },
      { id: 'r1_d1', type: 'desk_student', x: 615, y: 245, w: 130, h: 40, collidable: true },
      { id: 'r1_d2', type: 'desk_student', x: 875, y: 245, w: 130, h: 40, collidable: true },
      { id: 'r1_d3', type: 'desk_student', x: 615, y: 325, w: 130, h: 40, collidable: true },
      { id: 'r1_d4', type: 'desk_student', x: 875, y: 325, w: 130, h: 40, collidable: true },
      { id: 'r1_chart', type: 'wall_chart', x: 968, y: 88, w: 66, h: 20, collidable: false, label: 'Piaget' },
    ],
  },
  {
    id: 'library',
    code: 'LIB',
    name: { bn: 'কেন্দ্রীয় গ্রন্থাগার', en: 'Central Library' },
    shortTag: { bn: 'গ্রন্থাগার', en: 'Library' },
    semesterTag: 'STUDY',
    x: 1080,
    y: 70,
    w: 520,
    h: 410,
    floor: 'library_oak',
    accentColor: '#0F766E',
    spawnX: 1340,
    spawnY: 380,
    props: [
      { id: 'lib_bs1', type: 'bookshelf', x: 1110, y: 95, w: 120, h: 44, collidable: true },
      { id: 'lib_bs2', type: 'bookshelf', x: 1275, y: 95, w: 130, h: 44, collidable: true },
      { id: 'lib_bs3', type: 'bookshelf', x: 1450, y: 95, w: 120, h: 44, collidable: true },
      { id: 'lib_t1', type: 'globe_table', x: 1150, y: 235, w: 140, h: 66, collidable: true },
      { id: 'lib_t2', type: 'desk_student', x: 1390, y: 235, w: 145, h: 52, collidable: true },
      { id: 'lib_bs4', type: 'bookshelf', x: 1110, y: 350, w: 110, h: 44, collidable: true },
      { id: 'lib_plant', type: 'planter', x: 1525, y: 380, w: 42, h: 42, collidable: true },
    ],
  },
  {
    id: 'room102',
    code: 'R-102',
    name: { bn: 'পদ্ধতি ও পাঠদান কক্ষ (Room 102)', en: 'Pedagogy Hall' },
    shortTag: { bn: 'কক্ষ ১০২ · পেডাগজি', en: 'Room 102 · Pedagogy' },
    semesterTag: 'SEM 2',
    x: 1620,
    y: 70,
    w: 440,
    h: 410,
    floor: 'terrazzo',
    accentColor: '#1D4ED8',
    spawnX: 1840,
    spawnY: 380,
    props: [
      { id: 'r2_sb', type: 'smartboard', x: 1715, y: 84, w: 250, h: 24, collidable: true },
      { id: 'r2_desk', type: 'desk_teacher', x: 1775, y: 145, w: 130, h: 48, collidable: true },
      { id: 'r2_d1', type: 'desk_student', x: 1655, y: 250, w: 120, h: 40, collidable: true },
      { id: 'r2_d2', type: 'desk_student', x: 1905, y: 250, w: 120, h: 40, collidable: true },
      { id: 'r2_d3', type: 'desk_student', x: 1655, y: 330, w: 120, h: 40, collidable: true },
      { id: 'r2_d4', type: 'desk_student', x: 1905, y: 330, w: 120, h: 40, collidable: true },
    ],
  },
  {
    id: 'ict_lab',
    code: 'ICT',
    name: { bn: 'আইসিটি ও স্মার্ট মিডিয়া ল্যাব', en: 'ICT & Smart Media Lab' },
    shortTag: { bn: 'আইসিটি ল্যাব', en: 'ICT Lab' },
    semesterTag: 'SEM 3',
    x: 2080,
    y: 70,
    w: 400,
    h: 410,
    floor: 'ict_grid',
    accentColor: '#0369A1',
    spawnX: 2280,
    spawnY: 380,
    props: [
      { id: 'ict_sb', type: 'smartboard', x: 2150, y: 84, w: 210, h: 24, collidable: true },
      { id: 'ict_srv', type: 'server_rack', x: 2410, y: 100, w: 48, h: 72, collidable: true },
      { id: 'ict_c1', type: 'desk_computer', x: 2115, y: 185, w: 125, h: 48, collidable: true },
      { id: 'ict_c2', type: 'desk_computer', x: 2295, y: 185, w: 125, h: 48, collidable: true },
      { id: 'ict_c3', type: 'desk_computer', x: 2115, y: 285, w: 125, h: 48, collidable: true },
      { id: 'ict_c4', type: 'desk_computer', x: 2295, y: 285, w: 125, h: 48, collidable: true },
    ],
  },

  // ================= CORRIDORS =================
  {
    id: 'upper_corridor',
    code: 'V-N',
    name: { bn: 'উত্তর বারান্দা', en: 'North Veranda' },
    shortTag: { bn: 'উত্তর বারান্দা', en: 'North Corridor' },
    semesterTag: 'WALK',
    x: 80,
    y: 480,
    w: 2400,
    h: 160,
    floor: 'corridor',
    accentColor: '#64748B',
    spawnX: 1280,
    spawnY: 560,
    props: [
      { id: 'cor_p1', type: 'planter', x: 520, y: 500, w: 34, h: 34, collidable: true },
      { id: 'cor_p2', type: 'planter', x: 1045, y: 500, w: 34, h: 34, collidable: true },
      { id: 'cor_p3', type: 'planter', x: 1585, y: 500, w: 34, h: 34, collidable: true },
      { id: 'cor_p4', type: 'planter', x: 2045, y: 500, w: 34, h: 34, collidable: true },
    ],
  },

  // ================= MIDDLE WING =================
  {
    id: 'psych_lab',
    code: 'PSY',
    name: { bn: 'মনোবিজ্ঞান ও কাউন্সেলিং ল্যাব', en: 'Psychology & Guidance Lab' },
    shortTag: { bn: 'মনোবিজ্ঞান ল্যাব', en: 'Psychology Lab' },
    semesterTag: 'SEM 1·4',
    x: 80,
    y: 640,
    w: 520,
    h: 480,
    floor: 'lab_tile',
    accentColor: '#4338CA',
    spawnX: 340,
    spawnY: 960,
    props: [
      { id: 'psy_chart', type: 'wall_chart', x: 190, y: 656, w: 220, h: 22, collidable: false, label: 'MI Theory' },
      { id: 'psy_sofa', type: 'sofa', x: 125, y: 740, w: 120, h: 52, collidable: true },
      { id: 'psy_desk', type: 'desk_teacher', x: 350, y: 745, w: 145, h: 54, collidable: true },
      { id: 'psy_t1', type: 'globe_table', x: 135, y: 920, w: 130, h: 60, collidable: true },
      { id: 'psy_bs', type: 'bookshelf', x: 105, y: 1030, w: 120, h: 40, collidable: true },
      { id: 'psy_plant', type: 'planter', x: 520, y: 1040, w: 40, h: 40, collidable: true },
    ],
  },
  {
    id: 'courtyard',
    code: 'HUB',
    name: { bn: 'মূল প্রাঙ্গণ ও সরস্বতী মূর্তি', en: 'Main Courtyard · Saraswati Statue' },
    shortTag: { bn: 'প্রাঙ্গণ · সরস্বতী মূর্তি', en: 'Courtyard · Saraswati' },
    semesterTag: 'HUB',
    x: 600,
    y: 640,
    w: 1300,
    h: 480,
    floor: 'courtyard',
    accentColor: '#15803D',
    spawnX: 1250,
    spawnY: 960,
    isOutdoor: true,
    props: [
      { id: 'cy_saraswati', type: 'saraswati_statue', x: 755, y: 705, w: 140, h: 120, collidable: true },
      { id: 'cy_flag', type: 'flagpole', x: 1465, y: 710, w: 48, h: 66, collidable: true },
      { id: 'cy_bell', type: 'bell_tower', x: 1105, y: 690, w: 58, h: 52, collidable: true },
      { id: 'cy_palm', type: 'tree_palm', x: 1650, y: 715, w: 72, h: 72, collidable: true },
      { id: 'cy_fountain', type: 'fountain', x: 1190, y: 805, w: 120, h: 110, collidable: true },
      { id: 'cy_notice', type: 'noticeboard', x: 960, y: 690, w: 120, h: 36, collidable: true },
      { id: 'cy_bench1', type: 'bench', x: 750, y: 970, w: 130, h: 34, collidable: true },
      { id: 'cy_bench2', type: 'bench', x: 1580, y: 970, w: 130, h: 34, collidable: true },
      { id: 'cy_pl1', type: 'planter', x: 1045, y: 1010, w: 46, h: 46, collidable: true },
      { id: 'cy_pl2', type: 'planter', x: 1410, y: 1010, w: 46, h: 46, collidable: true },
      { id: 'cy_pl3', type: 'planter', x: 645, y: 720, w: 40, h: 40, collidable: true },
      { id: 'cy_pl4', type: 'planter', x: 1795, y: 960, w: 40, h: 40, collidable: true },
    ],
  },
  {
    id: 'micro_studio',
    code: 'MTS',
    name: { bn: 'মাইক্রো-টিচিং স্টুডিও', en: 'Micro-Teaching Studio' },
    shortTag: { bn: 'মাইক্রো-টিচিং স্টুডিও', en: 'Micro Studio' },
    semesterTag: 'SEM 2',
    x: 1900,
    y: 640,
    w: 580,
    h: 480,
    floor: 'studio_slate',
    accentColor: '#B45309',
    spawnX: 2150,
    spawnY: 960,
    props: [
      { id: 'ms_bb', type: 'blackboard', x: 2040, y: 656, w: 300, h: 24, collidable: true },
      { id: 'ms_podium', type: 'podium', x: 2162, y: 725, w: 58, h: 40, collidable: true },
      { id: 'ms_cam', type: 'tripod_camera', x: 2370, y: 890, w: 38, h: 38, collidable: true },
      { id: 'ms_d1', type: 'desk_student', x: 2020, y: 900, w: 120, h: 42, collidable: true },
      { id: 'ms_d2', type: 'desk_student', x: 2180, y: 900, w: 120, h: 42, collidable: true },
      { id: 'ms_plant', type: 'planter', x: 2405, y: 1040, w: 42, h: 42, collidable: true },
    ],
  },

  // ================= LOWER CORRIDOR =================
  {
    id: 'lower_corridor',
    code: 'V-S',
    name: { bn: 'দক্ষিণ বারান্দা', en: 'South Veranda' },
    shortTag: { bn: 'দক্ষিণ বারান্দা', en: 'South Corridor' },
    semesterTag: 'WALK',
    x: 80,
    y: 1120,
    w: 2400,
    h: 140,
    floor: 'corridor',
    accentColor: '#64748B',
    spawnX: 1280,
    spawnY: 1190,
    props: [
      { id: 'lc_p1', type: 'planter', x: 745, y: 1140, w: 34, h: 34, collidable: true },
      { id: 'lc_p2', type: 'planter', x: 1465, y: 1140, w: 34, h: 34, collidable: true },
    ],
  },

  // ================= BOTTOM WING =================
  {
    id: 'canteen',
    code: 'CAF',
    name: { bn: 'ক্যান্টিন ও বিশ্রাম কক্ষ', en: 'Campus Canteen & Chai Corner' },
    shortTag: { bn: 'ক্যান্টিন · চা', en: 'Canteen' },
    semesterTag: 'REST',
    x: 80,
    y: 1260,
    w: 680,
    h: 390,
    floor: 'canteen_check',
    accentColor: '#C2410C',
    spawnX: 420,
    spawnY: 1360,
    props: [
      { id: 'caf_cnt', type: 'counter_chai', x: 130, y: 1555, w: 310, h: 58, collidable: true },
      { id: 'caf_t1', type: 'desk_canteen', x: 140, y: 1360, w: 120, h: 66, collidable: true },
      { id: 'caf_t2', type: 'desk_canteen', x: 540, y: 1360, w: 120, h: 66, collidable: true },
      { id: 'caf_t3', type: 'desk_canteen', x: 540, y: 1495, w: 120, h: 66, collidable: true },
      { id: 'caf_pl', type: 'planter', x: 690, y: 1580, w: 40, h: 40, collidable: true },
    ],
  },
  {
    id: 'inclusive_room',
    code: 'INC',
    name: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা ও চারুকলা কক্ষ', en: 'Inclusive & Art Resource Room' },
    shortTag: { bn: 'অন্তর্ভুক্তিমূলক কক্ষ', en: 'Inclusive Room' },
    semesterTag: 'SEM 4',
    x: 780,
    y: 1260,
    w: 700,
    h: 390,
    floor: 'art_terracotta',
    accentColor: '#047857',
    spawnX: 1130,
    spawnY: 1360,
    props: [
      { id: 'inc_wt', type: 'wheelchair_table', x: 1030, y: 1415, w: 160, h: 86, collidable: true },
      { id: 'inc_e1', type: 'easel', x: 840, y: 1410, w: 44, h: 44, collidable: true },
      { id: 'inc_e2', type: 'easel', x: 1350, y: 1410, w: 44, h: 44, collidable: true },
      { id: 'inc_bs', type: 'bookshelf', x: 820, y: 1575, w: 160, h: 42, collidable: true },
      { id: 'inc_pl', type: 'planter', x: 1390, y: 1565, w: 42, h: 42, collidable: true },
    ],
  },
  {
    id: 'exam_hall',
    code: 'EXM',
    name: { bn: 'পরীক্ষা ও সেমিনার হল', en: 'Examination & Seminar Hall' },
    shortTag: { bn: 'পরীক্ষা ও সেমিনার হল', en: 'Exam Hall' },
    semesterTag: 'EXAM',
    x: 1500,
    y: 1260,
    w: 980,
    h: 390,
    floor: 'exam_parquet',
    accentColor: '#7C2D12',
    spawnX: 1990,
    spawnY: 1360,
    props: [
      { id: 'ex_rug', type: 'rug', x: 1740, y: 1525, w: 500, h: 90, collidable: false },
      { id: 'ex_pod', type: 'podium', x: 1960, y: 1540, w: 62, h: 44, collidable: true },
      { id: 'ex_d1', type: 'desk_exam', x: 1590, y: 1395, w: 96, h: 42, collidable: true },
      { id: 'ex_d2', type: 'desk_exam', x: 1735, y: 1395, w: 96, h: 42, collidable: true },
      { id: 'ex_d3', type: 'desk_exam', x: 2150, y: 1395, w: 96, h: 42, collidable: true },
      { id: 'ex_d4', type: 'desk_exam', x: 2295, y: 1395, w: 96, h: 42, collidable: true },
      { id: 'ex_d5', type: 'desk_exam', x: 1590, y: 1490, w: 96, h: 42, collidable: true },
      { id: 'ex_d6', type: 'desk_exam', x: 2295, y: 1490, w: 96, h: 42, collidable: true },
      { id: 'ex_pl1', type: 'planter', x: 1530, y: 1580, w: 42, h: 42, collidable: true },
      { id: 'ex_pl2', type: 'planter', x: 2405, y: 1580, w: 42, h: 42, collidable: true },
    ],
  },
  // ================= EAST MONSOON OUTREACH VILLAGE =================
  {
    id: 'village',
    code: 'VLG',
    name: { bn: 'Outreach Village · Monsoon Health Camp', en: 'Outreach Village · Monsoon Health Camp' },
    shortTag: { bn: 'Monsoon Village', en: 'Monsoon Village' },
    semesterTag: 'RAIN',
    x: 2500,
    y: 440,
    w: 580,
    h: 860,
    floor: 'village_earth',
    accentColor: '#0F766E',
    spawnX: 2630,
    spawnY: 880,
    isOutdoor: true,
    props: [
      { id: 'vl_banner', type: 'village_banner', x: 2545, y: 470, w: 220, h: 40, collidable: false },
      { id: 'vl_hut1', type: 'hut', x: 2860, y: 515, w: 165, h: 120, collidable: true },
      { id: 'vl_hut2', type: 'hut', x: 2860, y: 1040, w: 165, h: 120, collidable: true },
      { id: 'vl_stall', type: 'mosquito_net_stall', x: 2610, y: 760, w: 145, h: 74, collidable: true },
      { id: 'vl_pump', type: 'handpump', x: 2920, y: 790, w: 56, h: 56, collidable: true },
      { id: 'vl_puddle1', type: 'puddle_stagnant', x: 2770, y: 650, w: 92, h: 54, collidable: false },
      { id: 'vl_puddle2', type: 'puddle_stagnant', x: 2740, y: 950, w: 102, h: 58, collidable: false },
      { id: 'vl_drain', type: 'drain_clean', x: 2540, y: 930, w: 118, h: 28, collidable: false },
      { id: 'vl_tree1', type: 'tree_palm', x: 2975, y: 650, w: 72, h: 72, collidable: true },
      { id: 'vl_tree2', type: 'tree_palm', x: 2530, y: 1150, w: 72, h: 72, collidable: true },
    ],
  },
  // ================= SOUTH CULTURAL & SPORTS PROMENADE =================
  {
    id: 'south_promenade',
    code: 'V-A',
    name: { bn: 'দক্ষিণ সাংস্কৃতিক বারান্দা', en: 'South Cultural Promenade' },
    shortTag: { bn: 'দক্ষিণ প্রোমেনাড', en: 'South Promenade' },
    semesterTag: 'WALK',
    x: 80,
    y: 1668,
    w: 3000,
    h: 112,
    floor: 'corridor',
    accentColor: '#475569',
    spawnX: 1100,
    spawnY: 1724,
    props: [
      { id: 'sp_p1', type: 'planter', x: 670, y: 1685, w: 34, h: 34, collidable: true },
      { id: 'sp_p2', type: 'planter', x: 1490, y: 1685, w: 34, h: 34, collidable: true },
      { id: 'sp_p3', type: 'planter', x: 2070, y: 1685, w: 34, h: 34, collidable: true },
    ],
  },
  // ================= NEW SOUTH ANNEX WING (4 BRAND-NEW LOCATIONS!) =================
  {
    id: 'science_lab',
    code: 'SCI',
    name: { bn: 'বিজ্ঞান ও টিএলএম ল্যাব', en: 'Science & TLM Lab' },
    shortTag: { bn: 'বিজ্ঞান ও টিএলএম ল্যাব', en: 'Science Lab' },
    semesterTag: 'NEW',
    x: 80,
    y: 1780,
    w: 600,
    h: 390,
    floor: 'science_lab',
    accentColor: '#0284C7',
    spawnX: 380,
    spawnY: 1880,
    props: [
      { id: 'sci_t1', type: 'globe_table', x: 140, y: 1900, w: 140, h: 66, collidable: true },
      { id: 'sci_t2', type: 'desk_computer', x: 460, y: 1900, w: 140, h: 52, collidable: true },
      { id: 'sci_bs1', type: 'bookshelf', x: 120, y: 2085, w: 150, h: 42, collidable: true },
      { id: 'sci_bs2', type: 'bookshelf', x: 440, y: 2085, w: 150, h: 42, collidable: true },
      { id: 'sci_pl', type: 'planter', x: 350, y: 2100, w: 40, h: 40, collidable: true },
    ],
  },
  {
    id: 'auditorium',
    code: 'AUD',
    name: { bn: 'সেমিনার ও অডিটোরিয়াম হল', en: 'Seminar & Auditorium Hall' },
    shortTag: { bn: 'অডিটোরিয়াম ও মঞ্চ', en: 'Auditorium' },
    semesterTag: 'STAGE',
    x: 700,
    y: 1780,
    w: 800,
    h: 390,
    floor: 'stage_velvet',
    accentColor: '#991B1B',
    spawnX: 1100,
    spawnY: 1880,
    props: [
      { id: 'aud_rug', type: 'rug', x: 880, y: 2010, w: 440, h: 110, collidable: false },
      { id: 'aud_pod', type: 'podium', x: 1068, y: 2030, w: 64, h: 44, collidable: true },
      { id: 'aud_b1', type: 'bench', x: 760, y: 1920, w: 150, h: 34, collidable: true },
      { id: 'aud_b2', type: 'bench', x: 1290, y: 1920, w: 150, h: 34, collidable: true },
      { id: 'aud_pl1', type: 'planter', x: 740, y: 2085, w: 42, h: 42, collidable: true },
      { id: 'aud_pl2', type: 'planter', x: 1418, y: 2085, w: 42, h: 42, collidable: true },
    ],
  },
  {
    id: 'music_studio',
    code: 'ART',
    name: { bn: 'সংগীত, নাটক ও চারুকলা স্টুডিও', en: 'Music, Drama & Art Studio' },
    shortTag: { bn: 'মিউজিক ও আর্ট স্টুডিও', en: 'Music & Art' },
    semesterTag: 'EPC 2',
    x: 1520,
    y: 1780,
    w: 560,
    h: 390,
    floor: 'music_marble',
    accentColor: '#7E22CE',
    spawnX: 1800,
    spawnY: 1880,
    props: [
      { id: 'mus_rug', type: 'rug', x: 1690, y: 1955, w: 220, h: 120, collidable: false },
      { id: 'mus_e1', type: 'easel', x: 1575, y: 1930, w: 44, h: 44, collidable: true },
      { id: 'mus_e2', type: 'easel', x: 1980, y: 1930, w: 44, h: 44, collidable: true },
      { id: 'mus_bs', type: 'bookshelf', x: 1560, y: 2090, w: 140, h: 40, collidable: true },
      { id: 'mus_sofa', type: 'sofa', x: 1900, y: 2080, w: 120, h: 46, collidable: true },
    ],
  },
  {
    id: 'sports_ground',
    code: 'PLY',
    name: { bn: 'খেলার মাঠ ও যোগা প্রাঙ্গণ', en: 'Sports Ground & Yoga Lawn' },
    shortTag: { bn: 'খেলার মাঠ ও যোগা', en: 'Sports Ground' },
    semesterTag: 'EPC 4',
    x: 2100,
    y: 1780,
    w: 980,
    h: 390,
    floor: 'turf_sports',
    accentColor: '#15803D',
    spawnX: 2590,
    spawnY: 1890,
    isOutdoor: true,
    props: [
      { id: 'spg_t1', type: 'tree_banyan', x: 2920, y: 1835, w: 96, h: 96, collidable: true },
      { id: 'spg_t2', type: 'tree_palm', x: 2150, y: 2060, w: 72, h: 72, collidable: true },
      { id: 'spg_b1', type: 'bench', x: 2210, y: 1845, w: 140, h: 34, collidable: true },
      { id: 'spg_b2', type: 'bench', x: 2660, y: 2090, w: 140, h: 34, collidable: true },
      { id: 'spg_pump', type: 'handpump', x: 2955, y: 2065, w: 54, h: 54, collidable: true },
    ],
  },
];

// Thick architectural walls with generous doorways (120-160px wide) so mobile movement is silky smooth
const T = 18;
export const WALLS: WallRect[] = [
  // Outer Campus Perimeter (East wall opens at corridors for Monsoon Village gate!)
  { x: 60, y: 52, w: 2440, h: T, kind: 'brick' },
  // South wall of bottom wing with 3 wide archway gates down to South Promenade (gaps: 560..680, 1210..1330, 1720..1860)
  { x: 60, y: 1650, w: 500, h: T, kind: 'brick' },
  { x: 680, y: 1650, w: 530, h: T, kind: 'brick' },
  { x: 1330, y: 1650, w: 390, h: T, kind: 'brick' },
  { x: 1860, y: 1650, w: 640, h: T, kind: 'brick' },
  { x: 60, y: 52, w: T, h: 2136, kind: 'brick' },
  // East wall segments leaving open gates at y: 495..625 and y: 1135..1245
  { x: 2480, y: 52, w: T, h: 443, kind: 'brick' },
  { x: 2480, y: 625, w: T, h: 510, kind: 'brick' },
  { x: 2480, y: 1245, w: T, h: 423, kind: 'brick' },
  // Village soft bamboo/hedge boundary (south gate at x: 2660..2820 leads straight to Sports Ground!)
  { x: 2498, y: 426, w: 596, h: 16, kind: 'hedge' },
  { x: 2498, y: 1296, w: 162, h: 16, kind: 'hedge' },
  { x: 2820, y: 1296, w: 274, h: 16, kind: 'hedge' },
  { x: 3078, y: 426, w: 18, h: 1762, kind: 'hedge' },

  // Vertical Dividers — Top Wing (y: 70..480)
  { x: 540, y: 70, w: 20, h: 410, kind: 'interior' },
  { x: 1060, y: 70, w: 20, h: 410, kind: 'interior' },
  { x: 1600, y: 70, w: 20, h: 410, kind: 'interior' },
  { x: 2060, y: 70, w: 20, h: 410, kind: 'interior' },

  // South Wall of Top Wing (with generous centered doorways into Upper Corridor)
  // principal door: 250..370
  { x: 80, y: 468, w: 170, h: T, kind: 'brick' },
  { x: 370, y: 468, w: 170, h: T, kind: 'brick' },
  // room101 door: 750..870
  { x: 560, y: 468, w: 190, h: T, kind: 'brick' },
  { x: 870, y: 468, w: 190, h: T, kind: 'brick' },
  // library door: 1280..1400
  { x: 1080, y: 468, w: 200, h: T, kind: 'brick' },
  { x: 1400, y: 468, w: 200, h: T, kind: 'brick' },
  // room102 door: 1780..1900
  { x: 1620, y: 468, w: 160, h: T, kind: 'brick' },
  { x: 1900, y: 468, w: 160, h: T, kind: 'brick' },
  // ict_lab door: 2220..2340
  { x: 2080, y: 468, w: 140, h: T, kind: 'brick' },
  { x: 2340, y: 468, w: 140, h: T, kind: 'brick' },

  // Middle Wing — Psych Lab enclosure (openings: north 280..400, east 820..940, south 280..400)
  { x: 80, y: 632, w: 200, h: T, kind: 'brick' },
  { x: 400, y: 632, w: 200, h: T, kind: 'brick' },
  { x: 586, y: 632, w: T, h: 188, kind: 'brick' },
  { x: 586, y: 940, w: T, h: 184, kind: 'brick' },
  { x: 80, y: 1106, w: 200, h: T, kind: 'brick' },
  { x: 400, y: 1106, w: 200, h: T, kind: 'brick' },

  // Middle Wing — Micro-Teaching Studio enclosure (openings: north 2130..2250, west 820..940, south 2130..2250)
  { x: 1900, y: 632, w: 230, h: T, kind: 'brick' },
  { x: 2250, y: 632, w: 230, h: T, kind: 'brick' },
  { x: 1894, y: 632, w: T, h: 188, kind: 'brick' },
  { x: 1894, y: 940, w: T, h: 184, kind: 'brick' },
  { x: 1900, y: 1106, w: 230, h: T, kind: 'brick' },
  { x: 2250, y: 1106, w: 230, h: T, kind: 'brick' },

  // Courtyard Heritage Arch Pillars (decorative open framing — wide walkable entrances!)
  { x: 760, y: 636, w: 28, h: 28, kind: 'pillar' },
  { x: 1712, y: 636, w: 28, h: 28, kind: 'pillar' },
  { x: 760, y: 1094, w: 28, h: 28, kind: 'pillar' },
  { x: 1712, y: 1094, w: 28, h: 28, kind: 'pillar' },

  // Vertical Dividers — Bottom Wing (y: 1260..1650)
  { x: 760, y: 1260, w: 20, h: 390, kind: 'interior' },
  { x: 1480, y: 1260, w: 20, h: 390, kind: 'interior' },

  // North Wall of Bottom Wing (with generous doorways into Lower Corridor)
  // canteen door: 360..480
  { x: 80, y: 1256, w: 280, h: T, kind: 'brick' },
  { x: 480, y: 1256, w: 280, h: T, kind: 'brick' },
  // inclusive door: 1070..1190
  { x: 780, y: 1256, w: 290, h: T, kind: 'brick' },
  { x: 1190, y: 1256, w: 290, h: T, kind: 'brick' },
  // exam_hall double door: 1910..2070
  { x: 1500, y: 1256, w: 410, h: T, kind: 'brick' },
  { x: 2070, y: 1256, w: 410, h: T, kind: 'brick' },

  // ================= NEW SOUTH ANNEX WING WALLS (y: 1780..2170) =================
  // Outer South Perimeter
  { x: 60, y: 2170, w: 3036, h: T, kind: 'brick' },
  // Vertical Dividers — South Annex
  { x: 680, y: 1780, w: 20, h: 390, kind: 'interior' },
  { x: 1500, y: 1780, w: 20, h: 390, kind: 'interior' },
  { x: 2080, y: 1780, w: 20, h: 390, kind: 'interior' },
  // North wall of South Annex with generous doorways opening to South Promenade
  // science_lab door: 320..440
  { x: 80, y: 1776, w: 240, h: T, kind: 'brick' },
  { x: 440, y: 1776, w: 240, h: T, kind: 'brick' },
  // auditorium double door: 1020..1180
  { x: 700, y: 1776, w: 320, h: T, kind: 'brick' },
  { x: 1180, y: 1776, w: 320, h: T, kind: 'brick' },
  // music_studio door: 1740..1860
  { x: 1520, y: 1776, w: 220, h: T, kind: 'brick' },
  { x: 1860, y: 1776, w: 220, h: T, kind: 'brick' },
  // sports_ground wide open turf gate: 2510..2670
  { x: 2100, y: 1776, w: 410, h: 16, kind: 'hedge' },
  { x: 2670, y: 1776, w: 410, h: 16, kind: 'hedge' },
];

export const NPCS: NpcDef[] = [
  {
    id: 'principal_sen',
    name: { bn: 'Principal Dr. Goutam Das', en: 'Principal Dr. Goutam Das' },
    role: { bn: 'College Principal', en: 'College Principal' },
    roomId: 'principal',
    x: 310,
    y: 162,
    facing: 'down',
    portrait: GAME_ASSETS.portraitPrincipal,
    appearance: {
      skin: '#C89268',
      hair: '#D1D5DB',
      hairStyle: 'silver',
      top: '#374151',
      bottom: '#1F2937',
      accent: '#991B1B',
      outfit: 'blazer',
      hasGlasses: true,
      hasBeard: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'শৃঙ্খলা ও সহানুভূতি—এই দুই গুণই একজন প্রকৃত শিক্ষকের অলংকার।', en: 'Discipline and empathy are the twin hallmarks of a true teacher.' },
      { bn: 'সব কক্ষ ঘুরে পড়ো, বর্ষাকালে পূর্ব দিকের গ্রামে গিয়ে ডেঙ্গু-ম্যালেরিয়া সচেতনতায় সাহায্য করো!', en: 'Explore every room, and during monsoon visit the East Village to help prevent dengue & malaria!' },
    ],
  },
  {
    id: 'prof_aparna',
    name: { bn: 'Dr. Moumita Mitra', en: 'Dr. Moumita Mitra' },
    role: { bn: 'Asst. Prof. (Bengali)', en: 'Asst. Prof. (Bengali)' },
    roomId: 'room101',
    x: 810,
    y: 192,
    facing: 'down',
    portrait: GAME_ASSETS.portraitProfAparna,
    appearance: {
      skin: '#D69E73',
      hair: '#27272A',
      hairStyle: 'bun',
      top: '#F5EFE6',
      bottom: '#9A3412',
      accent: '#B45309',
      outfit: 'saree',
      hasGlasses: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'প্রতিটি শিশু আলাদা—তাদের শেখার গতি ও ধরন সম্মান করো।', en: 'Every child is unique—respect their pace and way of learning.' },
    ],
  },
  {
    id: 'dr_bose',
    name: { bn: 'Mr. Malay Kanti Acharya', en: 'Mr. Malay Kanti Acharya' },
    role: { bn: 'Teacher in Charge (Foundation)', en: 'Teacher in Charge (Foundation)' },
    roomId: 'psych_lab',
    x: 420,
    y: 825,
    facing: 'down',
    appearance: {
      skin: '#C9966E',
      hair: '#1E293B',
      hairStyle: 'parted',
      top: '#1E3A5F',
      bottom: '#334155',
      accent: '#CBD5E1',
      outfit: 'sweater_shirt',
      hasGlasses: true,
      propInHand: 'tablet',
    },
    idleLines: [
      { bn: 'শিক্ষার্থীর মন বুঝতে পারলেই অর্ধেক পাঠদান সফল হয়।', en: 'Understanding the learner’s mind completes half of teaching.' },
    ],
  },
  {
    id: 'mrs_dutta',
    name: { bn: 'Mr. Gobinda Santra', en: 'Mr. Gobinda Santra' },
    role: { bn: 'Librarian (Library Science)', en: 'Librarian (Library Science)' },
    roomId: 'library',
    x: 1340,
    y: 185,
    facing: 'down',
    stationAction: 'library_practice',
    appearance: {
      skin: '#C89268',
      hair: '#1E293B',
      hairStyle: 'parted',
      top: '#0F766E',
      bottom: '#1E293B',
      accent: '#CCFBF1',
      outfit: 'shirt_pants',
      hasGlasses: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'গ্রন্থাগারে যেকোনো সময় অতিরিক্ত কুইজ অনুশীলন করতে পারো!', en: 'Come by the library desk anytime for bonus practice quizzes!' },
    ],
  },
  {
    id: 'mr_roy',
    name: { bn: 'Mr. Dipak Kumar Manna', en: 'Mr. Dipak Kumar Manna' },
    role: { bn: 'Asst. Prof. (Mathematics & ICT)', en: 'Asst. Prof. (Mathematics & ICT)' },
    roomId: 'ict_lab',
    x: 2275,
    y: 150,
    facing: 'down',
    appearance: {
      skin: '#C48E66',
      hair: '#18181B',
      hairStyle: 'short',
      top: '#0369A1',
      bottom: '#1E293B',
      accent: '#E0F2FE',
      outfit: 'shirt_pants',
      hasLanyard: true,
      propInHand: 'tablet',
    },
    idleLines: [
      { bn: 'প্রযুক্তি কখনো শিক্ষকের বিকল্প নয়, এটি শিক্ষকের সবচেয়ে শক্তিশালী হাতিয়ার।', en: 'Technology never replaces teachers—it empowers them.' },
    ],
  },
  {
    id: 'ms_banerjee',
    name: { bn: 'Mrs. Sonali Paul', en: 'Mrs. Sonali Paul' },
    role: { bn: 'Asst. Prof. (Foundation)', en: 'Asst. Prof. (Foundation)' },
    roomId: 'inclusive_room',
    x: 1110,
    y: 1535,
    facing: 'up',
    appearance: {
      skin: '#D7A47C',
      hair: '#1C1917',
      hairStyle: 'bob',
      top: '#ECFDF5',
      bottom: '#065F46',
      accent: '#059669',
      outfit: 'kurti_dupatta',
      propInHand: 'chalk',
    },
    idleLines: [
      { bn: 'অন্তর্ভুক্তিমূলক শ্রেণিকক্ষ মানে কোনো শিশুই যেন পিছিয়ে না পড়ে।', en: 'An inclusive classroom ensures no child is left behind.' },
    ],
  },
  {
    id: 'chai_dada',
    name: { bn: 'Bandana Didi', en: 'Bandana Didi' },
    role: { bn: 'Canteen Attendant · Tea & Snacks', en: 'Canteen Attendant · Tea & Snacks' },
    roomId: 'canteen',
    x: 285,
    y: 1515,
    facing: 'up',
    stationAction: 'canteen_chai',
    appearance: {
      skin: '#C89268',
      hair: '#1C1917',
      hairStyle: 'bun',
      top: '#FEF3C7',
      bottom: '#9A3412',
      accent: '#D97706',
      outfit: 'saree',
      propInHand: 'teacup',
    },
    idleLines: [
      {
        bn: 'এসো এসো, আমি বন্দনা দিদি! আজকের মেনুতে আছে গরম আদা চা, মশলা দার্জিলিং চা, কোল্ড কফি, সিঙ্গারা, আলুর চপ, এগ রোল, লুচি-আলুর দম ও স্পেশাল কম্বো!',
        en: 'Welcome! I am Bandana Didi! Today we have Hot Ginger Chai, Masala Darjeeling Tea, Iced Coffee, Singara, Aloo Chop, Egg Roll, Luchi & Aloor Dom, and Study Combos!',
      },
    ],
  },
  {
    id: 'peer_sourav',
    name: { bn: 'Sourav (Classmate)', en: 'Sourav (Classmate)' },
    role: { bn: 'Peer & Results Desk', en: 'Peer & Results Desk' },
    roomId: 'courtyard',
    x: 1030,
    y: 780,
    facing: 'down',
    stationAction: 'sheets_desk',
    appearance: {
      skin: '#CE966C',
      hair: '#18181B',
      hairStyle: 'parted',
      top: '#E0E7FF',
      bottom: '#334155',
      accent: '#4F46E5',
      outfit: 'shirt_pants',
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'আমার সাথে কথা বলে তোমার College Unique ID ও ফলাফল Google Sheets-এ পাঠাতে পারো!', en: 'Talk to me anytime to sync your College Unique ID & results to Google Sheets!' },
    ],
  },
  {
    id: 'exam_controller',
    name: { bn: 'Mr. Debabrata Baishnab', en: 'Mr. Debabrata Baishnab' },
    role: { bn: 'Asst. Prof. (History · Exam Hall)', en: 'Asst. Prof. (History · Exam Hall)' },
    roomId: 'exam_hall',
    x: 1990,
    y: 1495,
    facing: 'up',
    appearance: {
      skin: '#C48D65',
      hair: '#6B7280',
      hairStyle: 'silver',
      top: '#F8FAFC',
      bottom: '#1E293B',
      accent: '#7C2D12',
      outfit: 'blazer',
      hasGlasses: true,
      propInHand: 'briefcase',
    },
    idleLines: [
      { bn: 'মনোযোগ দিয়ে প্রতিটি প্রশ্ন পড়ো—তুমি অবশ্যই পারবে!', en: 'Read every question calmly—you are ready for this!' },
    ],
  },
  // ========== MONSOON VILLAGE OUTREACH NPCs ==========
  {
    id: 'asha_didi',
    name: { bn: 'Mrs. Kabita Das', en: 'Mrs. Kabita Das' },
    role: { bn: 'ASHA Health Worker', en: 'ASHA Health Worker' },
    roomId: 'village',
    x: 2685,
    y: 855,
    facing: 'down',
    stationAction: 'village_dengue_camp',
    appearance: {
      skin: '#CE956A',
      hair: '#1C1917',
      hairStyle: 'bun',
      top: '#E0F2FE',
      bottom: '#0284C7',
      accent: '#0369A1',
      outfit: 'saree',
      hasLanyard: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'বর্ষায় জমে থাকা জলে এডিস মশা জন্মায়—এসো গ্রামবাসীদের ডেঙ্গু ও ম্যালেরিয়া প্রতিরোধ শেখাই!', en: 'Stagnant rain water breeds Aedes mosquitoes—let us teach villagers dengue & malaria prevention!' },
    ],
  },
  {
    id: 'village_head',
    name: { bn: 'Mr. Haripada Mondal', en: 'Mr. Haripada Mondal' },
    role: { bn: 'Village Elder', en: 'Village Elder' },
    roomId: 'village',
    x: 2890,
    y: 660,
    facing: 'down',
    stationAction: 'village_dengue_camp',
    appearance: {
      skin: '#B97E56',
      hair: '#D1D5DB',
      hairStyle: 'silver',
      top: '#FAF7F0',
      bottom: '#78350F',
      accent: '#D97706',
      outfit: 'shirt_pants',
      hasBeard: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'বৃষ্টিতে তোমরা ছাত্ররা আমাদের গ্রামে সাহায্য করতে এসেছ—এটা দেখে খুব ভালো লাগল!', en: 'Seeing you college students visit our village in the monsoon to help brings great hope!' },
    ],
  },
  {
    id: 'village_youth',
    name: { bn: 'Subhajit Roy', en: 'Subhajit Roy' },
    role: { bn: 'Village Volunteer', en: 'Village Volunteer' },
    roomId: 'village',
    x: 2895,
    y: 950,
    facing: 'up',
    stationAction: 'village_dengue_camp',
    appearance: {
      skin: '#C89268',
      hair: '#1E293B',
      hairStyle: 'short',
      top: '#15803D',
      bottom: '#334155',
      accent: '#86EFAC',
      outfit: 'shirt_pants',
      hasBackpack: true,
      propInHand: 'tablet',
    },
    idleLines: [
      { bn: 'নর্দমা পরিষ্কার ও মশারি বিতরণের কাজে হাত লাগালে ডেঙ্গু-ম্যালেরিয়া অনেকটাই কমবে!', en: 'Cleaning drains and distributing mosquito nets sharply reduces dengue and malaria!' },
    ],
  },
  // ================= NEW SOUTH ANNEX NPCS =================
  {
    id: 'prof_partha',
    name: { bn: 'Prof. Partha Chakraborty', en: 'Prof. Partha Chakraborty' },
    role: { bn: 'Science & TLM Faculty', en: 'Science & TLM Faculty' },
    roomId: 'science_lab',
    x: 380,
    y: 1975,
    facing: 'up',
    appearance: {
      skin: '#C89268',
      hair: '#1F2937',
      hairStyle: 'parted',
      top: '#F8FAFC',
      bottom: '#1E293B',
      accent: '#0284C7',
      outfit: 'shirt_pants',
      hasGlasses: true,
      hasLanyard: true,
      propInHand: 'tablet',
    },
    idleLines: [
      { bn: 'বিজ্ঞান ও টিএলএম ল্যাবে স্বাগতম! হাতে-কলমে পরীক্ষা ও গল্পের মাধ্যমেই আসল শেখা হয়।', en: 'Welcome to the Science & TLM Lab! Hands-on inquiry brings lessons alive.' },
    ],
  },
  {
    id: 'dr_sampa',
    name: { bn: 'Dr. Sampa Sengupta', en: 'Dr. Sampa Sengupta' },
    role: { bn: 'Cultural & Seminar Convener', en: 'Cultural & Seminar Convener' },
    roomId: 'auditorium',
    x: 1100,
    y: 1995,
    facing: 'up',
    appearance: {
      skin: '#D6A278',
      hair: '#1C1917',
      hairStyle: 'bun',
      top: '#FEF3C7',
      bottom: '#991B1B',
      accent: '#D97706',
      outfit: 'saree',
      hasGlasses: true,
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'অডিটোরিয়ামে স্বাগতম! মঞ্চভীতি কাটিয়ে আত্মবিশ্বাসের সাথে কথা বলাই একজন আদর্শ শিক্ষকের পরিচয়।', en: 'Welcome to the Auditorium! Overcome stage fright and speak with confidence.' },
    ],
  },
  {
    id: 'didi_madhumita',
    name: { bn: 'Madhumita Ghosh', en: 'Madhumita Ghosh' },
    role: { bn: 'Music & Drama Mentor', en: 'Music & Drama Mentor' },
    roomId: 'music_studio',
    x: 1800,
    y: 1985,
    facing: 'up',
    appearance: {
      skin: '#D9A983',
      hair: '#18181B',
      hairStyle: 'bob',
      top: '#7E22CE',
      bottom: '#FAF7F0',
      accent: '#E9D5FF',
      outfit: 'kurti_dupatta',
      propInHand: 'notebook',
    },
    idleLines: [
      { bn: 'সুর, ছন্দ ও নাটকের মাধ্যমে কঠিন পড়াও আনন্দময় হয়ে ওঠে—চল নতুন কিছু চর্চা করি!', en: 'Music and drama turn difficult lessons into joyful memories!' },
    ],
  },
  {
    id: 'coach_biplab',
    name: { bn: 'Coach Biplab Das', en: 'Coach Biplab Das' },
    role: { bn: 'Sports & Yoga Instructor', en: 'Sports & Yoga Instructor' },
    roomId: 'sports_ground',
    x: 2590,
    y: 1995,
    facing: 'up',
    appearance: {
      skin: '#B97F56',
      hair: '#0F172A',
      hairStyle: 'short',
      top: '#15803D',
      bottom: '#1E293B',
      accent: '#FDE047',
      outfit: 'sweater_shirt',
      hasBeard: true,
      propInHand: 'none',
    },
    idleLines: [
      { bn: 'সুস্থ দেহে সুস্থ মন! প্রতিদিন খেলাধুলা ও প্রাণায়াম তোমাকে প্রাণবন্ত রাখবে।', en: 'A healthy body fuels a sharp teacher’s mind!' },
    ],
  },
];

export function getRoomAt(x: number, y: number): RoomDef {
  for (const room of ROOMS) {
    if (x >= room.x && x <= room.x + room.w && y >= room.y && y <= room.y + room.h) {
      return room;
    }
  }
  return ROOMS.find((r) => r.id === 'courtyard')!;
}

export function getRoomById(id: string): RoomDef | undefined {
  return ROOMS.find((r) => r.id === id);
}

export function getNpcById(id: string): NpcDef | undefined {
  return NPCS.find((n) => n.id === id);
}

export function getColliders(): Array<{ x: number; y: number; w: number; h: number }> {
  const boxes: Array<{ x: number; y: number; w: number; h: number }> = WALLS.map((w) => ({
    x: w.x,
    y: w.y,
    w: w.w,
    h: w.h,
  }));
  for (const room of ROOMS) {
    for (const prop of room.props) {
      if (prop.collidable) {
        // Inset slightly for forgiving mobile movement
        boxes.push({ x: prop.x + 4, y: prop.y + 4, w: Math.max(8, prop.w - 8), h: Math.max(8, prop.h - 8) });
      }
    }
  }
  return boxes;
}

export function circleIntersectsRect(
  cx: number,
  cy: number,
  r: number,
  rect: { x: number; y: number; w: number; h: number }
): boolean {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < r * r;
}

export function isWalkable(x: number, y: number, radius = 15): boolean {
  const colliders = getColliders();
  for (const c of colliders) {
    if (circleIntersectsRect(x, y, radius, c)) return false;
  }
  return true;
}

// Initial courtyard spawn right under the heritage sky welcoming the student
export const INITIAL_SPAWN = { x: 1250, y: 1005, roomId: 'courtyard' };
