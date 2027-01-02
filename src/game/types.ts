export type Language = 'bn' | 'en';
export type Gender = 'male' | 'female';
export type Direction = 'down' | 'up' | 'left' | 'right';
export type Semester = 1 | 2 | 3 | 4;

export interface BilingualText {
  bn: string;
  en: string;
}

export type FloorStyle =
  | 'courtyard'
  | 'corridor'
  | 'terrazzo'
  | 'wood_office'
  | 'library_oak'
  | 'studio_slate'
  | 'lab_tile'
  | 'ict_grid'
  | 'art_terracotta'
  | 'canteen_check'
  | 'exam_parquet'
  | 'village_earth'
  | 'science_lab'
  | 'stage_velvet'
  | 'music_marble'
  | 'turf_sports'
  | 'paved_road'
  | 'hostel_wood';

export type WeatherSeason = 'sunny' | 'monsoon';

export interface PropItem {
  id: string;
  type:
    | 'desk_student'
    | 'desk_teacher'
    | 'desk_principal'
    | 'desk_computer'
    | 'desk_canteen'
    | 'desk_exam'
    | 'blackboard'
    | 'smartboard'
    | 'bookshelf'
    | 'tree_banyan'
    | 'saraswati_statue'
    | 'tree_palm'
    | 'planter'
    | 'bench'
    | 'fountain'
    | 'noticeboard'
    | 'rug'
    | 'sofa'
    | 'counter_chai'
    | 'easel'
    | 'tripod_camera'
    | 'podium'
    | 'globe_table'
    | 'trophy_case'
    | 'wheelchair_table'
    | 'server_rack'
    | 'wall_chart'
    | 'flagpole'
    | 'bell_tower'
    | 'hut'
    | 'puddle_stagnant'
    | 'mosquito_net_stall'
    | 'handpump'
    | 'village_banner'
    | 'drain_clean'
    | 'bed_hostel'
    | 'road_sign'
    | 'stairs_sign'
    | 'washroom_zone'
    | 'restroom_zone'
    | 'security_booth';
  x: number;
  y: number;
  w: number;
  h: number;
  collidable: boolean;
  label?: string;
}

export interface RoomDef {
  id: string;
  code: string;
  name: BilingualText;
  shortTag: BilingualText;
  semesterTag: string;
  x: number;
  y: number;
  w: number;
  h: number;
  floor: FloorStyle;
  accentColor: string;
  spawnX: number;
  spawnY: number;
  isOutdoor?: boolean;
  wallColor?: string;
  trimColor?: string;
  buildingFloor?: 'G' | '1' | '2' | 'EXT';
  props: PropItem[];
}

export interface WallRect {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'brick' | 'interior' | 'pillar' | 'hedge';
}

export interface CharacterAppearance {
  skin: string;
  hair: string;
  hairStyle: 'short' | 'bun' | 'parted' | 'silver' | 'bob';
  top: string;
  bottom: string;
  accent: string;
  outfit: 'shirt_pants' | 'kurti_dupatta' | 'blazer' | 'saree' | 'sweater_shirt';
  hasGlasses?: boolean;
  hasBeard?: boolean;
  hasBackpack?: boolean;
  hasLanyard?: boolean;
  isSecurity?: boolean;
  propInHand?: 'notebook' | 'chalk' | 'teacup' | 'tablet' | 'briefcase' | 'none';
}

export interface NpcDef {
  id: string;
  name: BilingualText;
  role: BilingualText;
  roomId: string;
  x: number;
  y: number;
  facing: Direction;
  portrait?: string;
  appearance: CharacterAppearance;
  idleLines: BilingualText[];
  stationAction?: 'canteen_chai' | 'library_practice' | 'notebook_review' | 'sheets_desk' | 'village_dengue_camp' | 'security_check';
}

export interface DialogueLine {
  speakerId: string;
  speakerName: BilingualText;
  speakerRole: BilingualText;
  portrait?: string;
  text: BilingualText;
  side: 'left' | 'right';
}

export type MiniGameType =
  | 'lesson_sequence'
  | 'micro_teaching'
  | 'inclusive_seating'
  | 'concept_match';

export type TimeOfDay = 'auto' | 'morning' | 'noon' | 'sunset' | 'dusk';

export type BellPhase = 'break' | 'class_active' | 'exam_ready' | 'remedial_required';

