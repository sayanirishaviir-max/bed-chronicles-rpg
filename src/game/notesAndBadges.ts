import { BadgeDef, StudyNoteDef } from './types';

export const STUDY_NOTES: StudyNoteDef[] = [
  {
    id: 'note_orientation',
    semester: 1,
    subject: { bn: 'বি.এড. পরিচিতি', en: 'B.Ed. Orientation' },
    title: { bn: 'শিক্ষক প্রশিক্ষণের মূল লক্ষ্য', en: 'Core Aims of Teacher Education' },
    keyTerm: 'NCTE · 4 Semesters',
    bullets: [
      { bn: 'শিশুকেন্দ্রিক ও অন্তর্ভুক্তিমূলক শিক্ষা নিশ্চিত করাই আধুনিক শিক্ষকের প্রধান দায়িত্ব।', en: 'Ensuring child-centered and inclusive education is a modern teacher’s core duty.' },
      { bn: 'দুই বছরের বি.এড. কোর্সে ৪টি সেমিস্টারে তত্ত্ব, মাইক্রো-টিচিং, ইন্টার্নশিপ ও গবেষণা অন্তর্ভুক্ত থাকে।', en: 'The 2-year B.Ed. spans 4 semesters covering theory, micro-teaching, internship, and research.' },
    ],
  },
  {
    id: 'note_piaget',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Child Development' },
    title: { bn: 'পিয়াজেঁ ও ভাইগটস্কির মূল তত্ত্ব', en: 'Piaget & Vygotsky Essentials' },
    keyTerm: 'ZPD · Scaffolding',
    bullets: [
      { bn: 'পিয়াজেঁর ৪টি স্তর: সংবেদনশীল-চালক (০-২), প্রাক্-সক্রিয় (২-৭), মূর্ত-সক্রিয় (৭-১১), বিমূর্ত-সক্রিয় (১১+)।', en: 'Piaget’s 4 stages: Sensorimotor, Preoperational, Concrete Operational, Formal Operational.' },
      { bn: 'ভাইগটস্কির ZPD হলো সেই ব্যবধান যেখানে দক্ষ সহায়তায় (Scaffolding) শিশু আরও ভালো শিখতে পারে।', en: 'Vygotsky’s ZPD is the gap bridged with guided assistance (scaffolding).' },
    ],
  },
  {
    id: 'note_intelligence',
    semester: 1,
    subject: { bn: 'শিক্ষা মনোবিজ্ঞান', en: 'Educational Psychology' },
    title: { bn: 'বহুমুখী বুদ্ধিমত্তা ও শিক্ষণ তত্ত্ব', en: 'Multiple Intelligences & Learning' },
    keyTerm: 'Howard Gardner · IQ',
    bullets: [
      { bn: 'হাওয়ার্ড গার্ডনার ৮ ধরনের বুদ্ধিমত্তার কথা বলেছেন—ভাষাগত, যৌক্তিক, স্থানিক, সঙ্গীত, শারীরিক-চালক ইত্যাদি।', en: 'Howard Gardner proposed multiple intelligences beyond single IQ metrics.' },
      { bn: 'থর্নডাইকের প্রধান সূত্র: প্রস্তুতির সূত্র, অনুশীলনের সূত্র ও ফলাফলের সূত্র।', en: 'Thorndike’s primary laws: Readiness, Exercise, and Effect.' },
    ],
  },
  {
    id: 'note_sem1_core',
    semester: 1,
    subject: { bn: 'সমসাময়িক ভারত ও শিক্ষা', en: 'Contemporary India & Education' },
    title: { bn: 'সাংবিধানিক মূল্যবোধ ও RTE 2009', en: 'Constitutional Values & RTE 2009' },
    keyTerm: 'Article 21A · RTE',
    bullets: [
      { bn: 'সংবিধানের ২১(ক) অনুচ্ছেদে ৬–১৪ বছর বয়সি শিশুদের জন্য বিনামূল্যে ও বাধ্যতামূলক শিক্ষার অধিকার স্বীকৃত।', en: 'Article 21A guarantees free and compulsory education for children aged 6–14.' },
      { bn: 'কোঠারি কমিশন (১৯৬৪–৬৬) ‘Common School System’ ও ১০+২+৩ শিক্ষাকাঠামোর প্রস্তাব দেয়।', en: 'Kothari Commission (1964–66) recommended the 10+2+3 structure and Common School System.' },
    ],
  },
  {
    id: 'note_bloom',
    semester: 2,
    subject: { bn: 'পাঠদান ও শিক্ষণ', en: 'Learning & Teaching' },
    title: { bn: 'ব্লুমের সংশোধিত ট্যাক্সোনমি', en: 'Revised Bloom’s Taxonomy' },
    keyTerm: 'Remember → Create',
    bullets: [
      { bn: 'অ্যান্ডারসন ও ক্র্যাথওহলের ক্রম: স্মরণ, অনুধাবন, প্রয়োগ, বিশ্লেষণ, মূল্যায়ন এবং সৃষ্টি।', en: 'Anderson & Krathwohl order: Remember, Understand, Apply, Analyze, Evaluate, Create.' },
      { bn: 'জ্ঞানমূলক, অনুভূতিমূলক ও মনঃসঞ্চালনমূলক—এই তিনটি ক্ষেত্র মিলিয়েই সামগ্রিক উদ্দেশ্য রচিত হয়।', en: 'Cognitive, Affective, and Psychomotor domains together shape holistic objectives.' },
    ],
  },
  {
    id: 'note_5e',
    semester: 2,
    subject: { bn: 'পাঠ-পরিকল্পনা', en: 'Lesson Planning' },
    title: { bn: 'নির্মিতিবাদী 5E মডেল', en: 'Constructivist 5E Lesson Model' },
    keyTerm: '5E Instructional Model',
    bullets: [
      { bn: 'সঠিক ক্রম: Engage (সম্পৃক্ত করা) → Explore (অনুসন্ধান) → Explain (ব্যাখ্যা) → Elaborate (সম্প্রসারণ) → Evaluate (মূল্যায়ন)।', en: 'Exact order: Engage → Explore → Explain → Elaborate → Evaluate.' },
      { bn: 'শিক্ষার্থী এখানে নীরব শ্রোতা নয়, বরং সক্রিয় জ্ঞান-নির্মাতা হিসেবে কাজ করে।', en: 'Learners act as active constructors of knowledge rather than passive listeners.' },
    ],
  },
  {
    id: 'note_micro',
    semester: 2,
    subject: { bn: 'মাইক্রো-টিচিং', en: 'Micro-Teaching' },
    title: { bn: 'মাইক্রো-টিচিং চক্র (৩৬ মিনিট)', en: 'Micro-Teaching Cycle (36 min)' },
    keyTerm: 'Teach 6 · Feedback 6',
    bullets: [
      { bn: 'আদর্শ চক্র: পরিকল্পনা → পাঠদান (৬ মি.) → ফিডব্যাক (৬ মি.) → পুনঃপরিকল্পনা (১২ মি.) → পুনঃপাঠদান (৬ মি.) → পুনঃফিডব্যাক (৬ মি.)।', en: 'Cycle: Teach (6m) → Feedback (6m) → Re-plan (12m) → Re-teach (6m) → Re-feedback (6m).' },
      { bn: 'একবারেই একটিমাত্র দক্ষতায় (যেমন প্রশ্নকরণ, উৎসাহদান, ব্ল্যাকবোর্ড ব্যবহার) জোর দেওয়া হয়।', en: 'Focuses on mastering one isolated teaching skill at a time.' },
    ],
  },
  {
    id: 'note_sem2_assess',
    semester: 2,
    subject: { bn: 'শিক্ষার জন্য মূল্যায়ন', en: 'Assessment for Learning' },
    title: { bn: 'গঠনমূলক বনাম সমষ্টিগত মূল্যায়ন', en: 'Formative vs Summative Assessment' },
    keyTerm: 'AFL · Rubrics · CCE',
    bullets: [
      { bn: 'গঠনমূলক মূল্যায়ন (Formative) চলে পাঠদান চলাকালীন—ভুল সংশোধনের জন্য।', en: 'Formative assessment happens during learning to provide timely feedback.' },
      { bn: 'সমষ্টিগত মূল্যায়ন (Summative) হয় কোর্সের শেষে—গ্রেড ও সার্টিফিকেশনের জন্য।', en: 'Summative assessment evaluates final achievement at the end of a term.' },
    ],
  },
  {
    id: 'note_action_research',
    semester: 3,
    subject: { bn: 'অ্যাকশন রিসার্চ ও কারিকুলাম', en: 'Action Research & Curriculum' },
    title: { bn: 'শ্রেণিকক্ষের অ্যাকশন রিসার্চ', en: 'Classroom Action Research' },
    keyTerm: 'Plan · Act · Observe · Reflect',
    bullets: [
      { bn: 'স্টিফেন কোরি শিক্ষাক্ষেত্রে অ্যাকশন রিসার্চের ধারণা জনপ্রিয় করেন।', en: 'Stephen Corey popularized Action Research in school settings.' },
      { bn: 'এটি তাৎক্ষণিক শ্রেণিকক্ষের সমস্যা সমাধানে শিক্ষকের নিজস্ব চক্রাকার অনুসন্ধান।', en: 'A cyclical teacher-led inquiry to solve immediate classroom problems.' },
    ],
  },
  {
    id: 'note_ict',
    semester: 3,
    subject: { bn: 'আইসিটি ও শিক্ষা', en: 'ICT in Education' },
    title: { bn: 'TPACK, OER ও ফ্লিপড ক্লাসরুম', en: 'TPACK, OER & Flipped Classroom' },
    keyTerm: 'TPACK · DIKSHA · OER',
    bullets: [
      { bn: 'TPACK হলো Technology, Pedagogy এবং Content Knowledge-এর কার্যকর সমন্বয়।', en: 'TPACK blends Technology, Pedagogy, and Content Knowledge seamlessly.' },
      { bn: 'ফ্লিপড ক্লাসরুমে শিক্ষার্থীরা বাড়ি থেকে ভিডিও/পাঠ দেখে আসে এবং ক্লাসে অনুশীলন ও আলোচনা করে।', en: 'In a flipped classroom, input happens at home and active practice happens in class.' },
    ],
  },
  {
    id: 'note_management',
    semester: 3,
    subject: { bn: 'শ্রেণিকক্ষ ব্যবস্থাপনা', en: 'Classroom Management' },
    title: { bn: 'ইতিবাচক শৃঙ্খলা ও সহানুভূতিশীল নেতৃত্ব', en: 'Positive Discipline & Leadership' },
    keyTerm: 'Proactive Management',
    bullets: [
      { bn: 'শাস্তির বদলে স্পষ্ট নিয়ম, আকর্ষণীয় কাজ ও ইতিবাচক উৎসাহদান মনোযোগ বাড়ায়।', en: 'Clear routines, engaging tasks, and positive reinforcement sustain focus.' },
      { bn: 'শিক্ষকের ‘Withitness’ (সতর্ক দৃষ্টি) সমস্যা বাড়ার আগেই তা শান্তভাবে থামাতে সাহায্য করে।', en: 'Teacher “withitness” prevents minor disruptions before they escalate.' },
    ],
  },
  {
    id: 'note_sem3_pedagogy',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ও পরিসংখ্যান', en: 'Evaluation & Statistics' },
    title: { bn: 'নির্ভরযোগ্যতা ও বৈধতা (Reliability & Validity)', en: 'Reliability & Validity' },
    keyTerm: 'Validity · Norm vs Criterion',
    bullets: [
      { bn: 'কোনো পরীক্ষা বারবার একই ফলাফল দিলে তা নির্ভরযোগ্য (Reliable)।', en: 'A test giving consistent results across administrations is reliable.' },
      { bn: 'যে উদ্দেশ্যে পরীক্ষা তৈরি হয়েছে ঠিক তা পরিমাপ করলে তা বৈধ (Valid)।', en: 'A test measuring what it is intended to measure is valid.' },
    ],
  },
  {
    id: 'note_inclusive',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Inclusive Education' },
    title: { bn: 'UDL ও RPwD আইন ২০১৬', en: 'UDL & RPwD Act 2016' },
    keyTerm: 'UDL · Least Restrictive',
    bullets: [
      { bn: 'RPwD আইন ২০১৬ অনুযায়ী ২১ ধরনের প্রতিবন্ধিতার স্বীকৃতি দেওয়া হয়েছে।', en: 'The RPwD Act 2016 recognizes 21 categories of disabilities.' },
      { bn: 'Universal Design for Learning (UDL) সব ধরনের শিক্ষার্থীর জন্য নমনীয় উপায়, উপস্থাপনা ও অভিব্যক্তি নিশ্চিত করে।', en: 'UDL ensures flexible representation, engagement, and expression for every learner.' },
    ],
  },
  {
    id: 'note_gender',
    semester: 4,
    subject: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ', en: 'Gender, School & Society' },
    title: { bn: 'NEP 2020 ও লিঙ্গ সমতা', en: 'NEP 2020 & Gender Equity' },
    keyTerm: '5+3+3+4 · Equity',
    bullets: [
      { bn: 'NEP 2020-এ নতুন শিক্ষাকাঠামো হলো ৫+৩+৩+৪ (Foundation, Preparatory, Middle, Secondary)।', en: 'NEP 2020 establishes the 5+3+3+4 curricular structure.' },
      { bn: 'পাঠ্যপুস্তক ও শ্রেণিকক্ষের ভাষায় লিঙ্গ-নিরপেক্ষ (gender-neutral) দৃষ্টিভঙ্গি অপরিহার্য।', en: 'Gender-neutral textbooks, tasks, and classroom language foster true equity.' },
    ],
  },
  {
    id: 'note_guidance',
    semester: 4,
    subject: { bn: 'নির্দেশনা ও পরামর্শদান', en: 'Guidance & Counselling' },
    title: { bn: 'শিক্ষাগত ও মানসিক সহায়তা', en: 'Educational & Personal Counselling' },
    keyTerm: 'Empathy · Confidentiality',
    bullets: [
      { bn: 'পরামর্শদাতা কখনো সিদ্ধান্ত চাপিয়ে দেন না; সহানুভূতি ও গোপনীয়তা বজায় রেখে পথ দেখান।', en: 'A counselor facilitates insight through empathy and confidentiality.' },
      { bn: 'ডাইরেক্টটিভ, নন-ডাইরেকটিভ ও ইকলেকটিক—এই তিন ধারায় কাউন্সেলিং পরিচালিত হয়।', en: 'Directive, non-directive, and eclectic are the three major counselling approaches.' },
    ],
  },
  {
    id: 'note_graduate',
    semester: 4,
    subject: { bn: 'সমাবর্তন সনদ', en: 'B.Ed. Graduation' },
    title: { bn: 'প্রতিফলনশীল শিক্ষক হওয়ার অঙ্গীকার', en: 'The Reflective Educator Pledge' },
    keyTerm: 'Lifelong Learner',
    bullets: [
      { bn: 'ভালো শিক্ষক প্রতিদিনের পাঠদান শেষে নিজেই নিজেকে প্রশ্ন করেন—“কোনটি ভালো হলো, কী আরও উন্নত করতে পারি?”', en: 'Reflective teachers ask after every lesson: what worked and how can I grow?' },
      { bn: 'শিক্ষকতাই সেই পেশা যা অন্য সমস্ত পেশা তৈরি করে।', en: 'Teaching is the profession that builds every other profession.' },
    ],
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'badge_first_step',
    title: { bn: 'প্রথম পদক্ষেপ', en: 'First Step' },
    description: { bn: 'বি.এড. কলেজে প্রথম পরিচয়পর্ব সম্পন্ন করেছেন।', en: 'Completed your orientation at the heritage campus.' },
    tier: 'bronze',
  },
  {
    id: 'badge_sem1',
    title: { bn: 'সেমিস্টার ১ উত্তীর্ণ', en: 'Semester 1 Scholar' },
    description: { bn: 'শিশু বিকাশ ও ভিত্তিমূলক প্রথম সেমিস্টার পরীক্ষায় উত্তীর্ণ।', en: 'Passed the Semester 1 Foundations Examination.' },
    tier: 'bronze',
  },
  {
    id: 'badge_lesson_architect',
    title: { bn: 'পাঠ-পরিকল্পনা নির্মাতা', en: 'Lesson Architect' },
    description: { bn: '5E নির্মিতিবাদী পাঠ-পরিকল্পনা মিনি-গেম সম্পন্ন করেছেন।', en: 'Mastered the 5E Lesson Plan Sequencer.' },
    tier: 'silver',
  },
  {
    id: 'badge_micro_star',
    title: { bn: 'মাইক্রো-টিচিং তারকা', en: 'Micro-Teaching Star' },
    description: { bn: 'মাইক্রো-টিচিং স্টুডিও চ্যালেঞ্জ সফলভাবে শেষ করেছেন।', en: 'Cleared the Micro-Teaching Studio Timer.' },
    tier: 'silver',
  },
  {
    id: 'badge_sem2',
    title: { bn: 'সেমিস্টার ২ উত্তীর্ণ', en: 'Pedagogy Fellow' },
    description: { bn: 'দ্বিতীয় সেমিস্টারের পাঠদান ও মূল্যায়ন পরীক্ষায় উত্তীর্ণ।', en: 'Passed the Semester 2 Pedagogy Examination.' },
    tier: 'silver',
  },
  {
    id: 'badge_ict_innovator',
    title: { bn: 'আইসিটি উদ্ভাবক', en: 'ICT Innovator' },
    description: { bn: 'স্মার্ট ক্লাসরুম ও ডিজিটাল শিক্ষণ মডিউল সম্পন্ন।', en: 'Completed the Digital Pedagogy & ICT Lab quest.' },
    tier: 'silver',
  },
  {
    id: 'badge_sem3',
    title: { bn: 'সেমিস্টার ৩ উত্তীর্ণ', en: 'Internship Mentor' },
    description: { bn: 'তৃতীয় সেমিস্টারের পরীক্ষা ও শ্রেণিকক্ষ ব্যবস্থাপনায় দক্ষ।', en: 'Passed Semester 3 Assessment & Classroom Management.' },
    tier: 'gold',
  },
  {
    id: 'badge_inclusion_champ',
    title: { bn: 'অন্তর্ভুক্তিমূলক চ্যাম্পিয়ন', en: 'Inclusion Champion' },
    description: { bn: 'বৈচিত্র্যময় শিক্ষার্থীদের জন্য সঠিক শ্রেণিকক্ষ সাজিয়েছেন।', en: 'Solved the Inclusive Classroom Seating challenge.' },
    tier: 'gold',
  },
  {
    id: 'badge_streak_master',
    title: { bn: 'ধারাবাহিকতার রাজা', en: 'Streak Master' },
    description: { bn: 'টানা ৫টি প্রশ্নের সঠিক উত্তর দিয়েছেন।', en: 'Answered 5 questions correctly in a row.' },
    tier: 'gold',
  },
  {
    id: 'badge_grand_educator',
    title: { bn: 'বি.এড. স্নাতক সম্মান', en: 'B.Ed. Graduate Honors' },
    description: { bn: 'চারটি সেমিস্টারের সব পরীক্ষা সফলভাবে সম্পন্ন করেছেন!', en: 'Completed all 4 semesters of B.Ed. Chronicles!' },
    tier: 'gold',
  },
];

