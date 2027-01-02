import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

export type TeacherMiniGameId = 'copy_check' | 'lesson_5e' | 'micro_teaching';

interface TeacherMiniGamesModalProps {
  language: Language;
  initialGame?: TeacherMiniGameId;
  onReward: (xp: number, confidenceDelta: number, labelBn: string) => void;
  onClose: () => void;
}

interface CopySheet {
  id: string;
  studentName: string;
  classLabel: string;
  questionBn: string;
  questionEn: string;
  answerBn: string;
  idealScore: number;
  feedbackOptions: {
    id: string;
    labelBn: string;
    labelEn: string;
    quality: 'best' | 'okay' | 'poor';
    noteBn: string;
    noteEn: string;
  }[];
}

const COPY_SHEETS: CopySheet[] = [
  {
    id: 'photo',
    studentName: 'সৌমেন মণ্ডল',
    classLabel: 'অষ্টম শ্রেণি · জীবনবিজ্ঞান',
    questionBn: 'সালোকসংশ্লেষ কাকে বলে? দুটি প্রধান উপাদান লেখো।',
    questionEn: 'Define photosynthesis and name two key elements.',
    answerBn:
      '“গাছ সূর্যের আলো আর পাতার সবুজ অংশ (ক্লোরোফিল) ব্যবহার করে নিজের খাবার নিজে বানায় — এটাই সালোকসংশ্লেষ। উপাদান: জল আর বাতাসের গ্যাস।”',
    idealScore: 4,
    feedbackOptions: [
      {
        id: 'best',
        labelBn: '“দারুণ সহজ ভাষায় লিখেছ! শুধু ‘CO₂’ নামটা ও অক্সিজেন তৈরির কথাটা যোগ করলে ৫-এ ৫ পাবে।”',
        labelEn: '“Great simple explanation! Add CO₂ and oxygen release for full 5/5.”',
        quality: 'best',
        noteBn: 'গঠনমূলক মন্তব্য (Constructive Feedback) শিক্ষার্থীর আত্মবিশ্বাস বাড়ায় এবং কী ঠিক করতে হবে তা স্পষ্ট করে।',
        noteEn: 'Constructive feedback builds confidence and clearly shows what to improve next.',
      },
      {
        id: 'okay',
        labelBn: '“ভালো হয়েছে, আরও একটু পরিষ্কার করে লিখতে হবে।”',
        labelEn: '“Good, try writing a bit more clearly.”',
        quality: 'okay',
        noteBn: 'মন্তব্যটি ভালো, তবে ঠিক কোন তথ্যটা বাদ পড়েছে তা স্পষ্ট করে বললে আরও কার্যকর হতো।',
        noteEn: 'Kind, but specifying the missing term (CO₂ / O₂) helps the learner much more.',
      },
      {
        id: 'poor',
        labelBn: '“অসম্পূর্ণ উত্তর! বই দেখে মুখস্থ করে আসো।”',
        labelEn: '“Incomplete! Go memorize from the textbook.”',
        quality: 'poor',
        noteBn: 'কঠোর ও নেতিবাচক মন্তব্যে ছাত্রের শেখার আগ্রহ কমে যায়। B.Ed. নীতি অনুযায়ী ইতিবাচক নির্দেশনা দাও।',
        noteEn: 'Harsh remarks discourage learners; guide constructively instead.',
      },
    ],
  },
  {
    id: 'piaget',
    studentName: 'রিয়া দাস',
    classLabel: 'B.Ed. সেম ১ · শৈশব ও বিকাশ',
    questionBn: 'পিয়াজেঁর ‘মূর্ত সক্রিয়তার স্তর’ (Concrete Operational Stage) কোন বয়সে দেখা যায় ও একটি বৈশিষ্ট্য লেখো।',
    questionEn: 'State the age range and one trait of Piaget’s Concrete Operational Stage.',
    answerBn:
      '“৭ থেকে ১১ বছর বয়সে দেখা যায়। এই সময় বাচ্চারা যুক্তি দিয়ে ভাবতে পারে, তবে সামনে দেখা যায় এমন জিনিস নিয়ে বেশি ভালো বুঝতে পারে (সংরক্ষণ ধারণা)।”',
    idealScore: 5,
    feedbackOptions: [
      {
        id: 'best',
        labelBn: '“অসাধারণ! বয়সসীমা ও ‘সংরক্ষণ ধারণা’ (Conservation) একদম নির্ভুলভাবে বুঝিয়েছ।”',
        labelEn: '“Excellent! Exact age range and conservation concept explained clearly.”',
        quality: 'best',
        noteBn: 'সঠিক উত্তরে নির্দিষ্ট প্রশংসা (Specific Praise) শিক্ষার্থীকে আরও গভীরে ভাবতে উৎসাহিত করে।',
        noteEn: 'Specific praise reinforces accurate conceptual understanding.',
      },
      {
        id: 'okay',
        labelBn: '“ঠিক আছে, চালিয়ে যাও।”',
        labelEn: '“Okay, keep it up.”',
        quality: 'okay',
        noteBn: 'ইতিবাচক হলেও কী ভালো লিখেছে তা উল্লেখ করলে শিক্ষার্থী তার শক্তিশালী দিক বুঝতে পারে।',
        noteEn: 'Positive, though naming what went right strengthens retention.',
      },
      {
        id: 'poor',
        labelBn: '“উদাহরণ দাওনি তাই নম্বর কাটলাম।”',
        labelEn: '“Cut marks because no example was given.”',
        quality: 'poor',
        noteBn: 'প্রশ্নে উদাহরণ চাওয়া হয়নি — তাই অতিরিক্ত শাস্তিমূলক মন্তব্য ঠিক নয়।',
        noteEn: 'Penalizing beyond what the question asked feels unfair to students.',
      },
    ],
  },
  {
    id: 'democracy',
    studentName: 'অনুপম জানা',
    classLabel: 'নবম শ্রেণি · ইতিহাস ও নাগরিকতা',
    questionBn: 'বিদ্যালয়ে গণতান্ত্রিক পরিবেশের একটি উদাহরণ দাও।',
    questionEn: 'Give one example of a democratic practice inside school.',
    answerBn:
      '“সবার মতামত নিয়ে ক্লাস মনিটর নির্বাচন করা আর সবার জন্য সমান সুযোগ রাখা।”',
    idealScore: 3,
    feedbackOptions: [
      {
        id: 'best',
        labelBn: '“মূল ধারণা একদম ঠিক! এর সাথে ‘শ্রেণিকক্ষের নিয়ম তৈরিতে ছাত্রদের অংশগ্রহণ’ উদাহরণটি লিখলে আরও সমৃদ্ধ হবে।”',
        labelEn: '“Core idea is right! Add student participation in framing class rules to make it stronger.”',
        quality: 'best',
        noteBn: 'শিক্ষার্থীর সঠিক দিককে স্বীকৃতি দিয়ে পরের ধাপ দেখানোই সেরা মূল্যায়ন পদ্ধতি।',
        noteEn: 'Affirming the core idea while scaffolding the next detail is ideal assessment.',
      },
      {
        id: 'okay',
        labelBn: '“একটু ছোট হয়ে গেছে, বড় করে লিখো।”',
        labelEn: '“A bit short, write more.”',
        quality: 'okay',
        noteBn: 'উত্তরের দৈর্ঘ্যের চেয়ে মান ও উদাহরণের দিকনির্দেশনা দেওয়া বেশি জরুরি।',
        noteEn: 'Guiding content quality matters more than asking for length.',
      },
      {
        id: 'poor',
        labelBn: '“খুবই সাধারণ উত্তর, ২ দিলাম।”',
        labelEn: '“Very ordinary answer, giving 2.”',
        quality: 'poor',
        noteBn: 'সঠিক ধারণাকে তুচ্ছ করলে শিক্ষার্থী ক্লাসে নিজের মত প্রকাশে ভয় পায়।',
        noteEn: 'Dismissing a correct thought makes students hesitant to participate.',
      },
    ],
  },
];

