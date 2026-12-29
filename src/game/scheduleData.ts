import { GAME_ASSETS } from './assets';
import { getQuestionsBySemester } from './questions';
import { BilingualText, Semester } from './types';

export const CLASSES_PER_SEMESTER = 5;
export const EXAM_PASS_RATIO = 0.4; // 40% pass mark
export const BREAK_GAME_SECONDS = 600; // Real 10-minute interval between classes (10:00 -> 00:00)
export const BREAK_REAL_SECONDS = 600; // 10 real minutes from when the game opens
export const CLASS_ON_TIME_WINDOW_SEC = 90; // First 1m 30s after bell rings = On Time (+15 XP)
export const CLASS_MISSED_WINDOW_SEC = 240; // After 4m without joining = Missed class

export interface TeacherLectureInfo {
  courseCodes: string;
  creditsAndMarks: string;
  unitSummary: BilingualText;
  keyPoints: BilingualText[];
  classroomTip: BilingualText;
  practicumLink: BilingualText;
}

export interface ClassFacultyDef {
  id: string;
  name: BilingualText;
  role: BilingualText;
  subject: BilingualText;
  gender: 'male' | 'female';
  portrait?: string;
  appearanceSkin: string;
  appearanceHair: string;
  appearanceTop: string;
  appearanceBottom: string;
  accent: string;
  outfit: 'saree' | 'shirt_pants' | 'sweater_shirt' | 'kurti_dupatta' | 'blazer';
  hairStyle: 'bun' | 'parted' | 'short' | 'bob';
  hasGlasses?: boolean;
  hasBeard?: boolean;
  hasLanyard?: boolean;
  propInHand?: 'chalk' | 'notebook' | 'teacup' | 'tablet' | 'briefcase';
  lecture: TeacherLectureInfo;
}

export const BED_COURSE_OVERVIEW: Array<{
  sem: string;
  marks: string;
  title: BilingualText;
  details: BilingualText;
}> = [
  {
    sem: 'Semester 1',
    marks: '500 Marks · 20 Cr',
    title: { bn: 'ভিত্তি, শিশু বিকাশ ও ভাষা', en: 'Foundations, Child Dev & Language' },
    details: {
      bn: 'Course 1.1.1 (শিশু বিকাশ ও বৃদ্ধি), 1.1.2 (সমকালীন ভারত ও শিক্ষা), 1.1.4 (পাঠ্যক্রমের সর্বত্র ভাষা), 1.1.5 (বিষয় ও পাঠ্যক্রম) এবং 1.1 EPC1 (পঠন ও প্রতিফলন)।',
      en: 'Courses 1.1.1 (Childhood & Growing Up), 1.1.2 (Contemporary India & Ed.), 1.1.4 (LAC), 1.1.5 (Disciplines & Subjects) and 1.1 EPC1 (Reading & Reflecting).',
    },
  },
  {
    sem: 'Semester 2',
    marks: '500 Marks · 20 Cr',
    title: { bn: 'শিক্ষণ-শিখন, পেডাগজি ও মূল্যায়ন', en: 'Teaching, Pedagogy & Assessment' },
    details: {
      bn: 'Course 1.2.3 (শিক্ষণ ও শিখন), 1.2.7A (পদ্ধতিগত পাঠদান-১ + মাইক্রো-টিচিং), 1.2.8A (জ্ঞান ও পাঠ্যক্রম-১), 1.2.9 (শিখনের মূল্যায়ন) এবং 1.2 EPC2 (নাট্য ও চারুকলা)।',
      en: 'Courses 1.2.3 (Learning & Teaching), 1.2.7A (Pedagogy Part I + Micro-Teaching), 1.2.8A (Knowledge & Curriculum I), 1.2.9 (Assessment for Learning) and 1.2 EPC2 (Drama & Art).',
    },
  },
  {
    sem: 'Semester 3',
    marks: '500 Marks · 20 Cr',
    title: { bn: '১৬ সপ্তাহের স্কুল ইন্টার্নশিপ', en: '16-Week School Internship' },
    details: {
      bn: 'Course 1.3.7B (পদ্ধতিগত পাঠদান-২), ৬০টি লার্নিং ডিজাইন (LD), Achievement Test ও Blue Print, Action Research, Co-curricular পরিচালনা ও Community Outreach ক্যাম্প।',
      en: 'Course 1.3.7B (Pedagogy Part II), 60 real Learning Designs (LDs), Achievement Test + Blueprint, Action Research, Co-curricular activities & Community Outreach.',
    },
  },
  {
    sem: 'Semester 4',
    marks: '500 Marks · 20 Cr',
    title: { bn: 'অন্তর্ভুক্তি, আইসিটি ও আত্ম-উপলব্ধি', en: 'Inclusion, ICT & Self-Development' },
    details: {
      bn: 'Course 1.4.6 (লিঙ্গ, বিদ্যালয় ও সমাজ), 1.4.8B (পাঠ্যক্রম-২), 1.4.10 (অন্তর্ভুক্তিমূলক বিদ্যালয়), 1.4.11 (ঐচ্ছিক বিষয়), 1.4 EPC3 (শিক্ষায় ICT) ও 1.4 EPC4 (যোগব্যায়াম ও আত্ম-উপলব্ধি)।',
      en: 'Courses 1.4.6 (Gender, School & Society), 1.4.8B (Curriculum II), 1.4.10 (Inclusive School), 1.4.11 (Optional Course), 1.4 EPC3 (ICT) & 1.4 EPC4 (Yoga & Self).',
    },
  },
];