// Mini-Game 1: 5E Lesson Plan Sequencer
export const LESSON_5E_STEPS = [
  {
    id: 'engage',
    order: 0,
    phase: 'Engage',
    title: { bn: 'সম্পৃক্ত করা (Engage)', en: 'Engage' },
    desc: {
      bn: 'একটি বাস্তব গল্প, প্রশ্ন বা ছবি দেখিয়ে শিক্ষার্থীদের কৌতূহল ও পূর্বজ্ঞান জাগ্রত করা।',
      en: 'Spark curiosity and activate prior knowledge using a story, photo, or hook question.',
    },
  },
  {
    id: 'explore',
    order: 1,
    phase: 'Explore',
    title: { bn: 'অনুসন্ধান করা (Explore)', en: 'Explore' },
    desc: {
      bn: 'ছোট দলে ভাগ করে হাতে-কলমে পরীক্ষা, পর্যবেক্ষণ বা তথ্য সংগ্রহ করতে দেওয়া।',
      en: 'Let small groups investigate, experiment, and gather observations hands-on.',
    },
  },
  {
    id: 'explain',
    order: 2,
    phase: 'Explain',
    title: { bn: 'ব্যাখ্যা করা (Explain)', en: 'Explain' },
    desc: {
      bn: 'শিক্ষার্থীদের অভিজ্ঞতা শুনে শিক্ষকের সহায়তায় মূল ধারণা ও পরিভাষা স্পষ্ট করা।',
      en: 'Students share findings while the teacher clarifies core concepts and terminology.',
    },
  },
  {
    id: 'elaborate',
    order: 3,
    phase: 'Elaborate',
    title: { bn: 'সম্প্রসারণ করা (Elaborate)', en: 'Elaborate' },
    desc: {
      bn: 'নতুন অর্জিত জ্ঞানকে দৈনন্দিন জীবনের অন্য এক পরিস্থিতিতে প্রয়োগ করতে দেওয়া।',
      en: 'Apply the newly learned concept to a fresh, real-world scenario or problem.',
    },
  },
  {
    id: 'evaluate',
    order: 4,
    phase: 'Evaluate',
    title: { bn: 'মূল্যায়ন করা (Evaluate)', en: 'Evaluate' },
    desc: {
      bn: 'ছোট কুইজ, রুব্রিক বা আত্ম-মূল্যায়নের মাধ্যমে শেখার অগ্রগতি যাচাই করা।',
      en: 'Check understanding through quick quizzes, rubrics, or reflective exit slips.',
    },
  },
];

