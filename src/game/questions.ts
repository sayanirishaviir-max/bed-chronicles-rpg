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
  // ===================== EXPANDED WBUTTEPA B.Ed. BANK (+32 QUESTIONS) =====================
  // --- SEMESTER 1 EXPANSION (s1_q17 .. s1_q24) ---
  {
    id: 's1_q17',
    semester: 1,
    subject: { bn: 'বি.এড. কোর্স কাঠামো', en: 'B.Ed. Course Structure' },
    question: {
      bn: 'WBUTTEPA-এর ২ বছরের বি.এড. কোর্সে মোট নম্বর এবং মোট ক্রেডিট কত?',
      en: 'What are the total marks and total credits in the 2-year WBUTTEPA B.Ed. programme?',
    },
    options: [
      { bn: '১০০০ নম্বর ও ৪০ ক্রেডিট', en: '1000 Marks & 40 Credits' },
      { bn: '১৫০০ নম্বর ও ৬০ ক্রেডিট', en: '1500 Marks & 60 Credits' },
      { bn: '২০০০ নম্বর ও ৮০ ক্রেডিট', en: '2000 Marks & 80 Credits' },
      { bn: '২৪০০ নম্বর ও ৯৬ ক্রেডিট', en: '2400 Marks & 96 Credits' },
    ],
    correctIndex: 2,
    explanation: {
      bn: '৪টি সেমিস্টারে প্রতিটিতে ৫০০ নম্বর ও ২০ ক্রেডিট করে মোট ২০০০ নম্বর এবং ৮০ ক্রেডিট নিয়ে সম্পূর্ণ বি.এড. কোর্স গঠিত।',
      en: 'Across 4 semesters (500 marks & 20 credits each), the complete B.Ed. programme totals 2000 marks and 80 credits.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q18',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ (1.1.1)', en: 'Childhood & Growing Up (1.1.1)' },
    question: {
      bn: 'এরিকসনের মনোসামাজিক বিকাশের তত্ত্বে কৈশোরকালে (১২–১৮ বছর) কোন দ্বন্দ্বটি প্রধান?',
      en: 'In Erikson’s psychosocial stages, which crisis dominates adolescence (12–18 yrs)?',
    },
    options: [
      { bn: 'বিশ্বাস বনাম অবিশ্বাস (Trust vs. Mistrust)', en: 'Trust vs. Mistrust' },
      { bn: 'পরিচিতি বনাম ভূমিকা-বিভ্রান্তি (Identity vs. Role Confusion)', en: 'Identity vs. Role Confusion' },
      { bn: 'উদ্যম বনাম হীনম্মন্যতা (Industry vs. Inferiority)', en: 'Industry vs. Inferiority' },
      { bn: 'ঘনিষ্ঠতা বনাম বিচ্ছিন্নতা (Intimacy vs. Isolation)', en: 'Intimacy vs. Isolation' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'কৈশোরকালে শিক্ষার্থী নিজের পরিচয়, মূল্যবোধ ও ভবিষ্যৎ লক্ষ্য খুঁজতে থাকে—শিক্ষকের সহানুভূতিশীল নির্দেশনা এখানে অপরিহার্য।',
      en: 'Adolescents explore personal identity, values, and career direction, making supportive teacher guidance vital.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q19',
    semester: 1,
    subject: { bn: 'সমকালীন ভারত ও শিক্ষা (1.1.2)', en: 'Contemporary India & Ed. (1.1.2)' },
    question: {
      bn: 'ভারতের সংবিধানের কোন অনুচ্ছেদে ৬–১৪ বছর বয়সি শিশুদের বিনামূল্যে ও বাধ্যতামূলক শিক্ষার অধিকার স্বীকৃত?',
      en: 'Which Article of the Indian Constitution guarantees free and compulsory education for children aged 6–14?',
    },
    options: [
      { bn: 'অনুচ্ছেদ ১৫ (Article 15)', en: 'Article 15' },
      { bn: 'অনুচ্ছেদ ২১A (Article 21A)', en: 'Article 21A' },
      { bn: 'অনুচ্ছেদ ৪৫ (Article 45)', en: 'Article 45' },
      { bn: 'অনুচ্ছেদ ৫১A (Article 51A)', en: 'Article 51A' },
    ],
    correctIndex: 1,
    explanation: {
      bn: '৮৬তম সংশোধনীর (২০০২) মাধ্যমে অনুচ্ছেদ ২১A যুক্ত হয় এবং তার ভিত্তিতেই RTE আইন ২০০৯ চালু হয়।',
      en: 'Added by the 86th Amendment (2002), Article 21A forms the constitutional foundation of the RTE Act 2009.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q20',
    semester: 1,
    subject: { bn: 'সমকালীন ভারত ও শিক্ষা (1.1.2)', en: 'Contemporary India & Ed. (1.1.2)' },
    question: {
      bn: 'NEP 2020-তে পূর্বের ১০+২ কাঠামোর পরিবর্তে কোন নতুন বিদ্যালয় কাঠামোর প্রস্তাব করা হয়েছে?',
      en: 'Which new curricular school structure does NEP 2020 propose in place of 10+2?',
    },
    options: [
      { bn: '৬+৩+৩+৪', en: '6+3+3+4' },
      { bn: '৫+৩+৩+৪', en: '5+3+3+4' },
      { bn: '৪+৪+৪+৪', en: '4+4+4+4' },
      { bn: '৫+৪+৩+৩', en: '5+4+3+3' },
    ],
    correctIndex: 1,
    explanation: {
      bn: '৫ (Foundational) + ৩ (Preparatory) + ৩ (Middle) + ৪ (Secondary)—শিশুর বয়সভিত্তিক বিকাশ অনুযায়ী এই কাঠামো সাজানো।',
      en: '5 (Foundational) + 3 (Preparatory) + 3 (Middle) + 4 (Secondary) aligns schooling with developmental stages.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q21',
    semester: 1,
    subject: { bn: 'ভাষা ও পাঠ্যক্রম (1.1.4)', en: 'Language Across Curriculum (1.1.4)' },
    question: {
      bn: 'পাঠ্যক্রমের সর্বত্র ভাষা (LAC) ধারণায় কোন বক্তব্যটি সবচেয়ে সঠিক?',
      en: 'Which statement best captures the idea of Language Across the Curriculum (LAC)?',
    },
    options: [
      { bn: 'ভাষা কেবল বাংলা ও ইংরেজি শিক্ষকের দায়িত্ব', en: 'Language is solely the responsibility of language teachers' },
      { bn: 'গণিত, বিজ্ঞান ও ইতিহাসসহ প্রতিটি বিষয়ের শিক্ষকই ভাষা বিকাশে ভূমিকা রাখেন', en: 'Every subject teacher supports reading, speaking, and writing skills' },
      { bn: 'মাতৃভাষায় ব্যাখ্যা দেওয়া সম্পূর্ণ নিষিদ্ধ', en: 'Using the mother tongue is completely prohibited' },
      { bn: 'শুধু বানান মুখস্থ করানোই ভাষার মূল লক্ষ্য', en: 'Rote spelling drills are the sole goal of language' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রতিটি বিষয়ের ধারণা বোঝা ও প্রকাশ করার জন্য ভাষা অপরিহার্য; তাই সব শিক্ষকেরই ভাষা-সংবেদনশীল হওয়া উচিত।',
      en: 'Language mediates thinking in every discipline, so all teachers share responsibility for learner communication.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q22',
    semester: 1,
    subject: { bn: 'পাঠ্যক্রম ও জ্ঞান (1.1.5)', en: 'Disciplines & Subjects (1.1.5)' },
    question: {
      bn: 'বিজ্ঞান ও সামাজিক বিজ্ঞানের বিষয়গুলোকে বাস্তব সমস্যার সাথে যুক্ত করে পড়ানোকে কী বলে?',
      en: 'Teaching science and social studies connected around real-life themes is called what?',
    },
    options: [
      { bn: 'বিচ্ছিন্ন শিক্ষণ (Isolated Teaching)', en: 'Isolated Teaching' },
      { bn: 'আন্তঃবিভাগীয় / সমন্বিত দৃষ্টিভঙ্গি (Interdisciplinary Approach)', en: 'Interdisciplinary Approach' },
      { bn: 'যান্ত্রিক অনুশীলন (Mechanical Drill)', en: 'Mechanical Drill' },
      { bn: 'একমুখী বক্তৃতা (One-way Lecture)', en: 'One-way Lecture' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'বাস্তব সমস্যা (যেমন ডেঙ্গু বা জলবায়ু পরিবর্তন) বোঝাতে একাধিক বিষয়ের সমন্বয় জ্ঞানকে গভীর ও প্রাসঙ্গিক করে তোলে।',
      en: 'Integrating multiple disciplines around authentic issues deepens understanding and transfer of learning.',
    },
    difficulty: 'applied',
  },
  {
    id: 's1_q23',
    semester: 1,
    subject: { bn: 'পঠন ও প্রতিফলন (1.1 EPC1)', en: 'Reading & Reflecting (1.1 EPC1)' },
    question: {
      bn: '‘Skimming’ এবং ‘Scanning’ পঠন কৌশলের মধ্যে মূল পার্থক্য কী?',
      en: 'What is the key difference between Skimming and Scanning reading strategies?',
    },
    options: [
      { bn: 'Skimming হলো মূল ভাব বোঝার জন্য দ্রুত পড়া, Scanning হলো নির্দিষ্ট তথ্য খুঁজে বের করা', en: 'Skimming grasps the overall gist; Scanning locates specific details' },
      { bn: 'দুটোই শুধু জোরে পড়ার নিয়ম', en: 'Both mean reading aloud strictly' },
      { bn: 'Skimming কেবল কবিতায় ব্যবহৃত হয়', en: 'Skimming applies only to poetry' },
      { bn: 'Scanning মানে বই না দেখে মুখস্থ বলা', en: 'Scanning means reciting without the book' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'নোট তৈরি ও পরীক্ষার প্রস্তুতিতে দ্রুত সারাংশ বুঝতে Skimming এবং তারিখ/নাম/সূত্র খুঁজতে Scanning দারুণ কার্যকর।',
      en: 'Skimming quickly surveys main ideas, while Scanning hunts for targeted facts like dates, names, or formulas.',
    },
    difficulty: 'core',
  },
  {
    id: 's1_q24',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ (1.1.1)', en: 'Childhood & Growing Up (1.1.1)' },
    question: {
      bn: 'হাওয়ার্ড গার্ডনারের বহু-বুদ্ধিমত্তা (Multiple Intelligences) তত্ত্ব শিক্ষকের জন্য কী বার্তা দেয়?',
      en: 'What practical message does Howard Gardner’s Multiple Intelligences theory give teachers?',
    },
    options: [
      { bn: 'সবাইকে কেবল গণিত পরীক্ষায় যাচাই করা উচিত', en: 'Judge every learner purely via maths tests' },
      { bn: 'শিক্ষার্থীদের নানা ধরনের দক্ষতা (সংগীত, ছবি, গতি, ভাষা, যুক্তি) অনুযায়ী বৈচিত্র্যময় পাঠদান জরুরি', en: 'Use varied activities honoring linguistic, visual, musical, logical & kinesthetic strengths' },
      { bn: 'বুদ্ধিমত্তা জন্মের পর আর বদলায় না', en: 'Intelligence can never be nurtured after birth' },
      { bn: 'শ্রেণিকক্ষে ছবি আঁকা সময় নষ্ট', en: 'Drawing wastes valuable classroom time' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'প্রতিটি শিশুর ভিন্ন ভিন্ন বুদ্ধিমত্তা থাকে—বহুমুখী TLM ও কার্যকলাপ ব্যবহার করলে সবাই সাফল্য পায়।',
      en: 'Diverse instructional strategies let learners showcase and build their unique intelligence profiles.',
    },
    difficulty: 'applied',
  },
  // --- SEMESTER 2 EXPANSION (s2_q17 .. s2_q24) ---
  {
    id: 's2_q17',
    semester: 2,
    subject: { bn: 'শিক্ষণ ও শিখন (1.2.3)', en: 'Learning & Teaching (1.2.3)' },
    question: {
      bn: 'নির্মিতিবাদের (Constructivism) ‘5E’ শিখন মডেলে ৫টি ধাপ কী কী?',
      en: 'What are the five stages of the Constructivist 5E instructional model?',
    },
    options: [
      { bn: 'Engage, Explore, Explain, Elaborate, Evaluate', en: 'Engage, Explore, Explain, Elaborate, Evaluate' },
      { bn: 'Enter, Edit, Erase, Execute, Exit', en: 'Enter, Edit, Erase, Execute, Exit' },
      { bn: 'Listen, Learn, Memorize, Repeat, Test', en: 'Listen, Learn, Memorize, Repeat, Test' },
      { bn: 'Read, Write, Copy, Paste, Print', en: 'Read, Write, Copy, Paste, Print' },
    ],
    correctIndex: 0,
    explanation: {
      bn: '5E মডেল বি.এড.-এর লার্নিং ডিজাইন (LD) তৈরিতে সবচেয়ে বেশি ব্যবহৃত হয়—এটি শিক্ষার্থীকে সক্রিয়ভাবে জ্ঞান গড়তে সাহায্য করে।',
      en: 'Widely used in B.Ed. Learning Designs, 5E puts learners actively at the center of discovery and reflection.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q18',
    semester: 2,
    subject: { bn: 'শিক্ষণ ও শিখন (1.2.3)', en: 'Learning & Teaching (1.2.3)' },
    question: {
      bn: 'সংশোধিত ব্লুম’স ট্যাক্সোনমি (Revised Bloom’s Taxonomy) অনুযায়ী সর্বোচ্চ প্রজ্ঞামূলক স্তর কোনটি?',
      en: 'In Revised Bloom’s Taxonomy, which is the highest cognitive level?',
    },
    options: [
      { bn: 'স্মরণ করা (Remembering)', en: 'Remembering' },
      { bn: 'অনুধাবন করা (Understanding)', en: 'Understanding' },
      { bn: 'বিশ্লেষণ করা (Analyzing)', en: 'Analyzing' },
      { bn: 'সৃষ্টি করা (Creating)', en: 'Creating' },
    ],
    correctIndex: 3,
    explanation: {
      bn: 'ক্রমটি হলো: Remember → Understand → Apply → Analyze → Evaluate → Create।',
      en: 'Anderson & Krathwohl’s order culminates in Creating new designs, hypotheses, or solutions.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q19',
    semester: 2,
    subject: { bn: 'জ্ঞান ও পাঠ্যক্রম (1.2.8A)', en: 'Knowledge & Curriculum (1.2.8A)' },
    question: {
      bn: '‘লুক্কায়িত পাঠ্যক্রম’ (Hidden Curriculum) বলতে কী বোঝায়?',
      en: 'What is meant by the “Hidden Curriculum” in a school?',
    },
    options: [
      { bn: 'গোপনে রাখা পরীক্ষার প্রশ্নপত্র', en: 'Secret exam question papers' },
      { bn: 'বিদ্যালয়ের পরিবেশ, নিয়মকানুন ও শিক্ষকের আচরণ থেকে শিক্ষার্থীরা অলিখিতভাবে যা শেখে', en: 'Unwritten values, norms, and attitudes absorbed from school culture and teacher modeling' },
      { bn: 'পাঠ্যবইয়ের শেষ অধ্যায়', en: 'The final chapter of a textbook' },
      { bn: 'শুধুমাত্র কম্পিউটার ক্লাস', en: 'Computer lab classes only' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'সময়ানুবর্তিতা, সম্মান, সহমর্মিতা ও লিঙ্গ-সমতার মতো মূল্যবোধ শিক্ষার্থীরা মূলত বিদ্যালয়ের দৈনন্দিন সংস্কৃতি থেকেই শেখে।',
      en: 'Respect, punctuality, fairness, and empathy are quietly modeled through everyday campus culture.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q20',
    semester: 2,
    subject: { bn: 'মূল্যায়ন (1.2.9)', en: 'Assessment for Learning (1.2.9)' },
    question: {
      bn: 'শিক্ষার্থীর প্রকল্প বা মৌখিক উপস্থাপনা নিরপেক্ষভাবে মূল্যায়নের জন্য কোনটি সবচেয়ে কার্যকর?',
      en: 'Which tool ensures transparent and unbiased evaluation of student projects or presentations?',
    },
    options: [
      { bn: 'শিক্ষকের ব্যক্তিগত অনুমান', en: 'Personal guesswork' },
      { bn: 'মূল্যায়ন রুব্রিক (Assessment Rubric)', en: 'Assessment Rubric' },
      { bn: 'কেবল হাতের লেখার সৌন্দর্য', en: 'Handwriting neatness only' },
      { bn: 'রোল নম্বরের ক্রম', en: 'Roll number order' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'রুব্রিকে প্রতিটি মানদণ্ড ও নম্বরের স্পষ্ট বর্ণনা থাকে, ফলে শিক্ষার্থী জানে কোথায় উন্নতি করতে হবে।',
      en: 'Rubrics spell out clear performance criteria and levels so feedback is fair and actionable.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q21',
    semester: 2,
    subject: { bn: 'মূল্যায়ন (1.2.9)', en: 'Assessment for Learning (1.2.9)' },
    question: {
      bn: '‘Diagnostic Test’ (নির্ণায়ক অভীক্ষা) কখন নেওয়া হয়?',
      en: 'When is a Diagnostic Test primarily administered?',
    },
    options: [
      { bn: 'শিক্ষার্থীর শিখন-অক্ষমতা বা দুর্বলতার নির্দিষ্ট কারণ চিহ্নিত করতে', en: 'To pinpoint the exact causes of specific learning gaps or difficulties' },
      { bn: 'বছরের শেষে পদোন্নতি সার্টিফিকেট দিতে', en: 'Solely to issue annual promotion certificates' },
      { bn: 'শিক্ষার্থীদের শাস্তি দিতে', en: 'To penalize low scorers' },
      { bn: 'শুধুমাত্র ভর্তি পরীক্ষার সময়', en: 'Only during admission' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'নির্ণায়ক অভীক্ষার পরই শিক্ষক প্রয়োজনীয় সংশোধনমূলক পাঠদান (Remedial Teaching) পরিকল্পনা করেন।',
      en: 'Diagnostic findings directly guide targeted remedial teaching before summative exams.',
    },
    difficulty: 'applied',
  },
  {
    id: 's2_q22',
    semester: 2,
    subject: { bn: 'মাইক্রো-টিচিং (1.2.7A)', en: 'Micro-Teaching (1.2.7A)' },
    question: {
      bn: 'মাইক্রো-টিচিং চক্রে সাধারণত মোট সময় কত মিনিট (NCERT আদর্শ অনুযায়ী)?',
      en: 'According to the NCERT standard, how long is one complete micro-teaching cycle?',
    },
    options: [
      { bn: '১০ মিনিট', en: '10 minutes' },
      { bn: '২৫ মিনিট', en: '25 minutes' },
      { bn: '৩৬ মিনিট', en: '36 minutes' },
      { bn: '৬০ মিনিট', en: '60 minutes' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'Teach (6m) + Feedback (6m) + Re-plan (12m) + Re-teach (6m) + Re-feedback (6m) = মোট ৩৬ মিনিট।',
      en: 'Teach (6) + Feedback (6) + Re-plan (12) + Re-teach (6) + Re-feedback (6) equals 36 minutes.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's2_q23',
    semester: 2,
    subject: { bn: 'নাট্য ও চারুকলা (1.2 EPC2)', en: 'Drama & Art in Ed. (1.2 EPC2)' },
    question: {
      bn: 'কঠিন ঐতিহাসিক বা সামাজিক ধারণা সহজ করতে EPC2-এর কোন কৌশলটি সবচেয়ে জীবন্ত?',
      en: 'Which EPC2 technique brings abstract history or social issues most vividly to life?',
    },
    options: [
      { bn: 'রোল-প্লে ও পথনাটিকা (Role-play & Street Theatre)', en: 'Role-play & Street Theatre' },
      { bn: 'নীরবে বোর্ড থেকে টুকে নেওয়া', en: 'Silently copying from the blackboard' },
      { bn: 'শুধু নোটের পাতা ফটোকপি করা', en: 'Photocopying dense lecture sheets' },
      { bn: 'উচ্চস্বরে নামতা পড়া', en: 'Chanting multiplication tables' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'রোল-প্লে ও নাট্যকলার মাধ্যমে শিক্ষার্থীরা আবেগ, সহানুভূতি ও সমালোচনামূলক চিন্তার সাথে বিষয়টি মনে রাখে।',
      en: 'Role-play builds empathy, voice confidence, and deep retention across school subjects.',
    },
    difficulty: 'core',
  },
  {
    id: 's2_q24',
    semester: 2,
    subject: { bn: 'শিক্ষণ ও শিখন (1.2.3)', en: 'Learning & Teaching (1.2.3)' },
    question: {
      bn: 'অভ্যন্তরীণ প্রেষণার (Intrinsic Motivation) সেরা উদাহরণ কোনটি?',
      en: 'Which is the best example of Intrinsic Motivation in a student?',
    },
    options: [
      { bn: 'চকলেট বা টাকা পাওয়ার আশায় পড়া', en: 'Studying solely to win cash or candy' },
      { bn: 'বকুনির ভয়ে বাড়ির কাজ করা', en: 'Finishing homework purely to avoid scolding' },
      { bn: 'জানার আনন্দ ও কৌতূহল থেকে নতুন বই পড়া', en: 'Reading a new book purely out of curiosity and joy of learning' },
      { bn: 'অন্যের সাথে প্রতিযোগিতায় ঈর্ষান্বিত হয়ে পড়া', en: 'Studying out of jealousy toward peers' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'অভ্যন্তরীণ প্রেষণা দীর্ঘস্থায়ী শিখন ও সৃজনশীলতা গড়ে তোলে; শিক্ষকের কাজ হলো কৌতূহল জাগিয়ে তোলা।',
      en: 'Intrinsic motivation sustains lifelong learning far longer than external rewards or fear.',
    },
    difficulty: 'core',
  },
  // --- SEMESTER 3 EXPANSION (s3_q17 .. s3_q24) ---
  {
    id: 's3_q17',
    semester: 3,
    subject: { bn: 'স্কুল ইন্টার্নশিপ (1.3.7B)', en: 'School Internship (1.3.7B)' },
    question: {
      bn: 'WBUTTEPA বি.এড. পাঠ্যক্রমে মোট কতটি লার্নিং ডিজাইন (Learning Design) তৈরি করতে হয়?',
      en: 'How many Learning Designs (LDs) are trainees required to prepare in the B.Ed. Internship?',
    },
    options: [
      { bn: '২০টি', en: '20' },
      { bn: '৪০টি', en: '40' },
      { bn: '৬০টি', en: '60' },
      { bn: '১০০টি', en: '100' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'তৃতীয় সেমিস্টারের ১৬ সপ্তাহের স্কুল ইন্টার্নশিপে ৬০টি বাস্তব লার্নিং ডিজাইন (LD) প্রণয়ন ও শ্রেণিকক্ষে প্রয়োগ করা হয়।',
      en: 'During the 16-week Semester 3 school internship, trainees design and deliver 60 Learning Designs.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q18',
    semester: 3,
    subject: { bn: 'লার্নিং ডিজাইন (1.3.7B)', en: 'Learning Design (1.3.7B)' },
    question: {
      bn: 'একটি আদর্শ লার্নিং ডিজাইনের ‘Post-Delivery Reflection’ (পুনর্বিবেচনা) অংশে কী লেখা হয়?',
      en: 'What does a teacher record in the “Post-Delivery Reflection” section of a Learning Design?',
    },
    options: [
      { bn: 'স্কুলের ছুটির তালিকা', en: 'The school holiday list' },
      { bn: 'কোন পদ্ধতিটি ভালো কাজ করেছে এবং কোন জায়গায় সংশোধন দরকার তার আত্মসমালোচনামূলক নোট', en: 'Honest self-reflection on what worked well and what needs improvement next class' },
      { bn: 'শিক্ষার্থীদের বাড়ির ঠিকানা', en: 'Students’ home addresses' },
      { bn: 'পাঠ্যবইয়ের দাম', en: 'Price of the textbook' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'একজন ‘Reflective Practitioner’ হতে গেলে প্রতিটি ক্লাসের পর নিজের পাঠদানের শক্তি ও দুর্বলতা পর্যালোচনা করা আবশ্যক।',
      en: 'Reflecting on each delivered lesson transforms trainees into adaptive, self-improving educators.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q19',
    semester: 3,
    subject: { bn: 'শিক্ষাগত গবেষণা (1.3.7B)', en: 'Action Research (1.3.7B)' },
    question: {
      bn: 'শ্রেণিকক্ষের তাৎক্ষণিক সমস্যা (যেমন ক্রমাগত অনুপস্থিতি বা বানান ভুল) সমাধানে কোন গবেষণা করা হয়?',
      en: 'Which research method helps a teacher solve an immediate classroom problem systematically?',
    },
    options: [
      { bn: 'ঐতিহাসিক গবেষণা (Historical Research)', en: 'Historical Research' },
      { bn: 'কর্মমূলক গবেষণা (Action Research)', en: 'Action Research' },
      { bn: 'মহাকাশ গবেষণা (Space Research)', en: 'Space Research' },
      { bn: 'বাজার জরিপ (Market Survey)', en: 'Market Survey' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'Action Research-এর চক্র হলো: Plan → Act → Observe → Reflect।',
      en: 'Action Research follows the iterative cycle: Plan → Act → Observe → Reflect.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q20',
    semester: 3,
    subject: { bn: 'পেডাগজি অনুশীলন (1.3.7B)', en: 'Pedagogy Practice (1.3.7B)' },
    question: {
      bn: '‘Achievement Test’ (পারদর্শিতার অভীক্ষা) তৈরির সময় ‘Blue Print’ কেন বানানো হয়?',
      en: 'Why do teachers prepare a Blueprint before setting an Achievement Test?',
    },
    options: [
      { bn: 'প্রশ্নপত্র রঙিন করে ছাপাতে', en: 'To print the question paper in color' },
      { bn: 'অধ্যায়, শিখন-উদ্দেশ্য (Bloom) ও প্রশ্নের ধরন অনুযায়ী নম্বরের সুষম বণ্টন নিশ্চিত করতে', en: 'To ensure balanced weightage across units, cognitive objectives, and question types' },
      { bn: 'কেবল কঠিন প্রশ্ন বেছে নিতে', en: 'To pick only tricky questions' },
      { bn: 'পরীক্ষার সময় কমাতে', en: 'To shorten exam duration' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'ব্লু-প্রিন্ট পরীক্ষার বৈধতা (Content Validity) নিশ্চিত করে এবং ন্যায্য প্রশ্নপত্র গঠনে সাহায্য করে।',
      en: 'A blueprint guarantees content validity and fair balance across knowledge, understanding, and application.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's3_q21',
    semester: 3,
    subject: { bn: 'শ্রেণিকক্ষ ব্যবস্থাপনা', en: 'Classroom Management' },
    question: {
      bn: 'ব্ল্যাকবোর্ড ব্যবহারের সঠিক নিয়ম (Blackboard Skill) কোনটি?',
      en: 'Which practice reflects proper Blackboard Writing Skill?',
    },
    options: [
      { bn: 'পিছনের শিক্ষার্থীর দিকে পিঠ ফিরিয়ে কথা বলতে থাকা', en: 'Speaking continuously while facing the board' },
      { bn: 'পরিষ্কার বড় অক্ষরে, সোজা লাইনে, পর্যাপ্ত ফাঁকা রেখে এবং প্রায় ৪৫° কোণে দাঁড়িয়ে লেখা', en: 'Writing legibly in straight lines with spacing while standing at roughly 45° angle' },
      { bn: 'বোর্ড না মুছেই পুরোনো লেখার ওপর লেখা', en: 'Overwriting directly over old chalk notes' },
      { bn: 'একবারে পুরো বোর্ড ছোট লেখায় ভরে ফেলা', en: 'Cramming tiny text across the entire board' },
    ],
    correctIndex: 1,
    explanation: {
      bn: '৪৫° কোণে দাঁড়িয়ে লিখলে শিক্ষক শ্রেণিকক্ষে দৃষ্টি-সংযোগ (Eye Contact) ও শৃঙ্খলা বজায় রাখতে পারেন।',
      en: 'Standing slightly sideways keeps eye contact with learners and ensures the text remains clearly visible.',
    },
    difficulty: 'core',
  },
  {
    id: 's3_q22',
    semester: 3,
    subject: { bn: 'স্কুল ইন্টার্নশিপ (1.3.7B)', en: 'School Internship (1.3.7B)' },
    question: {
      bn: 'ইন্টার্নশিপ চলাকালীন ‘Achievement Test’, ‘Community Outreach’ ও ‘Co-curricular Activities’ কেন রাখা হয়েছে?',
      en: 'Why does the B.Ed. internship include community outreach and co-curricular organization?',
    },
    options: [
      { bn: 'শুধুমাত্র ফাইল ভারী করতে', en: 'Just to thicken the practicum file' },
      { bn: 'শিক্ষার্থী-শিক্ষকের নেতৃত্ব, সামাজিক দায়বদ্ধতা ও সামগ্রিক বিদ্যালয়-পরিচালনা দক্ষতা গড়ে তুলতে', en: 'To build holistic leadership, social responsibility, and real school-management readiness' },
      { bn: 'পাঠদান এড়িয়ে যেতে', en: 'To skip classroom teaching' },
      { bn: 'কলেজে ছুটির দিন বাড়াতে', en: 'To add extra holidays' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'একজন শিক্ষক শুধু শ্রেণিকক্ষের নন, সমগ্র বিদ্যালয় ও সমাজের পথপ্রদর্শক।',
      en: 'Modern teachers serve both as classroom facilitators and constructive community leaders.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q23',
    semester: 3,
    subject: { bn: 'প্রশ্নকরণ দক্ষতা', en: 'Questioning Skill' },
    question: {
      bn: 'শ্রেণিকক্ষে ‘Probing Questions’ (অনুসন্ধানমূলক প্রশ্ন) কখন ব্যবহার করা হয়?',
      en: 'When does a teacher use “Probing Questions” in class?',
    },
    options: [
      { bn: 'ছাত্রের অসম্পূর্ণ বা ভুল উত্তরের পর তাকে ধাপে ধাপে সঠিক চিন্তার দিকে এগিয়ে নিতে', en: 'To prompt learners step by step toward deeper thinking after partial or vague answers' },
      { bn: 'শুধু হাজিরা ডাকার সময়', en: 'Only during roll call' },
      { bn: 'ক্লাস শেষ হওয়ার পর', en: 'Only after dismissal' },
      { bn: 'যখন ছাত্র উত্তর দিতে চাইছে না তখন চুপ করিয়ে দিতে', en: 'To silence shy learners' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'Prompting, Seeking further info, ও Refocusing হলো অনুসন্ধানমূলক প্রশ্নের কার্যকর কৌশল।',
      en: 'Prompting, refocusing, and asking “why?” cultivate deeper analytical reasoning.',
    },
    difficulty: 'applied',
  },
  {
    id: 's3_q24',
    semester: 3,
    subject: { bn: 'ইন্টার্নশিপ ও স্বাস্থ্য', en: 'School Health & Outreach' },
    question: {
      bn: 'বর্ষাকালে বিদ্যালয় ও পাশের গ্রামে ডেঙ্গু প্রতিরোধে সবচেয়ে জরুরি বার্তা কী?',
      en: 'During monsoon, what is the single most effective school-community message against dengue?',
    },
    options: [
      { bn: 'সপ্তাহে একদিন জমে থাকা পরিষ্কার জল ফেলে দেওয়া ও দিনে-রাতে মশারি ব্যবহার করা', en: 'Empty stagnant clean water weekly and use mosquito nets day & night' },
      { bn: 'জ্বর হলেই নিজে থেকে অ্যাসপিরিন খাওয়া', en: 'Take aspirin immediately without consulting a doctor' },
      { bn: 'জানালা-দরজা সারাদিন পুরো বন্ধ রাখা', en: 'Keep all windows sealed forever' },
      { bn: 'কেবল শীতকালে সচেতন থাকা', en: 'Practice prevention only in winter' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'এডিস মশা পরিষ্কার জমে থাকা জলে জন্মায় এবং দিনে কামড়ায়—তাই পাত্র পরিষ্কার রাখা ও মশারি ব্যবহারই প্রধান প্রতিরোধ।',
      en: 'Aedes mosquitoes breed in clean stagnant water and bite by day, making source reduction crucial.',
    },
    difficulty: 'core',
  },
  // --- SEMESTER 4 EXPANSION (s4_q17 .. s4_q24) ---
  {
    id: 's4_q17',
    semester: 4,
    subject: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ (1.4.6)', en: 'Gender, School & Society (1.4.6)' },
    question: {
      bn: '‘Gender’ (লিঙ্গ-ভূমিকা) এবং ‘Sex’ (জৈবিক লিঙ্গ)-এর মধ্যে মূল পার্থক্য কী?',
      en: 'What distinguishes “Gender” from biological “Sex”?',
    },
    options: [
      { bn: 'Sex হলো জৈবিক, আর Gender হলো সমাজ ও সংস্কৃতি-নির্মিত ভূমিকা', en: 'Sex is biological, whereas Gender is socially and culturally constructed' },
      { bn: 'দুটো শব্দ সম্পূর্ণ এক', en: 'Both terms mean the exact same thing' },
      { bn: 'Gender কেবল বিজ্ঞানের বিষয়', en: 'Gender is purely a biology term' },
      { bn: 'Sex সমাজের নিয়মে বদলায়', en: 'Sex changes based on fashion' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'শ্রেণিকক্ষে লিঙ্গ-বৈষম্য দূর করতে শিক্ষককে পাঠ্যবই ও খেলার মাঠে সমান সুযোগ নিশ্চিত করতে হবে।',
      en: 'Recognizing gender as socially constructed empowers teachers to eliminate stereotypes in class.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q18',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় (1.4.10)', en: 'Inclusive School (1.4.10)' },
    question: {
      bn: 'RPwD Act 2016 অনুযায়ী ভারতে কত ধরনের প্রতিবন্ধকতা (Disabilities) স্বীকৃত?',
      en: 'How many categories of disabilities are recognized under India’s RPwD Act 2016?',
    },
    options: [
      { bn: '৭টি', en: '7' },
      { bn: '১৪টি', en: '14' },
      { bn: '২১টি', en: '21' },
      { bn: '৩০টি', en: '30' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'পূর্বের ৭টি থেকে বাড়িয়ে RPwD আইন ২০১৬-তে ২১টি প্রতিবন্ধকতা (যেমন অটিজম, ডিসলেক্সিয়া, অ্যাসিড অ্যাটাক ভিক্টিম) যুক্ত হয়েছে।',
      en: 'RPwD Act 2016 expanded recognition from 7 to 21 disabilities, strengthening inclusive access.',
    },
    difficulty: 'mastery',
  },
  {
    id: 's4_q19',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় (1.4.10)', en: 'Inclusive School (1.4.10)' },
    question: {
      bn: '‘UDL’ (Universal Design for Learning)-এর ৩টি মূল স্তম্ভ কী কী?',
      en: 'What are the three core principles of Universal Design for Learning (UDL)?',
    },
    options: [
      { bn: 'Engagement, Representation, Action & Expression', en: 'Engagement, Representation, Action & Expression' },
      { bn: 'Reading, Writing, Arithmetic', en: 'Reading, Writing, Arithmetic' },
      { bn: 'Speed, Silence, Strictness', en: 'Speed, Silence, Strictness' },
      { bn: 'Lecture, Test, Rank', en: 'Lecture, Test, Rank' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'UDL মানে প্রতিটি ভিন্ন শিক্ষার্থীর জন্য একাধিক মাধ্যমে উপস্থাপনা, অংশগ্রহণ ও প্রকাশের সুযোগ রাখা।',
      en: 'Multiple means of engagement, representation, and expression remove learning barriers for all.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q20',
    semester: 4,
    subject: { bn: 'শিক্ষায় আইসিটি (1.4 EPC3)', en: 'Critical Understanding of ICT (1.4 EPC3)' },
    question: {
      bn: 'শিক্ষার্থীর জন্য ‘Blended Learning’ বলতে কী বোঝায়?',
      en: 'What does “Blended Learning” refer to in modern schools and colleges?',
    },
    options: [
      { bn: 'শুধু ইউটিউব ভিডিও দেখা', en: 'Watching YouTube clips only' },
      { bn: 'মুখোমুখি শ্রেণিকক্ষ পাঠদান এবং ডিজিটাল/অনলাইন শিক্ষণ পদ্ধতির সুসমন্বয়', en: 'Thoughtful combination of face-to-face classroom teaching and digital/online resources' },
      { bn: 'একই সাথে দুটি বই পড়া', en: 'Reading two textbooks simultaneously' },
      { bn: 'পরীক্ষা ছাড়া পাস করা', en: 'Passing without assessments' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'শ্রেণিকক্ষের মানবিক স্পর্শ ও ডিজিটাল ইন্টারঅ্যাকটিভ কনটেন্ট—উভয়ের সুবিধা ব্লেন্ডেড লার্নিং-এ পাওয়া যায়।',
      en: 'Blended learning pairs human mentorship in class with flexible, interactive digital practice.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q21',
    semester: 4,
    subject: { bn: 'শিক্ষায় আইসিটি (1.4 EPC3)', en: 'ICT & Digital Ethics (1.4 EPC3)' },
    question: {
      bn: 'ডিজিটাল নোট বা প্রেজেন্টেশন বানানোর সময় অন্যের লেখা বা ছবি কপি করে নিজের নামে চালানোকে কী বলে?',
      en: 'Using someone else’s writing or images without credit in academic work is known as what?',
    },
    options: [
      { bn: 'সৃজনশীলতা (Creativity)', en: 'Creativity' },
      { bn: 'কুম্ভীলকবৃত্তি / প্ল্যাজিয়ারিজম (Plagiarism)', en: 'Plagiarism' },
      { bn: 'সমন্বয় (Synthesis)', en: 'Synthesis' },
      { bn: 'উদ্ধৃতি (Citation)', en: 'Citation' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'একাডেমিক সততা বজায় রাখতে সবসময় মূল উৎসের নাম ও কৃতজ্ঞতা (Citation) উল্লেখ করা উচিত।',
      en: 'Always cite original authors and prefer open-license (Creative Commons) resources.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q22',
    semester: 4,
    subject: { bn: 'যোগব্যায়াম ও আত্ম-উপলব্ধি (1.4 EPC4)', en: 'Yoga & Self (1.4 EPC4)' },
    question: {
      bn: 'শিক্ষকতার মানসিক চাপ (Teacher Burnout) কমাতে EPC4-এর কোন অভ্যাসটি সবচেয়ে উপকারী?',
      en: 'Which EPC4 practice best supports emotional balance and reduces teacher stress?',
    },
    options: [
      { bn: 'নিয়মিত প্রাণায়াম, মননশীলতা (Mindfulness) ও আত্ম-প্রতিফলন', en: 'Regular pranayama, mindfulness & reflective journaling' },
      { bn: 'ঘুম বাদ দিয়ে রাত জাগা', en: 'Skipping sleep regularly' },
      { bn: 'ছাত্রদের ওপর রাগ প্রকাশ করা', en: 'Venting frustration on students' },
      { bn: 'সবার থেকে বিচ্ছিন্ন হয়ে যাওয়া', en: 'Isolating from colleagues completely' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'শান্ত ও সংবেদনশীল শিক্ষকই শ্রেণিকক্ষে ইতিবাচক ও নিরাপদ পরিবেশ তৈরি করতে পারেন।',
      en: 'Calm, self-aware educators build emotionally safe and joyful classrooms.',
    },
    difficulty: 'core',
  },
  {
    id: 's4_q23',
    semester: 4,
    subject: { bn: 'ঐচ্ছিক কোর্স (1.4.11)', en: 'Optional Course (1.4.11)' },
    question: {
      bn: 'WBUTTEPA-র চতুর্থ সেমিস্টারে ‘Guidance and Counselling’ কোর্সের মূল লক্ষ্য কী?',
      en: 'What is the central goal of Guidance and Counselling (1.4.11)?',
    },
    options: [
      { bn: 'ছাত্রদের ভবিষ্যৎ পেশা নির্ধারণ ও মানসিক বিকাশে সহায়তা করা', en: 'To help learners make informed academic, career, and personal decisions' },
      { bn: 'কেবল শৃঙ্খলাভঙ্গের জরিমানা আদায়', en: 'To collect fines for rule breaks' },
      { bn: 'অভিভাবকদের সাথে যোগাযোগ বন্ধ রাখা', en: 'To avoid parent communication' },
      { bn: 'শুধুমাত্র খেলাধুলা বন্ধ করা', en: 'To stop sports participation' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'পরামর্শ ও নির্দেশনা শিক্ষার্থীকে নিজের শক্তি চিনতে ও মানসিক চাপ সামলাতে সাহায্য করে।',
      en: 'Guidance empowers learners to understand their strengths, manage stress, and choose wisely.',
    },
    difficulty: 'applied',
  },
  {
    id: 's4_q24',
    semester: 4,
    subject: { bn: 'শিক্ষকতার পেশাগত নীতি', en: 'Professional Ethics' },
    question: {
      bn: 'NCF 2005-এর মূল দর্শন অনুযায়ী শিক্ষকের আসল ভূমিকা কী?',
      en: 'Under NCF 2005, what is the primary role of the teacher?',
    },
    options: [
      { bn: 'কঠোর নিয়ন্ত্রক ও বক্তা', en: 'Strict controller and sole lecturer' },
      { bn: 'সহজকারী বা ফ্যাসিলিটেটর (Facilitator of Knowledge Construction)', en: 'Facilitator who guides learners to construct their own knowledge' },
      { bn: 'কেবল বইয়ের পাতা পড়ে শোনানো ব্যক্তি', en: 'A textbook reader' },
      { bn: 'শুধুমাত্র খাতা সংশোধনের মেশিন', en: 'Only a paper grader' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'NCF 2005 অনুযায়ী শিশু নিজেই সক্রিয় জ্ঞান-নির্মাতা, আর শিক্ষক তার সহায়ক পথপ্রদর্শক।',
      en: 'NCF 2005 frames learners as active constructors of meaning supported by empathetic facilitators.',
    },
    difficulty: 'core',
  },
  // --- SEMESTER 1 ADDITIONAL (+6 -> 30) ---
  {
    id: 's1_q25',
    semester: 1,
    subject: { bn: 'শিশু বিকাশ (1.1.1)', en: 'Childhood & Growing Up (1.1.1)' },
    question: { bn: 'ব্রনফেনব্রেনারের ইকোলজিক্যাল তত্ত্বে পরিবার ও বিদ্যালয় কোন স্তরে পড়ে?', en: 'In Bronfenbrenner’s Ecological Systems theory, family and school belong to which system?' },
    options: [
      { bn: 'Microsystem', en: 'Microsystem' },
      { bn: 'Macrosystem', en: 'Macrosystem' },
      { bn: 'Chronosystem', en: 'Chronosystem' },
      { bn: 'Exosystem', en: 'Exosystem' },
    ],
    correctIndex: 0,
    explanation: { bn: 'শিশুর সরাসরি দৈনন্দিন পরিবেশ (পরিবার, স্কুল, বন্ধু) নিয়ে Microsystem গঠিত।', en: 'The Microsystem comprises immediate everyday settings directly interacting with the child.' },
    difficulty: 'applied',
  },
  {
    id: 's1_q26',
    semester: 1,
    subject: { bn: 'সমকালীন ভারত (1.1.2)', en: 'Contemporary India (1.1.2)' },
    question: { bn: 'রাইট টু এডুকেশন (RTE 2009) অনুযায়ী প্রাথমিক বিদ্যালয়ে শিক্ষক-শিক্ষার্থী অনুপাত সাধারণত কত?', en: 'Under RTE 2009, what is the standard Pupil-Teacher Ratio (PTR) at primary level?' },
    options: [
      { bn: '15:1', en: '15:1' },
      { bn: '30:1', en: '30:1' },
      { bn: '50:1', en: '50:1' },
      { bn: '60:1', en: '60:1' },
    ],
    correctIndex: 1,
    explanation: { bn: 'প্রাথমিক স্তরে ৩০:১ এবং উচ্চ-প্রাথমিকে ৩৫:১ অনুপাত মানদণ্ড হিসেবে ধরা হয়।', en: 'RTE prescribes 30:1 for primary (Classes I–V) and 35:1 for upper primary.' },
    difficulty: 'core',
  },
  {
    id: 's1_q27',
    semester: 1,
    subject: { bn: 'ভাষা ও পাঠ্যক্রম (1.1.4)', en: 'Language Across Curriculum (1.1.4)' },
    question: { bn: 'বহুভাষিক শ্রেণিকক্ষকে (Multilingual Classroom) শিক্ষক হিসেবে কীভাবে দেখা উচিত?', en: 'How should a teacher view a multilingual classroom?' },
    options: [
      { bn: 'একটি বাধা হিসেবে', en: 'As an obstacle' },
      { bn: 'একটি মূল্যবান সম্পদ (Resource) হিসেবে', en: 'As a rich pedagogical resource' },
      { bn: 'শাস্তির কারণ হিসেবে', en: 'As grounds for discipline' },
      { bn: 'উপেক্ষা করার বিষয় হিসেবে', en: 'As something to ignore' },
    ],
    correctIndex: 1,
    explanation: { bn: 'একাধিক ভাষার ব্যবহার শিক্ষার্থীদের চিন্তন ক্ষমতা ও সাংস্কৃতিক সহমর্মিতা বাড়ায়।', en: 'Multilingualism enriches conceptual flexibility, empathy, and inclusive expression.' },
    difficulty: 'core',
  },
  {
    id: 's1_q28',
    semester: 1,
    subject: { bn: 'পাঠ্যক্রম (1.1.5)', en: 'Disciplines & Subjects (1.1.5)' },
    question: { bn: 'পাঠ্যবিষয় নির্বাচনের ক্ষেত্রে কোন নীতিটি সবচেয়ে গুরুত্বপূর্ণ?', en: 'Which principle matters most when selecting school curriculum content?' },
    options: [
      { bn: 'বাস্তব জীবনের প্রাসঙ্গিকতা ও বয়সভিত্তিক উপযোগিতা', en: 'Real-life relevance and age appropriateness' },
      { bn: 'বইয়ের পৃষ্ঠাসংখ্যা বাড়ানো', en: 'Increasing textbook page count' },
      { bn: 'শুধু পুরোনো তথ্য রেখে দেওয়া', en: 'Keeping outdated facts unchanged' },
      { bn: 'সবাইকে কঠিন শব্দ মুখস্থ করানো', en: 'Forcing dense jargon memorization' },
    ],
    correctIndex: 0,
    explanation: { bn: 'পাঠ্যবিষয় শিশুর দৈনন্দিন অভিজ্ঞতা ও বয়সের সাথে মানানসই হলে শিখন আনন্দময় হয়।', en: 'Relevant, age-appropriate content sustains curiosity and transfer of learning.' },
    difficulty: 'core',
  },
  {
    id: 's1_q29',
    semester: 1,
    subject: { bn: 'পঠন ও প্রতিফলন (1.1 EPC1)', en: 'Reading & Reflecting (1.1 EPC1)' },
    question: { bn: 'সমালোচনামূলক পঠনের (Critical Reading) প্রধান বৈশিষ্ট্য কী?', en: 'What defines Critical Reading?' },
    options: [
      { bn: 'তথ্য, যুক্তি ও লেখকের দৃষ্টিভঙ্গি প্রশ্ন করে যাচাই করা', en: 'Questioning evidence, logic, and the author’s perspective' },
      { bn: 'প্রতিটি লাইন প্রশ্ন ছাড়াই মেনে নেওয়া', en: 'Accepting every statement blindly' },
      { bn: 'শুধু জোরে জোরে পড়া', en: 'Only reading loudly' },
      { bn: 'কঠিন শব্দ বাদ দিয়ে যাওয়া', en: 'Skipping unfamiliar words' },
    ],
    correctIndex: 0,
    explanation: { bn: 'Critical Reading শিক্ষার্থীকে স্বাধীন চিন্তাবিদ হতে শেখায়।', en: 'Evaluating claims critically builds independent, reflective judgment.' },
    difficulty: 'applied',
  },
  {
    id: 's1_q30',
    semester: 1,
    subject: { bn: 'শিশু মনোবিজ্ঞান', en: 'Child Psychology' },
    question: { bn: 'ম্যাসলোর চাহিদা স্তরবিন্যাসে (Maslow’s Hierarchy) সর্বপ্রথম কোন চাহিদা পূরণ হওয়া দরকার?', en: 'In Maslow’s hierarchy, which need must be fulfilled first for effective learning?' },
    options: [
      { bn: 'আত্ম-প্রতিষ্ঠা (Self-actualization)', en: 'Self-actualization' },
      { bn: 'শারীরবৃত্তীয় চাহিদা (Physiological: খাদ্য, জল, বিশ্রাম)', en: 'Physiological needs (food, water, rest)' },
      { bn: 'সম্মান (Esteem)', en: 'Esteem' },
      { bn: 'সৌন্দর্যবোধ (Aesthetics)', en: 'Aesthetics' },
    ],
    correctIndex: 1,
    explanation: { bn: 'ক্ষুধার্ত বা ক্লান্ত শিশু পড়াশোনায় মনোযোগ দিতে পারে না—তাই Mid-Day Meal-এর মতো উদ্যোগ এত জরুরি।', en: 'Basic physiological and safety needs underpin higher focus and academic motivation.' },
    difficulty: 'core',
  },
  // --- SEMESTER 2 ADDITIONAL (+6 -> 30) ---
  {
    id: 's2_q25',
    semester: 2,
    subject: { bn: 'শিক্ষণ ও শিখন (1.2.3)', en: 'Learning & Teaching (1.2.3)' },
    question: { bn: 'বান্দুরার সামাজিক শিখন তত্ত্বের (Social Learning Theory) মূল প্রক্রিয়া কোনটি?', en: 'What is the core learning mechanism in Bandura’s Social Learning Theory?' },
    options: [
      { bn: 'পর্যবেক্ষণ ও অনুকরণ (Observation & Modeling)', en: 'Observation & Modeling' },
      { bn: 'শুধু শাস্তি ও ভয়', en: 'Punishment and fear' },
      { bn: 'ঘুমিয়ে স্বপ্ন দেখা', en: 'Dreaming during sleep' },
      { bn: 'একা একা মুখস্থ করা', en: 'Isolated rote drills' },
    ],
    correctIndex: 0,
    explanation: { bn: 'শিক্ষক নিজেই ক্লাসের রোল-মডেল—ছাত্ররা তার আচরণ পর্যবেক্ষণ করেই শেখে।', en: 'Learners absorb attitudes and habits by observing respected role models like teachers.' },
    difficulty: 'core',
  },
  {
    id: 's2_q26',
    semester: 2,
    subject: { bn: 'মূল্যায়ন (1.2.9)', en: 'Assessment for Learning (1.2.9)' },
    question: { bn: '‘CCE’ (Continuous and Comprehensive Evaluation)-এর পূর্ণ অর্থ কী?', en: 'What does CCE stand for in school evaluation?' },
    options: [
      { bn: 'Continuous and Comprehensive Evaluation', en: 'Continuous and Comprehensive Evaluation' },
      { bn: 'Centralized College Exam', en: 'Centralized College Exam' },
      { bn: 'Classroom Control Exercise', en: 'Classroom Control Exercise' },
      { bn: 'Creative Chart Evaluation', en: 'Creative Chart Evaluation' },
    ],
    correctIndex: 0,
    explanation: { bn: 'ধারাবাহিক ও সামগ্রিক মূল্যায়নে কেবল লিখিত পরীক্ষা নয়, সহ-পাঠ্যক্রমিক ও জীবনদক্ষতাও দেখা হয়।', en: 'CCE evaluates both scholastic and co-scholastic growth throughout the year.' },
    difficulty: 'core',
  },
  {
    id: 's2_q27',
    semester: 2,
    subject: { bn: 'মূল্যায়ন (1.2.9)', en: 'Assessment for Learning (1.2.9)' },
    question: { bn: 'একটি পরীক্ষার ‘Validity’ (বৈধতা) বলতে কী বোঝায়?', en: 'What does “Validity” mean for a test?' },
    options: [
      { bn: 'পরীক্ষাটি ঠিক যা মাপার জন্য তৈরি হয়েছে তা সঠিকভাবে মাপছে', en: 'The test accurately measures what it intends to measure' },
      { bn: 'পরীক্ষাটি খুব দীর্ঘ', en: 'The test is very long' },
      { bn: 'প্রশ্নপত্র রঙিন কাগজে ছাপা', en: 'Printed on glossy paper' },
      { bn: 'সবাইকে পুরো নম্বর দেওয়া', en: 'Giving full marks to everyone' },
    ],
    correctIndex: 0,
    explanation: { bn: 'উদাহরণস্বরূপ, গণিতের দক্ষতা মাপার পরীক্ষায় কঠিন ইংরেজি ভাষা ব্যবহার করলে Validity কমে যায়।', en: 'Validity ensures test items align tightly with the targeted learning objectives.' },
    difficulty: 'applied',
  },
  {
    id: 's2_q28',
    semester: 2,
    subject: { bn: 'পাঠ্যক্রম (1.2.8A)', en: 'Knowledge & Curriculum (1.2.8A)' },
    question: { bn: 'Spiral Curriculum (সর্পিলাকার পাঠ্যক্রম) ধারণার প্রবক্তা কে?', en: 'Who proposed the concept of the “Spiral Curriculum”?' },
    options: [
      { bn: 'জেরোম ব্রুনার (Jerome Bruner)', en: 'Jerome Bruner' },
      { bn: 'ইভান প্যাভলভ', en: 'Ivan Pavlov' },
      { bn: 'বি. এফ. স্কিনার', en: 'B. F. Skinner' },
      { bn: 'টলম্যান', en: 'Edward Tolman' },
    ],
    correctIndex: 0,
    explanation: { bn: 'একই মূল ধারণা প্রতিটি শ্রেণিতে ক্রমশ আরও গভীর ও বিস্তৃতভাবে ফিরে আসে।', en: 'Key ideas are revisited across grades with progressively greater depth and complexity.' },
    difficulty: 'mastery',
  },
  {
    id: 's2_q29',
    semester: 2,
    subject: { bn: 'পেডাগজি (1.2.7A)', en: 'Pedagogy Part I (1.2.7A)' },
    question: { bn: 'বিশেষ থেকে সাধারণ সূত্রে পৌঁছানোর শিক্ষণ পদ্ধতিকে কী বলে?', en: 'Moving from specific examples to a general rule is known as which method?' },
    options: [
      { bn: 'আরোহী পদ্ধতি (Inductive Method)', en: 'Inductive Method' },
      { bn: 'অবরোহী পদ্ধতি (Deductive Method)', en: 'Deductive Method' },
      { bn: 'বক্তৃতা পদ্ধতি (Lecture Method)', en: 'Lecture Method' },
      { bn: 'মুখস্থ পদ্ধতি', en: 'Rote Method' },
    ],
    correctIndex: 0,
    explanation: { bn: 'উদাহরণ → পর্যবেক্ষণ → সূত্র আবিষ্কার হলো Inductive পদ্ধতি—যা বিজ্ঞান ও গণিতে দারুণ কার্যকর।', en: 'Inductive teaching builds genuine understanding before naming abstract rules.' },
    difficulty: 'core',
  },
  {
    id: 's2_q30',
    semester: 2,
    subject: { bn: 'নাট্য ও চারুকলা (1.2 EPC2)', en: 'Drama & Art in Ed. (1.2 EPC2)' },
    question: { bn: 'বিদ্যালয়ে চারুকলা ও সংগীত যুক্ত করলে কোন দিকটির সবচেয়ে বেশি বিকাশ ঘটে?', en: 'Integrating visual art and music into classrooms primarily nurtures what?' },
    options: [
      { bn: 'সৃজনশীলতা, আবেগিক ভারসাম্য ও নান্দনিক বোধ', en: 'Creativity, emotional balance, and aesthetic sense' },
      { bn: 'কেবল মুখস্থ করার গতি', en: 'Speed of rote chanting only' },
      { bn: 'শ্রেণিকক্ষে ভয়', en: 'Classroom anxiety' },
      { bn: 'একঘেয়েমি', en: 'Boredom' },
    ],
    correctIndex: 0,
    explanation: { bn: 'শিল্প ও নাটক শিক্ষার্থীর সমগ্র ব্যক্তিত্ব গঠনে সাহায্য করে।', en: 'Arts integration engages imagination, empathy, and joyful self-expression.' },
    difficulty: 'core',
  },
  // --- SEMESTER 3 ADDITIONAL (+6 -> 30) ---
  {
    id: 's3_q25',
    semester: 3,
    subject: { bn: 'স্কুল ইন্টার্নশিপ (1.3.7B)', en: 'School Internship (1.3.7B)' },
    question: { bn: '‘Peer Teaching’ বা সহপাঠী-শিক্ষণের মূল সুবিধা কী?', en: 'What is the main benefit of Peer Observation & Peer Teaching during internship?' },
    options: [
      { bn: 'সহপাঠীদের গঠনমূলক মতামতের মাধ্যমে দ্রুত নিজের পাঠদান দক্ষতা উন্নত করা', en: 'Rapid skill improvement via supportive, constructive peer feedback' },
      { bn: 'ক্লাস না করে বসে থাকা', en: 'Avoiding classroom teaching' },
      { bn: 'অন্যের দোষ খুঁজে বেড়ানো', en: 'Mocking classmates' },
      { bn: 'খাতা জমা না দেওয়া', en: 'Skipping practicum logs' },
    ],
    correctIndex: 0,
    explanation: { bn: 'সতীর্থ শিক্ষকদের কাছ থেকে নতুন কৌশল ও আত্মবিশ্বাস পাওয়া যায়।', en: 'Collaborative peer review spreads best practices and reduces teaching anxiety.' },
    difficulty: 'core',
  },
  {
    id: 's3_q26',
    semester: 3,
    subject: { bn: 'শ্রেণিকক্ষ ব্যবস্থাপনা', en: 'Classroom Management' },
    question: { bn: 'ক্লাসে একটি শিশু বারবার কথা বলে মনোযোগ ভাঙলে শিক্ষকের প্রথম পদক্ষেপ কী হওয়া উচিত?', en: 'When a student repeatedly chats off-task, what should a teacher try first?' },
    options: [
      { bn: 'তার কাছে গিয়ে নীরবে ইঙ্গিত দেওয়া (Proximity Control) ও তাকে প্রশ্নে যুক্ত করা', en: 'Gentle proximity control and engaging the learner in an active task' },
      { bn: 'সবার সামনে অপমান করা', en: 'Publicly shaming the learner' },
      { bn: 'ক্লাস থেকে বের করে দেওয়া', en: 'Expelling from the room' },
      { bn: 'শারীরিক শাস্তি দেওয়া', en: 'Corporal punishment' },
    ],
    correctIndex: 0,
    explanation: { bn: 'শান্ত ও সম্মানজনক কৌশল শ্রেণিকক্ষের ইতিবাচক সম্পর্ক বজায় রাখে।', en: 'Non-verbal proximity control restores focus without disrupting the whole class.' },
    difficulty: 'applied',
  },
  {
    id: 's3_q27',
    semester: 3,
    subject: { bn: 'মূল্যায়ন ফাইল (1.3.7B)', en: 'Achievement Test (1.3.7B)' },
    question: { bn: 'Achievement Test-এর পর প্রাপ্ত নম্বরের গড় বের করতে কোন পরিসংখ্যানগত মান ব্যবহৃত হয়?', en: 'Which measure of central tendency gives the arithmetic average of test scores?' },
    options: [
      { bn: 'গড় (Mean)', en: 'Mean' },
      { bn: 'পরিসর (Range)', en: 'Range' },
      { bn: 'বিস্তৃতি (Variance)', en: 'Variance' },
      { bn: 'নমুনা (Sample)', en: 'Sample' },
    ],
    correctIndex: 0,
    explanation: { bn: 'Mean, Median ও Mode ইন্টার্নশিপের Achievement Test বিশ্লেষণ করতে লাগে।', en: 'Mean, Median, and Mode help analyze overall class score distributions.' },
    difficulty: 'core',
  },
  {
    id: 's3_q28',
    semester: 3,
    subject: { bn: 'পেডাগজি (1.3.7B)', en: 'Pedagogy Practice (1.3.7B)' },
    question: { bn: '‘Think–Pair–Share’ কৌশলের সঠিক ক্রম কোনটি?', en: 'What is the proper sequence of the Think–Pair–Share strategy?' },
    options: [
      { bn: 'নিজে ভাবো → বন্ধুর সাথে আলোচনা করো → পুরো ক্লাসে বলো', en: 'Think solo → Discuss in pairs → Share with class' },
      { bn: 'চিৎকার করো → লিখো → ভুলে যাও', en: 'Shout → Copy → Forget' },
      { bn: 'শুধু শিক্ষক বলবেন', en: 'Teacher lectures only' },
      { bn: 'পরীক্ষা নাও → খাতা ফেলো', en: 'Test → Discard' },
    ],
    correctIndex: 0,
    explanation: { bn: 'এটি লাজুক ছাত্রদেরও নিরাপদে মতামত প্রকাশের সুযোগ দেয়।', en: 'Pairing first lets quiet learners rehearse ideas before speaking to the room.' },
    difficulty: 'core',
  },
  {
    id: 's3_q29',
    semester: 3,
    subject: { bn: 'স্কুল রেকর্ডস', en: 'School Records & Administration' },
    question: { bn: 'বিদ্যালয়ের কোন রেজিস্টারে শিক্ষার্থীর বছরের পর বছর সার্বিক অগ্রগতি নথিভুক্ত থাকে?', en: 'Which school record tracks a student’s multi-year holistic progress?' },
    options: [
      { bn: 'সঞ্চয়ী লেখপত্র (Cumulative Record Card)', en: 'Cumulative Record Card' },
      { bn: 'ছুটির নোটিশ বুক', en: 'Holiday notice book' },
      { bn: 'লাইব্রেরি স্টক খাতা', en: 'Library stock ledger' },
      { bn: 'ক্যান্টিন বিল বই', en: 'Canteen bill book' },
    ],
    correctIndex: 0,
    explanation: { bn: 'CRC শিক্ষার্থীর পড়াশোনা, স্বাস্থ্য, সহ-পাঠ্যক্রমিক ও আচরণগত উন্নতির পূর্ণ ছবি রাখে।', en: 'Cumulative Record Cards capture academic, health, attendance, and co-curricular trends.' },
    difficulty: 'applied',
  },
  {
    id: 's3_q30',
    semester: 3,
    subject: { bn: 'কমিউনিটি আউটরিচ', en: 'Community Outreach' },
    question: { bn: 'ম্যালেরিয়া রোগটি কোন মশার কামড়ে ছড়ায়?', en: 'Which mosquito transmits Malaria?' },
    options: [
      { bn: 'স্ত্রী অ্যানোফিলিস (Female Anopheles)', en: 'Female Anopheles' },
      { bn: 'স্ত্রী এডিস (Female Aedes)', en: 'Female Aedes' },
      { bn: 'পুরুষ মশা', en: 'Male mosquito' },
      { bn: 'মাছি', en: 'Housefly' },
    ],
    correctIndex: 0,
    explanation: { bn: 'স্ত্রী অ্যানোফিলিস ম্যালেরিয়া ছড়ায় (প্রধানত রাতে কামড়ায়), আর স্ত্রী এডিস ডেঙ্গু ছড়ায় (দিনে কামড়ায়)।', en: 'Female Anopheles spreads malaria (mainly at night), while Female Aedes spreads dengue (by day).' },
    difficulty: 'core',
  },
  // --- SEMESTER 4 ADDITIONAL (+6 -> 30) ---
  {
    id: 's4_q25',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় (1.4.10)', en: 'Inclusive School (1.4.10)' },
    question: { bn: '‘Dyslexia’ (ডিসলেক্সিয়া) মূলত কোন ধরনের শিখন-অক্ষমতা?', en: 'Dyslexia primarily affects which learning skill?' },
    options: [
      { bn: 'পঠন ও বানান চেনা (Reading & Decoding)', en: 'Reading, spelling, and decoding words' },
      { bn: 'দৌড়ানোর গতি', en: 'Running speed' },
      { bn: 'শ্রবণশক্তি', en: 'Hearing loss' },
      { bn: 'রং চেনা', en: 'Color vision' },
    ],
    correctIndex: 0,
    explanation: { bn: 'বড় ফন্ট, অডিও সাপোর্ট ও বাড়তি সময় দিলে ডিসলেক্সিক শিক্ষার্থীরা দারুণ সাফল্য পায়।', en: 'Multi-sensory phonics, larger fonts, and audio tools help dyslexic learners thrive.' },
    difficulty: 'core',
  },
  {
    id: 's4_q26',
    semester: 4,
    subject: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় (1.4.10)', en: 'Inclusive School (1.4.10)' },
    question: { bn: '‘IEP’ (Individualized Education Plan) কাদের জন্য তৈরি করা হয়?', en: 'Who benefits directly from an Individualized Education Plan (IEP)?' },
    options: [
      { bn: 'বিশেষ চাহিদাসম্পন্ন প্রতিটি শিক্ষার্থীর ব্যক্তিগত শিখন লক্ষ্য অনুযায়ী', en: 'Learners with special needs via tailored goals & accommodations' },
      { bn: 'শুধুমাত্র কলেজের প্রধানদের জন্য', en: 'Principals only' },
      { bn: 'কেবল বাস চালকদের জন্য', en: 'Bus drivers only' },
      { bn: 'শুধুমাত্র ক্রীড়া শিক্ষকের জন্য', en: 'Sports coaches only' },
    ],
    correctIndex: 0,
    explanation: { bn: 'অভিভাবক, শিক্ষক ও বিশেষজ্ঞ মিলে শিশুর ক্ষমতা অনুযায়ী IEP পরিকল্পনা করেন।', en: 'Teachers, parents, and specialists collaborate on personalized targets and supports.' },
    difficulty: 'applied',
  },
  {
    id: 's4_q27',
    semester: 4,
    subject: { bn: 'শিক্ষায় আইসিটি (1.4 EPC3)', en: 'ICT in Education (1.4 EPC3)' },
    question: { bn: '‘OER’ (Open Educational Resources)-এর মূল বৈশিষ্ট্য কী?', en: 'What is the key feature of Open Educational Resources (OER)?' },
    options: [
      { bn: 'বিনামূল্যে ব্যবহার, পরিমার্জন ও ভাগ করে নেওয়ার অনুমোদিত শিক্ষামূলক উপকরণ', en: 'Free-to-use, adaptable, openly licensed learning materials' },
      { bn: 'অত্যন্ত ব্যয়বহুল সফটওয়্যার', en: 'Expensive locked software' },
      { bn: 'শুধু অফিসে রাখা গোপন ফাইল', en: 'Confidential office memos' },
      { bn: 'ইন্টারনেট ছাড়া নিষিদ্ধ বই', en: 'Banned textbooks' },
    ],
    correctIndex: 0,
    explanation: { bn: 'DIKSHA, SWAYAM ও NCERT ই-পাঠশালা ভারতের চমৎকার OER প্ল্যাটফর্ম।', en: 'DIKSHA, SWAYAM, and ePathshala provide high-quality open learning resources.' },
    difficulty: 'core',
  },
  {
    id: 's4_q28',
    semester: 4,
    subject: { bn: 'লিঙ্গ ও সমাজ (1.4.6)', en: 'Gender, School & Society (1.4.6)' },
    question: { bn: 'বিদ্যালয়ে লিঙ্গ-সংবেদনশীল পাঠ্যবই (Gender-Sensitive Textbook) বলতে কী বোঝায়?', en: 'What characterizes a gender-sensitive school textbook?' },
    options: [
      { bn: 'যেখানে নারী, পুরুষ ও সব লিঙ্গের মানুষকে সমান মর্যাদা ও বৈচিত্র্যময় পেশায় দেখানো হয়', en: 'Equal dignity and non-stereotyped roles portrayed across all genders' },
      { bn: 'যেখানে কেবল ছেলেদের বিজ্ঞানী দেখানো হয়', en: 'Only boys shown as scientists' },
      { bn: 'যেখানে মেয়েদের ছবি থাকে না', en: 'Excluding female role models' },
      { bn: 'শুধু গোলাপি মলাট', en: 'Using pink covers' },
    ],
    correctIndex: 0,
    explanation: { bn: 'ইতিবাচক উপস্থাপনা শিশুদের মনে সমতার বীজ বপন করে।', en: 'Balanced representation expands aspirations for every child.' },
    difficulty: 'core',
  },
  {
    id: 's4_q29',
    semester: 4,
    subject: { bn: 'যোগব্যায়াম (1.4 EPC4)', en: 'Yoga & Self (1.4 EPC4)' },
    question: { bn: 'অষ্টাঙ্গ যোগে ‘প্রাণায়াম’ বলতে কী বোঝায়?', en: 'In Ashtanga Yoga, what does “Pranayama” refer to?' },
    options: [
      { bn: 'সচেতন শ্বাস-প্রশ্বাস নিয়ন্ত্রণ ও মানসিক প্রশান্তি চর্চা', en: 'Mindful breath regulation to calm body and mind' },
      { bn: 'দ্রুত দৌড় প্রতিযোগিতা', en: 'Fast sprinting race' },
      { bn: 'ভারোত্তোলন', en: 'Heavy weightlifting' },
      { bn: 'ঘুমিয়ে পড়া', en: 'Sleeping all day' },
    ],
    correctIndex: 0,
    explanation: { bn: 'প্রাণায়াম মনোযোগ, ধৈর্য ও আবেগিক স্থিতিশীলতা বাড়ায়।', en: 'Regulated breathing directly lowers stress and sharpens classroom presence.' },
    difficulty: 'core',
  },
  {
    id: 's4_q30',
    semester: 4,
    subject: { bn: 'পরিবেশ ও টেকসই উন্নয়ন', en: 'Education for Sustainable Dev.' },
    question: { bn: 'SDG-4 (জাতিসংঘের টেকসই উন্নয়ন লক্ষ্য ৪)-এর মূল বিষয় কী?', en: 'What is the focus of United Nations SDG-4?' },
    options: [
      { bn: 'সবার জন্য অন্তর্ভুক্তিমূলক, ন্যায্য ও গুণগত মানের শিক্ষা (Quality Education)', en: 'Inclusive, equitable, quality education & lifelong learning for all' },
      { bn: 'মহাকাশ পর্যটন', en: 'Space tourism' },
      { bn: 'প্লাস্টিক উৎপাদন বাড়ানো', en: 'More plastic production' },
      { bn: 'কেবল বড় শহরের স্কুল তৈরি', en: 'Schools in metro cities only' },
    ],
    correctIndex: 0,
    explanation: { bn: 'একজন বি.এড. শিক্ষক হিসেবে গুণগত ও অন্তর্ভুক্তিমূলক শিক্ষার লক্ষ্য পূরণ করাই আমাদের মূল ব্রত।', en: 'Every trained educator contributes directly to SDG-4’s global mission.' },
    difficulty: 'mastery',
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