export interface DailyGoalsState {
  roomsVisited: string[];
  questionsRight: number;
  chaiHad: number;
  flashcardsFlipped: number;
  claimedIds: string[];
}

export interface QuestDef {
  id: string;
  order: number;
  semester: Semester;
  title: BilingualText;
  summary: BilingualText;
  objectiveHint: BilingualText;
  roomId: string;
  npcId: string;
  xpReward: number;
  creditReward: number;
  dialogue: DialogueLine[];
  quizQuestionIds: string[];
  miniGame?: MiniGameType;
  unlockNoteId: string;
  unlockBadgeId?: string;
  isSemesterExam?: boolean;
  minPassRatio?: number;
}

export interface QuestionDef {
  id: string;
  semester: Semester;
  subject: BilingualText;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  difficulty: 'core' | 'applied' | 'mastery';
}

export interface StudyNoteDef {
  id: string;
  semester: Semester;
  subject: BilingualText;
  title: BilingualText;
  bullets: BilingualText[];
  keyTerm: string;
}

export interface BadgeDef {
  id: string;
  title: BilingualText;
  description: BilingualText;
  tier: 'bronze' | 'silver' | 'gold';
}

export interface SemesterRecord {
  semester: Semester;
  score: number;
  total: number;
  completedQuests: number;
  totalQuests: number;
  examPassed: boolean;
}

export interface PlayerSave {
  playerName: string;
  rollNumber: string;
  gender: Gender;
  language: Language;
  x: number;
  y: number;
  currentRoomId: string;
  xp: number;
  level: number;
  stamina: number;
  maxStamina: number;
  confidence: number;
  credits: number;
  streak: number;
  bestStreak: number;
  completedQuestIds: string[];
  activeQuestId: string | null;
  unlockedNoteIds: string[];
  unlockedBadgeIds: string[];
  answeredQuestions: Record<string, { correct: boolean; attempts: number; lastSemester: Semester }>;
  miniGamesCleared: MiniGameType[];
  semExamsPassed: Semester[];
  totalChaiDrunk: number;
  muted: boolean;
  lastSheetId: string;
  lastSheetUrl: string;
  lastSyncedAt: string | null;
  // Upgraded systems (all optional for full backward-compatibility with existing saves)
  avatarId?: string;
  hintTokens?: number;
  masteredFlashcards?: string[];
  timeOfDay?: TimeOfDay;
  dailyGoals?: DailyGoalsState;
  // Bell Schedule, 5-Class Semester Cycle, 40% Exam & Remedial Retakes, Govt School & Outreach
  currentSemester?: Semester;
  classesDoneInSem?: number;
  bellPhase?: BellPhase;
  currentClassTeacherId?: string;
  usedTeacherIdsInSem?: string[];
  examAttemptBySem?: Record<number, number>;
  remedialCountBySem?: Record<number, number>;
  govtSchoolDoneIds?: string[];
  outreachDoneIds?: string[];
  // Official WBUTTEPA Syllabus Tracking (2000 Marks, 80 Credits, 60 Learning Designs, 5 Micro-Skills)
  optionalCourseId?: string;
  learningDesignsCount?: number;
  microSkillsDone?: string[];
  semExamScores?: Record<number, { score: number; total: number }>;
  // Authorized Student Metadata, Monsoon Season & Village Dengue/Malaria Outreach
  session?: string;
  section?: string;
  weatherSeason?: WeatherSeason;
  onTimeCount?: number;
  lateCount?: number;
  missedClassesCount?: number;
  villageMissionsDone?: string[];
  festivalTheme?: 'normal' | 'teachers_day' | 'saraswati_puja' | 'environment_day';
  // New comprehensive upgrades
  methodSubjects?: [string, string];
  lastLoginDate?: string;
  loginStreak?: number;
  weakQuestionIds?: string[];
  booksReadIds?: string[];
  vivaScores?: Record<number, { score: number; total: number; grade: string }>;
  observationDiaryDone?: string[];
  unlockedRewards?: string[];
  equippedFrame?: string;
  weeklyChallengeClaimedKey?: string;
  groupQuizCount?: number;
  culturalDoneIds?: string[];
  ptmDoneIds?: string[];
  alpanaDone?: boolean;
  vivaVoiceCount?: number;
  epcDoneIds?: string[];
  actionResearchDoneIds?: string[];
  yogaSessionsCount?: number;
  bio?: string;
  hobby?: string;
  storyChaptersDone?: string[];
  randomEventsDone?: string[];
  luckyBoxOpenedKey?: string;
  discoveredRooms?: string[];
  // Realistic game settings, onboarding & custom avatar photo
  introSeen?: boolean;
  controlMode?: ControlMode;
  moveSpeed?: number;
  graphicsQuality?: GraphicsQuality;
  sfxEnabled?: boolean;
  voiceEnabled?: boolean;
  customPhotoDataUrl?: string;
  // 24-hour compressed clock, personal hostel & syllabus learning mastery
  gameMinutes?: number;
  hostelDiary?: Array<{ date: string; text: string }>;
  hostelDoneIds?: string[];
  masteredLessonIds?: string[];
  npcBonds?: Record<string, number>;
  claimedMemoryIds?: string[];
  scrapbookNotes?: Array<{ id: string; date: string; text: string }>;
  hostelDecorIds?: string[];
  casualOutfitId?: 'default' | 'teal_kurta' | 'crimson_fest' | 'sage_cotton' | 'royal_indigo';
  ambientMusicOn?: boolean;
  quickGuideSeen?: boolean;
  customPapersCount?: number;
  sportsBestScore?: number;
  alpanaOfferings?: number;
}