// Mini-Game 2: Micro-Teaching 6-Step Studio Timer
export interface MicroScenario {
  id: string;
  skill: { bn: string; en: string };
  situation: { bn: string; en: string };
  options: { bn: string; en: string }[];
  correctIndex: number;
  feedback: { bn: string; en: string };
}

export const MICRO_TEACHING_SCENARIOS: MicroScenario[] = [
  {
    id: 'ms1',
    skill: { bn: 'পাঠের সূচনা দক্ষতা (Set Induction)', en: 'Set Induction Skill' },
    situation: {
      bn: 'আপনি ‘জলচক্র’ পড়াতে ঢুকেছেন। শিক্ষার্থীরা এখনো টিফিনের গল্প করছে। প্রথম ১ মিনিটে কী করবেন?',
      en: 'You enter to teach the Water Cycle while students are still chatting after recess. What do you do first?',
    },
    options: [
      { bn: 'বোর্ডে সরাসরি সংজ্ঞা লিখতে শুরু করব', en: 'Start writing the definition silently on the board' },
      { bn: 'গ্লাসের গায়ে জমা জলের ফোঁটা দেখিয়ে প্রশ্ন করব: “এই জল কোথা থেকে এল?”', en: 'Hold up a cold glass with water droplets and ask: “Where did this water come from?”' },
      { bn: 'সবাইকে ১০ মিনিট চুপ করে দাঁড়াতে বলব', en: 'Order everyone to stand silently for 10 minutes' },
    ],
    correctIndex: 1,
    feedback: {
      bn: 'দুর্দান্ত! বাস্তব উপকরণ ও কৌতূহলোদ্দীপক প্রশ্ন মনোযোগ ও পূর্বজ্ঞান দ্রুত সংযুক্ত করে।',
      en: 'Excellent! A concrete object and curiosity hook rapidly connect attention and prior knowledge.',
    },
  },
  {
    id: 'ms2',
    skill: { bn: 'প্রশ্নকরণ ও প্রম্পটিং (Probing Questions)', en: 'Probing Questions' },
    situation: {
      bn: 'একজন ছাত্রী আপনার প্রশ্নের আংশিক সঠিক উত্তর দিয়েছে, কিন্তু কিছুটা আটকে গেছে।',
      en: 'A student gives a partially correct answer and hesitates.',
    },
    options: [
      { bn: 'তাকে বসিয়ে দিয়ে অন্য কাউকে জিজ্ঞেস করব', en: 'Tell her to sit down and ask someone else immediately' },
      { bn: '“ভুল!” বলে নিজেই উত্তর বলে দেব', en: 'Say “Wrong!” and supply the full answer myself' },
      { bn: 'সহায়ক ইঙ্গিত (clue) দিয়ে তাকে সম্পূর্ণ উত্তরে পৌঁছাতে সাহায্য করব', en: 'Give a gentle clue/prompt to guide her toward the complete answer' },
    ],
    correctIndex: 2,
    feedback: {
      bn: 'সঠিক! ইঙ্গিত বা প্রম্পটিং শিক্ষার্থীর আত্মবিশ্বাস এবং গভীর চিন্তাশক্তি বাড়ায়।',
      en: 'Right! Prompting builds learner confidence and higher-order thinking.',
    },
  },
  {
    id: 'ms3',
    skill: { bn: 'উৎসাহদান দক্ষতা (Reinforcement)', en: 'Reinforcement Skill' },
    situation: {
      bn: 'একজন সাধারণত চুপচাপ থাকা ছাত্র আজ প্রথমবার সৃজনশীল একটি উদাহরণ দিয়েছে।',
      en: 'A usually shy student offers a creative example for the first time.',
    },
    options: [
      { bn: 'মুচকি হেসে প্রশংসা করব ও তার উদাহরণটি বোর্ডে লিখে রাখব', en: 'Smile, praise the effort specifically, and write his example on the board' },
      { bn: 'কোনো প্রতিক্রিয়া না দিয়ে পরের পাতায় যাব', en: 'Move straight to the next page without reaction' },
      { bn: 'বলব: “এটা খুব সহজ, পরের বার কঠিন কিছু বলো”', en: 'Say: “That was easy, say something harder next time”' },
    ],
    correctIndex: 0,
    feedback: {
      bn: 'ইতিবাচক মৌখিক ও অমৌখিক উৎসাহদান ক্লাসে সক্রিয় অংশগ্রহণ বহুগুণ বাড়িয়ে তোলে।',
      en: 'Specific positive verbal and non-verbal reinforcement multiplies student participation.',
    },
  },
  {
    id: 'ms4',
    skill: { bn: 'ব্ল্যাকবোর্ড ব্যবহার দক্ষতা (Blackboard Use)', en: 'Blackboard Skill' },
    situation: {
      bn: 'বোর্ডে মূল পয়েন্ট লেখার সময় আপনার দাঁড়ানোর ভঙ্গি কেমন হওয়া উচিত?',
      en: 'How should you position yourself while writing key points on the chalkboard?',
    },
    options: [
      { bn: 'পুরোপুরি বোর্ডের দিকে ফিরে দাঁড়িয়ে একটানা ৫ মিনিট লেখা', en: 'Face the board completely and write continuously for 5 minutes' },
      { bn: 'বোর্ডের বাম দিকে ৪৫° কোণে দাঁড়িয়ে, মাঝে মাঝে ক্লাসের দিকে চোখের সংযোগ রাখা', en: 'Stand at a 45° angle, writing neatly and checking eye contact with the class' },
      { bn: 'খুব ছোট অক্ষরে পুরো পৃষ্ঠার সব তথ্য বোর্ডে তুলে দেওয়া', en: 'Copy the entire textbook page in tiny handwriting' },
    ],
    correctIndex: 1,
    feedback: {
      bn: 'চমৎকার! ৪৫° কোণে দাঁড়ালে ছাত্রছাত্রীরা লেখা দেখতে পায় এবং আপনার সাথে সংযোগ অটুট থাকে।',
      en: 'Spot on! A 45° angle keeps text visible and preserves eye contact with learners.',
    },
  },
  {
    id: 'ms5',
    skill: { bn: 'পাঠের সমাপ্তি দক্ষতা (Closure Skill)', en: 'Closure Skill' },
    situation: {
      bn: 'ঘণ্টা বাজার ২ মিনিট বাকি। মাইক্রো-টিচিং সেশনটি কীভাবে শেষ করবেন?',
      en: 'Two minutes remain before the bell. How should you close your lesson?',
    },
    options: [
      { bn: 'বই বন্ধ করে চুপচাপ বেরিয়ে যাব', en: 'Close the book and leave silently' },
      { bn: 'মূল ৩টি পয়েন্ট পুনরালোচনা করে ১টি ছোট প্রশ্ন দিয়ে আগামী দিনের পাঠের সাথে যুক্ত করব', en: 'Recap 3 key takeaways, ask 1 quick check question, and link to tomorrow’s lesson' },
      { bn: 'তাড়াহুড়ো করে নতুন একটি বড় অধ্যায় শুরু করব', en: 'Rush into starting a brand-new major chapter' },
    ],
    correctIndex: 1,
    feedback: {
      bn: 'সম্পূর্ণ সঠিক! সুন্দর উপসংহার (Closure) শেখা জ্ঞানকে দীর্ঘমেয়াদি স্মৃতিতে স্থায়ী করে।',
      en: 'Well done! Purposeful closure consolidates new learning into long-term memory.',
    },
  },
];

