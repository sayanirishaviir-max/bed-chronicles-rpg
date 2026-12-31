export interface SurroundingVillage {
  id: string;
  nameEn: string;
  nameBn: string;
  /** 3D world center coordinates (far away from the college campus center at 0,0!) */
  x: number;
  z: number;
  roadAngleRad: number;
  villagerName: string;
  villagerGender: 'male' | 'female';
  greetingBn: string;
  themeColor: string;
  hasPond: boolean;
}

/**
 * All 5 real nearby villages requested by the college — spread FAR around
 * Purba Medinipur B.Ed. College (campus center = 0,0, radius ~32m)
 * connected via wide paved asphalt roads.
 */
export const SURROUNDING_VILLAGES: SurroundingVillage[] = [
  {
    id: 'chaitanyapur',
    nameEn: 'Chaitanyapur',
    nameBn: 'চৈতন্যপুর',
    x: -102,
    z: 8,
    roadAngleRad: Math.PI,
    villagerName: 'আশা দিদি',
    villagerGender: 'female',
    greetingBn: 'চৈতন্যপুর বাজারে স্বাগতম! এখানে আমাদের ছোট্ট স্কুল, স্বাস্থ্যকেন্দ্র ও পাকা রাস্তা রয়েছে।',
    themeColor: '#0F766E',
    hasPond: true,
  },
  {
    id: 'bajitpur',
    nameEn: 'Bajitpur',
    nameBn: 'বাজিৎপুর',
    x: -82,
    z: -92,
    roadAngleRad: -Math.PI * 0.72,
    villagerName: 'রামদাস বাবু',
    villagerGender: 'male',
    greetingBn: 'বাজিৎপুর গ্রামে তোমাদের স্বাগতম! বাচ্চারা বিকেলবেলা পড়তে ভালোবাসে, তোমরা এসে গল্প শোনাও।',
    themeColor: '#B45309',
    hasPond: true,
  },
  {
    id: 'uttar_kalinagar',
    nameEn: 'Uttar Kalinagar',
    nameBn: 'উত্তর কালীনগর',
    x: 108,
    z: -6,
    roadAngleRad: 0,
    villagerName: 'নমিতা দিদি',
    villagerGender: 'female',
    greetingBn: 'উত্তর কালীনগর গ্রামে স্বাগতম! বালুঘাটা পাকা রাস্তা দিয়ে এতদূর এলে দেখে খুব ভালো লাগল।',
    themeColor: '#1D4ED8',
    hasPond: true,
  },
  {
    id: 'bhupatinagar',
    nameEn: 'Bhupatinagar',
    nameBn: 'ভূপতিনগর',
    x: -66,
    z: 98,
    roadAngleRad: Math.PI * 0.68,
    villagerName: 'সুকুমার কাকা',
    villagerGender: 'male',
    greetingBn: 'ভূপতিনগর গ্রামে স্বাগতম! আমাদের গ্রামে পরিচ্ছন্নতা ও ডেঙ্গু সচেতনতা ক্যাম্প করতে পারো।',
    themeColor: '#7C2D12',
    hasPond: false,
  },
  {
    id: 'uttar_ranichak',
    nameEn: 'Uttar Ranichak',
    nameBn: 'উত্তর রাণীচক',
    x: 86,
    z: 92,
    roadAngleRad: Math.PI * 0.28,
    villagerName: 'মাধবী দেবী',
    villagerGender: 'female',
    greetingBn: 'উত্তর রাণীচক গ্রামে স্বাগতম! গ্রামের প্রাথমিক বিদ্যালয়ে তোমাদের ইন্টার্নশিপের জন্য সবাই অপেক্ষা করছে।',
    themeColor: '#6D28D9',
    hasPond: true,
  },
];
