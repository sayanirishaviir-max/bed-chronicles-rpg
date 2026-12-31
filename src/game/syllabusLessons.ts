import { Semester } from './types';

export interface SyllabusLessonCard {
  id: string;
  semester: Semester;
  courseCode: string;
  titleEn: string;
  titleBn: string;
  summaryBn: string;
  keyPointsBn: string[];
  classroomExampleBn: string;
  checkQuestionBn: string;
  optionsBn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export const SYLLABUS_LESSONS: SyllabusLessonCard[] = [
  // ================= SEMESTER 1 =================
  {
    id: 'les_111_piaget',
    semester: 1,
    courseCode: 'Course 1.1.1',
    titleEn: 'Childhood & Piaget’s Stages',
    titleBn: 'শৈশবকাল ও পিয়াজেঁর বৌদ্ধিক বিকাশ',
    summaryBn: 'শিশু বয়সের সাথে সাথে কীভাবে চিন্তা, যুক্তি ও সমস্যা সমাধানের ক্ষমতা শেখে তা পিয়াজেঁ ৪টি স্তরে ব্যাখ্যা করেছেন।',
    keyPointsBn: [
      'সংবেদন-সঞ্চালনমূলক (০–২ বছর): ইন্দ্রিয় ও নড়াচড়ার মাধ্যমে শেখা ও বস্তুর স্থায়িত্ব (Object Permanence)।',
      'প্রাক-সক্রিয় (২–৭ বছর): ভাষা ও কল্পনার বিকাশ, আত্মকেন্দ্রিক চিন্তা (Egocentrism)।',
      'মূর্ত-সক্রিয় (৭–১১ বছর): বাস্তব জিনিস দেখে সংরক্ষণ (Conservation) ও শ্রেণিবিন্যাস বোঝা।',
    ],
    classroomExampleBn: 'তৃতীয় শ্রেণির শিশুকে শুধু সূত্র না লিখে মাটির বল বা পাতা গুনে যোগ-বিয়োগ শেখালে সে দ্রুত বোঝে।',
    checkQuestionBn: 'বস্তুর স্থায়িত্ব (Object Permanence) পিয়াজেঁর কোন স্তরে দেখা যায়?',
    optionsBn: ['সংবেদন-সঞ্চালনমূলক স্তর', 'প্রাক-সক্রিয় স্তর', 'মূর্ত-সক্রিয় স্তর', 'যৌক্তিক-সক্রিয় স্তর'],
    correctIndex: 0,
  },
  {
    id: 'les_112_rte',
    semester: 1,
    courseCode: 'Course 1.1.2',
    titleEn: 'RTE Act 2009 & NEP 2020',
    titleBn: 'শিক্ষার অধিকার আইন ২০০৯ ও NEP 2020',
    summaryBn: 'ভারতের সংবিধানের ২১(ক) অনুচ্ছেদ অনুযায়ী ৬–১৪ বছর বয়সি প্রতিটি শিশুর অবৈতনিক ও বাধ্যতামূলক শিক্ষার অধিকার নিশ্চিত করা হয়েছে।',
    keyPointsBn: [
      'RTE 2009: প্রাথমিক স্তরে শিক্ষক-ছাত্র অনুপাত (PTR) ১:৩০ এবং উচ্চ-প্রাথমিকে ১:৩৫।',
      'কোনো শিশুকে ভর্তি পরীক্ষায় বসানো বা শারীরিক শাস্তি দেওয়া আইনত নিষিদ্ধ।',
      'NEP 2020: নতুন পাঠ্যক্রম কাঠামো ৫+৩+৩+৪ — মুখস্থবিদ্যার বদলে অভিজ্ঞতাভিত্তিক শিখন।',
    ],
    classroomExampleBn: 'শিক্ষক শিশুদের ভয় না দেখিয়ে খেলা ও গল্পের মাধ্যমে আনন্দময় শ্রেণিকক্ষ গড়ে তুলবেন।',
    checkQuestionBn: 'NEP 2020-এ নতুন স্কুল শিক্ষার কাঠামো কী?',
    optionsBn: ['১০+২+৩', '৫+৩+৩+৪', '৪+৪+৪', '৮+৪+২'],
    correctIndex: 1,
  },
  {
    id: 'les_114_lac',
    semester: 1,
    courseCode: 'Course 1.1.4 & EPC1',
    titleEn: 'Language Across Curriculum',
    titleBn: 'পাঠ্যক্রমে ভাষা ও গভীর পঠন (EPC1)',
    summaryBn: 'ভাষা শুধু বাংলা বা ইংরেজি ক্লাসের বিষয় নয়—বিজ্ঞান, গণিত ও ইতিহাস প্রতিটি বিষয়েই শোনা, বলা, পড়া ও লেখার দক্ষতা জরুরি।',
    keyPointsBn: [
      'Skimming: দ্রুত পুরো লেখার মূল ভাব খুঁজে নেওয়া।',
      'Scanning: কোনো নির্দিষ্ট তারিখ, নাম বা সংখ্যা খুঁজে বের করা।',
      'Reflective Journal: পড়ার পর নিজের উপলব্ধি ও প্রশ্ন ডায়েরিতে লেখা।',
    ],
    classroomExampleBn: 'বিজ্ঞান ক্লাসে নতুন পরিভাষা শেখানোর সময় মাতৃভাষায় সহজ উদাহরণ দিলে ধারণা মজবুত হয়।',
    checkQuestionBn: 'দ্রুত একটি বইয়ের মূল ভাব বোঝার পঠন কৌশলকে কী বলে?',
    optionsBn: ['Scanning', 'Skimming', 'Dictation', 'Rote Reading'],
    correctIndex: 1,
  },
  // ================= SEMESTER 2 =================
  {
    id: 'les_123_vygotsky',
    semester: 2,
    courseCode: 'Course 1.2.3',
    titleEn: 'Vygotsky’s ZPD & 5E Model',
    titleBn: 'ভাইগটস্কির ZPD ও 5E শিখন মডেল',
    summaryBn: 'আধুনিক নির্মিতিবাদী (Constructivist) শিক্ষায় শিক্ষার্থী নিজেই সক্রিয়ভাবে জ্ঞান নির্মাণ করে এবং শিক্ষক সহায়ক (Facilitator) হিসেবে থাকেন।',
    keyPointsBn: [
      'ZPD (Zone of Proximal Development): একা যা পারে এবং কারও সাহায্যে যা পারে—তার মাঝের স্তর।',
      'Scaffolding: শিক্ষার্থীর শেখার সময় শিক্ষক ধাপে ধাপে সাময়িক সহায়তা দেন।',
      '5E ধাপ: Engage → Explore → Explain → Elaborate → Evaluate।',
    ],
    classroomExampleBn: 'অঙ্ক কষতে আটকে গেলে উত্তর না বলে একটি ছোট ক্লু বা ইঙ্গিত দেওয়া হলো Scaffolding।',
    checkQuestionBn: '5E মডেলের প্রথম ধাপ কোনটি?',
    optionsBn: ['Evaluate', 'Explain', 'Engage', 'Elaborate'],
    correctIndex: 2,
  },
  {
    id: 'les_127a_micro',
    semester: 2,
    courseCode: 'Course 1.2.7A',
    titleEn: 'Micro-Teaching 36-Min Cycle',
    titleBn: 'মাইক্রো-টিচিং ৩৬ মিনিটের চক্র',
    summaryBn: 'ছোট দলে ৫–১০ জন সহপাঠীর সামনে একটি নির্দিষ্ট শিক্ষণ দক্ষতা অনুশীলনের কার্যকর পদ্ধতিই হলো মাইক্রো-টিচিং।',
    keyPointsBn: [
      'চক্র: Teach (৬) → Feedback (৬) → Re-plan (১২) → Re-teach (৬) → Re-feedback (৬)।',
      'মূল দক্ষতা: Set Induction, Questioning, Blackboard Writing, Reinforcement ও Illustration।',
      'ব্ল্যাকবোর্ডে ৪৫° কোণে দাঁড়িয়ে লেখা উচিত যাতে ছাত্রদের সাথে চোখের সংযোগ বজায় থাকে।',
    ],
    classroomExampleBn: 'ক্লাসের শুরুতেই একটি মজার ধাঁধা বা দৈনন্দিন ঘটনা বলে মনোযোগ আকর্ষণ করাকে Set Induction বলে।',
    checkQuestionBn: 'মাইক্রো-টিচিং চক্রে Re-plan (পুনঃপরিকল্পনা)-এর সময় কত মিনিট?',
    optionsBn: ['৬ মিনিট', '১০ মিনিট', '১২ মিনিট', '১৫ মিনিট'],
    correctIndex: 2,
  },
  {
    id: 'les_129_bloom',
    semester: 2,
    courseCode: 'Course 1.2.9',
    titleEn: 'Assessment & Bloom’s Taxonomy',
    titleBn: 'মূল্যায়ন ও ব্লুম’স ট্যাক্সোনমি',
    summaryBn: 'সঠিক মূল্যায়ন শুধু নম্বর দেয় না—শিক্ষার্থীর কোথায় ঘাটতি আছে তা খুঁজে তাকে এগিয়ে যেতে সাহায্য করে।',
    keyPointsBn: [
      'Diagnostic: দুর্বলতা নির্ণয়; Formative: চলমান উন্নতি; Summative: চূড়ান্ত ফল।',
      'Revised Bloom’s স্তর: Remember → Understand → Apply → Analyze → Evaluate → Create।',
      'Blueprint: প্রশ্নপত্রে অধ্যায় ও দক্ষতা অনুযায়ী সুষম নম্বর বণ্টনের ছক।',
    ],
    classroomExampleBn: 'একজন ছাত্র অঙ্ক ভুল করলে কেন ভুল হলো তা খুঁজে আলাদা অনুশীলন দেওয়া Formative সহায়তা।',
    checkQuestionBn: 'সংশোধিত ব্লুম’স ট্যাক্সোনমির সর্বোচ্চ স্তর কোনটি?',
    optionsBn: ['Analyze', 'Evaluate', 'Create', 'Apply'],
    correctIndex: 2,
  },
  // ================= SEMESTER 3 =================
  {
    id: 'les_137b_ld',
    semester: 3,
    courseCode: 'Course 1.3.7B',
    titleEn: '60 Learning Designs & Internship',
    titleBn: '৬০টি লার্নিং ডিজাইন ও স্কুল ইন্টার্নশিপ',
    summaryBn: 'তৃতীয় সেমিস্টারে ১৬ সপ্তাহের স্কুল ইন্টার্নশিপে বাস্তব শ্রেণিকক্ষে গিয়ে ৬০টি লার্নিং ডিজাইন (LD) বাস্তবায়ন করতে হয়।',
    keyPointsBn: [
      'শিখন উদ্দেশ্য (Learning Goals) সর্বদা আচরণগত ও পরিমাপযোগ্য ভাষায় লেখা হয়।',
      'পূর্বজ্ঞান যাচাই, শিক্ষণ-উপকরণ (TLM) ও মূল্যায়ন পত্র প্রতিটি LD-এর অপরিহার্য অংশ।',
      'Achievement Test ও Field Engagement রিপোর্ট এই সেমিস্টারের মূল প্র্যাকটিকাম।',
    ],
    classroomExampleBn: '‘চাপ ও বল’ পড়াতে প্লাস্টিকের বোতলে ছিদ্র করে জলের ফোয়ারা দেখানো দারুণ কম খরচের TLM।',
    checkQuestionBn: 'WBUTTEPA B.Ed. তৃতীয় সেমিস্টারে মোট কতটি Learning Design তৈরি করতে হয়?',
    optionsBn: ['২০টি', '৪০টি', '৬০টি', '৮০টি'],
    correctIndex: 2,
  },
  {
    id: 'les_137b_action',
    semester: 3,
    courseCode: 'Course 1.3.7B',
    titleEn: 'Action Research Cycle',
    titleBn: 'কর্মমূলক গবেষণা (Action Research)',
    summaryBn: 'শিক্ষক নিজেই শ্রেণিকক্ষের তাৎক্ষণিক সমস্যা (যেমন বানান ভুল বা অনুপস্থিতি) বৈজ্ঞানিক উপায়ে সমাধান করতে Action Research করেন।',
    keyPointsBn: [
      '৪টি চক্রাকার ধাপ: Plan → Act → Observe → Reflect।',
      'এটি সাধারণ গবেষণার মতো বৃহৎ নয়—নির্দিষ্ট ক্লাস বা স্কুলের উন্নতির জন্য করা হয়।',
      'তথ্য সংগ্রহের জন্য প্রশ্নোত্তর, পর্যবেক্ষণ ছক ও সাক্ষাৎকার ব্যবহৃত হয়।',
    ],
    classroomExampleBn: 'ক্লাসে ছাত্ররা যদি ভগ্নাংশে বারবার ভুল করে, নতুন TLM পরিকল্পনা করে ফলাফল যাচাই করো।',
    checkQuestionBn: 'Action Research চক্রের সঠিক ক্রম কোনটি?',
    optionsBn: [
      'Act → Plan → Reflect → Observe',
      'Plan → Act → Observe → Reflect',
      'Observe → Plan → Reflect → Act',
      'Reflect → Act → Plan → Observe',
    ],
    correctIndex: 1,
  },
  // ================= SEMESTER 4 =================
  {
    id: 'les_1410_rpwd',
    semester: 4,
    courseCode: 'Course 1.4.10',
    titleEn: 'Inclusive School & RPwD Act 2016',
    titleBn: 'অন্তর্ভুক্তিমূলক বিদ্যালয় ও RPwD Act 2016',
    summaryBn: 'প্রত্যেক শিশু—সে যেই হোক না কেন—একই সাধারণ শ্রেণিকক্ষে সম্মান ও সমান সুযোগ নিয়ে পড়বে, এটাই অন্তর্ভুক্তিমূলক শিক্ষা।',
    keyPointsBn: [
      'RPwD Act 2016: মোট ২১ ধরনের প্রতিবন্ধকতা স্বীকৃত।',
      'UDL (Universal Design for Learning): বহু মাধ্যমে বিষয় উপস্থাপন, অংশগ্রহণ ও প্রকাশ।',
      'IEP (Individualized Education Plan): বিশেষ চাহিদার শিশুর জন্য ব্যক্তিগত শিক্ষা পরিকল্পনা।',
    ],
    classroomExampleBn: 'দৃষ্টিশক্তি কম থাকা শিক্ষার্থীকে সামনের বেঞ্চে বসানো ও বড় ফন্টের হ্যান্ডআউট দেওয়া।',
    checkQuestionBn: 'RPwD Act 2016 অনুযায়ী ভারতে মোট কত ধরনের প্রতিবন্ধকতা স্বীকৃত?',
    optionsBn: ['৭ ধরনের', '১৪ ধরনের', '২১ ধরনের', '২৮ ধরনের'],
    correctIndex: 2,
  },
  {
    id: 'les_146_gender',
    semester: 4,
    courseCode: 'Course 1.4.6',
    titleEn: 'Gender, School & Society',
    titleBn: 'লিঙ্গ, বিদ্যালয় ও সমাজ',
    summaryBn: 'শিক্ষক হিসেবে পাঠ্যবই ও শ্রেণিকক্ষের আচরণ থেকে সব ধরনের লিঙ্গ-বৈষম্য দূর করে সমানাধিকার গড়ে তোলা জরুরি।',
    keyPointsBn: [
      'Sex হলো জৈবিক পরিচয়; Gender হলো সমাজ-নির্মিত ভূমিকা ও প্রত্যাশা।',
      'Hidden Curriculum: স্কুলের দৈনন্দিন সংস্কৃতি ও আচরণ থেকে শিশুরা সমতা শেখে।',
      'Gender Audit: পাঠ্যবইয়ে নারী-পুরুষের সমান ও ইতিবাচক উপস্থাপনা যাচাই।',
    ],
    classroomExampleBn: 'বিজ্ঞান ল্যাব ও ক্রীড়া—উভয় ক্ষেত্রেই ছেলে-মেয়ে সবাইকে সমান নেতৃত্বের সুযোগ দাও।',
    checkQuestionBn: 'Sex ও Gender-এর মধ্যে মূল পার্থক্য কী?',
    optionsBn: [
      'দুটোই একই জিনিস',
      'Sex জৈবিক, আর Gender সমাজ-নির্মিত',
      'Gender জৈবিক, আর Sex সমাজ-নির্মিত',
      'কোনোটিই নয়',
    ],
    correctIndex: 1,
  },
  {
    id: 'les_epc3_tpack',
    semester: 4,
    courseCode: 'EPC 3 (ICT)',
    titleEn: 'TPACK & Digital Ethics',
    titleBn: 'শিক্ষায় ICT, TPACK ও ডিজিটাল নৈতিকতা',
    summaryBn: 'প্রযুক্তি শিক্ষকের বিকল্প নয়—সঠিক পেডাগজির সাথে মিলিয়ে ব্যবহার করলে পাঠদান অনেক আকর্ষণীয় হয়।',
    keyPointsBn: [
      'TPACK: Technology + Pedagogy + Content Knowledge-এর সুসমন্বয়।',
      'OER পোর্টাল: DIKSHA, SWAYAM ও ePathshala।',
      'Plagiarism এড়াতে সবসময় উৎস ও Creative Commons লাইসেন্স উল্লেখ করো।',
    ],
    classroomExampleBn: 'ভূগোলের আগ্নেয়গিরি পড়াতে ২ মিনিটের অ্যানিমেশন দেখিয়ে দলগত আলোচনা করা।',
    checkQuestionBn: 'TPACK কাঠামোর ৩টি মূল উপাদান কী কী?',
    optionsBn: [
      'Time, Paper, Chalk',
      'Technology, Pedagogy, Content',
      'Test, Plan, Action',
      'Teaching, Play, Art',
    ],
    correctIndex: 1,
  },
  {
    id: 'les_epc4_yoga',
    semester: 4,
    courseCode: 'EPC 4 (Yoga)',
    titleEn: 'Self-Understanding & Yoga',
    titleBn: 'আত্ম-উপলব্ধি ও যোগব্যায়াম (EPC 4)',
    summaryBn: 'একজন শিক্ষকের মানসিক স্থিতি, সহমর্মিতা ও শারীরিক সুস্থতা সরাসরি শ্রেণিকক্ষের পরিবেশকে প্রভাবিত করে।',
    keyPointsBn: [
      'প্রাণায়াম (যেমন অনুলোম-বিলোম): মানসিক চাপ কমিয়ে মনোযোগ বাড়ায়।',
      'আত্ম-প্রতিফলন (Self-Reflection): নিজের শক্তি ও সীমাবদ্ধতা চেনার অনুশীলন।',
      'সুস্থ দেহে সুস্থ মন—দৈনন্দিন শৃঙ্খলা একজন আদর্শ শিক্ষকের ভিত্তি।',
    ],
    classroomExampleBn: 'পরীক্ষার আগে ২ মিনিট গভীর শ্বাস-প্রশ্বাস চর্চা করলে ছাত্রদের ভয় অনেক কমে।',
    checkQuestionBn: 'মানসিক চাপ কমিয়ে মনোযোগ বাড়াতে কোন অভ্যাসটি সবচেয়ে কার্যকর?',
    optionsBn: ['অতিরিক্ত রাত জাগা', 'প্রাণায়াম ও গভীর শ্বাস-প্রশ্বাস', 'মুখস্থ করা', 'তাড়াহুড়ো করা'],
    correctIndex: 1,
  },
];
