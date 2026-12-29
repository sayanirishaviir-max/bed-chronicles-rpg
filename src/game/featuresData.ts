import { BilingualText } from './types';

export const METHOD_SUBJECTS = [
  'Bengali',
  'English',
  'History',
  'Geography',
  'Mathematics',
  'Life Science',
  'Physical Science',
  'Sanskrit',
  'Education',
] as const;

export interface VivaQuestion {
  id: string;
  topic: string;
  examinerLine: BilingualText;
  options: Array<{ text: string; score: 0 | 1 | 2; feedback: BilingualText }>;
}

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 'viva_5e',
    topic: '5E Learning Design',
    examinerLine: {
      bn: 'এক্সটার্নাল পরীক্ষক: “তুমি ক্লাসে 5E Learning Design-এ কীভাবে নতুন পাঠ শুরু করো?”',
      en: 'External Examiner: “How do you open a lesson using the 5E Learning Design model?”',
    },
    options: [
      {
        text: 'Start with a real-life curiosity prompt (Engage) connecting prior knowledge',
        score: 2,
        feedback: {
          bn: 'চমৎকার উত্তর! পূর্বজ্ঞানের সাথে বাস্তব সংযোগ ঘটানোই 5E-এর মূল শক্তি।',
          en: 'Excellent! Connecting prior experience in Engage anchors deep learning.',
        },
      },
      {
        text: 'Read definitions straight from the textbook first',
        score: 1,
        feedback: {
          bn: 'মোটামুটি উত্তর, তবে নির্মিতিবাদে শুরুতে শিক্ষার্থীদের কৌতূহল জাগানো উচিত।',
          en: 'Fair, though constructivism emphasizes curiosity before formal definitions.',
        },
      },
      {
        text: 'Give a surprise written test immediately on entering',
        score: 0,
        feedback: {
          bn: 'এতে শিক্ষার্থীরা ভয় পেতে পারে ও শেখার আগ্রহ কমে যায়।',
          en: 'A surprise test before engagement raises anxiety and blocks curiosity.',
        },
      },
    ],
  },
  {
    id: 'viva_method',
    topic: 'Pedagogy & Method Subject',
    examinerLine: {
      bn: 'এক্সটার্নাল পরীক্ষক: “তোমার মেথড সাবজেক্টে দুর্বল শিক্ষার্থীদের সাহায্য করার জন্য কী কৌশল নেবে?”',
      en: 'External Examiner: “How will you support slow learners in your Method Subject?”',
    },
    options: [
      {
        text: 'Use visual aids, peer scaffolding, remedial micro-steps & gentle feedback',
        score: 2,
        feedback: {
          bn: 'অসাধারণ! এই অন্তর্ভুক্তিমূলক দৃষ্টিভঙ্গি পরীক্ষকরা সবচেয়ে বেশি প্রশংসা করেন।',
          en: 'Outstanding! Differentiated scaffolding is the gold standard in B.Ed. practice.',
        },
      },
      {
        text: 'Ask them to memorize the same paragraph ten times',
        score: 0,
        feedback: {
          bn: 'মুখস্থ করানো কখনোই প্রকৃত বোঝাপড়া তৈরি করে না।',
          en: 'Rote repetition alone fails to resolve conceptual gaps.',
        },
      },
      {
        text: 'Give extra homework without explaining the steps',
        score: 1,
        feedback: {
          bn: 'হোমওয়ার্কের আগে ধারণা পরিষ্কার ও সহায়তা দেওয়া জরুরি।',
          en: 'Guidance and modeling must precede extra assignments.',
        },
      },
    ],
  },
  {
    id: 'viva_micro',
    topic: 'Micro-Teaching Skills',
    examinerLine: {
      bn: 'এক্সটার্নাল পরীক্ষক: “মাইক্রো-টিচিংয়ের ৩৬ মিনিটের চক্রে ‘Re-plan’ কেন এত গুরুত্বপূর্ণ?”',
      en: 'External Examiner: “Why is the 12-minute Re-plan phase vital in the 36-min Micro-Teaching cycle?”',
    },
    options: [
      {
        text: 'To reflect on supervisor feedback and refine weak teaching moves before re-teaching',
        score: 2,
        feedback: {
          bn: 'একদম সঠিক! ফিডব্যাকের পর আত্ম-পরিমার্জনই শিক্ষককে দক্ষ করে তোলে।',
          en: 'Spot on! Structured reflection directly upgrades classroom delivery.',
        },
      },
      {
        text: 'Just to take a quiet tea break between lectures',
        score: 0,
        feedback: {
          bn: 'না, Re-plan হলো ফিডব্যাক বিশ্লেষণ ও পাঠ পরিকল্পনা উন্নয়নের সময়।',
          en: 'No—Re-plan is active reflection and lesson refinement.',
        },
      },
      {
        text: 'To copy another student’s exact blackboard notes',
        score: 1,
        feedback: {
          bn: 'নিজের ভুল বুঝে নিজের পরিকল্পনা সাজানোই আসল উদ্দেশ্য।',
          en: 'Personalized refinement matters far more than copying.',
        },
      },
    ],
  },
  {
    id: 'viva_assessment',
    topic: 'Assessment & Blueprint',
    examinerLine: {
      bn: 'এক্সটার্নাল পরীক্ষক: “একটি ভালো প্রশ্নপত্র তৈরিতে ‘Blueprint’-এর ভূমিকা কী?”',
      en: 'External Examiner: “What role does a Blueprint play in constructing a fair test?”',
    },
    options: [
      {
        text: 'Ensures balanced weightage across content units, difficulty & Bloom’s objectives',
        score: 2,
        feedback: {
          bn: 'দারুণ! এতে পরীক্ষার বৈধতা (Validity) ও ন্যায্যতা বজায় থাকে।',
          en: 'Precise! A 3D Blueprint protects content validity and fairness.',
        },
      },
      {
        text: 'Lets the teacher pick only the hardest questions randomly',
        score: 0,
        feedback: {
          bn: 'এতে পরীক্ষা ভারসাম্যহীন ও অন্যায্য হয়ে পড়ে।',
          en: 'Random hard items distort reliability and student motivation.',
        },
      },
      {
        text: 'Only decorates the cover page of the exam register',
        score: 0,
        feedback: {
          bn: 'ব্লু-প্রিন্ট হলো প্রশ্নপত্রের বৈজ্ঞানিক নকশা।',
          en: 'A Blueprint is a structural validity matrix, not decoration.',
        },
      },
    ],
  },
  {
    id: 'viva_inclusive',
    topic: 'Inclusive School & Field Work',
    examinerLine: {
      bn: 'এক্সটার্নাল পরীক্ষক: “একটি অন্তর্ভুক্তিমূলক বিদ্যালয় ও বর্ষাকালীন গ্রাম-সচেতনতা কীভাবে সমাজ গড়তে সাহায্য করে?”',
      en: 'External Examiner: “How do inclusive schooling and community outreach strengthen society?”',
    },
    options: [
      {
        text: 'They build empathy, civic duty, health literacy & equal opportunity for every child',
        score: 2,
        feedback: {
          bn: 'অসাধারণ সমাপ্তি! একজন প্রকৃত শিক্ষক শ্রেণিকক্ষের বাইরেও সমাজকে এগিয়ে নেন।',
          en: 'Inspiring answer! Educators transform both classrooms and local communities.',
        },
      },
      {
        text: 'They only add paperwork with no real social impact',
        score: 0,
        feedback: {
          bn: 'সমাজের সাথে যুক্ত না হলে শিক্ষার আসল উদ্দেশ্য অপূর্ণ থেকে যায়।',
          en: 'Community engagement is core to holistic teacher education.',
        },
      },
      {
        text: 'Only bright urban students need special attention',
        score: 0,
        feedback: {
          bn: 'সব শিক্ষার্থীর সমান অধিকার নিশ্চিত করাই শিক্ষকের দায়িত্ব।',
          en: 'Equity requires supporting every learner regardless of background.',
        },
      },
    ],
  },
];