// Mini-Game 3: Inclusive Classroom Accommodation Match
export interface InclusiveProfile {
  id: string;
  student: { bn: string; en: string };
  need: { bn: string; en: string };
  correctSeatId: string;
}

export interface InclusiveAccommodation {
  id: string;
  label: { bn: string; en: string };
  detail: { bn: string; en: string };
}

export const INCLUSIVE_PROFILES: InclusiveProfile[] = [
  {
    id: 'low_vision',
    student: { bn: 'আরিফ (দৃষ্টিশক্তি ক্ষীণ)', en: 'Arif (Low Vision)' },
    need: { bn: 'বোর্ড দেখতে ও ছোট লেখা পড়তে অসুবিধা হয়।', en: 'Difficulty reading small board text from afar.' },
    correctSeatId: 'front_bright_large',
  },
  {
    id: 'hearing_loss',
    student: { bn: 'মিতা (শ্রবণ প্রতিবন্ধকতা)', en: 'Mita (Hearing Impairment)' },
    need: { bn: 'শিক্ষকের মুখের ভঙ্গি ও ঠোঁট নড়া দেখা জরুরি।', en: 'Relies on clear view of the teacher’s face and lip-reading.' },
    correctSeatId: 'front_center_visual',
  },
  {
    id: 'wheelchair',
    student: { bn: 'রাহুল (হুইলচেয়ার ব্যবহারকারী)', en: 'Rahul (Wheelchair User)' },
    need: { bn: 'মসৃণ চলাচল ও ডেস্কের নিচে পর্যাপ্ত জায়গা প্রয়োজন।', en: 'Needs unobstructed aisle and accessible desk height.' },
    correctSeatId: 'wide_aisle_ramp',
  },
  {
    id: 'dyslexia',
    student: { bn: 'তানিয়া (ডিসলেক্সিয়া)', en: 'Tania (Dyslexia)' },
    need: { bn: 'বানান ও দ্রুত লিখিত নির্দেশনা পড়তে অতিরিক্ত সময় লাগে।', en: 'Needs extra reading time, audio cues, and buddy support.' },
    correctSeatId: 'peer_buddy_audio',
  },
];

