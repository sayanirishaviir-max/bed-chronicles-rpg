import { BilingualText } from './types';

export interface ClassmateChatOption {
  id: string;
  label: string;
  reply: BilingualText;
  xpGain: number;
  confidenceGain: number;
}

export interface ClassmateProfile {
  id: string;
  name: string;
  role: string;
  greeting: BilingualText;
  options: ClassmateChatOption[];
}

export const CLASSMATE_PROFILES: Record<string, ClassmateProfile> = {
  peer_aritra: {
    id: 'peer_aritra',
    name: 'Aritra',
    role: 'B.Ed. Classmate · Maths',
    greeting: {
      bn: 'হেই! কেমন চলছে প্রস্তুতি? দশ মিনিট পর ক্লাস বেল বাজবে—চল একসাথে Room 101-এ যাই!',
      en: 'Hey! How is prep going? Next class bell rings in 10 minutes—let’s head to Room 101 together!',
    },
    options: [
      {
        id: 'ld_tip',
        label: 'Ask about 5E Learning Design',
        reply: {
          bn: '5E মডেলে Engage ধাপে বাস্তব উদাহরণ দিলে শিক্ষকরা খুব খুশি হন। Study Lab-এ গিয়ে এখনই প্র্যাকটিস করতে পারো!',
          en: 'In 5E, opening Engage with a real-life puzzle impresses every supervisor. Try the Study Lab!',
        },
        xpGain: 8,
        confidenceGain: 2,
      },
      {
        id: 'exam_prep',
        label: 'Share an exam tip',
        reply: {
          bn: 'Blue Print আর Bloom’s Taxonomy (Remember → Create) প্রতি সেমিস্টারেই আসে—মক টেস্ট দিয়ে ঝালিয়ে নাও।',
          en: 'Blueprints and Bloom’s Taxonomy show up every semester—try the timed Mock Exam mode!',
        },
        xpGain: 6,
        confidenceGain: 2,
      },
      {
        id: 'chai_break',
        label: 'Invite for canteen tea',
        reply: {
          bn: 'দারুণ আইডিয়া! তবে ঘণ্টা বাজার পর প্রথম ৯০ সেকেন্ডের মধ্যেই Room 101-এ ঢুকতে ভুলো না, নাহলে Late হবে!',
          en: 'Sounds great! Just enter Room 101 within 90 seconds of the bell so we stay On Time!',
        },
        xpGain: 5,
        confidenceGain: 3,
      },
    ],
  },
  peer_tania: {
    id: 'peer_tania',
    name: 'Tania',
    role: 'B.Ed. Classmate · Bengali',
    greeting: {
      bn: 'নমস্কার! আজকের লেকচারটা অডিওতে শুনলে মনে রাখতে অনেক সুবিধা হয়, জানো তো?',
      en: 'Hi there! Listening to each class lecture in audio inside Room 101 makes revision so much easier!',
    },
    options: [
      {
        id: 'monsoon_plan',
        label: 'Talk about Monsoon Village Camp',
        reply: {
          bn: 'পূর্ব গেটের বাইরে গ্রামে আজ আমরা মশারি ও জমে থাকা জল পরিষ্কারের পোস্টার নিয়ে যাচ্ছি। চলো একসাথে যাই!',
          en: 'We are taking mosquito net and stagnant water posters to the East Village—let’s team up!',
        },
        xpGain: 10,
        confidenceGain: 3,
      },
      {
        id: 'micro_tip',
        label: 'Discuss Micro-Teaching skills',
        reply: {
          bn: '৩৬ মিনিটের মাইক্রো-টিচিং চক্রে Re-plan ও Re-teach সবচেয়ে জরুরি। Study Lab-এ গিয়ে অনুশীলন করো!',
          en: 'In the 36-min micro-teaching cycle, Re-plan and Re-teach sharpen confidence fastest!',
        },
        xpGain: 7,
        confidenceGain: 2,
      },
      {
        id: 'notes_share',
        label: 'Exchange class notes',
        reply: {
          bn: 'আমি Piaget, Vygotsky ও LAC-এর শর্ট নোট তৈরি করেছি। Notes ট্যাবে ফ্ল্যাশকার্ড উল্টে দেখে নাও।',
          en: 'I summarized Piaget, Vygotsky, and LAC—check the flashcards in the Notes tab!',
        },
        xpGain: 6,
        confidenceGain: 2,
      },
    ],
  },
  peer_ritam: {
    id: 'peer_ritam',
    name: 'Ritam',
    role: 'B.Ed. Classmate · History',
    greeting: {
      bn: 'আরে বন্ধু! সরস্বতী মূর্তির সামনে দাঁড়িয়ে আজকের কুইজের আগে একটু আলোচনা করবে নাকি?',
      en: 'Hey friend! Standing near the Saraswati Statue—want a quick study chat before the next bell?',
    },
    options: [
      {
        id: 'action_research',
        label: 'Ask about Action Research',
        reply: {
          bn: 'মনে রেখো: Plan → Act → Observe → Reflect! স্কুলের বাস্তব সমস্যা সমাধানের জন্য এটা সবচেয়ে কাজের।',
          en: 'Remember the cycle: Plan → Act → Observe → Reflect—essential for real classrooms!',
        },
        xpGain: 8,
        confidenceGain: 2,
      },
      {
        id: 'leaderboard_talk',
        label: 'Check Batch Leaderboard',
        reply: {
          bn: 'আমাদের ব্যাচে সবার আগে থাকার জন্য On-Time উপস্থিতি আর বেশি Accuracy জরুরি। Rank বাটন দেখে নাও!',
          en: 'On-time class entry and sharp accuracy push you up our Batch Leaderboard!',
        },
        xpGain: 6,
        confidenceGain: 2,
      },
      {
        id: 'inclusive_talk',
        label: 'Discuss Inclusive Schools',
        reply: {
          bn: 'RPwD Act 2016 অনুযায়ী ২১টি প্রতিবন্ধকতা স্বীকৃত, আর UDL সবার জন্য বাধামুক্ত শিক্ষার নিশ্চয়তা দেয়।',
          en: 'RPwD Act 2016 covers 21 disabilities, and UDL ensures accessible classrooms for all.',
        },
        xpGain: 7,
        confidenceGain: 2,
      },
    ],
  },
  peer_mousumi: {
    id: 'peer_mousumi',
    name: 'Mousumi',
    role: 'B.Ed. Classmate · Life Science',
    greeting: {
      bn: 'হ্যালো! বর্ষাকালে ক্যাম্পাসটা কী সুন্দর লাগে, তাই না? আজ তোমার প্রস্তুতি কেমন?',
      en: 'Hello! The campus looks gorgeous during monsoon! How is your semester journey going?',
    },
    options: [
      {
        id: 'dengue_awareness',
        label: 'Review Dengue & Malaria facts',
        reply: {
          bn: 'এডিস মশা দিনে কামড়ায় ও পরিষ্কার জমে থাকা জলে জন্মায়। গ্রামবাসীদের ORS ও NS1 টেস্টের কথাও বলবে!',
          en: 'Aedes bites by day and breeds in clean stagnant water. Remind villagers about ORS & NS1 tests!',
        },
        xpGain: 10,
        confidenceGain: 3,
      },
      {
        id: 'yoga_self',
        label: 'Talk about EPC4 Yoga & Self',
        reply: {
          bn: 'শিক্ষকতার চাপ কমাতে প্রাণায়াম ও আত্ম-প্রতিফলন দারুণ কাজ করে। নিজের স্ট্যামিনা কমলে ক্যান্টিন থেকে চা খেয়ে এসো!',
          en: 'Pranayama and journaling prevent burnout. Grab tea at the Canteen whenever stamina dips!',
        },
        xpGain: 6,
        confidenceGain: 3,
      },
      {
        id: 'cert_card',
        label: 'Ask about Achievement Card',
        reply: {
          bn: 'প্রোফাইল থেকে নিজের Achievement Card ডাউনলোড করে বন্ধুদের সাথে শেয়ার করতে পারবে!',
          en: 'You can download your Achievement Card as a PNG from your Profile anytime!',
        },
        xpGain: 5,
        confidenceGain: 2,
      },
    ],
  },
};