// Verified non-yellow college faculty pool (excludes all yellow-highlighted rows)
export const CLASS_FACULTY_POOL: ClassFacultyDef[] = [
  {
    id: 'dr_moumita',
    name: { bn: 'Dr. Moumita Mitra', en: 'Dr. Moumita Mitra' },
    role: { bn: 'Asst. Prof. (Bengali)', en: 'Asst. Prof. (Bengali)' },
    subject: { bn: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy', en: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy' },
    gender: 'female',
    portrait: GAME_ASSETS.portraitProfAparna,
    appearanceSkin: '#D69E73',
    appearanceHair: '#27272A',
    appearanceTop: '#F5EFE6',
    appearanceBottom: '#9A3412',
    accent: '#B45309',
    outfit: 'saree',
    hairStyle: 'bun',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'notebook',
    lecture: {
      courseCodes: '1.1.1 (Childhood & Growing Up) · 1.1.4 (Language Across Curriculum)',
      creditsAndMarks: '1.1.1: 4 Credits (100 Marks) · 1.1.4: 2 Credits (50 Marks)',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা জানব শিশু কীভাবে ধাপে ধাপে শেখে এবং প্রতিটি বিষয়ের পাঠদানে মাতৃভাষা ও স্পষ্ট যোগাযোগের ভূমিকা কতটা গভীর।',
        en: 'Today we explore how children grow cognitively and why every subject teacher plays a direct role in language development.',
      },
      keyPoints: [
        {
          bn: 'পিয়াজেঁর ৪টি স্তর: Sensorimotor (0–2), Preoperational (2–7), Concrete (7–11) ও Formal Operational (11+)।',
          en: 'Piaget’s 4 stages: Sensorimotor (0–2), Preoperational (2–7), Concrete (7–11), and Formal Operational (11+).',
        },
        {
          bn: 'ভাইগটস্কির ZPD ও Scaffolding: শিক্ষকের সামান্য সহায়তায় শিক্ষার্থী নিজের সীমার চেয়ে বেশি শিখতে পারে।',
          en: 'Vygotsky’s ZPD & Scaffolding: Guided support helps learners solve tasks beyond solo ability.',
        },
        {
          bn: 'LAC নীতি: বাংলা, ইংরেজি, বিজ্ঞান ও গণিত—প্রতিটি ক্লাসেই শোনা, বলা, পড়া ও লেখার চর্চা জরুরি।',
          en: 'LAC Principle: Listening, speaking, reading, and writing belong in every school subject.',
        },
        {
          bn: 'কৈশোরকাল (Identity vs. Role Confusion): এই বয়সে ছাত্রদের বকুনি নয়, সহমর্মিতা ও দিকনির্দেশনা দরকার।',
          en: 'Adolescence (Identity vs. Role Confusion): Learners thrive on empathy and constructive mentorship.',
        },
      ],
      classroomTip: {
        bn: 'পাঠ শুরুর আগে সহজ মাতৃভাষার উদাহরণ ও গল্প দিয়ে শিক্ষার্থীদের পূর্বজ্ঞান (Previous Knowledge) যাচাই করো।',
        en: 'Always activate prior knowledge using familiar mother-tongue stories before introducing abstract terms.',
      },
      practicumLink: {
        bn: 'এই তত্ত্বটি ১ম সেমিস্টারের Case Study এবং ৩য় সেমিস্টারের ৬০টি Learning Design-এ সরাসরি কাজে লাগবে।',
        en: 'Directly powers your Semester 1 Case Study practicum and Semester 3 Learning Designs (LDs).',
      },
    },
  },
  {
    id: 'malay_acharya',
    name: { bn: 'Mr. Malay Kanti Acharya', en: 'Mr. Malay Kanti Acharya' },
    role: { bn: 'Teacher in Charge (Foundation)', en: 'Teacher in Charge (Foundation)' },
    subject: { bn: '1.1.2 / 1.2.3 · Foundations & Learning', en: '1.1.2 / 1.2.3 · Foundations & Learning' },
    gender: 'male',
    appearanceSkin: '#C9966E',
    appearanceHair: '#1E293B',
    appearanceTop: '#1E3A5F',
    appearanceBottom: '#334155',
    accent: '#CBD5E1',
    outfit: 'sweater_shirt',
    hairStyle: 'parted',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'tablet',
    lecture: {
      courseCodes: '1.1.2 (Contemporary India & Ed.) · 1.2.3 (Learning & Teaching)',
      creditsAndMarks: 'Each Course: 4 Credits · 100 Marks (70 Written + 30 Internal)',
      unitSummary: {
        bn: 'ভারতের সাংবিধানিক শিক্ষা-অধিকার, NEP 2020 এবং আধুনিক নির্মিতিবাদী (Constructivist) শিক্ষণ পদ্ধতির মূল ভিত্তি।',
        en: 'Core pillars of India’s constitutional education rights, NEP 2020, and constructivist classroom teaching.',
      },
      keyPoints: [
        {
          bn: 'Article 21A ও RTE Act 2009: ৬–১৪ বছর বয়সি প্রতিটি শিশুর বিনামূল্যে ও বাধ্যতামূলক শিক্ষার অধিকার।',
          en: 'Article 21A & RTE Act 2009: Free and compulsory elementary education for every child aged 6–14.',
        },
        {
          bn: 'NEP 2020 কাঠামো (5+3+3+4): মুখস্থবিদ্যা বাদ দিয়ে অভিজ্ঞতাভিত্তিক ও আনন্দময় শিখনে গুরুত্ব।',
          en: 'NEP 2020 (5+3+3+4): Shifts away from rote learning toward experiential, competency-based growth.',
        },
        {
          bn: '5E শিখন মডেল: Engage → Explore → Explain → Elaborate → Evaluate—আদর্শ ক্লাস পরিচালনার ধাপ।',
          en: '5E Constructivist Model: Engage → Explore → Explain → Elaborate → Evaluate for active classrooms.',
        },
        {
          bn: 'Intrinsic Motivation: পুরস্কার বা ভয়ের বদলে কৌতূহল ও জানার আনন্দ জাগানোই সেরা শিক্ষকের কাজ।',
          en: 'Intrinsic Motivation: Sparking genuine curiosity sustains learning far beyond grades or fear.',
        },
      ],
      classroomTip: {
        bn: 'একটানা বক্তৃতা না দিয়ে প্রতি ১০–১২ মিনিটে দলগত আলোচনা (Think–Pair–Share) করাও।',
        en: 'Break lectures every 10–12 minutes with quick Think–Pair–Share peer discussions.',
      },
      practicumLink: {
        bn: 'Semester 2-এর Lesson Observation এবং Seminar Presentation-এ এই নীতিগুলো যুক্ত করবে।',
        en: 'Use these frameworks inside Semester 2 Seminar Presentations and School Observation logs.',
      },
    },
  },
  {
    id: 'dipak_manna',
    name: { bn: 'Mr. Dipak Kumar Manna', en: 'Mr. Dipak Kumar Manna' },
    role: { bn: 'Asst. Prof. (Mathematics)', en: 'Asst. Prof. (Mathematics)' },
    subject: { bn: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT', en: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT' },
    gender: 'male',
    appearanceSkin: '#C48E66',
    appearanceHair: '#18181B',
    appearanceTop: '#0369A1',
    appearanceBottom: '#1E293B',
    accent: '#E0F2FE',
    outfit: 'shirt_pants',
    hairStyle: 'short',
    hasGlasses: false,
    hasBeard: false,
    hasLanyard: true,
    propInHand: 'tablet',
    lecture: {
      courseCodes: '1.2.7A (Pedagogy Part I) · 1.4 EPC3 (Critical Understanding of ICT)',
      creditsAndMarks: '1.2.7A: 2 Credits (50 Marks) · EPC3: 2 Credits (50 Marks)',
      unitSummary: {
        bn: 'মাইক্রো-টিচিং দক্ষতা, কম খরচের TLM তৈরি এবং শ্রেণিকক্ষে স্মার্ট/ব্লেন্ডেড আইসিটি ব্যবহারের কৌশল।',
        en: 'Mastering micro-teaching skills, low-cost TLMs, and ethical blended ICT tools for real classrooms.',
      },
      keyPoints: [
        {
          bn: 'মাইক্রো-টিচিং চক্র (৩৬ মিনিট): Teach (6m) → Feedback (6m) → Re-plan (12m) → Re-teach (6m) → Re-feedback (6m)।',
          en: 'Micro-Teaching Cycle (36 min): Teach (6) → Feedback (6) → Re-plan (12) → Re-teach (6) → Re-feedback (6).',
        },
        {
          bn: '৫টি মূল দক্ষতা: Set Induction, Questioning, Blackboard Writing, Reinforcement ও Illustration with Examples।',
          en: 'Core skills: Set Induction, Probing Questions, Blackboard Skill, Reinforcement & Illustrating Examples.',
        },
        {
          bn: 'Blended Learning: মুখোমুখি পাঠদানের সাথে অডিও-ভিজুয়াল স্লাইড, সিমুলেশন ও কুইজের সুসমন্বয়।',
          en: 'Blended Learning: Combine in-person warmth with interactive slides, simulations, and formative quizzes.',
        },
        {
          bn: 'ডিজিটাল নৈতিকতা: অন্যের লেখা কপি না করে (No Plagiarism) সর্বদা উৎস বা Creative Commons উল্লেখ করো।',
          en: 'Digital Ethics: Avoid plagiarism—credit original sources and prefer Creative Commons materials.',
        },
      ],
      classroomTip: {
        bn: 'ব্ল্যাকবোর্ডে ৪৫° কোণে দাঁড়িয়ে বড় অক্ষরে লেখো যাতে ছাত্রদের দিকে দৃষ্টি-সংযোগ বজায় থাকে।',
        en: 'Stand at roughly 45° while writing neatly on the board to keep eye contact and discipline.',
      },
      practicumLink: {
        bn: 'কলেজের ICT Lab ও Micro-Teaching Studio-তে ৫টি দক্ষতা চর্চা ও PPT/E-Content তৈরি জমা দিতে হবে।',
        en: 'Complete 5 simulated micro-lessons in the Studio and build an E-Content deck in the ICT Lab.',
      },
    },
  },
  {
    id: 'sonali_paul',
    name: { bn: 'Mrs. Sonali Paul', en: 'Mrs. Sonali Paul' },
    role: { bn: 'Asst. Prof. (Foundation)', en: 'Asst. Prof. (Foundation)' },
    subject: { bn: '1.4.6 / 1.4.10 · Inclusive Ed. & Society', en: '1.4.6 / 1.4.10 · Inclusive Ed. & Society' },
    gender: 'female',
    appearanceSkin: '#D7A47C',
    appearanceHair: '#1C1917',
    appearanceTop: '#ECFDF5',
    appearanceBottom: '#065F46',
    accent: '#059669',
    outfit: 'kurti_dupatta',
    hairStyle: 'bob',
    hasGlasses: false,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'chalk',
    lecture: {
      courseCodes: '1.4.6 (Gender, School & Society) · 1.4.10 (Creating an Inclusive School)',
      creditsAndMarks: 'Each Course: 2 Credits · 50 Marks (35 Written + 15 Internal)',
      unitSummary: {
        bn: 'লিঙ্গ-সমতা, বিশেষ চাহিদাসম্পন্ন শিশুদের মূলধারায় শিক্ষা এবং বাধামুক্ত শ্রেণিকক্ষ (UDL) গঠনের উপায়।',
        en: 'Building gender-equitable, barrier-free classrooms that welcome every learner through UDL.',
      },
      keyPoints: [
        {
          bn: 'RPwD Act 2016: ভারতে ২১ ধরনের প্রতিবন্ধকতা স্বীকৃত—সবার সমান শিক্ষার আইনি অধিকার নিশ্চিত।',
          en: 'RPwD Act 2016: Recognizes 21 disability categories with guaranteed inclusive schooling rights.',
        },
        {
          bn: 'UDL-এর ৩ স্তম্ভ: একাধিক মাধ্যমে উপস্থাপনা, সক্রিয় অংশগ্রহণ এবং প্রকাশের স্বাধীন সুযোগ।',
          en: 'UDL’s 3 Pillars: Multiple means of Engagement, Representation, and Action/Expression.',
        },
        {
          bn: 'Sex vs. Gender: Sex জৈবিক, আর Gender সমাজ-নির্মিত ভূমিকা—পাঠ্যবইয়ে বৈষম্য ভাঙা শিক্ষকের দায়িত্ব।',
          en: 'Sex vs. Gender: Sex is biological, Gender is social—teachers actively break classroom stereotypes.',
        },
        {
          bn: 'Hidden Curriculum: সহমর্মিতা, পারস্পরিক সম্মান ও সমানাধিকার বিদ্যালয়ের সংস্কৃতি থেকেই শিশুরা শেখে।',
          en: 'Hidden Curriculum: Fairness, dignity, and respect are absorbed from everyday teacher conduct.',
        },
      ],
      classroomTip: {
        bn: 'দৃষ্টি বা শ্রবণ-সমস্যাযুক্ত শিশুদের সামনের বেঞ্চে বসাও এবং অডিও-ভিজুয়াল ও ব্রেইল/বড় ফন্টের সহায়তা দাও।',
        en: 'Seat learners with visual/hearing needs near the front and pair spoken cues with clear visuals.',
      },
      practicumLink: {
        bn: 'Semester 4-এর Inclusive School Field Visit রিপোর্ট ও Gender Audit প্র্যাকটিকামে সরাসরি ব্যবহৃত হবে।',
        en: 'Directly prepares your Semester 4 Inclusive School visit log and textbook Gender Audit practicum.',
      },
    },
  },
  {
    id: 'debabrata_baishnab',
    name: { bn: 'Mr. Debabrata Baishnab', en: 'Mr. Debabrata Baishnab' },
    role: { bn: 'Asst. Prof. (History)', en: 'Asst. Prof. (History)' },
    subject: { bn: '1.2.9 / 1.3.7B · Assessment & History', en: '1.2.9 / 1.3.7B · Assessment & History' },
    gender: 'male',
    appearanceSkin: '#C48D65',
    appearanceHair: '#6B7280',
    appearanceTop: '#F8FAFC',
    appearanceBottom: '#1E293B',
    accent: '#7C2D12',
    outfit: 'blazer',
    hairStyle: 'parted',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'briefcase',
    lecture: {
      courseCodes: '1.2.9 (Assessment for Learning) · 1.3.7B (Pedagogy II & Internship)',
      creditsAndMarks: '1.2.9: 4 Credits (100 Marks) · 1.3.7B: 16 Credits (400 Marks)',
      unitSummary: {
        bn: 'ন্যায্য মূল্যায়ন, ব্লুম’স ট্যাক্সোনমি, ব্লু-প্রিন্ট, কর্মমূলক গবেষণা (Action Research) এবং ১৬ সপ্তাহের স্কুল ইন্টার্নশিপ।',
        en: 'Fair evaluation, Bloom’s Taxonomy, Achievement Test blueprints, Action Research & the 16-week internship.',
      },
      keyPoints: [
        {
          bn: 'Revised Bloom’s Taxonomy: Remember → Understand → Apply → Analyze → Evaluate → Create।',
          en: 'Revised Bloom’s Taxonomy: Remember → Understand → Apply → Analyze → Evaluate → Create.',
        },
        {
          bn: 'Formative বনাম Diagnostic বনাম Summative: দুর্বলতা ধরতে Diagnostic, উন্নতিতে Formative এবং শেষে Summative।',
          en: 'Diagnostic finds gaps, Formative guides daily growth, Summative measures overall mastery.',
        },
        {
          bn: 'Blue Print ও Rubric: প্রশ্নপত্রের বৈধতা ও প্রকল্পের নিরপেক্ষ নম্বর বণ্টনের বৈজ্ঞানিক পদ্ধতি।',
          en: 'Blueprints ensure balanced tests; Rubrics keep oral and project grading transparent.',
        },
        {
          bn: 'Action Research চক্র: Plan → Act → Observe → Reflect—শ্রেণিকক্ষের আসল সমস্যা সমাধানে।',
          en: 'Action Research cycle (Plan → Act → Observe → Reflect) solves real classroom challenges.',
        },
      ],
      classroomTip: {
        bn: 'শুধু নম্বর নয়, ছাত্রের খাতায় ইতিবাচক ও গঠনমূলক মন্তব্য (Constructive Feedback) লিখে দাও।',
        en: 'Pair marks with concrete, encouraging feedback explaining how the learner can improve next time.',
      },
      practicumLink: {
        bn: 'Semester 3-এর ৬০টি LD, Achievement Test ফাইল ও Action Research প্রজেক্ট এই ক্লাসের ওপর নির্ভরশীল।',
        en: 'Essential for your Semester 3 60-LD portfolio, Achievement Test file, and Action Research report.',
      },
    },
  },
  {
    id: 'gobinda_santra',
    name: { bn: 'Mr. Gobinda Santra', en: 'Mr. Gobinda Santra' },
    role: { bn: 'Librarian (Library Science)', en: 'Librarian (Library Science)' },
    subject: { bn: '1.1 EPC1 / 1.1.5 · Reading & Library Science', en: '1.1 EPC1 / 1.1.5 · Reading & Library Science' },
    gender: 'male',
    appearanceSkin: '#C89268',
    appearanceHair: '#1E293B',
    appearanceTop: '#0F766E',
    appearanceBottom: '#1E293B',
    accent: '#CCFBF1',
    outfit: 'shirt_pants',
    hairStyle: 'parted',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'notebook',
    lecture: {
      courseCodes: '1.1 EPC1 (Reading & Reflecting on Texts) · 1.1.5 (Disciplines & Subjects)',
      creditsAndMarks: 'Each Course: 2 Credits · 50 Marks',
      unitSummary: {
        bn: 'গভীর পঠন কৌশল, সমালোচনামূলক প্রতিফলন (Reflective Journal), আন্তঃবিভাগীয় জ্ঞান ও স্কুল গ্রন্থাগার পরিচালনা।',
        en: 'Active reading strategies, reflective journaling, interdisciplinary thinking, and library stewardship.',
      },
      keyPoints: [
        {
          bn: 'Skimming vs. Scanning: দ্রুত মূল ভাব বুঝতে Skimming এবং নির্দিষ্ট তারিখ বা সূত্র খুঁজতে Scanning।',
          en: 'Skimming grasps overall gist quickly; Scanning pinpoints specific facts, dates, or definitions.',
        },
        {
          bn: 'আন্তঃবিভাগীয় দৃষ্টিভঙ্গি: বিজ্ঞান, ভূগোল ও সমাজকে বাস্তব জীবনের সমস্যার (যেমন জল ও স্বাস্থ্য) সাথে যুক্ত করা।',
          en: 'Interdisciplinary Lens: Connect science, geography & society around real themes like health & water.',
        },
        {
          bn: 'Reflective Journal: প্রতিটি বই বা ক্লাসের পর নিজের মতামত ও প্রশ্ন লিখে রাখলে বিশ্লেষণ ক্ষমতা বাড়ে।',
          en: 'Reflective Journaling: Writing personal takeaways and open questions deepens critical thought.',
        },
        {
          bn: 'EPC1–4 পরিচিতি: Reading, Drama/Art, ICT ও Yoga/Self—এই ৪টি প্র্যাকটিকাল একজন পূর্ণাঙ্গ শিক্ষক গড়ে তোলে।',
          en: 'EPC 1–4 Overview: Reading, Drama/Art, ICT & Yoga/Self shape well-rounded reflective educators.',
        },
      ],
      classroomTip: {
        bn: 'ক্লাসে পাঠ্যবইয়ের বাইরেও গল্প, সংবাদপত্র ও রেফারেন্স বই ব্যবহারে শিক্ষার্থীদের উৎসাহিত করো।',
        en: 'Encourage learners to explore storybooks, newspapers, and reference shelves beyond textbooks.',
      },
      practicumLink: {
        bn: 'কেন্দ্রীয় গ্রন্থাগার থেকে বুক-রিভিউ ও প্রতিফলনমূলক ডায়েরি লিখে ১ম সেমিস্টারের EPC1 সম্পন্ন করবে।',
        en: 'Complete Semester 1 EPC1 via book reviews, reading logs, and structured text reflections.',
      },
    },
  },
];