interface FiveEStep {
  id: string;
  order: number;
  tag: string;
  titleBn: string;
  descBn: string;
  descEn: string;
}

const FIVE_E_STEPS: FiveEStep[] = [
  {
    id: 'engage',
    order: 1,
    tag: 'Engage',
    titleBn: 'আগ্রহ জাগানো (Engage)',
    descBn: 'মজার প্রশ্ন বা গল্প দিয়ে পূর্বজ্ঞানের সাথে নতুন পাঠ যুক্ত করা।',
    descEn: 'Spark curiosity and connect to prior knowledge.',
  },
  {
    id: 'explore',
    order: 2,
    tag: 'Explore',
    titleBn: 'অনুসন্ধান (Explore)',
    descBn: 'হাতে-কলমে কাজ, পর্যবেক্ষণ বা দলগত আলোচনার সুযোগ দেওয়া।',
    descEn: 'Let students investigate hands-on or in small groups.',
  },
  {
    id: 'explain',
    order: 3,
    tag: 'Explain',
    titleBn: 'ব্যাখ্যা করা (Explain)',
    descBn: 'শিক্ষার্থীর অভিজ্ঞতা শুনে মূল ধারণা ও সংজ্ঞা পরিষ্কার করা।',
    descEn: 'Clarify core concepts based on student findings.',
  },
  {
    id: 'elaborate',
    order: 4,
    tag: 'Elaborate',
    titleBn: 'প্রয়োগ ও সম্প্রসারণ (Elaborate)',
    descBn: 'বাস্তব জীবনের নতুন পরিস্থিতিতে শেখা জ্ঞান প্রয়োগ করানো।',
    descEn: 'Apply the learned concept to new real-world contexts.',
  },
  {
    id: 'evaluate',
    order: 5,
    tag: 'Evaluate',
    titleBn: 'মূল্যায়ন (Evaluate)',
    descBn: 'ছোট প্রশ্ন, কাজ বা প্রতিফলনের মাধ্যমে বোঝাপড়া যাচাই করা।',
    descEn: 'Check understanding via quick tasks or reflection.',
  },
];

