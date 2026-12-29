import { BilingualText, PlayerSave, Semester } from './types';

export interface SyllabusCourseRow {
  code: string;
  name: BilingualText;
  fullMarks: number;
  credit: number;
  hours: number;
  internalMarks: number;
  externalMarks: number;
  note?: BilingualText;
}

export interface SemesterSyllabusDef {
  semester: Semester;
  fullMarks: 500;
  totalCredits: 20;
  theoryMarks: number;
  theoryCredits: number;
  theoryHours: number;
  theoryInternal: number;
  theoryExternal: number;
  internshipHours?: number;
  practicumMarks: number;
  practicumCredits: number;
  practicumHours: number;
  practicumInternal: number;
  practicumExternal: number;
  theoryCourses: SyllabusCourseRow[];
  practicumCourses: SyllabusCourseRow[];
  examinerFiles?: BilingualText[];
}

export interface OptionalCourseDef {
  id: string;
  numeral: string;
  name: BilingualText;
}

// Official Semester IV Course 1.4.11 Optional Courses (PDF Page 5)
export const OPTIONAL_COURSES_1411: OptionalCourseDef[] = [
  { id: 'opt_hpe', numeral: 'i', name: { bn: 'স্বাস্থ্য ও শারীরশিক্ষা', en: 'Health and Physical Education' } },
  { id: 'opt_peace', numeral: 'ii', name: { bn: 'শান্তি ও মূল্যবোধ শিক্ষা', en: 'Peace and Value Education' } },
  { id: 'opt_guidance', numeral: 'iii', name: { bn: 'নির্দেশনা ও পরামর্শদান', en: 'Guidance and Counselling' } },
  { id: 'opt_work', numeral: 'iv', name: { bn: 'কর্ম ও বৃত্তিমূলক শিক্ষা', en: 'Work and Vocational Education' } },
  { id: 'opt_yoga', numeral: 'v', name: { bn: 'যোগ শিক্ষা (ঐচ্ছিক)', en: 'Yoga Education' } },
  { id: 'opt_env', numeral: 'vi', name: { bn: 'পরিবেশ ও জনসংখ্যা শিক্ষা', en: 'Environmental & Population Education' } },
];