export const INCLUSIVE_ACCOMMODATIONS: InclusiveAccommodation[] = [
  {
    id: 'wide_aisle_ramp',
    label: { bn: 'চওড়া প্যাসেজ ও সামনের উঁচু ডেস্ক', en: 'Wide Aisle & Adjustable Desk' },
    detail: { bn: 'র‌্যাম্পের কাছে বাধা-মুক্ত জায়গা এবং বন্ধুদের সাথে সমান সারিতে আসন।', en: 'Clear turning space near entry with peer-level seating.' },
  },
  {
    id: 'front_bright_large',
    label: { bn: 'প্রথম সারি, পর্যাপ্ত আলো ও বড় হরফের শিট', en: 'Front Row, Good Light & Large Print' },
    detail: { bn: 'গ্লেয়ার-মুক্ত বোর্ডের সামনে বসা এবং অডিও/বড় ফন্টের নোট।', en: 'Glare-free front view plus bold high-contrast handouts.' },
  },
  {
    id: 'peer_buddy_audio',
    label: { bn: 'পিয়ার বাডি, অডিও কার্ড ও অতিরিক্ত সময়', en: 'Peer Buddy, Audio Cues & Extra Time' },
    detail: { bn: 'রঙিন ফ্ল্যাশকার্ড, মৌখিক নির্দেশনা এবং শান্ত পরিবেশে কাজের সুযোগ।', en: 'Color-coded cues, oral instructions, and pressure-free pacing.' },
  },
  {
    id: 'front_center_visual',
    label: { bn: 'শিক্ষকের মুখোমুখি কেন্দ্রস্থলের আসন ও ভিজ্যুয়াল চার্ট', en: 'Center-Facing Seat & Visual Charts' },
    detail: { bn: 'যাতে ঠোঁট নড়া ও ইশারা স্পষ্ট দেখা যায় এবং লিখিত মূল পয়েন্ট থাকে।', en: 'Clear sightline for lip-reading paired with written board summaries.' },
  },
];

