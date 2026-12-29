import { BilingualText } from './types';

export interface RoomAudioLecture {
  roomId: string;
  roomLabel: string;
  title: string;
  facultyName: string;
  voiceGender: 'male' | 'female';
  narration: BilingualText;
}

export const ROOM_AUDIO_LECTURES: Record<string, RoomAudioLecture> = {
  room101: {
    roomId: 'room101',
    roomLabel: 'Room 101 · Child Dev',
    title: 'Childhood & Cognitive Growth',
    facultyName: 'Dr. Moumita Mitra',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম রুম ১০১-এ। আজকের মূল বিষয় শিশু বিকাশ ও শিখন। পিয়াজেঁর চারটি স্তর—সংবেদন-সঞ্চালনমূলক, প্রাক-সক্রিয়, মূর্ত-সক্রিয় এবং যৌক্তিক-সক্রিয় স্তর মনে রেখো। ভাইগটস্কির জেডপিডি এবং স্ক্যাফোল্ডিং একজন শিক্ষককে শিক্ষার্থীর সঠিক সহায়তা দিতে সাহায্য করে।',
      en: 'Welcome to Room 101, Child Development Hall. Focus on Piaget’s four cognitive stages and Vygotsky’s Zone of Proximal Development with guided scaffolding.',
    },
  },
  room102: {
    roomId: 'room102',
    roomLabel: 'Room 102 · Pedagogy',
    title: '5E Constructivist Learning Design',
    facultyName: 'Faculty Pedagogy Team',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম রুম ১০২, পেডাগজি হলে। WBUTTEPA নিয়ম অনুযায়ী প্রতিটি লার্নিং ডিজাইন তৈরি হয় পাঁচটি ধাপে: Engage বা মনোযোগ আকর্ষণ, Explore বা অনুসন্ধান, Explain বা ব্যাখ্যা, Elaborate বা প্রয়োগ, এবং Evaluate বা মূল্যায়ন। শিক্ষার্থীর পূর্বজ্ঞানকে নতুন ধারণার সাথে যুক্ত করাই সফল পাঠদানের চাবিকাঠি।',
      en: 'Welcome to Room 102, Pedagogy Hall. Every WBUTTEPA Learning Design follows the 5E constructivist model: Engage, Explore, Explain, Elaborate, and Evaluate.',
    },
  },
  micro_studio: {
    roomId: 'micro_studio',
    roomLabel: 'Micro Studio',
    title: '36-Minute Micro-Teaching Cycle',
    facultyName: 'Micro-Teaching Supervisor',
    voiceGender: 'male',
    narration: {
      bn: 'তুমি এখন মাইক্রো-টিচিং স্টুডিওতে আছো। স্ট্যান্ডার্ড ৩৬ মিনিটের মাইক্রো-টিচিং চক্রটি হলো: ৬ মিনিট পাঠদান, ৬ মিনিট ফিডব্যাক, ১২ মিনিট পুনঃপরিকল্পনা, ৬ মিনিট পুনঃপাঠদান এবং ৬ মিনিট পুনঃফিডব্যাক। সেট ইনডাকশন, প্রশ্নকরণ, ব্ল্যাকবোর্ড রাইটিং, উৎসাহদান ও উদাহরণ প্রয়োগ—এই পাঁচটি দক্ষতা ভালোভাবে অনুশীলন করো।',
      en: 'Welcome to the Micro-Teaching Studio. The standard 36-minute cycle covers Teach 6 minutes, Feedback 6, Re-plan 12, Re-teach 6, and Re-feedback 6 minutes.',
    },
  },
  ict_lab: {
    roomId: 'ict_lab',
    roomLabel: 'ICT Lab',
    title: 'TPACK & Open Educational Resources',
    facultyName: 'Mr. Dipak Kumar Manna',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম আইসিটি ও স্মার্ট মিডিয়া ল্যাবে। আধুনিক শিক্ষকের জন্য টিপ্যাক অর্থাৎ কনটেন্ট, পেডাগজি এবং টেকনোলজির সঠিক সমন্বয় খুব জরুরি। দীক্ষা, স্বয়ং এবং ই-পাঠশালার মতো ওপেন এডুকেশনাল রিসোর্স ব্যবহার করলে পাঠদান আরও আকর্ষণীয় ও সহজবোধ্য হয়ে ওঠে।',
      en: 'Welcome to the ICT and Smart Media Lab. Balance Technology, Pedagogy, and Content using TPACK, and explore open learning platforms like DIKSHA, SWAYAM, and ePathshala.',
    },
  },
  library: {
    roomId: 'library',
    roomLabel: 'Central Library',
    title: 'Action Research & Academic Reading',
    facultyName: 'Mr. Gobinda Santra',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম কেন্দ্রীয় গ্রন্থাগারে। ক্লাসরুমের বাস্তব সমস্যা সমাধানের জন্য অ্যাকশন রিসার্চের চারটি ধাপ—প্ল্যান, অ্যাক্ট, অবজার্ভ এবং রিফ্লেক্ট মেনে চলা হয়। লাইব্রেরি ডেস্ক থেকে রেফারেন্স বই ইস্যু করে পড়লে তোমার জ্ঞান ও এক্সপি দুটোই দ্রুত বাড়বে।',
      en: 'Welcome to the Central Library. Use Action Research—Plan, Act, Observe, Reflect—to solve classroom challenges, and borrow classic reference books from the library desk.',
    },
  },
  inclusive_room: {
    roomId: 'inclusive_room',
    roomLabel: 'Inclusive Room',
    title: 'RPwD Act 2016 & Universal Design',
    facultyName: 'Mrs. Sonali Paul',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম অন্তর্ভুক্তিমূলক শিক্ষা কক্ষে। আরপিডব্লিউডি অ্যাক্ট ২০১৬ অনুযায়ী একুশ ধরনের প্রতিবন্ধকতা স্বীকৃত। ইউনিভার্সাল ডিজাইন ফর লার্নিং ও ব্যক্তিগত শিক্ষা পরিকল্পনা অর্থাৎ আইইপি-এর মাধ্যমে প্রতিটি শিশু সমানভাবে শেখার সুযোগ পায়।',
      en: 'Welcome to the Inclusive Education Room. Under the RPwD Act 2016, 21 disabilities are recognized. Universal Design for Learning and IEPs help every learner succeed together.',
    },
  },
  psych_lab: {
    roomId: 'psych_lab',
    roomLabel: 'Psychology Lab',
    title: 'Multiple Intelligences & Guidance',
    facultyName: 'Mr. Malay Kanti Acharya',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম মনোবিজ্ঞান ও কাউন্সেলিং ল্যাবে। হাওয়ার্ড গার্ডনার দেখিয়েছেন যে মানুষের বুদ্ধিমত্তা শুধু এক ধরনের নয়—ভাষাগত, গাণিতিক, সংগীত, স্থানিক, আন্তঃব্যক্তিক ও অন্তঃব্যক্তিক বহু বুদ্ধিমত্তা রয়েছে। কিশোর-কিশোরীদের মানসিক চাপ কমাতে সহানুভূতিশীল নির্দেশনা অত্যন্ত গুরুত্বপূর্ণ।',
      en: 'Welcome to the Psychology and Guidance Lab. Howard Gardner’s Multiple Intelligences remind us that learners shine across linguistic, logical, spatial, musical, and social strengths.',
    },
  },
  science_lab: {
    roomId: 'science_lab',
    roomLabel: 'Science & TLM Lab',
    title: 'Inquiry Learning & Low-Cost TLM',
    facultyName: 'Prof. Partha Chakraborty',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম সায়েন্স অ্যান্ড টিএলএম ল্যাবে। মুখস্থ নয়, হাতে-কলমে পরীক্ষার মাধ্যমেই বিজ্ঞান শেখা সবচেয়ে আনন্দদায়ক। চার্ট, মডেল ও কম খরচের স্থানীয় উপকরণ দিয়ে কীভাবে কার্যকর টিএলএম তৈরি করা যায়, তা এখানে অনুশীলন করো।',
      en: 'Welcome to the Science and TLM Lab. Hands-on discovery builds real scientific thinking.',
    },
  },
  auditorium: {
    roomId: 'auditorium',
    roomLabel: 'Seminar Auditorium',
    title: 'Stage Presence, Debates & Public Speaking',
    facultyName: 'Dr. Sampa Sengupta',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম সেমিনার ও অডিটোরিয়াম হলে। একজন সফল শিক্ষকের সবচেয়ে বড় শক্তি হলো স্পষ্ট উচ্চারণ, আত্মবিশ্বাসী কণ্ঠস্বর ও মঞ্চভীতি জয় করার ক্ষমতা। এখানে বিতর্ক, সেমিনার ও গল্প বলার চর্চা করো।',
      en: 'Welcome to the Seminar Auditorium. Build clear voice projection and stage confidence.',
    },
  },
  music_studio: {
    roomId: 'music_studio',
    roomLabel: 'Music & Art Studio',
    title: 'Rabindra Sangeet, Drama & EPC 2',
    facultyName: 'Madhumita Ghosh',
    voiceGender: 'female',
    narration: {
      bn: 'স্বাগতম মিউজিক, ড্রামা ও আর্ট স্টুডিওতে। গান, আলপনা, নাটক ও ছবির মাধ্যমে কঠিন পড়াশোনাকেও শিশুর কাছে মধুর করে তোলা যায়। ইপিসি দুই-এর সৃজনশীল কাজগুলো এখানে প্রাণবন্তভাবে অনুশীলন করো।',
      en: 'Welcome to the Music and Art Studio. Bring EPC 2 creativity to life.',
    },
  },
  sports_ground: {
    roomId: 'sports_ground',
    roomLabel: 'Sports & Yoga Ground',
    title: 'Physical Education, Teamwork & EPC 4',
    facultyName: 'Coach Biplab Das',
    voiceGender: 'male',
    narration: {
      bn: 'স্বাগতম খেলার মাঠ ও যোগা প্রাঙ্গণে। সুস্থ দেহেই সুস্থ মন গড়ে ওঠে। খেলাধুলা, দলগত শৃঙ্খলা, অন্তর্ভুক্তিমূলক ক্রীড়া এবং প্রাণায়াম শিক্ষার্থীদের আত্মবিশ্বাস ও সহমর্মিতা বাড়ায়।',
      en: 'Welcome to the Sports Ground and Yoga Lawn. Build fitness, teamwork, and inclusive play.',
    },
  },
};
