import { INITIAL_SPAWN } from './campusData';
import { ExportResultPayload, Gender, Language, PlayerSave, QuestDef, Semester } from './types';

const STORAGE_KEY = 'bed_chronicles_rpg_save_v1';

export function xpForNextLevel(level: number): number {
  return level * 260;
}

export function computeLevelFromXp(xp: number): number {
  let level = 1;
  let remaining = xp;
  while (remaining >= xpForNextLevel(level) && level < 20) {
    remaining -= xpForNextLevel(level);
    level++;
  }
  return level;
}

export function createNewSave(
  playerName: string,
  collegeId: string,
  gender: Gender,
  language: Language,
  avatarId?: string,
  session = '2025-2027',
  initialSemester: Semester = 1,
  section = 'A'
): PlayerSave {
  return {
    playerName: playerName.trim() || (gender === 'male' ? 'Student' : 'Student'),
    rollNumber: collegeId.trim().toUpperCase(),
    session,
    section,
    gender,
    avatarId: avatarId || (gender === 'male' ? 'av_m1' : 'av_f1'),
    language,
    x: INITIAL_SPAWN.x,
    y: INITIAL_SPAWN.y,
    currentRoomId: INITIAL_SPAWN.roomId,
    xp: 0,
    level: 1,
    stamina: 100,
    maxStamina: 100,
    confidence: 65,
    credits: 80,
    streak: 0,
    bestStreak: 0,
    completedQuestIds: [],
    activeQuestId: 'q1_orientation',
    unlockedNoteIds: [],
    unlockedBadgeIds: [],
    answeredQuestions: {},
    miniGamesCleared: [],
    semExamsPassed: [],
    totalChaiDrunk: 0,
    muted: false,
    lastSheetId: '',
    lastSheetUrl: '',
    lastSyncedAt: null,
    hintTokens: 3,
    masteredFlashcards: [],
    timeOfDay: 'auto',
    dailyGoals: {
      roomsVisited: [INITIAL_SPAWN.roomId],
      questionsRight: 0,
      chaiHad: 0,
      flashcardsFlipped: 0,
      claimedIds: [],
    },
    currentSemester: initialSemester,
    classesDoneInSem: 0,
    bellPhase: 'break',
    usedTeacherIdsInSem: [],
    examAttemptBySem: {},
    remedialCountBySem: {},
    govtSchoolDoneIds: [],
    outreachDoneIds: [],
    optionalCourseId: 'opt_guidance',
    learningDesignsCount: 0,
    microSkillsDone: [],
    semExamScores: {},
    weatherSeason: 'sunny',
    lateCount: 0,
    villageMissionsDone: [],
    methodSubjects: ['Bengali', 'History'],
    loginStreak: 0,
    weakQuestionIds: [],
    booksReadIds: [],
    vivaScores: {},
    observationDiaryDone: [],
    unlockedRewards: ['frame_classic'],
    equippedFrame: 'frame_classic',
    groupQuizCount: 0,
    introSeen: false,
    controlMode: 'joystick',
    graphicsQuality: 'high',
    sfxEnabled: true,
    voiceEnabled: true,
    gameMinutes: 9 * 60 + 45,
    hostelDiary: [],
    hostelDoneIds: [],
    masteredLessonIds: [],
  };
}