export const OBSERVATION_DIARY_TASKS: Array<{
  id: string;
  title: string;
  detail: BilingualText;
  xpReward: number;
}> = [
  {
    id: 'obs_seating',
    title: 'Classroom Seating & Accessibility Check',
    detail: {
      bn: 'শ্রেণিকক্ষে আলো, বাতাস ও পিছনের বেঞ্চ থেকে ব্ল্যাকবোর্ড স্পষ্ট দেখা যায় কি না পর্যবেক্ষণ করো।',
      en: 'Verify lighting, airflow, and clear blackboard sightlines for every learner.',
    },
    xpReward: 35,
  },
  {
    id: 'obs_interaction',
    title: 'Student-Teacher Interaction Log',
    detail: {
      bn: 'একটি পিরিয়ডে শিক্ষক কতজন ছাত্র-ছাত্রীকে সমানভাবে প্রশ্ন করার সুযোগ দিলেন তা নথিভুক্ত করো।',
      en: 'Record balanced questioning & participation across girls, boys, and shy learners.',
    },
    xpReward: 35,
  },
  {
    id: 'obs_tlm',
    title: 'TLM & Digital Board Usage Reflection',
    detail: {
      bn: 'পাঠদানে ব্যবহৃত চার্ট, মডেল বা স্মার্টবোর্ড শিক্ষার্থীদের ধারণা কতটা পরিষ্কার করল তা লেখো।',
      en: 'Reflect on how charts, models, or smartboard visuals aided conceptual clarity.',
    },
    xpReward: 40,
  },
];

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  semester: string;
  summary: BilingualText;
  xpReward: number;
}

