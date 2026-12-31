import { NCTE_COLLEGE_ORIGIN_Z, NCTE_FLOOR_HEIGHT, NCTE_GF_Y } from './collegePlan';

export interface WorldMission {
  id: string;
  step: number;
  titleBn: string;
  hintBn: string;
  x: number;
  y: number;
  z: number;
  floor: 0 | 1 | 2;
  xpReward: number;
  creditReward: number;
}

export interface WorldStar {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  floor: 0 | 1 | 2;
  xp: number;
}

const GF = NCTE_GF_Y;
const F1 = NCTE_GF_Y + NCTE_FLOOR_HEIGHT;
const F2 = NCTE_GF_Y + NCTE_FLOOR_HEIGHT * 2;
const OZ = NCTE_COLLEGE_ORIGIN_Z;

/**
 * 7-Stage Open-World NCTE College Story Mission Chain:
 * Security Check -> Saraswati Pranam -> Flag Salute -> East Staff Room Bell ->
 * Twin Stairs to 1F/2F Labs -> Ride E-Scooter to Chaitanyapur -> Hostel Sleep!
 */
export const WORLD_MISSIONS: WorldMission[] = [
  {
    id: 'm_security',
    step: 1,
    titleBn: 'গেট চেক: Security Kaku-কে ড্রেস ও ID দেখাও',
    hintBn: 'প্রধান গেটের পাশে সিকিউরিটি বুথে যাও',
    x: 4.5,
    y: 0,
    z: 10.5,
    floor: 0,
    xpReward: 40,
    creditReward: 20,
  },
  {
    id: 'm_saraswati',
    step: 2,
    titleBn: 'মা সরস্বতীর মণ্ডপে প্রণাম করো',
    hintBn: 'ক্যাম্পাসের বাঁ দিকের লনে যাও',
    x: -20,
    y: 0,
    z: 18,
    floor: 0,
    xpReward: 45,
    creditReward: 20,
  },
  {
    id: 'm_flag',
    step: 3,
    titleBn: 'জাতীয় পতাকার সামনে শ্রদ্ধা জানাও',
    hintBn: 'ক্যাম্পাসের ডান দিকের পতাকা মঞ্চে দাঁড়াও',
    x: 20,
    y: 0,
    z: 18,
    floor: 0,
    xpReward: 45,
    creditReward: 20,
  },
  {
    id: 'm_staff_bell',
    step: 4,
    titleBn: 'পূর্ব উইংয়ের Staff Room-এ Class Bell বাজাও',
    hintBn: 'নিচতলার পূর্ব দিকের শিক্ষক কক্ষে সব শিক্ষক আছেন',
    x: 20.8,
    y: GF,
    z: OZ + 4.8,
    floor: 0,
    xpReward: 60,
    creditReward: 30,
  },
  {
    id: 'm_upper_class',
    step: 5,
    titleBn: 'সিঁড়ি দিয়ে 1F Library বা ICT Lab ঘুরে এসো',
    hintBn: 'দুই দিকের সিঁড়ি দিয়ে ১ম তলায় ওঠো',
    x: -20.8,
    y: F1,
    z: OZ + 4.8,
    floor: 1,
    xpReward: 75,
    creditReward: 35,
  },
  {
    id: 'm_village_ride',
    step: 6,
    titleBn: 'পার্কিং থেকে ই-স্কুটার নিয়ে চৈতন্যপুর গ্রামে যাও',
    hintBn: 'পার্কিং শেড থেকে Scooter নিয়ে Balughata Road ধরো',
    x: -102,
    y: 0,
    z: 22,
    floor: 0,
    xpReward: 90,
    creditReward: 45,
  },
  {
    id: 'm_hostel_sleep',
    step: 7,
    titleBn: 'হস্টেল রুমে ফিরে বিছানায় বিশ্রাম নাও',
    hintBn: 'পূর্ব ক্যাম্পাসের ২ তলা হস্টেলে গিয়ে ঘুমাও',
    x: 42.8,
    y: 0.5,
    z: -1.4,
    floor: 0,
    xpReward: 100,
    creditReward: 50,
  },
];

/**
 * 13 Golden B.Ed. Knowledge Stars across the U-Shaped NCTE College, Sports Court & 5 Villages!
 */
export const WORLD_STARS: WorldStar[] = [
  { id: 's_sports', label: 'Sports Court', x: -44, y: 0, z: -2, floor: 0, xp: 15 },
  { id: 's_principal', label: "Principal's Office", x: -20.5, y: GF, z: OZ + 6.5, floor: 0, xp: 20 },
  { id: 's_fountain', label: 'Fountain Courtyard', x: 0, y: 0, z: 21.5, floor: 0, xp: 15 },
  { id: 's_canteen', label: 'Bandana Didi Canteen', x: -42, y: 0, z: 21.5, floor: 0, xp: 15 },
  { id: 's_1f_lib', label: '1F Central Library', x: -20.8, y: F1, z: OZ + 6.5, floor: 1, xp: 25 },
  { id: 's_1f_ict', label: '1F ICT Computer Lab', x: -18.8, y: F1, z: OZ - 8.5, floor: 1, xp: 25 },
  { id: 's_2f_hall', label: '2F Multipurpose Hall', x: 15.0, y: F2, z: OZ - 8.5, floor: 2, xp: 30 },
  { id: 's_2f_art', label: '2F Art & Music Studio', x: -20.8, y: F2, z: OZ + 6.0, floor: 2, xp: 30 },
  { id: 's_v_chait', label: 'Chaitanyapur', x: -96, y: 0, z: 24, floor: 0, xp: 30 },
  { id: 's_v_bajit', label: 'Bajitpur', x: -82, y: 0, z: -72, floor: 0, xp: 30 },
  { id: 's_v_kalin', label: 'Uttar Kalinagar', x: 102, y: 0, z: 12, floor: 0, xp: 30 },
  { id: 's_v_bhupa', label: 'Bhupatinagar', x: -64, y: 0, z: 106, floor: 0, xp: 30 },
  { id: 's_v_ranic', label: 'Uttar Ranichak', x: 84, y: 0, z: 100, floor: 0, xp: 30 },
];
