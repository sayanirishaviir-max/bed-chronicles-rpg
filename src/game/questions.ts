import { QuestionDef, Semester } from './types';

export const QUESTION_BANK: QuestionDef[] = [
  // ===================== SEMESTER 1 =====================
  {
    id: 's1_q1',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'জ্যাঁ পিয়াজেঁর মতে, কোন বয়সে শিশুর মধ্যে ‘বস্তুর স্থায়িত্ব’ (Object Permanence) ধারণা তৈরি হয়?',
      en: 'According to Jean Piaget, during which stage does “Object Permanence” develop?',
    },
    options: [
      { bn: 'সংবেদনশীল-চালক স্তর (Sensorimotor, 0–2 বছর)', en: 'Sensorimotor Stage (0–2 yrs)' },
      { bn: 'প্রাক্-সক্রিয় স্তর (Preoperational, 2–7 বছর)', en: 'Preoperational Stage (2–7 yrs)' },
      { bn: 'মূর্ত-সক্রিয় স্তর (Concrete Operational, 7–11 বছর)', en: 'Concrete Operational Stage (7–11 yrs)' },
      { bn: 'বিমূর্ত-সক্রিয় স্তর (Formal Operational, 11+ বছর)', en: 'Formal Operational Stage (11+ yrs)' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'সংবেদনশীল-চালক স্তরে (প্রায় ৮–১২ মাস বয়সে) শিশু বুঝতে শেখে যে কোনো বস্তু চোখের আড়ালে গেলেও তার অস্তিত্ব থাকে।',
      en: 'In the sensorimotor stage (around 8–12 months), infants grasp that objects continue to exist even when unseen.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q2',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'লেভ ভাইগটস্কির তত্ত্বে ‘ZPD’-এর পূর্ণরূপ কী?',
      en: 'In Lev Vygotsky’s sociocultural theory, what does ZPD stand for?',
    },
    options: [
      { bn: 'Zone of Personal Discovery', en: 'Zone of Personal Discovery' },
      { bn: 'Zone of Proximal Development', en: 'Zone of Proximal Development' },
      { bn: 'Zero Pressure Discipline', en: 'Zero Pressure Discipline' },
      { bn: 'Zone of Primary Differentiation', en: 'Zone of Primary Differentiation' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'ZPD (নৈকট্যমূলক বিকাশের ক্ষেত্র) হলো শিশু নিজে যা পারে এবং দক্ষ ব্যক্তি বা শিক্ষকের সহায়তায় যা পারে—তার মধ্যবর্তী ব্যবধান।',
      en: 'ZPD is the gap between what a learner can do alone and what they can achieve with guided scaffolding.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q3',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'কোহলবার্গের নৈতিক বিকাশের তত্ত্বে ‘ভালো ছেলে / ভালো মেয়ে’ (Good Boy–Nice Girl) প্রবণতা কোন পর্যায়ে দেখা যায়?',
      en: 'In Kohlberg’s moral development theory, the “Good Boy–Nice Girl” orientation belongs to which level?',
    },
    options: [
      { bn: 'প্রাক্-প্রথাগত (Pre-conventional)', en: 'Pre-conventional Level' },
      { bn: 'প্রথাগত (Conventional)', en: 'Conventional Level' },
      { bn: 'উত্তর-প্রথাগত (Post-conventional)', en: 'Post-conventional Level' },
      { bn: 'প্রজ্ঞামূলক (Cognitive)', en: 'Cognitive Level' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রথাগত স্তরের (Stage 3) শিশুরা অন্যদের প্রশংসা ও সামাজিক স্বীকৃতি পাওয়ার জন্য নিয়ম মেনে চলে।',
      en: 'At Stage 3 (Conventional), learners act to win approval and maintain positive social relationships.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q4',
    semester: 1,
    subject: { bn: 'শিক্ষা মনোবিজ্ঞান', en: 'Educational Psychology' },
    question: {
      bn: '‘বহুমুখী বুদ্ধিমত্তা তত্ত্ব’ (Theory of Multiple Intelligences) কে প্রবর্তন করেন?',
      en: 'Who proposed the Theory of Multiple Intelligences?',
    },
    options: [
      { bn: 'চার্লস স্পিয়ারম্যান', en: 'Charles Spearman' },
      { bn: 'হাওয়ার্ড গার্ডনার', en: 'Howard Gardner' },
      { bn: 'আলফ্রেড বিনে', en: 'Alfred Binet' },
      { bn: 'জ্যাকুইস পাইগেট', en: 'Jean Piaget' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'হাওয়ার্ড গার্ডনার দেখিয়েছেন মানুষের বুদ্ধিমত্তা কেবল একক IQ নয়, বরং ভাষাগত, যৌক্তিক, স্থানিক, সঙ্গীতসহ একাধিক ধারায় প্রকাশ পায়।',
      en: 'Howard Gardner argued that intelligence comprises distinct modalities such as linguistic, spatial, musical, and logical.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q5',
    semester: 1,
    subject: { bn: 'শিক্ষা মনোবিজ্ঞান', en: 'Educational Psychology' },
    question: {
      bn: 'ইভান প্যাভলভের প্রাচীন অনুবর্তন তত্ত্বে ‘ঘণ্টাধ্বনি’ প্রথম অবস্থায় কী হিসেবে কাজ করেছিল?',
      en: 'In Pavlov’s Classical Conditioning, what was the bell originally before conditioning?',
    },
    options: [
      { bn: 'শর্তহীন উদ্দীপক (UCS)', en: 'Unconditioned Stimulus (UCS)' },
      { bn: 'নিরপেক্ষ উদ্দীপক (Neutral Stimulus)', en: 'Neutral Stimulus' },
      { bn: 'শর্তযুক্ত প্রতিক্রিয়া (CR)', en: 'Conditioned Response (CR)' },
      { bn: 'পুনর্বলনকারী (Reinforcer)', en: 'Reinforcer' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'খাবারের সাথে বারবার যুক্ত হওয়ার আগে ঘণ্টাধ্বনি ছিল নিরপেক্ষ উদ্দীপক; পরে তা শর্তযুক্ত উদ্দীপকে (CS) পরিণত হয়।',
      en: 'Before pairing with food, the bell elicited no salivation, making it a neutral stimulus that later became a CS.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q6',
    semester: 1,
    subject: { bn: 'শিক্ষা মনোবিজ্ঞান', en: 'Educational Psychology' },
    question: {
      bn: 'থর্নডাইকের কোন সূত্র অনুযায়ী “আনন্দদায়ক অভিজ্ঞতার ফলে কোনো কাজ বারবার করার প্রবণতা বাড়ে”?',
      en: 'Which Thorndike law states that satisfying outcomes strengthen a learned response?',
    },
    options: [
      { bn: 'প্রস্তুতির সূত্র (Law of Readiness)', en: 'Law of Readiness' },
      { bn: 'অনুশীলনের সূত্র (Law of Exercise)', en: 'Law of Exercise' },
      { bn: 'ফলাফলের সূত্র (Law of Effect)', en: 'Law of Effect' },
      { bn: 'স্থানান্তরের সূত্র (Law of Transfer)', en: 'Law of Transfer' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'ফলাফলের সূত্র (Law of Effect) বলছে, কোনো কাজের পরিণাম তৃপ্তিদায়ক হলে উদ্দীপক-প্রতিক্রিয়ার বন্ধন দৃঢ় হয়।',
      en: 'The Law of Effect explains how rewarding consequences reinforce stimulus-response bonds.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q7',
    semester: 1,
    subject: { bn: 'সমসাময়িক ভারত ও শিক্ষা', en: 'Contemporary India & Education' },
    question: {
      bn: 'ভারতীয় সংবিধানের কোন অনুচ্ছেদে ৬–১৪ বছর বয়সি শিশুদের জন্য বিনামূল্যে ও বাধ্যতামূলক শিক্ষার অধিকার স্বীকৃত?',
      en: 'Which Article of the Indian Constitution guarantees free and compulsory education for ages 6–14?',
    },
    options: [
      { bn: 'অনুচ্ছেদ ১৫', en: 'Article 15' },
      { bn: 'অনুচ্ছেদ ২১(ক) / Article 21A', en: 'Article 21A' },
      { bn: 'অনুচ্ছেদ ২৯', en: 'Article 29' },
      { bn: 'অনুচ্ছেদ ৪৮(ক)', en: 'Article 48A' },
    ],
    correctIndex: 1,
    explanation: {
      bn: '৮৬তম সংবিধান সংশোধনীর (২০০২) মাধ্যমে অনুচ্ছেদ ২১(ক) যুক্ত হয় এবং ২০০৯ সালে RTE আইন কার্যকর হয়।',
      en: 'Added by the 86th Amendment (2002), Article 21A became operational through the RTE Act 2009.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q8',
    semester: 1,
    subject: { bn: 'সমসাময়িক ভারত ও শিক্ষা', en: 'Contemporary India & Education' },
    question: {
      bn: '“একটি জাতির ভাগ্য আজ তার শ্রেণিকক্ষে গঠিত হচ্ছে”—এই বিখ্যাত উক্তিটি কোন কমিশনের প্রতিবেদনে ছিল?',
      en: '“The destiny of India is now being shaped in her classrooms” opened which commission report?',
    },
    options: [
      { bn: 'মুদালিয়র কমিশন (১৯৫২–৫৩)', en: 'Mudaliar Commission (1952–53)' },
      { bn: 'রাধাকৃষ্ণন কমিশন (১৯৪৮–৪৯)', en: 'Radhakrishnan Commission (1948–49)' },
      { bn: 'কোঠারি কমিশন (১৯৬৪–৬৬)', en: 'Kothari Commission (1964–66)' },
      { bn: 'হান্টার কমিশন (১৮৮২)', en: 'Hunter Commission (1882)' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'ড. ডি. এস. কোঠারির নেতৃত্বাধীন শিক্ষা কমিশন (১৯৬৪–৬৬)-এর সূচনা বাক্যই ছিল এটি।',
      en: 'This landmark statement introduced the Kothari Education Commission (1964–66) report.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q9',
    semester: 1,
    subject: { bn: 'ভাষা ও পাঠ্যক্রম', en: 'Language Across the Curriculum' },
    question: {
      bn: 'নোয়াম চমস্কির মতে, শিশুদের সহজাতভাবে ভাষা শেখার মানসিক ক্ষমতাকে কী বলে?',
      en: 'According to Noam Chomsky, what is the innate human capacity for acquiring language called?',
    },
    options: [
      { bn: 'LAD (Language Acquisition Device)', en: 'LAD (Language Acquisition Device)' },
      { bn: 'IQ Scale', en: 'IQ Scale' },
      { bn: 'Stimulus Box', en: 'Stimulus Box' },
      { bn: 'Drill Matrix', en: 'Drill Matrix' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'চমস্কির মতে প্রতিটি শিশুর মস্তিষ্কে জন্মগতভাবে একটি ভাষা অর্জন যন্ত্র (LAD) থাকে যা ব্যাকরণের নিয়ম ধরতে সাহায্য করে।',
      en: 'Chomsky proposed the Language Acquisition Device (LAD) to explain how children naturally acquire grammar.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q10',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'এরিকসনের মনোসামাজিক তত্ত্বে কৈশোরকালের (Adolescence) প্রধান সংকট কী?',
      en: 'In Erikson’s psychosocial stages, what is the central crisis of adolescence?',
    },
    options: [
      { bn: 'আস্থা বনাম অনাস্থা', en: 'Trust vs Mistrust' },
      { bn: 'উদ্যোগ বনাম অপরাধবোধ', en: 'Initiative vs Guilt' },
      { bn: 'পরিচয় গঠন বনাম ভূমিকা বিভ্রান্তি', en: 'Identity vs Role Confusion' },
      { bn: 'সততা বনাম হতাশা', en: 'Integrity vs Despair' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'কৈশোরে (১২–১৮ বছর) শিক্ষার্থীরা “আমি কে?” ও ভবিষ্যৎ লক্ষ্য নির্ধারণে পরিচিতি সংকটের (Identity vs Role Confusion) মুখোমুখি হয়।',
      en: 'Adolescents explore personal values, career goals, and self-concept during Identity vs Role Confusion.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q11',
    semester: 1,
    subject: { bn: 'শিক্ষা মনোবিজ্ঞান', en: 'Educational Psychology' },
    question: {
      bn: 'স্কিনারের সক্রিয় অনুবর্তন তত্ত্বে ‘নেতিবাচক পুনর্বলন’ (Negative Reinforcement) বলতে কী বোঝায়?',
      en: 'In Skinner’s Operant Conditioning, what does Negative Reinforcement mean?',
    },
    options: [
      { bn: 'কোনো অপ্রীতিকর উদ্দীপক সরিয়ে নিয়ে ভালো আচরণ বাড়ানো', en: 'Removing an unpleasant stimulus to strengthen a behavior' },
      { bn: 'সবসময় শারীরিক শাস্তি দেওয়া', en: 'Giving physical punishment' },
      { bn: 'ভালো আচরণ সম্পূর্ণ উপেক্ষা করা', en: 'Ignoring desirable behavior completely' },
      { bn: 'নম্বর কেটে নেওয়া', en: 'Deducting exam marks permanently' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'নেতিবাচক পুনর্বলন শাস্তি নয়; এটি কোনো অবাঞ্ছিত চাপ সরিয়ে ইতিবাচক আচরণ পুনরাবৃত্তি করার সম্ভাবনা বাড়ায়।',
      en: 'Negative reinforcement is distinct from punishment—it removes an aversive condition to increase desired action.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's1_q12',
    semester: 1,
    subject: { bn: 'সমসাময়িক ভারত ও শিক্ষা', en: 'Contemporary India & Education' },
    question: {
      bn: 'RTE আইন ২০০৯ অনুযায়ী প্রাথমিক স্তরে (প্রথম–পঞ্চম শ্রেণি) আদর্শ শিক্ষক-শিক্ষার্থী অনুপাত কত?',
      en: 'Under RTE Act 2009, what is the standard pupil-teacher ratio at the primary level (Grades 1–5)?',
    },
    options: [
      { bn: '১ : ৬০', en: '1 : 60' },
      { bn: '১ : ৩০', en: '1 : 30' },
      { bn: '১ : ১৫', en: '1 : 15' },
      { bn: '১ : ৫০', en: '1 : 50' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'RTE 2009 অনুযায়ী প্রাথমিক স্তরে ৩০ জন শিক্ষার্থীর জন্য ১ জন শিক্ষক এবং উচ্চ প্রাথমিকে ৩৫:১ অনুপাত নির্ধারিত।',
      en: 'RTE mandates 1 teacher per 30 students at the primary level and 1:35 at upper primary.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q13',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'বিকাশের কোন নীতিটি বলে যে শিশুর নিয়ন্ত্রণ প্রথমে মাথা থেকে শুরু হয়ে পায়ের দিকে যায়?',
      en: 'Which principle of development describes progression from head to toe?',
    },
    options: [
      { bn: 'প্রক্সিমোডিস্টাল (Proximodistal)', en: 'Proximodistal' },
      { bn: 'সেফালোকডাল (Cephalocaudal)', en: 'Cephalocaudal' },
      { bn: 'একমুখী বিকাশ', en: 'Unidirectional' },
      { bn: 'সাদৃশ্যহীনতা', en: 'Discontinuity' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'সেফালোকডাল মানে মাথা থেকে পা (head-to-toe) এবং প্রক্সিমোডিস্টাল মানে শরীরের কেন্দ্র থেকে প্রান্তের দিকে বিকাশ।',
      en: 'Cephalocaudal means head-to-foot control, whereas proximodistal proceeds from center outward.',
    },
    difficulty: 'core',
  },

  // ===================== SEMESTER 2 =====================
  {
    id: 's2_q1',
    semester: 2,
    subject: { bn: 'পাঠদান ও শিক্ষণ', en: 'Learning & Teaching' },
    question: {
      bn: 'অ্যান্ডারসন ও ক্র্যাথওহলের সংশোধিত ব্লুমের ট্যাক্সোনমিতে সর্বোচ্চ স্তর কোনটি?',
      en: 'In Revised Bloom’s Taxonomy (Anderson & Krathwohl), what is the highest cognitive level?',
    },
    options: [
      { bn: 'বিশ্লেষণ (Analyze)', en: 'Analyze' },
      { bn: 'মূল্যায়ন (Evaluate)', en: 'Evaluate' },
      { bn: 'সৃষ্টি (Create)', en: 'Create' },
      { bn: 'প্রয়োগ (Apply)', en: 'Apply' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'সংশোধিত ব্লুমের ক্রমে ‘মূল্যায়ন’-এর পরে সর্বোচ্চ স্তর হিসেবে ‘সৃষ্টি’ (Create)-কে স্থান দেওয়া হয়েছে।',
      en: 'The 2001 revision placed “Create” above “Evaluate” as the pinnacle of cognitive processing.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q2',
    semester: 2,
    subject: { bn: 'পাঠদান ও শিক্ষণ', en: 'Learning & Teaching' },
    question: {
      bn: 'শিক্ষার উদ্দেশ্যের তিনটি ক্ষেত্র (Domains) কী কী?',
      en: 'What are the three classic domains of Bloom’s educational objectives?',
    },
    options: [
      { bn: 'জ্ঞানমূলক, অনুভূতিমূলক ও মনঃসঞ্চালনমূলক', en: 'Cognitive, Affective, and Psychomotor' },
      { bn: 'পঠন, লিখন ও শ্রবণ', en: 'Reading, Writing, and Listening' },
      { bn: 'তাত্ত্বিক, মৌখিক ও আর্থিক', en: 'Theoretical, Oral, and Financial' },
      { bn: 'স্মৃতি, গতি ও শৃঙ্খলা', en: 'Memory, Speed, and Discipline' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'মাথা (Cognitive), হৃদয় (Affective) এবং হাত (Psychomotor)—এই তিন ক্ষেত্র মিলিয়েই পূর্ণাঙ্গ শিক্ষা হয়।',
      en: 'Head (Cognitive), Heart (Affective), and Hand (Psychomotor) constitute holistic learning objectives.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q3',
    semester: 2,
    subject: { bn: 'পাঠ-পরিকল্পনা', en: 'Lesson Planning' },
    question: {
      bn: 'নির্মিতিবাদী 5E পাঠ-পরিকল্পনার সঠিক ক্রম কোনটি?',
      en: 'What is the correct sequence of the Constructivist 5E instructional model?',
    },
    options: [
      { bn: 'Explain → Engage → Evaluate → Explore → Elaborate', en: 'Explain → Engage → Evaluate → Explore → Elaborate' },
      { bn: 'Engage → Explore → Explain → Elaborate → Evaluate', en: 'Engage → Explore → Explain → Elaborate → Evaluate' },
      { bn: 'Evaluate → Explain → Engage → Explore → Elaborate', en: 'Evaluate → Explain → Engage → Explore → Elaborate' },
      { bn: 'Explore → Elaborate → Explain → Evaluate → Engage', en: 'Explore → Elaborate → Explain → Evaluate → Engage' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রথমে কৌতূহল তৈরি (Engage), তারপর অনুসন্ধান (Explore), ব্যাখ্যা (Explain), নতুন ক্ষেত্রে প্রয়োগ (Elaborate) এবং শেষে মূল্যায়ন (Evaluate)।',
      en: 'The 5E flow moves logically from Engage and Explore through Explain, Elaborate, and Evaluate.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q4',
    semester: 2,
    subject: { bn: 'মাইক্রো-টিচিং', en: 'Micro-Teaching' },
    question: {
      bn: 'NCERT নির্ধারিত আদর্শ মাইক্রো-টিচিং চক্রের মোট সময়কাল কত?',
      en: 'What is the total duration of the standard NCERT Micro-Teaching cycle?',
    },
    options: [
      { bn: '২০ মিনিট', en: '20 minutes' },
      { bn: '৩৬ মিনিট', en: '36 minutes' },
      { bn: '৪৫ মিনিট', en: '45 minutes' },
      { bn: '৬০ মিনিট', en: '60 minutes' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'Teach (6m) + Feedback (6m) + Re-plan (12m) + Re-teach (6m) + Re-feedback (6m) = মোট ৩৬ মিনিট।',
      en: 'Teach (6) + Feedback (6) + Re-plan (12) + Re-teach (6) + Re-feedback (6) totals 36 minutes.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q5',
    semester: 2,
    subject: { bn: 'মাইক্রো-টিচিং', en: 'Micro-Teaching' },
    question: {
      bn: 'মাইক্রো-টিচিং-এর জনক হিসেবে কাকে অভিহিত করা হয়?',
      en: 'Who is widely regarded as the pioneer/father of Micro-Teaching?',
    },
    options: [
      { bn: 'ডোয়াইট অ্যালেন (Dwight W. Allen)', en: 'Dwight W. Allen' },
      { bn: 'জন ডিউই (John Dewey)', en: 'John Dewey' },
      { bn: 'রবীন্দ্রনাথ ঠাকুর', en: 'Rabindranath Tagore' },
      { bn: 'বেনজামিন ব্লুম', en: 'Benjamin Bloom' },
    ],
    correctIndex: 0,
    explanation: {
      bn: '১৯৬১ সালে স্ট্যানফোর্ড বিশ্ববিদ্যালয়ে ডোয়াইট অ্যালেন ও তাঁর দল মাইক্রো-টিচিং উদ্ভাবন করেন।',
      en: 'Dwight W. Allen developed Micro-Teaching at Stanford University in the early 1960s.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q6',
    semester: 2,
    subject: { bn: 'শিক্ষার জন্য মূল্যায়ন', en: 'Assessment for Learning' },
    question: {
      bn: 'পাঠদান চলাকালীন শিক্ষার্থীর ভুল ধরে তাৎক্ষণিক সংশোধনের জন্য কোন মূল্যায়ন করা হয়?',
      en: 'Which assessment occurs during instruction specifically to guide ongoing improvement?',
    },
    options: [
      { bn: 'সমষ্টিগত মূল্যায়ন (Summative)', en: 'Summative Assessment' },
      { bn: 'গঠনমূলক মূল্যায়ন (Formative)', en: 'Formative Assessment' },
      { bn: 'বার্ষিক বোর্ড পরীক্ষা', en: 'Annual Board Exam' },
      { bn: 'পদোন্নতি পরীক্ষা', en: 'Placement Test' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'গঠনমূলক মূল্যায়ন (Assessment FOR Learning) শেখার প্রক্রিয়া চলাকালীন ফিডব্যাক দিয়ে দুর্বলতা দূর করতে সাহায্য করে।',
      en: 'Formative assessment provides timely feedback while learning is still unfolding.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q7',
    semester: 2,
    subject: { bn: 'শিক্ষণ পদ্ধতি', en: 'Pedagogy & Methods' },
    question: {
      bn: '“জানা থেকে অজানা” ও “উদাহরণ থেকে সূত্র”—কোন শিক্ষণ পদ্ধতির বৈশিষ্ট্য?',
      en: 'Moving from “specific examples to a general rule” defines which teaching method?',
    },
    options: [
      { bn: 'অবরোহী পদ্ধতি (Deductive Method)', en: 'Deductive Method' },
      { bn: 'আরোহী পদ্ধতি (Inductive Method)', en: 'Inductive Method' },
      { bn: 'বক্তৃতা পদ্ধতি (Lecture Method)', en: 'Lecture Method' },
      { bn: 'অনুবাদ পদ্ধতি (Translation Method)', en: 'Translation Method' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'আরোহী পদ্ধতিতে (Inductive) শিক্ষার্থী বিভিন্ন বাস্তব উদাহরণ পর্যবেক্ষণ করে নিজেই সূত্র বা সাধারণ নীতিতে পৌঁছায়।',
      en: 'Inductive reasoning guides learners from concrete examples toward discovering the general rule.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q8',
    semester: 2,
    subject: { bn: 'জ্ঞান ও পাঠ্যক্রম', en: 'Knowledge & Curriculum' },
    question: {
      bn: 'বিদ্যালয়ের দৈনন্দিন পরিবেশ, মূল্যবোধ ও আচরণবিধি থেকে অলিখিতভাবে যা শেখা যায়, তাকে কী বলে?',
      en: 'Unstated values, norms, and attitudes absorbed from school culture are known as:',
    },
    options: [
      { bn: 'প্রকাশ্য পাঠ্যক্রম (Explicit Curriculum)', en: 'Explicit Curriculum' },
      { bn: 'প্রচ্ছন্ন পাঠ্যক্রম (Hidden Curriculum)', en: 'Hidden Curriculum' },
      { bn: 'শূন্য পাঠ্যক্রম (Null Curriculum)', en: 'Null Curriculum' },
      { bn: 'কেন্দ্রীয় পাঠ্যক্রম (Core Curriculum)', en: 'Core Curriculum' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রচ্ছন্ন পাঠ্যক্রম (Hidden Curriculum) সিলেবাসে লেখা থাকে না, কিন্তু সময়ানুবর্তিতা, শ্রদ্ধা ও দলগত চেতনা শেখায়।',
      en: 'The hidden curriculum shapes habits like punctuality, cooperation, and respect through daily school life.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q9',
    semester: 2,
    subject: { bn: 'শিক্ষার জন্য মূল্যায়ন', en: 'Assessment for Learning' },
    question: {
      bn: 'শিক্ষার্থীর প্রবন্ধ, প্রজেক্ট বা উপস্থাপনা ন্যায্যভাবে যাচাই করতে কোন নির্দেশিকা ব্যবহার করা হয়?',
      en: 'Which scoring guide clearly lists criteria and performance levels for projects or essays?',
    },
    options: [
      { bn: 'রুব্রিক (Rubric)', en: 'Rubric' },
      { bn: 'হাজিরা খাতা', en: 'Attendance Register' },
      { bn: 'টাইমটেবিল', en: 'Timetable' },
      { bn: 'রোল কল', en: 'Roll Call Sheet' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'রুব্রিক (Rubric) প্রতিটি মানদণ্ডে দক্ষতার স্তর স্পষ্টভাবে তুলে ধরে, ফলে মূল্যায়ন নিরপেক্ষ ও স্বচ্ছ হয়।',
      en: 'Rubrics establish transparent criteria and quality descriptors, ensuring fair and consistent grading.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q10',
    semester: 2,
    subject: { bn: 'শিক্ষণ পদ্ধতি', en: 'Pedagogy & Methods' },
    question: {
      bn: 'প্রকল্প পদ্ধতির (Project Method) মূল প্রবক্তা কে?',
      en: 'Who championed the Project Method based on Dewey’s pragmatism?',
    },
    options: [
      { bn: 'উইলিয়াম হার্ড কিলপ্যাট্রিক', en: 'William Heard Kilpatrick' },
      { bn: 'ফ্রয়েবেল', en: 'Friedrich Froebel' },
      { bn: 'মারিয়া মন্তেসরি', en: 'Maria Montessori' },
      { bn: 'হার্বার্ট স্পেন্সার', en: 'Herbert Spencer' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'কিলপ্যাট্রিক (১৯১৮) “হৃদয়গ্রাহী ও উদ্দেশ্যমূলক কাজ” হিসেবে প্রকল্প পদ্ধতিকে জনপ্রিয় করেন।',
      en: 'Kilpatrick defined the project method as a wholehearted, purposeful activity in a social environment.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q11',
    semester: 2,
    subject: { bn: 'পাঠদান ও শিক্ষণ', en: 'Learning & Teaching' },
    question: {
      bn: 'অভ্যন্তরীণ প্রেষণার (Intrinsic Motivation) সেরা উদাহরণ কোনটি?',
      en: 'Which of the following is the best example of intrinsic motivation?',
    },
    options: [
      { bn: 'টাকা বা পুরস্কারের লোভে পড়াশোনা করা', en: 'Studying solely for a cash prize' },
      { bn: 'নতুন কিছু জানার আনন্দ ও কৌতূহল থেকে পড়া', en: 'Studying out of genuine curiosity and joy of mastery' },
      { bn: 'শাস্তির ভয়ে হোমওয়ার্ক করা', en: 'Completing homework out of fear of punishment' },
      { bn: 'প্রতিযোগীকে হারাতে মুখস্থ করা', en: 'Memorizing just to beat classmates' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'অভ্যন্তরীণ প্রেষণা ভেতর থেকে আসে এবং দীর্ঘমেয়াদি ও গভীর শিক্ষণ নিশ্চিত করে।',
      en: 'Intrinsic motivation stems from internal interest and sustains deeper lifelong learning.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q12',
    semester: 2,
    subject: { bn: 'মাইক্রো-টিচিং', en: 'Micro-Teaching' },
    question: {
      bn: 'ব্ল্যাকবোর্ডে লেখার সময় শিক্ষকের আদর্শ দাঁড়ানোর কোণ (angle) কত হওয়া উচিত?',
      en: 'At what ideal angle should a teacher stand relative to the blackboard while writing?',
    },
    options: [
      { bn: '৯০° (পুরোপুরি পিঠ দেখিয়ে)', en: '90° (back completely turned)' },
      { bn: '৪৫° কোণে (যাতে লেখা দেখা যায় ও চোখে চোখ থাকে)', en: '45° angle (maintaining visibility and eye contact)' },
      { bn: '০° (বোর্ডের সামনে মুখ করে বসে)', en: '0° (sitting facing the board)' },
      { bn: '১৮০° (বোর্ড না দেখেই লেখা)', en: '180° (writing blind)' },
    ],
    correctIndex: 1,
    explanation: {
      bn: '৪৫° কোণে দাঁড়ালে ছাত্রছাত্রীরা লেখা স্পষ্ট দেখে এবং ক্লাসের শৃঙ্খলা বজায় থাকে।',
      en: 'A 45° stance prevents blocking the writing and preserves teacher–student eye contact.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q13',
    semester: 2,
    subject: { bn: 'শিক্ষার জন্য মূল্যায়ন', en: 'Assessment for Learning' },
    question: {
      bn: 'পোর্টফোলিও মূল্যায়নের (Portfolio Assessment) প্রধান সুবিধা কী?',
      en: 'What is the primary strength of Portfolio Assessment?',
    },
    options: [
      { bn: 'কেবল ১ ঘণ্টার পরীক্ষার ওপর নির্ভর করা', en: 'Relying solely on a 1-hour timed test' },
      { bn: 'সময়ের সাথে শিক্ষার্থীর ধারাবাহিক কাজ ও অগ্রগতি তুলে ধরা', en: 'Showcasing a learner’s cumulative growth and effort over time' },
      { bn: 'শিক্ষার্থীর নাম গোপন রাখা', en: 'Hiding student identity permanently' },
      { bn: 'কেবল মুখস্থবিদ্যা মাপা', en: 'Measuring rote memorization only' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'পোর্টফোলিও হলো শিক্ষার্থীর সেরা কাজ, খসড়া ও আত্ম-প্রতিফলনের জীবন্ত সংগ্রহ।',
      en: 'Portfolios compile artifacts, reflections, and revisions that document authentic progress.',
    },
    difficulty: 'applied',
  },

  // ===================== SEMESTER 3 =====================
  {
    id: 's3_q1',
    semester: 3,
    subject: { bn: 'অ্যাকশন রিসার্চ', en: 'Action Research' },
    question: {
      bn: 'শিক্ষাক্ষেত্রে ‘অ্যাকশন রিসার্চ’ (Action Research) ধারণাটি জনপ্রিয় করেন কে?',
      en: 'Who popularized Action Research in school education?',
    },
    options: [
      { bn: 'স্টিফেন এম. কোরি (Stephen M. Corey)', en: 'Stephen M. Corey' },
      { bn: 'কার্ল রজার্স', en: 'Carl Rogers' },
      { bn: 'হ্যান্স আইজেনক', en: 'Hans Eysenck' },
      { bn: 'উইলহেম উন্ডট', en: 'Wilhelm Wundt' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'স্টিফেন কোরি ১৯৫৩ সালে দেখান যে শিক্ষকরা নিজেরাই গবেষক হয়ে শ্রেণিকক্ষের বাস্তব সমস্যার সমাধান করতে পারেন।',
      en: 'Stephen Corey championed teacher-led inquiry to directly improve daily classroom practice.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q2',
    semester: 3,
    subject: { bn: 'অ্যাকশন রিসার্চ', en: 'Action Research' },
    question: {
      bn: 'অ্যাকশন রিসার্চের চার ধাপের চক্র কোনটি?',
      en: 'What is the cyclical four-step sequence of Action Research?',
    },
    options: [
      { bn: 'Plan → Act → Observe → Reflect', en: 'Plan → Act → Observe → Reflect' },
      { bn: 'Copy → Paste → Print → Submit', en: 'Copy → Paste → Print → Submit' },
      { bn: 'Judge → Punish → End → Ignore', en: 'Judge → Punish → End → Ignore' },
      { bn: 'Read → Sleep → Test → Rank', en: 'Read → Sleep → Test → Rank' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'পরিকল্পনা (Plan), বাস্তবায়ন (Act), পর্যবেক্ষণ (Observe) ও প্রতিফলন (Reflect)—এই চক্রে শিক্ষণ মান উন্নত হয়।',
      en: 'The cycle repeats Plan, Act, Observe, and Reflect for continuous pedagogical refinement.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q3',
    semester: 3,
    subject: { bn: 'আইসিটি ও শিক্ষা', en: 'ICT in Education' },
    question: {
      bn: 'TPACK কাঠামোর তিনটি প্রধান স্তম্ভ কী কী?',
      en: 'What are the three core knowledge pillars in the TPACK framework?',
    },
    options: [
      { bn: 'Technology, Pedagogy, Content', en: 'Technology, Pedagogy, Content' },
      { bn: 'Testing, Printing, Attendance', en: 'Testing, Printing, Attendance' },
      { bn: 'Theory, Philosophy, Algebra', en: 'Theory, Philosophy, Algebra' },
      { bn: 'Typing, PowerPoint, Games', en: 'Typing, PowerPoint, Games' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'মিশ্রা ও কোহলারের TPACK মডেলে প্রযুক্তি, শিক্ষণপদ্ধতি ও বিষয়বস্তুর সমন্বয়ে অর্থবহ ডিজিটাল পাঠদান হয়।',
      en: 'Mishra & Koehler integrated Technological, Pedagogical, and Content Knowledge.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q4',
    semester: 3,
    subject: { bn: 'আইসিটি ও শিক্ষা', en: 'ICT in Education' },
    question: {
      bn: '‘ফ্লিপড ক্লাসরুম’ (Flipped Classroom)-এর মূল বৈশিষ্ট্য কী?',
      en: 'What best characterizes a Flipped Classroom model?',
    },
    options: [
      { bn: 'ক্লাসের চেয়ার-টেবিল উল্টে রাখা', en: 'Turning classroom desks upside down' },
      { bn: 'বাড়ি থেকে ভিডিও/পাঠ দেখে এসে ক্লাসে আলোচনা ও হাতে-কলমে অনুশীলন', en: 'Previewing lectures at home and doing active problem-solving in class' },
      { bn: 'পরীক্ষা বন্ধ করে দেওয়া', en: 'Canceling all exams permanently' },
      { bn: 'শুধুমাত্র শিক্ষক একটানা বক্তৃতা দেবেন', en: 'Pure uninterrupted teacher lecture' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'এতে শ্রেণিকক্ষের মূল্যবান সময় সক্রিয় আলোচনা, দলগত কাজ ও সন্দেহ নিরসনে ব্যবহৃত হয়।',
      en: 'Flipping frees class time for collaborative activities, coaching, and deeper feedback.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q5',
    semester: 3,
    subject: { bn: 'আইসিটি ও শিক্ষা', en: 'ICT in Education' },
    question: {
      bn: '‘OER’-এর পূর্ণরূপ কী যা বিনামূল্যে শিক্ষক ও শিক্ষার্থীরা ব্যবহার করতে পারে?',
      en: 'What does OER stand for in digital education?',
    },
    options: [
      { bn: 'Open Educational Resources', en: 'Open Educational Resources' },
      { bn: 'Online Exam Rules', en: 'Online Exam Rules' },
      { bn: 'Official Education Registry', en: 'Official Education Registry' },
      { bn: 'Optional Essay Rubric', en: 'Optional Essay Rubric' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'OER (যেমন DIKSHA, NPTEL) হলো মুক্ত লাইসেন্সপ্রাপ্ত পাঠ্যসামগ্রী যা বিনামূল্যে ব্যবহার ও শেয়ার করা যায়।',
      en: 'Open Educational Resources are openly licensed learning materials freely accessible for reuse.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q6',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ও পরিসংখ্যান', en: 'Evaluation & Statistics' },
    question: {
      bn: 'কোনো পরীক্ষা যা পরিমাপ করার জন্য তৈরি করা হয়েছে ঠিক সেটিই যদি পরিমাপ করে, তবে তাকে কী গুণ বলে?',
      en: 'If a test accurately measures what it is intended to measure, it possesses high:',
    },
    options: [
      { bn: 'বৈধতা (Validity)', en: 'Validity' },
      { bn: 'কঠিনতা (Difficulty)', en: 'Difficulty' },
      { bn: 'দীর্ঘসূত্রতা (Length)', en: 'Length' },
      { bn: 'বিন্যাস (Variance)', en: 'Variance' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'বৈধতা (Validity) উদ্দেশ্যের সঠিকতা বোঝায়; আর নির্ভরযোগ্যতা (Reliability) বোঝায় ফলাফলের ধারাবাহিকতা।',
      en: 'Validity is accuracy of purpose; reliability is consistency across repeated testing.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q7',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ও পরিসংখ্যান', en: 'Evaluation & Statistics' },
    question: {
      bn: 'স্কোরের তালিকায় ঠিক মাঝখানে অবস্থানকারী মানটিকে কী বলে? (যেমন: 10, 14, 18, 22, 30 → 18)',
      en: 'What is the middle value of an ordered dataset called (e.g. 10, 14, 18, 22, 30 → 18)?',
    },
    options: [
      { bn: 'গড় (Mean)', en: 'Mean' },
      { bn: 'মধ্যমা (Median)', en: 'Median' },
      { bn: 'ভূয়িষ্ঠক (Mode)', en: 'Mode' },
      { bn: 'পরিসর (Range)', en: 'Range' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'মানগুলোকে ক্রমানুসারে সাজিয়ে ঠিক মধ্যবর্তী মানকে মধ্যমা (Median) বলে; চরম স্কোরের প্রভাব এতে কম থাকে।',
      en: 'The median splits an ordered list into two equal halves and resists extreme outliers.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q8',
    semester: 3,
    subject: { bn: 'শ্রেণিকক্ষ ব্যবস্থাপনা', en: 'Classroom Management' },
    question: {
      bn: 'জ্যাকব কাউনিন (Jacob Kounin)-এর মতে শিক্ষকের ‘Withitness’ বলতে কী বোঝায়?',
      en: 'According to Jacob Kounin, what does teacher “withitness” refer to?',
    },
    options: [
      { bn: 'ক্লাসের সর্বত্র কী ঘটছে তা আগেভাগে লক্ষ্য করার সতর্কতা', en: 'Awareness of everything happening across the room simultaneously' },
      { bn: 'সদা রাগী মুখ করে থাকা', en: 'Keeping a stern expression at all times' },
      { bn: 'বই দেখে জোরে পড়া', en: 'Reading loudly from the textbook' },
      { bn: 'ছাত্রদের সাথে কোনো কথা না বলা', en: 'Avoiding interaction with students' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'সতর্ক শিক্ষক (with-it teacher) ছোটখাটো অমনোযোগ বড় বিশৃঙ্খলায় রূপ নেওয়ার আগেই তা শান্তভাবে সামলান।',
      en: 'With-it teachers spot and redirect minor issues early without derailing lesson flow.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q9',
    semester: 3,
    subject: { bn: 'স্কুল ইন্টার্নশিপ', en: 'School Internship' },
    question: {
      bn: 'বি.এড. স্কুল ইন্টার্নশিপের সময় ‘Reflective Journal’ লেখার মূল উদ্দেশ্য কী?',
      en: 'What is the main purpose of maintaining a Reflective Journal during school internship?',
    },
    options: [
      { bn: 'হাতের লেখা সুন্দর করা', en: 'Improving handwriting neatness only' },
      { bn: 'নিজের পাঠদানের শক্তি ও দুর্বলতা বিশ্লেষণ করে পেশাগত উন্নতি ঘটানো', en: 'Critically evaluating one’s own teaching practice to continuously improve' },
      { bn: 'বন্ধুদের নাম লিখে রাখা', en: 'Listing classmates’ names' },
      { bn: 'নম্বর বাড়ানোর কপি তৈরি', en: 'Copying syllabus text verbatim' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রতিফলনমূলক ডায়েরি (Reflective Journal) একজন প্রশিক্ষণার্থী শিক্ষককে আত্ম-পর্যালোচনার মাধ্যমে আরও দক্ষ করে তোলে।',
      en: 'Reflective journaling bridges theory with classroom reality for meaningful growth.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q10',
    semester: 3,
    subject: { bn: 'পাঠ্যক্রম ও মূল্যায়ন', en: 'Curriculum & Assessment' },
    question: {
      bn: 'Criterion-Referenced Test (CRT) এবং Norm-Referenced Test (NRT)-এর মূল পার্থক্য কী?',
      en: 'How does a Criterion-Referenced Test (CRT) differ from a Norm-Referenced Test (NRT)?',
    },
    options: [
      { bn: 'CRT পূর্বনির্ধারিত দক্ষতার মান যাচাই করে; NRT অন্য শিক্ষার্থীদের সাথে তুলনা করে', en: 'CRT checks mastery of set criteria; NRT compares rank against peers' },
      { bn: 'দুটো সম্পূর্ণ এক', en: 'They are completely identical' },
      { bn: 'CRT কেবল মৌখিক হয়', en: 'CRT is strictly oral' },
      { bn: 'NRT-তে কোনো নম্বর থাকে না', en: 'NRT uses no scores' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'CRT জানায় শিক্ষার্থী কতটা দক্ষতা অর্জন করেছে; NRT জানায় দলের বাকিদের তুলনায় তার অবস্থান কোথায়।',
      en: 'CRT evaluates mastery against standards; NRT ranks performance relative to a peer group.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's3_q11',
    semester: 3,
    subject: { bn: 'আইসিটি ও শিক্ষা', en: 'ICT in Education' },
    question: {
      bn: 'শিক্ষাক্ষেত্রে ভারত সরকারের কোন প্ল্যাটফর্মটি শিক্ষক ও শিক্ষার্থীদের জন্য ডিজিটাল পাঠ ও কুইজ সরবরাহ করে?',
      en: 'Which national digital platform provides e-content and QR-coded textbooks for schools in India?',
    },
    options: [
      { bn: 'DIKSHA', en: 'DIKSHA' },
      { bn: 'IRCTC', en: 'IRCTC' },
      { bn: 'UPI', en: 'UPI' },
      { bn: 'ISRO Map', en: 'ISRO Map' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'DIKSHA (Digital Infrastructure for Knowledge Sharing) শিক্ষক প্রশিক্ষণ ও QR পাঠ্যপুস্তকের কেন্দ্রীয় প্ল্যাটফর্ম।',
      en: 'DIKSHA hosts interactive lessons, teacher training courses, and multilingual school content.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q12',
    semester: 3,
    subject: { bn: 'শ্রেণিকক্ষ ব্যবস্থাপনা', en: 'Classroom Management' },
    question: {
      bn: 'ক্লাসে দুটি ছাত্র পেছনে বসে ফিসফিস করে কথা বললে প্রথমে কোন পদক্ষেপটি সবচেয়ে কার্যকর?',
      en: 'When two learners whisper in the back row, what is the best initial classroom strategy?',
    },
    options: [
      { bn: 'চিৎকার করে সবাইকে বকা দেওয়া', en: 'Shout loudly at the entire class' },
      { bn: 'পাঠ থামিয়ে না দিয়ে তাদের দিকে শান্তভাবে হেঁটে যাওয়া (Proximity Control)', en: 'Calmly walk closer while continuing to teach (proximity control)' },
      { bn: 'ক্লাস থেকে বের করে দেওয়া', en: 'Expel them immediately from school' },
      { bn: 'পাঠদান বন্ধ করে চলে যাওয়া', en: 'Walk out of the room' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'Proximity Control ও চোখের সংযোগ পাঠের ছন্দ নষ্ট না করেই শৃঙ্খলা ফিরিয়ে আনে।',
      en: 'Non-verbal proximity control restores focus smoothly without embarrassing learners.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q13',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ও পরিসংখ্যান', en: 'Evaluation & Statistics' },
    question: {
      bn: 'কোনো শ্রেণির ছাত্রদের প্রাপ্ত নম্বর: 6, 8, 8, 9, 10। এই তথ্যের ভূয়িষ্ঠক (Mode) কত?',
      en: 'For the scores 6, 8, 8, 9, 10, what is the Mode?',
    },
    options: [
      { bn: '6', en: '6' },
      { bn: '8', en: '8' },
      { bn: '9', en: '9' },
      { bn: '10', en: '10' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'যে সংখ্যাটি সবচেয়ে বেশিবার আসে (8 দুবার এসেছে) সেটিই হলো ভূয়িষ্ঠক বা Mode।',
      en: 'The mode is the most frequently occurring value in a dataset—here 8 appears twice.',
    },
    difficulty: 'core',
  },

  // ===================== SEMESTER 4 =====================
  {
    id: 's4_q1',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Creating an Inclusive School' },
    question: {
      bn: 'ভারতের RPwD আইন ২০১৬-এ মোট কত ধরনের প্রতিবন্ধিতাকে স্বীকৃতি দেওয়া হয়েছে?',
      en: 'How many categories of disabilities are recognized under the RPwD Act 2016 in India?',
    },
    options: [
      { bn: '৭ ধরন', en: '7 categories' },
      { bn: '১৪ ধরন', en: '14 categories' },
      { bn: '২১ ধরন', en: '21 categories' },
      { bn: '১০ ধরন', en: '10 categories' },
    ],
    correctIndex: 2,
    explanation: {
      bn: '১৯৯৫ সালের আইনে ৭টি ছিল; RPwD আইন ২০১৬ তা বাড়িয়ে ২১টি প্রতিবন্ধিতার ধরনকে স্বীকৃতি দেয়।',
      en: 'The RPwD Act 2016 expanded recognition from 7 categories (1995) to 21 categories.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q2',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Creating an Inclusive School' },
    question: {
      bn: 'UDL (Universal Design for Learning)-এর মূল দর্শন কী?',
      en: 'What is the guiding philosophy of Universal Design for Learning (UDL)?',
    },
    options: [
      { bn: 'সব শিক্ষার্থীকে একইভাবে একই বই পড়তে বাধ্য করা', en: 'Forcing every student into a single rigid path' },
      { bn: 'বৈচিত্র্যময় শিক্ষার্থীদের জন্য উপস্থাপনা, সম্পৃক্ততা ও প্রকাশের নমনীয় উপায় দেওয়া', en: 'Providing flexible means of representation, engagement, and expression for all' },
      { bn: 'বিশেষ চাহিদাসম্পন্ন শিশুদের আলাদা স্কুলে পাঠানো', en: 'Segregating learners with disabilities permanently' },
      { bn: 'কেবল পরীক্ষা বাতিল করা', en: 'Eliminating all learning goals' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'UDL শিক্ষার্থীকে ব্যবস্থার সাথে মানাতে বলে না, বরং শিক্ষাব্যবস্থাকেই সবার উপযোগী করে নমনীয় করে তোলে।',
      en: 'UDL proactively designs flexible learning environments so every learner can thrive.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q3',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Creating an Inclusive School' },
    question: {
      bn: '‘ডিসলেক্সিয়া’ (Dyslexia) মূলত কোন ধরনের শিক্ষণ অসুবিধা?',
      en: 'Dyslexia is primarily a specific learning difficulty affecting:',
    },
    options: [
      { bn: 'গণিতের হিসাব', en: 'Mathematical calculation' },
      { bn: 'পঠন ও বানান দক্ষতা', en: 'Reading and spelling fluency' },
      { bn: 'দৌড়ানোর গতি', en: 'Running speed' },
      { bn: 'শ্রবণশক্তি', en: 'Hearing ability' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'ডিসলেক্সিয়া পঠন ও বানানে অসুবিধা তৈরি করে (গণিতের অসুবিধাকে ডিসক্যালকুলিয়া এবং লেখার অসুবিধাকে ডিসগ্রাফিয়া বলে)।',
      en: 'Dyslexia affects reading/phonological decoding, while dyscalculia affects math and dysgraphia writing.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q4',
    semester: 4,
    subject: { bn: 'জাতীয় শিক্ষানীতি ২০২০', en: 'NEP 2020' },
    question: {
      bn: 'NEP 2020-এ বিদ্যালয় শিক্ষার নতুন কাঠামোটি কী?',
      en: 'What is the new school curricular structure introduced by NEP 2020?',
    },
    options: [
      { bn: '10 + 2 + 3', en: '10 + 2 + 3' },
      { bn: '5 + 3 + 3 + 4', en: '5 + 3 + 3 + 4' },
      { bn: '8 + 4', en: '8 + 4' },
      { bn: '4 + 4 + 4', en: '4 + 4 + 4' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'Foundational (5) + Preparatory (3) + Middle (3) + Secondary (4)—এই হলো ৫+৩+৩+৪ কাঠামো।',
      en: 'It comprises Foundational (5), Preparatory (3), Middle (3), and Secondary (4) stages.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q5',
    semester: 4,
    subject: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ', en: 'Gender, School & Society' },
    question: {
      bn: 'শ্রেণিকক্ষে ‘লিঙ্গ-নিরপেক্ষ ভাষা’ (Gender-Neutral Language) ব্যবহারের সবচেয়ে ভালো উদাহরণ কোনটি?',
      en: 'Which choice best models gender-neutral classroom practice?',
    },
    options: [
      { bn: '“ছেলেরা ভারী বেঞ্চ সরাবে, মেয়েরা বোর্ড মুছবে”', en: '“Boys lift benches, girls wipe the board”' },
      { bn: 'দলগত দায়িত্ব ও নেতৃত্বের সুযোগ সবার মধ্যে সমানভাবে আবর্তন করা', en: 'Rotating leadership, logistics, and classroom roles equally among all learners' },
      { bn: 'বিজ্ঞানের প্রশ্নে কেবল ছেলেদের ডাকা', en: 'Calling only boys for science problems' },
      { bn: 'পাঠ্যবইয়ের ছবিতে পুরনো গতানুগতিক ভূমিকা সমর্থন করা', en: 'Endorsing fixed gender stereotypes in illustrations' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'সমান সুযোগ ও দায়িত্ব আবর্তন শিক্ষার্থীদের মধ্যে লিঙ্গ বৈষম্য দূর করে সমতার চর্চা ঘটায়।',
      en: 'Equitable role rotation dismantles hidden bias and fosters genuine gender equality.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q6',
    semester: 4,
    subject: { bn: 'নির্দেশনা ও পরামর্শদান', en: 'Guidance & Counselling' },
    question: {
      bn: 'কার্ল রজার্সের মতে, ‘নন-ডাইরেকটিভ’ (Non-directive) কাউন্সেলিং-এর কেন্দ্রে কে থাকে?',
      en: 'In Carl Rogers’ Non-directive (Client-Centered) counselling, who holds the central role?',
    },
    options: [
      { bn: 'শুধুমাত্র কাউন্সেলর', en: 'The counsellor alone' },
      { bn: 'পরামর্শপ্রার্থী বা শিক্ষার্থী নিজে (Client)', en: 'The client/student themselves' },
      { bn: 'প্রধান শিক্ষকের আদেশ', en: 'The principal’s command' },
      { bn: 'লিখিত পরীক্ষার নম্বর', en: 'Written exam scores' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'সহানুভূতি, নিঃশর্ত সম্মান ও শ্রবণের মাধ্যমে পরামর্শদাতা শিক্ষার্থীকে নিজের সমাধান নিজে খুঁজে পেতে সাহায্য করেন।',
      en: 'Client-centered counselling empowers learners to discover insight through empathy and trust.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q7',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Creating an Inclusive School' },
    question: {
      bn: 'ব্রেইল (Braille) লিপি কাদের শিক্ষাদানের জন্য ব্যবহৃত হয় এবং এতে প্রতি সেলে কয়টি বিন্দু থাকে?',
      en: 'Braille is designed for visually impaired learners and uses how many raised dots per cell?',
    },
    options: [
      { bn: '৪টি বিন্দু', en: '4 dots' },
      { bn: '৬টি বিন্দু', en: '6 dots' },
      { bn: '৮টি বিন্দু', en: '8 dots' },
      { bn: '১২টি বিন্দু', en: '12 dots' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'লুই ব্রেইল উদ্ভাবিত ব্রেইল পদ্ধতিতে ২×৩ গ্রিডে ৬টি উঁচু বিন্দুর বিভিন্ন বিন্যাসে অক্ষর ও সংখ্যা তৈরি হয়।',
      en: 'Standard literary Braille arranges up to 6 raised dots in a 2×3 tactile cell.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q8',
    semester: 4,
    subject: { bn: 'পরিবেশ ও স্বাস্থ্য শিক্ষা', en: 'Environmental & Health Education' },
    question: {
      bn: '‘সাসটেইনেবল ডেভেলপমেন্ট গোল’ (SDG 4) কোন বিষয়ের সাথে সরাসরি সম্পর্কিত?',
      en: 'United Nations Sustainable Development Goal 4 (SDG 4) focuses on:',
    },
    options: [
      { bn: 'মানসম্মত ও অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Quality and Inclusive Education for All' },
      { bn: 'মহাসমুদ্র খনন', en: 'Deep-sea mining' },
      { bn: 'মহাশূন্য যাত্রা', en: 'Space tourism' },
      { bn: 'শিল্পায়ন কর', en: 'Industrial taxation' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'SDG 4 সকলের জন্য অন্তর্ভুক্তিমূলক, ন্যায়সঙ্গত ও মানসম্মত শিক্ষা এবং আজীবন শেখার সুযোগ নিশ্চিত করতে চায়।',
      en: 'SDG 4 targets inclusive, equitable quality education and lifelong learning opportunities.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q9',
    semester: 4,
    subject: { bn: 'শিক্ষা দর্শন', en: 'Philosophical Foundations' },
    question: {
      bn: 'রবীন্দ্রনাথ ঠাকুরের ‘শান্তিনিকেতন’ শিক্ষাদর্শনের অন্যতম মূল বৈশিষ্ট্য কী ছিল?',
      en: 'Which core principle guided Rabindranath Tagore’s Santiniketan educational philosophy?',
    },
    options: [
      { bn: 'প্রকৃতির সান্নিধ্যে সৃজনশীল, মুক্ত ও আনন্দময় শিক্ষা', en: 'Creative, joyful learning in harmony with nature' },
      { bn: 'কঠোর মুখস্থবিদ্যা ও চার দেওয়ালের বন্ধ ঘর', en: 'Rigid rote memorization inside closed walls' },
      { bn: 'শিল্পকলা ও সঙ্গীত নিষিদ্ধ করা', en: 'Banning art and music' },
      { bn: 'কেবলমাত্র যান্ত্রিক পরীক্ষা নেওয়া', en: 'Purely mechanical testing' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'রবীন্দ্রনাথ প্রকৃতি, শিল্প, ভাষা ও মানবিক বোধের মিলনে শিক্ষার্থীর পূর্ণাঙ্গ বিকাশ চেয়েছিলেন।',
      en: 'Tagore integrated nature, arts, freedom, and global humanism into joyful education.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q10',
    semester: 4,
    subject: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ', en: 'Gender, School & Society' },
    question: {
      bn: '‘Sex’ এবং ‘Gender’ শব্দদুটির মধ্যে সঠিক পার্থক্য কোনটি?',
      en: 'Which statement accurately distinguishes “Sex” from “Gender”?',
    },
    options: [
      { bn: 'Sex হলো জৈবিক (biological); Gender হলো সামাজিক ও সাংস্কৃতিকভাবে নির্মিত ভূমিকা', en: 'Sex is biological; Gender refers to socially constructed roles and expectations' },
      { bn: 'দুটো শব্দই সম্পূর্ণ সমার্থক', en: 'They mean the exact same thing' },
      { bn: 'Gender কেবল জৈবিক', en: 'Gender is purely biological' },
      { bn: 'Sex সমাজের তৈরি', en: 'Sex is socially invented' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'জৈবিক বৈশিষ্ট্য জন্মগত, কিন্তু লিঙ্গ-ভূমিকা ও প্রত্যাশা সমাজ, সংস্কৃতি ও সময়ের সাথে পরিবর্তিত হয়।',
      en: 'Understanding sex as biological and gender as social helps teachers challenge unfair stereotypes.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q11',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা', en: 'Creating an Inclusive School' },
    question: {
      bn: '‘IEP’-এর পূর্ণরূপ কী যা বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর জন্য তৈরি হয়?',
      en: 'What does IEP stand for in special and inclusive education?',
    },
    options: [
      { bn: 'Individualized Education Program', en: 'Individualized Education Program' },
      { bn: 'Instant Exam Paper', en: 'Instant Exam Paper' },
      { bn: 'Internal Evaluation Policy', en: 'Internal Evaluation Policy' },
      { bn: 'Indian English Project', en: 'Indian English Project' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'IEP প্রতিটি বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর শক্তি ও প্রয়োজনের ভিত্তিতে ব্যক্তিগত শেখার লক্ষ্য ও সহায়তা নির্ধারণ করে।',
      en: 'An IEP documents tailored instructional goals, accommodations, and progress monitoring.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q12',
    semester: 4,
    subject: { bn: 'নির্দেশনা ও পরামর্শদান', en: 'Guidance & Counselling' },
    question: {
      bn: 'একজন ভালো কাউন্সেলরের সবচেয়ে জরুরি নৈতিক নীতি কোনটি?',
      en: 'Which ethical safeguard is essential for every school counsellor?',
    },
    options: [
      { bn: 'শিক্ষার্থীর গোপনীয়তা (Confidentiality) রক্ষা করা', en: 'Maintaining student confidentiality (unless safety is at risk)' },
      { bn: 'ক্লাসের সবার সামনে সমস্যাটি বলা', en: 'Sharing personal problems aloud in class' },
      { bn: 'বিচারক হয়ে রাগ দেখানো', en: 'Judging and scolding the student' },
      { bn: 'সবাইকে একই পরামর্শ দেওয়া', en: 'Giving identical scripted advice to all' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'নিরাপত্তার জরুরি ঝুঁকি না থাকলে শিক্ষার্থীর ব্যক্তিগত তথ্যের গোপনীয়তা রক্ষা করাই কাউন্সেলিং-এর ভিত্তি।',
      en: 'Confidentiality builds the psychological safety required for honest student dialogue.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q13',
    semester: 4,
    subject: { bn: 'জাতীয় শিক্ষানীতি ২০২০', en: 'NEP 2020' },
    question: {
      bn: 'NEP 2020-এ ‘PARAKH’ কেন্দ্রের মূল কাজ কী?',
      en: 'Under NEP 2020, what is the primary mandate of PARAKH?',
    },
    options: [
      { bn: 'জাতীয় মূল্যায়ন মানদণ্ড, পর্যালোচনা ও দক্ষতাভিত্তিক মূল্যায়ন উন্নয়ন', en: 'Standardizing national assessment norms and holistic student evaluation' },
      { bn: 'বিদ্যালয়ের ভবন নির্মাণ', en: 'Constructing school buildings' },
      { bn: 'স্কুল বাস পরিচালনা', en: 'Operating school transport' },
      { bn: 'বই ছাপানো', en: 'Printing textbook covers' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'PARAKH (Performance Assessment, Review, and Analysis of Knowledge for Holistic Development) মুখস্থের বদলে দক্ষতা মূল্যায়নে জোর দেয়।',
      en: 'PARAKH guides shifts from rote exams toward competency-based holistic evaluation.',
    },
    difficulty: 'mastery',
  },
  // ===================== UPGRADE PACK: +12 HIGH-YIELD QUESTIONS =====================
  {
    id: 's1_q14',
    semester: 1,
    subject: { bn: 'ভারতীয় শিক্ষাদর্শন', en: 'Indian Educational Philosophy' },
    question: {
      bn: '“শিক্ষা হলো মানুষের মধ্যে অন্তর্নিহিত পূর্ণতার প্রকাশ”—এই অমর উক্তিটি কার?',
      en: '“Education is the manifestation of perfection already in man.” Who said this?',
    },
    options: [
      { bn: 'স্বামী বিবেকানন্দ', en: 'Swami Vivekananda' },
      { bn: 'মহাত্মা গান্ধী', en: 'Mahatma Gandhi' },
      { bn: 'রবীন্দ্রনাথ ঠাকুর', en: 'Rabindranath Tagore' },
      { bn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর', en: 'Ishwar Chandra Vidyasagar' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'স্বামী বিবেকানন্দ চরিত্র গঠন, আত্মবিশ্বাস ও মানুষের অন্তর্নিহিত শক্তির বিকাশকে প্রকৃত শিক্ষা বলেছেন।',
      en: 'Swami Vivekananda emphasized man-making, character-building education that draws out inner potential.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q15',
    semester: 1,
    subject: { bn: 'ভারতীয় শিক্ষাদর্শন', en: 'Basic Education' },
    question: {
      bn: 'মহাত্মা গান্ধীর ‘নঈ তালিম’ (Basic Education / Wardha Scheme 1937)-এর মূল ভিত্তি কী ছিল?',
      en: 'What was the core pillar of Mahatma Gandhi’s Nai Talim (Wardha Scheme, 1937)?',
    },
    options: [
      { bn: 'হস্তশিল্প ও কর্মের মাধ্যমে মাতৃভাষায় শিক্ষা', en: 'Craft-centered learning through the mother tongue' },
      { bn: 'শুধুমাত্র ইংরেজিতে মুখস্থ শিক্ষা', en: 'English-only rote memorization' },
      { bn: 'কেবল কম্পিউটার প্রোগ্রামিং', en: 'Computer programming only' },
      { bn: 'আবাসিক ব্যয়বহুল ফি', en: 'High tuition boarding schools' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'গান্ধীজী ৩H (Head, Heart, Hand) এর সমন্বয়ে স্বনির্ভর, হস্তশিল্পভিত্তিক শিক্ষার কথা বলেছেন।',
      en: 'Nai Talim harmoniously integrates Head, Heart, and Hand via meaningful productive work.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q16',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ', en: 'Childhood & Growing Up' },
    question: {
      bn: 'আবেগজনিত বুদ্ধিমত্তা (Emotional Intelligence) ধারণাটি জনপ্রিয় করেন কোন মনোবিজ্ঞানী?',
      en: 'Which author popularized Emotional Intelligence (EQ) globally in 1995?',
    },
    options: [
      { bn: 'ড্যানিয়েল গোলম্যান (Daniel Goleman)', en: 'Daniel Goleman' },
      { bn: 'রবার্ট গ্যাগনি', en: 'Robert Gagné' },
      { bn: 'ই. এল. থর্নডাইক', en: 'E. L. Thorndike' },
      { bn: 'জন ওয়াটসন', en: 'John B. Watson' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'আত্ম-সচেতনতা, আত্ম-নিয়ন্ত্রণ, প্রেষণা, সহানুভূতি ও সামাজিক দক্ষতা হলো EQ-এর মূল উপাদান।',
      en: 'Goleman highlighted self-awareness, self-regulation, empathy, motivation, and social skills.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q14',
    semester: 2,
    subject: { bn: 'জাতীয় পাঠ্যক্রম কাঠামো', en: 'NCF 2005' },
    question: {
      bn: 'NCF 2005-এর প্রধান নীতি কোনটি?',
      en: 'Which guiding principle is central to the National Curriculum Framework (NCF) 2005?',
    },
    options: [
      { bn: 'বিদ্যালয়ের জ্ঞানকে বাইরের বাস্তব জীবনের সাথে যুক্ত করা', en: 'Connecting knowledge to life outside the school' },
      { bn: 'কেবল পাঠ্যবই মুখস্থ করানো', en: 'Ensuring strict rote memorization of textbooks' },
      { bn: 'খেলার সময় বন্ধ করা', en: 'Removing play and arts from timetables' },
      { bn: 'পরীক্ষা আরও কঠিন করা', en: 'Increasing exam stress dramatically' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'NCF 2005 মুখস্থের বদলে বাস্তব জীবনভিত্তিক, শিশুকেন্দ্রিক ও নমনীয় মূল্যায়নের ওপর জোর দেয়।',
      en: 'NCF 2005 shifts away from rote methods toward joyful, real-life connected constructivist learning.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q15',
    semester: 2,
    subject: { bn: 'শিক্ষণ কৌশল', en: 'Teaching Strategies' },
    question: {
      bn: 'যখন একজন দক্ষ সহপাঠী অন্য সহপাঠীকে সহজ ভাষায় পড়া বুঝতে সাহায্য করে, তাকে কী বলে?',
      en: 'When a capable classmate assists another learner with understanding a task, it is called:',
    },
    options: [
      { bn: 'পিয়ার টিউটরিং (Peer Tutoring)', en: 'Peer Tutoring' },
      { bn: 'একমুখী বক্তৃতা', en: 'One-way Lecture' },
      { bn: 'শাস্তিমূলক অনুশীলন', en: 'Punitive Drill' },
      { bn: 'বিচ্ছিন্ন পাঠদান', en: 'Isolated Study' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'পিয়ার টিউটরিংয়ে শেখানো ও শেখা—দুই শিক্ষার্থীরই ধারণা আরও দৃঢ় ও আত্মবিশ্বাসপূর্ণ হয়।',
      en: 'Peer tutoring strengthens mastery and social empathy for both tutor and tutee.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q16',
    semester: 2,
    subject: { bn: 'মূল্যায়ন', en: 'Assessment for Learning' },
    question: {
      bn: '‘CCE’-এর পূর্ণরূপ কী?',
      en: 'What does CCE stand for in Indian school evaluation?',
    },
    options: [
      { bn: 'Continuous and Comprehensive Evaluation', en: 'Continuous and Comprehensive Evaluation' },
      { bn: 'Central College Exam', en: 'Central College Exam' },
      { bn: 'Classroom Discipline Code', en: 'Classroom Discipline Code' },
      { bn: 'Curriculum Control Engine', en: 'Curriculum Control Engine' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'CCE পাঠ্যগত (Scholastic) ও সহ-পাঠ্যগত (Co-scholastic) উভয় দিকের ধারাবাহিক মূল্যায়ন বোঝায়।',
      en: 'CCE evaluates both scholastic and co-scholastic growth continuously throughout the year.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q14',
    semester: 3,
    subject: { bn: 'আইসিটি ও সাইবার নিরাপত্তা', en: 'Digital Citizenship' },
    question: {
      bn: 'অনলাইনে শিক্ষার্থীদের নিরাপদ, দায়িত্বশীল ও নৈতিক আচরণ শেখানোকে কী বলে?',
      en: 'Teaching students safe, ethical, and respectful behavior online is known as:',
    },
    options: [
      { bn: 'ডিজিটাল সিটিজেনশিপ (Digital Citizenship)', en: 'Digital Citizenship' },
      { bn: 'পাইরেসি', en: 'Software Piracy' },
      { bn: 'স্প্যামিং', en: 'Spamming' },
      { bn: 'ডেটা লিক', en: 'Data Breach' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'কপিরাইট সম্মান, গোপনীয়তা রক্ষা এবং সাইবার বুলিং প্রতিরোধ ডিজিটাল সিটিজেনশিপের অংশ।',
      en: 'Digital citizenship includes privacy hygiene, citing sources, and combating cyberbullying.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q15',
    semester: 3,
    subject: { bn: 'বৈচিত্র্যময় শিক্ষণ', en: 'Differentiated Instruction' },
    question: {
      bn: 'ক্যারল অ্যান টমলিনসনের ‘Differentiated Instruction’-এ শিক্ষক কোন ৩টি বিষয় পরিবর্তন করতে পারেন?',
      en: 'In Differentiated Instruction, which elements do teachers adapt to learner needs?',
    },
    options: [
      { bn: 'বিষয়বস্তু, প্রক্রিয়া ও ফলাফল (Content, Process, Product)', en: 'Content, Process, and Product' },
      { bn: 'স্কুলের নাম, ঘণ্টা ও ইউনিফর্ম', en: 'School name, bell, and uniform' },
      { bn: 'কেবল ব্ল্যাকবোর্ডের রঙ', en: 'Chalkboard color only' },
      { bn: 'পরীক্ষার তারিখ পিছিয়ে দেওয়া', en: 'Postponing exams only' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'একই শ্রেণিতে ভিন্ন সক্ষমতার শিক্ষার্থীদের জন্য পাঠ্যবস্তু, শেখার পদ্ধতি ও মূল্যায়নের প্রকাশ নমনীয় রাখা হয়।',
      en: 'Adapting Content, Process, and Product meets diverse readiness, interest, and profiles.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's3_q16',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ও পরিসংখ্যান', en: 'Evaluation & Statistics' },
    question: {
      bn: 'যদি কোনো পরীক্ষার সর্বোচ্চ নম্বর ৯২ এবং সর্বনিম্ন নম্বর ৪২ হয়, তবে পরিসর (Range) কত?',
      en: 'If the highest score is 92 and the lowest score is 42, what is the Range?',
    },
    options: [
      { bn: '42', en: '42' },
      { bn: '50', en: '50' },
      { bn: '67', en: '67' },
      { bn: '134', en: '134' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'পরিসর (Range) = সর্বোচ্চ মান − সর্বনিম্ন মান = 92 − 42 = 50।',
      en: 'Range equals Maximum minus Minimum: 92 − 42 = 50.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q14',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক প্রযুক্তি', en: 'Assistive Technology' },
    question: {
      bn: 'দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীরা কম্পিউটার পড়ার জন্য কোন সহায়ক প্রযুক্তি (Assistive Tech) ব্যবহার করে?',
      en: 'Which assistive technology reads on-screen text aloud for visually impaired learners?',
    },
    options: [
      { bn: 'স্ক্রিন রিডার (Screen Reader, যেমন NVDA / JAWS)', en: 'Screen Reader (e.g., NVDA / JAWS)' },
      { bn: 'সাধারণ সানগ্লাস', en: 'Plain sunglasses' },
      { bn: 'স্টপওয়াচ', en: 'Stopwatch' },
      { bn: 'প্রজেক্টর স্ট্যান্ড', en: 'Projector stand' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'স্ক্রিন রিডার স্ক্রিনের লেখা কণ্ঠস্বরে পড়ে শোনায় বা রিফ্রেশেবল ব্রেইল ডিসপ্লেতে পাঠায়।',
      en: 'Screen readers convert digital text to synthesized speech or Braille output.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q15',
    semester: 4,
    subject: { bn: 'NEP 2020 মূল্যায়ন', en: 'Holistic Progress Card' },
    question: {
      bn: 'NEP 2020 অনুযায়ী নতুন ‘Holistic Progress Card (HPC)’ কেমন হবে?',
      en: 'How does NEP 2020 describe the Holistic Progress Card (HPC)?',
    },
    options: [
      { bn: '৩৬০° বহুমাত্রিক রিপোর্ট—স্ব-মূল্যায়ন, সহপাঠী ও শিক্ষকের মতামতসহ', en: '360° multidimensional card with self, peer, parent, and teacher input' },
      { bn: 'কেবল একটি চূড়ান্ত পরীক্ষার নম্বরপত্র', en: 'A single final exam mark sheet only' },
      { bn: 'হাজিরা ছাড়া আর কিছু নেই', en: 'Attendance count only' },
      { bn: 'রোল নম্বর গোপন কার্ড', en: 'Anonymous score slip' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'HPC শিক্ষার্থীর জ্ঞানীয়, সামাজিক, আবেগজনিত ও সৃজনশীল বিকাশের সামগ্রিক ছবি তুলে ধরে।',
      en: 'The HPC captures cognitive, affective, psychomotor, and socio-emotional growth.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q16',
    semester: 4,
    subject: { bn: 'পরিবেশ শিক্ষা', en: 'Eco-Pedagogy' },
    question: {
      bn: 'বিদ্যালয়ে ‘৩R’ পরিবেশগত নীতি বলতে কী বোঝায়?',
      en: 'In school eco-education, what do the 3Rs stand for?',
    },
    options: [
      { bn: 'Reduce, Reuse, Recycle', en: 'Reduce, Reuse, Recycle' },
      { bn: 'Read, Run, Rest', en: 'Read, Run, Rest' },
      { bn: 'Repeat, Rank, Report', en: 'Repeat, Rank, Report' },
      { bn: 'Repair, Replace, Reject', en: 'Repair, Replace, Reject' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'ব্যবহার কমানো (Reduce), পুনর্ব্যবহার (Reuse) ও পুনর্নবীকরণ (Recycle)—টেকসই ক্যাম্পাসের মূল সূত্র।',
      en: 'Reduce, Reuse, and Recycle build lasting environmental stewardship in learners.',
    },
    difficulty: 'core',
  },
];

let liveQuestionOverrides: Map<string, QuestionDef> = new Map();
let hiddenQuestionIds: Set<string> = new Set();

export function setLiveQuestionOverrides(
  overrides: QuestionDef[],
  hiddenIds: string[]
): void {
  liveQuestionOverrides = new Map(overrides.map((q) => [q.id, q]));
  hiddenQuestionIds = new Set(hiddenIds);
}

export function getMergedQuestionBank(includeHidden = false): QuestionDef[] {
  const merged = new Map<string, QuestionDef>();
  for (const q of QUESTION_BANK) {
    merged.set(q.id, q);
  }
  for (const [id, q] of liveQuestionOverrides.entries()) {
    merged.set(id, q);
  }
  const list = Array.from(merged.values());
  return includeHidden ? list : list.filter((q) => !hiddenQuestionIds.has(q.id));
}

export function getQuestionById(id: string): QuestionDef | undefined {
  return liveQuestionOverrides.get(id) ?? QUESTION_BANK.find((q) => q.id === id);
}

export function getQuestionsBySemester(sem: Semester): QuestionDef[] {
  return getMergedQuestionBank(false).filter((q) => q.semester === sem);
}

export function getPracticeQuestionSet(semester?: Semester, count = 6): string[] {
  const pool = semester ? getQuestionsBySemester(semester) : getMergedQuestionBank(false);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((q) => q.id);
}
