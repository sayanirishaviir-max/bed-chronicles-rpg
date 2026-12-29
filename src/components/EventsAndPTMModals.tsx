import { useEffect, useState } from 'react';
import {
  X,
  Sparkles,
  Volume2,
  Square,
  CheckCircle2,
  Users,
  Flower2,
  Music,
  Palette,
  Award,
} from 'lucide-react';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState, VoiceGender } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

// ==================== DATA: SARASWATI PUJA & CULTURAL FEST ====================
interface CulturalChallenge {
  id: string;
  section: 'puja' | 'cultural';
  title: string;
  speaker: string;
  gender: VoiceGender;
  question: { bn: string; en: string };
  options: Array<{ text: { bn: string; en: string }; isBest: boolean; reply: { bn: string; en: string } }>;
  xp: number;
  credits: number;
}

const CULTURAL_CHALLENGES: CulturalChallenge[] = [
  {
    id: 'puja_saraswati_values',
    section: 'puja',
    title: 'Saraswati Puja · Pushpanjali & Values',
    speaker: 'Dr. Moumita Mitra',
    gender: 'female',
    question: {
      bn: 'সরস্বতী পূজার দিন অঞ্জলি ও প্রসাদ বিতরণের পাশাপাশি একজন ভাবী শিক্ষক হিসেবে তুমি কোন উদ্যোগটি নেবে?',
      en: 'Alongside Pushpanjali on Saraswati Puja, what meaningful teacher initiative will you lead?',
    },
    options: [
      {
        text: {
          bn: 'পাশের গ্রামের শিশুদের জন্য খাতা-কলম বিতরণ ও হাতেখড়ি অনুষ্ঠান আয়োজন করব',
          en: 'Organize book-notebook distribution & Hatekhari for nearby village children',
        },
        isBest: true,
        reply: {
          bn: 'চমৎকার! বিদ্যা ও সহমর্মিতার মিলনই সরস্বতী পূজার প্রকৃত শিক্ষা।',
          en: 'Wonderful! Blending knowledge with empathy captures the spirit of Saraswati Puja.',
        },
      },
      {
        text: {
          bn: 'উচ্চ শব্দে ডিজে বাজিয়ে সারাদিন আড্ডা দেব',
          en: 'Play loud DJ music all day without any educational activity',
        },
        isBest: false,
        reply: {
          bn: 'শিক্ষাপ্রতিষ্ঠানে শান্ত, শালীন ও শিক্ষামূলক পরিবেশ বজায় রাখা জরুরি।',
          en: 'Campuses celebrate best with calm, inclusive, and meaningful traditions.',
        },
      },
    ],
    xp: 90,
    credits: 45,
  },
  {
    id: 'puja_ecofriendly',
    section: 'puja',
    title: 'Eco-Friendly Campus Festival',
    speaker: 'Mrs. Sonali Paul',
    gender: 'female',
    question: {
      bn: 'পূজা ও অনুষ্ঠানের পর ক্যাম্পাস পরিষ্কার ও পরিবেশবান্ধব রাখতে কোন সিদ্ধান্তটি সবচেয়ে ভালো?',
      en: 'How should students keep the campus eco-friendly after the puja celebration?',
    },
    options: [
      {
        text: {
          bn: 'প্লাস্টিক বর্জন, শালপাতা/মাটির ভাঁড় ব্যবহার ও ফুলগুলো কম্পোস্ট পিতে ফেলা',
          en: 'Skip plastics, use earthen cups/sal leaves, and compost flowers',
        },
        isBest: true,
        reply: {
          bn: 'অসাধারণ! পরিবেশ সচেতনতাও B.Ed. শিক্ষার একটি বড় অংশ।',
          en: 'Excellent! Eco-responsibility is an essential teacher value.',
        },
      },
      {
        text: {
          bn: 'প্লাস্টিকের গ্লাস ও থালা পুকুরের ধারে ফেলে দেব',
          en: 'Dump plastic plates and cups near the campus pond',
        },
        isBest: false,
        reply: {
          bn: 'প্লাস্টিক জল ও মাটি দূষিত করে এবং বর্ষায় মশার প্রজনন বাড়ায়।',
          en: 'Plastic pollutes water and creates mosquito breeding pockets.',
        },
      },
    ],
    xp: 80,
    credits: 40,
  },
  {
    id: 'cult_rabindra_nazrul',
    section: 'cultural',
    title: 'Annual Cultural Fest · Quiz',
    speaker: 'Mr. Debabrata Baishnab',
    gender: 'male',
    question: {
      bn: 'শান্তিনিকেতনে প্রকৃতির কোলে আনন্দময় শিক্ষার ধারণা কে প্রতিষ্ঠা করেছিলেন?',
      en: 'Who founded Santiniketan promoting joyful nature-based education?',
    },
    options: [
      {
        text: {
          bn: 'রবীন্দ্রনাথ ঠাকুর (বিশ্বভারতী, ১৯০১)',
          en: 'Rabindranath Tagore (Santiniketan, 1901)',
        },
        isBest: true,
        reply: {
          bn: 'একদম সঠিক! রবীন্দ্রনাথের শিক্ষা-দর্শনে শিল্প, সংগীত ও প্রকৃতি মিলেমিশে থাকে।',
          en: 'Spot on! Tagore united art, music, freedom, and nature in learning.',
        },
      },
      {
        text: {
          bn: 'লর্ড মেকলে',
          en: 'Lord Macaulay',
        },
        isBest: false,
        reply: {
          bn: 'সঠিক উত্তর হবে রবীন্দ্রনাথ ঠাকুর—তাঁর আশ্রম বিদ্যালয়ই প্রকৃতি-ভিত্তিক শিক্ষার প্রতীক।',
          en: 'The correct answer is Rabindranath Tagore.',
        },
      },
    ],
    xp: 85,
    credits: 40,
  },
  {
    id: 'cult_stage_inclusion',
    section: 'cultural',
    title: 'Cultural Stage · Student Participation',
    speaker: 'Mr. Malay Kanti Acharya',
    gender: 'male',
    question: {
      bn: 'বার্ষিক সাংস্কৃতিক অনুষ্ঠানে একজন লাজুক শিক্ষার্থী মঞ্চে উঠতে ভয় পাচ্ছে। তুমি কী করবে?',
      en: 'A shy student fears stepping on stage during the Annual Fest. How will you help?',
    },
    options: [
      {
        text: {
          bn: 'তাকে প্রথমে দলগত গান/আবৃত্তিতে অংশ নিতে উৎসাহ দেব ও অনুশীলন করাব',
          en: 'Encourage them to join a group song/recitation first & rehearse gently',
        },
        isBest: true,
        reply: {
          bn: 'দারুণ পেডাগজি! ছোট সাফল্যই ধীরে ধীরে মঞ্চ-ভীতি দূর করে আত্মবিশ্বাস গড়ে তোলে।',
          en: 'Great pedagogy! Small group wins build lasting stage confidence.',
        },
      },
      {
        text: {
          bn: 'তাকে বাদ দিয়ে শুধু সেরা ছাত্রদের সুযোগ দেব',
          en: 'Leave them out and pick only already-confident performers',
        },
        isBest: false,
        reply: {
          bn: 'সাংস্কৃতিক অনুষ্ঠান সবার জন্য—প্রত্যেক শিশুর প্রতিভা বিকাশের সমান সুযোগ থাকা উচিত।',
          en: 'Every learner deserves encouragement and a chance to shine.',
        },
      },
    ],
    xp: 85,
    credits: 40,
  },
];