const TEACHING_FACULTY_IDS = [
  'dr_moumita',
  'malay_acharya',
  'dipak_manna',
  'sonali_paul',
  'debabrata_baishnab',
] as const;

export function getFacultyById(id: string): ClassFacultyDef {
  return CLASS_FACULTY_POOL.find((f) => f.id === id) || CLASS_FACULTY_POOL[0];
}

// Each semester rotates teachers across campus rooms, while Librarian (Mr. Gobinda Santra) ALWAYS remains unchanged!
export function getSemesterRoomFacultyMap(semester: Semester): Record<string, ClassFacultyDef> {
  const offset = Math.max(0, (semester - 1) % TEACHING_FACULTY_IDS.length);
  const pick = (slot: number) =>
    getFacultyById(TEACHING_FACULTY_IDS[(slot + offset) % TEACHING_FACULTY_IDS.length]);

  return {
    prof_aparna: pick(0),     // Room 101
    dr_bose: pick(1),         // Psychology Lab
    mr_roy: pick(2),          // ICT Lab
    ms_banerjee: pick(3),     // Inclusive Room
    exam_controller: pick(4), // Exam Hall
    mrs_dutta: getFacultyById('gobinda_santra'), // Fixed Librarian across all 4 semesters
  };
}

export function getSemesterRoomFacultyByRoomId(semester: Semester, roomId: string): ClassFacultyDef | undefined {
  const map = getSemesterRoomFacultyMap(semester);
  if (roomId === 'room101') return map.prof_aparna;
  if (roomId === 'psych_lab') return map.dr_bose;
  if (roomId === 'ict_lab') return map.mr_roy;
  if (roomId === 'inclusive_room') return map.ms_banerjee;
  if (roomId === 'exam_hall') return map.exam_controller;
  if (roomId === 'library') return map.mrs_dutta;
  return undefined;
}

