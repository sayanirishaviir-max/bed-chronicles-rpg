import { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  ClipboardList,
  CheckCircle2,
  Circle,
  Volume2,
  Square,
  Copy,
  Printer,
  ChevronRight,
  RotateCcw,
  Wind,
  Sparkles,
  BookOpenCheck,
  FlaskConical,
  Heart,
} from 'lucide-react';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

// ---------------- EPC 1–4 DATA (Official WBUTTEPA / B.Ed. Practicum) ----------------
export interface EpcItemDef {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  semester: string;
  tasksBn: string[];
  audioSummaryBn: string;
  xpReward: number;
  creditReward: number;
}

export const EPC_ITEMS: EpcItemDef[] = [
  {
    id: 'epc1',
    code: 'EPC 1',
    title: 'Reading & Reflecting on Texts',
    subtitle: 'পাঠ্যবই পড়া ও সমালোচনামূলক প্রতিফলন',
    semester: 'Sem 1',
    tasksBn: [
      'শিক্ষামূলক প্রবন্ধ বা গল্প নির্বাচন করে মূলভাব লেখো।',
      'লেখকের দৃষ্টিভঙ্গি ও শ্রেণিকক্ষে তার প্রয়োগ বিশ্লেষণ করো।',
      'নিজের অভিজ্ঞতার আলোকে এক পাতার প্রতিফলন নোট তৈরি করো।',
    ],
    audioSummaryBn:
      'ই পি সি এক হলো রিডিং অ্যান্ড রিফ্লেক্টিং অন টেক্সটস। এতে একজন ভাবী শিক্ষক পাঠ্যবই পড়ে শুধু মুখস্থ না করে, তার মূলভাব ও শিক্ষণ-প্রয়োগ নিয়ে নিজের ভাষায় সমালোচনামূলক প্রতিফলন লেখেন।',
    xpReward: 45,
    creditReward: 20,
  },
  {
    id: 'epc2',
    code: 'EPC 2',
    title: 'Drama & Art in Education',
    subtitle: 'শিক্ষায় নাটক, সংগীত ও চারুকলা',
    semester: 'Sem 2',
    tasksBn: [
      'পাঠের কোনো অংশকে ছোট নাটিকা বা সংলাপে রূপান্তর করো।',
      'টিএলএম হিসেবে পোস্টার, আলপনা বা চার্ট তৈরি করো।',
      'শিশুর সৃজনশীলতা ও আত্মপ্রকাশ বাড়াতে দলগত কাজ করাও।',
    ],
    audioSummaryBn:
      'ই পি সি দুই হলো ড্রামা অ্যান্ড আর্ট ইন এডুকেশন। নাটক, আলপনা, ছবি আঁকা ও গানের মাধ্যমে পড়াশোনাকে আনন্দদায়ক ও সৃজনশীল করে তোলাই এর আসল উদ্দেশ্য।',
    xpReward: 45,
    creditReward: 20,
  },
  {
    id: 'epc3',
    code: 'EPC 3',
    title: 'Critical Understanding of ICT',
    subtitle: 'ডিজিটাল শিক্ষা ও আইসিটির সঠিক ব্যবহার',
    semester: 'Sem 3',
    tasksBn: [
      'স্লাইড প্রেজেন্টেশন বা ডিজিটাল লার্নিং ডিজাইন তৈরি করো।',
      'নিরাপদ ইন্টারনেট ব্যবহার ও সাইবার সচেতনতা যাচাই করো।',
      'পিছিয়ে পড়া শিক্ষার্থীদের জন্য সহজ অডিও-ভিজুয়াল রিসোর্স বানাও।',
    ],
    audioSummaryBn:
      'ই পি সি তিন হলো ক্রিটিক্যাল আন্ডারস্ট্যান্ডিং অফ আই সি টি। কম্পিউটার, প্রেজেন্টেশন ও অডিও-ভিজুয়াল মাধ্যম ব্যবহার করে নিরাপদ ও কার্যকর পাঠদান শেখা যায়।',
    xpReward: 50,
    creditReward: 25,
  },
  {
    id: 'epc4',
    code: 'EPC 4',
    title: 'Understanding the Self',
    subtitle: 'আত্ম-উপলব্ধি, যোগা ও মানসিক প্রশান্তি',
    semester: 'Sem 4',
    tasksBn: [
      'প্রতিদিন অন্তত পাঁচ মিনিট প্রাণায়াম বা শ্বাস-ব্যায়াম করো।',
      'নিজের শক্তি ও সীমাবদ্ধতা ডায়েরিতে সৎভাবে লিপিবদ্ধ করো।',
      'শ্রেণিকক্ষে চাপ সামলানোর শান্ত ও সহানুভূতিশীল অভ্যাস গড়ে তোলো।',
    ],
    audioSummaryBn:
      'ই পি সি চার হলো আন্ডারস্ট্যান্ডিং দ্য সেলফ। একজন ভালো শিক্ষক হতে হলে আগে নিজেকে শান্ত রাখা, আত্মবিশ্বাস বাড়ানো ও মানসিক ভারসাম্য বজায় রাখা জরুরি। যোগা ব্রেক নিয়ে এটি সম্পূর্ণ করতে পারো।',
    xpReward: 55,
    creditReward: 25,
  },
];