// Symmetrical 5x5 lotus/alpana ring target cells (outer petals + inner diamond + center bindu)
const ALPANA_PATTERN = [
  false, false, true,  false, false,
  false, true,  true,  true,  false,
  true,  true,  true,  true,  true,
  false, true,  true,  true,  false,
  false, false, true,  false, false,
];

// ==================== DATA: PTM (PARENT-TEACHER MEETING) ====================
interface PTMScenario {
  id: string;
  parentName: string;
  parentRole: string;
  parentGender: VoiceGender;
  studentIssue: string;
  concern: { bn: string; en: string };
  options: Array<{
    text: { bn: string; en: string };
    isBest: boolean;
    empathyPts: number;
    parentReply: { bn: string; en: string };
  }>;
  xp: number;
  credits: number;
}

const PTM_SCENARIOS: PTMScenario[] = [
  {
    id: 'ptm_shy_child',
    parentName: 'Mrs. Mamata Banerjee (Parent)',
    parentRole: 'Mother of Class VIII student Riya',
    parentGender: 'female',
    studentIssue: 'Shy & Hesitant in Class',
    concern: {
      bn: 'স্যার/ম্যাডাম, আমার মেয়ে রিয়া বাড়িতে সব পড়া পারে, কিন্তু ক্লাসে ভয়ে হাত তোলে না। আমি খুব চিন্তিত।',
      en: 'Teacher, my daughter Riya knows her lessons at home, but she is too scared to raise her hand in class. I am worried.',
    },
    options: [
      {
        text: {
          bn: 'চিন্তা করবেন না। আমি ক্লাসে ওকে ছোট দলগত কাজে ও সহজ প্রশ্নে উৎসাহ দেব এবং ভালো কাজ করলে প্রশংসা করব।',
          en: 'Please do not worry. I will encourage her with small group tasks and warm praise so her confidence grows step by step.',
        },
        isBest: true,
        empathyPts: 10,
        parentReply: {
          bn: 'অনেক ধন্যবাদ! আপনার এই সহানুভূতিশীল কথা শুনে মনটা সত্যিই হালকা হলো।',
          en: 'Thank you so much! Hearing your supportive plan gives me real relief.',
        },
      },
      {
        text: {
          bn: 'ভয় পেলে পড়াশোনা হবে না, বাড়িতে ওকে কড়া শাসন করবেন।',
          en: 'Being shy will hold her back; you should scold her strictly at home.',
        },
        isBest: false,
        empathyPts: 2,
        parentReply: {
          bn: 'বকুনি দিলে ও তো আরও গুটিয়ে যাবে। একটু নরমভাবে দেখলে ভালো হতো।',
          en: 'Scolding might make her even more withdrawn. Gentle encouragement helps better.',
        },
      },
    ],
    xp: 95,
    credits: 45,
  },
  {
    id: 'ptm_maths_difficulty',
    parentName: 'Mr. Ramen Ghosh (Parent)',
    parentRole: 'Father of Class VII student Anik',
    parentGender: 'male',
    studentIssue: 'Struggling with Mathematics',
    concern: {
      bn: 'অনীক অঙ্কে বারবার কম নম্বর পাচ্ছে। আমি বেশি দূর পড়িনি, তাই বাড়িতে ওকে অঙ্ক বোঝাতে পারি না।',
      en: 'Anik keeps scoring low in Maths. I did not study very far, so I cannot help him solve sums at home.',
    },
    options: [
      {
        text: {
          bn: 'আপনি শুধু ওকে নিয়মিত অনুশীলনের সময় দিন। স্কুলে আমি সহজ ছবি ও বাস্তব উদাহরণ দিয়ে রিমেডিয়াল ক্লাসে ওর ভিত্তি মজবুত করব।',
          en: 'Just help him keep a regular study time. At school I will use visual examples and remedial sessions to build his foundation.',
        },
        isBest: true,
        empathyPts: 10,
        parentReply: {
          bn: 'বাহ, খুব ভালো লাগল! আমরা দুজন মিলে চেষ্টা করলে অনীক নিশ্চয়ই উন্নতি করবে।',
          en: 'That sounds reassuring! Together we will definitely help Anik improve.',
        },
      },
      {
        text: {
          bn: 'বেশি দামের প্রাইভেট টিউশনে দিয়ে দিন, স্কুলে একা সবার দিকে দেখা সম্ভব নয়।',
          en: 'Put him in expensive private tuition; school cannot focus on everyone.',
        },
        isBest: false,
        empathyPts: 2,
        parentReply: {
          bn: 'আমাদের অত সামর্থ্য নেই। স্কুল থেকে একটু সাহায্য পেলে খুব উপকার হতো।',
          en: 'We cannot afford costly tuition. A little support at school would mean a lot.',
        },
      },
    ],
    xp: 95,
    credits: 45,
  },
  {
    id: 'ptm_irregular_attendance',
    parentName: 'Mrs. Fatema Khatun (Parent)',
    parentRole: 'Mother of Class VI student Samir',
    parentGender: 'female',
    studentIssue: 'Frequent Absences During Monsoon',
    concern: {
      bn: 'বর্ষায় রাস্তায় জল জমে থাকায় ও ছোট ভাইয়ের দেখভাল করতে গিয়ে সমীর মাঝে মাঝে স্কুলে আসতে পারে না।',
      en: 'Because of flooded monsoon lanes and helping watch his younger brother, Samir misses school sometimes.',
    },
    options: [
      {
        text: {
          bn: 'আমি আপনাদের অবস্থা বুঝি। যেদিন আসবে না সেদিনের সহজ নোটস বন্ধুর মাধ্যমে পাঠিয়ে দেব, আর আপনিও যথাসম্ভব নিয়মিত পাঠানোর চেষ্টা করবেন।',
          en: 'I understand your situation. I will share simple notes via a classmate when he misses, and let us keep his attendance steady whenever possible.',
        },
        isBest: true,
        empathyPts: 10,
        parentReply: {
          bn: 'আপনি আমাদের সমস্যাটা বুঝলেন, এর জন্য অসংখ্য ধন্যবাদ। সমীর আর পিছিয়ে পড়বে না।',
          en: 'Thank you for understanding our reality without judgment. Samir will keep up!',
        },
      },
      {
        text: {
          bn: 'কী কারণে আসছে না আমার জানার দরকার নেই, অনুপস্থিত থাকলে নাম কেটে দেব।',
          en: 'I do not care about reasons; continued absence will lead to removal from the roll.',
        },
        isBest: false,
        empathyPts: 1,
        parentReply: {
          bn: 'এভাবে বললে ছেলেটা পড়াশোনাই ছেড়ে দিতে পারে।',
          en: 'That approach might push him to drop out completely.',
        },
      },
    ],
    xp: 95,
    credits: 45,
  },
  {
    id: 'ptm_screen_anxiety',
    parentName: 'Mr. Subrata Saha (Parent)',
    parentRole: 'Father of Class IX student Arjun',
    parentGender: 'male',
    studentIssue: 'Mobile Distraction & Exam Stress',
    concern: {
      bn: 'অর্জুন সারাক্ষণ মোবাইল দেখে আর পরীক্ষার আগে খুব নার্ভাস হয়ে পড়ে। কীভাবে ওকে সামলাব বুঝতে পারছি না।',
      en: 'Arjun spends too much time on his phone and feels very anxious before exams. I do not know how to guide him.',
    },
    options: [
      {
        text: {
          bn: 'বাধ্যতামূলক কেড়ে না নিয়ে রুটিন বানিয়ে পড়ার মাঝে ছোট বিরতি দিন, আর ফোনে শিক্ষামূলক কনটেন্ট ও শ্বাসপ্রশ্বাসের ব্যায়াম শেখাব।',
          en: 'Instead of harsh confiscating, set a calm study-break routine and guide him to educational apps and breathing exercises.',
        },
        isBest: true,
        empathyPts: 10,
        parentReply: {
          bn: 'দারুণ পরামর্শ! আজ থেকেই বাড়িতে ভালোবাসার সাথে এই রুটিন চালু করব।',
          en: 'Great advice! We will start this gentle balanced routine at home today.',
        },
      },
      {
        text: {
          bn: 'ফোন ভেঙে দিন আর পরীক্ষার আগে খেলাধুলা একেবারে বন্ধ করে দিন।',
          en: 'Break his phone and stop all play until exams end.',
        },
        isBest: false,
        empathyPts: 2,
        parentReply: {
          bn: 'এতে ওর চাপ ও রাগ দুটোই বেড়ে যাবে বলে মনে হচ্ছে।',
          en: 'I worry that will increase both his stress and resentment.',
        },
      },
    ],
    xp: 95,
    credits: 45,
  },
];