// Mini-Game 4: B.Ed. Theorist & Concept Match
export interface ConceptPair {
  id: string;
  theorist: { bn: string; en: string };
  concept: { bn: string; en: string };
}

export const CONCEPT_MATCH_PAIRS: ConceptPair[] = [
  {
    id: 'piaget',
    theorist: { bn: 'জ্যাঁ পিয়াজেঁ', en: 'Jean Piaget' },
    concept: { bn: 'বৌদ্ধিক বিকাশের ৪ স্তর (Schema)', en: '4 Stages of Cognitive Development' },
  },
  {
    id: 'vygotsky',
    theorist: { bn: 'লেভ ভাইগটস্কি', en: 'Lev Vygotsky' },
    concept: { bn: 'ZPD ও স্ক্যাফোল্ডিং', en: 'ZPD & Scaffolding' },
  },
  {
    id: 'bloom',
    theorist: { bn: 'বেনজামিন ব্লুম', en: 'Benjamin Bloom' },
    concept: { bn: 'শিক্ষার উদ্দেশ্যের ট্যাক্সোনমি', en: 'Taxonomy of Educational Objectives' },
  },
  {
    id: 'gardner',
    theorist: { bn: 'হাওয়ার্ড গার্ডনার', en: 'Howard Gardner' },
    concept: { bn: 'বহুমুখী বুদ্ধিমত্তা তত্ত্ব', en: 'Multiple Intelligences Theory' },
  },
  {
    id: 'thorndike',
    theorist: { bn: 'ই. এল. থর্নডাইক', en: 'E. L. Thorndike' },
    concept: { bn: 'প্রস্তুতি, অনুশীলন ও ফলাফলের সূত্র', en: 'Laws of Readiness, Exercise & Effect' },
  },
  {
    id: 'corey',
    theorist: { bn: 'স্টিফেন কোরি', en: 'Stephen Corey' },
    concept: { bn: 'শ্রেণিকক্ষের অ্যাকশন রিসার্চ', en: 'Classroom Action Research' },
  },
];

