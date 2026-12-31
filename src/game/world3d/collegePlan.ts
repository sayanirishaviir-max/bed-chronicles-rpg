export interface BlueprintRoom {
  id: string;
  floor: 0 | 1 | 2;
  nameEn: string;
  nameBn: string;
  category: 'admin' | 'academic' | 'lab' | 'amenity' | 'assembly' | 'faculty';
  /** Blueprint SVG coordinates in local college building space (x: -28..28, z: -18..14) */
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  /** World teleport spawn point */
  spawnX: number;
  spawnZ: number;
  sizeNote: string;
  descBn: string;
  color: string;
}

export const NCTE_COLLEGE_ORIGIN_Z = -18;
export const NCTE_FLOOR_HEIGHT = 4.4;
export const NCTE_GF_Y = 0.5;

/**
 * Authentic NCTE 2014 & Purba Medinipur B.Ed. College Floor-Wise Architectural Blueprint:
 * U-Shaped Heritage Building (56m × 30m footprint):
 * - Main North Block: x = -28..28, z_local = -15..-2
 * - West Academic/Admin Wing: x = -28..-14, z_local = -2..12
 * - East Faculty/Hall Wing: x = 14..28, z_local = -2..12
 */
export const NCTE_ROOMS: BlueprintRoom[] = [
  // ===== GROUND FLOOR (GF: Admin, Governance, Accessibility & Faculty) =====
  {
    id: 'principal_office',
    floor: 0,
    nameEn: "Principal's Office",
    nameBn: 'অধ্যক্ষ কক্ষ',
    category: 'admin',
    x1: -27.5, z1: -1.5, x2: -14.5, z2: 5.5,
    spawnX: -20.5, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 2.2,
    sizeNote: '500 sq.ft',
    descBn: 'অধ্যক্ষ ড. গৌতম দাসের দপ্তর, মিটিং ও ছাত্র কাউন্সেলিং কক্ষ।',
    color: '#7C2D12',
  },
  {
    id: 'admin_iqac',
    floor: 0,
    nameEn: 'Admin & IQAC Office',
    nameBn: 'প্রশাসনিক ও IQAC কক্ষ',
    category: 'admin',
    x1: -27.5, z1: 5.8, x2: -14.5, z2: 11.5,
    spawnX: -20.5, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 8.5,
    sizeNote: '450 sq.ft',
    descBn: 'ভর্তি, স্কলারশিপ (Oasis/Aikyashree/SCC) ও হিসাব বিভাগ।',
    color: '#9A3412',
  },
  {
    id: 'sick_room',
    floor: 0,
    nameEn: 'Sick & Medical Room',
    nameBn: 'চিকিৎসা ও বিশ্রাম কক্ষ',
    category: 'amenity',
    x1: -27.5, z1: -14.5, x2: -18.0, z2: -5.5,
    spawnX: -22.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '320 sq.ft',
    descBn: 'প্রাথমিক চিকিৎসা, বেড ও জরুরি ওষুধের ব্যবস্থা।',
    color: '#065F46',
  },
  {
    id: 'gf_washroom',
    floor: 0,
    nameEn: 'PWD / M & F Washrooms',
    nameBn: 'শৌচাগার (PWD সহ)',
    category: 'amenity',
    x1: -17.6, z1: -14.5, x2: -10.5, z2: -5.5,
    spawnX: -14.0, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '280 sq.ft',
    descBn: 'র‍্যাম্পসহ প্রতিবন্ধী-বান্ধব ও আলাদা ছাত্র-ছাত্রী শৌচাগার।',
    color: '#0369A1',
  },
  {
    id: 'gf_reception',
    floor: 0,
    nameEn: 'Reception & Foyer',
    nameBn: 'রিসেপশন ও প্রবেশ লবি',
    category: 'admin',
    x1: -6.0, z1: -14.5, x2: 6.0, z2: -5.5,
    spawnX: 0, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 8.5,
    sizeNote: '700 sq.ft',
    descBn: 'প্রধান ফোয়ার, ভিজিটর ডেস্ক, নোটিশ বোর্ড ও সিঁড়ির সংযোগ।',
    color: '#0F766E',
  },
  {
    id: 'gf_class1',
    floor: 0,
    nameEn: 'Room 101 · Pedagogy',
    nameBn: 'ক্লাসরুম ১০১ (নিচতলা)',
    category: 'academic',
    x1: 10.5, z1: -14.5, x2: 27.5, z2: -5.5,
    spawnX: 18.5, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '550 sq.ft',
    descBn: '৫০ জন শিক্ষার্থীর আসনযুক্ত সাধারণ শিক্ষণ ও পাঠদান কক্ষ।',
    color: '#1E40AF',
  },
  {
    id: 'staff_room',
    floor: 0,
    nameEn: 'Grand Faculty Staff Room',
    nameBn: 'শিক্ষক কক্ষ (Staff Room)',
    category: 'faculty',
    x1: 14.5, z1: -1.5, x2: 27.5, z2: 11.5,
    spawnX: 20.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 4.8,
    sizeNote: '680 sq.ft',
    descBn: 'টিফিনে সব শিক্ষক এখানে থাকেন; Class Bell বাজলে সিঁড়ি বেয়ে ক্লাসে যান।',
    color: '#B45309',
  },

  // ===== 1ST FLOOR (1F: Library, ICT, Psychology, Science Lab & Common Rooms) =====
  {
    id: 'library',
    floor: 1,
    nameEn: 'Library & Reading Room',
    nameBn: 'কেন্দ্রীয় গ্রন্থাগার',
    category: 'academic',
    x1: -27.5, z1: -1.5, x2: -14.5, z2: 11.5,
    spawnX: -20.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 4.8,
    sizeNote: '1,000 sq.ft',
    descBn: 'বই, জার্নাল, বিশ্বকোষ, রেফারেন্স ও নীরব পাঠকক্ষ।',
    color: '#0F766E',
  },
  {
    id: 'ict_lab',
    floor: 1,
    nameEn: 'ICT Resource Centre',
    nameBn: 'আইসিটি ও কম্পিউটার ল্যাব',
    category: 'lab',
    x1: -27.5, z1: -14.5, x2: -10.5, z2: -5.5,
    spawnX: -18.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '600 sq.ft',
    descBn: 'কম্পিউটার, ইন্টারনেট, প্রজেক্টর ও ডিজিটাল শিক্ষণ সামগ্রী।',
    color: '#0369A1',
  },
  {
    id: 'psych_lab',
    floor: 1,
    nameEn: 'Psychology Resource Lab',
    nameBn: 'মনোবিজ্ঞান ও গাইডেন্স ল্যাব',
    category: 'lab',
    x1: -6.0, z1: -14.5, x2: 6.0, z2: -5.5,
    spawnX: 0, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.0,
    sizeNote: '500 sq.ft',
    descBn: 'মানসিক পরীক্ষা, কাউন্সেলিং ও সাইকোলজি প্র্যাকটিক্যাল যন্ত্রপাতি।',
    color: '#6D28D9',
  },
  {
    id: 'science_lab',
    floor: 1,
    nameEn: 'Science & Math Lab',
    nameBn: 'বিজ্ঞান ও গণিত ল্যাব',
    category: 'lab',
    x1: 10.5, z1: -14.5, x2: 27.5, z2: -5.5,
    spawnX: 18.5, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '600 sq.ft',
    descBn: 'কারিকুলাম ল্যাব, মডেল চার্ট, বিজ্ঞান কিট ও গণিত উপকরণ।',
    color: '#15803D',
  },
  {
    id: 'common_rooms',
    floor: 1,
    nameEn: 'Boys & Girls Common Room',
    nameBn: 'ছাত্র-ছাত্রী কমন রুম',
    category: 'amenity',
    x1: 14.5, z1: -1.5, x2: 27.5, z2: 11.5,
    spawnX: 20.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 4.8,
    sizeNote: '640 sq.ft',
    descBn: 'বিশ্রাম, ইনডোর গেমস ও আলাদা ওয়াশরুমসহ কমন রুম।',
    color: '#BE185D',
  },

  // ===== 2ND FLOOR (2F: Multipurpose Hall, Art/Music, Micro-Teaching & Exam Cell) =====
  {
    id: 'art_music',
    floor: 2,
    nameEn: 'Art, Craft & Music Studio',
    nameBn: 'চারুকলা ও সংগীত কক্ষ',
    category: 'assembly',
    x1: -27.5, z1: -1.5, x2: -14.5, z2: 11.5,
    spawnX: -20.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 4.8,
    sizeNote: '650 sq.ft',
    descBn: 'হারমোনিয়াম, তবলা, চিত্রাঙ্কন ইজেল ও সৃজনশীল অনুশীলন কক্ষ।',
    color: '#B45309',
  },
  {
    id: 'micro_studio',
    floor: 2,
    nameEn: 'Micro-Teaching Seminar',
    nameBn: 'মাইক্রো-টিচিং ও সেমিনার',
    category: 'academic',
    x1: -27.5, z1: -14.5, x2: -10.5, z2: -5.5,
    spawnX: -18.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '550 sq.ft',
    descBn: 'টিচিং স্কিল ডেমো, স্মার্ট বোর্ড ও ফিডব্যাক সেমিনার কক্ষ।',
    color: '#1D4ED8',
  },
  {
    id: 'multipurpose_hall',
    floor: 2,
    nameEn: 'Multipurpose Auditorium',
    nameBn: 'মাল্টিপারপাস হল (২৫০ আসন)',
    category: 'assembly',
    x1: -6.0, z1: -14.5, x2: 27.5, z2: -5.5,
    spawnX: 11.0, spawnZ: NCTE_COLLEGE_ORIGIN_Z - 9.2,
    sizeNote: '2,000 sq.ft',
    descBn: 'মঞ্চ, পর্দা, সাউন্ড সিস্টেমসহ সাংস্কৃতিক অনুষ্ঠান ও অ্যাসেম্বলি হল।',
    color: '#7F1D1D',
  },
  {
    id: 'exam_hall',
    floor: 2,
    nameEn: 'Exam Control & Placement',
    nameBn: 'পরীক্ষা নিয়ন্ত্রণ ও প্লেসমেন্ট',
    category: 'admin',
    x1: 14.5, z1: -1.5, x2: 27.5, z2: 11.5,
    spawnX: 20.8, spawnZ: NCTE_COLLEGE_ORIGIN_Z + 4.8,
    sizeNote: '580 sq.ft',
    descBn: 'বিশ্ববিদ্যালয় পরীক্ষা নিয়ন্ত্রণ, ভাইভা ও প্লেসমেন্ট গাইডেন্স সেল।',
    color: '#374151',
  },
];

export const CAMPUS_LANDMARKS = [
  { id: 'parking', nameBn: 'পার্কিং শেড (ই-স্কুটার)', x: -12, z: 24, floor: 0 as const },
  { id: 'security', nameBn: 'সিকিউরিটি গেট', x: 5.4, z: 10, floor: 0 as const },
  { id: 'saraswati', nameBn: 'মা সরস্বতী মণ্ডপ', x: -20, z: 18, floor: 0 as const },
  { id: 'flag', nameBn: 'জাতীয় পতাকা মঞ্চ', x: 20, z: 18, floor: 0 as const },
  { id: 'fountain', nameBn: 'কেন্দ্রীয় ফোয়ারা লন', x: 0, z: 16, floor: 0 as const },
  { id: 'sports', nameBn: 'খেলার মাঠ (ভলিবল/ব্যাডমিন্টন)', x: -44, z: -2, floor: 0 as const },
  { id: 'canteen', nameBn: 'বন্দনা দিদির ক্যান্টিন', x: -42, z: 18, floor: 0 as const },
  { id: 'hostel', nameBn: 'ছাত্র হস্টেল (২ তলা)', x: 46, z: -2, floor: 0 as const },
];