export const LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: 'bk_piaget',
    title: 'The Origins of Intelligence in Children',
    author: 'Jean Piaget',
    semester: 'Sem 1',
    summary: {
      bn: 'পিয়াজেঁ দেখিয়েছেন শিশুরা নিষ্ক্রিয় শ্রোতা নয়—তারা অ্যাসিমিলেশন ও অ্যাকোমোডেশনের মাধ্যমে নিজেরাই জ্ঞান নির্মাণ করে।',
      en: 'Piaget explains how children actively construct knowledge through assimilation, accommodation, and equilibration.',
    },
    xpReward: 30,
  },
  {
    id: 'bk_vygotsky',
    title: 'Mind in Society',
    author: 'Lev Vygotsky',
    semester: 'Sem 1',
    summary: {
      bn: 'সামাজিক মিথস্ক্রিয়া, ভাষা ও জেডপিডি-র মাধ্যমে শিশু কীভাবে বড়দের ও সহপাঠীদের সহায়তায় আরও এগিয়ে যেতে পারে।',
      en: 'Vygotsky highlights social interaction, language, scaffolding, and the Zone of Proximal Development.',
    },
    xpReward: 30,
  },
  {
    id: 'bk_bloom',
    title: 'Taxonomy of Educational Objectives',
    author: 'Benjamin Bloom',
    semester: 'Sem 2',
    summary: {
      bn: 'শিক্ষার উদ্দেশ্যকে জ্ঞান, বোধ, প্রয়োগ, বিশ্লেষণ, মূল্যায়ন ও সৃজনের স্তরে ভাগ করে পাঠ পরিকল্পনা ও প্রশ্নপত্র তৈরি।',
      en: 'A practical framework aligning lesson outcomes and assessment from remembering to creating.',
    },
    xpReward: 30,
  },
  {
    id: 'bk_freire',
    title: 'Pedagogy of the Oppressed',
    author: 'Paulo Freire',
    semester: 'Sem 2',
    summary: {
      bn: 'পাউলো ফ্রেইরে মুখস্থ-নির্ভর ‘ব্যাংকিং শিক্ষা’র বদলে সংলাপভিত্তিক ও সচেতনতামূলক শিক্ষার কথা বলেছেন।',
      en: 'Freire contrasts passive banking education with empowering dialogue and critical consciousness.',
    },
    xpReward: 30,
  },
  {
    id: 'bk_tagore',
    title: 'Siksha (Philosophy of Education)',
    author: 'Rabindranath Tagore',
    semester: 'Sem 3',
    summary: {
      bn: 'রবীন্দ্রনাথের শান্তিনিকেতন আদর্শে প্রকৃতি, শিল্প ও আনন্দের মাধ্যমে শিশুর সার্বিক বিকাশ ঘটে।',
      en: 'Tagore championed joyful, nature-linked, creative education harmonizing mind, body, and society.',
    },
    xpReward: 35,
  },
  {
    id: 'bk_ncf',
    title: 'NCF 2005 & NEP 2020 Highlights',
    author: 'NCERT / MoE India',
    semester: 'Sem 4',
    summary: {
      bn: 'আনন্দময় ও অভিজ্ঞতাভিত্তিক শিক্ষা, ৫+৩+৩+৪ কাঠামো এবং সবার জন্য অন্তর্ভুক্তিমূলক বিদ্যালয় গড়ার রূপরেখা।',
      en: 'Shifts India’s classrooms toward experiential, joyful, multilingual, and inclusive 5+3+3+4 learning.',
    },
    xpReward: 35,
  },
];