// Official WBUTTEPA Two-Year B.Ed. Curriculum Structure (Total: 2000 Marks, 80 Credits)
export const SEMESTER_SYLLABUS: Record<Semester, SemesterSyllabusDef> = {
  1: {
    semester: 1,
    fullMarks: 500,
    totalCredits: 20,
    theoryMarks: 325,
    theoryCredits: 13,
    theoryHours: 208,
    theoryInternal: 90,
    theoryExternal: 235,
    practicumMarks: 175,
    practicumCredits: 7,
    practicumHours: 224,
    practicumInternal: 70,
    practicumExternal: 105,
    theoryCourses: [
      { code: '1.1.1 (I)', name: { bn: 'চাইল্ডহুড ও গ্রোয়িং আপ (১ম অর্ধ: বিকাশ ও বৈশিষ্ট্য)', en: 'Childhood & Growing Up — 1st Half: Development & Characteristics' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1.1 (II)', name: { bn: 'চাইল্ডহুড ও গ্রোয়িং আপ (২য় অর্ধ: বিকাশের দিকসমূহ)', en: 'Childhood & Growing Up — 2nd Half: Aspects of Development' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1.2 (I)', name: { bn: 'সমকালীন ভারত ও শিক্ষা (১ম অর্ধ: স্বাধীনোত্তর ভারত)', en: 'Contemporary India & Education — 1st Half: Post-Independent India' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1.2 (II)', name: { bn: 'সমকালীন ভারত ও শিক্ষা (২য় অর্ধ: শিক্ষানীতি কাঠামো)', en: 'Contemporary India & Education — 2nd Half: Policy Framework' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1.4', name: { bn: 'পাঠ্যক্রম জুড়ে ভাষা', en: 'Language Across Curriculum' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1.5', name: { bn: 'বিষয় ও শাস্ত্র অনুধাবন', en: 'Understanding Discipline and Subject' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.1 EPC1', name: { bn: 'পাঠ্যপুস্তক পঠন ও প্রতিফলন', en: 'Reading and Reflecting on Text' }, fullMarks: 25, credit: 1, hours: 16, internalMarks: 0, externalMarks: 25, note: { bn: '১০০% বাহ্যিক মূল্যায়ন', en: '100% External' } },
    ],
    practicumCourses: [
      { code: '1.1.1', name: { bn: 'চাইল্ডহুড ও গ্রোয়িং আপ (প্র্যাকটিকাম)', en: 'Childhood & Growing Up (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.1.2', name: { bn: 'সমকালীন ভারত ও শিক্ষা (প্র্যাকটিকাম)', en: 'Contemporary India & Education (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.1.4', name: { bn: 'পাঠ্যক্রম জুড়ে ভাষা (প্র্যাকটিকাম)', en: 'Language Across Curriculum (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
      { code: '1.1.5', name: { bn: 'বিষয় ও শাস্ত্র অনুধাবন (প্র্যাকটিকাম)', en: 'Understanding Disciplines & Subjects (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
      { code: '1.1 EPC1', name: { bn: 'পাঠ্যপুস্তক পঠন ও প্রতিফলন (ফিল্ড)', en: 'Reading and Reflecting on Text (Field)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
    ],
  },
  2: {
    semester: 2,
    fullMarks: 500,
    totalCredits: 20,
    theoryMarks: 325,
    theoryCredits: 13,
    theoryHours: 208,
    theoryInternal: 90,
    theoryExternal: 235,
    practicumMarks: 175,
    practicumCredits: 7,
    practicumHours: 224,
    practicumInternal: 70,
    practicumExternal: 105,
    theoryCourses: [
      { code: '1.2.3 (I)', name: { bn: 'শিখন ও শিক্ষণ (১ম অর্ধ: শিখন)', en: 'Learning and Teaching — 1st Half: Learning' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2.3 (II)', name: { bn: 'শিখন ও শিক্ষণ (২য় অর্ধ: শিক্ষণ)', en: 'Learning and Teaching — 2nd Half: Teaching' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2.7A', name: { bn: 'বিদ্যালয় বিষয়ের পেডাগজি (পর্ব-১)', en: 'Pedagogy of School Subject (Part-I)' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2.8A', name: { bn: 'জ্ঞান ও পাঠ্যক্রম (পর্ব-১)', en: 'Knowledge and Curriculum (Part-I)' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2.9 (I)', name: { bn: 'শিখনের জন্য মূল্যায়ন (১ম অর্ধ: শিখন প্রক্রিয়া)', en: 'Assessment for Learning — 1st Half: Learning Process' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2.9 (II)', name: { bn: 'শিখনের জন্য মূল্যায়ন (২য় অর্ধ: শিখন ব্যবস্থা)', en: 'Assessment for Learning — 2nd Half: Learning System' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.2 EPC2', name: { bn: 'শিক্ষায় নাটক ও শিল্পকলা', en: 'Drama and Art in Education' }, fullMarks: 25, credit: 1, hours: 16, internalMarks: 0, externalMarks: 25, note: { bn: '১০০% বাহ্যিক মূল্যায়ন', en: '100% External' } },
    ],
    practicumCourses: [
      { code: '1.2.3', name: { bn: 'শিখন ও শিক্ষণ (প্র্যাকটিকাম)', en: 'Learning and Teaching (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.2.7A', name: { bn: 'পেডাগজি পর্ব-১ (প্র্যাকটিকাম)', en: 'Pedagogy of School Subject Part-I (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
      { code: '1.2.8A', name: { bn: 'জ্ঞান ও পাঠ্যক্রম পর্ব-১ (প্র্যাকটিকাম)', en: 'Knowledge & Curriculum Part-I (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.2.9', name: { bn: 'শিখনের জন্য মূল্যায়ন (প্র্যাকটিকাম)', en: 'Assessment for Learning (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
      { code: '1.2 EPC2', name: { bn: 'নাটক ও শিল্পকলা (ফিল্ড)', en: 'Drama and Art in Education (Field)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
    ],
  },
  3: {
    semester: 3,
    fullMarks: 500,
    totalCredits: 20,
    theoryMarks: 400,
    theoryCredits: 16,
    theoryHours: 32,
    internshipHours: 448,
    theoryInternal: 190,
    theoryExternal: 210,
    practicumMarks: 100,
    practicumCredits: 4,
    practicumHours: 128,
    practicumInternal: 40,
    practicumExternal: 60,
    theoryCourses: [
      { code: '1.3.7B', name: { bn: 'বিদ্যালয় বিষয়ের পেডাগজি (পর্ব-২)', en: 'Pedagogy of School Subject (Part-II)' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35, note: { bn: '৩০% অভ্যন্তরীণ / ৭০% বাহ্যিক', en: '30% Int / 70% Ext' } },
      { code: 'INTERN', name: { bn: 'বিদ্যালয় ইন্টার্নশিপ (৪৪৮ ঘণ্টা · ৬০টি লার্নিং ডিজাইন)', en: 'School Internship (448 hrs · 60 Learning Designs)' }, fullMarks: 350, credit: 14, hours: 448, internalMarks: 175, externalMarks: 175, note: { bn: '৫০% অভ্যন্তরীণ / ৫০% বাহ্যিক', en: '50% Int / 50% Ext' } },
    ],
    practicumCourses: [
      { code: '1.3.7B', name: { bn: 'পেডাগজি পর্ব-২ (প্র্যাকটিকাম)', en: 'Pedagogy of School Subject Part-II (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: 'COMM', name: { bn: 'কমিউনিটি-ভিত্তিক / আউটরিচ কার্যক্রম', en: 'Community-based Activities (Outreach)' }, fullMarks: 75, credit: 3, hours: 96, internalMarks: 30, externalMarks: 45 },
    ],
    examinerFiles: [
      { bn: 'ইন্টার্নশিপে প্রদত্ত ৬০টি লার্নিং ডিজাইনের ফাইল', en: 'File containing 60 Learning Designs delivered during Internship' },
      { bn: 'পেডাগজি অফ স্কুল সাবজেক্ট (পর্ব-২) প্র্যাকটিকাম ফাইল', en: 'Practicum file for Pedagogy of School Subject (Part-II)' },
      { bn: 'কমিউনিটি-ভিত্তিক / আউটরিচ কার্যক্রমের ফাইল', en: 'File for Community-based / Outreach Activities' },
    ],
  },
  4: {
    semester: 4,
    fullMarks: 500,
    totalCredits: 20,
    theoryMarks: 300,
    theoryCredits: 12,
    theoryHours: 192,
    theoryInternal: 90,
    theoryExternal: 210,
    practicumMarks: 200,
    practicumCredits: 8,
    practicumHours: 256,
    practicumInternal: 80,
    practicumExternal: 120,
    theoryCourses: [
      { code: '1.4.6', name: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ', en: 'Gender, School and Society' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.4.8B', name: { bn: 'জ্ঞান ও পাঠ্যক্রম (পর্ব-২)', en: 'Knowledge and Curriculum (Part-II)' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.4.10', name: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় গঠন', en: 'Creating an Inclusive School' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.4.11', name: { bn: 'ঐচ্ছিক বিষয় (৬টির মধ্যে ১টি)*', en: 'Optional Course (Pick 1 of 6)*' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.4 EPC3', name: { bn: 'আইসিটি-র সমালোচনামূলক অনুধাবন', en: 'Critical Understanding of ICT' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
      { code: '1.4 EPC4', name: { bn: 'যোগ শিক্ষা: আত্ম-অনুধাবন ও বিকাশ', en: 'Yoga Education: Self Understanding & Development' }, fullMarks: 50, credit: 2, hours: 32, internalMarks: 15, externalMarks: 35 },
    ],
    practicumCourses: [
      { code: '1.4.6', name: { bn: 'লিঙ্গ, বিদ্যালয় ও সমাজ (প্র্যাকটিকাম)', en: 'Gender, School & Society (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.4.8B', name: { bn: 'জ্ঞান ও পাঠ্যক্রম পর্ব-২ (প্র্যাকটিকাম)', en: 'Knowledge & Curriculum Part-II (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.4.10', name: { bn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় (প্র্যাকটিকাম)', en: 'Creating an Inclusive School (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.4.11', name: { bn: 'ঐচ্ছিক বিষয় (প্র্যাকটিকাম)', en: 'Optional Course (Practicum)' }, fullMarks: 25, credit: 1, hours: 32, internalMarks: 10, externalMarks: 15 },
      { code: '1.4 EPC3', name: { bn: 'আইসিটি অনুধাবন (প্র্যাকটিকাম)', en: 'Critical Understanding of ICT (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
      { code: '1.4 EPC4', name: { bn: 'যোগ শিক্ষা ও বিকাশ (প্র্যাকটিকাম)', en: 'Yoga Education (Practicum)' }, fullMarks: 50, credit: 2, hours: 64, internalMarks: 20, externalMarks: 30 },
    ],
  },
};

export interface MicroTeachingSkillDef {
  id: string;
  title: BilingualText;
  components: BilingualText[];
}

// Official Micro-Teaching Through Simulation Mode — 5 Skills & Components (PDF Page 7)
export const MICRO_TEACHING_SKILLS: MicroTeachingSkillDef[] = [
  {
    id: 'mt_intro',
    title: { bn: 'পাঠ উপস্থাপনা / সূচনা (Introducing the Lesson)', en: 'Skill: Introducing the Lesson' },
    components: [
      { bn: '১. মনোযোগ আকর্ষণ (Securing Attention)', en: '1. Securing Attention' },
      { bn: '২. প্রেষণার স্তর যাচাই (Assessing Motivational Level)', en: '2. Assessing Motivational Level' },
      { bn: '৩. পূর্ব অভিজ্ঞতার সাথে সংযোগ (Linking with Past Experience)', en: '3. Linking with Past Experience' },
      { bn: '৪. ব্ল্যাকবোর্ডে পাঠ্যবিন্দু নির্দিষ্ট করা', en: '4. Specifying points to be taken up on blackboard' },
      { bn: '৫. উপযুক্ত উপকরণ, উদাহরণ ও প্রশ্নের ব্যবহার', en: '5. Using Appropriate Devices (illustrations, examples, aids)' },
    ],
  },
  {
    id: 'mt_questioning',
    title: { bn: 'প্রশ্নকরণ দক্ষতা (Questioning)', en: 'Skill: Questioning' },
    components: [
      { bn: '১. ভাষার স্পষ্টতা ও নির্ভুলতা', en: '1. Precision and clarity of language' },
      { bn: '২. নির্দিষ্ট উদ্দেশ্যের সাথে সংযোগ', en: '2. Link with Specific Objectives' },
      { bn: '৩. পুনঃকেন্দ্রীকরণ ও পুনঃনির্দেশনা (Re-focusing & Redirecting)', en: '3. Re-focusing & Redirecting' },
      { bn: '৪. শিক্ষার্থীর উত্তর থেকে পরবর্তী প্রশ্ন তৈরি', en: '4. Using students’ responses for further questioning' },
      { bn: '৫. সূত্র প্রদান (Prompting)', en: '5. Prompting' },
    ],
  },
  {
    id: 'mt_aids',
    title: { bn: 'শিক্ষণ উপকরণের ব্যবহার (Use of Teaching Aids)', en: 'Skill: Use of Teaching Aids' },
    components: [
      { bn: '১. বিষয়ের সাথে প্রাসঙ্গিকতা', en: '1. Relevant to topic' },
      { bn: '২. শিক্ষার্থীর স্তর অনুযায়ী উপযুক্ততা', en: '2. Appropriate to the pupil’s level' },
      { bn: '৩. আগ্রহ ও চিন্তাশক্তি সৃষ্টি', en: '3. Creates interest and thinking' },
      { bn: '৪. সঠিক প্রদর্শন (Proper Display)', en: '4. Proper Display' },
      { bn: '৫. যথাযথ ব্যবহার (Appropriate Use)', en: '5. Appropriate Use' },
    ],
  },
  {
    id: 'mt_reinforcement',
    title: { bn: 'উৎসাহদান / পুনর্বলন (Reinforcement)', en: 'Skill: Reinforcement' },
    components: [
      { bn: '১. ইতিবাচক পুনর্বলন (ভালো, সঠিক, চমৎকার — নেতিবাচক নয়)', en: '1. Positive Reinforcement (Good, Correct, Well done — no negative)' },
      { bn: '২. ভুল উত্তর নম্রভাবে সংশোধন', en: '2. Wrong response weakened or broken gently' },
      { bn: '৩. অতিরিক্ত তথ্য জানতে সূত্র প্রদান', en: '3. Providing lead / seeking further information' },
      { bn: '৪. ইতিবাচক অ-মৌখিক উৎসাহ (হাসি, মাথা নাড়া)', en: '4. Positive Non-Verbal reinforcement' },
      { bn: '৫. শিক্ষার্থীর উত্তর বোর্ডে লেখা', en: '5. Writing pupil’s response on board' },
    ],
  },
  {
    id: 'mt_illustration',
    title: { bn: 'ব্যাখ্যা ও উদাহরণ (Illustration)', en: 'Skill: Illustration' },
    components: [
      { bn: '১. প্রাসঙ্গিক উদাহরণ (Relevant Examples)', en: '1. Relevant Examples' },
      { bn: '২. স্পষ্ট ধারণা ও বিষয়বস্তু', en: '2. Clear Concept / Content Taught' },
      { bn: '৩. সহজ ও সরল উপস্থাপনা', en: '3. Simple and Easy' },
      { bn: '৪. শিক্ষার্থীর সক্রিয় মিথস্ক্রিয়া', en: '4. Student Interaction' },
      { bn: '৫. পাঠ্য বিষয়ের সাথে সমন্বয়', en: '5. Correlates with the topic' },
    ],
  },
];

export interface OfficialMarksBreakdown {
  semester: Semester;
  theoryEarned: number;
  theoryMax: number;
  practicumEarned: number;
  practicumMax: number;
  totalEarned: number;
  totalMax: 500;
  creditsEarned: number;
  creditsMax: 20;
  passed: boolean;
}

// Compute realistic WBUTTEPA marks (/500 per sem, /2000 total, /80 credits) from player's real progress
export function computeOfficialMarks(save: PlayerSave): {
  rows: OfficialMarksBreakdown[];
  grandTotal: number;
  grandMax: 2000;
  totalCredits: number;
  maxCredits: 80;
} {
  const curSem = save.currentSemester || 1;
  const schoolCount = (save.govtSchoolDoneIds || []).length;
  const outreachCount = (save.outreachDoneIds || []).length;
  const mtCount = (save.microSkillsDone || []).length;
  const ldCount = save.learningDesignsCount ?? schoolCount * 12;

  const rows: OfficialMarksBreakdown[] = ([1, 2, 3, 4] as Semester[]).map((sem) => {
    const def = SEMESTER_SYLLABUS[sem];
    const passed = save.semExamsPassed.includes(sem);
    const examScore = save.semExamScores?.[sem];
    const semQEntries = Object.entries(save.answeredQuestions).filter(([id]) => id.startsWith(`s${sem}_`));
    const qCorrect = semQEntries.filter(([, v]) => v.correct).length;
    const qRatio = semQEntries.length > 0 ? qCorrect / semQEntries.length : 0;

    // Theory marks estimate grounded in real exam & class progress
    let theoryRatio = 0;
    if (passed) {
      theoryRatio = examScore
        ? Math.max(0.45, Math.min(0.95, 0.35 + (examScore.score / Math.max(1, examScore.total)) * 0.6))
        : Math.max(0.55, Math.min(0.92, 0.55 + qRatio * 0.35));
    } else if (sem === curSem) {
      const clsRatio = Math.min(1, (save.classesDoneInSem || 0) / 5);
      theoryRatio = clsRatio * 0.3 + qRatio * 0.25;
    }

    // Practicum / Field / Internship marks grounded in real activities
    let practRatio = 0;
    if (sem === 3) {
      practRatio = Math.min(1, (Math.min(60, ldCount) / 60) * 0.6 + (outreachCount / 4) * 0.4);
    } else if (passed) {
      practRatio = Math.max(0.65, Math.min(0.95, 0.65 + (outreachCount / 4) * 0.15 + (mtCount / 5) * 0.15));
    } else if (sem === curSem) {
      practRatio = Math.min(0.6, (outreachCount / 4) * 0.35 + (mtCount / 5) * 0.25);
    }

    const theoryEarned = Math.round(def.theoryMarks * theoryRatio);
    const practicumEarned = Math.round(def.practicumMarks * practRatio);
    const totalEarned = theoryEarned + practicumEarned;
    const creditsEarned = passed
      ? 20
      : Math.min(19, Math.round((totalEarned / 500) * 20));

    return {
      semester: sem,
      theoryEarned,
      theoryMax: def.theoryMarks,
      practicumEarned,
      practicumMax: def.practicumMarks,
      totalEarned,
      totalMax: 500,
      creditsEarned,
      creditsMax: 20,
      passed,
    };
  });

  return {
    rows,
    grandTotal: rows.reduce((s, r) => s + r.totalEarned, 0),
    grandMax: 2000,
    totalCredits: rows.reduce((s, r) => s + r.creditsEarned, 0),
    maxCredits: 80,
  };
}