export type ControlMode = 'joystick' | 'dpad' | 'tap' | 'keyboard';
export type GraphicsQuality = 'low' | 'medium' | 'high';

export type GameScreen = 'TITLE' | 'CHARACTER_SELECT' | 'PLAYING';

export type ActiveModal =
  | { type: 'none' }
  | { type: 'intro' }
  | { type: 'settings' }
  | { type: 'online_hub'; initialTab?: 'chat' | 'collab' | 'crisis' | 'voice' }
  | { type: 'hostel' }
  | { type: 'student_greet'; student: { rollNumber: string; name: string; session: string; semester: Semester; section: string } }
  | { type: 'dialogue'; questId?: string; npcId: string; lines: DialogueLine[]; onFinishAction?: 'start_quiz' | 'start_minigame' | 'canteen' | 'practice' | 'close' }
  | { type: 'quiz'; questId?: string; isSemesterCycleExam?: boolean; title: BilingualText; questionIds: string[]; isExam?: boolean; isPractice?: boolean; semester?: Semester }
  | { type: 'minigame'; gameType: MiniGameType; questId?: string }
  | { type: 'class_session'; semester: Semester; classNumber: number; teacherId: string; questionIds: string[] }
  | { type: 'late_entry'; teacherId: string; lateSeconds: number; semester: Semester }
  | { type: 'monsoon_village'; speakerNpcId?: string }
  | { type: 'remedial'; semester: Semester; attemptIndex: number }
  | { type: 'govt_school' }
  | { type: 'outreach' }
  | { type: 'syllabus' }
  | { type: 'map' }
  | { type: 'notebook' }
  | { type: 'profile' }
  | { type: 'canteen' }
  | { type: 'sheets' }
  | { type: 'certificate' }
  | { type: 'classmate_chat'; peerId: string }
  | { type: 'study_tools' }
  | { type: 'leaderboard' }
  | { type: 'viva' }
  | { type: 'library_books' }
  | { type: 'group_quiz' }
  | { type: 'rewards_shop' }
  | { type: 'cultural_fest' }
  | { type: 'ptm' }
  | { type: 'practicum' }
  | { type: 'yoga' }
  | { type: 'story_hub'; initialTab?: 'story' | 'events' | 'lucky' }
  | { type: 'quest_complete'; questTitle: BilingualText; xp: number; credits: number; score?: number; total?: number; badge?: BadgeDef; note?: StudyNoteDef; isExam?: boolean; examPassed?: boolean; needsRemedial?: boolean }
  | { type: 'graduation' };

export interface ExportResultPayload {
  rollNumber: string; // Stores College Unique ID (e.g., 12527001)
  session?: string;
  semester?: number;
  studentName: string;
  gender: Gender;
  level: number;
  xp: number;
  totalCorrect: number;
  totalAttempted: number;
  accuracyPct: number;
  grade: string;
  completedQuests: number;
  totalQuests: number;
  sem1Status: string;
  sem2Status: string;
  sem3Status: string;
  sem4Status: string;
  badgesCount: number;
  bestStreak: number;
  timestamp: string;
}