// ---------------- ACTION RESEARCH CASES (Plan -> Act -> Observe -> Reflect) ----------------
interface ResearchStepOption {
  labelBn: string;
  isBest: boolean;
  feedbackBn: string;
}

interface ActionResearchCase {
  id: string;
  title: string;
  gradeTag: string;
  problemBn: string;
  steps: Array<{
    phase: 'Plan' | 'Act' | 'Observe' | 'Reflect';
    phaseBn: string;
    promptBn: string;
    options: ResearchStepOption[];
  }>;
  takeawayBn: string;
  xpReward: number;
  creditReward: number;
}

const ACTION_RESEARCH_CASES: ActionResearchCase[] = [
  {
    id: 'ar_reading',
    title: 'Slow Reading Fluency',
    gradeTag: 'Class V · Bengali',
    problemBn:
      'ক্লাসের কয়েকজন ছাত্রছাত্রী বাংলা অনুচ্ছেদ পড়তে গিয়ে বারবার আটকে যাচ্ছে এবং যুক্তাক্ষর দেখে ভয় পাচ্ছে।',
    steps: [
      {
        phase: 'Plan',
        phaseBn: 'পরিকল্পনা (Plan)',
        promptBn: 'প্রথম ধাপে তোমার সবচেয়ে কার্যকর পরিকল্পনা কোনটি হবে?',
        options: [
          {
            labelBn: 'ছোট ও সহজ ছবির গল্প কার্ড ও যুক্তাক্ষর ফ্ল্যাশকার্ড তৈরি করা',
            isBest: true,
            feedbackBn: 'দারুণ! ভিজুয়াল ফ্ল্যাশকার্ড ও সহজ শব্দ দিয়ে শুরু করলে ভয় কমে ও আগ্রহ বাড়ে।',
          },
          {
            labelBn: 'সবার সামনে ভুল পড়ার জন্য বকাঝকা করা',
            isBest: false,
            feedbackBn: 'বকা দিলে ছাত্রের আত্মবিশ্বাস আরও কমে যাবে এবং সে পড়া থেকে দূরে সরে যাবে।',
          },
        ],
      },
      {
        phase: 'Act',
        phaseBn: 'বাস্তবায়ন (Act)',
        promptBn: 'শ্রেণিকক্ষে এই পরিকল্পনাটি কীভাবে প্রয়োগ করবে?',
        options: [
          {
            labelBn: 'প্রতিদিন ১০ মিনিট জোড়ায় জোড়ায় (Pair Reading) অনুশীলন করানো',
            isBest: true,
            feedbackBn: 'চমৎকার! বন্ধুর সাথে পড়লে সংকোচ কাটে এবং উচ্চারণ দ্রুত ভালো হয়।',
          },
          {
            labelBn: 'পুরো বই একাই বাড়ি থেকে মুখস্থ করে আসতে বলা',
            isBest: false,
            feedbackBn: 'সহায়তা ছাড়া মুখস্থ করতে দিলে প্রকৃত পাঠদক্ষতা তৈরি হবে না।',
          },
        ],
      },
      {
        phase: 'Observe',
        phaseBn: 'পর্যবেক্ষণ (Observe)',
        promptBn: 'দুই সপ্তাহ পরে অগ্রগতি কীভাবে মাপবে?',
        options: [
          {
            labelBn: 'প্রতি মিনিটে সঠিক শব্দের সংখ্যা ও পড়ার আগ্রহ নোটবুকে লিখে রাখা',
            isBest: true,
            feedbackBn: 'একদম সঠিক! নিয়মিত রেকর্ড রাখলেই আসল পরিবর্তন পরিষ্কারভাবে বোঝা যায়।',
          },
          {
            labelBn: 'কোনো নোট না রেখে শুধু অনুমানের ওপর নম্বর দেওয়া',
            isBest: false,
            feedbackBn: 'তথ্য ছাড়া অনুমান করলে অ্যাকশন রিসার্চের মূল উদ্দেশ্যই ব্যর্থ হয়।',
          },
        ],
      },
      {
        phase: 'Reflect',
        phaseBn: 'প্রতিফলন (Reflect)',
        promptBn: 'তথ্য বিশ্লেষণ করে পরবর্তী সিদ্ধান্ত কী নেবে?',
        options: [
          {
            labelBn: 'যে শব্দগুলোতে এখনো অসুবিধা আছে তার জন্য নতুন খেলার মাধ্যমে রিভিশন দেওয়া',
            isBest: true,
            feedbackBn: 'অসাধারণ! ধারাবাহিক প্রতিফলন ও উন্নতিই একজন আদর্শ শিক্ষকের বৈশিষ্ট্য।',
          },
          {
            labelBn: 'গবেষণা শেষ ভেবে আর কোনো খোঁজ না নেওয়া',
            isBest: false,
            feedbackBn: 'অ্যাকশন রিসার্চ একটি চলমান চক্র—ফলাফল দেখে পরের ধাপ ঠিক করতে হয়।',
          },
        ],
      },
    ],
    takeawayBn: 'ফ্ল্যাশকার্ড ও জোড়ায় পড়ার মাধ্যমে ২ সপ্তাহে যুক্তাক্ষরের ভয় কমে ও পঠন গতি বাড়ে।',
    xpReward: 70,
    creditReward: 35,
  },
  {
    id: 'ar_math_fear',
    title: 'Mathematics & Lab Fear',
    gradeTag: 'Class VII · Maths',
    problemBn:
      'ভগ্নাংশ ও জ্যামিতি শুরু হতেই অর্ধেক শিক্ষার্থী চুপ করে থাকে এবং ভুল হওয়ার ভয়ে বোর্ডে আসতে চায় না।',
    steps: [
      {
        phase: 'Plan',
        phaseBn: 'পরিকল্পনা (Plan)',
        promptBn: 'অঙ্কের ভয় কাটাতে কোন কৌশল আগে নেবে?',
        options: [
          {
            labelBn: 'বাস্তব জীবনের উদাহরণ (রুটি/কাগজ ভাঁজ) দিয়ে ভগ্নাংশ বোঝানোর পরিকল্পনা',
            isBest: true,
            feedbackBn: 'খুব ভালো! বাস্তব উপকরণে ভগ্নাংশ দেখলে বিষয়টি সহজ ও মজার হয়।',
          },
          {
            labelBn: 'একবারে ২০টি কঠিন সূত্র মুখস্থ করতে দেওয়া',
            isBest: false,
            feedbackBn: 'ধারণা পরিষ্কার না করে সূত্র চাপালে গণিতভীতি আরও বাড়বে।',
          },
        ],
      },
      {
        phase: 'Act',
        phaseBn: 'বাস্তবায়ন (Act)',
        promptBn: 'ক্লাসে ভয়হীন পরিবেশ কীভাবে গড়বে?',
        options: [
          {
            labelBn: 'ছোট দল বানিয়ে ভুল করাকে শেখার অংশ হিসেবে স্বাগত জানানো',
            isBest: true,
            feedbackBn: 'সেরা সিদ্ধান্ত! ভয় না থাকলে শিক্ষার্থীরা নির্ভয়ে প্রশ্ন করবে।',
          },
          {
            labelBn: 'শুধু সবচেয়ে ভালো ৩ জন ছাত্রকে বারবার বোর্ডে ডাকা',
            isBest: false,
            feedbackBn: 'এতে পিছিয়ে থাকা ছাত্ররা আরও পিছিয়ে পড়বে।',
          },
        ],
      },
      {
        phase: 'Observe',
        phaseBn: 'পর্যবেক্ষণ (Observe)',
        promptBn: 'ক্লাসে পরিবর্তন হয়েছে কি না কীভাবে যাচাই করবে?',
        options: [
          {
            labelBn: 'কতজন শিক্ষার্থী প্রশ্ন করছে ও ছোট কুইজে অংশ নিচ্ছে তার চেকলিস্ট রাখা',
            isBest: true,
            feedbackBn: 'সঠিক! অংশগ্রহণ ও ছোট চেক-ইন থেকেই প্রকৃত আত্মবিশ্বাস ধরা পড়ে।',
          },
          {
            labelBn: 'বার্ষিক পরীক্ষার আগে কোনো খোঁজ না রাখা',
            isBest: false,
            feedbackBn: 'তাহলে মাঝপথে সহায়তা করার সুযোগ হারিয়ে যাবে।',
          },
        ],
      },
      {
        phase: 'Reflect',
        phaseBn: 'প্রতিফলন (Reflect)',
        promptBn: 'পরবর্তী অধ্যায়ের জন্য তোমার শিক্ষা কী?',
        options: [
          {
            labelBn: 'প্রতিটি নতুন অধ্যায় বাস্তব জিনিস ও দলগত খেলা দিয়ে শুরু করা',
            isBest: true,
            feedbackBn: 'দারুণ! মূর্ত থেকে বিমূর্ত (Concrete to Abstract) শিক্ষণের সেরা প্রয়োগ।',
          },
          {
            labelBn: 'আবার শুধু ব্ল্যাকবোর্ডে একতরফা অঙ্ক কষানো',
            isBest: false,
            feedbackBn: 'এতে শিক্ষার্থীরা আবার নিষ্ক্রিয় হয়ে পড়বে।',
          },
        ],
      },
    ],
    takeawayBn: 'কাগজ ভাঁজ ও বাস্তব উদাহরণ ব্যবহার করলে জ্যামিতি ও ভগ্নাংশে শিক্ষার্থীদের অংশগ্রহণ দ্বিগুণ হয়।',
    xpReward: 75,
    creditReward: 35,
  },
  {
    id: 'ar_spelling',
    title: 'Spelling & Dictation Gaps',
    gradeTag: 'Class VI · English & Bengali',
    problemBn:
      'অনেক শিক্ষার্থী মুখে সঠিক উত্তর দিলেও খাতায় লেখার সময় বারবার সহজ বানানে ভুল করছে।',
    steps: [
      {
        phase: 'Plan',
        phaseBn: 'পরিকল্পনা (Plan)',
        promptBn: 'বানানের ভুলের মূল কারণ জানতে কী করবে?',
        options: [
          {
            labelBn: 'খাতা দেখে সাধারণ ভুলের তালিকা তৈরি করা (ধ্বনি, মাত্রা ও যুক্তাক্ষর)',
            isBest: true,
            feedbackBn: 'নিখুঁত! আগে ভুলের ধরন চিহ্নিত করলে সঠিক সমাধান দেওয়া সহজ হয়।',
          },
          {
            labelBn: 'সব ভুলের জন্য একই শাস্তিমূলক ১০০ বার লেখা দেওয়া',
            isBest: false,
            feedbackBn: 'যান্ত্রিক শাস্তি দিলে বানানের আসল নিয়ম শেখা হয় না।',
          },
        ],
      },
      {
        phase: 'Act',
        phaseBn: 'বাস্তবায়ন (Act)',
        promptBn: 'ক্লাসে বানান মজবুত করতে কী করাবে?',
        options: [
          {
            labelBn: 'সপ্তাহে দুটি ‘শব্দ-ভান্ডার খেলা’ ও রঙিন চকে সঠিক বানান দেখানো',
            isBest: true,
            feedbackBn: 'খুব ভালো! রঙিন হাইলাইট ও খেলার মাধ্যমে মস্তিষ্কে সঠিক বানান গেঁথে থাকে।',
          },
          {
            labelBn: 'শুধু দ্রুত ডিক্টেশন পড়ে যাওয়া ও সংশোধন না করা',
            isBest: false,
            feedbackBn: 'ফীডব্যাক ছাড়া ডিক্টেশনে একই ভুল বারবার হতে থাকে।',
          },
        ],
      },
      {
        phase: 'Observe',
        phaseBn: 'পর্যবেক্ষণ (Observe)',
        promptBn: 'সংশোধনমূলক কাজের ফল কীভাবে দেখবে?',
        options: [
          {
            labelBn: 'পূর্ব-পরীক্ষা (Pre-test) ও উত্তর-পরীক্ষার (Post-test) ভুলের সংখ্যা তুলনা করা',
            isBest: true,
            feedbackBn: 'বৈজ্ঞানিক পদ্ধতি! প্রি-টেস্ট ও পোস্ট-টেস্ট তুলনা করলেই আসল উন্নতি স্পষ্ট হয়।',
          },
          {
            labelBn: 'কেউ খাতা জমা না দিলেও ছেড়ে দেওয়া',
            isBest: false,
            feedbackBn: 'পর্যবেক্ষণ ছাড়া সঠিক মূল্যায়ন সম্ভব নয়।',
          },
        ],
      },
      {
        phase: 'Reflect',
        phaseBn: 'প্রতিফলন (Reflect)',
        promptBn: 'অভিভাবকদের সাথে কীভাবে যুক্ত থাকবে?',
        options: [
          {
            labelBn: 'বাড়িতে প্রতিদিন ৫টি সহজ শব্দ গল্পের মতো করে পড়ার পরামর্শ দেওয়া',
            isBest: true,
            feedbackBn: 'চমৎকার! স্কুল ও পরিবারের যৌথ চেষ্টায় উন্নতি স্থায়ী হয়।',
          },
          {
            labelBn: 'শুধু লাল কালি ভরা খাতা বাড়ি পাঠিয়ে অভিযোগ করা',
            isBest: false,
            feedbackBn: 'ইতিবাচক পরামর্শ ছাড়া অভিযোগে শিশুদের ওপর চাপ বাড়ে।',
          },
        ],
      },
    ],
    takeawayBn: 'ভুলের ধরন চিহ্নিত করে প্রি-টেস্ট/পোস্ট-টেস্ট ও রঙিন শব্দ-খেলার মাধ্যমে বানান ভুল প্রায় ৬০% কমে।',
    xpReward: 70,
    creditReward: 35,
  },
  {
    id: 'ar_monsoon_absent',
    title: 'Monsoon Absenteeism',
    gradeTag: 'Class VIII · Rural School',
    problemBn:
      'বর্ষাকালে জল জমা ও জ্বর-সর্দির কারণে গ্রামীণ স্কুলের অনেক শিক্ষার্থী টানা অনুপস্থিত থাকছে।',
    steps: [
      {
        phase: 'Plan',
        phaseBn: 'পরিকল্পনা (Plan)',
        promptBn: 'অনুপস্থিতির প্রকৃত কারণ বুঝতে প্রথম পদক্ষেপ কী?',
        options: [
          {
            labelBn: 'স্বল্প তথ্য সংগ্রহ ও অভিভাবক-শিক্ষার্থীর সাথে সহমর্মিতাপূর্ণ কথা বলা',
            isBest: true,
            feedbackBn: 'অসাধারণ! সমস্যার মূলে যেতে সহানুভূতিপূর্ণ যোগাযোগ সবচেয়ে জরুরি।',
          },
          {
            labelBn: 'হাজিরা না থাকায় সরাসরি নাম কেটে দেওয়ার ভয় দেখানো',
            isBest: false,
            feedbackBn: 'ভয় দেখালে স্কুলছুটের (Drop-out) ঝুঁকি আরও বেড়ে যায়।',
          },
        ],
      },
      {
        phase: 'Act',
        phaseBn: 'বাস্তবায়ন (Act)',
        promptBn: 'স্বাস্থ্য ও পড়াশোনা দুটোই ধরে রাখতে কী উদ্যোগ নেবে?',
        options: [
          {
            labelBn: 'পরিষ্কার-পরিচ্ছন্নতা ক্যাম্প ও অনুপস্থিতদের জন্য ছোট রিক্যাপ নোট পাঠানো',
            isBest: true,
            feedbackBn: 'খুবই কার্যকর! এতে স্বাস্থ্য সচেতনতা ও পড়াশোনার ধারাবাহিকতা দুটোই থাকে।',
          },
          {
            labelBn: 'বৃষ্টি থামা পর্যন্ত কোনো পড়া না করানো',
            isBest: false,
            feedbackBn: 'তাহলে সিলেবাস অসম্পূর্ণ থেকে যাবে এবং শিক্ষার্থীরা পিছিয়ে পড়বে।',
          },
        ],
      },
      {
        phase: 'Observe',
        phaseBn: 'পর্যবেক্ষণ (Observe)',
        promptBn: 'পরবর্তী বর্ষার সপ্তাহগুলোতে কী লক্ষ্য করবে?',
        options: [
          {
            labelBn: 'সাপ্তাহিক হাজিরার হার এবং স্কুল প্রাঙ্গণে জল জমার অবস্থা রেকর্ড করা',
            isBest: true,
            feedbackBn: 'নিখুঁত পর্যবেক্ষণ! হাজিরা ও পরিবেশ—দুই তথ্যই সমান গুরুত্বপূর্ণ।',
          },
          {
            labelBn: 'শুধু একদিনের হাজিরা দেখে সিদ্ধান্ত নিয়ে নেওয়া',
            isBest: false,
            feedbackBn: 'ধারাবাহিক কয়েক সপ্তাহের তথ্য ছাড়া আসল প্রবণতা বোঝা যায় না।',
          },
        ],
      },
      {
        phase: 'Reflect',
        phaseBn: 'প্রতিফলন (Reflect)',
        promptBn: 'স্থায়ী সমাধানের জন্য স্কুল কমিটির কাছে কী প্রস্তাব দেবে?',
        options: [
          {
            labelBn: 'বার্ষিক বর্ষাকালীন স্বাস্থ্য সচেতনতা ও নিকাশি পরিচ্ছন্নতা রুটিন তৈরি করা',
            isBest: true,
            feedbackBn: 'দারুণ! প্রাতিষ্ঠানিক উদ্যোগ নিলে পরের বছরগুলোতেও শিক্ষার্থীরা সুরক্ষিত থাকবে।',
          },
          {
            labelBn: 'বিষয়টি ভুলে গিয়ে কিছু না জানানো',
            isBest: false,
            feedbackBn: 'স্থায়ী পরিবর্তনের জন্য কমিউনিটিকে যুক্ত রাখা অত্যন্ত জরুরি।',
          },
        ],
      },
    ],
    takeawayBn: 'কমিউনিটি স্বাস্থ্য সচেতনতা ও ছোট রিক্যাপ নোটের মাধ্যমে বর্ষাকালে হাজিরা উল্লেখযোগ্যভাবে বাড়ে।',
    xpReward: 80,
    creditReward: 40,
  },
];

