import { GAME_ASSETS } from './assets';
import { getQuestionsBySemester } from './questions';
import { BilingualText, Semester } from './types';

export const CLASSES_PER_SEMESTER = 5;
export const EXAM_PASS_RATIO = 0.4; // 40% pass mark
export const BREAK_GAME_SECONDS = 600; // Real 10-minute interval between classes (10:00 -> 00:00)
export const BREAK_REAL_SECONDS = 600; // 10 real minutes from when the game opens
export const CLASS_ON_TIME_WINDOW_SEC = 90; // First 1m 30s after bell rings = On Time (+15 XP)
export const CLASS_MISSED_WINDOW_SEC = 240; // After 4m without joining = Missed class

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
    name: { bn: 'Dr. Moumita Mitra', en: 'Dr. Moumita Mitra' },
    role: { bn: 'Asst. Prof. (Bengali)', en: 'Asst. Prof. (Bengali)' },
    subject: { bn: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy', en: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy' },
    portrait: GAME_ASSETS.portraitProfAparna,
    appearanceTop: '#F5EFE6',
    appearanceBottom: '#9A3412',
    accent: '#B45309',
    outfit: 'saree',
    hairStyle: 'bun',
  },
  {
    id: 'malay_acharya',
    name: { bn: 'Mr. Malay Kanti Acharya', en: 'Mr. Malay Kanti Acharya' },
    role: { bn: 'Teacher in Charge (Foundation)', en: 'Teacher in Charge (Foundation)' },
    subject: { bn: '1.1.2 / 1.2.3 · Foundations & Learning', en: '1.1.2 / 1.2.3 · Foundations & Learning' },
    appearanceTop: '#1E3A5F',
    appearanceBottom: '#334155',
    accent: '#CBD5E1',
    outfit: 'sweater_shirt',
    hairStyle: 'parted',
  },
  {
    id: 'dipak_manna',
    name: { bn: 'Mr. Dipak Kumar Manna', en: 'Mr. Dipak Kumar Manna' },
    role: { bn: 'Asst. Prof. (Mathematics)', en: 'Asst. Prof. (Mathematics)' },
    subject: { bn: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT', en: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT' },
    appearanceTop: '#0369A1',
    appearanceBottom: '#1E293B',
    accent: '#E0F2FE',
    outfit: 'shirt_pants',
    hairStyle: 'short',
  },
  {
    id: 'sonali_paul',
    name: { bn: 'Mrs. Sonali Paul', en: 'Mrs. Sonali Paul' },
    role: { bn: 'Asst. Prof. (Foundation)', en: 'Asst. Prof. (Foundation)' },
    subject: { bn: '1.4.6 / 1.4.10 · Inclusive Ed. & Society', en: '1.4.6 / 1.4.10 · Inclusive Ed. & Society' },
    appearanceTop: '#ECFDF5',
    appearanceBottom: '#065F46',
    accent: '#059669',
    outfit: 'kurti_dupatta',
    hairStyle: 'bob',
  },
  {
    id: 'debabrata_baishnab',
    name: { bn: 'Mr. Debabrata Baishnab', en: 'Mr. Debabrata Baishnab' },
    role: { bn: 'Asst. Prof. (History)', en: 'Asst. Prof. (History)' },
    subject: { bn: '1.2.9 / 1.3.7B · Assessment & History', en: '1.2.9 / 1.3.7B · Assessment & History' },
    appearanceTop: '#F8FAFC',
    appearanceBottom: '#1E293B',
    accent: '#7C2D12',
    outfit: 'blazer',
    hairStyle: 'parted',
  },
  {
    id: 'gobinda_santra',
    name: { bn: 'Mr. Gobinda Santra', en: 'Mr. Gobinda Santra' },
    role: { bn: 'Librarian (Library Science)', en: 'Librarian (Library Science)' },
    subject: { bn: '1.1 EPC1 / 1.1.5 · Reading & Library Science', en: '1.1 EPC1 / 1.1.5 · Reading & Library Science' },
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

// LATE TO CLASS — Interactive explanation options when entering Room 101 late after bell rings
export interface LateEntryOption {
  id: string;
  label: BilingualText;
  isHonestBest: boolean;
  confidenceDelta: number;
  xpDelta: number;
  teacherReply: BilingualText;
}

export const LATE_ENTRY_OPTIONS: LateEntryOption[] = [
  {
    id: 'apologize_honestly',
    label: {
      bn: 'Sir/Madam, I am sorry for being late. I will manage time better and reach before the bell.',
      en: 'Sir/Madam, I am sorry for being late. I will manage time better and reach before the bell.',
    },
    isHonestBest: true,
    confidenceDelta: 4,
    xpDelta: 20,
    teacherReply: {
      bn: 'সততা ও বিনয় একজন ভাবী শিক্ষকের বড় গুণ। ঠিক আছে, তাড়াতাড়ি নিজের বেঞ্চে বসে ক্লাসে মন দাও!',
      en: 'Honesty and punctuality reflect a future teacher. Good, take your seat quickly and focus!',
    },
  },
  {
    id: 'rain_traffic',
    label: {
      bn: 'Heavy rain slowed down the bus on the road. I left late from home.',
      en: 'Heavy rain slowed down the bus on the road. I left late from home.',
    },
    isHonestBest: false,
    confidenceDelta: 0,
    xpDelta: 10,
    teacherReply: {
      bn: 'বর্ষার দিনে হাতে একটু বাড়তি সময় নিয়ে বেরোবে। এবার বসে পড়ো, পরের দিন থেকে দেরি কোরো না।',
      en: 'Leave a little earlier during monsoon weather. Take your seat now, and be on time next period.',
    },
  },
  {
    id: 'canteen_delay',
    label: {
      bn: 'I was talking in the canteen and did not notice the bell.',
      en: 'I was talking in the canteen and did not notice the bell.',
    },
    isHonestBest: false,
    confidenceDelta: -4,
    xpDelta: 5,
    teacherReply: {
      bn: 'ক্যান্টিনের আড্ডার চেয়ে ক্লাসের ঘণ্টাকে গুরুত্ব দাও! ভবিষ্যতে শিক্ষক হলে সময়ানুবর্তিতা খুব জরুরি।',
      en: 'Respect the class bell over canteen breaks! Punctuality is essential for a future teacher.',
    },
  },
];

// MONSOON VILLAGE OUTREACH — Dengue & Malaria Awareness Campaigns during Rainy Season
export const MONSOON_VILLAGE_ACTIVITIES: ActivityScenarioDef[] = [
  {
    id: 'vl_stagnant_water',
    category: 'outreach',
    title: { bn: 'Stagnant Water Cleanup', en: 'Stagnant Water Cleanup' },
    location: { bn: 'East Village · Rainwater Lanes', en: 'East Village · Rainwater Lanes' },
    description: {
      bn: 'বর্ষার পর বাড়ির পাশে টায়ার, ডাবের খোলা ও ফুলের টবে জল জমে আছে। এখান থেকেই এডিস মশা জন্মায়।',
      en: 'After heavy rain, water collects in old tyres, coconut shells, and flowerpots—breeding spots for Aedes mosquitoes.',
    },
    prompt: {
      bn: 'ডেঙ্গুর মশার বংশবিস্তার বন্ধ করতে গ্রামবাসীদের প্রথম কোন কাজটি শেখাবে?',
      en: 'What is the first step to stop dengue mosquito breeding?',
    },
    options: [
      {
        text: { bn: 'সপ্তাহে অন্তত একদিন সব পাত্র খালি করে পরিষ্কার ও ঢেকে রাখতে বলব', en: 'Empty, scrub, and cover every water container once a week' },
        isBest: true,
        feedback: { bn: 'দারুণ! জমে থাকা পরিষ্কার জলই এডিস মশার প্রধান প্রজননস্থল।', en: 'Excellent! Clearing stagnant water breaks the Aedes breeding cycle.' },
      },
      {
        text: { bn: 'বৃষ্টির জল বাড়ির সামনেই খোলা রেখে দেব', en: 'Leave rainwater containers uncovered outdoors' },
        isBest: false,
        feedback: { bn: 'খোলা জলে ৭ দিনের মধ্যে মশার লার্ভা তৈরি হয়ে যায়।', en: 'Mosquito larvae develop in uncovered water within a week.' },
      },
    ],
    xpReward: 120,
    creditReward: 55,
    hintReward: 1,
  },
  {
    id: 'vl_mosquito_nets',
    category: 'outreach',
    title: { bn: 'Mosquito Net & Safety Camp', en: 'Mosquito Net & Safety Camp' },
    location: { bn: 'Village Health Stall · ASHA Desk', en: 'Village Health Stall · ASHA Desk' },
    description: {
      bn: 'অনেক পরিবার রাতে ও দিনে ঘুমানোর সময় মশারি ব্যবহার করে না, ফলে ম্যালেরিয়া ও ডেঙ্গুর ঝুঁকি বাড়ছে।',
      en: 'Many families skip using mosquito nets day and night, increasing malaria and dengue risk.',
    },
    prompt: {
      bn: 'মশার কামড় থেকে বাঁচতে কোন পরামর্শটি সবচেয়ে সঠিক?',
      en: 'Which protection advice is most effective for villagers?',
    },
    options: [
      {
        text: { bn: 'দিন ও রাতে মশারি টাঙিয়ে ঘুমানো, পুরো হাতা জামা পরা ও জানালায় নেট লাগানো', en: 'Sleep under mosquito nets day & night, wear full sleeves & fit window screens' },
        isBest: true,
        feedback: { bn: 'একদম ঠিক! ডেঙ্গুর মশা দিনে কামড়ায় আর ম্যালেরিয়ার মশা রাতে—তাই সবসময় সতর্ক থাকতে হবে।', en: 'Spot on! Dengue mosquitoes bite by day and malaria mosquitoes by night.' },
      },
      {
        text: { bn: 'শুধু ঠান্ডা লাগলে তবেই মশারি ব্যবহার করা', en: 'Only use a net during winter months' },
        isBest: false,
        feedback: { bn: 'বর্ষাতেই মশার উপদ্রব ও রোগের ঝুঁকি সবচেয়ে বেশি।', en: 'Mosquito-borne disease peaks right during the monsoon season.' },
      },
    ],
    xpReward: 115,
    creditReward: 50,
    hintReward: 1,
  },
  {
    id: 'vl_fever_awareness',
    category: 'outreach',
    title: { bn: 'Fever Signs & Clinic Referral', en: 'Fever Signs & Clinic Referral' },
    location: { bn: 'East Village · Community Yard', en: 'East Village · Community Yard' },
    description: {
      bn: 'একজন গ্রামবাসীর তিন দিন ধরে প্রবল জ্বর, মাথাব্যথা ও চোখে ব্যথা হচ্ছে।',
      en: 'A villager has had high fever, headache, and eye pain for three days.',
    },
    prompt: {
      bn: 'শিক্ষার্থী স্বেচ্ছাসেবক হিসেবে তুমি তাকে কী পরামর্শ দেবে?',
      en: 'As a student health volunteer, what should you advise?',
    },
    options: [
      {
        text: { bn: 'তাড়াতাড়ি স্বাস্থ্যকেন্দ্রে NS1/ম্যালেরিয়া টেস্ট করাতে বলব এবং প্রচুর জল ও ORS খেতে বলব', en: 'Visit the health clinic for NS1/Malaria tests promptly and hydrate with ORS' },
        isBest: true,
        feedback: { bn: 'চমৎকার! নিজে থেকে অ্যাসপিরিন/পেইনকিলার না খেয়ে দ্রুত রক্ত পরীক্ষা করানো জরুরি।', en: 'Great! Early blood testing and hydration save lives; avoid self-medicating painkillers.' },
      },
      {
        text: { bn: 'দোকান থেকে নিজেই অ্যাসপিরিন বা ব্যথার ওষুধ খেয়ে বাড়িতে থাকতে বলব', en: 'Tell them to self-medicate aspirin at home' },
        isBest: false,
        feedback: { bn: 'ডেঙ্গু জ্বরে অ্যাসপিরিন রক্তক্ষরণের ঝুঁকি বাড়ায়—কখনোই দেওয়া উচিত নয়।', en: 'Aspirin increases bleeding risk in dengue and must be avoided.' },
      },
    ],
    xpReward: 125,
    creditReward: 60,
    hintReward: 1,
  },
  {
    id: 'vl_ors_hygiene',
    category: 'outreach',
    title: { bn: 'Safe Water & ORS Drive', en: 'Safe Water & ORS Drive' },
    location: { bn: 'Village Handpump · Monsoon Point', en: 'Village Handpump · Monsoon Point' },
    description: {
      bn: 'অতিরিক্ত বৃষ্টিতে টিউবওয়েলের চারপাশ কাদা ও নোংরা হয়ে গেছে, পানীয় জল দূষিত হওয়ার ভয় রয়েছে।',
      en: 'Heavy rains muddied the handpump surroundings, raising risks of contaminated drinking water.',
    },
    prompt: {
      bn: 'বর্ষায় পানিবাহিত রোগ ঠেকাতে কোন পদ্ধতিটি শেখাবে?',
      en: 'Which safe drinking water habit should you demonstrate?',
    },
    options: [
      {
        text: { bn: 'জল ফুটিয়ে বা ফিল্টার করে পান করা এবং ডায়রিয়া হলে ORS বানানো শেখানো', en: 'Boil/filter drinking water & demonstrate proper ORS preparation' },
        isBest: true,
        feedback: { bn: 'অসাধারণ! নিরাপদ জল ও সঠিক ORS তৈরি বর্ষাকালে জীবন রক্ষা করে।', en: 'Wonderful! Boiled water and ORS prevent severe monsoon dehydration.' },
      },
      {
        text: { bn: 'জমে থাকা খোলা বৃষ্টির জল সরাসরি পান করতে বলা', en: 'Drink collected open puddle water directly' },
        isBest: false,
        feedback: { bn: 'অপরিশোধিত জল ডায়রিয়া, টাইফয়েড ও জন্ডিস ছড়াতে পারে।', en: 'Untreated water spreads cholera, typhoid, and jaundice.' },
      },
    ],
    xpReward: 110,
    creditReward: 50,
    hintReward: 0,
  },
  {
    id: 'vl_awareness_rally',
    category: 'outreach',
    title: { bn: 'Rainy-Day Awareness Rally', en: 'Rainy-Day Awareness Rally' },
    location: { bn: 'Village Main Lane', en: 'Village Main Lane' },
    description: {
      bn: 'কলেজের সহপাঠীরা ছাতা মাথায় নিয়ে গ্রামে ডেঙ্গু-ম্যালেরিয়া সচেতনতামূলক পোস্টার ও পথনাটিকা করবে।',
      en: 'Classmates carry umbrellas through the village lane with dengue & malaria posters and a street play.',
    },
    prompt: {
      bn: 'গ্রামবাসীদের সহজে সচেতন করতে কোন বার্তাটি সবচেয়ে বেশি কাজ করবে?',
      en: 'Which outreach message reaches villagers most clearly?',
    },
    options: [
      {
        text: { bn: 'সহজ বাংলা পোস্টার, মাইকিং ও “জল জমতে দেবেন না, মশারি ব্যবহার করুন” পথনাটিকা', en: 'Simple local-language posters, mic announcement & short street play' },
        isBest: true,
        feedback: { bn: 'দারুণ উদ্যোগ! এইভাবেই একজন বি.এড. শিক্ষার্থী সমাজে প্রকৃত পরিবর্তন আনে।', en: 'Inspiring teamwork! Practical community outreach is a hallmark of B.Ed. leadership.' },
      },
      {
        text: { bn: 'শুধু কঠিন বৈজ্ঞানিক ইংরেজি শব্দ লিখে দেওয়ালে আটকে রাখা', en: 'Post dense scientific English notes only' },
        isBest: false,
        feedback: { bn: 'সহজ স্থানীয় ভাষায় ছবি ও নাটিকা অনেক বেশি কার্যকর।', en: 'Visual local-language demos communicate far better.' },
      },
    ],
    xpReward: 130,
    creditReward: 60,
    hintReward: 1,
  },
];