// ==================== 1. SARASWATI PUJA & CULTURAL FEST MODAL ====================
export function CulturalFestModal({
  save,
  onCompleteItem,
  onCompleteAlpana,
  onSelectFestivalTheme,
  onClose,
}: {
  save: PlayerSave;
  onCompleteItem: (id: string, xp: number, credits: number) => void;
  onCompleteAlpana: () => void;
  onSelectFestivalTheme: (theme: 'normal' | 'teachers_day' | 'saraswati_puja' | 'environment_day') => void;
  onClose: () => void;
}) {
  const lang: Language = save.language;
  const doneIds = save.culturalDoneIds || [];
  const [tab, setTab] = useState<'puja' | 'alpana' | 'cultural'>('puja');
  const [active, setActive] = useState<CulturalChallenge | null>(null);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [speakingTag, setSpeakingTag] = useState('');

  // Interactive Alpana Pattern Grid state (5x5 lotus rangoli)
  const [alpanaGrid, setAlpanaGrid] = useState<boolean[]>(() => Array(25).fill(false));
  const [alpanaWon, setAlpanaWon] = useState<boolean>(Boolean(save.alpanaDone));

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  const filtered = CULTURAL_CHALLENGES.filter((c) => c.section === tab);

  const toggleAlpanaCell = (idx: number) => {
    sfx.click();
    setAlpanaGrid((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      const matchesAll = ALPANA_PATTERN.every((target, i) => next[i] === target);
      if (matchesAll && !alpanaWon) {
        setAlpanaWon(true);
        sfx.questComplete();
        onCompleteAlpana();
      }
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#D9A441] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#9A3412] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Flower2 className="w-5 h-5 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                Saraswati Puja & Cultural Fest
              </h3>
              <p className="text-[11px] text-[#FDE68A]/90 truncate">
                {lang === 'bn' ? 'পূজা, আলপনা আঁকা ও বার্ষিক সাংস্কৃতিক প্রতিযোগিতা' : 'Campus Puja values, Alpana art & Annual Fest quiz'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 bg-[#FEF3C7]/70 border-b border-[#E5C97B] shrink-0">
          {[
            { id: 'puja' as const, label: 'Saraswati Puja', Icon: Flower2 },
            { id: 'alpana' as const, label: 'Alpana Art', Icon: Palette },
            { id: 'cultural' as const, label: 'Cultural Fest', Icon: Music },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                stopLectureSpeech();
                sfx.click();
                setTab(id);
                setActive(null);
                setPickedIdx(null);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                tab === id ? 'bg-[#9A3412] text-[#FEF3C7]' : 'text-[#7C2D12] hover:bg-[#FDE68A]/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              sfx.monsoonToggle();
              onSelectFestivalTheme(save.festivalTheme === 'saraswati_puja' ? 'normal' : 'saraswati_puja');
            }}
            className="ml-auto inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-lg bg-[#D9A441] text-[#141C24] text-[11px] font-bold cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            {save.festivalTheme === 'saraswati_puja' ? 'Decor: ON' : 'Decorate Campus'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-4">
          {tab === 'alpana' ? (
            <div className="space-y-4 text-center">
              <div className="rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-3.5 text-xs sm:text-sm text-[#78350F]">
                {lang === 'bn'
                  ? 'হালকা দাগ দেওয়া ঘরগুলোতে ট্যাপ করে একটি সুন্দর পদ্ম-আলপনা সম্পূর্ণ করো (+100 XP · +50 Cr)!'
                  : 'Tap the softly outlined cells to complete the symmetrical Campus Lotus Alpana (+100 XP · +50 Cr)!'}
              </div>

              <div className="grid grid-cols-5 gap-2 max-w-[290px] mx-auto p-4 rounded-2xl bg-[#7C2D12] shadow-lg border-2 border-[#D9A441]">
                {ALPANA_PATTERN.map((isTarget, i) => {
                  const filled = alpanaGrid[i];
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleAlpanaCell(i)}
                      aria-label={`Alpana cell ${i + 1}`}
                      className={`h-11 w-11 rounded-full transition-all cursor-pointer flex items-center justify-center border-2 ${
                        filled
                          ? 'bg-[#FAF7F0] border-[#FDE68A] scale-95 shadow-inner'
                          : isTarget
                            ? 'bg-[#9A3412] border-dashed border-[#FDE68A]/75 hover:bg-[#B45309]'
                            : 'bg-[#5B200B] border-transparent hover:border-white/20'
                      }`}
                    >
                      {filled && (
                        <span
                          className={`h-4 w-4 rounded-full ${
                            i === 12 ? 'bg-[#D97706]' : 'bg-[#DC2626]/75'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {alpanaWon && (
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#ECFDF5] border border-[#059669] px-4 py-2 text-xs sm:text-sm font-bold text-[#065F46]">
                  <Award className="w-4 h-4" />
                  {lang === 'bn' ? 'অসাধারণ আলপনা সম্পন্ন হয়েছে! 🎉' : 'Beautiful Campus Alpana Completed!'}
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setAlpanaGrid(Array(25).fill(false));
                  }}
                  className="min-h-[36px] px-4 rounded-lg border border-[#D6CEBC] bg-white text-xs font-bold text-[#475569] cursor-pointer"
                >
                  Reset Pattern
                </button>
              </div>
            </div>
          ) : !active ? (
            <div className="space-y-3">
              {filtered.map((item) => {
                const done = doneIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setActive(item);
                      setPickedIdx(null);
                      speakLecture(
                        `${item.speaker}. ${item.question[lang]}`,
                        `cult_${item.id}`,
                        lang,
                        item.gender
                      );
                    }}
                    className={`w-full rounded-xl border p-4 text-left flex items-center justify-between gap-3 cursor-pointer ${
                      done ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-white border-[#D6CEBC] hover:border-[#9A3412]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#9A3412]">{item.speaker}</div>
                      <div className="text-sm font-bold text-[#14202E] mt-0.5">{item.title}</div>
                      <div className="text-xs text-[#64748B] mt-0.5 line-clamp-2">{item.question[lang]}</div>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                    ) : (
                      <span className="text-xs font-mono-num font-bold text-[#9A3412] shrink-0">+{item.xp} XP</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#9A3412]">{active.speaker}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const tag = `cult_${active.id}`;
                      if (speakingTag === tag) stopLectureSpeech();
                      else speakLecture(active.question[lang], tag, lang, active.gender);
                    }}
                    className="inline-flex items-center gap-1 min-h-[28px] px-2.5 rounded-lg bg-[#9A3412] text-[#FEF3C7] text-[11px] font-bold cursor-pointer"
                  >
                    {speakingTag === `cult_${active.id}` ? <Square className="w-2.5 h-2.5 fill-current" /> : <Volume2 className="w-3 h-3" />}
                    {speakingTag === `cult_${active.id}` ? 'Stop' : 'Listen'}
                  </button>
                </div>
                <p className="text-sm font-semibold text-[#14202E] leading-relaxed">{active.question[lang]}</p>
              </div>

              <div className="space-y-2">
                {active.options.map((opt, idx) => {
                  const answered = pickedIdx !== null;
                  const picked = pickedIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedIdx(idx);
                        if (opt.isBest) sfx.correct();
                        else sfx.wrong();
                        speakLecture(
                          opt.text[lang],
                          `cult_ans_${active.id}`,
                          lang,
                          save.gender,
                          () => speakLecture(opt.reply[lang], `cult_rep_${active.id}`, lang, active.gender)
                        );
                      }}
                      className={`w-full rounded-xl border p-3.5 text-left text-xs sm:text-sm cursor-pointer ${
                        answered
                          ? opt.isBest
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                            : picked
                              ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#E2D9C5] opacity-60'
                          : 'bg-white border-[#D6CEBC] hover:border-[#9A3412]'
                      }`}
                    >
                      {opt.text[lang]}
                    </button>
                  );
                })}
              </div>

              {pickedIdx !== null && (
                <>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 text-xs text-[#334155]">
                    <strong>{active.speaker}:</strong> {active.options[pickedIdx].reply[lang]}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[42px] rounded-xl border border-[#D6CEBC] text-xs font-bold cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        onCompleteItem(active.id, active.xp, active.credits);
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[42px] rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                    >
                      Claim +{active.xp} XP
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== 2. PARENT-TEACHER MEETING (PTM) ROLEPLAY MODAL ====================
export function PTMModal({
  save,
  onCompletePTM,
  onClose,
}: {
  save: PlayerSave;
  onCompletePTM: (ptmId: string, xp: number, credits: number, confDelta: number) => void;
  onClose: () => void;
}) {
  const lang: Language = save.language;
  const doneIds = save.ptmDoneIds || [];
  const [active, setActive] = useState<PTMScenario | null>(null);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [speakingTag, setSpeakingTag] = useState('');

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    speakLecture(
      `${active.parentName}. ${active.concern[lang]}`,
      `ptm_${active.id}`,
      lang,
      active.parentGender
    );
  }, [active, lang]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/70 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#14532D] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Users className="w-5 h-5 text-[#BBF7D0] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                Parent-Teacher Meeting (PTM)
              </h3>
              <p className="text-[11px] text-[#DCFCE7] truncate">
                {lang === 'bn'
                  ? 'অভিভাবকের উদ্বেগ শুনে সহানুভূতির সাথে শিক্ষক হিসেবে সমাধান দাও'
                  : 'Listen to parents and respond with calm, empathetic teacher guidance'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-3">
          {!active ? (
            <>
              <div className="text-xs font-mono-num text-[#64748B]">
                Completed: {doneIds.length}/{PTM_SCENARIOS.length}
              </div>
              {PTM_SCENARIOS.map((sc) => {
                const done = doneIds.includes(sc.id);
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setActive(sc);
                      setPickedIdx(null);
                    }}
                    className={`w-full rounded-xl border p-4 text-left flex items-center justify-between gap-3 cursor-pointer ${
                      done ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-white border-[#D6CEBC] hover:border-[#14532D]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#14532D]">
                        {sc.parentName} · {sc.studentIssue}
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5">{sc.parentRole}</div>
                      <div className="text-xs text-[#334155] mt-1 line-clamp-2">{sc.concern[lang]}</div>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                    ) : (
                      <span className="text-xs font-mono-num font-bold text-[#14532D] shrink-0">+{sc.xp} XP</span>
                    )}
                  </button>
                );
              })}
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#F0FDF4] border border-[#86EFAC] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <div className="text-xs font-bold text-[#14532D]">{active.parentName}</div>
                    <div className="text-[11px] text-[#475569]">{active.parentRole}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const tag = `ptm_${active.id}`;
                      if (speakingTag === tag) stopLectureSpeech();
                      else speakLecture(active.concern[lang], tag, lang, active.parentGender);
                    }}
                    className="inline-flex items-center gap-1 min-h-[28px] px-2.5 rounded-lg bg-[#14532D] text-white text-[11px] font-bold cursor-pointer"
                  >
                    {speakingTag === `ptm_${active.id}` ? <Square className="w-2.5 h-2.5 fill-current" /> : <Volume2 className="w-3 h-3" />}
                    {speakingTag === `ptm_${active.id}` ? 'Stop' : 'Listen'}
                  </button>
                </div>
                <p className="text-sm text-[#14202E] leading-relaxed">“{active.concern[lang]}”</p>
              </div>

              <div className="text-xs font-bold text-[#334155]">
                {lang === 'bn' ? 'একজন শিক্ষক হিসেবে তুমি কী উত্তর দেবে?' : 'How will you respond as a teacher?'}
              </div>

              <div className="space-y-2.5">
                {active.options.map((opt, idx) => {
                  const answered = pickedIdx !== null;
                  const picked = pickedIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedIdx(idx);
                        if (opt.isBest) sfx.correct();
                        else sfx.wrong();
                        speakLecture(
                          opt.text[lang],
                          `ptm_player_${active.id}`,
                          lang,
                          save.gender,
                          () =>
                            speakLecture(
                              opt.parentReply[lang],
                              `ptm_reply_${active.id}`,
                              lang,
                              active.parentGender
                            )
                        );
                      }}
                      className={`w-full rounded-xl border p-3.5 text-left text-xs sm:text-sm cursor-pointer ${
                        answered
                          ? opt.isBest
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                            : picked
                              ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#E2D9C5] opacity-60'
                          : 'bg-white border-[#D6CEBC] hover:border-[#14532D]'
                      }`}
                    >
                      {opt.text[lang]}
                    </button>
                  );
                })}
              </div>

              {pickedIdx !== null && (
                <>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 text-xs text-[#334155] space-y-1">
                    <div className="font-bold text-[#14532D]">{active.parentName}</div>
                    <p>{active.options[pickedIdx].parentReply[lang]}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[42px] rounded-xl border border-[#D6CEBC] text-xs font-bold cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = active.options[pickedIdx];
                        stopLectureSpeech();
                        onCompletePTM(active.id, active.xp, active.credits, chosen.isBest ? 6 : 1);
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[42px] rounded-xl bg-[#14532D] text-white text-xs font-bold cursor-pointer"
                    >
                      Complete PTM (+{active.xp} XP)
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