export interface StudyToolChallenge {
  id: string;
  skillName: string;
  scenario: BilingualText;
  prompt: BilingualText;
  options: Array<{ text: string; isBest: boolean; feedback: BilingualText }>;
  microSkillId?: string;
}

export const MICRO_TEACHING_CHALLENGES: StudyToolChallenge[] = [
  {
    id: 'mt_set_induction',
    skillName: 'Set Induction',
    scenario: {
      bn: 'তুমি সপ্তম শ্রেণিতে ‘বজ্রপাত ও বিদ্যুৎ’ পড়াবে। ছাত্ররা জানালার বাইরে বৃষ্টি দেখছে।',
      en: 'You are starting a Class VII lesson on “Lightning & Electricity” while students gaze at the rain outside.',
    },
    prompt: {
      bn: 'ক্লাসের শুরুতে মনোযোগ টানার সেরা উপায় কী?',
      en: 'What is the strongest Set Induction opener?',
    },
    options: [
      { text: 'Ask why lightning flashes before thunder roars in today’s rain', isBest: true, feedback: { bn: 'অসাধারণ! পরিচিত বাস্তব অভিজ্ঞতার সাথে পাঠ যুক্ত করলে কৌতূহল সঙ্গে সঙ্গে জাগে।', en: 'Brilliant! Linking today’s rain to the lesson immediately triggers curiosity.' } },
      { text: 'Shout “Stop looking outside and open page 42”', isBest: false, feedback: { bn: 'ভয় দেখিয়ে নয়, বাস্তব উদাহরণ দিয়ে মনোযোগ টানা বেশি কার্যকর।', en: 'Curiosity engages far better than scolding.' } },
      { text: 'Write 10 formulas silently on the board', isBest: false, feedback: { bn: 'Set Induction-এ সংযোগ তৈরি করা জরুরি।', en: 'Connect prior life experience before introducing formulas.' } },
    ],
    microSkillId: 'skill_set_induction',
  },
  {
    id: 'mt_probing',
    skillName: 'Probing Questions',
    scenario: {
      bn: 'একটি ছাত্রী উত্তর দিল “জল ফোটালে বাষ্প হয়”, কিন্তু কেন হয় তা বলতে পারল না।',
      en: 'A learner correctly says “Boiling turns water to steam” but cannot explain why.',
    },
    prompt: {
      bn: 'কোন অনুসন্ধানমূলক (Probing) প্রতিক্রিয়াটি সবচেয়ে ভালো?',
      en: 'Which probing prompt deepens her thinking best?',
    },
    options: [
      { text: '“Good start! What happens to tiny water particles when heated?”', isBest: true, feedback: { bn: 'দারুণ! এতে শিক্ষার্থী নিজেই তাপ ও কণার গতির সম্পর্ক আবিষ্কার করতে পারে।', en: 'Spot on! Scaffolding prompts guide learners to discover concepts themselves.' } },
      { text: '“Wrong, sit down and listen to me”', isBest: false, feedback: { bn: 'এতে আত্মবিশ্বাস ভেঙে যায়।', en: 'Discouraging learners halts participation.' } },
      { text: 'Move on immediately without explaining', isBest: false, feedback: { bn: 'অসম্পূর্ণ ধারণা পরিষ্কার করা শিক্ষকের কাজ।', en: 'Always probe and deepen partial answers.' } },
    ],
    microSkillId: 'skill_questioning',
  },
  {
    id: 'mt_blackboard',
    skillName: 'Blackboard Writing',
    scenario: {
      bn: 'তুমি ব্ল্যাকবোর্ডে ত্রিভুজের চিত্র ও তিনটি বৈশিষ্ট্য লিখছ।',
      en: 'You are drawing a triangle diagram and listing three properties on the board.',
    },
    prompt: {
      bn: 'কোন অভ্যাসটি আদর্শ Blackboard Skill-এর পরিচয়?',
      en: 'Which practice demonstrates ideal Blackboard Skill?',
    },
    options: [
      { text: 'Stand at ~45°, write neatly in straight lines, keep eye contact', isBest: true, feedback: { bn: 'একদম সঠিক! এতে শ্রেণিকক্ষের শৃঙ্খলা ও দৃশ্যমানতা দুটোই ঠিক থাকে।', en: 'Perfect! Sideways stance keeps learners engaged and text crisp.' } },
      { text: 'Stand straight blocking the whole board', isBest: false, feedback: { bn: 'পিছনের শিক্ষার্থীরা তখন বোর্ড দেখতে পাবে না।', en: 'Blocking the board disrupts note-taking.' } },
      { text: 'Write tiny crooked notes over old chalk dust', isBest: false, feedback: { bn: 'পরিষ্কার ও বড় অক্ষর সর্বদা জরুরি।', en: 'Clear, spacious writing aids visual memory.' } },
    ],
    microSkillId: 'skill_blackboard',
  },
  {
    id: 'mt_reinforcement',
    skillName: 'Reinforcement',
    scenario: {
      bn: 'সাধারণত চুপচাপ থাকা একটি ছাত্র আজ নিজে থেকে হাত তুলে সঠিক উত্তর দিয়েছে।',
      en: 'A usually shy student voluntarily raises his hand and answers accurately.',
    },
    prompt: {
      bn: 'কোন ইতিবাচক উৎসাহ (Reinforcement) সবচেয়ে কার্যকর?',
      en: 'Which positive reinforcement works best?',
    },
    options: [
      { text: 'Smile, praise the exact reasoning & invite a brief class clap', isBest: true, feedback: { bn: 'চমৎকার! নির্দিষ্ট প্রশংসা আত্মবিশ্বাস ও অংশগ্রহণ বহুগুণ বাড়ায়।', en: 'Wonderful! Specific praise strengthens intrinsic confidence.' } },
      { text: 'Ignore and jump straight to the next question', isBest: false, feedback: { bn: 'চেষ্টার স্বীকৃতি না দিলে ছাত্রটি আবার চুপ হয়ে যেতে পারে।', en: 'Ignoring effort discourages shy learners.' } },
      { text: 'Say “Finally you spoke something right”', isBest: false, feedback: { bn: 'বিদ্রূপ কখনোই ইতিবাচক পুনর্বলন নয়।', en: 'Sarcasm damages trust and classroom safety.' } },
    ],
    microSkillId: 'skill_reinforcement',
  },
  {
    id: 'mt_illustration',
    skillName: 'Illustrating Examples',
    scenario: {
      bn: 'ভগ্নাংশের যোগ বোঝাতে গিয়ে দেখছ ছাত্ররা বিমূর্ত সূত্রে আটকে যাচ্ছে।',
      en: 'Learners struggle to grasp abstract fraction addition formulas.',
    },
    prompt: {
      bn: 'সেরা উদাহরণ প্রয়োগ কোনটি?',
      en: 'Which concrete example clarifies the concept fastest?',
    },
    options: [
      { text: 'Fold paper strips / divide a roti visually into equal halves & quarters', isBest: true, feedback: { bn: 'দারুণ! বাস্তব মূর্ত উদাহরণ বিমূর্ত গণিতকে মুহূর্তে সহজ করে তোলে।', en: 'Brilliant! Visual, everyday analogies make math click immediately.' } },
      { text: 'Read the algebraic rule three times louder', isBest: false, feedback: { bn: 'একই বিমূর্ত কথা জোরে বললেই বোঝা যায় না।', en: 'Repeating the abstract rule louder rarely builds clarity.' } },
      { text: 'Assign 25 extra homework drills', isBest: false, feedback: { bn: 'ধারণা স্পষ্ট না হলে ড্রিল করে লাভ নেই।', en: 'Conceptual clarity must come before drills.' } },
    ],
    microSkillId: 'skill_examples',
  },
];