// ---------------- 1. PRACTICUM & ACTION RESEARCH STUDIO MODAL ----------------
export function PracticumModal({
  save,
  onCompleteEpc,
  onCompleteCase,
  onClose,
}: {
  save: PlayerSave;
  onCompleteEpc: (item: EpcItemDef) => void;
  onCompleteCase: (caseId: string, title: string, xp: number, credits: number) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'research' | 'epc'>('research');
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [speechTag, setSpeechTag] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const epcDoneIds = save.epcDoneIds || [];
  const caseDoneIds = save.actionResearchDoneIds || [];
  const language: Language = save.language;

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeechTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  const activeCase = useMemo(
    () => ACTION_RESEARCH_CASES.find((c) => c.id === activeCaseId) || null,
    [activeCaseId]
  );

  const activeStep = activeCase ? activeCase.steps[stepIndex] : null;
  const chosenOption = activeStep && selectedOptIdx !== null ? activeStep.options[selectedOptIdx] : null;

  const toggleSpeech = (text: string, tag: string) => {
    if (speechTag === tag) {
      stopLectureSpeech();
      return;
    }
    sfx.click();
    speakLecture(text, tag, 'bn', 'female');
  };

  const handleCopySummary = (c: ActionResearchCase) => {
    const text = [
      `Action Research Report — ${c.title} (${c.gradeTag})`,
      `Student: ${save.playerName} (ID: ${save.rollNumber})`,
      `Problem: ${c.problemBn}`,
      `Takeaway: ${c.takeawayBn}`,
    ].join('\n');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => undefined);
    }
    sfx.hint();
    setCopiedId(c.id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/76 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#134E4A] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5 min-w-0">
            <FlaskConical className="w-5 h-5 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                EPC Practicum & Action Research Studio
              </h3>
              <p className="text-[11px] sm:text-xs text-[#CCFBF1] truncate">
                {language === 'bn'
                  ? 'বাস্তব শ্রেণিকক্ষের সমস্যা সমাধান ও বাধ্যতামূলক EPC ১–৪ চেকলিস্ট'
                  : 'Guided Plan-Act-Observe-Reflect cases & EPC 1–4 checklist'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CCFBF1] hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 px-4 pt-3 pb-2 bg-[#F0ECE1] border-b border-[#D6CEBC]">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              stopLectureSpeech();
              setTab('research');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              tab === 'research'
                ? 'bg-[#134E4A] text-white'
                : 'bg-white text-[#1E3A5F] border border-[#D6CEBC] hover:bg-[#ECFDF5]'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Action Research ({caseDoneIds.length}/{ACTION_RESEARCH_CASES.length})
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click();
              stopLectureSpeech();
              setActiveCaseId(null);
              setTab('epc');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              tab === 'epc'
                ? 'bg-[#134E4A] text-white'
                : 'bg-white text-[#1E3A5F] border border-[#D6CEBC] hover:bg-[#ECFDF5]'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            EPC 1–4 Checklist ({epcDoneIds.length}/{EPC_ITEMS.length})
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-4">
          {tab === 'research' && !activeCase && (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 text-xs sm:text-sm text-[#065F46] leading-relaxed">
                প্রতিটি কেসে <strong>Plan → Act → Observe → Reflect</strong> এই ৪টি ধাপ সম্পন্ন করে
                তোমার প্রথম বি.এড. অ্যাকশন রিসার্চ রিপোর্ট তৈরি করো ও XP অর্জন করো!
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ACTION_RESEARCH_CASES.map((c) => {
                  const done = caseDoneIds.includes(c.id);
                  return (
                    <div
                      key={c.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        done
                          ? 'bg-[#F0FDF4] border-[#86EFAC]'
                          : 'bg-white border-[#D6CEBC] hover:border-[#134E4A]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono-num font-bold text-[#0F766E]">
                            {c.gradeTag}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Done
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-sm sm:text-base font-bold text-[#14202E]">
                          {c.title}
                        </h4>
                        <p className="text-xs text-[#475569] leading-relaxed">{c.problemBn}</p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2D8C3]/70">
                        <span className="text-[11px] font-mono-num font-bold text-[#9A3412]">
                          +{c.xpReward} XP · +{c.creditReward} Cr
                        </span>
                        <div className="flex items-center gap-1.5">
                          {done && (
                            <button
                              type="button"
                              onClick={() => handleCopySummary(c)}
                              title="Copy Summary"
                              className="h-8 px-2 rounded-lg border border-[#D6CEBC] text-[#1E3A5F] hover:bg-[#F8FAFC] cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              {copiedId === c.id ? 'Copied' : 'Copy'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              sfx.click();
                              stopLectureSpeech();
                              setActiveCaseId(c.id);
                              setStepIndex(0);
                              setSelectedOptIdx(null);
                            }}
                            className="h-8 px-3 rounded-lg bg-[#134E4A] text-white text-xs font-bold hover:bg-[#0F766E] cursor-pointer inline-flex items-center gap-1"
                          >
                            {done ? 'Replay' : 'Start Case'}
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {caseDoneIds.length > 0 && (
                <div className="flex justify-end print:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      window.print();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#1E3A5F]/40 text-xs font-bold text-[#1E3A5F] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Summary
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'research' && activeCase && activeStep && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopLectureSpeech();
                    setActiveCaseId(null);
                  }}
                  className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  ← All Cases
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleSpeech(
                      `${activeStep.phaseBn}. ${activeStep.promptBn}`,
                      `ar_${activeCase.id}_${stepIndex}`
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    speechTag === `ar_${activeCase.id}_${stepIndex}`
                      ? 'bg-[#9A3412] text-white border-[#9A3412]'
                      : 'bg-white text-[#134E4A] border-[#99F6E4]'
                  }`}
                >
                  {speechTag === `ar_${activeCase.id}_${stepIndex}` ? (
                    <>
                      <Square className="w-3 h-3" /> Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" /> Listen
                    </>
                  )}
                </button>
              </div>

              {/* 4-Step Progress Strip */}
              <div className="grid grid-cols-4 gap-1.5">
                {activeCase.steps.map((st, idx) => (
                  <div
                    key={st.phase}
                    className={`rounded-lg py-1.5 px-2 text-center text-[11px] font-bold border ${
                      idx < stepIndex
                        ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#166534]'
                        : idx === stepIndex
                          ? 'bg-[#134E4A] border-[#134E4A] text-white'
                          : 'bg-white border-[#D6CEBC] text-[#64748B]'
                    }`}
                  >
                    {st.phase}
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2">
                <div className="text-[11px] font-bold text-[#0F766E]">
                  {activeCase.title} · {activeStep.phaseBn}
                </div>
                <p className="text-sm sm:text-[15px] font-bold text-[#14202E] leading-relaxed">
                  {activeStep.promptBn}
                </p>
              </div>

              <div className="space-y-2.5">
                {activeStep.options.map((opt, idx) => {
                  const isSelected = selectedOptIdx === idx;
                  const showBest = selectedOptIdx !== null && opt.isBest;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={selectedOptIdx !== null}
                      onClick={() => {
                        setSelectedOptIdx(idx);
                        if (opt.isBest) {
                          sfx.correct();
                        } else {
                          sfx.wrong();
                        }
                        speakLecture(opt.feedbackBn, `ar_fb_${idx}`, 'bn', 'female');
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold leading-relaxed transition-all cursor-pointer ${
                        selectedOptIdx === null
                          ? 'bg-white border-[#D6CEBC] hover:border-[#134E4A] hover:bg-[#F0FDFA]'
                          : showBest
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                            : isSelected
                              ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#E2E8F0] text-[#64748B] opacity-75'
                      }`}
                    >
                      {opt.labelBn}
                    </button>
                  );
                })}
              </div>

              {chosenOption && (
                <div className="rounded-xl bg-[#FEF3C7]/70 border border-[#D97706]/50 p-3.5 space-y-3">
                  <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    {chosenOption.feedbackBn}
                  </p>
                  {stepIndex + 1 === activeCase.steps.length && chosenOption.isBest && (
                    <div className="rounded-lg bg-white/90 border border-[#86EFAC] p-2.5 text-xs text-[#166534]">
                      <strong>Takeaway:</strong> {activeCase.takeawayBn}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    {!chosenOption.isBest ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopLectureSpeech();
                          setSelectedOptIdx(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#9A3412] text-white text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Try Again
                      </button>
                    ) : stepIndex + 1 < activeCase.steps.length ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopLectureSpeech();
                          setStepIndex((prev) => prev + 1);
                          setSelectedOptIdx(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#134E4A] text-white text-xs font-bold cursor-pointer"
                      >
                        Next Step <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          stopLectureSpeech();
                          sfx.questComplete();
                          onCompleteCase(
                            activeCase.id,
                            activeCase.title,
                            activeCase.xpReward,
                            activeCase.creditReward
                          );
                          setActiveCaseId(null);
                          setStepIndex(0);
                          setSelectedOptIdx(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" /> Complete & Claim +{activeCase.xpReward} XP
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'epc' && (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3 text-xs sm:text-sm text-[#1E3A8A] leading-relaxed">
                বি.এড. কোর্সের ৪টি বাধ্যতামূলক <strong>EPC (Enhancing Professional Capacities)</strong>{' '}
                প্র্যাকটিকাম প্রতিটি সেমিস্টারের গুরুত্বপূর্ণ অংশ। শুনে বুঝে সম্পন্ন করে টিক দাও।
              </div>
              {EPC_ITEMS.map((item) => {
                const done = epcDoneIds.includes(item.id);
                const speaking = speechTag === `epc_${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      done ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-white border-[#D6CEBC]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-mono-num font-bold text-[#0F766E]">
                            {item.code} · {item.semester}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-sm sm:text-base font-bold text-[#14202E] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#64748B]">{item.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSpeech(item.audioSummaryBn, `epc_${item.id}`)}
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                          speaking
                            ? 'bg-[#9A3412] text-white border-[#9A3412]'
                            : 'bg-white text-[#134E4A] border-[#99F6E4]'
                        }`}
                      >
                        {speaking ? <Square className="w-3 h-3" /> : <Volume2 className="w-3.5 h-3.5" />}
                        {speaking ? 'Stop' : 'Listen'}
                      </button>
                    </div>

                    <ul className="space-y-1 text-xs text-[#334155] leading-relaxed pl-1">
                      {item.tasksBn.map((t, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <BookOpenCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2D8C3]/60">
                      <span className="text-[11px] font-mono-num font-bold text-[#9A3412]">
                        +{item.xpReward} XP · +{item.creditReward} Cr
                      </span>
                      <button
                        type="button"
                        disabled={done}
                        onClick={() => {
                          sfx.goalComplete();
                          onCompleteEpc(item);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                          done
                            ? 'bg-[#DCFCE7] text-[#166534] cursor-default'
                            : 'bg-[#134E4A] text-white hover:bg-[#0F766E]'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        {done ? 'Checked Off' : 'Mark Practicum Done'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- 2. MINDFULNESS, YOGA & PRANAYAMA CORNER (EPC 4) ----------------
type BreathPhase = 'inhale' | 'hold' | 'exhale';

const BREATH_CONFIG: Record<BreathPhase, { sec: number; en: string; bn: string; scale: string; ring: string }> = {
  inhale: {
    sec: 4,
    en: 'Inhale Slowly',
    bn: 'ধীরে নাক দিয়ে শ্বাস নাও',
    scale: 'scale-110',
    ring: 'bg-[#38BDF8]/30 border-[#7DD3FC]',
  },
  hold: {
    sec: 4,
    en: 'Hold Gently',
    bn: 'শান্তভাবে শ্বাস ধরে রাখো',
    scale: 'scale-110',
    ring: 'bg-[#FBBF24]/25 border-[#FDE68A]',
  },
  exhale: {
    sec: 6,
    en: 'Exhale Softly',
    bn: 'ধীরে মুখ দিয়ে শ্বাস ছাড়ো',
    scale: 'scale-75',
    ring: 'bg-[#34D399]/25 border-[#6EE7B7]',
  },
};

function playSoftYogaChime(freq: number, muted?: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.85);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
    window.setTimeout(() => {
      ctx.close().catch(() => undefined);
    }, 1000);
  } catch {
    // Ignore audio context errors
  }
}

export function YogaBreathingModal({
  save,
  onCompleteSession,
  onClose,
}: {
  save: PlayerSave;
  onCompleteSession: () => void;
  onClose: () => void;
}) {
  const TOTAL_CYCLES = 3;
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [secondsLeft, setSecondsLeft] = useState(BREATH_CONFIG.inhale.sec);
  const [cycle, setCycle] = useState(1);
  const timerRef = useRef<number | null>(null);

  const sessionsCount = save.yogaSessionsCount ?? 0;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      stopLectureSpeech();
    };
  }, []);

  useEffect(() => {
    if (!running || completed) return;

    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        setPhase((curPhase) => {
          if (curPhase === 'inhale') {
            playSoftYogaChime(432, save.muted);
            setSecondsLeft(BREATH_CONFIG.hold.sec);
            return 'hold';
          }
          if (curPhase === 'hold') {
            playSoftYogaChime(329.63, save.muted);
            setSecondsLeft(BREATH_CONFIG.exhale.sec);
            return 'exhale';
          }
          // Finished exhale -> next cycle or complete
          setCycle((curCycle) => {
            if (curCycle >= TOTAL_CYCLES) {
              setRunning(false);
              setCompleted(true);
              sfx.questComplete();
              return TOTAL_CYCLES;
            }
            playSoftYogaChime(396, save.muted);
            return curCycle + 1;
          });
          setSecondsLeft(BREATH_CONFIG.inhale.sec);
          return 'inhale';
        });
        return 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [running, completed, save.muted]);

  const handleStart = () => {
    setCompleted(false);
    setCycle(1);
    setPhase('inhale');
    setSecondsLeft(BREATH_CONFIG.inhale.sec);
    setRunning(true);
    playSoftYogaChime(396, save.muted);
    if (!save.muted) {
      speakLecture(
        'চোখ বন্ধ করে আরাম করে বসো। চার সেকেন্ড শ্বাস নাও, চার সেকেন্ড ধরে রাখো, আর ছয় সেকেন্ড ধীরে ছাড়ো।',
        'yoga_intro',
        'bn',
        'female'
      );
    }
  };

  const info = BREATH_CONFIG[phase];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#09131F]/80 p-3 backdrop-blur-[3px]">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#0F2940] via-[#13384C] to-[#0E2433] text-[#F8FAFC] border border-[#67E8F9]/40 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Wind className="w-5 h-5 text-[#67E8F9]" />
            <div>
              <h3 className="font-display text-base font-bold">Yoga & Pranayama Corner</h3>
              <p className="text-[11px] text-[#BAE6FD]">
                EPC 4 · Understanding the Self ({sessionsCount} sessions)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (timerRef.current !== null) window.clearInterval(timerRef.current);
              stopLectureSpeech();
              onClose();
            }}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-[#BAE6FD] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Breathing Ring */}
        <div className="p-6 flex flex-col items-center text-center space-y-5">
          <p className="text-xs sm:text-sm text-[#E0F2FE] leading-relaxed">
            {completed
              ? 'দারুণ! তোমার মন এখন অনেক শান্ত ও সতেজ। +৪০% Stamina এবং +১৫% Confidence যোগ হয়েছে!'
              : '৪–৪–৬ প্রাণায়াম: ৩টি রাউন্ড সম্পন্ন করলে +৪০% Stamina ও +১৫% Confidence পাবে এবং EPC 4 আপডেট হবে।'}
          </p>

          <div className="relative h-48 w-48 flex items-center justify-center">
            <div
              className={`absolute inset-4 rounded-full border-2 transition-transform duration-[3800ms] ease-in-out ${
                running ? `${info.scale} ${info.ring}` : 'scale-90 bg-[#38BDF8]/15 border-[#67E8F9]/50'
              }`}
            />
            <div
              className={`absolute inset-9 rounded-full border transition-transform duration-[3800ms] ease-in-out ${
                running ? `${info.scale} border-white/40 bg-white/10` : 'scale-90 border-white/25 bg-white/5'
              }`}
            />
            <div className="relative z-10 flex flex-col items-center justify-center">
              {completed ? (
                <>
                  <Heart className="w-8 h-8 text-[#6EE7B7] mb-1" />
                  <span className="font-display text-lg font-bold text-[#A7F3D0]">Peaceful!</span>
                </>
              ) : running ? (
                <>
                  <span className="font-mono-num text-4xl font-bold text-white">{secondsLeft}</span>
                  <span className="text-[11px] font-bold tracking-wide text-[#BAE6FD] mt-1">
                    {info.en}
                  </span>
                </>
              ) : (
                <>
                  <Wind className="w-8 h-8 text-[#7DD3FC] mb-1" />
                  <span className="font-mono-num text-sm font-bold text-[#E0F2FE]">4 - 4 - 6</span>
                </>
              )}
            </div>
          </div>

          {running && !completed && (
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#FDE68A]">{info.bn}</p>
              <p className="text-[11px] font-mono-num text-[#BAE6FD]">
                Cycle {cycle} of {TOTAL_CYCLES}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          {!running && !completed && (
            <button
              type="button"
              onClick={handleStart}
              className="w-full min-h-[46px] rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold text-sm cursor-pointer transition-colors"
            >
              Start 4-4-6 Breathing
            </button>
          )}

          {running && !completed && (
            <div className="w-full flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (timerRef.current !== null) window.clearInterval(timerRef.current);
                  setRunning(false);
                }}
                className="flex-1 min-h-[42px] rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                Pause
              </button>
              <button
                type="button"
                onClick={() => {
                  if (timerRef.current !== null) window.clearInterval(timerRef.current);
                  setRunning(false);
                  setCompleted(true);
                  sfx.questComplete();
                }}
                className="flex-1 min-h-[42px] rounded-xl bg-[#059669]/90 hover:bg-[#059669] text-white text-xs font-bold cursor-pointer"
              >
                Finish Early
              </button>
            </div>
          )}

          {completed && (
            <button
              type="button"
              onClick={() => {
                stopLectureSpeech();
                onCompleteSession();
              }}
              className="w-full min-h-[46px] rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#052E16] font-bold text-sm cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Claim +40% Stamina & +15% Confidence
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
