import { GAME_ASSETS } from './assets';
import { BilingualText } from './types';

export interface ScenarioChoice {
  id: string;
  label: BilingualText;
  moodDelta: number;       // -25 to +35
  confidenceDelta: number; // -10 to +15
  quality: 'best' | 'okay' | 'poor';
  reaction: BilingualText;
  pedagogyInsight: BilingualText;
}

export interface TeachingScenario {
  id: string;
  scene: 'classroom' | 'courtyard' | 'canteen';
  timeLabel: BilingualText;
  title: BilingualText;
  situation: BilingualText;
  studentLine: BilingualText;
  studentName: BilingualText;
  choices: [ScenarioChoice, ScenarioChoice, ScenarioChoice];
}

export function getScenarioBackdrop(scene: TeachingScenario['scene']): string {
  if (scene === 'courtyard') return GAME_ASSETS.courtyardScene;
  if (scene === 'canteen') return GAME_ASSETS.canteenScene;
  return GAME_ASSETS.classroomScene;
}

export const TEACHING_SCENARIOS: TeachingScenario[] = [
  {
    id: 'back_bench_arjun',
    scene: 'classroom',
    timeLabel: { bn: 'সকাল ১০:৪৫ · ক্লাস ৭', en: '10:45 AM · Class VII' },
    title: { bn: 'পেছনের বেঞ্চের আনমনা ছাত্র', en: 'The Quiet Student at the Back' },
    situation: {
      bn: 'তুমি পড়াচ্ছো, আর পেছনের বেঞ্চে বসে থাকা অর্জুন জানালার বাইরের আমগাছটার দিকে তাকিয়ে আছে। পুরো ক্লাস দেখছে তুমি কী করো।',
      en: 'You are teaching a lesson, while Arjun at the back stares silently at the mango tree outside. The whole class is watching.',
    },
    studentName: { bn: 'অর্জুন (ক্লাস ৭)', en: 'Arjun (Class VII)' },
    studentLine: {
      bn: '“স্যার/ম্যাম... আমার মাথায় ঠিক ঢুকছে না।”',
      en: '“Sir/Ma’am... I really can’t follow this.”',
    },
    choices: [
      {
        id: 'scold',
        label: {
          bn: 'কড়া গলায় বকা দিয়ে সামনে আসতে বলো',
          en: 'Scold him loudly in front of everyone',
        },
        moodDelta: -22,
        confidenceDelta: -6,
        quality: 'poor',
        reaction: {
          bn: 'অর্জুন আরও চুপসে গেল। অন্য ছাত্ররাও ভয়ে প্রশ্ন করা বন্ধ করে দিল।',
          en: 'Arjun shuts down completely, and the rest of the class becomes afraid to speak.',
        },
        pedagogyInsight: {
          bn: 'ভয় দেখালে Affective Filter বেড়ে যায়—শিশু শিখতে পারে না।',
          en: 'Fear raises the affective filter and blocks genuine learning.',
        },
      },
      {
        id: 'ignore',
        label: {
          bn: 'ওকে বাদ দিয়ে নিজের মতো পড়িয়ে যাও',
          en: 'Ignore him and keep lecturing',
        },
        moodDelta: -8,
        confidenceDelta: -2,
        quality: 'okay',
        reaction: {
          bn: 'ক্লাস শেষ হলো ঠিকই, কিন্তু অর্জুন আজ কিছুই বুঝল না।',
          en: 'You finish the syllabus, but Arjun goes home understanding nothing.',
        },
        pedagogyInsight: {
          bn: 'সব ছাত্রের গতি এক নয়—উপেক্ষা করলে শেখার ব্যবধান বাড়ে।',
          en: 'Ignoring slower learners widens the learning gap every day.',
        },
      },
      {
        id: 'connect',
        label: {
          bn: 'হাসিমুখে আমগাছের উদাহরণ দিয়েই পড়াটা বোঝাও',
          en: 'Smile and connect the topic to that mango tree',
        },
        moodDelta: 30,
        confidenceDelta: 12,
        quality: 'best',
        reaction: {
          bn: 'অর্জুনের চোখ উজ্জ্বল হয়ে উঠল! পুরো ক্লাস হেসে হাত তুলে অংশ নিল।',
          en: 'Arjun’s eyes light up! The entire class smiles and raises hands eagerly.',
        },
        pedagogyInsight: {
          bn: 'পূর্বজ্ঞানের সাথে বাস্তব উদাহরণ জোড়াটাই Vygotsky ও Constructivism-এর আসল শক্তি!',
          en: 'Linking new ideas to lived experience is core Constructivism (Vygotsky)!',
        },
      },
    ],
  },
  {
    id: 'math_fear_ritu',
    scene: 'classroom',
    timeLabel: { bn: 'সকাল ১১:৩০ · ক্লাস ৬', en: '11:30 AM · Class VI' },
    title: { bn: 'অঙ্কের নাম শুনলেই ভয়', en: 'Fear of Fractions' },
    situation: {
      bn: 'ভগ্নাংশের নাম শুনতেই রিতু খাতা বন্ধ করে বসে পড়ল। তার মনে হচ্ছে, সে কোনোদিনই অঙ্ক পারবে না।',
      en: 'The moment you say “Fractions”, Ritu closes her notebook. She feels she can never do math.',
    },
    studentName: { bn: 'রিতু (ক্লাস ৬)', en: 'Ritu (Class VI)' },
    studentLine: {
      bn: '“ম্যাম, আমার দ্বারা অঙ্ক হবে না। আমি প্রতিবারই ভুল করি।”',
      en: '“Ma’am, I can’t do math. I always get it wrong.”',
    },
    choices: [
      {
        id: 'activity',
        label: {
          bn: 'একটা কাগজ বা রুটি ভাগ করে হাতে-কলমে দেখাও',
          en: 'Fold a paper or divide a roti together hands-on',
        },
        moodDelta: 32,
        confidenceDelta: 14,
        quality: 'best',
        reaction: {
          bn: '“ওহ্! অর্ধেক আর চার ভাগের এক ভাগ তো এত সহজ!” রিতু নিজেই বোর্ডে করে দেখাল।',
          en: '“Oh! Half and a quarter are this easy!” Ritu walks up and solves it herself.',
        },
        pedagogyInsight: {
          bn: 'মূর্ত থেকে বিমূর্ত (Concrete to Abstract)—Piaget-এর এই ধাপ ভয় দূর করে।',
          en: 'Moving from concrete objects to abstract symbols builds lasting confidence (Piaget).',
        },
      },
      {
        id: 'extra_hw',
        label: {
          bn: 'বাড়িতে ১০টা বাড়তি অঙ্ক করতে বলো',
          en: 'Give her 10 extra homework problems',
        },
        moodDelta: -18,
        confidenceDelta: -5,
        quality: 'poor',
        reaction: {
          bn: 'বাড়তি চাপ দেখে রিতুর অঙ্ক-ভীতি আরও বেড়ে গেল।',
          en: 'The extra burden deepens her math anxiety.',
        },
        pedagogyInsight: {
          bn: 'ভয় পেলে অনুশীলনের পরিমাণ নয়, শেখানোর কৌশল বদলাতে হয়।',
          en: 'Anxiety calls for a new method, not heavier repetition.',
        },
      },
      {
        id: 'reassure_only',
        label: {
          bn: 'বলো “চিন্তা করো না, মুখস্থ করে নাও”',
          en: 'Say “Don’t worry, just memorize the rule”',
        },
        moodDelta: 4,
        confidenceDelta: 0,
        quality: 'okay',
        reaction: {
          bn: 'রিতু একটু শান্ত হলো বটে, তবে আসল ধারণাটা পরিষ্কার হলো না।',
          en: 'Ritu feels slightly calmer, but still doesn’t understand why it works.',
        },
        pedagogyInsight: {
          bn: 'মুখস্থ (Rote Learning) পরীক্ষার পরই ভুলে যায়; ধারণা তৈরি করাই আসল।',
          en: 'Rote memorization fades quickly; conceptual understanding stays.',
        },
      },
    ],
  },
  {
    id: 'canteen_peer_conflict',
    scene: 'canteen',
    timeLabel: { bn: 'দুপুর ১:৩০ · টিফিন বিরতি', en: '1:30 PM · Recess Break' },
    title: { bn: 'চায়ের টেবিলে বন্ধুদের তর্ক', en: 'A Debate Over Chai' },
    situation: {
      bn: 'ক্যান্টিনে টিফিনের সময় দুজন সহপাঠী লেসন প্ল্যান নিয়ে জোরে তর্ক করছে। সবাই তাকিয়ে আছে তুমি কীভাবে সামলাও।',
      en: 'Over bhar chai at the canteen, two classmates argue loudly about whose lesson plan style is better.',
    },
    studentName: { bn: 'সৌম্য ও প্রিয়া', en: 'Soumya & Priya' },
    studentLine: {
      bn: '“শুধু লেকচারই ভালো!” — “না, অ্যাক্টিভিটি ছাড়া কিছুই শেখে না!”',
      en: '“Lectures are enough!” — “No, students learn only by doing!”',
    },
    choices: [
      {
        id: 'balance',
        label: {
          bn: 'দুজনকেই শুনে দেখাও কখন কোন পদ্ধতি কাজে লাগে',
          en: 'Listen to both and show when each method shines',
        },
        moodDelta: 28,
        confidenceDelta: 12,
        quality: 'best',
        reaction: {
          bn: 'দুজনই হেসে একসাথে চায়ে চুমুক দিল—আর দুটো মিশিয়ে নতুন লেসন প্ল্যান বানাল!',
          en: 'Both laugh over chai and blend both ideas into a much stronger lesson plan!',
        },
        pedagogyInsight: {
          bn: 'গণতান্ত্রিক নেতৃত্ব ও সহযোগিতামূলক শেখা (Collaborative Learning) শিক্ষকতার মূল গুণ।',
          en: 'Balanced, democratic facilitation models healthy collaborative learning.',
        },
      },
      {
        id: 'take_side',
        label: {
          bn: 'একজনের পক্ষ নিয়ে অন্যজনকে থামিয়ে দাও',
          en: 'Pick one side and silence the other',
        },
        moodDelta: -15,
        confidenceDelta: -4,
        quality: 'poor',
        reaction: {
          bn: 'অন্য সহপাঠী মন খারাপ করে চুপচাপ উঠে চলে গেল।',
          en: 'The other classmate feels unheard and walks away upset.',
        },
        pedagogyInsight: {
          bn: 'একজন ভালো শিক্ষক কখনো পক্ষপাত করেন না; তিনি আলোচনাকে গঠনমূলক করেন।',
          en: 'Great teachers stay impartial and turn disagreement into inquiry.',
        },
      },
      {
        id: 'leave_table',
        label: {
          bn: 'কিছু না বলে নিজের চা নিয়ে সরে যাও',
          en: 'Say nothing and leave the table',
        },
        moodDelta: -5,
        confidenceDelta: 0,
        quality: 'okay',
        reaction: {
          bn: 'তর্কটা চলতেই থাকল, একটা দারুণ শেখার সুযোগ হাতছাড়া হলো।',
          en: 'The debate keeps simmering and a great learning moment passes.',
        },
        pedagogyInsight: {
          bn: 'ক্লাসরুমের বাইরেও শিক্ষকের ইতিবাচক হস্তক্ষেপ সহমর্মিতা বাড়ায়।',
          en: 'Gentle mediation builds a respectful learning community.',
        },
      },
    ],
  },
  {
    id: 'courtyard_inclusive',
    scene: 'courtyard',
    timeLabel: { bn: 'দুপুর ২:১৫ · মূল প্রাঙ্গণ', en: '2:15 PM · Courtyard' },
    title: { bn: 'সবার জন্য সমান সুযোগ (Inclusive)', en: 'Every Student Belongs' },
    situation: {
      bn: 'সাংস্কৃতিক অনুষ্ঠানে কম দেখতে পাওয়া এক নতুন ছাত্রী অংশ নিতে চাইছে, কিন্তু মঞ্চে ওঠার সিঁড়ি তার জন্য কঠিন।',
      en: 'A student with low vision wants to join the cultural event, but the stage steps make her hesitant.',
    },
    studentName: { bn: 'মৌমিতা (নবীন ছাত্রী)', en: 'Moumita (New Student)' },
    studentLine: {
      bn: '“আমি খুব ভালো গান গাই, কিন্তু স্টেজে উঠতে ভয় লাগছে...”',
      en: '“I love to sing, I’m just nervous about getting onto the stage...”',
    },
    choices: [
      {
        id: 'exclude_kindly',
        label: {
          bn: 'নরম করে বলো “তুমি বসে দেখো, পরেরবার করবে”',
          en: 'Gently tell her to sit out this time',
        },
        moodDelta: -25,
        confidenceDelta: -8,
        quality: 'poor',
        reaction: {
          bn: 'মৌমিতা মাথা নিচু করে বসে রইল। অন্তর্ভুক্তিমূলক শিক্ষার মূল উদ্দেশ্যই ব্যর্থ হলো।',
          en: 'Moumita lowers her head quietly. Inclusion fails when we ask students to wait.',
        },
        pedagogyInsight: {
          bn: 'RPwD আইন ও অন্তর্ভুক্তিমূলক শিক্ষায় কাউকে বাদ দেওয়া যায় না—ব্যবস্থাটা বদলাতে হয়।',
          en: 'Inclusive education (RPwD Act) adapts the environment, never excludes the learner.',
        },
      },
      {
        id: 'adapt_stage',
        label: {
          bn: 'সহপাঠীদের সাহায্যে র‍্যাম্প ও হাতল দিয়ে তাকে মঞ্চে তোলো',
          en: 'Arrange a ramp, railing & peer buddy so she shines on stage',
        },
        moodDelta: 35,
        confidenceDelta: 15,
        quality: 'best',
        reaction: {
          bn: 'মৌমিতার অসাধারণ গানে পুরো প্রাঙ্গণ করতালিতে ভরে উঠল! সবাই গর্বিত বোধ করল।',
          en: 'Moumita’s voice fills the courtyard with applause! Everyone beams with pride.',
        },
        pedagogyInsight: {
          bn: 'UDL (Universal Design for Learning) ও সহমর্মী পরিবেশে প্রতিটি শিশুই সফল হতে পারে।',
          en: 'Universal Design for Learning (UDL) unlocks every learner’s true potential.',
        },
      },
      {
        id: 'seat_sing',
        label: {
          bn: 'নিচের চেয়ারে বসেই গান গাইতে বলো',
          en: 'Let her sing from a chair on the ground',
        },
        moodDelta: 10,
        confidenceDelta: 3,
        quality: 'okay',
        reaction: {
          bn: 'মৌমিতা গাইল ঠিকই, তবে মঞ্চের সমান সম্মানটা পুরোপুরি পেল না।',
          en: 'She sings warmly, though full equal access to the stage was still missing.',
        },
        pedagogyInsight: {
          bn: 'সমান সুযোগ মানে শুধু অনুমতি নয়—সমান মর্যাদা ও প্রবেশাধিকার (Barrier-free access)।',
          en: 'True inclusion means barrier-free, dignified access for all.',
        },
      },
    ],
  },
];
