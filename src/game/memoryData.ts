import { GAME_ASSETS } from './assets';
import { PlayerSave } from './types';

export interface MemoryMilestone {
  id: string;
  titleBn: string;
  titleEn: string;
  captionBn: string;
  captionEn: string;
  image: string;
  xpReward: number;
  isUnlocked: (save: PlayerSave) => boolean;
  progressLabel: (save: PlayerSave, bn: boolean) => string;
}

export const MEMORY_MILESTONES: MemoryMilestone[] = [
  {
    id: 'first_steps',
    titleBn: 'প্রথম সকাল · চৈতন্যপুর প্রাঙ্গণ',
    titleEn: 'First Morning in Chaitanyapur',
    captionBn: 'পূর্ব মেদিনীপুর বি.এড. কলেজে পা রেখেই শুরু হলো এক নতুন শিক্ষকের যাত্রা।',
    captionEn: 'Stepping onto the courtyard marked the start of your teaching journey.',
    image: GAME_ASSETS.courtyardScene,
    xpReward: 20,
    isUnlocked: (s) => (s.dailyGoals?.roomsVisited?.length || 1) >= 2 || s.xp >= 15,
    progressLabel: (s, bn) => {
      const n = s.dailyGoals?.roomsVisited?.length || 1;
      return bn ? `কক্ষ ঘোরা: ${Math.min(n, 2)}/2` : `Rooms: ${Math.min(n, 2)}/2`;
    },
  },
  {
    id: 'canteen_adda',
    titleBn: 'ক্যান্টিনে আদা চা ও আড্ডা',
    titleEn: 'Ginger Chai at Bandana Didi’s',
    captionBn: 'ক্লাসের ফাঁকে গরম আদা চা আর বন্ধুদের হাসিতে জমে ওঠে বি.এড. জীবন।',
    captionEn: 'Hot ginger chai and laughter between lectures define campus days.',
    image: GAME_ASSETS.canteenScene,
    xpReward: 25,
    isUnlocked: (s) => (s.totalChaiDrunk || 0) >= 1,
    progressLabel: (s, bn) => {
      const n = s.totalChaiDrunk || 0;
      return bn ? `চা/টিফিন: ${Math.min(n, 1)}/1` : `Chai: ${Math.min(n, 1)}/1`;
    },
  },
  {
    id: 'first_class',
    titleBn: 'প্রথম ক্লাসরুম অভিজ্ঞতা',
    titleEn: 'First Active Class Lesson',
    captionBn: 'ব্ল্যাকবোর্ডের সামনে দাঁড়িয়ে শেখা — একজন ভালো শিক্ষক মানেই একজন আজীবন শিক্ষার্থী।',
    captionEn: 'Every inspiring teacher begins as an attentive learner in Room 101.',
    image: GAME_ASSETS.classroomScene,
    xpReward: 30,
    isUnlocked: (s) => (s.classesDoneInSem || 0) >= 1 || (s.semExamsPassed?.length || 0) >= 1,
    progressLabel: (s, bn) => {
      const n = s.classesDoneInSem || 0;
      return bn ? `ক্লাস সম্পন্ন: ${Math.min(n, 1)}/1` : `Classes: ${Math.min(n, 1)}/1`;
    },
  },
  {
    id: 'trusted_friend',
    titleBn: 'প্রথম আস্থাভাজন সম্পর্ক',
    titleEn: 'First Trusted Campus Bond',
    captionBn: 'শিক্ষক ও সহপাঠীদের সাথে আন্তরিক সম্পর্কই ক্যাম্পাসকে পরিবারের মতো করে তোলে।',
    captionEn: 'Warm bonds with mentors and peers make college feel like home.',
    image: GAME_ASSETS.courtyardScene,
    xpReward: 35,
    isUnlocked: (s) => Object.values(s.npcBonds || {}).some((v) => v >= 45),
    progressLabel: (s, bn) => {
      const best = Math.max(0, ...Object.values(s.npcBonds || {}));
      return bn ? `সর্বোচ্চ সম্পর্ক: ${best}/45` : `Top bond: ${best}/45`;
    },
  },
  {
    id: 'festival_spirit',
    titleBn: 'ক্যাম্পাস উৎসব ও আনন্দ',
    titleEn: 'Campus Festival Spirit',
    captionBn: 'সরস্বতী পুজো, শিক্ষক দিবস বা পরিবেশ দিবসের রঙে সেজে ওঠে প্রাঙ্গণ।',
    captionEn: 'Marigolds and festive banners bring the whole courtyard alive.',
    image: GAME_ASSETS.courtyardScene,
    xpReward: 30,
    isUnlocked: (s) =>
      (s.festivalTheme && s.festivalTheme !== 'normal') || (s.culturalDoneIds?.length || 0) >= 1,
    progressLabel: (s, bn) => {
      const active = s.festivalTheme && s.festivalTheme !== 'normal';
      return bn
        ? active
          ? 'উৎসবের সাজ চালু ✓'
          : 'যেকোনো উৎসবের সাজ চালু করো'
        : active
          ? 'Decor active ✓'
          : 'Switch on any festival decor';
    },
  },
  {
    id: 'rising_educator',
    titleBn: 'উদীয়মান শিক্ষক সম্মাননা',
    titleEn: 'Rising Educator Milestone',
    captionBn: 'ধারাবাহিক অনুশীলন ও পরিশ্রমে তুমি এখন একজন আত্মবিশ্বাসী ভাবী শিক্ষক।',
    captionEn: 'Steady practice and empathy have built real classroom confidence.',
    image: GAME_ASSETS.classroomScene,
    xpReward: 50,
    isUnlocked: (s) => s.xp >= 200 || (s.semExamsPassed?.length || 0) >= 1,
    progressLabel: (s, bn) => (bn ? `অর্জিত XP: ${Math.min(s.xp, 200)}/200` : `XP: ${Math.min(s.xp, 200)}/200`),
  },
];

export const FESTIVAL_DECOR_OPTIONS: Array<{
  id: NonNullable<PlayerSave['festivalTheme']>;
  labelBn: string;
  labelEn: string;
  swatch: string;
}> = [
  { id: 'normal', labelBn: 'স্বাভাবিক', labelEn: 'Normal', swatch: '#64748B' },
  { id: 'saraswati_puja', labelBn: 'সরস্বতী পুজো', labelEn: 'Saraswati Puja', swatch: '#F59E0B' },
  { id: 'teachers_day', labelBn: 'শিক্ষক দিবস', labelEn: 'Teachers’ Day', swatch: '#991B1B' },
  { id: 'environment_day', labelBn: 'পরিবেশ দিবস', labelEn: 'Environment Day', swatch: '#15803D' },
];