export function pickNextClassTeacher(usedIds: string[], seedOffset = 0): ClassFacultyDef {
  // Rotate through teaching faculty (Librarian Mr. Gobinda Santra stays dedicated to the Library)
  const teachingPool = CLASS_FACULTY_POOL.filter((f) => f.id !== 'gobinda_santra');
  const unused = teachingPool.filter((f) => !usedIds.includes(f.id));
  const pool = unused.length > 0 ? unused : teachingPool;
  return pool[Math.abs(seedOffset) % pool.length];
}

// Pick 3 focused questions for each class session (rotated cleanly across the 96-question pool)
export function getClassQuestions(semester: Semester, classNumber: number): string[] {
  const pool = getQuestionsBySemester(semester);
  const count = Math.min(3, pool.length);
  const start = ((classNumber - 1) * count) % Math.max(1, pool.length);
  const chosen: string[] = [];
  for (let i = 0; i < count; i++) {
    chosen.push(pool[(start + i) % pool.length].id);
  }
  return chosen;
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
  speakerNpcId?: string;
  speakerName?: string;
  speakerGender?: 'male' | 'female';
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
    speakerNpcId: 'village_head',
    speakerName: 'Mr. Haripada Mondal',
    speakerGender: 'male',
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
    speakerNpcId: 'asha_didi',
    speakerName: 'Mrs. Kabita Das',
    speakerGender: 'female',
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
    speakerNpcId: 'asha_didi',
    speakerName: 'Mrs. Kabita Das',
    speakerGender: 'female',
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
    speakerNpcId: 'village_head',
    speakerName: 'Mr. Haripada Mondal',
    speakerGender: 'male',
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
    speakerNpcId: 'village_youth',
    speakerName: 'Subhajit Roy',
    speakerGender: 'male',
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