interface MicroSkillQ {
  id: string;
  skillBn: string;
  promptBn: string;
  promptEn: string;
  options: {
    id: string;
    labelBn: string;
    labelEn: string;
    correct: boolean;
    whyBn: string;
    whyEn: string;
  }[];
}

const MICRO_QUESTIONS: MicroSkillQ[] = [
  {
    id: 'board_angle',
    skillBn: 'ব্ল্যাকবোর্ড ব্যবহারের দক্ষতা',
    promptBn: 'বোর্ডে লেখার সময় শিক্ষকের কত ডিগ্রি কোণে দাঁড়ানো উচিত যাতে পুরো ক্লাস দেখা যায়?',
    promptEn: 'At what angle should a teacher stand while writing on the board?',
    options: [
      {
        id: '45',
        labelBn: '৪৫° কোণে (পাশ ফিরে, মাঝে মাঝে ছাত্রদের দিকে তাকিয়ে)',
        labelEn: '45° angle (glancing back toward students)',
        correct: true,
        whyBn: 'একদম ঠিক! ৪৫° কোণে দাঁড়ালে লেখা আড়াল হয় না এবং ক্লাসের সাথে চোখের সংযোগ থাকে।',
        whyEn: 'Correct! A 45° angle keeps writing visible and maintains eye contact.',
      },
      {
        id: '180',
        labelBn: 'পুরোপুরি বোর্ডের দিকে মুখ করে (পিছন ফিরে)',
        labelEn: 'Straight facing the board (back to class)',
        correct: false,
        whyBn: 'পিছন ফিরে দাঁড়ালে লেখা ঢেকে যায় আর ক্লাসে মনোযোগ নষ্ট হয়।',
        whyEn: 'Turning your back blocks the board and loses classroom engagement.',
      },
      {
        id: '90',
        labelBn: 'ডেস্কের পিছনে বসে দূর থেকে বলে দেওয়া',
        labelEn: 'Sitting behind the desk dictating',
        correct: false,
        whyBn: 'সক্রিয় বোর্ড ব্যবহারের মাধ্যমে কঠিন ধারণা চোখে দেখিয়ে বোঝানো বেশি কার্যকর।',
        whyEn: 'Active board work visualizes ideas far better than pure dictation.',
      },
    ],
  },
  {
    id: 'set_induction',
    skillBn: 'পাঠ প্রবর্তন দক্ষতা (Set Induction)',
    promptBn: 'নতুন অধ্যায় ‘জলচক্র’ শুরু করার সেরা উপায় কোনটি?',
    promptEn: 'What is the best way to introduce the Water Cycle lesson?',
    options: [
      {
        id: 'story',
        labelBn: 'বর্ষার দিনে ছাদের কাপড় কীভাবে শুকায় — সেই বাস্তব প্রশ্ন করা',
        labelEn: 'Ask a relatable question: how do wet clothes dry?',
        correct: true,
        whyBn: 'চমৎকার! বাস্তব জীবনের অভিজ্ঞতা থেকে শুরু করলেই শিক্ষার্থীর আগ্রহ জাগে।',
        whyEn: 'Great! Linking to everyday life captures immediate curiosity.',
      },
      {
        id: 'dictate',
        labelBn: 'ঢুকেই বোর্ডে কঠিন সংজ্ঞা লিখে খাতায় তুলতে বলা',
        labelEn: 'Immediately copy a complex definition on the board',
        correct: false,
        whyBn: 'পূর্বজ্ঞান যাচাই ছাড়া সরাসরি সংজ্ঞা দিলে ছাত্ররা মুখস্থ করে, বোঝে না।',
        whyEn: 'Skipping prior knowledge leads to rote copying instead of understanding.',
      },
      {
        id: 'warn',
        labelBn: 'বলা যে “এই অধ্যায় না পড়লে পরীক্ষায় ফেল করবে”',
        labelEn: 'Warn that failing this chapter means failing the exam',
        correct: false,
        whyBn: 'ভয় দেখিয়ে নয়, কৌতূহল তৈরি করে পাঠ শুরু করাই আদর্শ Set Induction।',
        whyEn: 'Curiosity motivates learners far better than fear of exams.',
      },
    ],
  },
  {
    id: 'reinforcement',
    skillBn: 'ইতিবাচক উৎসাহদান (Reinforcement)',
    promptBn: 'লাজুক একজন ছাত্র প্রথমবার হাত তুলে আংশিক ঠিক উত্তর দিল। কী করবে?',
    promptEn: 'A shy student raises a hand and gives a partially right answer. What do you do?',
    options: [
      {
        id: 'praise',
        labelBn: 'চেষ্টার জন্য হাসিমুখে প্রশংসা করে ছোট সূত্র (Hint) দিয়ে সম্পূর্ণ করতে সাহায্য করা',
        labelEn: 'Smile, praise the effort, and give a gentle hint to finish',
        correct: true,
        whyBn: 'সেরা সিদ্ধান্ত! এতে আত্মবিশ্বাস বাড়ে এবং পুরো ক্লাস ভুল করতে ভয় পায় না।',
        whyEn: 'Best move! Encouragement plus scaffolding builds a safe classroom.',
      },
      {
        id: 'next',
        labelBn: 'বলা যে “ভুল হয়েছে, বসো — অন্য কেউ বলো”',
        labelEn: 'Say “Wrong, sit down — someone else answer”',
        correct: false,
        whyBn: 'এতে লাজুক ছাত্রটি আর কখনও নিজে থেকে উত্তর দেওয়ার সাহস পাবে না।',
        whyEn: 'Abrupt dismissal discourages shy students from participating again.',
      },
      {
        id: 'ignore',
        labelBn: 'কিছু না বলে নিজেই উত্তর লিখে ফেলা',
        labelEn: 'Ignore and write the answer yourself',
        correct: false,
        whyBn: 'শিক্ষার্থীর অংশগ্রহণকে স্বীকৃতি না দিলে সক্রিয় শিখন বন্ধ হয়ে যায়।',
        whyEn: 'Ignoring participation weakens active learning.',
      },
    ],
  },
];