// Interactive Exam Prep Flip Flashcards
export interface FlashcardItem {
  id: string;
  semester: 1 | 2 | 3 | 4;
  front: { bn: string; en: string };
  back: { bn: string; en: string };
}

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc_1',
    semester: 1,
    front: { bn: 'ZPD (Zone of Proximal Development)', en: 'ZPD (Zone of Proximal Development)' },
    back: { bn: 'শিশু নিজে যা পারে এবং দক্ষ সহায়তায় যা পারে—এই দুইয়ের মধ্যবর্তী শেখার সম্ভাবনাময় ক্ষেত্র।', en: 'The zone between independent mastery and guided achievement with scaffolding.' },
  },
  {
    id: 'fc_2',
    semester: 1,
    front: { bn: 'অনুচ্ছেদ ২১(ক) / RTE ২০০৯', en: 'Article 21A / RTE 2009' },
    back: { bn: '৬ থেকে ১৪ বছর বয়সি সকল শিশুর জন্য বিনামূল্যে ও বাধ্যতামূলক শিক্ষার মৌলিক অধিকার (PTR ৩০:১)।', en: 'Free & compulsory education for ages 6–14; 1:30 teacher ratio in primary.' },
  },
  {
    id: 'fc_3',
    semester: 1,
    front: { bn: 'সেফালোকডাল বনাম প্রক্সিমোডিস্টাল', en: 'Cephalocaudal vs Proximodistal' },
    back: { bn: 'সেফালোকডাল = মাথা থেকে পা; প্রক্সিমোডিস্টাল = শরীরের কেন্দ্র থেকে প্রান্তের দিকে বিকাশ।', en: 'Cephalocaudal: head to toe. Proximodistal: center outward to limbs.' },
  },
  {
    id: 'fc_4',
    semester: 2,
    front: { bn: 'মাইক্রো-টিচিং চক্র (৩৬ মিনিট)', en: 'Micro-Teaching Cycle (36 min)' },
    back: { bn: 'Teach (6) → Feedback (6) → Re-plan (12) → Re-teach (6) → Re-feedback (6)।', en: 'Teach 6m → Feedback 6m → Re-plan 12m → Re-teach 6m → Re-feedback 6m.' },
  },
  {
    id: 'fc_5',
    semester: 2,
    front: { bn: 'নির্মিতিবাদী 5E মডেল', en: 'Constructivist 5E Model' },
    back: { bn: 'Engage → Explore → Explain → Elaborate → Evaluate (শিক্ষার্থী এখানে সক্রিয় জ্ঞান-নির্মাতা)।', en: 'Engage → Explore → Explain → Elaborate → Evaluate.' },
  },
  {
    id: 'fc_6',
    semester: 2,
    front: { bn: 'প্রচ্ছন্ন পাঠ্যক্রম (Hidden Curriculum)', en: 'Hidden Curriculum' },
    back: { bn: 'বিদ্যালয়ের পরিবেশ ও সংস্কৃতি থেকে অলিখিতভাবে শেখা মূল্যবোধ, শৃঙ্খলা ও সামাজিক আচরণ।', en: 'Implicit values, norms, and respect learned through school culture.' },
  },
  {
    id: 'fc_7',
    semester: 3,
    front: { bn: 'TPACK কাঠামো', en: 'TPACK Framework' },
    back: { bn: 'Technology + Pedagogy + Content Knowledge—প্রযুক্তিভিত্তিক কার্যকর পাঠদানের ত্রিমাত্রিক সমন্বয়।', en: 'Harmonious blend of Technology, Pedagogy, and Content Knowledge.' },
  },
  {
    id: 'fc_8',
    semester: 3,
    front: { bn: 'বৈধতা বনাম নির্ভরযোগ্যতা', en: 'Validity vs Reliability' },
    back: { bn: 'বৈধতা = যা মাপার কথা ঠিক তা মাপা; নির্ভরযোগ্যতা = বারবার একই ফলাফল পাওয়া।', en: 'Validity = accuracy of purpose; Reliability = consistency over repeats.' },
  },
  {
    id: 'fc_9',
    semester: 3,
    front: { bn: 'অ্যাকশন রিসার্চ চক্র', en: 'Action Research Cycle' },
    back: { bn: 'Plan → Act → Observe → Reflect। শিক্ষকের নিজের ক্লাসের সমস্যা সমাধানে ব্যবহৃত হয়।', en: 'Plan → Act → Observe → Reflect—iterative teacher-led inquiry.' },
  },
  {
    id: 'fc_10',
    semester: 4,
    front: { bn: 'RPwD আইন ২০১৬', en: 'RPwD Act 2016' },
    back: { bn: '২১ ধরনের প্রতিবন্ধিতার স্বীকৃতি ও সমান শিক্ষার অধিকার নিশ্চিতকারী আইন।', en: 'Recognizes 21 categories of disabilities with inclusive education mandates.' },
  },
  {
    id: 'fc_11',
    semester: 4,
    front: { bn: 'NEP 2020 কাঠামো ও PARAKH', en: 'NEP 2020 & PARAKH' },
    back: { bn: '৫+৩+৩+৪ শিক্ষাকাঠামো এবং দক্ষতাভিত্তিক মূল্যায়ন মানদণ্ড নির্ধারণের জাতীয় কেন্দ্র।', en: '5+3+3+4 structure paired with PARAKH holistic competency norms.' },
  },
  {
    id: 'fc_12',
    semester: 4,
    front: { bn: 'UDL (Universal Design for Learning)', en: 'UDL (Universal Design for Learning)' },
    back: { bn: 'উপস্থাপনা, সম্পৃক্ততা ও প্রকাশের একাধিক নমনীয় উপায় রেখে সবার জন্য উপযোগী শ্রেণিকক্ষ তৈরি।', en: 'Flexible representation, engagement, and expression for every learner.' },
  },
];

