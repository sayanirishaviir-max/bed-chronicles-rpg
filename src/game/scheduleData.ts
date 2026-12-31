import { GAME_ASSETS } from './assets';
import { getQuestionsBySemester } from './questions';
import { BilingualText, Semester } from './types';

export const CLASSES_PER_SEMESTER = 5;
export const EXAM_PASS_RATIO = 0.4; // 40% pass mark
export const BREAK_GAME_SECONDS = 120; // Real 2-minute interval between classes (02:00 -> 00:00)
export const BREAK_REAL_SECONDS = 120; // 2 real minutes between classes
export const CLASS_ON_TIME_WINDOW_SEC = 60; // First 1m after bell rings = On Time (+15 XP)
export const CLASS_MISSED_WINDOW_SEC = 120; // After 2m without joining = Missed class

export interface LectureKeyTerm {
  term: string;
  meaning: BilingualText;
}

export interface TeacherLectureInfo {
  courseCodes: string;
  creditsAndMarks: string;
  unitSummary: BilingualText;
  learningObjectives?: BilingualText[];
  keyPoints: BilingualText[];
  realExample?: BilingualText;
  keyTerms?: LectureKeyTerm[];
  examFocus?: BilingualText;
  summaryTakeaway?: BilingualText;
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
    name: { bn: 'ড. মৌমিতা মিত্র', en: 'Dr. Moumita Mitra' },
    role: { bn: 'সহকারী অধ্যাপিকা (বাংলা)', en: 'Asst. Prof. (Bengali)' },
    subject: { bn: 'ভাষা, শিশু বিকাশ ও বাংলা পেডাগজি', en: '1.1.1 / 1.1.4 · Language & Bengali Pedagogy' },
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
        bn: 'আজকের ক্লাসে আমরা গভীরভাবে জানব শিশু জন্ম থেকে কৈশোর পর্যন্ত কীভাবে শারীরিক, মানসিক, সামাজিক ও ভাষাগতভাবে বিকশিত হয়। পাশাপাশি শিখব—বাংলা, ইংরেজি, বিজ্ঞান বা গণিত যাই পড়ানো হোক না কেন, প্রতিটি বিষয়ের পাঠদানেই মাতৃভাষা, প্রশ্নোত্তর ও অর্থপূর্ণ যোগাযোগের ভূমিকা অপরিসীম।',
        en: 'Today we deeply examine how children develop cognitively, emotionally, socially, and linguistically from infancy through adolescence—and why every subject teacher directly shapes language fluency.',
      },
      learningObjectives: [
        {
          bn: 'পিয়াজেঁ ও ভাইগটস্কির জ্ঞানীয় বিকাশ তত্ত্বের মূল পার্থক্য ব্যাখ্যা করতে পারবে।',
          en: 'Compare Piaget’s individual constructivism with Vygotsky’s socio-cultural theory.',
        },
        {
          bn: 'বয়স অনুযায়ী শিক্ষার্থীর ভাষাগত দক্ষতা ও কৈশোরের মানসিক চাহিদা শনাক্ত করতে পারবে।',
          en: 'Match teaching strategies to age-appropriate language and adolescent identity needs.',
        },
        {
          bn: 'নিজের বিষয়ের ক্লাসে LAC (Language Across the Curriculum) কৌশল প্রয়োগ করতে পারবে।',
          en: 'Apply LAC strategies—speaking, reading, and writing—inside any school subject.',
        },
      ],
      keyPoints: [
        {
          bn: 'পিয়াজেঁর ৪টি স্তর: Sensorimotor (0–2: ইন্দ্রিয় ও বস্তু-স্থায়িত্ব), Preoperational (2–7: প্রতীকী চিন্তা ও অহংকেন্দ্রিকতা), Concrete Operational (7–11: মূর্ত যুক্তি ও সংরক্ষণ ধারণা) ও Formal Operational (11+: বিমূর্ত ও বৈজ্ঞানিক চিন্তা)।',
          en: 'Piaget’s 4 stages: Sensorimotor (0–2: object permanence), Preoperational (2–7: symbolic play & egocentrism), Concrete (7–11: conservation & logic) & Formal Operational (11+: abstract reasoning).',
        },
        {
          bn: 'ভাইগটস্কির ZPD, MKO ও Scaffolding: শিক্ষার্থী নিজে যা পারে এবং শিক্ষক বা দক্ষ সহপাঠীর (More Knowledgeable Other) সহায়তায় যা পারে—তার মধ্যবর্তী পরিসরই হলো ZPD; এই সাময়িক সহায়তাই Scaffolding।',
          en: 'Vygotsky’s ZPD, MKO & Scaffolding: The gap between solo mastery and guided mastery is the ZPD; temporary calibrated support from a teacher or peer is scaffolding.',
        },
        {
          bn: 'এরিকসনের মনো-সামাজিক স্তর (বিশেষত কৈশোরকাল): Identity vs. Role Confusion—এই বয়সে কিশোর-কিশোরীরা নিজের পরিচয় খোঁজে; তাই ব্যঙ্গ বা কঠোর শাসন নয়, সহমর্মিতা ও সম্মানজনক দিকনির্দেশনা জরুরি।',
          en: 'Erikson’s adolescence stage (Identity vs. Role Confusion): Teenagers explore identity and respond far better to empathy, choice, and mentorship than harsh criticism.',
        },
        {
          bn: 'LAC নীতি (Language Across the Curriculum): ভাষা শুধু বাংলা বা ইংরেজি শিক্ষকের দায়িত্ব নয়; বিজ্ঞান, ইতিহাস বা গণিত ক্লাসেও শোনা, বলা, পড়া ও লেখার (LSRW) চর্চা থাকলে শিক্ষার্থীর ধারণা পাকা হয়।',
          en: 'LAC Principle: Language growth belongs across all subjects—integrating Listening, Speaking, Reading, and Writing (LSRW) deepens conceptual understanding.',
        },
        {
          bn: 'বহুভাষিক শ্রেণিকক্ষ (Multilingualism as a Resource): গ্রামের বা ভিন্ন মাতৃভাষার শিশুর ঘরের ভাষাকে বাধা না ভেবে সেতুবন্ধন (Bridging) হিসেবে ব্যবহার করলে শিশুরা দ্রুত ও আনন্দে শেখে।',
          en: 'Multilingualism as a Resource: Treating a child’s home language as a bridge rather than a barrier builds confidence and accelerates comprehension.',
        },
        {
          bn: 'বৃদ্ধি ও বিকাশের মূল নীতি: বৃদ্ধি (Growth) পরিমাপযোগ্য ও সীমিত, কিন্তু বিকাশ (Development) নিরবচ্ছিন্ন, বহুমাত্রিক এবং বংশগতি ও পরিবেশের (Heredity × Environment) মিথস্ক্রিয়ার ফল।',
          en: 'Growth vs. Development: Growth is quantitative and finite, whereas development is continuous, holistic, and shaped by Heredity × Environment.',
        },
      ],
      realExample: {
        bn: 'সপ্তম শ্রেণিতে “সালোকসংশ্লেষ” পড়ানোর সময় সরাসরি জটিল ইংরেজি সংজ্ঞা না লিখে প্রথমে ছাত্রদের মাতৃভাষায় বলতে বলো—গাছ কীভাবে খাবার বানায়, তারপর পাতার ছবি দেখিয়ে ধাপে ধাপে “Photosynthesis” শব্দটি বোর্ডে লেখো এবং ২ লাইনের নিজস্ব বাক্য লিখতে দাও। এটাই ZPD + LAC-এর জীবন্ত প্রয়োগ।',
        en: 'When teaching Photosynthesis in Class VII, first ask learners in their mother tongue how plants make food, sketch a leaf on the board, bridge to the scientific term, and have them write two sentences in their own words—ZPD and LAC in action.',
      },
      keyTerms: [
        { term: 'Schema', meaning: { bn: 'মস্তিষ্কে সঞ্চিত পূর্বজ্ঞান ও অভিজ্ঞতার মানসিক কাঠামো।', en: 'Mental framework organizing prior knowledge and experience.' } },
        { term: 'Scaffolding', meaning: { bn: 'কঠিন কাজ শেখানোর সময় শিক্ষক প্রদত্ত ধাপে ধাপে সাময়িক সহায়তা।', en: 'Temporary, fading teacher guidance during challenging tasks.' } },
        { term: 'LAC', meaning: { bn: 'সকল বিষয়ের পাঠদানের মাধ্যমে ভাষা দক্ষতা বিকাশের দৃষ্টিভঙ্গি।', en: 'Language Across the Curriculum—building literacy in every subject.' } },
        { term: 'Assimilation', meaning: { bn: 'নতুন অভিজ্ঞতাকে পুরনো স্কিমার ভেতরে যুক্ত করার প্রক্রিয়া।', en: 'Fitting new experiences into an existing cognitive schema.' } },
      ],
      examFocus: {
        bn: 'WBUTTEPA পরীক্ষায় ৫ ও ১০ নম্বরের প্রশ্নে পিয়াজেঁ বনাম ভাইগটস্কির তুলনামূলক ছক, ZPD-এর চিত্র এবং কৈশোরকালের শিক্ষামূলক তাৎপর্য বারবার আসে—উত্তরপত্রে স্পষ্ট উদাহরণ ও পয়েন্ট আকারে লেখো।',
        en: 'Exams frequently ask for a Piaget vs. Vygotsky comparison table, a ZPD diagram, and educational implications of adolescence—write structured points with school examples.',
      },
      summaryTakeaway: {
        bn: 'একজন ভালো শিক্ষক শুধু পাঠ্যবই পড়ান না—তিনি শিশুর মনের বয়স, ভাষা ও অনুভূতিকে বুঝে শেখার সেতু তৈরি করেন।',
        en: 'A great teacher does not merely cover a textbook—they bridge the learner’s developmental stage, language, and feelings.',
      },
      classroomTip: {
        bn: 'পাঠ শুরুর আগে সহজ মাতৃভাষার উদাহরণ, গল্প বা প্রশ্নোত্তরের মাধ্যমে শিক্ষার্থীদের পূর্বজ্ঞান (Previous Knowledge) যাচাই করো।',
        en: 'Always activate prior knowledge using familiar mother-tongue stories before introducing abstract terms.',
      },
      practicumLink: {
        bn: 'এই তত্ত্বটি ১ম সেমিস্টারের Case Study, Child Observation এবং ৩য় সেমিস্টারের ৬০টি Learning Design-এ সরাসরি কাজে লাগবে।',
        en: 'Directly powers your Semester 1 Case Study practicum and Semester 3 Learning Designs (LDs).',
      },
    },
  },
  {
    id: 'malay_acharya',
    name: { bn: 'মলয় কান্তি আচার্য', en: 'Mr. Malay Kanti Acharya' },
    role: { bn: 'ভারপ্রাপ্ত শিক্ষক (ভিত্তি কোর্স)', en: 'Teacher in Charge (Foundation)' },
    subject: { bn: 'শিক্ষার ভিত্তি ও শিখন তত্ত্ব', en: '1.1.2 / 1.2.3 · Foundations & Learning' },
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
        bn: 'আজকের ক্লাসে আমরা ভারতের সংবিধানে শিক্ষার অধিকার, ঐতিহাসিক শিক্ষা কমিশন, NEP 2020 এবং আধুনিক নির্মিতিবাদী (Constructivist) শিখন তত্ত্বের গভীর সম্পর্ক বিশ্লেষণ করব—যাতে শ্রেণিকক্ষে শিক্ষার্থী নিষ্ক্রিয় শ্রোতা না হয়ে সক্রিয় নির্মাতা হয়ে ওঠে।',
        en: 'Today we connect India’s constitutional education rights, landmark commissions, NEP 2020, and constructivist learning theory so students become active builders of knowledge.',
      },
      learningObjectives: [
        {
          bn: 'Article 21A, 45 ও RTE Act 2009-এর মূল বিধানগুলো স্পষ্টভাবে ব্যাখ্যা করতে পারবে।',
          en: 'Explain core provisions of Articles 21A, 45, and the RTE Act 2009.',
        },
        {
          bn: 'Behaviorism বনাম Constructivism-এর পার্থক্য ও 5E মডেল প্রয়োগ করতে পারবে।',
          en: 'Distinguish behaviorism from constructivism and apply the 5E lesson model.',
        },
        {
          bn: 'অন্তর্নিহিত প্রেষণা (Intrinsic Motivation) জাগানোর কার্যকর শ্রেণিকক্ষ কৌশল বেছে নিতে পারবে।',
          en: 'Design strategies that spark intrinsic motivation rather than rote fear.',
        },
      ],
      keyPoints: [
        {
          bn: 'Article 21A ও RTE Act 2009: ৬–১৪ বছর বয়সি প্রতিটি শিশুর বিনামূল্যে ও বাধ্যতামূলক শিক্ষার মৌলিক অধিকার; শারীরিক শাস্তি ও মানসিক হেনস্থা সম্পূর্ণ নিষিদ্ধ এবং প্রতিবেশী বিদ্যালয়ে ভর্তি নিশ্চিত।',
          en: 'Article 21A & RTE Act 2009: Guarantees free, compulsory education for ages 6–14, bans corporal punishment, and enforces neighborhood school access.',
        },
        {
          bn: 'NEP 2020 কাঠামো (5+3+3+4): Foundational (5), Preparatory (3), Middle (3) ও Secondary (4)—মুখস্থবিদ্যা বাদ দিয়ে মাতৃভাষায় ভিত্তি, ক্রিটিক্যাল থিঙ্কিং ও দক্ষতাভিত্তিক শিক্ষায় জোর।',
          en: 'NEP 2020 (5+3+3+4): Foundational, Preparatory, Middle & Secondary—shifts focus from rote memorization to mother-tongue foundations and critical thinking.',
        },
        {
          bn: 'গুরুত্বপূর্ণ কমিশনসমূহ: রাধাকৃষ্ণণ কমিশন (উচ্চশিক্ষা), মুদালিয়ার কমিশন (মাধ্যমিক), কোঠারি কমিশন (10+2+3 ও “শিক্ষার মাধ্যমে জাতীয় উন্নয়ন”) এবং NCF 2005 (বোঝাহীন শিখন)।',
          en: 'Key Commissions: Radhakrishnan (Higher Ed.), Mudaliar (Secondary), Kothari (10+2+3 & Common School System), and NCF 2005 (learning without burden).',
        },
        {
          bn: '5E নির্মিতিবাদী মডেল: Engage (কৌতূহল তৈরি) → Explore (হাতে-কলমে খোঁজ) → Explain (ব্যাখ্যা ও আলোচনা) → Elaborate (নতুন পরিস্থিতিতে প্রয়োগ) → Evaluate (ধারাবাহিক মূল্যায়ন)।',
          en: '5E Constructivist Model: Engage → Explore → Explain → Elaborate → Evaluate keeps learners thinking and building meaning actively.',
        },
        {
          bn: 'আচরণবাদ বনাম নির্মিতিবাদ: আচরণবাদে (Skinner/Pavlov) উদ্দীপক-প্রতিক্রিয়া ও পুরস্কারে জোর থাকে; নির্মিতিবাদে (Piaget/Bruner) শিক্ষার্থী পূর্ব অভিজ্ঞতা ও সামাজিক আলোচনার মাধ্যমে নিজে জ্ঞান তৈরি করে।',
          en: 'Behaviorism vs. Constructivism: Behaviorism focuses on stimulus-response conditioning; constructivism treats learners as active meaning-makers.',
        },
        {
          bn: 'Intrinsic বনাম Extrinsic Motivation: নম্বর বা শাস্তির ভয় সাময়িক; কিন্তু কৌতূহল, স্বীকৃতি ও আত্ম-সক্ষমতা (Self-Efficacy) দীর্ঘস্থায়ী শিখনের আসল চালিকাশক্তি।',
          en: 'Intrinsic vs. Extrinsic Motivation: Fear and prizes work briefly; curiosity, relevance, and self-efficacy fuel lifelong learning.',
        },
      ],
      realExample: {
        bn: 'অষ্টম শ্রেণিতে “জল সংরক্ষণ” পড়ানোর সময় সরাসরি বই না খুলে বলো—গত গ্রীষ্মে আমাদের গ্রামে টিউবওয়েলে জল কমে গিয়েছিল কেন? (Engage) → দল করে ৩টি কারণ খুঁজতে দাও (Explore) → সবাই মিলে বোর্ডে লেখো (Explain) → স্কুল বা বাড়ির জন্য একটি জল-সঞ্চয় পোস্টার বানাও (Elaborate)।',
        en: 'For Water Conservation in Class VIII, open with last summer’s dry tubewell (Engage), let groups list causes (Explore), co-create solutions on the board (Explain), and design a village saving poster (Elaborate).',
      },
      keyTerms: [
        { term: 'RTE 2009', meaning: { bn: '৬–১৪ বছরের শিশুদের অবৈতনিক ও বাধ্যতামূলক শিক্ষার আইন।', en: 'Right of Children to Free and Compulsory Education Act.' } },
        { term: 'NCF 2005', meaning: { bn: 'জ্ঞানকে বাইরের জীবনের সাথে যুক্ত করার জাতীয় পাঠ্যক্রম রূপরেখা।', en: 'National Curriculum Framework promoting learning without burden.' } },
        { term: '5E Model', meaning: { bn: 'নির্মিতিবাদী পাঠ পরিকল্পনার ৫টি ধারাবাহিক ধাপ।', en: 'Five-phase inquiry-based constructivist instructional cycle.' } },
        { term: 'Self-Efficacy', meaning: { bn: '“আমি এই কাজটি পারব”—ব্যান্ডুরার আত্মবিশ্বাস সংক্রান্ত ধারণা।', en: 'Bandura’s concept of a learner’s belief in their own capability.' } },
      ],
      examFocus: {
        bn: '“কোঠারি কমিশনের সুপারিশ”, “NEP 2020-এর বৈশিষ্ট্য” এবং “মাসলোর চাহিদা সোপান ও প্রেষণা” থেকে প্রায় প্রতি বছরই দীর্ঘ প্রশ্ন আসে—তুলনামূলক উদাহরণ ও ধারাবাহিক নম্বর দিয়ে সাজিয়ে লেখো।',
        en: 'Kothari Commission, NEP 2020 structure, and Maslow’s hierarchy are high-probability long questions—outline crisp numbered points with dates.',
      },
      summaryTakeaway: {
        bn: 'শিক্ষা কোনো পাত্রে জল ঢালার মতো নয়—এটি শিশুর ভেতরের প্রদীপটিকে সযত্নে প্রজ্বলিত করার প্রক্রিয়া।',
        en: 'Education is not filling a vessel; it is lighting the lamp of curiosity inside every student.',
      },
      classroomTip: {
        bn: 'একটানা বক্তৃতা না দিয়ে প্রতি ১০–১২ মিনিটে দলগত আলোচনা (Think–Pair–Share) করাও।',
        en: 'Break lectures every 10–12 minutes with quick Think–Pair–Share peer discussions.',
      },
      practicumLink: {
        bn: 'Semester 2-এর Lesson Observation, Policy Analysis এবং Seminar Presentation-এ এই নীতিগুলো যুক্ত করবে।',
        en: 'Use these frameworks inside Semester 2 Seminar Presentations and School Observation logs.',
      },
    },
  },
  {
    id: 'dipak_manna',
    name: { bn: 'দীপক কুমার মান্না', en: 'Mr. Dipak Kumar Manna' },
    role: { bn: 'সহকারী অধ্যাপক (গণিত ও আইসিটি)', en: 'Asst. Prof. (Mathematics)' },
    subject: { bn: 'গণিত পেডাগজি ও তথ্যপ্রযুক্তি', en: '1.2.7A / 1.4 EPC3 · Maths Pedagogy & ICT' },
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
        bn: 'আজকের ক্লাসে আমরা গণিত ও অন্যান্য বিষয়ের আধুনিক পাঠদান কৌশল, TPACK ফ্রেমওয়ার্ক, OER (Open Educational Resources) এবং ডিজিটাল নৈতিকতা নিয়ে বিস্তারিত আলোচনা করব—যাতে প্রযুক্তি ক্লাসকে যান্ত্রিক না করে আরও প্রাণবন্ত করে তোলে।',
        en: 'Today we explore subject pedagogy, the TPACK framework, Open Educational Resources (OER), blended learning, and digital ethics so technology amplifies great human teaching.',
      },
      learningObjectives: [
        {
          bn: 'TPACK-এর তিনটি বৃত্ত—Content, Pedagogy ও Technology-এর সমন্বয় ব্যাখ্যা করতে পারবে।',
          en: 'Explain how Content, Pedagogy, and Technology intersect inside TPACK.',
        },
        {
          bn: 'মাইক্রো-টিচিং চক্র ও গণিত/পাঠদানের ৫টি মূল দক্ষতা অনুশীলন করতে পারবে।',
          en: 'Execute the 36-minute micro-teaching cycle and 5 core delivery skills.',
        },
        {
          bn: 'নিরাপদ, বৈধ ও কপিরাইট-মুক্ত E-Content এবং কুইজ তৈরি করতে পারবে।',
          en: 'Curate ethical, properly attributed Open Educational Resources (OER).',
        },
      ],
      keyPoints: [
        {
          bn: 'মাইক্রো-টিচিং চক্র (৩৬ মিনিট): Teach (6m) → Feedback (6m) → Re-plan (12m) → Re-teach (6m) → Re-feedback (6m)—ভুল শুধরে দক্ষতা বাড়ানোর বৈজ্ঞানিক অনুশীলন।',
          en: 'Micro-Teaching Cycle (36 min): Teach (6) → Feedback (6) → Re-plan (12) → Re-teach (6) → Re-feedback (6) refines specific teaching habits safely.',
        },
        {
          bn: '৫টি মূল দক্ষতা: Set Induction (পূর্বজ্ঞান ও মনোযোগ), Probing Questioning (গভীর প্রশ্ন), Blackboard Writing (স্পষ্ট বোর্ড কাজ), Reinforcement (ইতিবাচক উৎসাহ) ও Illustration with Examples।',
          en: '5 Core Skills: Set Induction, Probing Questions, Blackboard Writing, Positive Reinforcement, and Illustration with Examples.',
        },
        {
          bn: 'TPACK ফ্রেমওয়ার্ক: শুধু পাওয়ারপয়েন্ট বানালেই স্মার্ট ক্লাস হয় না—সঠিক বিষয়জ্ঞান (CK), উপযুক্ত শিক্ষণপদ্ধতি (PK) ও প্রাসঙ্গিক প্রযুক্তির (TK) মিলনই TPACK।',
          en: 'TPACK Framework: Effective digital teaching balances Content Knowledge, Pedagogical Knowledge, and Technological Knowledge.',
        },
        {
          bn: 'মুক্ত শিক্ষা সম্পদ (OER): ভারতের সরকারি প্ল্যাটফর্ম—DIKSHA, SWAYAM, e-Pathshala ও NPTEL ব্যবহার করে বিনামূল্যে মানসম্মত ভিডিও, সিমুলেশন ও ই-বুক পাওয়া যায়।',
          en: 'Indian OER Platforms: DIKSHA, SWAYAM, e-Pathshala, and NPTEL offer free vetted videos, simulations, and textbooks for classrooms.',
        },
        {
          bn: 'Blended Learning ও Flipped Classroom: ছাত্ররা আগে সংক্ষিপ্ত পাঠ/ভিডিও দেখে আসবে, আর ক্লাসে হবে সমস্যা সমাধান, জ্যামিতিক মডেল ও হাতে-কলমে আলোচনা।',
          en: 'Blended & Flipped Classroom: Learners preview short resources beforehand so class time goes to hands-on problem solving and dialogue.',
        },
        {
          bn: 'ডিজিটাল নৈতিকতা ও সাইবার নিরাপত্তা: অন্যের লেখা কপি (Plagiarism) এড়িয়ে সর্বদা Creative Commons লাইসেন্স ও উৎস উল্লেখ করো এবং শিশুদের নিরাপদ ইন্টারনেট ব্যবহার শেখাও।',
          en: 'Digital Ethics & Safety: Prevent plagiarism, cite Creative Commons sources, and model healthy cyber-citizenship.',
        },
      ],
      realExample: {
        bn: '“পিথাগোরাসের উপপাদ্য” শুধু সূত্র মুখস্থ না করিয়ে GeoGebra বা রঙিন কাগজের সমকোণী ত্রিভুজের বর্গক্ষেত্র কেটে দেখাও (3² + 4² = 5²)। তারপর DIKSHA থেকে একটি ২ মিনিটের কুইজ নিয়ে সবার ধারণা যাচাই করো।',
        en: 'For Pythagoras’ theorem, pair cut-out paper squares (3² + 4² = 5²) with an interactive GeoGebra visual, then check mastery with a quick 2-minute digital quiz.',
      },
      keyTerms: [
        { term: 'TPACK', meaning: { bn: 'প্রযুক্তি, বিষয়জ্ঞান ও পাঠদান পদ্ধতির সুসমন্বিত কাঠামো।', en: 'Technological Pedagogical Content Knowledge framework.' } },
        { term: 'OER', meaning: { bn: 'বিনামূল্যে ব্যবহার ও পরিমার্জনযোগ্য মুক্ত শিক্ষা উপকরণ।', en: 'Open Educational Resources with free reuse permissions.' } },
        { term: 'Plagiarism', meaning: { bn: 'উৎস উল্লেখ না করে অন্যের লেখা বা কাজ নিজের নামে চালানো।', en: 'Uncredited copying of someone else’s intellectual work.' } },
        { term: 'Blended', meaning: { bn: 'সরাসরি শ্রেণিকক্ষ ও ডিজিটাল মাধ্যমের যৌথ পাঠদান।', en: 'Combining face-to-face warmth with digital interactivity.' } },
      ],
      examFocus: {
        bn: 'EPC3 প্র্যাকটিক্যাল ও ভাইভায় “TPACK ডায়াগ্রাম”, “Web 2.0 টুলস” এবং “Creative Commons লাইসেন্স (CC BY, CC BY-NC)” সম্পর্কে স্পষ্ট প্রশ্ন করা হয়—উদাহরণসহ তৈরি রাখো।',
        en: 'Viva examiners often ask to draw TPACK, name Web 2.0 tools, and explain Creative Commons licenses—prepare real examples from your slide deck.',
      },
      summaryTakeaway: {
        bn: 'প্রযুক্তি কখনো শিক্ষককে প্রতিস্থাপন করে না—বরং সচেতন শিক্ষকের হাতে এটি শেখার আনন্দ বহুগুণ বাড়িয়ে দেয়।',
        en: 'Technology never replaces a caring teacher—it multiplies clarity, reach, and curiosity.',
      },
      classroomTip: {
        bn: 'ব্ল্যাকবোর্ডে ৪৫° কোণে দাঁড়িয়ে বড় ও স্পষ্ট অক্ষরে লেখো যাতে ছাত্রদের দিকে দৃষ্টি-সংযোগ বজায় থাকে।',
        en: 'Stand at roughly 45° while writing neatly on the board to keep eye contact and discipline.',
      },
      practicumLink: {
        bn: 'কলেজের ICT Lab ও Micro-Teaching Studio-তে ৫টি দক্ষতা চর্চা, PPT/E-Content ও ব্লগ তৈরি জমা দিতে হবে।',
        en: 'Complete 5 simulated micro-lessons in the Studio and build an E-Content deck in the ICT Lab.',
      },
    },
  },
  {
    id: 'sonali_paul',
    name: { bn: 'সোনালী পাল', en: 'Mrs. Sonali Paul' },
    role: { bn: 'সহকারী অধ্যাপিকা (ভিত্তি কোর্স)', en: 'Asst. Prof. (Foundation)' },
    subject: { bn: 'অন্তর্ভুক্তিমূলক শিক্ষা ও সমাজ', en: '1.4.6 / 1.4.10 · Inclusive Ed. & Society' },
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
        bn: 'আজকের ক্লাসে আমরা গভীরভাবে দেখব—একটি বিদ্যালয় কীভাবে সত্যিকারের অন্তর্ভুক্তিমূলক (Inclusive) ও লিঙ্গ-সংবেদনশীল (Gender-Equitable) হয়ে উঠতে পারে। কোনো শিশুই যেন তার শারীরিক ভিন্নতা, ভাষা, লিঙ্গ বা পারিবারিক অবস্থানের কারণে পিছিয়ে না পড়ে।',
        en: 'Today we examine how schools become genuinely inclusive and gender-equitable so no learner is left behind due to disability, language, gender, or socio-economic background.',
      },
      learningObjectives: [
        {
          bn: 'Integration বনাম Inclusion এবং RPwD Act 2016-এর মূল অধিকারগুলো স্পষ্ট করতে পারবে।',
          en: 'Contrast integration with true inclusion and explain RPwD Act 2016 rights.',
        },
        {
          bn: 'UDL-এর ৩টি স্তম্ভ ব্যবহার করে প্রতিটি শিশুর উপযোগী পাঠ তৈরি করতে পারবে।',
          en: 'Apply UDL’s 3 pillars to design barrier-free lessons for diverse learners.',
        },
        {
          bn: 'পাঠ্যবই ও শ্রেণিকক্ষের Hidden Curriculum-এ লুকানো লিঙ্গ-বৈষম্য শনাক্ত করতে পারবে।',
          en: 'Spot gender stereotypes in textbooks and the hidden curriculum.',
        },
      ],
      keyPoints: [
        {
          bn: 'RPwD Act 2016: ভারতে ২১ ধরনের প্রতিবন্ধকতা স্বীকৃত (যেমন Dyslexia, Autism, Hearing/Visual Impairment)—প্রতিটি শিশুর বাধামুক্ত পরিবেশে সমান শিক্ষার আইনি অধিকার নিশ্চিত।',
          en: 'RPwD Act 2016: Recognizes 21 disability categories (including Dyslexia, Autism, Visual/Hearing Impairments) with legally protected inclusive education rights.',
        },
        {
          bn: 'Exclusion → Segregation → Integration → Inclusion: অন্তর্ভুক্তিমূলক শিক্ষায় শিশুকে সিস্টেমের সাথে মানিয়ে নিতে বলা হয় না; বরং বিদ্যালয়ই শিশুর চাহিদা অনুযায়ী নিজেকে মানিয়ে নেয়।',
          en: 'True Inclusion: Instead of forcing the child to adapt to rigid rules, the school adapts pedagogy, space, and assessment to welcome every child.',
        },
        {
          bn: 'UDL-এর ৩ স্তম্ভ (Universal Design for Learning): (১) Multiple Means of Engagement (কৌতূহল), (২) Representation (ছবি, অডিও, স্পর্শে উপস্থাপনা), (৩) Action & Expression (লেখা, বলা বা মডেলে প্রকাশ)।',
          en: 'UDL’s 3 Pillars: Multiple means of Engagement, Representation (visual/audio/tactile), and Action/Expression (writing, speaking, or creating).',
        },
        {
          bn: 'IEP (Individualized Education Plan): বিশেষ চাহিদাসম্পন্ন প্রতিটি শিশুর বর্তমান সামর্থ্য, বাস্তবসম্মত লক্ষ্য, সহায়ক উপকরণ ও মূল্যায়ন ছাড় লিখিতভাবে নির্ধারণ করার পরিকল্পনা।',
          en: 'IEP (Individualized Education Plan): Personalized roadmap recording strengths, realistic goals, assistive tools, and flexible assessment.',
        },
        {
          bn: 'Sex vs. Gender ও Socialization: Sex জৈবিক, আর Gender সমাজ-নির্মিত প্রত্যাশা—পাঠ্যবইয়ে “মা রান্না করেন, বাবা অফিস যান” ধরনের একপেশে ছবি ভেঙে সমান অংশগ্রহণের উদাহরণ দিতে হবে।',
          en: 'Sex vs. Gender: Sex is biological while gender roles are socially learned—teachers actively challenge textbook stereotypes in classroom stories.',
        },
        {
          bn: 'Hidden Curriculum: আনুষ্ঠানিক বইয়ের বাইরেও শিক্ষকের সমান আচরণ, দলবদ্ধ কাজ, র‍্যাম্প-সহ শৌচাগার ও পারস্পরিক শ্রদ্ধা থেকেই শিশুরা প্রকৃত মানবিকতা শেখে।',
          en: 'Hidden Curriculum: Everyday teacher fairness, accessible spaces, and respectful peer culture teach empathy deeper than any chapter.',
        },
      ],
      realExample: {
        bn: 'ক্লাসে যদি একজন মৃদু দৃষ্টিসমস্যাযুক্ত শিশু এবং একজন ডিসলেক্সিক শিক্ষার্থী থাকে, তবে বোর্ডের লেখা বড় ও স্পষ্ট রাখো, প্রশ্নোত্তর মৌখিকভাবেও বলো, এবং সহপাঠী সহায়তা (Buddy System) তৈরি করো যাতে সবাই একই আনন্দে অংশ নিতে পারে।',
        en: 'When supporting a learner with low vision and one with dyslexia, use high-contrast large board text, read prompts aloud, and pair peers gently through a supportive buddy system.',
      },
      keyTerms: [
        { term: 'UDL', meaning: { bn: 'সবার শেখার ধরন মাথায় রেখে বাধামুক্ত পাঠ পরিকল্পনা।', en: 'Universal Design for Learning—flexible, inclusive lesson design.' } },
        { term: 'IEP', meaning: { bn: 'বিশেষ চাহিদাসম্পন্ন শিশুর ব্যক্তিগত শিক্ষা পরিকল্পনা।', en: 'Individualized Education Plan tailored to one learner’s goals.' } },
        { term: 'SLD', meaning: { bn: 'নির্দিষ্ট শিখন অক্ষমতা (যেমন Dyslexia, Dyscalculia, Dysgraphia)।', en: 'Specific Learning Disabilities such as Dyslexia or Dyscalculia.' } },
        { term: 'Gender Audit', meaning: { bn: 'পাঠ্যবই বা বিদ্যালয়ের পরিবেশে লিঙ্গ-সমতার পর্যালোচনা।', en: 'Structured review checking textbooks and practices for gender fairness.' } },
      ],
      examFocus: {
        bn: 'সেমিস্টার ৪ পরীক্ষায় “RPwD Act 2016”, “Inclusion vs Integration” এবং “বিদ্যালয়ে লিঙ্গ-বৈষম্য দূরীকরণে শিক্ষকের ভূমিকা” অত্যন্ত গুরুত্বপূর্ণ প্রশ্ন।',
        en: 'Expect exam questions on RPwD Act 2016, Inclusion vs. Integration, and the teacher’s role in dismantling gender bias.',
      },
      summaryTakeaway: {
        bn: 'বৈচিত্র্য কোনো সমস্যা নয়—বৈচিত্র্যই শ্রেণিকক্ষের সবচেয়ে বড় সৌন্দর্য ও শক্তি।',
        en: 'Diversity is never a problem to fix—it is the richest strength of any classroom.',
      },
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
    name: { bn: 'দেবব্রত বৈষ্ণব', en: 'Mr. Debabrata Baishnab' },
    role: { bn: 'সহকারী অধ্যাপক (ইতিহাস)', en: 'Asst. Prof. (History)' },
    subject: { bn: 'মূল্যায়ন, ইতিহাস ও ইন্টার্নশিপ', en: '1.2.9 / 1.3.7B · Assessment & History' },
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
        bn: 'আজকের ক্লাসে আমরা শিখব—পরীক্ষা মানে কেবল নম্বর দেওয়া নয়, বরং শিশুর শেখার অগ্রগতি ও দুর্বলতা নির্ভুলভাবে বোঝা। পাশাপাশি ব্লুম’স ট্যাক্সোনমি, প্রশ্নপত্রের ব্লু-প্রিন্ট, নির্ভরযোগ্যতা-বৈধতা, কর্মমূলক গবেষণা ও ১৬ সপ্তাহের স্কুল ইন্টার্নশিপের কৌশল আয়ত্ত করব।',
        en: 'Today we reframe assessment as a compass for growth—covering Bloom’s Taxonomy, Achievement Test blueprints, validity/reliability, Action Research, and the 16-week school internship.',
      },
      learningObjectives: [
        {
          bn: 'Assessment FOR, OF এবং AS Learning-এর পার্থক্য স্পষ্ট করতে পারবে।',
          en: 'Differentiate Assessment FOR, OF, and AS Learning with school examples.',
        },
        {
          bn: 'Revised Bloom’s Taxonomy মেনে সুষম Blue Print ও Rubric তৈরি করতে পারবে।',
          en: 'Construct a balanced Blueprint and grading Rubric using Bloom’s Taxonomy.',
        },
        {
          bn: 'Action Research চক্র ও ৬০টি Learning Design-এর বাস্তব প্রস্তুতি নিতে পারবে।',
          en: 'Plan an Action Research cycle and organize the 60-LD internship portfolio.',
        },
      ],
      keyPoints: [
        {
          bn: 'Revised Bloom’s Taxonomy (Anderson & Krathwohl): Remember → Understand → Apply → Analyze → Evaluate → Create—প্রশ্নপত্রে শুধু স্মরণ নয়, বিশ্লেষণ ও সৃজনশীল প্রশ্নও থাকা চাই।',
          en: 'Revised Bloom’s Taxonomy: Remember → Understand → Apply → Analyze → Evaluate → Create—great tests assess higher-order thinking, not mere recall.',
        },
        {
          bn: 'Assessment FOR vs. OF vs. AS Learning: চলাকালীন উন্নতির জন্য Formative (FOR), চূড়ান্ত ফলাফলের জন্য Summative (OF), আর শিক্ষার্থীর স্ব-মূল্যায়নের জন্য AS Learning।',
          en: 'FOR / OF / AS Learning: Formative guides daily growth (FOR), Summative certifies mastery (OF), and self-reflection builds autonomy (AS).',
        },
        {
          bn: 'সুন্দর অভীক্ষার বৈশিষ্ট্য (Test Qualities): Validity (যে উদ্দেশ্যে পরীক্ষা তা মাপছে কি না), Reliability (ধারাবাহিক ফল), Objectivity (নিরপেক্ষতা) ও Usability।',
          en: 'Qualities of a Good Test: Validity (measures what it intends), Reliability (consistent results), Objectivity (bias-free scoring), and Usability.',
        },
        {
          bn: 'Blue Print ও Rubric: ব্লু-প্রিন্ট নিশ্চিত করে সব অধ্যায় ও দক্ষতা থেকে সমানুপাতিক প্রশ্ন এসেছে; আর রুব্রিক প্রজেক্ট, মৌখিক বা চার্ট মূল্যায়নকে সম্পূর্ণ স্বচ্ছ রাখে।',
          en: 'Blueprints & Rubrics: Blueprints balance topics and difficulty; Rubrics make project and oral grading clear and fair.',
        },
        {
          bn: 'Diagnostic ও Remedial Teaching: নির্ণায়ক অভীক্ষার (Diagnostic Test) মাধ্যমে শিক্ষার্থীর নির্দিষ্ট দুর্বলতা খুঁজে বের করে অতিরিক্ত সহায়ক ক্লাস (Remedial) নেওয়া হয়।',
          en: 'Diagnostic & Remedial Cycle: Pinpoint exact learning gaps first, then deliver targeted remedial support instead of repeating the whole chapter.',
        },
        {
          bn: 'Action Research চক্র: Plan → Act → Observe → Reflect—শ্রেণিকক্ষের আসল সমস্যা (যেমন বানান ভুল বা অনুপস্থিতি) বৈজ্ঞানিকভাবে সমাধানের পদ্ধতি।',
          en: 'Action Research Cycle (Plan → Act → Observe → Reflect) turns everyday classroom puzzles into evidence-based improvement.',
        },
      ],
      realExample: {
        bn: 'নবম শ্রেণির অর্ধবার্ষিক পরীক্ষার পর দেখা গেল ১৫ জন ছাত্র শতকরার অঙ্কে ভুল করছে। পুরো বই আবার না পড়িয়ে একটি ছোট Diagnostic Test নাও—যদি দেখা যায় ভগ্নাংশ-দশমিকের রূপান্তরে ঘাটতি আছে, তবে শুধু ওই ধাপেই ৩টি Remedial অনুশীলনী দাও।',
        en: 'When 15 students miss percentage problems, run a quick Diagnostic Test—if fraction-to-decimal conversion is the real bottleneck, give targeted remedial practice on that exact step.',
      },
      keyTerms: [
        { term: 'Validity', meaning: { bn: 'অভীক্ষাটি যা পরিমাপের জন্য তৈরি, ঠিক তাই মাপছে কি না।', en: 'Degree to which a test truly measures its intended construct.' } },
        { term: 'Reliability', meaning: { bn: 'একই পরিস্থিতিতে বারবার সমান ও নির্ভরযোগ্য ফল দেওয়ার ক্ষমতা।', en: 'Consistency and stability of test scores across attempts.' } },
        { term: 'Rubric', meaning: { bn: 'মানদণ্ড অনুযায়ী নম্বর বণ্টনের স্বচ্ছ মূল্যায়ন তালিকা।', en: 'Criteria-based scoring guide for fair project/oral grading.' } },
        { term: 'Blue Print', meaning: { bn: 'বিষয়বস্তু ও উদ্দেশ্য অনুযায়ী প্রশ্নপত্রের ত্রিমাত্রিক নকশা।', en: 'Three-way table mapping topics, objectives, and question types.' } },
      ],
      examFocus: {
        bn: 'Semester 3-এর ৬০টি LD ও Achievement Test ফাইলে একটি পূর্ণাঙ্গ ৩D Blue Print (Objective × Content × Question Form) এবং Mean, Median, SD-এর হিসাব অবশ্যই নির্ভুলভাবে করো।',
        en: 'Double-check your 3D Blueprint weights and basic statistics (Mean, Median, SD) before your Semester 3 external viva.',
      },
      summaryTakeaway: {
        bn: 'মূল্যায়নের লক্ষ্য ছাত্রকে ভয় দেখানো নয়—মূল্যায়ন হলো ছাত্র ও শিক্ষক উভয়ের উন্নতির আয়না।',
        en: 'Assessment should never intimidate learners—it is a mirror that helps both student and teacher grow.',
      },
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
    name: { bn: 'গোবিন্দ সাঁতরা', en: 'Mr. Gobinda Santra' },
    role: { bn: 'গ্রন্থাগারিক (লাইব্রেরি সায়েন্স)', en: 'Librarian (Library Science)' },
    subject: { bn: 'পঠন-পাঠন, গবেষণা ও গ্রন্থাগার বিজ্ঞান', en: '1.1 EPC1 / 1.1.5 · Reading & Library Science' },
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
        bn: 'আজকের ক্লাসে আমরা গভীর ও সমালোচনামূলক পঠন কৌশল (SQ3R, Skimming, Scanning), প্রতিফলনমূলক ডায়েরি (Reflective Journal) এবং আন্তঃবিভাগীয় জ্ঞানের (Interdisciplinary Knowledge) গুরুত্ব বুঝব।',
        en: 'Today we master active academic reading strategies (SQ3R, Skimming, Scanning), reflective journaling, and interdisciplinary connections across school subjects.',
      },
      learningObjectives: [
        {
          bn: 'উদ্দেশ্য অনুযায়ী Skimming, Scanning ও Intensive Reading বেছে নিতে পারবে।',
          en: 'Select Skimming, Scanning, or Intensive Reading to match a reading goal.',
        },
        {
          bn: 'SQ3R পদ্ধতি ও Reflective Journal লিখে পাঠের গভীর বিশ্লেষণ করতে পারবে।',
          en: 'Apply SQ3R and structured reflective journaling to academic texts.',
        },
      ],
      keyPoints: [
        {
          bn: 'SQ3R পঠন কৌশল: Survey (একনজরে দেখা) → Question (প্রশ্ন তৈরি) → Read (মনোযোগ দিয়ে পড়া) → Recite (নিজের ভাষায় বলা) → Review (পুনরালোচনা)।',
          en: 'SQ3R Method: Survey → Question → Read → Recite → Review turns passive reading into durable memory.',
        },
        {
          bn: 'Skimming vs. Scanning: পুরো লেখার মূল ভাব দ্রুত বুঝতে Skimming, আর নির্দিষ্ট তারিখ, নাম বা সূত্র খুঁজে বের করতে Scanning।',
          en: 'Skimming vs. Scanning: Skimming captures the overall gist quickly; Scanning locates exact dates, figures, or terms.',
        },
        {
          bn: 'আন্তঃবিভাগীয় দৃষ্টিভঙ্গি: বিজ্ঞান, ভূগোল, ইতিহাস ও সাহিত্যের জ্ঞান আলাদা বাক্সে নয়—বাস্তব সমস্যা (যেমন জলবায়ু পরিবর্তন বা জনস্বাস্থ্য) বোঝাতে সব বিষয় একসাথে কাজ করে।',
          en: 'Interdisciplinary Lens: Real themes like climate or health bridge science, geography, history, and literature together.',
        },
        {
          bn: 'Reflective Journal: প্রতিটি বই বা ক্লাস শেষে (১) আমি কী শিখলাম, (২) কী প্রশ্ন জাগল, (৩) স্কুলে কীভাবে কাজে লাগাব—এই ৩টি অংশে নোট রাখো।',
          en: 'Reflective Journaling: Record (1) Key takeaway, (2) Open question, and (3) Classroom application after every reading.',
        },
        {
          bn: 'EPC 1–4 কাঠামো: Reading & Reflecting (EPC1), Drama & Art (EPC2), ICT (EPC3) ও Yoga/Self (EPC4)—এই চারটিই একজন পরিপূর্ণ শিক্ষক গড়ে তোলে।',
          en: 'EPC 1–4 Pillars: Reading, Drama/Art, ICT, and Yoga/Self round out a reflective, creative educator.',
        },
      ],
      realExample: {
        bn: 'লাইব্রেরি থেকে একটি শিক্ষামূলক প্রবন্ধ নিয়ে প্রথমে ৫ মিনিটে শিরোনাম ও সারাংশ পড়ে মূল প্রশ্ন তৈরি করো (Skimming + Survey), তারপর গুরুত্বপূর্ণ উদ্ধৃতি দাগিয়ে নিজের ভাষায় ১ পাতার Book Review লেখো।',
        en: 'Pick a library essay, spend 5 minutes surveying headings to draft questions, then read closely and write a one-page reflective book review in your own voice.',
      },
      keyTerms: [
        { term: 'SQ3R', meaning: { bn: 'গভীর পঠনের ৫-ধাপ বৈজ্ঞানিক কৌশল।', en: 'Five-step active reading strategy for comprehension.' } },
        { term: 'Skimming', meaning: { bn: 'দ্রুত মূল ভাব ধরার পঠন কৌশল।', en: 'Rapid reading to grasp the main idea of a text.' } },
        { term: 'Scanning', meaning: { bn: 'নির্দিষ্ট তথ্য বা তারিখ খোঁজার পঠন কৌশল।', en: 'Targeted reading to locate specific facts or dates.' } },
      ],
      examFocus: {
        bn: 'EPC1 প্র্যাকটিকাম ফাইলে কেবল সারাংশ কপি না করে নিজের সমালোচনামূলক মতামত ও শ্রেণিকক্ষ প্রয়োগ অবশ্যই যোগ করো।',
        en: 'Avoid copying summaries in EPC1—examiners reward genuine personal reflection and classroom links.',
      },
      summaryTakeaway: {
        bn: 'যে শিক্ষক নিয়মিত পড়েন ও ভাবেন, তাঁর ক্লাসে কখনো জ্ঞানের উৎস শুকিয়ে যায় না।',
        en: 'A teacher who reads widely and reflects deeply keeps every classroom alive with fresh insight.',
      },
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
  {
    id: 'prasanta_maiti',
    name: { bn: 'প্রশান্ত মাইতি', en: 'Mr. Prasanta Maiti' },
    role: { bn: 'সহকারী অধ্যাপক (বিজ্ঞান ও টিএলএম)', en: 'Asst. Prof. (Science & TLM)' },
    subject: { bn: 'বিজ্ঞান ও শিক্ষা উপকরণ (টিএলএম)', en: '1.2.7A · Science Pedagogy & TLM' },
    gender: 'male',
    appearanceSkin: '#C9966E',
    appearanceHair: '#1E293B',
    appearanceTop: '#0284C7',
    appearanceBottom: '#1E293B',
    accent: '#BAE6FD',
    outfit: 'shirt_pants',
    hairStyle: 'short',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: true,
    propInHand: 'notebook',
    lecture: {
      courseCodes: '1.2.7A (Science Pedagogy) · Low-Cost TLM Lab',
      creditsAndMarks: '2 Credits · 50 Marks',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা অনুসন্ধানভিত্তিক বিজ্ঞান পাঠদান (Inquiry-Based Science), বৈজ্ঞানিক দৃষ্টিভঙ্গি গঠন এবং শূন্য বা কম খরচের স্থানীয় উপকরণ দিয়ে কার্যকর TLM (Teaching-Learning Material) তৈরির পদ্ধতি শিখব।',
        en: 'Today we explore inquiry-based science teaching, fostering scientific temper, and crafting high-impact low-cost Teaching-Learning Materials from everyday local items.',
      },
      learningObjectives: [
        { bn: 'বৈজ্ঞানিক পদ্ধতির ধাপগুলো (পর্যবেক্ষণ → অনুমান → পরীক্ষা → সিদ্ধান্ত) ক্লাসে প্রয়োগ করতে পারবে।', en: 'Apply the scientific method steps in live school demonstrations.' },
        { bn: 'পুনর্ব্যবহৃত স্থানীয় উপকরণ থেকে কম খরচের কার্যকর TLM মডেল বানাতে পারবে।', en: 'Design affordable, durable TLM models from local recycled items.' },
      ],
      keyPoints: [
        { bn: 'অনুসন্ধানভিত্তিক শিখন: উত্তর বলে না দিয়ে প্রশ্ন জাগাও—শিক্ষার্থী নিজেই পর্যবেক্ষণ ও পরীক্ষা করে সত্য আবিষ্কার করবে।', en: 'Inquiry-Based Learning: Spark questions first so learners discover principles through direct observation.' },
        { bn: 'এডগার ডেলের অভিজ্ঞতার শঙ্কু (Cone of Experience): শুধু পড়া বা শোনার চেয়ে নিজে হাতে পরীক্ষা করলে শিখন অনেক দীর্ঘস্থায়ী হয়।', en: 'Edgar Dale’s Cone of Experience: Hands-on doing yields dramatically stronger retention than passive listening.' },
        { bn: 'স্থানীয় ও কম খরচের উপকরণ: ফেলে দেওয়া প্লাস্টিক বোতল, কার্ডবোর্ড, চুম্বক ও গাছের পাতা দিয়ে ফুসফুসের মডেল বা পেরিস্কোপ বানানো যায়।', en: 'Low-Cost Local TLMs: Recycled bottles, cardboard, and leaves become vivid lung models, circuits, and periscopes.' },
        { bn: 'নিরাপত্তা ও পর্যবেক্ষণ খাতা: ল্যাবরেটরিতে নিয়ম মেনে চলা, পরিমাপ নির্ভুলভাবে লেখা এবং ভুল ফলাফল থেকেও শেখার অভ্যাস গড়ো।', en: 'Lab Safety & Logging: Teach safety habits, accurate measurements, and honest recording of observations.' },
      ],
      realExample: {
        bn: 'বায়ুর চাপ বোঝাতে দামী যন্ত্রের দরকার নেই—একটি গ্লাসে জল ভরে পোস্টকার্ড ঢেকে উল্টে ধরো! কার্ডটি না পড়ে আটকে থাকা দেখে পুরো ক্লাস কৌতূহলে প্রশ্ন করবে।',
        en: 'To teach air pressure with zero cost, invert a water-filled glass covered with a postcard—the suspended card instantly captures every student’s curiosity.',
      },
      keyTerms: [
        { term: 'TLM', meaning: { bn: 'শিখন-শিক্ষণ উপকরণ যা বিমূর্ত ধারণা সহজ করে।', en: 'Teaching-Learning Material making abstract ideas concrete.' } },
        { term: 'Hypothesis', meaning: { bn: 'পরীক্ষার আগে তৈরি যুক্তিনির্ভর সম্ভাব্য অনুমান।', en: 'Testable educated guess formed before an experiment.' } },
      ],
      examFocus: {
        bn: 'প্র্যাকটিক্যাল ভাইভায় প্রতিটি TLM-এর “শিখন উদ্দেশ্য, তৈরির খরচ এবং কোন শ্রেণির কোন অধ্যায়ে ব্যবহৃত হবে” তা পরিষ্কার করে বলতে হয়।',
        en: 'During viva, clearly state each TLM’s learning objective, cost, and target class chapter.',
      },
      summaryTakeaway: {
        bn: 'সেরা বিজ্ঞান ল্যাব কোনো দামী কাঁচঘর নয়—প্রকৃতি ও আমাদের চারপাশের জগৎই সবচেয়ে বড় পরীক্ষাগার।',
        en: 'The finest science lab is not an expensive room—nature and everyday life are our best laboratory.',
      },
      classroomTip: {
        bn: 'ক্লাসে সূত্র মুখস্থ না করিয়ে একটি ছোট পরীক্ষা করে দেখাও।',
        en: 'Demonstrate a short experiment before stating a formula.',
      },
      practicumLink: {
        bn: 'বিজ্ঞান ও টিএলএম প্র্যাকটিকাম ফাইলে ৫টি মডেলের ছবি ও বিবরণ দাও।',
        en: 'Include 5 low-cost TLM models in your practicum file.',
      },
    },
  },
  {
    id: 'partha_das',
    name: { bn: 'পার্থ দাস', en: 'Mr. Partha Das' },
    role: { bn: 'সহকারী অধ্যাপক (অণু-শিক্ষণ)', en: 'Asst. Prof. (Micro-Teaching)' },
    subject: { bn: 'অণু-শিক্ষণ ও পাঠদান দক্ষতা', en: '1.2.7A · Micro-Teaching Skills' },
    gender: 'male',
    appearanceSkin: '#C69168',
    appearanceHair: '#18181B',
    appearanceTop: '#B45309',
    appearanceBottom: '#1F2937',
    accent: '#FDE68A',
    outfit: 'sweater_shirt',
    hairStyle: 'parted',
    hasGlasses: false,
    hasBeard: true,
    hasLanyard: false,
    propInHand: 'chalk',
    lecture: {
      courseCodes: '1.2.7A · Simulation & Micro-Teaching',
      creditsAndMarks: '2 Credits · 50 Marks',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা ৩৬ মিনিটের মাইক্রো-টিচিং চক্র, ৫টি মূল পাঠদান দক্ষতা (Teaching Skills) এবং আত্মবিশ্বাসী শ্রেণিকক্ষ উপস্থিতির সূক্ষ্ম কৌশল হাতে-কলমে চর্চা করব।',
        en: 'Today we practice the structured 36-minute micro-teaching cycle, five foundational teaching skills, and composed classroom body language.',
      },
      learningObjectives: [
        { bn: '৩৬ মিনিটের মাইক্রো-টিচিং চক্রের প্রতিটি ধাপ সঠিকভাবে মেনে চলতে পারবে।', en: 'Follow every phase and timing of the 36-minute micro-teaching cycle.' },
        { bn: 'পাঠদানকালে Stimulus Variation, Reinforcement ও Board Skill-এর সমন্বয় করতে পারবে।', en: 'Blend stimulus variation, reinforcement, and neat board work seamlessly.' },
      ],
      keyPoints: [
        { bn: 'পূর্ণাঙ্গ ৩৬ মিনিটের চক্র: পাঠদান ৬ মিনিট → ফিডব্যাক ৬ মিনিট → পুনঃপরিকল্পনা ১২ মিনিট → পুনঃপাঠদান ৬ মিনিট → পুনঃফিডব্যাক ৬ মিনিট।', en: 'Full 36m Cycle: Teach 6m → Feedback 6m → Re-plan 12m → Re-teach 6m → Re-feedback 6m.' },
        { bn: 'মনোযোগ আকর্ষণ (Set Induction): গল্প, ছবি বা কৌতূহলী প্রশ্ন দিয়ে প্রথম ৬০ সেকেন্ডেই পুরো ক্লাসের মনোযোগ টেনে নাও।', en: 'Set Induction: Capture curiosity within the opening 60 seconds using a story, visual, or puzzle.' },
        { bn: 'প্রশ্নোত্তর ও উৎসাহদান (Questioning & Reinforcement): “কেন” ও “কীভাবে” ধরনের প্রশ্ন করো এবং শিক্ষার্থীর সঠিক চেষ্টায় হাসিমুখে উৎসাহ দাও।', en: 'Questioning & Reinforcement: Ask open “why/how” questions and praise genuine student effort warmly.' },
        { bn: 'বোর্ডে লেখা ও Stimulus Variation: ৪৫° কোণে দাঁড়িয়ে বড়, পরিষ্কার অক্ষরে লেখো এবং কণ্ঠের স্বর ও অবস্থান পরিবর্তন করে একঘেয়েমি কাটাও।', en: 'Board Skill & Stimulus Variation: Write neatly at 45° and vary tone, pacing, and position to keep attention alive.' },
      ],
      realExample: {
        bn: 'শুধু “আজ আমরা নদী পড়ব” না বলে হাতে একটি গ্লাস জল নিয়ে জিজ্ঞেস করো—এই জল সাগর থেকে মেঘ হয়ে আবার মাঠে ফিরে আসে কীভাবে? এই ৩০ সেকেন্ডেই তোমার Set Induction সফল!',
        en: 'Instead of saying “Today we study rivers,” hold a glass of water and ask how it traveled from the sea through clouds to our fields—instant Set Induction!',
      },
      keyTerms: [
        { term: 'Set Induction', meaning: { bn: 'পাঠের শুরুতে পূর্বজ্ঞান ও মনোযোগ জাগানোর কৌশল।', en: 'Opening technique that sparks attention and connects prior knowledge.' } },
        { term: 'Reinforcement', meaning: { bn: 'ইতিবাচক প্রশংসা বা ইঙ্গিতে শিক্ষার্থীর আত্মবিশ্বাস বাড়ানো।', en: 'Verbal or non-verbal encouragement strengthening student participation.' } },
      ],
      examFocus: {
        bn: 'মাইক্রো-টিচিং ফাইলে প্রতিটি দক্ষতার “উপাদানসমূহ (Components)” ও পর্যবেক্ষণ ছক (Observation Schedule) সঠিকভাবে পূরণ করো।',
        en: 'Ensure every skill sheet lists its exact components and tallied peer-observation schedule.',
      },
      summaryTakeaway: {
        bn: 'ছোট ছোট দক্ষতা নিখুঁত করলেই একদিন তুমি বড় ক্লাসরুমে আত্মবিশ্বাসী ও প্রিয় শিক্ষক হয়ে উঠবে।',
        en: 'Mastering small teaching habits in miniature builds effortless poise inside full classrooms.',
      },
      classroomTip: {
        bn: 'শিক্ষার্থীর সঠিক উত্তরে হাসিমুখে উৎসাহ দাও ও ভুল উত্তরে পথ দেখাও।',
        en: 'Reinforce correct answers warmly and guide misconceptions gently.',
      },
      practicumLink: {
        bn: 'মাইক্রো-টিচিং স্টুডিওতে ৫টি স্কিল অনুশীলন সম্পন্ন করো।',
        en: 'Complete all 5 micro-teaching skills in the studio.',
      },
    },
  },
  {
    id: 'piyali_bag',
    name: { bn: 'পিয়ালী বাগ', en: 'Ms. Piyali Bag' },
    role: { bn: 'সহকারী অধ্যাপিকা (চারুকলা ও নাটক)', en: 'Asst. Prof. (Art, Drama & EPC 2)' },
    subject: { bn: 'সংগীত, নাটক, চারুকলা ও পাঠ পরিকল্পনা', en: 'EPC 2 · Drama & Art in Education' },
    gender: 'female',
    appearanceSkin: '#DCAD87',
    appearanceHair: '#1C1917',
    appearanceTop: '#7E22CE',
    appearanceBottom: '#FAF7F0',
    accent: '#E9D5FF',
    outfit: 'saree',
    hairStyle: 'bun',
    hasGlasses: false,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'notebook',
    lecture: {
      courseCodes: '1.2 EPC2 (Drama & Art in Education)',
      creditsAndMarks: '2 Credits · 50 Marks',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা জানব কীভাবে রবীন্দ্রসংগীত, আলপনা, পুতুলনাচ, ভূমিকা অভিনয় (Role Play) ও সৃজনশীল চারুকলা ব্যবহার করে কঠিন পাঠ্যবইকেও শিশুর কাছে আনন্দময় ও স্মরণীয় করে তোলা যায়।',
        en: 'Today we discover how music, alpana, puppetry, role play, and visual arts transform dry lessons into joyful, memorable learning experiences.',
      },
      learningObjectives: [
        { bn: 'ইতিহাস, বাংলা বা বিজ্ঞানের অধ্যায়ে নাট্য ও শিল্পকলা যুক্ত করতে পারবে।', en: 'Integrate drama and visual art meaningfully into core subjects.' },
        { bn: 'শিশুদের জড়তা কাটাতে দলগত গান, ছড়া ও গল্প বলার কৌশল প্রয়োগ করতে পারবে।', en: 'Use rhymes, songs, and storytelling to dissolve classroom shyness.' },
      ],
      keyPoints: [
        { bn: 'ভূমিকা অভিনয় (Role Play): ইতিহাস, সাহিত্য বা সামাজিক সচেতনতার বিষয় চরিত্রাভিনয়ের মাধ্যমে শেখালে সহমর্মিতা ও বোঝাপড়া গভীর হয়।', en: 'Role Play: Stepping into historical or literary characters builds lasting empathy and comprehension.' },
        { bn: 'দৃশ্যকলা ও আলপনা: রঙিন আলপনা, কোলাজ ও নকশার মাধ্যমে প্রতিসাম্য, জ্যামিতি ও বাংলার লোকসংস্কৃতি সহজে শেখানো যায়।', en: 'Visual Art & Alpana: Patterns, collage, and sketching connect seamlessly with geometry and Bengal heritage.' },
        { bn: 'দলগত সংগীত ও ছড়া: লাজুক শিশুরাও ছন্দে ও সুরে অংশ নিতে ভালোবাসে—এটি ক্লাসের ভয় ও জড়তা মুহূর্তেই কাটিয়ে দেয়।', en: 'Music & Rhymes: Group singing lowers anxiety and invites quiet learners to participate joyfully.' },
        { bn: 'পুতুলনাচ ও গল্পকথন: প্রাথমিক স্তরে নৈতিক শিক্ষা, পরিবেশ সচেতনতা ও ভাষার উন্নয়নে পুতুলনাচ অসাধারণ কার্যকর মাধ্যম।', en: 'Puppetry & Storytelling: Captures young imaginations while teaching language, values, and environmental care.' },
      ],
      realExample: {
        bn: 'বিদ্যাসাগর বা স্বাধীনতা সংগ্রামের অধ্যায় শুধু রিডিং না পড়িয়ে ৩ জন ছাত্রকে সংক্ষিপ্ত সংলাপ দিয়ে অভিনয় করতে বলো—দেখবে পুরো ক্লাস নিঃশ্বাস ধরে দেখছে এবং সব তথ্য মনে রেখেছে!',
        en: 'Stage a 3-minute student dialogue when teaching Vidyasagar or Bengal’s freedom movement—the entire class remembers every key idea effortlessly.',
      },
      keyTerms: [
        { term: 'Role Play', meaning: { bn: 'কোনো চরিত্রে অভিনয় করে অভিজ্ঞতামূলক শিখন।', en: 'Experiential acting out of a role or scenario.' } },
        { term: 'Aesthetic', meaning: { bn: 'সৌন্দর্যবোধ ও সৃজনশীল উপলব্ধির বিকাশ।', en: 'Cultivating sensitivity to beauty, rhythm, and creative expression.' } },
      ],
      examFocus: {
        bn: 'EPC2 পোর্টফোলিওতে নিজ হাতে আঁকা আলপনা, লোকশিল্পের নমুনা, একটি নাট্য-পাণ্ডুলিপি ও প্রতিটি কাজের সংক্ষিপ্ত শিক্ষামূলক প্রতিফলন যুক্ত রাখো।',
        en: 'Include original artwork, a short drama script, and a reflection note explaining each piece’s learning value.',
      },
      summaryTakeaway: {
        bn: 'শিল্পকলা কোনো বাড়তি সাজসজ্জা নয়—এটি শিশুর হৃদয় ও বুদ্ধিকে একসাথে জাগিয়ে তোলার ভাষা।',
        en: 'Art is not classroom decoration—it is the language that awakens heart and intellect together.',
      },
      classroomTip: {
        bn: 'প্রতিটি ক্লাসের শুরুতে দুই মিনিটের ছড়া বা গল্প বলো।',
        en: 'Open lessons with a quick 2-minute story or rhyme.',
      },
      practicumLink: {
        bn: 'সেমিস্টার ২-এর ইপিসি ২ পোর্টফোলিওতে আলপনা ও নাট্য-পাণ্ডুলিপি জমা দাও।',
        en: 'Submit your drama script and art sheets for EPC 2.',
      },
    },
  },
  {
    id: 'sankar_maiti',
    name: { bn: 'শঙ্কর প্রসাদ মাইতি', en: 'Mr. Sankar Prasad Maiti' },
    role: { bn: 'সহকারী অধ্যাপক (সেমিনার ও বিতর্ক)', en: 'Asst. Prof. (Seminar & Debates)' },
    subject: { bn: 'মঞ্চ উপস্থিতি, বিতর্ক ও সেমিনার', en: 'Stage Presence, Debates & Seminars' },
    gender: 'male',
    appearanceSkin: '#C7926A',
    appearanceHair: '#27272A',
    appearanceTop: '#991B1B',
    appearanceBottom: '#1E293B',
    accent: '#FECACA',
    outfit: 'blazer',
    hairStyle: 'parted',
    hasGlasses: true,
    hasBeard: false,
    hasLanyard: false,
    propInHand: 'briefcase',
    lecture: {
      courseCodes: 'Seminar Presentation & Academic Communication',
      creditsAndMarks: 'Internal Practicum',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা আত্মবিশ্বাসী মঞ্চ উপস্থিতি, স্পষ্ট উচ্চারণ, যুক্তিপূর্ণ বিতর্ক এবং প্রভাবশালী সেমিনার উপস্থাপনার বাস্তব কৌশল আয়ত্ত করব।',
        en: 'Today we build confident stage presence, clear voice projection, respectful structured debate, and impactful seminar slide presentation.',
      },
      learningObjectives: [
        { bn: 'মঞ্চভীতি কাটিয়ে স্পষ্ট ও প্রাণবন্ত কণ্ঠস্বরে উপস্থাপনা করতে পারবে।', en: 'Overcome stage fright with calm pacing and expressive voice modulation.' },
        { bn: 'সংক্ষিপ্ত, চিত্রবহুল স্লাইড ও যুক্তিনির্ভর বিতর্ক পরিচালনা করতে পারবে।', en: 'Craft uncluttered visual slides and argue positions with evidence.' },
      ],
      keyPoints: [
        { bn: 'স্পষ্ট উচ্চারণ ও Voice Modulation: একটানা একসুরে না বলে গুরুত্বপূর্ণ শব্দে সামান্য থামো ও স্বর পরিবর্তন করো যাতে শ্রোতা মনোযোগী থাকে।', en: 'Voice Modulation: Pause deliberately around key terms and vary pitch so audiences stay engaged.' },
        { bn: 'যুক্তিপূর্ণ ও শালীন বিতর্ক: বিপক্ষের বক্তব্য মনোযোগ দিয়ে শোনো, ব্যক্তিকে আক্রমণ না করে তথ্য ও যুক্তি দিয়ে মতামত দাও।', en: 'Constructive Debate: Listen closely to opposing views and counter ideas—never people—with solid evidence.' },
        { bn: 'স্লাইড নকশার নিয়ম: প্রতিটি স্লাইডে অল্প কথা, বড় ফন্ট, মূল পয়েন্ট ও স্পষ্ট চিত্র রাখো; স্লাইড দেখে হুবহু পড়ো না।', en: 'Clean Slide Design: Use generous whitespace, large fonts, concise bullets, and speak conversationally instead of reading verbatim.' },
        { bn: 'দৃষ্টি-সংযোগ ও ভঙ্গি: সোজা ও স্বচ্ছন্দ ভঙ্গিতে দাঁড়িয়ে পুরো অডিটোরিয়ামের দর্শকদের দিকে পর্যায়ক্রমে দৃষ্টি রাখো।', en: 'Eye Contact & Posture: Stand relaxed and sweep gentle eye contact across the whole room.' },
      ],
      realExample: {
        bn: 'সেমিনার শুরুতে সরাসরি সংজ্ঞা না পড়ে একটি ৩০ সেকেন্ডের বাস্তব অভিজ্ঞতা বা প্রশ্ন দিয়ে শুরু করো—তারপর মূল ৩টি পয়েন্ট বলো এবং শেষে একটি স্মরণীয় উপসংহারে শেষ করো।',
        en: 'Open your seminar with a 30-second relatable story or question, develop three crisp points, and close with one memorable takeaway.',
      },
      keyTerms: [
        { term: 'Modulation', meaning: { bn: 'কণ্ঠস্বরের ওঠানামা, গতি ও বিরতির সুসমন্বয়।', en: 'Expressive variation of pitch, volume, and pacing.' } },
        { term: 'Signposting', meaning: { bn: 'বক্তৃতার মাঝে শ্রোতাকে পরবর্তী অংশের ইঙ্গিত দেওয়া।', en: 'Clear transitions guiding listeners through your talk.' } },
      ],
      examFocus: {
        bn: 'ভাইভা ও সেমিনারে প্রশ্ন না জানলে ঘাবড়ে না গিয়ে বিনীতভাবে যুক্তিসম্মত চিন্তা প্রকাশ করো—আত্মবিশ্বাস ও সততাই সবচেয়ে বড় নম্বর আনে।',
        en: 'In viva exams, stay composed—reason aloud calmly or politely acknowledge gaps rather than guessing.',
      },
      summaryTakeaway: {
        bn: 'একজন ভালো বক্তা শুধু কথা বলেন না—তিনি শ্রোতার মনে চিন্তার আলো জ্বালিয়ে দেন।',
        en: 'A memorable speaker does not merely deliver words—they spark curiosity and clarity.',
      },
      classroomTip: {
        bn: 'কথা বলার সময় সবার দিকে পর্যায়ক্রমে দৃষ্টি-সংযোগ রাখো।',
        en: 'Maintain gentle eye contact across the whole audience.',
      },
      practicumLink: {
        bn: 'অডিটোরিয়ামে সেমিনার ও বিতর্ক পর্বে অংশগ্রহণ করো।',
        en: 'Join debates and seminar tasks in the Auditorium.',
      },
    },
  },
  {
    id: 'ranjit_patra',
    name: { bn: 'রণজিৎ কুমার পাত্র', en: 'Mr. Ranjit Kumar Patra' },
    role: { bn: 'সহকারী অধ্যাপক (শারীরশিক্ষা ও যোগা)', en: 'Asst. Prof. (Sports & Yoga · EPC 4)' },
    subject: { bn: 'শারীরশিক্ষা, খেলার মাঠ ও যোগব্যায়াম', en: '1.4 EPC4 · Health, Sports & Yoga' },
    gender: 'male',
    appearanceSkin: '#BF885F',
    appearanceHair: '#0F172A',
    appearanceTop: '#15803D',
    appearanceBottom: '#1E293B',
    accent: '#BBF7D0',
    outfit: 'shirt_pants',
    hairStyle: 'short',
    hasGlasses: false,
    hasBeard: false,
    hasLanyard: true,
    propInHand: 'notebook',
    lecture: {
      courseCodes: '1.4 EPC4 (Understanding the Self & Yoga)',
      creditsAndMarks: '2 Credits · 50 Marks',
      unitSummary: {
        bn: 'আজকের ক্লাসে আমরা শিক্ষকের দৈহিক সুস্থতা, মানসিক প্রশান্তি, প্রাণায়াম, যোগাসন ও অন্তর্ভুক্তিমূলক দলগত খেলাধুলার গুরুত্ব নিয়ে বিস্তারিত আলোচনা করব—কারণ সুস্থ ও শান্ত শিক্ষকই একটি সুস্থ প্রজন্ম গড়ে তোলেন।',
        en: 'Today we connect physical wellbeing, pranayama, yoga, emotional resilience, and inclusive sports—because a calm, healthy teacher shapes thriving learners.',
      },
      learningObjectives: [
        { bn: 'সূর্যনমস্কার, অনুলোম-বিলোম ও ভ্রামরী প্রাণায়ামের উপকারিতা ব্যাখ্যা করতে পারবে।', en: 'Explain physical and cognitive benefits of Suryanamaskar and pranayama.' },
        { bn: 'স্কুলে সব ধরনের শিশুর উপযোগী অন্তর্ভুক্তিমূলক ক্রীড়া পরিকল্পনা করতে পারবে।', en: 'Design inclusive playground games welcoming every child’s ability.' },
      ],
      keyPoints: [
        { bn: 'যোগা ও প্রাণায়াম: প্রতিদিন সূর্যনমস্কার, অনুলোম-বিলোম ও ভ্রামরী শ্বাস-প্রশ্বাসের অনুশীলন মনোযোগ, স্মৃতিশক্তি ও মানসিক স্থিরতা বাড়ায়।', en: 'Yoga & Pranayama: Daily Suryanamaskar and mindful breathwork (Anulom-Vilom, Bhramari) sharpen focus and calm nerves.' },
        { bn: 'অন্তর্ভুক্তিমূলক খেলাধুলা: প্রতিযোগিতার জয়-পরাজয়ের চেয়ে দলগত সহযোগিতা, নিয়ম মানা ও সব শিশুর সমান অংশগ্রহণকে বেশি গুরুত্ব দাও।', en: 'Inclusive Sports: Emphasize teamwork, fair play, and participation for every learner over trophy-only pressure.' },
        { bn: 'মানসিক চাপ ও আত্ম-উপলব্ধি (Emotional Balance): নিজের শক্তি, দুর্বলতা ও আবেগ বুঝতে পারলে শ্রেণিকক্ষে ধৈর্য বজায় রাখা সহজ হয়।', en: 'Emotional Balance & Self-Understanding: Knowing your triggers and strengths builds patience and composure in class.' },
        { bn: 'দৈনন্দিন স্বাস্থ্যবিধি: পর্যাপ্ত জলপান, সঠিক বসার ভঙ্গি (Posture), ঘুম ও নিয়মিত হাঁটাচলা শিক্ষক জীবনের ক্লান্তি দূর করে।', en: 'Daily Wellbeing Habits: Hydration, healthy posture, sleep, and daily movement protect long-term teacher vitality.' },
      ],
      realExample: {
        bn: 'পরীক্ষার আগে ছাত্রদের মধ্যে ভয় দেখা দিলে মাত্র ৩ মিনিট চোখ বন্ধ করে ধীরে ধীরে শ্বাস নেওয়া-ছাড়ার অনুশীলন (Deep Breathing) করাও—দেখবে সবার মুখ শান্ত ও মনোযোগী হয়ে গেছে।',
        en: 'Before a stressful exam, lead three quiet minutes of slow deep breathing—watch shoulders drop and concentration return immediately.',
      },
      keyTerms: [
        { term: 'Pranayama', meaning: { bn: 'নিয়ন্ত্রিত শ্বাস-প্রশ্বাসের মাধ্যমে মন ও দেহের প্রশান্তি।', en: 'Mindful breath regulation fostering calm focus.' } },
        { term: 'Self-Awareness', meaning: { bn: 'নিজের চিন্তা, অনুভূতি ও সামর্থ্য সম্পর্কে স্পষ্ট বোধ।', en: 'Honest awareness of one’s emotions, habits, and strengths.' } },
      ],
      examFocus: {
        bn: 'EPC4 প্র্যাকটিক্যালে প্রতিটি আসনের সংস্কৃত ও বাংলা নাম, করার পদ্ধতি, উপকারিতা ও সতর্কতা (Contraindications) স্পষ্টভাবে নথিভুক্ত করো।',
        en: 'Document each asana’s name, step-by-step posture, benefits, and safety contraindications in your EPC4 file.',
      },
      summaryTakeaway: {
        bn: 'সুস্থ দেহ ও শান্ত মন ছাড়া কোনো শিক্ষণ পদ্ধতিই পূর্ণতা পায় না—নিজের যত্ন নেওয়াও শিক্ষকের দায়িত্ব।',
        en: 'Caring for your own body and calm mind is not selfishness—it is part of being a great teacher.',
      },
      classroomTip: {
        bn: 'একটানা পড়ার মাঝে দুই মিনিটের শ্বাস-প্রশ্বাসের বিরতি দাও।',
        en: 'Pause long lessons for two minutes of calm breathing.',
      },
      practicumLink: {
        bn: 'খেলার মাঠে যোগা ও দলগত শৃঙ্খলা অনুশীলন নথিভুক্ত করো।',
        en: 'Log yoga and sports sessions for EPC 4.',
      },
    },
  },
];