function shuffleItems<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function TeacherMiniGamesModal({
  language,
  initialGame = 'copy_check',
  onReward,
  onClose,
}: TeacherMiniGamesModalProps) {
  const bn = language === 'bn';
  const [activeGame, setActiveGame] = useState<TeacherMiniGameId>(initialGame);

  // 1. Copy Checking State
  const [copyIdx, setCopyIdx] = useState(0);
  const [pickedScore, setPickedScore] = useState<number | null>(null);
  const [pickedFeedback, setPickedFeedback] = useState<string | null>(null);
  const [copyDone, setCopyDone] = useState(false);
  const [copyXp, setCopyXp] = useState(0);

  // 2. 5E Ordering State
  const [shuffleKey, setShuffleKey] = useState(0);
  const shuffledFiveE = useMemo(
    () => shuffleItems(FIVE_E_STEPS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shuffleKey]
  );
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [wrongFiveEId, setWrongFiveEId] = useState<string | null>(null);
  const [fiveERewarded, setFiveERewarded] = useState(false);

  // 3. Micro-Teaching State
  const [microIdx, setMicroIdx] = useState(0);
  const [microPick, setMicroPick] = useState<string | null>(null);
  const [microScore, setMicroScore] = useState(0);
  const [microDone, setMicroDone] = useState(false);

  const sheet = COPY_SHEETS[copyIdx];
  const currentFeedback = sheet.feedbackOptions.find((f) => f.id === pickedFeedback) || null;
  const microQ = MICRO_QUESTIONS[microIdx];
  const microSelected = microQ.options.find((o) => o.id === microPick) || null;

  const handleSubmitCopy = (fbId: string) => {
    if (pickedFeedback || pickedScore === null) return;
    setPickedFeedback(fbId);
    const fb = sheet.feedbackOptions.find((f) => f.id === fbId)!;
    const scoreDiff = Math.abs(pickedScore - sheet.idealScore);
    const scoreBonus = scoreDiff === 0 ? 15 : scoreDiff === 1 ? 8 : 2;
    const fbBonus = fb.quality === 'best' ? 25 : fb.quality === 'okay' ? 12 : 4;
    const gained = scoreBonus + fbBonus;
    setCopyXp((x) => x + gained);
    if (fb.quality === 'best') {
      sfx.correct();
    } else if (fb.quality === 'okay') {
      sfx.click();
    } else {
      sfx.wrong();
    }
    onReward(gained, fb.quality === 'best' ? 6 : 2, 'খাতা দেখার অনুশীলন');
  };

  const handleNextCopy = () => {
    if (copyIdx < COPY_SHEETS.length - 1) {
      setCopyIdx((i) => i + 1);
      setPickedScore(null);
      setPickedFeedback(null);
    } else {
      sfx.questComplete();
      setCopyDone(true);
    }
  };

  const handleTapFiveE = (step: FiveEStep) => {
    if (orderedIds.includes(step.id)) return;
    const expectedOrder = orderedIds.length + 1;
    if (step.order === expectedOrder) {
      sfx.correct();
      const next = [...orderedIds, step.id];
      setOrderedIds(next);
      setWrongFiveEId(null);
      if (next.length === FIVE_E_STEPS.length && !fiveERewarded) {
        setFiveERewarded(true);
        sfx.questComplete();
        onReward(45, 8, '5E পাঠ পরিকল্পনা সাজানো');
      }
    } else {
      sfx.wrong();
      setWrongFiveEId(step.id);
      window.setTimeout(() => setWrongFiveEId(null), 650);
    }
  };

  const handleResetFiveE = () => {
    setOrderedIds([]);
    setWrongFiveEId(null);
    setFiveERewarded(false);
    setShuffleKey((k) => k + 1);
  };

  const handlePickMicro = (optId: string) => {
    if (microPick) return;
    setMicroPick(optId);
    const opt = microQ.options.find((o) => o.id === optId)!;
    if (opt.correct) {
      sfx.correct();
      setMicroScore((s) => s + 1);
      onReward(25, 5, 'মাইক্রো-টিচিং চ্যালেঞ্জ');
    } else {
      sfx.wrong();
      onReward(6, 1, 'মাইক্রো-টিচিং চ্যালেঞ্জ');
    }
  };

  const handleNextMicro = () => {
    if (microIdx < MICRO_QUESTIONS.length - 1) {
      setMicroIdx((i) => i + 1);
      setMicroPick(null);
    } else {
      sfx.questComplete();
      setMicroDone(true);
    }
  };

  const tabs: { id: TeacherMiniGameId; icon: typeof ClipboardCheck; label: string }[] = [
    { id: 'copy_check', icon: ClipboardCheck, label: bn ? 'খাতা দেখা' : 'Copy Check' },
    { id: 'lesson_5e', icon: Layers, label: bn ? '5E পাঠ পরিকল্পনা' : '5E Lesson Plan' },
    { id: 'micro_teaching', icon: Target, label: bn ? 'মাইক্রো-টিচিং' : 'Micro-Teaching' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'শিক্ষক মিনি-গেম' : 'Teacher Mini-Games'}
    >
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#18222F] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b border-[#D9A441]/45">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-[#FDE68A]">
              {bn ? 'শিক্ষক মিনি-গেম ও দক্ষতা অনুশীলন' : 'Teacher Mini-Games'}
            </h2>
            <p className="text-xs text-[#CBD5E1] truncate">
              {bn
                ? 'খাতা দেখা, 5E পাঠ পরিকল্পনা ও মাইক্রো-টিচিং খেলে XP বাড়াও'
                : 'Practice grading, 5E planning & micro-teaching for XP'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Clean 3-tab switcher */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#EFE9DC] p-2 border-b border-[#1C242B]/10">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeGame === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sfx.click();
                  setActiveGame(t.id);
                }}
                className={`flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl px-2 text-xs sm:text-[13px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#142030] text-[#FDE68A] shadow-sm'
                    : 'bg-white/80 text-[#1E3A5F] hover:bg-white border border-[#1C242B]/8'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* 1. COPY CHECKING GAME */}
          {activeGame === 'copy_check' && (
            <>
              {copyDone ? (
                <div className="text-center py-6 space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#059669]">
                    <Award className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#142030]">
                    {bn ? 'সব খাতা দেখা শেষ!' : 'All Answer Sheets Graded!'}
                  </h3>
                  <p className="text-sm text-[#475569]">
                    {bn
                      ? `দারুণ শিক্ষকতা! খাতা দেখে ও গঠনমূলক মন্তব্য দিয়ে তুমি +${copyXp} XP অর্জন করেছ।`
                      : `Great grading! You earned +${copyXp} XP with constructive feedback.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCopyIdx(0);
                        setPickedScore(null);
                        setPickedFeedback(null);
                        setCopyXp(0);
                        setCopyDone(false);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white border border-[#1C242B]/15 text-xs font-bold text-[#18222F] hover:bg-[#EFE9DC] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      {bn ? 'আবার খেলো' : 'Play Again'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveGame('lesson_5e')}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#0F766E] text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
                    >
                      {bn ? 'পরের খেলা: 5E সাজানো' : 'Next: 5E Ordering'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-[#5C6672] font-semibold">
                    <span>
                      {bn ? `খাতা ${copyIdx + 1}/${COPY_SHEETS.length}` : `Sheet ${copyIdx + 1}/${COPY_SHEETS.length}`}
                    </span>
                    <span className="text-[#1E3A5F]">{sheet.classLabel}</span>
                  </div>

                  {/* Ruled Student Answer Sheet */}
                  <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#C5902E]/45 p-4 space-y-2.5 shadow-inner">
                    <div className="flex items-center justify-between border-b border-[#D9A441]/30 pb-2">
                      <span className="text-xs font-bold text-[#92400E]">
                        {bn ? `ছাত্র/ছাত্রী: ${sheet.studentName}` : `Student: ${sheet.studentName}`}
                      </span>
                      <span className="text-[11px] font-bold text-[#DC2626]">
                        {pickedScore !== null ? `${pickedScore} / 5` : '— / 5'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#1E3A5F]">
                      {bn ? `প্রশ্ন: ${sheet.questionBn}` : `Q: ${sheet.questionEn}`}
                    </p>
                    <p className="text-sm leading-relaxed text-[#1E293B] italic bg-[#FAF7F0] rounded-lg px-3 py-2.5 border-l-4 border-[#1E3A5F]/50">
                      {sheet.answerBn}
                    </p>
                  </div>

                  {/* Step 1: Assign Marks 0-5 */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#5C6672]">
                      {bn ? '১. খাতায় কত নম্বর দেবে? (০ থেকে ৫)' : '1. Choose marks (0–5)'}
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {[0, 1, 2, 3, 4, 5].map((num) => {
                        const selected = pickedScore === num;
                        return (
                          <button
                            key={num}
                            type="button"
                            disabled={Boolean(pickedFeedback)}
                            onClick={() => {
                              sfx.click();
                              setPickedScore(num);
                            }}
                            className={`min-h-[44px] rounded-xl font-bold text-sm border transition-colors cursor-pointer disabled:cursor-default tabular-nums ${
                              selected
                                ? 'bg-[#B91C1C] border-[#991B1B] text-white shadow-sm'
                                : 'bg-white border-[#1C242B]/14 text-[#18222F] hover:border-[#C5902E]'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Pick Constructive Comment */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#5C6672]">
                      {bn
                        ? '২. শিক্ষকের সেরা মন্তব্য বেছে নাও:'
                        : '2. Choose the best teacher feedback:'}
                    </p>
                    <div className="space-y-2">
                      {sheet.feedbackOptions.map((opt) => {
                        const chosen = pickedFeedback === opt.id;
                        const style =
                          chosen && opt.quality === 'best'
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#064E3B]'
                            : chosen && opt.quality === 'okay'
                              ? 'bg-[#FFFBEB] border-[#D97706] text-[#78350F]'
                              : chosen
                                ? 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]'
                                : 'bg-white border-[#1C242B]/12 hover:border-[#C5902E] text-[#18222F]';
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={pickedScore === null || Boolean(pickedFeedback)}
                            onClick={() => handleSubmitCopy(opt.id)}
                            className={`w-full min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${style}`}
                          >
                            {bn ? opt.labelBn : opt.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {currentFeedback && (
                    <div className="rounded-xl bg-[#F4EFE4] border border-[#C5902E]/45 p-4 space-y-3">
                      <div className="flex items-start gap-2.5 text-sm text-[#18222F]">
                        <Sparkles className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-bold text-xs text-[#1E3A5F]">
                            {bn
                              ? `আদর্শ নম্বর: ${sheet.idealScore}/5 · তুমি দিয়েছ: ${pickedScore}/5`
                              : `Ideal mark: ${sheet.idealScore}/5 · Yours: ${pickedScore}/5`}
                          </p>
                          <p className="text-xs leading-relaxed">
                            {bn ? currentFeedback.noteBn : currentFeedback.noteEn}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextCopy}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-xl bg-[#142030] text-xs font-bold text-[#FDE68A] hover:bg-[#1E3A5F] cursor-pointer"
                        >
                          {copyIdx < COPY_SHEETS.length - 1
                            ? bn
                              ? 'পরের খাতা দেখো'
                              : 'Next Sheet'
                            : bn
                              ? 'ফলাফল দেখো'
                              : 'See Summary'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* 2. 5E LESSON PLAN ORDERING GAME */}
          {activeGame === 'lesson_5e' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#EFE9DC] border border-[#C5902E]/35 px-4 py-3 text-xs leading-relaxed text-[#1E3A5F]">
                <span className="font-bold">
                  {bn ? 'কাজ: ' : 'Goal: '}
                </span>
                {bn
                  ? 'নিচের ৫টি 5E পাঠ পরিকল্পনার ধাপ সঠিক ক্রমে (১ থেকে ৫) ট্যাপ করে সাজাও!'
                  : 'Tap all 5 stages of the 5E constructivist lesson plan in exact order (1 to 5)!'}
              </div>

              {/* Progress slots */}
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => {
                  const placedId = orderedIds[num - 1];
                  const placed = FIVE_E_STEPS.find((s) => s.id === placedId);
                  return (
                    <div
                      key={num}
                      className={`rounded-lg border px-1.5 py-2 text-center text-[11px] font-bold transition-colors ${
                        placed
                          ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                          : 'bg-white border-dashed border-[#94A3B8] text-[#94A3B8]'
                      }`}
                    >
                      {placed ? `${num}. ${placed.tag}` : `${num}`}
                    </div>
                  );
                })}
              </div>

              {/* Shuffled tappable cards */}
              <div className="space-y-2">
                {shuffledFiveE.map((step) => {
                  const doneIndex = orderedIds.indexOf(step.id);
                  const placed = doneIndex !== -1;
                  const wrong = wrongFiveEId === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      disabled={placed}
                      onClick={() => handleTapFiveE(step)}
                      className={`w-full min-h-[54px] rounded-xl border px-4 py-3 text-left transition-all cursor-pointer disabled:cursor-default ${
                        placed
                          ? 'bg-[#ECFDF5] border-[#059669] text-[#064E3B]'
                          : wrong
                            ? 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D] animate-pulse'
                            : 'bg-white border-[#1C242B]/14 hover:border-[#C5902E] hover:bg-[#FFFDF7] text-[#18222F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold">
                          {placed ? `${doneIndex + 1}. ` : ''}
                          {bn ? step.titleBn : step.tag}
                        </span>
                        {placed && <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" />}
                      </div>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {bn ? step.descBn : step.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {orderedIds.length === FIVE_E_STEPS.length ? (
                <div className="rounded-xl bg-[#ECFDF5] border border-[#059669] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#065F46]">
                      {bn ? 'সাবাশ! সঠিক 5E ক্রম তৈরি (+45 XP)!' : 'Perfect 5E Sequence (+45 XP)!'}
                    </p>
                    <p className="text-xs text-[#047857]">
                      Engage → Explore → Explain → Elaborate → Evaluate
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveGame('micro_teaching')}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#142030] text-xs font-bold text-[#FDE68A] cursor-pointer"
                  >
                    {bn ? 'মাইক্রো-টিচিং খেলো' : 'Play Micro-Teaching'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetFiveE}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white border border-[#1C242B]/14 text-xs font-semibold text-[#1E3A5F] hover:bg-[#EFE9DC] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {bn ? 'নতুন করে সাজাও' : 'Reshuffle'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 3. MICRO-TEACHING SKILLS CHALLENGE */}
          {activeGame === 'micro_teaching' && (
            <>
              {microDone ? (
                <div className="text-center py-6 space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#059669]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#142030]">
                    {bn ? 'মাইক্রো-টিচিং চ্যালেঞ্জ শেষ!' : 'Micro-Teaching Complete!'}
                  </h3>
                  <p className="text-sm text-[#475569]">
                    {bn
                      ? `তুমি ${MICRO_QUESTIONS.length}টির মধ্যে ${microScore}টি দক্ষতা সঠিক বেছেছ!`
                      : `You nailed ${microScore} of ${MICRO_QUESTIONS.length} teaching skills!`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMicroIdx(0);
                        setMicroPick(null);
                        setMicroScore(0);
                        setMicroDone(false);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white border border-[#1C242B]/15 text-xs font-bold text-[#18222F] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      {bn ? 'আবার খেলো' : 'Play Again'}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[44px] px-5 rounded-xl bg-[#142030] text-xs font-bold text-[#FDE68A] cursor-pointer"
                    >
                      {bn ? 'ক্যাম্পাসে ফিরে যাও' : 'Return to Campus'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#92400E]">
                    <span>{microQ.skillBn}</span>
                    <span className="text-[#5C6672] tabular-nums">
                      {microIdx + 1}/{MICRO_QUESTIONS.length}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-bold text-[#142030] leading-relaxed">
                    {bn ? microQ.promptBn : microQ.promptEn}
                  </p>
                  <div className="space-y-2">
                    {microQ.options.map((opt) => {
                      const picked = microPick === opt.id;
                      const showCorrect = Boolean(microPick) && opt.correct;
                      const cls = showCorrect
                        ? 'bg-[#ECFDF5] border-[#059669] text-[#064E3B]'
                        : picked && !opt.correct
                          ? 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]'
                          : 'bg-white border-[#1C242B]/14 hover:border-[#C5902E] text-[#18222F]';
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={Boolean(microPick)}
                          onClick={() => handlePickMicro(opt.id)}
                          className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-left text-[13px] font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {bn ? opt.labelBn : opt.labelEn}
                        </button>
                      );
                    })}
                  </div>
                  {microSelected && (
                    <div className="rounded-xl bg-[#F4EFE4] border border-[#C5902E]/45 p-4 space-y-3">
                      <p className="text-xs leading-relaxed text-[#1E3A5F] font-medium">
                        {bn ? microSelected.whyBn : microSelected.whyEn}
                      </p>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextMicro}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-xl bg-[#142030] text-xs font-bold text-[#FDE68A] cursor-pointer"
                        >
                          {microIdx < MICRO_QUESTIONS.length - 1
                            ? bn
                              ? 'পরের প্রশ্ন'
                              : 'Next Question'
                            : bn
                              ? 'ফলাফল দেখো'
                              : 'See Summary'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