// Daily Campus Goals
export interface DailyGoalDef {
  id: string;
  title: { bn: string; en: string };
  target: number;
  xpReward: number;
  creditReward: number;
  hintReward: number;
}

export const DAILY_GOAL_DEFS: DailyGoalDef[] = [
  {
    id: 'goal_explore',
    title: { bn: '৩টি আলাদা ক্যাম্পাস রুম পরিদর্শন করো', en: 'Visit 3 different campus rooms' },
    target: 3,
    xpReward: 70,
    creditReward: 30,
    hintReward: 1,
  },
  {
    id: 'goal_quiz',
    title: { bn: '৩টি প্রশ্নের সঠিক উত্তর দাও', en: 'Answer 3 quiz questions correctly' },
    target: 3,
    xpReward: 90,
    creditReward: 40,
    hintReward: 1,
  },
  {
    id: 'goal_chai',
    title: { bn: 'ক্যান্টিনে ১টি রিফ্রেশমেন্ট নাও', en: 'Grab 1 refreshment at the Canteen' },
    target: 1,
    xpReward: 40,
    creditReward: 15,
    hintReward: 1,
  },
  {
    id: 'goal_cards',
    title: { bn: 'নোটবুকে ২টি ফ্ল্যাশকার্ড রিভিশন করো', en: 'Review 2 flashcards in Notebook' },
    target: 2,
    xpReward: 60,
    creditReward: 25,
    hintReward: 1,
  },
];