// 10 DISTINCT real college faculty from Purba Medinipur B.Ed. College (zero duplicates across rooms!)
const TEACHING_FACULTY_IDS = [
  'dr_moumita',         // Slot 0
  'malay_acharya',      // Slot 1
  'dipak_manna',        // Slot 2
  'sonali_paul',        // Slot 3
  'debabrata_baishnab', // Slot 4
  'prasanta_maiti',     // Slot 5
  'sankar_maiti',       // Slot 6
  'piyali_bag',         // Slot 7
  'ranjit_patra',       // Slot 8
  'partha_das',         // Slot 9
] as const;

export function getFacultyById(id: string): ClassFacultyDef {
  return CLASS_FACULTY_POOL.find((f) => f.id === id) || CLASS_FACULTY_POOL[0];
}

// Each semester rotates ALL 10 distinct real teachers across the 9 teaching rooms — ZERO repeats!
// Librarian (Mr. Gobinda Santra) ALWAYS remains fixed in the Central Library.
export function getSemesterRoomFacultyMap(semester: Semester): Record<string, ClassFacultyDef> {
  const offset = Math.max(0, (semester - 1) % TEACHING_FACULTY_IDS.length);
  const pick = (slot: number) =>
    getFacultyById(TEACHING_FACULTY_IDS[(slot + offset) % TEACHING_FACULTY_IDS.length]);

  return {
    prof_aparna: pick(0),     // Room 101 (1st Floor)
    dr_bose: pick(1),         // Psychology Lab (1st Floor)
    mr_roy: pick(2),          // ICT Lab (2nd Floor)
    ms_banerjee: pick(3),     // Inclusive Room (Ground Floor)
    exam_controller: pick(4), // Exam Hall (Ground Floor)
    prof_partha: pick(5),     // Science Lab (Ground Floor) -> Prasanta Maiti (rotated)
    dr_sampa: pick(6),        // Auditorium (Ground Floor) -> Sankar Prasad Maiti (rotated)
    didi_madhumita: pick(7),  // Music & Art Studio (Ground Floor) -> Piyali Bag (rotated)
    coach_biplab: pick(8),    // Sports & Yoga Ground -> Ranjit Kumar Patra (rotated)
    micro_mentor: pick(9),    // Micro-Teaching Studio -> Partha Das (rotated)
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
  if (roomId === 'science_lab') return map.prof_partha;
  if (roomId === 'auditorium') return map.dr_sampa;
  if (roomId === 'music_studio') return map.didi_madhumita;
  if (roomId === 'sports_ground') return map.coach_biplab;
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
