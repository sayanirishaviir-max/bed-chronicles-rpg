import { BilingualText } from './types';

export interface RoomAudioLecture {
  roomId: string;
  roomLabel: string;
  title: string;
  titleBn: string;
  facultyName: string;
  voiceGender: 'male' | 'female';
  narration: BilingualText;
}

export const ROOM_AUDIO_LECTURES: Record<string, RoomAudioLecture> = {
  room101: {
    roomId: 'room101',
    roomLabel: 'Room 101 · Child Dev',
    title: 'Childhood & Cognitive Growth',
    titleBn: 'শিশু বিকাশ ও বৌদ্ধিক বৃদ্ধি',
    facultyName: 'Dr. Moumita Mitra',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম রুম একশো একে। আজকের মূল বিষয় শিশু বিকাশ, ভাষা ও শিখন। পিয়াজেঁর চারটি স্তর—সংবেদন-সঞ্চালনমূলক, প্রাক-সক্রিয়, মূর্ত-সক্রিয় এবং যৌক্তিক-সক্রিয় স্তর মনে রেখো। ভাইগটস্কির নিকটবর্তী বিকাশ অঞ্চল বা জেডপিডি এবং স্ক্যাফোল্ডিং একজন শিক্ষককে শিক্ষার্থীর সঠিক সহায়তা দিতে সাহায্য করে। এরিকসনের মতে কৈশোরকাল হলো আত্মপরিচয় গঠনের সময়—তাই এই বয়সে শাসন নয়, সহমর্মিতা ও সম্মান দরকার। এছাড়াও মনে রেখো, ভাষা শুধু বাংলা বা ইংরেজি ক্লাসের বিষয় নয়; বিজ্ঞান ও গণিতের ক্লাসেও মাতৃভাষার সেতুবন্ধন ব্যবহার করলে শিশুরা গভীরভাবে শেখে।',
      en: 'Welcome to Room 101. Today we cover childhood development, language, and learning. Remember Piaget’s four stages—sensorimotor, preoperational, concrete, and formal operational—alongside Vygotsky’s Zone of Proximal Development and scaffolding. In adolescence, learners seek identity, so empathy works far better than harsh criticism. Finally, Language Across the Curriculum reminds us that every subject teacher builds reading, speaking, and clarity.',
    },
  },
  room102: {
    roomId: 'room102',
    roomLabel: 'Room 102 · Pedagogy',
    title: '5E Constructivist Learning Design',
    titleBn: 'পাঁচটি ধাপে নির্মিতিবাদী পাঠ পরিকল্পনা',
    facultyName: 'Ms. Piyali Bag',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম রুম একশো দুই, পেডাগজি হলে। আমাদের বি.এড. নিয়ম অনুযায়ী প্রতিটি নির্মিতিবাদী পাঠ পরিকল্পনা তৈরি হয় পাঁচটি ধাপে: প্রথমে এনগেজ বা মনোযোগ আকর্ষণ, দ্বিতীয়ত এক্সপ্লোর বা হাতে-কলমে অনুসন্ধান, তৃতীয়ত এক্সপ্লেইন বা ব্যাখ্যা ও আলোচনা, চতুর্থত ইলাবোরেট বা নতুন পরিস্থিতিতে প্রয়োগ এবং শেষে ইভ্যালুয়েট বা ধারাবাহিক মূল্যায়ন। শিক্ষার্থীর পূর্বজ্ঞানকে বাস্তব জীবনের গল্প ও প্রশ্নের সাথে যুক্ত করাই একটি সফল ও আনন্দময় পাঠদানের মূল চাবিকাঠি।',
      en: 'Welcome to Room 102, the Pedagogy Hall. Constructivist Learning Designs follow the 5E cycle: Engage, Explore, Explain, Elaborate, and Evaluate. Linking prior knowledge to familiar real-world stories turns passive listeners into curious, active thinkers.',
    },
  },
  micro_studio: {
    roomId: 'micro_studio',
    roomLabel: 'Micro Studio',
    title: '36-Minute Micro-Teaching Cycle',
    titleBn: 'ছত্রিশ মিনিটের অণু-শিক্ষণ চক্র',
    facultyName: 'Mr. Partha Das',
    voiceGender: 'male',
    narration: {
      bn: 'তুমি এখন অণু-শিক্ষণ বা মাইক্রো-টিচিং স্টুডিওতে আছো। স্ট্যান্ডার্ড ছত্রিশ মিনিটের চক্রটি হলো: ছয় মিনিট পাঠদান, ছয় মিনিট ফিডব্যাক, বারো মিনিট পুনঃপরিকল্পনা, ছয় মিনিট পুনঃপাঠদান এবং ছয় মিনিট পুনঃফিডব্যাক। শুরুতে মনোযোগ তৈরি বা সেট ইনডাকশন, গভীর প্রশ্ন করা, পঁয়তাল্লিশ ডিগ্রি কোণে দাঁড়িয়ে বোর্ডে স্পষ্ট লেখা, ইতিবাচক উৎসাহ দেওয়া ও বাস্তব উদাহরণ প্রয়োগ—এই পাঁচটি মূল দক্ষতা নিখুঁতভাবে অনুশীলন করো। মনে রেখো, ছোট পরিসরে নিজেকে শাণিত করলেই বড় শ্রেণিকক্ষে আত্মবিশ্বাস জন্মায়।',
      en: 'You are in the Micro-Teaching Studio. Follow the standard 36-minute cycle: Teach 6 minutes, Feedback 6 minutes, Re-plan 12 minutes, Re-teach 6 minutes, and Re-feedback 6 minutes. Refine Set Induction, Probing Questions, neat 45-degree board writing, Positive Reinforcement, and Illustration with Examples.',
    },
  },
  ict_lab: {
    roomId: 'ict_lab',
    roomLabel: 'ICT Lab',
    title: 'TPACK & Open Educational Resources',
    titleBn: 'তথ্যপ্রযুক্তি ও স্মার্ট শিক্ষা ল্যাব',
    facultyName: 'Mr. Dipak Kumar Manna',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম তথ্যপ্রযুক্তি ও স্মার্ট মিডিয়া ল্যাবে। আধুনিক শিক্ষকের জন্য বিষয়বস্তু, পাঠদান পদ্ধতি এবং প্রযুক্তির সঠিক সমন্বয় বা টিপ্যাক খুব জরুরি। দীক্ষা, স্বয়ং এবং ই-পাঠশালার মতো মুক্ত শিক্ষা মাধ্যম ব্যবহার করলে পাঠদান আরও আকর্ষণীয় ও সহজবোধ্য হয়ে ওঠে। ফ্লিপড ক্লাসরুমে শিক্ষার্থীরা আগেই সংক্ষিপ্ত ভিডিও দেখে আসে এবং ক্লাসে চলে সমস্যা সমাধান ও আলোচনা। সবসময় কপিরাইট ও ক্রিয়েটিভ কমন্স নিয়ম মেনে অন্যের কাজের উৎস উল্লেখ করো এবং প্লেজারিজম এড়িয়ে চলো।',
      en: 'Welcome to the ICT and Smart Media Lab. Effective digital teaching balances Content, Pedagogy, and Technology through the TPACK framework. Use Indian Open Educational Resources such as DIKSHA, SWAYAM, and e-Pathshala, explore flipped classrooms, and always prevent plagiarism by crediting Creative Commons sources.',
    },
  },
  library: {
    roomId: 'library',
    roomLabel: 'Central Library',
    title: 'Action Research & Academic Reading',
    titleBn: 'কর্মমূলক গবেষণা ও গভীর পঠন',
    facultyName: 'Mr. Gobinda Santra',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম কেন্দ্রীয় গ্রন্থাগারে। আমি গোবিন্দ সাঁতরা। গভীর পঠনের জন্য এসকিউথ্রিআর পদ্ধতি—সার্ভে, কোয়েশ্চেন, রিড, রিসাইট ও রিভিউ অনুশীলন করো। মূল ভাব দ্রুত বুঝতে স্কিমিং এবং নির্দিষ্ট তথ্য বা তারিখ খুঁজতে স্ক্যানিং ব্যবহার করা হয়। ক্লাসরুমের বাস্তব সমস্যা সমাধানের জন্য কর্মমূলক গবেষণার চারটি ধাপ—পরিকল্পনা, প্রয়োগ, পর্যবেক্ষণ এবং প্রতিফলন মেনে চলা হয়। লাইব্রেরি ডেস্ক থেকে রেফারেন্স বই নিয়ে প্রতিফলনমূলক ডায়েরি লিখলে তোমার জ্ঞান ও ইপিসি একের প্রস্তুতি দুটোই মজবুত হবে।',
      en: 'Welcome to the Central Library. I am Gobinda Santra. Practice SQ3R—Survey, Question, Read, Recite, and Review—and know when to skim for gist versus scan for facts. Solve real classroom problems through Action Research: Plan, Act, Observe, and Reflect. Pair reference books with your reflective journal for EPC 1 mastery.',
    },
  },
  inclusive_room: {
    roomId: 'inclusive_room',
    roomLabel: 'Inclusive Room',
    title: 'RPwD Act 2016 & Universal Design',
    titleBn: 'অন্তর্ভুক্তিমূলক শিক্ষা ও সবার সমান অধিকার',
    facultyName: 'Mrs. Sonali Paul',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম অন্তর্ভুক্তিমূলক শিক্ষা কক্ষে। ২০১৬ সালের আরপিডব্লিউডি আইন অনুযায়ী ভারতে একুশ ধরনের প্রতিবন্ধকতা স্বীকৃত এবং প্রতিটি শিশুর বাধামুক্ত শিক্ষার আইনি অধিকার আছে। মনে রেখো, অন্তর্ভুক্তিমূলক শিক্ষায় শিশুকে নয়, বিদ্যালয়কেই শিশুর চাহিদা অনুযায়ী নিজেকে বদলাতে হয়। সার্বজনীন শিখন নকশার তিনটি স্তম্ভ—একাধিক মাধ্যমে অংশগ্রহণ, উপস্থাপনা ও প্রকাশ এবং ব্যক্তিগত শিক্ষা পরিকল্পনা প্রতিটি শিশুকে সমানভাবে এগিয়ে যেতে সাহায্য করে। পাশাপাশি পাঠ্যবই ও শ্রেণিকক্ষের আচরণে লিঙ্গ-সমতা বজায় রাখা একজন সচেতন শিক্ষকের প্রধান দায়িত্ব।',
      en: 'Welcome to the Inclusive Resource Room. India’s RPwD Act 2016 recognizes 21 disability categories with guaranteed inclusive schooling rights. True inclusion adapts the school to the child rather than forcing conformity. Combine UDL’s three pillars, individualized education plans, and gender-equitable practices so every learner thrives.',
    },
  },
  psych_lab: {
    roomId: 'psych_lab',
    roomLabel: 'Psychology Lab',
    title: 'Multiple Intelligences & Guidance',
    titleBn: 'বহু বুদ্ধিমত্তা ও মনোবৈজ্ঞানিক পরামর্শ',
    facultyName: 'Mr. Malay Kanti Acharya',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম মনোবিজ্ঞান ও কাউন্সেলিং ল্যাবে। হাওয়ার্ড গার্ডনার দেখিয়েছেন যে মানুষের বুদ্ধিমত্তা শুধু এক ধরনের নয়—ভাষাগত, গাণিতিক, সংগীত, স্থানিক, শারীরিক, প্রকৃতিবাদী, আন্তঃব্যক্তিক ও অন্তঃব্যক্তিক বহু বুদ্ধিমত্তা রয়েছে। তাই কোনো ছাত্র অঙ্কে দুর্বল হলেও সে গান, ছবি বা নেতৃত্বে অসাধারণ হতে পারে। কিশোর-কিশোরীদের মানসিক চাপ কমাতে, আত্মবিশ্বাস বাড়াতে এবং সঠিক লক্ষ্য নির্ধারণে সহানুভূতিশীল নির্দেশনা ও কাউন্সেলিং অত্যন্ত গুরুত্বপূর্ণ।',
      en: 'Welcome to the Psychology and Guidance Lab. Howard Gardner showed that human intelligence is plural—linguistic, logical, musical, spatial, bodily, naturalist, interpersonal, and intrapersonal. Support adolescent wellbeing through empathetic counseling that nurtures each student’s distinct strengths.',
    },
  },
  science_lab: {
    roomId: 'science_lab',
    roomLabel: 'Science & TLM Lab',
    title: 'Inquiry Learning & Low-Cost TLM',
    titleBn: 'বিজ্ঞান পরীক্ষাগার ও শিক্ষা উপকরণ',
    facultyName: 'Mr. Prasanta Maiti',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম বিজ্ঞান ও শিক্ষা উপকরণ ল্যাবে। মুখস্থ নয়, পর্যবেক্ষণ, অনুমান, পরীক্ষা ও সিদ্ধান্তের মাধ্যমেই বিজ্ঞান শেখা সবচেয়ে আনন্দদায়ক। এডগার ডেলের অভিজ্ঞতার শঙ্কু বলে, শুধু শুনে নয়, নিজে হাতে পরীক্ষা করলে ধারণা অনেক বেশি দিন মনে থাকে। ফেলে দেওয়া প্লাস্টিক বোতল, কার্ডবোর্ড, চুম্বক ও গাছের পাতার মতো কম খরচের স্থানীয় উপকরণ দিয়ে ফুসফুসের মডেল বা পেরিস্কোপ তৈরি করে শ্রেণিকক্ষে ব্যবহার করো।',
      en: 'Welcome to the Science and TLM Lab. True science teaching replaces rote memorization with observation, hypothesis, experimentation, and conclusion. As Edgar Dale’s Cone of Experience reminds us, hands-on doing builds lasting understanding—craft memorable models from low-cost local recycled items.',
    },
  },
  auditorium: {
    roomId: 'auditorium',
    roomLabel: 'Seminar Auditorium',
    title: 'Stage Presence, Debates & Public Speaking',
    titleBn: 'মঞ্চ উপস্থিতি, বিতর্ক ও বক্তৃতা',
    facultyName: 'Mr. Sankar Prasad Maiti',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম সেমিনার ও অডিটোরিয়াম হলে। একজন সফল শিক্ষকের সবচেয়ে বড় শক্তি হলো স্পষ্ট উচ্চারণ, কণ্ঠস্বরের ওঠানামা ও মঞ্চভীতি জয় করার ক্ষমতা। স্লাইডে অল্প কথা ও স্পষ্ট ছবি রাখো এবং পুরো দর্শকদের সাথে দৃষ্টি-সংযোগ বজায় রেখো। বিতর্কে বিপক্ষের মতকে সম্মান জানিয়ে যুক্তি ও তথ্য দিয়ে কথা বলো—এখানেই তোমার আত্মবিশ্বাসী উপস্থাপনা তৈরি হবে।',
      en: 'Welcome to the Seminar Auditorium. Clear diction, expressive voice modulation, calm pacing, and eye contact turn ordinary talks into memorable teaching moments. Keep slides visual and concise, and practice respectful evidence-based debate.',
    },
  },
  music_studio: {
    roomId: 'music_studio',
    roomLabel: 'Music & Art Studio',
    title: 'Rabindra Sangeet, Drama & EPC 2',
    titleBn: 'সংগীত, নাটক ও চারুকলা স্টুডিও',
    facultyName: 'Ms. Piyali Bag',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম সংগীত, নাটক ও চারুকলা স্টুডিওতে। গান, আলপনা, পুতুলনাচ, ভূমিকা অভিনয় ও ছবির মাধ্যমে কঠিন পড়াশোনাকেও শিশুর কাছে মধুর করে তোলা যায়। দলগত ছড়া ও সংগীত লাজুক শিক্ষার্থীদের ভয় দূর করে দেয়। ইপিসি দুই-এর সৃজনশীল আলপনা, নাট্য-পাণ্ডুলিপি ও শিল্পকলার কাজগুলো এখানে প্রাণবন্তভাবে অনুশীলন করো।',
      en: 'Welcome to the Music, Drama, and Art Studio. Group songs, rhymes, alpana, puppetry, and role play dissolve shyness and bring history, literature, and geometry alive. Use this studio to craft meaningful portfolios for EPC 2.',
    },
  },
  sports_ground: {
    roomId: 'sports_ground',
    roomLabel: 'Sports & Yoga Ground',
    title: 'Physical Education, Teamwork & EPC 4',
    titleBn: 'শারীরশিক্ষা, খেলার মাঠ ও যোগব্যায়াম',
    facultyName: 'Mr. Ranjit Kumar Patra',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম খেলার মাঠ ও যোগা প্রাঙ্গণে। সুস্থ দেহেই সুস্থ ও প্রশান্ত মন গড়ে ওঠে। প্রতিদিন সূর্যনমস্কার, অনুলোম-বিলোম ও ভ্রামরী প্রাণায়ামের অনুশীলন মনোযোগ ও ধৈর্য বাড়ায়। খেলাধুলায় শুধু জয়-পরাজয় নয়, দলগত শৃঙ্খলা, অন্তর্ভুক্তিমূলক অংশগ্রহণ ও সহমর্মিতাই আসল শিক্ষা। পরীক্ষার আগে দুই মিনিটের গভীর শ্বাস-প্রশ্বাসের বিরতি শিক্ষার্থীদের মানসিক চাপ কমিয়ে দেয়।',
      en: 'Welcome to the Sports and Yoga Ground. A healthy body nurtures a calm teacher’s mind. Daily Suryanamaskar, Anulom-Vilom, and Bhramari breathwork sharpen focus, while inclusive playground games cultivate teamwork and fair play for EPC 4.',
    },
  },
  hostel_room: {
    roomId: 'hostel_room',
    roomLabel: 'Student Hostel',
    title: 'Student Hostel Rest',
    titleBn: 'ছাত্র-ছাত্রী আবাস ও বিশ্রাম কক্ষ',
    facultyName: 'Hostel Warden',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম তোমার হস্টেল রুমে। সারাদিনের ক্লাস, ল্যাব ও মাঠের কাজের পর এখানে বিছানায় শুয়ে বিশ্রাম নিলে এনার্জি পুরোপুরি ফিরে আসবে এবং সকাল দশটায় পরের দিনের কলেজ শুরু হবে। পড়ার টেবিলে বসে রিভিশন দিতে পারো এবং নিজের অভিজ্ঞতা ডায়েরিতে লিখে রাখো।',
      en: 'Welcome back to your Hostel Room. After a full day of lectures, labs, and campus life, rest on your bed to restore energy and wake fresh at 10 AM, or review your study notes and daily diary.',
    },
  },
};