export interface LdBuilderSubject {
  id: string;
  name: string;
  topic: string;
  correctSequence: Array<{ stage: string; hint: string }>;
}

export const LD_BUILDER_SUBJECTS: LdBuilderSubject[] = [
  {
    id: 'ld_science',
    name: 'Life Science · Class VII',
    topic: 'Dengue & Mosquito Lifecycle',
    correctSequence: [
      { stage: 'Engage', hint: 'Show monsoon rainwater photos & ask where mosquitoes breed' },
      { stage: 'Explore', hint: 'Student teams inspect safe pond/pot checklist cards' },
      { stage: 'Explain', hint: 'Teacher clarifies Aedes vs. Anopheles lifecycle & fever signs' },
      { stage: 'Elaborate', hint: 'Groups draft a village awareness poster & ORS recipe' },
      { stage: 'Evaluate', hint: 'Quick 3-question exit quiz & peer rubric feedback' },
    ],
  },
  {
    id: 'ld_maths',
    name: 'Mathematics · Class VI',
    topic: 'Fractions & Equal Parts',
    correctSequence: [
      { stage: 'Engage', hint: 'Ask how 4 friends share 1 circular pitha equally' },
      { stage: 'Explore', hint: 'Learners fold colored paper circles into 1/2, 1/4, 3/4' },
      { stage: 'Explain', hint: 'Define numerator & denominator using student models' },
      { stage: 'Elaborate', hint: 'Solve real market measurement problems in pairs' },
      { stage: 'Evaluate', hint: 'Visual fraction card matching & self-check exit slip' },
    ],
  },
  {
    id: 'ld_bengali',
    name: 'Bengali · Class VIII',
    topic: 'Poetry Recitation & Imagery',
    correctSequence: [
      { stage: 'Engage', hint: 'Play gentle rain sounds & recall monsoon memories' },
      { stage: 'Explore', hint: 'Pairs underline sensory words and rhythmic lines' },
      { stage: 'Explain', hint: 'Discuss poet’s message, metaphor, and tone collaboratively' },
      { stage: 'Elaborate', hint: 'Compose a 4-line poem or group expressive recitation' },
      { stage: 'Evaluate', hint: 'Rubric check on voice clarity, meaning & creativity' },
    ],
  },
  {
    id: 'ld_history',
    name: 'History · Class IX',
    topic: 'Indian Freedom Movement',
    correctSequence: [
      { stage: 'Engage', hint: 'Display a historical newspaper headline & spark debate' },
      { stage: 'Explore', hint: 'Groups place key timeline event cards (1905–1947)' },
      { stage: 'Explain', hint: 'Synthesize causes, ideals, and constitutional values' },
      { stage: 'Elaborate', hint: 'Role-play a short classroom town-hall discussion' },
      { stage: 'Evaluate', hint: 'Timeline reflection paragraph & short oral viva' },
    ],
  },
];

export type FestivalTheme = 'normal' | 'teachers_day' | 'saraswati_puja' | 'environment_day';

export const FESTIVAL_THEMES: Array<{
  id: FestivalTheme;
  label: string;
  bannerText: string;
  accentHex: string;
}> = [
  { id: 'normal', label: 'Regular Day', bannerText: '', accentHex: '#D9A441' },
  {
    id: 'teachers_day',
    label: "Teachers' Day",
    bannerText: "Happy Teachers' Day · 5th September Celebration",
    accentHex: '#F59E0B',
  },
  {
    id: 'saraswati_puja',
    label: 'Saraswati Puja',
    bannerText: 'Saraswati Puja · Basant Panchami Campus Fest',
    accentHex: '#EAB308',
  },
  {
    id: 'environment_day',
    label: 'Environment Day',
    bannerText: 'World Environment Day · Green Campus Drive',
    accentHex: '#10B981',
  },
];