export function loadSave(): PlayerSave | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PlayerSave;
    if (!parsed.rollNumber || !parsed.gender) return null;
    return {
      ...parsed,
      avatarId: parsed.avatarId || (parsed.gender === 'male' ? 'av_m1' : 'av_f1'),
      hintTokens: typeof parsed.hintTokens === 'number' ? parsed.hintTokens : 3,
      masteredFlashcards: parsed.masteredFlashcards || [],
      timeOfDay: parsed.timeOfDay || 'auto',
      dailyGoals: parsed.dailyGoals || {
        roomsVisited: [parsed.currentRoomId || INITIAL_SPAWN.roomId],
        questionsRight: 0,
        chaiHad: 0,
        flashcardsFlipped: 0,
        claimedIds: [],
      },
      currentSemester: parsed.currentSemester || 1,
      classesDoneInSem: typeof parsed.classesDoneInSem === 'number' ? parsed.classesDoneInSem : 0,
      bellPhase: parsed.bellPhase || 'break',
      currentClassTeacherId: parsed.currentClassTeacherId,
      usedTeacherIdsInSem: parsed.usedTeacherIdsInSem || [],
      examAttemptBySem: parsed.examAttemptBySem || {},
      remedialCountBySem: parsed.remedialCountBySem || {},
      govtSchoolDoneIds: parsed.govtSchoolDoneIds || [],
      outreachDoneIds: parsed.outreachDoneIds || [],
      optionalCourseId: parsed.optionalCourseId || 'opt_guidance',
      learningDesignsCount: typeof parsed.learningDesignsCount === 'number' ? parsed.learningDesignsCount : 0,
      microSkillsDone: parsed.microSkillsDone || [],
      semExamScores: parsed.semExamScores || {},
      session: parsed.session || '2025-2027',
      section: parsed.section || 'A',
      weatherSeason: parsed.weatherSeason || 'sunny',
      lateCount: typeof parsed.lateCount === 'number' ? parsed.lateCount : 0,
      villageMissionsDone: parsed.villageMissionsDone || [],
      methodSubjects: parsed.methodSubjects || ['Bengali', 'History'],
      lastLoginDate: parsed.lastLoginDate,
      loginStreak: typeof parsed.loginStreak === 'number' ? parsed.loginStreak : 0,
      weakQuestionIds: parsed.weakQuestionIds || [],
      booksReadIds: parsed.booksReadIds || [],
      vivaScores: parsed.vivaScores || {},
      observationDiaryDone: parsed.observationDiaryDone || [],
      unlockedRewards: parsed.unlockedRewards || ['frame_classic'],
      equippedFrame: parsed.equippedFrame || 'frame_classic',
      weeklyChallengeClaimedKey: parsed.weeklyChallengeClaimedKey,
      groupQuizCount: typeof parsed.groupQuizCount === 'number' ? parsed.groupQuizCount : 0,
      introSeen: Boolean(parsed.introSeen),
      controlMode: parsed.controlMode || 'joystick',
      graphicsQuality: parsed.graphicsQuality || 'high',
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : true,
      voiceEnabled: typeof parsed.voiceEnabled === 'boolean' ? parsed.voiceEnabled : true,
      customPhotoDataUrl: parsed.customPhotoDataUrl || '',
      gameMinutes: typeof parsed.gameMinutes === 'number' ? parsed.gameMinutes : 9 * 60 + 45,
      hostelDiary: parsed.hostelDiary || [],
      hostelDoneIds: parsed.hostelDoneIds || [],
      masteredLessonIds: parsed.masteredLessonIds || [],
    };
  } catch {
    return null;
  }
}

export function persistSave(save: PlayerSave): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearSave(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function calculateGrade(accuracyPct: number, examsPassedCount: number): string {
  if (examsPassedCount === 4 && accuracyPct >= 85) return 'O (Outstanding)';
  if (accuracyPct >= 75) return 'A+ (First Class)';
  if (accuracyPct >= 60) return 'A (Distinction)';
  if (accuracyPct >= 50) return 'B+ (Merit)';
  if (accuracyPct >= 35) return 'B (Pass)';
  return 'In Progress';
}

export function buildExportPayload(save: PlayerSave, quests: QuestDef[]): ExportResultPayload {
  const entries = Object.values(save.answeredQuestions);
  const totalAttempted = entries.length;
  const totalCorrect = entries.filter((e) => e.correct).length;
  const accuracyPct = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const semStatus = (sem: Semester) => {
    const semQuests = quests.filter((q) => q.semester === sem);
    const done = semQuests.filter((q) => save.completedQuestIds.includes(q.id)).length;
    const passed = save.semExamsPassed.includes(sem);
    return passed ? `PASSED (${done}/${semQuests.length})` : `${done}/${semQuests.length}`;
  };

  return {
    rollNumber: save.rollNumber,
    session: save.session || '2025-2027',
    semester: save.currentSemester || 1,
    studentName: save.playerName,
    gender: save.gender,
    level: save.level,
    xp: save.xp,
    totalCorrect,
    totalAttempted,
    accuracyPct,
    grade: calculateGrade(accuracyPct, save.semExamsPassed.length),
    completedQuests: save.completedQuestIds.length,
    totalQuests: quests.length,
    sem1Status: semStatus(1),
    sem2Status: semStatus(2),
    sem3Status: semStatus(3),
    sem4Status: semStatus(4),
    badgesCount: save.unlockedBadgeIds.length,
    bestStreak: save.bestStreak,
    timestamp: new Date().toLocaleString('en-IN'),
  };
}

export function downloadCsvBackup(payload: ExportResultPayload): void {
  const headers = [
    'Timestamp',
    'College Unique ID',
    'Session',
    'Semester',
    'Student Name',
    'Gender',
    'Level',
    'XP',
    'Correct',
    'Attempted',
    'Accuracy (%)',
    'Grade',
    'Quests Done',
    'Sem 1',
    'Sem 2',
    'Sem 3',
    'Sem 4',
    'Badges',
    'Best Streak',
  ];
  const row = [
    payload.timestamp,
    payload.rollNumber,
    payload.session || '2025-2027',
    payload.semester || 1,
    payload.studentName,
    payload.gender,
    payload.level,
    payload.xp,
    payload.totalCorrect,
    payload.totalAttempted,
    payload.accuracyPct,
    payload.grade,
    `${payload.completedQuests}/${payload.totalQuests}`,
    payload.sem1Status,
    payload.sem2Status,
    payload.sem3Status,
    payload.sem4Status,
    payload.badgesCount,
    payload.bestStreak,
  ];
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = `${headers.map(escape).join(',')}\n${row.map(escape).join(',')}`;
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BEd_Result_${payload.rollNumber.replace(/[^a-zA-Z0-9_-]/g, '_')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