export const GROUP_QUIZ_QUESTIONS: Array<{
  q: BilingualText;
  options: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
  peerTip: BilingualText;
}> = [
  {
    q: { bn: 'বন্ধুদের আড্ডা কুইজ: ‘Scaffolding’ ধারণাটি কার সাথে সবচেয়ে ঘনিষ্ঠভাবে যুক্ত?', en: 'Peer Quiz: Who is most closely linked with “Scaffolding” in learning?' },
    options: ['Vygotsky / Bruner', 'Pavlov', 'Skinner', 'Thorndike'],
    correct: 0,
    peerTip: { bn: 'Aritra: “দারুণ! ধীরে ধীরে সহায়তা কমিয়ে শিক্ষার্থীকে স্বনির্ভর করাই Scaffolding।”', en: 'Aritra: “Nice! Gradually fading support builds independent learners.”' },
  },
  {
    q: { bn: 'এডিস মশা সাধারণত দিনের কোন সময়ে কামড়ায়?', en: 'During which time of day does the Aedes mosquito (dengue) mainly bite?' },
    options: ['Daytime (Morning/Afternoon)', 'Only midnight', 'Only winter nights', 'Never indoors'],
    correct: 0,
    peerTip: { bn: 'Mousumi: “ঠিক! তাই দিনে-রাতে পরিষ্কার জমা জল সরাতে ও ফুলহাতা জামা পরতে বলি।”', en: 'Mousumi: “Correct! That is why we remove clean stagnant water quickly.”' },
  },
  {
    q: { bn: '‘Formative Assessment’-এর মূল উদ্দেশ্য কী?', en: 'What is the main purpose of Formative Assessment?' },
    options: ['Improve learning during the lesson', 'Rank students only once a year', 'Punish low scorers', 'Skip teaching'],
    correct: 0,
    peerTip: { bn: 'Tania: “Assessment FOR Learning—এতে ছাত্র ও শিক্ষক দুজনেই তাৎক্ষণিক ফিডব্যাক পায়!”', en: 'Tania: “Assessment FOR Learning guides real-time improvement!”' },
  },
  {
    q: { bn: 'RPwD Act 2016-এ মোট কতটি প্রতিবন্ধকতা স্বীকৃত?', en: 'How many disabilities are recognized under India’s RPwD Act 2016?' },
    options: ['21', '7', '12', '5'],
    correct: 0,
    peerTip: { bn: 'Ritam: “একদম সঠিক! আগে ৭টি ছিল, ২০১৬ সালে বাড়িয়ে ২১টি করা হয়েছে।”', en: 'Ritam: “Right! Expanded from 7 up to 21 recognized categories.”' },
  },
];

export interface RewardShopItem {
  id: string;
  name: string;
  category: 'Frame' | 'Title' | 'Perk';
  cost: number;
  desc: string;
  ringColor: string;
}

export const REWARD_SHOP_ITEMS: RewardShopItem[] = [
  {
    id: 'frame_classic',
    name: 'Heritage Gold Frame',
    category: 'Frame',
    cost: 0,
    desc: 'Default B.Ed. Chronicles portrait border',
    ringColor: '#D9A441',
  },
  {
    id: 'frame_emerald',
    name: 'Monsoon Emerald Frame',
    category: 'Frame',
    cost: 40,
    desc: 'Lush green frame earned by campus scholars',
    ringColor: '#10B981',
  },
  {
    id: 'frame_sapphire',
    name: 'Royal Sapphire Frame',
    category: 'Frame',
    cost: 65,
    desc: 'Deep indigo academic honors border',
    ringColor: '#3B82F6',
  },
  {
    id: 'frame_crimson',
    name: 'Faculty Crimson Frame',
    category: 'Frame',
    cost: 90,
    desc: 'Prestigious ruby-gold leadership border',
    ringColor: '#F43F5E',
  },
  {
    id: 'perk_hints',
    name: 'Study Hint Bundle (+3)',
    category: 'Perk',
    cost: 45,
    desc: 'Adds +3 instant 50/50 quiz hint tokens',
    ringColor: '#F59E0B',
  },
  {
    id: 'perk_stamina',
    name: 'Full Energy Refresh',
    category: 'Perk',
    cost: 25,
    desc: 'Restores 100% Stamina & +10 Confidence',
    ringColor: '#14B8A6',
  },
];

export function getCurrentWeekKey(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const weekNum = Math.ceil(((now.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${weekNum}`;
}
