import { GAME_ASSETS } from './assets';
import { getQuestionsBySemester } from './questions';
import { BilingualText, Semester } from './types';

export const CLASSES_PER_SEMESTER = 5;
export const EXAM_PASS_RATIO = 0.4; // 40% pass mark
export const BREAK_GAME_SECONDS = 600; // 10 in-game minutes displayed (10:00 -> 00:00)
export const BREAK_REAL_SECONDS = 40; // Fast 40s real-time countdown (plus instant skip button)

export interface ClassFacultyDef {
  id: string;
  name: BilingualText;
  role: BilingualText;
  subject: BilingualText;
  portrait?: string;
  appearanceTop: string;
  appearanceBottom: string;
  accent: string;
  outfit: 'saree' | 'shirt_pants' | 'sweater_shirt' | 'kurti_dupatta' | 'blazer';
  hairStyle: 'bun' | 'parted' | 'short' | 'bob';
}

// Verified non-yellow college faculty pool (excludes all yellow-highlighted rows)
export const CLASS_FACULTY_POOL: ClassFacultyDef[] = [
  {
    id: 'dr_moumita',
    name: { bn: 'ড. মৌমিতা মিত্র', en: 'Dr. Moumita Mitra' },
    role: { bn: 'সহকারী অধ্যাপিকা (বাংলা)', en: 'Asst. Prof. (Bengali)' },
    subject: { bn: '1.1.1 / 1.1.4 · ভাষা ও বাংলা পেডাগজি', en: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy' },
    portrait: GAME_ASSETS.portraitProfAparna,
    appearanceTop: '#F5EFE6',
    appearanceBottom: '#9A3412',
    accent: '#B45309',
    outfit: 'saree',
    hairStyle: 'bun',
  },
  {
    id: 'malay_acharya',
    name: { bn: 'মলয় কান্তি আচার্য', en: 'Mr. Malay Kanti Acharya' },
    role: { bn: 'টিচার-ইন-চার্জ (ফাউন্ডেশন)', en: 'Teacher in Charge (Foundation)' },
    subject: { bn: '1.1.2 / 1.2.3 · ফাউন্ডেশন ও শিখন', en: '1.1.2 / 1.2.3 · Foundations & Learning' },
    appearanceTop: '#1E3A5F',
    appearanceBottom: '#334155',
    accent: '#CBD5E1',
    outfit: 'sweater_shirt',
    hairStyle: 'parted',
  },
  {
    id: 'dipak_manna',
    name: { bn: 'দীপক কুমার মান্না', en: 'Mr. Dipak Kumar Manna' },
    role: { bn: 'সহকারী অধ্যাপক (গণিত)', en: 'Asst. Prof. (Mathematics)' },
    subject: { bn: '1.2.7A / 1.4 EPC3 · গণিত ও ICT', en: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT' },
    appearanceTop: '#0369A1',
    appearanceBottom: '#1E293B',
    accent: '#E0F2FE',
    outfit: 'shirt_pants',
    hairStyle: 'short',
  },
  {
    id: 'sonali_paul',
    name: { bn: 'সোনালী পাল', en: 'Mrs. Sonali Paul' },
    role: { bn: 'সহকারী অধ্যাপিকা (ফাউন্ডেশন)', en: 'Asst. Prof. (Foundation)' },
    subject: { bn: '1.4.6 / 1.4.10 · অন্তর্ভুক্তিমূলক শিক্ষা ও সমাজ', en: '1.4.6 / 1.4.10 · Inclusive Ed. & Society' },
    appearanceTop: '#ECFDF5',
    appearanceBottom: '#065F46',
    accent: '#059669',
    outfit: 'kurti_dupatta',
    hairStyle: 'bob',
  },
  {
    id: 'debabrata_baishnab',
    name: { bn: 'দেবব্রত বৈষ্ণব', en: 'Mr. Debabrata Baishnab' },
    role: { bn: 'সহকারী অধ্যাপক (ইতিহাস)', en: 'Asst. Prof. (History)' },
    subject: { bn: '1.2.9 / 1.3.7B · মূল্যায়ন ও ইতিহাস পাঠদান', en: '1.2.9 / 1.3.7B · Assessment & History' },
    appearanceTop: '#F8FAFC',
    appearanceBottom: '#1E293B',
    accent: '#7C2D12',
    outfit: 'blazer',
    hairStyle: 'parted',
  },
  {
    id: 'gobinda_santra',
    name: { bn: 'গোবিন্দ সাঁতরা', en: 'Mr. Gobinda Santra' },
    role: { bn: 'গ্রন্থাগারিক (Library Science)', en: 'Librarian (Library Science)' },
    subject: { bn: '1.1 EPC1 / 1.1.5 · পঠন ও গ্রন্থাগার বিজ্ঞান', en: '1.1 EPC1 / 1.1.5 · Reading & Library Science' },
    appearanceTop: '#0F766E',
    appearanceBottom: '#1E293B',
    accent: '#CCFBF1',
    outfit: 'shirt_pants',
    hairStyle: 'parted',
  },
];

export function pickNextClassTeacher(usedIds: string[], seedOffset = 0): ClassFacultyDef {
  const unused = CLASS_FACULTY_POOL.filter((f) => !usedIds.includes(f.id));
  const pool = unused.length > 0 ? unused : CLASS_FACULTY_POOL;
  return pool[Math.abs(seedOffset) % pool.length];
}

// Pick 2 focused questions for each class session (rotated cleanly across the semester pool)
export function getClassQuestions(semester: Semester, classNumber: number): string[] {
  const pool = getQuestionsBySemester(semester);
  const start = ((classNumber - 1) * 2) % Math.max(1, pool.length - 1);
  return pool.slice(start, start + 2).map((q) => q.id);
}

// GUARANTEED FRESH QUESTION SET per exam attempt (after every Principal Sir remedial class!)
export function getRotatedExamQuestions(semester: Semester, attemptIndex: number, count = 6): string[] {
  const pool = getQuestionsBySemester(semester).map((q) => q.id);
  const n = pool.length;
  if (n <= count) return pool;

  // Deterministic stride permutation depending on attemptIndex so every remedial yields a completely changed set
  const shift = (attemptIndex * 6 + 3) % n;
  const step = attemptIndex % 2 === 0 ? 1 : 3;
  const chosen: string[] = [];
  let cursor = shift;
  let guard = 0;
  while (chosen.length < count && guard < n * 3) {
    const id = pool[cursor % n];
    if (!chosen.includes(id)) chosen.push(id);
    cursor += step;
    guard++;
  }
  return chosen;
}

export function getRemedialQuestions(semester: Semester, attemptIndex: number): string[] {
  const pool = getQuestionsBySemester(semester).map((q) => q.id);
  const start = ((attemptIndex + 1) * 3) % Math.max(1, pool.length - 2);
  return pool.slice(start, start + 3);
}

export interface ActivityScenarioDef {
  id: string;
  category: 'teaching' | 'cocurricular' | 'outreach';
  title: BilingualText;
  location: BilingualText;
  description: BilingualText;
  prompt: BilingualText;
  options: Array<{
    text: BilingualText;
    isBest: boolean;
    feedback: BilingualText;
  }>;
  xpReward: number;
  creditReward: number;
  hintReward: number;
}

// SEMESTER 3 — Government School Internship: Practice Teaching + Co-Curricular Activities
export const GOVT_SCHOOL_ACTIVITIES: ActivityScenarioDef[] = [
  {
    id: 'gs_bengali_class',
    category: 'teaching',
    title: { bn: 'ষষ্ঠ শ্রেণির বাংলা পাঠদান (প্র্যাকটিস টিচিং)', en: 'Class VI Bengali Practice Lesson' },
    location: { bn: 'সরকারি বিদ্যালয় · কক্ষ ২', en: 'Govt. School · Class VI Room' },
    description: {
      bn: 'তুমি আজ সরকারি স্কুলের ষষ্ঠ শ্রেণিতে কবিতা পড়াবে। পিছনের বেঞ্চের কিছু ছাত্র মনোযোগ দিচ্ছে না।',
      en: 'You are delivering a poem lesson in Class VI at the Govt. School. Back-benchers look distracted.',
    },
    prompt: {
      bn: 'শ্রেণিকক্ষে সক্রিয় অংশগ্রহণ বাড়াতে তুমি প্রথমে কী করবে?',
      en: 'How will you first engage every learner in the class?',
    },
    options: [
      {
        text: { bn: 'ছাত্রদের দিয়ে ছন্দময় আবৃত্তি, ব্ল্যাকবোর্ড ছবি ও দলগত আলোচনা শুরু করব', en: 'Use rhythmic recitation, blackboard sketches & pair discussion' },
        isBest: true,
        feedback: { bn: 'দারুণ! বহু-ইন্দ্রিয় পাঠদান সরকারি স্কুলের শিক্ষার্থীদের দারুণভাবে যুক্ত করে।', en: 'Excellent! Multi-sensory teaching instantly energizes school learners.' },
      },
      {
        text: { bn: 'চুপচাপ শুধু বই দেখে একটানা রিডিং পড়ে যাব', en: 'Read monotonously straight from the textbook' },
        isBest: false,
        feedback: { bn: 'শুধু একটানা পড়লে মনোযোগ আরও কমে যায়।', en: 'Monotone reading increases disengagement.' },
      },
      {
        text: { bn: 'পিছনের ছাত্রদের দাঁড়িয়ে থাকতে বলব', en: 'Punish back-benchers by making them stand' },
        isBest: false,
        feedback: { bn: 'শাস্তি নয়, সহানুভূতিশীল ও সক্রিয় পদ্ধতিই সঠিক বি.এড. শিক্ষা।', en: 'Positive engagement beats punishment in modern pedagogy.' },
      },
    ],
    xpReward: 120,
    creditReward: 55,
    hintReward: 1,
  },
  {
    id: 'gs_maths_tlm',
    category: 'teaching',
    title: { bn: 'সপ্তম শ্রেণির গণিত ও TLM প্রয়োগ', en: 'Class VII Maths with Low-Cost TLM' },
    location: { bn: 'সরকারি বিদ্যালয় · কক্ষ ৪', en: 'Govt. School · Class VII Room' },
    description: {
      bn: 'ভগ্নাংশের যোগ শিখতে স্কুলের ছাত্ররা সমস্যায় পড়ছে। স্কুলে প্রজেক্টর নেই।',
      en: 'Students struggle with adding fractions and there is no projector in the room.',
    },
    prompt: {
      bn: 'সবচেয়ে কার্যকর শিক্ষণ-উপকরণ (TLM) কোনটি হবে?',
      en: 'Which low-cost teaching aid works best here?',
    },
    options: [
      {
        text: { bn: 'রঙিন কাগজ কেটে বৃত্তাকার ভগ্নাংশ মডেল তৈরি করে হাতে-কলমে শেখাব', en: 'Paper-cut fraction circles for hands-on group learning' },
        isBest: true,
        feedback: { bn: 'একদম সঠিক! কম খরচে তৈরি বাস্তব TLM বিমূর্ত গণিতকে সহজ করে তোলে।', en: 'Spot on! Concrete low-cost TLMs make abstract fractions click.' },
      },
      {
        text: { bn: 'বোর্ডে শুধু সূত্র লিখে ২০টি অঙ্ক মুখস্থ করতে দেব', en: 'Write formulas and assign 20 rote drills' },
        isBest: false,
        feedback: { bn: 'মুখস্থ নয়, ধারণার স্পষ্টতাই বেশি জরুরি।', en: 'Conceptual clarity matters far more than rote memorization.' },
      },
    ],
    xpReward: 120,
    creditReward: 55,
    hintReward: 1,
  },
  {
    id: 'gs_morning_assembly',
    category: 'cocurricular',
    title: { bn: 'সকালের প্রার্থনা ও সাধারণ জ্ঞান কুইজ', en: 'Morning Assembly & GK Quiz' },
    location: { bn: 'সরকারি বিদ্যালয় · প্রাঙ্গণ', en: 'Govt. School · Assembly Ground' },
    description: {
      bn: 'সকালের প্রার্থনা সভায় শিক্ষার্থীদের আত্মবিশ্বাস ও দলগত শৃঙ্খলা বাড়াতে হবে।',
      en: 'You are organizing today’s morning assembly to boost student confidence.',
    },
    prompt: {
      bn: 'কোন সহ-পাঠ্যক্রমিক পরিচালনাটি সবচেয়ে ভালো?',
      en: 'Which co-curricular plan creates the best impact?',
    },
    options: [
      {
        text: { bn: 'প্রার্থনা, আজকের সংবাদ পাঠ ও প্রতিটি শ্রেণি থেকে ২ মিনিটের কুইজ প্রতিযোগিতা', en: 'Prayer, student news reading & a fun 2-minute inter-class quiz' },
        isBest: true,
        feedback: { bn: 'অসাধারণ! এতে নেতৃত্ব, ভাষা দক্ষতা ও আত্মবিশ্বাস একসাথে বাড়ে।', en: 'Wonderful! This nurtures leadership, speaking skills, and curiosity.' },
      },
      {
        text: { bn: 'শুধু শিক্ষকেরাই একা বক্তৃতা দেবেন', en: 'Have only teachers lecture the whole time' },
        isBest: false,
        feedback: { bn: 'সহ-পাঠ্যক্রমিক কাজে শিক্ষার্থীদের সক্রিয় নেতৃত্ব থাকা উচিত।', en: 'Students should actively lead co-curricular activities.' },
      },
    ],
    xpReward: 100,
    creditReward: 45,
    hintReward: 0,
  },
  {
    id: 'gs_art_poster',
    category: 'cocurricular',
    title: { bn: 'অঙ্কন ও পোস্টার তৈরি প্রতিযোগিতা', en: 'Drawing & Poster Competition' },
    location: { bn: 'সরকারি বিদ্যালয় · খোলা বারান্দা', en: 'Govt. School · Activity Veranda' },
    description: {
      bn: '‘জল বাঁচাও, প্রাণ বাঁচাও’ বিষয়ের ওপর শিক্ষার্থীদের নিয়ে সৃজনশীল কর্মশালা চলছে।',
      en: 'Students are participating in a “Save Water” creative poster session.',
    },
    prompt: {
      bn: 'কীভাবে সবার প্রতিভাকে উৎসাহিত করবে?',
      en: 'How should you evaluate and encourage participants?',
    },
    options: [
      {
        text: { bn: 'সবাইকে প্রদর্শনীর সুযোগ ও মৌলিক ভাবনার জন্য প্রশংসা সনদ দেব', en: 'Display every artwork & recognize creativity, message, and effort' },
        isBest: true,
        feedback: { bn: 'দারুণ অন্তর্ভুক্তিমূলক দৃষ্টিভঙ্গি! এতে প্রতিটি শিশুই অনুপ্রাণিত হয়।', en: 'Great inclusive approach! Celebrating effort builds lifelong creativity.' },
      },
      {
        text: { bn: 'কেবল একজন প্রথম হলে বাকিদের ছবি ফেলে দেব', en: 'Only praise 1st place and discard the rest' },
        isBest: false,
        feedback: { bn: 'এটি শিশুদের সৃজনশীল আত্মবিশ্বাস নষ্ট করে দেয়।', en: 'Dismissing student work discourages creative confidence.' },
      },
    ],
    xpReward: 100,
    creditReward: 45,
    hintReward: 1,
  },
  {
    id: 'gs_yoga_sports',
    category: 'cocurricular',
    title: { bn: 'যোগব্যায়াম ও দলগত খেলাধুলা ড্রিল', en: 'Yoga & Team Sports Drill' },
    location: { bn: 'সরকারি বিদ্যালয় · খেলার মাঠ', en: 'Govt. School · Playground' },
    description: {
      bn: 'পড়াশোনার একঘেয়েমি কাটিয়ে শরীর ও মন সতেজ করতে বিকেলে ড্রিল সেশন চলছে।',
      en: 'Afternoon physical drill to promote health, teamwork, and focus.',
    },
    prompt: {
      bn: 'বিশেষ চাহিদাসম্পন্ন একজন ছাত্রও অংশ নিতে চায়। কী করবে?',
      en: 'A learner with mobility needs wants to participate. What do you do?',
    },
    options: [
      {
        text: { bn: 'বসে করার মতো সহজ শ্বাসপ্রশ্বাস ব্যায়াম ও স্কোরকিপিং-এ যুক্ত করব', en: 'Include them with seated breathing yoga & active team roles' },
        isBest: true,
        feedback: { bn: 'অসাধারণ! সমতা ও অন্তর্ভুক্তিই খেলার আসল শিক্ষা।', en: 'Superb! Adapted participation makes sports truly inclusive.' },
      },
      {
        text: { bn: 'তাকে মাঠের বাইরে বসিয়ে রাখব', en: 'Ask them to sit outside alone' },
        isBest: false,
        feedback: { bn: 'কোনো শিশুকে আলাদা রাখা কখনোই উচিত নয়।', en: 'No student should ever be excluded from school activities.' },
      },
    ],
    xpReward: 110,
    creditReward: 50,
    hintReward: 0,
  },
];

// COLLEGE OUTREACH PROGRAMS (Community Service & Social Responsibility across all Semesters!)
export const OUTREACH_PROGRAMS: ActivityScenarioDef[] = [
  {
    id: 'out_literacy',
    category: 'outreach',
    title: { bn: 'গ্রাম্য বয়স্ক ও শিশু সাক্ষরতা অভিযান', en: 'Village Literacy Drive' },
    location: { bn: 'নিকটবর্তী গ্রাম পঞ্চায়েত কেন্দ্র', en: 'Nearby Village Community Hall' },
    description: {
      bn: 'কলেজের পক্ষ থেকে গ্রামবাসীদের প্রাথমিক পঠন ও নাম-স্বাক্ষর শেখানোর আউটরিচ ক্যাম্প।',
      en: 'College outreach camp supporting foundational reading and signing skills for villagers.',
    },
    prompt: {
      bn: 'বয়স্ক শিক্ষার্থীদের শেখানোর সেরা পদ্ধতি কোনটি?',
      en: 'Which approach works best with adult learners?',
    },
    options: [
      {
        text: { bn: 'তাদের দৈনন্দিন জীবন, বাজারের হিসাব ও মাতৃভাষার গল্প দিয়ে শেখাব', en: 'Connect reading/numeracy to daily life, market sums & local stories' },
        isBest: true,
        feedback: { bn: 'চমৎকার! বাস্তব জীবনের সাথে যুক্ত শিক্ষা সবচেয়ে দীর্ঘস্থায়ী হয়।', en: 'Brilliant! Real-life relevance drives adult learning motivation.' },
      },
      {
        text: { bn: 'ছোট বাচ্চাদের মতো বকুনি দিয়ে মুখস্থ করাব', en: 'Scold them into rote repetition like toddlers' },
        isBest: false,
        feedback: { bn: 'সম্মান ও প্রাসঙ্গিকতাই বয়স্ক শিক্ষার মূল চাবিকাঠি।', en: 'Respect and dignity are essential in adult education.' },
      },
    ],
    xpReward: 110,
    creditReward: 50,
    hintReward: 1,
  },
  {
    id: 'out_health',
    category: 'outreach',
    title: { bn: 'স্বাস্থ্য, পরিচ্ছন্নতা ও রক্তদান সচেতনতা শিবির', en: 'Health & Hygiene Awareness Camp' },
    location: { bn: 'কলেজ প্রাঙ্গণ ও আশপাশের পাড়া', en: 'College Gate & Local Community' },
    description: {
      bn: 'বি.এড. প্রশিক্ষণার্থীরা ডেঙ্গু প্রতিরোধ, হাত ধোয়া ও পুষ্টি নিয়ে সচেতনতা শিবির করছে।',
      en: 'Trainee teachers run a community awareness drive on hygiene and dengue prevention.',
    },
    prompt: {
      bn: 'সাধারণ মানুষকে বোঝানোর সবচেয়ে কার্যকর উপায় কী?',
      en: 'How will you communicate health habits effectively?',
    },
    options: [
      {
        text: { bn: 'বাংলা পোস্টার, পথনাটিকা ও হাতে-কলমে হাত ধোয়ার প্রদর্শনী', en: 'Local-language posters, street play & live handwashing demo' },
        isBest: true,
        feedback: { bn: 'দারুণ! পথনাটিকা ও প্রদর্শনী দ্রুত সবার মন জয় করে।', en: 'Fantastic! Street plays and visual demos stick in memory.' },
      },
      {
        text: { bn: 'শুধু কঠিন ইংরেজি চিকিৎসা বইয়ের পাতা বিলি করা', en: 'Hand out dense English medical jargon sheets' },
        isBest: false,
        feedback: { bn: 'সহজ স্থানীয় ভাষায় প্রদর্শনী অনেক বেশি কার্যকর।', en: 'Accessible local language always works better.' },
      },
    ],
    xpReward: 100,
    creditReward: 45,
    hintReward: 1,
  },
  {
    id: 'out_plantation',
    category: 'outreach',
    title: { bn: 'সবুজ ক্যাম্পাস ও বৃক্ষরোপণ কর্মসূচি', en: 'Green Campus & Tree Plantation' },
    location: { bn: 'কলেজ মাঠ ও রাস্তার ধারে', en: 'Campus Grounds & Avenue' },
    description: {
      bn: 'পরিবেশ দিবসে ১০০টি চারা রোপণ ও প্লাস্টিকমুক্ত ক্যাম্পাস গড়ার আউটরিচ উদ্যোগ।',
      en: 'Environment Day outreach planting 100 saplings for a greener neighborhood.',
    },
    prompt: {
      bn: 'চারাগুলো যেন বেঁচে থাকে তার জন্য সেরা পদক্ষেপ কী?',
      en: 'How do you ensure long-term success after planting?',
    },
    options: [
      {
        text: { bn: 'প্রতিটি ছাত্র-দলকে চারা রক্ষণাবেক্ষণ ও জল দেওয়ার দায়িত্ব ভাগ করে দেব', en: 'Assign student eco-teams for weekly watering & tree guards' },
        isBest: true,
        feedback: { bn: 'ঠিক বলেছ! রোপণের পর যত্ন নেওয়াই প্রকৃত পরিবেশ শিক্ষা।', en: 'Exactly right! Sustained stewardship matters most.' },
      },
      {
        text: { bn: 'ছবি তুলেই কর্মসূচি শেষ করে চলে যাব', en: 'Take group photos and leave the saplings unattended' },
        isBest: false,
        feedback: { bn: 'যত্ন না নিলে বেশিরভাগ চারা নষ্ট হয়ে যায়।', en: 'Without care, planted saplings rarely survive.' },
      },
    ],
    xpReward: 100,
    creditReward: 45,
    hintReward: 0,
  },
  {
    id: 'out_digital',
    category: 'outreach',
    title: { bn: 'প্রবীণদের ডিজিটাল সাক্ষরতা সহায়তা শিবির', en: 'Digital Literacy Camp for Seniors' },
    location: { bn: 'কলেজ আইসিটি ল্যাব (খোলা সেশন)', en: 'ICT Lab · Open Outreach Session' },
    description: {
      bn: 'এলাকার প্রবীণ নাগরিকদের নিরাপদ UPI পেমেন্ট ও ফোনের নিরাপত্তা শেখানো হচ্ছে।',
      en: 'Helping senior citizens learn safe mobile use and cyber-scam awareness.',
    },
    prompt: {
      bn: 'সবচেয়ে জরুরি কোন সাইবার নিরাপত্তা বার্তাটি দেবে?',
      en: 'Which cyber safety rule should you emphasize first?',
    },
    options: [
      {
        text: { bn: 'কখনোই অপরিচিত কাউকে OTP বা ব্যাঙ্ক পিন বলবেন না', en: 'Never share OTP, bank PIN, or unknown links with anyone' },
        isBest: true,
        feedback: { bn: 'অসাধারণ! এই একটি সচেতনতা বহু মানুষকে প্রতারণা থেকে বাঁচাবে।', en: 'Vital lesson! Protecting OTP/PIN prevents most digital scams.' },
      },
      {
        text: { bn: 'সব পাসওয়ার্ড কাগজে লিখে ফোনের পেছনে আটকে রাখতে বলব', en: 'Tell them to tape passwords onto their phone cover' },
        isBest: false,
        feedback: { bn: 'এটি অত্যন্ত অনিরাপদ অভ্যাস।', en: 'That exposes private accounts to easy theft.' },
      },
    ],
    xpReward: 115,
    creditReward: 55,
    hintReward: 1,
  },
];
