import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as MapIcon,
  BookOpen,
  FileSpreadsheet,
  User,
  Volume2,
  VolumeX,
  Globe,
  Compass,
  Zap,
  Award,
  Flame,
  Lightbulb,
  Bell,
  School,
  HeartHandshake,
  GraduationCap,
  ScrollText,
  Megaphone,
  X,
  CloudRain,
  Sun,
  Trophy,
  Layers,
  Navigation,
  MessageCircle,
  Mic,
  Users,
  Flower2,
  ClipboardList,
  Wind,
  Sparkles,
  Gift,
  Settings,
  AlertTriangle,
  BedDouble,
  Clock,
  Box,
  Menu,
} from 'lucide-react';
import { GAME_ASSETS } from './game/assets';
import {
  getNpcVoiceGender,
  sfx,
  setAudioPreferences,
  setRainAmbience,
  speakLecture,
  startVandeMataram,
  stopLectureSpeech,
  stopVandeMataram,
  subscribeSpeechState,
  subscribeVandeMataramState,
} from './game/audio';
import { FESTIVAL_THEMES } from './game/classmatesData';
import { REWARD_SHOP_ITEMS } from './game/featuresData';
import { ROOM_AUDIO_LECTURES } from './game/roomLectures';
import { AuthorizedStudentRecord, isAuthorizedStudentId } from './game/authorizedStudents';
import {
  getRoomAt,
  getRoomById,
  isWalkable,
  NPCS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from './game/campusData';
import { BADGES, STUDY_NOTES } from './game/notesAndBadges';
import { getPracticeQuestionSet, setLiveQuestionOverrides } from './game/questions';
import {
  DustPuff,
  FloatingText,
  Particle,
  renderCampusWorld,
  RoamingPeer,
  SpeechBubble,
  TapMarker,
} from './game/renderer';
import {
  clearSave,
  computeLevelFromXp,
  createNewSave,
  loadSave,
  persistSave,
  xpForNextLevel,
} from './game/storage';
import { buildQuests } from './game/storyData';
import {
  ActiveModal,
  DialogueLine,
  Direction,
  GameScreen,
  Gender,
  Language,
  NpcDef,
  PlayerSave,
  QuestionDef,
  RoomDef,
  Semester,
  TimeOfDay,
} from './game/types';
import { TitleScreen } from './components/TitleScreen';
import { CharacterSelect } from './components/CharacterSelect';
import { MobileControls } from './components/MobileControls';
import { DialogueModal } from './components/DialogueModal';
import { QuizModal } from './components/QuizModal';
import { MiniGameModal } from './components/MiniGameModal';
import { MapModal } from './components/MapModal';
import { CampusMenuDrawer } from './components/CampusMenuDrawer';
import { DayJourneyModal } from './components/DayJourneyModal';
import { TeachingScenarioModal } from './components/TeachingScenarioModal';
import { TeacherMiniGamesModal } from './components/TeacherMiniGamesModal';
import { BondsModal } from './components/BondsModal';
import { MemoryAlbumModal } from './components/MemoryAlbumModal';
import { StudentIdCardModal } from './components/StudentIdCardModal';
import { BlackboardStudioModal } from './components/BlackboardStudioModal';
import { NoticeBoardModal } from './components/NoticeBoardModal';
import { ConvocationModal } from './components/ConvocationModal';
import { SportsMiniGameModal } from './components/SportsMiniGameModal';
import { AlpanaPujaModal } from './components/AlpanaPujaModal';
import { MiniPaperSetterModal } from './components/MiniPaperSetterModal';
import { ReportCardModal } from './components/ReportCardModal';
import { HostelDecorModal } from './components/HostelDecorModal';
import { QuickGuideCard } from './components/QuickGuideCard';
import { getNpcAmbientBubble } from './game/bondsData';
import {
  CanteenModal,
  CertificateModal,
  NotebookModal,
  ProfileModal,
  QuestCompleteModal,
} from './components/NotebookAndProfileModals';
import {
  ClassmateChatModal,
  ClassSessionModal,
  GovtSchoolModal,
  LateEntryModal,
  MonsoonVillageModal,
  OutreachModal,
  RemedialClassModal,
} from './components/CampusLifeModals';
import { StudyToolsModal } from './components/StudyToolsModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import {
  GroupQuizModal,
  LibraryBooksModal,
  RewardsShopModal,
  VivaModal,
} from './components/VivaAndLibraryModals';
import { SheetsExportModal } from './components/SheetsExportModal';
import { SyllabusModal } from './components/SyllabusModal';
import { AdminPortal } from './components/AdminPortal';
import { CulturalFestModal, PTMModal } from './components/EventsAndPTMModals';
import { PracticumModal, YogaBreathingModal } from './components/PracticumAndYogaModals';
import { StoryAndEventsModal } from './components/StoryAndEventsModal';
import { GameIntroModal } from './components/GameIntroModal';
import { SettingsModal } from './components/SettingsModal';
import { OnlineHubModal } from './components/OnlineHubModal';
import { HostelModal } from './components/HostelModal';
import { World3DView } from './components/World3DView';
import {
  areCollegeNpcsOnCampus,
  ASSEMBLY_START_MIN,
  CLASS_START_MIN,
  COLLEGE_OPEN_MIN,
  formatGameClock,
  GAME_MINUTES_PER_REAL_SECOND,
  getAutoTimeOfDayFromClock,
  getDayPhase,
  HOSTEL_WAKE_MIN,
  isAfterDismissal,
  isAssemblyTime,
  isCanteenOpen,
  isClassHours,
  isCollegeOpen,
  isInsideCollegeCampus,
  normalizeGameMinutes,
} from './game/dayCycle';
import { buildStudentNpcPool, CampusStudentNpc } from './game/studentNpcs';
import { HostelActivityDef } from './game/hostelData';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallBanner';
import {
  getOnlineRoomKey,
  isOnlineVerified,
  OnlineCrisis,
  removePresence,
  subscribeCrises,
  subscribePresence,
  upsertPresence,
} from './services/multiplayerService';
import { OPTIONAL_COURSES_1411 } from './game/syllabusData';
import { testFirestoreConnection } from './services/firebaseClient';
import {
  CollegeNotice,
  DEFAULT_PORTAL_SETTINGS,
  GlobalPortalSettings,
  ManagedQuestionDoc,
  managedDocToQuestion,
  subscribeCollegeLogo,
  subscribeManagedQuestions,
  subscribeNotices,
  subscribePortalSettings,
  syncStudentResultToCloud,
} from './services/portalService';
import {
  ActivityScenarioDef,
  BREAK_GAME_SECONDS,
  BREAK_REAL_SECONDS,
  CLASS_FACULTY_POOL,
  CLASS_MISSED_WINDOW_SEC,
  CLASS_ON_TIME_WINDOW_SEC,
  CLASSES_PER_SEMESTER,
  EXAM_PASS_RATIO,
  getClassQuestions,
  getRotatedExamQuestions,
  getSemesterRoomFacultyByRoomId,
  getSemesterRoomFacultyMap,
  pickNextClassTeacher,
} from './game/scheduleData';

const PLAYER_SPEED = 240;
const INTERACT_DIST = 98;
const LEAVE_RESET_DIST = 128;

type PatrolPeer = CampusStudentNpc;

function createRoamingPeers(
  playerRoll = '',
  session = '2025-2027',
  semester: Semester = 1,
  onlineRolls: Set<string> = new Set()
): PatrolPeer[] {
  return buildStudentNpcPool(playerRoll, session, semester, onlineRolls, 14);
}

function createAmbientParticles(): Particle[] {
  const list: Particle[] = [];
  for (let i = 0; i < 34; i++) {
    list.push({
      x: 620 + Math.random() * 1260,
      y: 650 + Math.random() * 460,
      vx: 8 + Math.random() * 12,
      vy: 4 + Math.random() * 8,
      size: 1.6 + Math.random() * 2.2,
      alpha: 0.25 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return list;
}

function resolveTimeOfDay(pref: TimeOfDay | undefined, activeSemester?: Semester): Exclude<TimeOfDay, 'auto'> {
  if (pref && pref !== 'auto') return pref;
  if (activeSemester === 2) return 'noon';
  if (activeSemester === 3) return 'sunset';
  if (activeSemester === 4) return 'dusk';
  return 'morning';
}

function ensureDailyGoals(save: PlayerSave) {
  return (
    save.dailyGoals || {
      roomsVisited: [save.currentRoomId],
      questionsRight: 0,
      chaiHad: 0,
      flashcardsFlipped: 0,
      claimedIds: [],
    }
  );
}

export default function App() {
  const [portalMode, setPortalMode] = useState<'student' | 'admin'>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('portal') === 'admin' || window.location.hash === '#admin'
        ? 'admin'
        : 'student';
    } catch {
      return 'student';
    }
  });
  const [liveSettings, setLiveSettings] = useState<GlobalPortalSettings>(DEFAULT_PORTAL_SETTINGS);
  const [collegeLogoUrl, setCollegeLogoUrl] = useState<string>('');
  const [liveQuestionDocs, setLiveQuestionDocs] = useState<ManagedQuestionDoc[]>([]);
  const [liveNotices, setLiveNotices] = useState<CollegeNotice[]>([]);
  const [dismissedNoticeId, setDismissedNoticeId] = useState<string | null>(null);

  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [prefLang, setPrefLang] = useState<Language>('bn');
  const [save, setSave] = useState<PlayerSave | null>(() => {
    const existing = loadSave();
    if (existing && !isAuthorizedStudentId(existing.rollNumber)) {
      return null;
    }
    return existing;
  });
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [dayJourneyOpen, setDayJourneyOpen] = useState(false);
  const [scenarioOpen, setScenarioOpen] = useState(false);
  const [teacherGamesOpen, setTeacherGamesOpen] = useState(false);
  const [bondsOpen, setBondsOpen] = useState(false);
  const [memoryAlbumOpen, setMemoryAlbumOpen] = useState(false);
  const [idCardOpen, setIdCardOpen] = useState(false);
  const [blackboardOpen, setBlackboardOpen] = useState(false);
  const [noticeBoardOpen, setNoticeBoardOpen] = useState(false);
  const [convocationOpen, setConvocationOpen] = useState(false);
  const [sportsOpen, setSportsOpen] = useState(false);
  const [alpanaOpen, setAlpanaOpen] = useState(false);
  const [paperSetterOpen, setPaperSetterOpen] = useState(false);
  const [reportCardOpen, setReportCardOpen] = useState(false);
  const [hostelDecorOpen, setHostelDecorOpen] = useState(false);
  const [quickGuideOpen, setQuickGuideOpen] = useState(false);
  const [rideMode, setRideMode] = useState<'walk' | 'bicycle' | 'toto'>('walk');
  const [dailyNoticeClaimedDate, setDailyNoticeClaimedDate] = useState<string>(() => {
    try {
      return localStorage.getItem('bed_notice_claimed_date') || '';
    } catch {
      return '';
    }
  });
  const lastEmoteAtRef = useRef<number>(0);
  const [scenariosDoneCount, setScenariosDoneCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('bed_scenarios_done') || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [toast, setToast] = useState<string | null>(null);
  const [nearestNpcId, setNearestNpcId] = useState<string | null>(null);
  const [nearestPeerId, setNearestPeerId] = useState<string | null>(null);
  const [speakingTag, setSpeakingTag] = useState<string>('');
  const [vmActive, setVmActive] = useState<boolean>(false);
  const [compassInfo, setCompassInfo] = useState<{ label: string; angleDeg: number; distM: number } | null>(null);
  const [breakGameSec, setBreakGameSec] = useState<number>(BREAK_GAME_SECONDS);
  const [classElapsedSec, setClassElapsedSec] = useState<number>(0);
  const [pendingVerifiedStudent, setPendingVerifiedStudent] = useState<AuthorizedStudentRecord | null>(null);
  const [onlineActive, setOnlineActive] = useState<boolean>(() => isOnlineVerified());
  const [onlineCount, setOnlineCount] = useState<number>(0);
  const [onlineRollKeys, setOnlineRollKeys] = useState<string>('');
  const [liveCrises, setLiveCrises] = useState<OnlineCrisis[]>([]);
  const [micLive, setMicLive] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('2d');
  const [uniformOn, setUniformOn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bed_uniform_on') === '1';
    } catch {
      return false;
    }
  });
  const [idCheckedToday, setIdCheckedToday] = useState<boolean>(false);
  const [breakfastDoneToday, setBreakfastDoneToday] = useState<boolean>(false);
  const [assemblyDoneToday, setAssemblyDoneToday] = useState<boolean>(false);
  const uniformOnRef = useRef<boolean>(uniformOn);
  const idCheckedTodayRef = useRef<boolean>(idCheckedToday);
  const rideModeRef = useRef<'walk' | 'bicycle' | 'toto'>(rideMode);
  const ambientMusicOnRef = useRef<boolean>(Boolean(save?.ambientMusicOn));
  const lastGateBlockToastRef = useRef<number>(0);
  useEffect(() => {
    uniformOnRef.current = uniformOn;
  }, [uniformOn]);
  useEffect(() => {
    idCheckedTodayRef.current = idCheckedToday;
  }, [idCheckedToday]);
  useEffect(() => {
    rideModeRef.current = rideMode;
  }, [rideMode]);
  useEffect(() => {
    ambientMusicOnRef.current = Boolean(save?.ambientMusicOn);
    if (!save?.ambientMusicOn || save?.muted) {
      stopVandeMataram();
    } else if (screen === 'PLAYING') {
      startVandeMataram();
    }
  }, [save?.ambientMusicOn, save?.muted, screen]);
  useEffect(() => {
    if (screen === 'PLAYING' && save && !save.quickGuideSeen) {
      setQuickGuideOpen(true);
    }
  }, [screen, save?.quickGuideSeen]);
  const [joyState, setJoyState] = useState<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const [clockMin, setClockMin] = useState<number>(() => save?.gameMinutes ?? 9 * 60 + 45);
  const gameMinutesRef = useRef<number>(save?.gameMinutes ?? 9 * 60 + 45);
  const lastClockUiPushRef = useRef<number>(0);
  const lastClockPersistRef = useRef<number>(0);
  const prevOnCampusRef = useRef<boolean>(areCollegeNpcsOnCampus(save?.gameMinutes ?? 9 * 60 + 45));
  const prevDayPhaseRef = useRef<string>(getDayPhase(save?.gameMinutes ?? 9 * 60 + 45));
  const securityEscortRef = useRef<{
    x: number;
    y: number;
    facing: Direction;
    walkPhase: number;
    active: boolean;
    lastWarnAt: number;
    voiceCount: number;
  }>({
    x: 1360,
    y: 1094,
    facing: 'up',
    walkPhase: 0,
    active: false,
    lastWarnAt: 0,
    voiceCount: 0,
  });
  const autoTalkBlockedRef = useRef<Set<string>>(new Set());
  const autoTalkCooldownUntilRef = useRef<number>(0);
  const classBellStartedAtRef = useRef<number>(0);
  const lateCheckedForPeriodRef = useRef<boolean>(false);
  const onTimeAwardedForPeriodRef = useRef<boolean>(false);
  const lastRoomIdForAudioRef = useRef<string>('');
  const roomLectureAutoPlayedKeyRef = useRef<string>('');
  const lastNearestPeerIdRef = useRef<string | null>(null);
  const lastCompassTickRef = useRef<number>(0);
  const facilityCooldownRef = useRef<Record<string, number>>({});
  const nearStairsRef = useRef<boolean>(false);
  const [nearStairs2D, setNearStairs2D] = useState<boolean>(false);

  useEffect(() => {
    const unsubSpeech = subscribeSpeechState(setSpeakingTag);
    const unsubVm = subscribeVandeMataramState(setVmActive);
    return () => {
      unsubSpeech();
      unsubVm();
      stopVandeMataram();
    };
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    const unsubSettings = subscribePortalSettings((s) => setLiveSettings(s));
    const unsubLogo = subscribeCollegeLogo((url) => setCollegeLogoUrl(url));
    const unsubQuestions = subscribeManagedQuestions((rows) => {
      setLiveQuestionDocs(rows);
      const overrides = rows.filter((r) => !r.isHidden).map(managedDocToQuestion);
      const hiddenIds = rows.filter((r) => r.isHidden).map((r) => r.id);
      setLiveQuestionOverrides(overrides, hiddenIds);
    });
    const unsubNotices = subscribeNotices((rows) => setLiveNotices(rows));
    return () => {
      unsubSettings();
      unsubLogo();
      unsubQuestions();
      unsubNotices();
    };
  }, []);

  const activePassRatio = Math.max(0.2, Math.min(0.9, (liveSettings.passRatioPct || 40) / 100));
  const activeClassesPerSem = Math.max(1, Math.min(10, liveSettings.classesPerSemester || CLASSES_PER_SEMESTER));
  const activeBreakRealSec = Math.max(10, Math.min(300, liveSettings.breakRealSeconds || BREAK_REAL_SECONDS));
  const activeExamQCount = Math.max(3, Math.min(15, liveSettings.examQuestionCount || 6));
  const latestActiveNotice = liveNotices.find((n) => n.active) || null;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const joyVecRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const tapTargetRef = useRef<{ x: number; y: number; npcId?: string } | null>(null);
  const tapMarkerRef = useRef<TapMarker | null>(null);
  const particlesRef = useRef<Particle[]>(createAmbientParticles());
  const roamingPeersRef = useRef<PatrolPeer[]>(createRoamingPeers());
  const dustPuffsRef = useRef<DustPuff[]>([]);
  const floatingTextsRef = useRef<FloatingText[]>([]);
  const dustTimerRef = useRef<number>(0);
  const stepSoundTimerRef = useRef<number>(0);

  // Live simulation mirror for 60fps loop without React re-render overhead
  const simRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    facing: Direction;
    walkPhase: number;
    camX: number;
    camY: number;
    zoom: number;
    roomId: string;
    lastNearestId: string | null;
  }>({
    x: 1250,
    y: 1005,
    vx: 0,
    vy: 0,
    facing: 'down',
    walkPhase: 0,
    camX: 1250,
    camY: 1005,
    zoom: 1,
    roomId: 'courtyard',
    lastNearestId: null,
  });

  const saveRef = useRef<PlayerSave | null>(save);
  saveRef.current = save;

  const modalRef = useRef<ActiveModal>(modal);
  modalRef.current = modal;

  const activeLang: Language = save?.language ?? prefLang;

  const quests = useMemo(() => {
    if (!save) return [];
    return buildQuests(save.gender, save.playerName);
  }, [save?.gender, save?.playerName]);

  const activeQuest = useMemo(() => {
    if (!save) return null;
    if (save.activeQuestId) {
      const q = quests.find((item) => item.id === save.activeQuestId);
      if (q && !save.completedQuestIds.includes(q.id)) return q;
    }
    return quests.find((q) => !save.completedQuestIds.includes(q.id)) || null;
  }, [quests, save]);

  const activeQuestRef = useRef(activeQuest);
  activeQuestRef.current = activeQuest;

  const completedRooms = useMemo(() => {
    const s = new Set<string>();
    if (!save) return s;
    for (const q of quests) {
      if (save.completedQuestIds.includes(q.id)) s.add(q.roomId);
    }
    return s;
  }, [quests, save]);

  const completedRoomsRef = useRef(completedRooms);
  completedRoomsRef.current = completedRooms;

  // Dynamically rotate faculty per semester (keeping Librarian Mr. Gobinda Santra fixed!) & active Room 101 class teacher
  const liveNpcs = useMemo(() => {
    const activeSem = (save?.currentSemester || 1) as Semester;
    const semFacultyMap = getSemesterRoomFacultyMap(activeSem);
    const isClassOn = save?.bellPhase === 'class_active';
    const classTeacher = isClassOn
      ? CLASS_FACULTY_POOL.find((f) => f.id === save?.currentClassTeacherId) || CLASS_FACULTY_POOL[0]
      : null;

    const campusOpen = areCollegeNpcsOnCampus(clockMin);
    const canteenOpen = isCanteenOpen(clockMin);
    const VILLAGE_NPC_IDS = new Set(['asha_didi', 'village_head', 'village_youth']);

    return NPCS.filter((npc) => {
      if (VILLAGE_NPC_IDS.has(npc.id)) return true;
      if (npc.id === 'security_kaku') return true;
      if (npc.id === 'chai_dada') return canteenOpen;
      return campusOpen;
    }).map((npc) => {
      if (npc.id === 'prof_aparna' && classTeacher) {
        return {
          ...npc,
          name: classTeacher.name,
          role: classTeacher.role,
          roomId: 'room101',
          x: 810,
          y: 206,
          facing: 'down' as Direction,
          portrait: classTeacher.portrait,
          appearance: {
            skin: classTeacher.appearanceSkin,
            hair: classTeacher.appearanceHair,
            top: classTeacher.appearanceTop,
            bottom: classTeacher.appearanceBottom,
            accent: classTeacher.accent,
            outfit: classTeacher.outfit,
            hairStyle: classTeacher.hairStyle,
            hasGlasses: classTeacher.hasGlasses,
            hasBeard: classTeacher.hasBeard,
            hasLanyard: classTeacher.hasLanyard,
            propInHand: classTeacher.propInHand,
          },
        };
      }
      // Rotate teachers across rooms for each semester (Librarian mrs_dutta always stays Mr. Gobinda Santra)
      const assigned = semFacultyMap[npc.id];
      let nextNpc = npc;
      if (assigned && npc.id !== 'mrs_dutta') {
        nextNpc = {
          ...npc,
          name: assigned.name,
          role: assigned.role,
          portrait: assigned.portrait,
          appearance: {
            skin: assigned.appearanceSkin,
            hair: assigned.appearanceHair,
            top: assigned.appearanceTop,
            bottom: assigned.appearanceBottom,
            accent: assigned.accent,
            outfit: assigned.outfit,
            hairStyle: assigned.hairStyle,
            hasGlasses: assigned.hasGlasses,
            hasBeard: assigned.hasBeard,
            hasLanyard: assigned.hasLanyard,
            propInHand: assigned.propInHand,
          },
        };
      }
      if (activeQuest && nextNpc.id === activeQuest.npcId && nextNpc.roomId !== activeQuest.roomId) {
        if (activeQuest.roomId === 'room102') {
          return { ...nextNpc, roomId: 'room102', x: 1840, y: 208, facing: 'down' as Direction };
        }
        if (activeQuest.roomId === 'micro_studio') {
          return { ...nextNpc, roomId: 'micro_studio', x: 2190, y: 790, facing: 'down' as Direction };
        }
      }
      return nextNpc;
    });
  }, [activeQuest, save?.bellPhase, save?.currentClassTeacherId, save?.currentSemester, Math.floor(clockMin / 15)]);

  const liveNpcsRef = useRef(liveNpcs);
  liveNpcsRef.current = liveNpcs;

  const nearestNpc = useMemo(
    () => (nearestNpcId ? liveNpcs.find((n) => n.id === nearestNpcId) || null : null),
    [nearestNpcId, liveNpcs]
  );

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const spawnFloatingText = useCallback((text: string, color = '#FDE68A', wx?: number, wy?: number) => {
    const px = wx ?? simRef.current.x;
    const py = wy ?? simRef.current.y - 72;
    floatingTextsRef.current.push({ x: px, y: py, text, color, life: 1.25 });
    if (floatingTextsRef.current.length > 18) {
      floatingTextsRef.current.shift();
    }
  }, []);

  const updateSave = useCallback((updater: (prev: PlayerSave) => PlayerSave) => {
    setSave((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      persistSave(next);
      return next;
    });
  }, []);

  useEffect(() => {
    if (save) {
      setAudioPreferences({
        muted: save.muted,
        sfxEnabled: save.sfxEnabled ?? true,
        voiceEnabled: save.voiceEnabled ?? true,
      });
      setPrefLang(save.language);
    }
  }, [save?.muted, save?.sfxEnabled, save?.voiceEnabled, save?.language]);

  // Rebuild campus student NPC pool whenever player roster identity or online students change
  // (Real students who come online are automatically hidden from NPC pool & replaced by offline students!)
  useEffect(() => {
    if (!save) return;
    const onlineSet = new Set(onlineRollKeys ? onlineRollKeys.split(',') : []);
    roamingPeersRef.current = buildStudentNpcPool(
      save.rollNumber,
      save.session,
      (save.currentSemester || 1) as Semester,
      onlineSet,
      14
    );
  }, [save?.rollNumber, save?.session, save?.currentSemester, onlineRollKeys]);

  // Keep 24h / 10m day-night clock ticking smoothly while in 3D Open-World mode
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || viewMode !== '3d' || modal.type !== 'none') {
      return;
    }
    const id = window.setInterval(() => {
      gameMinutesRef.current = normalizeGameMinutes(
        gameMinutesRef.current + 0.5 * GAME_MINUTES_PER_REAL_SECOND
      );
      const nowPhase = getDayPhase(gameMinutesRef.current);
      if (nowPhase !== prevDayPhaseRef.current) {
        prevDayPhaseRef.current = nowPhase;
        if (nowPhase === 'hostel_morning') {
          sfx.bell();
          setIdCheckedToday(false);
          setBreakfastDoneToday(false);
          setAssemblyDoneToday(false);
          setUniformOn(false);
          showToast('সকাল ৬:৩০টা! হস্টেলের ঘণ্টা বেজেছে — ঘুম থেকে উঠে খাবার খেয়ে কলেজ ড্রেস পরো।');
        } else if (nowPhase === 'assembly') {
          sfx.bell();
          showToast('সকাল ১০:৪০টা! সবাই অ্যাসেম্বলি হলে যাও, সকালের প্রার্থনা শুরু হচ্ছে।');
        } else if (nowPhase === 'college_hours') {
          sfx.bell();
          showToast('সকাল ১১:০০টা! ক্লাস ও সব কলেজ অ্যাক্টিভিটি শুরু হলো।');
        } else if (nowPhase === 'dismissal') {
          sfx.bell();
          updateSave((p) => (p.bellPhase === 'class_active' ? { ...p, bellPhase: 'break' } : p));
          showToast('৪:৩০টা ছুটির ঘণ্টা! সব ক্লাস বন্ধ হয়ে গেছে। হস্টেলে ফিরে যাও।');
        }
      }
      const nowOnCampus = areCollegeNpcsOnCampus(gameMinutesRef.current);
      if (nowOnCampus !== prevOnCampusRef.current) {
        prevOnCampusRef.current = nowOnCampus;
      }
      setClockMin(gameMinutesRef.current);
    }, 500);
    return () => window.clearInterval(id);
  }, [portalMode, screen, viewMode, modal.type]);

  // Live online room presence & sudden group crisis listener (only when Google-verified)
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save || !onlineActive || !isOnlineVerified()) {
      return;
    }
    const roomKey = getOnlineRoomKey(save.session, (save.currentSemester || 1) as Semester);
    const unsubPresence = subscribePresence(roomKey, (peers) => {
      setOnlineCount(peers.length);
      const rolls = peers
        .map((p) => (p.rollNumber || '').trim().toUpperCase())
        .filter(Boolean)
        .sort()
        .join(',');
      setOnlineRollKeys(rolls);
    });
    const unsubCrises = subscribeCrises(roomKey, (list) => setLiveCrises(list));

    const pushHeartbeat = () => {
      const cur = saveRef.current;
      if (!cur) return;
      void upsertPresence(roomKey, {
        studentName: cur.playerName,
        rollNumber: cur.rollNumber,
        avatarId: cur.avatarId || 'scholar_m',
        roomId: simRef.current.roomId,
        x: simRef.current.x,
        y: simRef.current.y,
        micActive: micLive,
      });
    };
    pushHeartbeat();
    const hb = window.setInterval(pushHeartbeat, 45000);
    return () => {
      window.clearInterval(hb);
      unsubPresence();
      unsubCrises();
    };
  }, [portalMode, screen, save?.session, save?.currentSemester, onlineActive, micLive]);

  // Live Monsoon Rain Ambience (louder outdoors, gentle indoors, respects Mute)
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save || save.muted) {
      setRainAmbience('off');
      return;
    }
    if ((save.weatherSeason || 'sunny') !== 'monsoon') {
      setRainAmbience('off');
      return;
    }
    const rm = getRoomById(save.currentRoomId);
    setRainAmbience(rm?.isOutdoor ? 'outdoor' : 'indoor');
  }, [portalMode, screen, save?.weatherSeason, save?.currentRoomId, save?.muted]);

  // Daily Login Streak Bonus (+30 XP, +15 Cr, +1 Hint once per calendar day)
  const streakCheckedRef = useRef(false);
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save || streakCheckedRef.current) return;
    streakCheckedRef.current = true;
    const now = new Date();
    const todayKey = now.toISOString().slice(0, 10);
    if (save.lastLoginDate === todayKey) return;
    const yest = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
    const nextStreak = save.lastLoginDate === yest ? (save.loginStreak || 0) + 1 : 1;
    updateSave((p) => {
      const nextXp = p.xp + 30;
      return {
        ...p,
        lastLoginDate: todayKey,
        loginStreak: nextStreak,
        xp: nextXp,
        level: computeLevelFromXp(nextXp),
        credits: p.credits + 15,
        hintTokens: (p.hintTokens ?? 3) + 1,
      };
    });
    sfx.goalComplete();
    showToast(`Daily Login Streak Day ${nextStreak}! (+30 XP · +15 Cr · +1 Hint)`);
  }, [portalMode, screen, save, updateSave, showToast]);

  // Calm room entry: stop any active speech when leaving a room or muting (voice lectures play ON-DEMAND via the Listen button only!)
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save || save.muted) {
      stopLectureSpeech();
      lastRoomIdForAudioRef.current = '';
      roomLectureAutoPlayedKeyRef.current = '';
      return;
    }
    const prevRoom = lastRoomIdForAudioRef.current;
    const curRoom = save.currentRoomId;
    lastRoomIdForAudioRef.current = curRoom;

    if (prevRoom && prevRoom !== curRoom) {
      stopLectureSpeech();
      roomLectureAutoPlayedKeyRef.current = '';
    }
  }, [portalMode, screen, save?.currentRoomId, save?.muted]);

  // Sync sim coordinates when entering PLAYING
  const syncSimToSave = useCallback((target: PlayerSave) => {
    simRef.current.x = target.x;
    simRef.current.y = target.y;
    simRef.current.camX = target.x;
    simRef.current.camY = target.y;
    simRef.current.roomId = target.currentRoomId;
    tapTargetRef.current = null;
  }, []);

  const handleContinue = () => {
    if (!save) return;
    if (!isAuthorizedStudentId(save.rollNumber)) {
      showToast('শুধুমাত্র অনুমোদিত কলেজের শিক্ষার্থীরা খেলতে পারবে। অনুগ্রহ করে লগ-ইন করো।');
      setScreen('TITLE');
      return;
    }
    sfx.click();
    syncSimToSave(save);
    if (save.bellPhase === 'class_active' && classBellStartedAtRef.current === 0) {
      classBellStartedAtRef.current = Date.now();
      setClassElapsedSec(0);
    }
    setScreen('PLAYING');
    if (!save.introSeen) {
      setModal({ type: 'intro' });
    }
  };

  const handleFrontPageLogin = (student: AuthorizedStudentRecord) => {
    if (save && save.rollNumber === student.id) {
      sfx.click();
      syncSimToSave(save);
      if (save.bellPhase === 'class_active' && classBellStartedAtRef.current === 0) {
        classBellStartedAtRef.current = Date.now();
        setClassElapsedSec(0);
      }
      setPendingVerifiedStudent(null);
      setScreen('PLAYING');
      if (!save.introSeen) {
        setModal({ type: 'intro' });
      }
      return;
    }
    sfx.click();
    setPendingVerifiedStudent(student);
    setScreen('CHARACTER_SELECT');
  };

  const handleStartNewConfirm = (
    name: string,
    collegeId: string,
    gender: Gender,
    avatarId: string,
    session: string,
    semester: Semester,
    section: string
  ) => {
    sfx.questComplete();
    const fresh = createNewSave(name, collegeId, gender, prefLang, avatarId, session, semester, section);
    persistSave(fresh);
    setSave(fresh);
    syncSimToSave(fresh);
    setPendingVerifiedStudent(null);
    setBreakGameSec(BREAK_GAME_SECONDS);
    classBellStartedAtRef.current = 0;
    setClassElapsedSec(0);
    lateCheckedForPeriodRef.current = false;
    onTimeAwardedForPeriodRef.current = false;
    setModal({ type: 'intro' });
    autoTalkBlockedRef.current.clear();
    setScreen('PLAYING');
    showToast(
      `স্বাগতম ${name}! পরের ক্লাস শুরু হতে ২ মিনিট বাকি — নিচের "যাও →" বাটনে ট্যাপ করে সহজেই শুরু করো!`
    );
  };

  const toggleWeatherSeason = () => {
    const cur = saveRef.current;
    if (!cur) return;
    const nextSeason = (cur.weatherSeason || 'sunny') === 'monsoon' ? 'sunny' : 'monsoon';
    sfx.monsoonToggle();
    updateSave((p) => ({ ...p, weatherSeason: nextSeason }));
    if (nextSeason === 'monsoon') {
      showToast('বর্ষাকাল শুরু! পূর্ব দিকের গেট দিয়ে গ্রামে গিয়ে ডেঙ্গু ও ম্যালেরিয়া সচেতনতায় সাহায্য করো।');
    } else {
      showToast('রৌদ্রোজ্জ্বল আবহাওয়া ফিরে এসেছে! ক্যাম্পাসের ক্লাসে মনোযোগ দাও।');
    }
  };

  const toggleLanguage = () => {
    sfx.click();
    if (save) {
      updateSave((p) => ({ ...p, language: p.language === 'bn' ? 'en' : 'bn' }));
    } else {
      setPrefLang((l) => (l === 'bn' ? 'en' : 'bn'));
    }
  };

  const toggleMute = () => {
    if (!save) return;
    const nextMuted = !save.muted;
    setAudioPreferences({
      muted: nextMuted,
      sfxEnabled: save.sfxEnabled ?? true,
      voiceEnabled: save.voiceEnabled ?? true,
    });
    updateSave((p) => ({ ...p, muted: nextMuted }));
  };

  const handleSaveAndLogout = () => {
    if (save) {
      persistSave(save);
      if (isOnlineVerified()) {
        const roomKey = getOnlineRoomKey(save.session, (save.currentSemester || 1) as Semester);
        void removePresence(roomKey);
      }
    }
    stopLectureSpeech();
    stopVandeMataram();
    setMicLive(false);
    setModal({ type: 'none' });
    setScreen('TITLE');
    showToast('তোমার অগ্রগতি সেভ করে লগ-আউট করা হয়েছে।');
  };

  // Trigger interaction with an NPC & gently deepen their Campus Bond
  const addNpcBond = useCallback(
    (npcId: string, delta: number, wx?: number, wy?: number) => {
      const snap = saveRef.current;
      const before = Math.max(0, Math.min(100, snap?.npcBonds?.[npcId] || 0));
      const after = Math.min(100, before + delta);
      const crossedTrusted = before < 45 && after >= 45;
      const crossedClose = before < 75 && after >= 75;
      const bonusXp = (crossedTrusted ? 25 : 0) + (crossedClose ? 40 : 0);

      updateSave((prev) => {
        const curMap = prev.npcBonds || {};
        const prevScore = Math.max(0, Math.min(100, curMap[npcId] || 0));
        const nextScore = Math.min(100, prevScore + delta);
        const xpGain =
          (prevScore < 45 && nextScore >= 45 ? 25 : 0) +
          (prevScore < 75 && nextScore >= 75 ? 40 : 0);
        const nextXp = prev.xp + xpGain;
        return {
          ...prev,
          xp: nextXp,
          level: xpGain > 0 ? computeLevelFromXp(nextXp) : prev.level,
          npcBonds: { ...curMap, [npcId]: nextScore },
        };
      });
      if (wx !== undefined && wy !== undefined) {
        spawnFloatingText(`♥ +${delta}`, '#FDA4AF', wx, wy - 72);
      }
      if (crossedClose) {
        sfx.questComplete();
        showToast('প্রিয় সম্পর্ক তৈরি হয়েছে! (+40 XP)');
      } else if (crossedTrusted) {
        sfx.correct();
        showToast('আস্থাভাজন বন্ধুত্ব তৈরি হয়েছে! (+25 XP)');
      } else if (bonusXp === 0) {
        // subtle heart feedback already shown
      }
    },
    [updateSave, spawnFloatingText]
  );

  const interactWithNpc = useCallback(
    (npc: NpcDef) => {
      const currentSave = saveRef.current;
      if (!currentSave) return;
      sfx.talk();
      tapTargetRef.current = null;
      addNpcBond(
        npc.id,
        npc.stationAction === 'security_check' || npc.stationAction === 'canteen_chai' ? 10 : 8,
        npc.x,
        npc.y
      );

      // Priority 0: Principal Dr. Goutam Das Remedial Class when exam < 40%
      if (currentSave.bellPhase === 'remedial_required' && npc.id === 'principal_sen') {
        const sem = (currentSave.currentSemester || 1) as Semester;
        const attempt = currentSave.examAttemptBySem?.[sem] || 0;
        setModal({ type: 'remedial', semester: sem, attemptIndex: attempt });
        return;
      }

      // Priority 0.5: Active Classroom Period inside Room 101 (rotating faculty!)
      if (currentSave.bellPhase === 'class_active' && npc.id === 'prof_aparna' && simRef.current.roomId === 'room101') {
        const sem = (currentSave.currentSemester || 1) as Semester;
        const nextClassNum = (currentSave.classesDoneInSem || 0) + 1;
        const teacherId = currentSave.currentClassTeacherId || CLASS_FACULTY_POOL[0].id;
        setModal({
          type: 'class_session',
          semester: sem,
          classNumber: nextClassNum,
          teacherId,
          questionIds: getClassQuestions(sem, nextClassNum),
        });
        return;
      }

      // Priority 0.8: Semester Exam Hall (40% pass, fresh rotated questions after remedial!)
      if (currentSave.bellPhase === 'exam_ready' && npc.id === 'exam_controller') {
        const sem = (currentSave.currentSemester || 1) as Semester;
        const attempt = currentSave.examAttemptBySem?.[sem] || 0;
        setModal({
          type: 'quiz',
          isSemesterCycleExam: true,
          isExam: true,
          semester: sem,
          title: {
            bn: `সেমিস্টার ${sem} পরীক্ষা (সেট ${attempt + 1})`,
            en: `Semester ${sem} Exam (Set ${attempt + 1})`,
          },
          questionIds: getRotatedExamQuestions(sem, attempt, 6),
        });
        return;
      }

      const aq = activeQuestRef.current;

      // Sync quest dialogue speaker names, roles, portraits & salutations to the LIVE rotated NPC
      const syncQuestDialogue = (lines: DialogueLine[]) => {
        const liveGender = getNpcVoiceGender(npc.name.en);
        return lines.map((line) => {
          if (line.speakerId === npc.id || (line.speakerId !== 'player' && line.side === 'right')) {
            return {
              ...line,
              speakerName: npc.name,
              speakerRole: npc.role,
              portrait: npc.portrait,
            };
          }
          if (line.speakerId === 'player') {
            const enFixed =
              liveGender === 'female'
                ? line.text.en.replace(/\bSir\b/g, 'Ma’am')
                : line.text.en.replace(/\bMa[’']am\b/g, 'Sir');
            const bnFixed =
              liveGender === 'female'
                ? line.text.bn.replace(/স্যার/g, 'ম্যাডাম')
                : line.text.bn.replace(/ম্যাডাম/g, 'স্যার');
            return {
              ...line,
              text: { bn: bnFixed, en: enFixed },
            };
          }
          return line;
        });
      };

      // Priority 1: Active Story Quest assigned to this NPC in their room
      if (aq && aq.npcId === npc.id && (aq.roomId === npc.roomId || (npc.id === 'prof_aparna' && simRef.current.roomId === aq.roomId))) {
        setModal({
          type: 'dialogue',
          questId: aq.id,
          npcId: npc.id,
          lines: syncQuestDialogue(aq.dialogue),
          onFinishAction: aq.miniGame ? 'start_minigame' : 'start_quiz',
        });
        return;
      }

      // Priority 2: Also allow interacting with the Room 101/102/Micro Studio teacher if active quest is hers/his
      if (aq && aq.npcId === 'prof_aparna' && npc.id === 'prof_aparna') {
        setModal({
          type: 'dialogue',
          questId: aq.id,
          npcId: npc.id,
          lines: syncQuestDialogue(aq.dialogue),
          onFinishAction: aq.miniGame ? 'start_minigame' : 'start_quiz',
        });
        return;
      }

      // Priority 3: Helpful Campus & Village Station Actions
      if (npc.stationAction === 'canteen_chai') {
        setModal({ type: 'canteen' });
        return;
      }
      if (npc.stationAction === 'sheets_desk') {
        setModal({ type: 'sheets' });
        return;
      }
      if (npc.stationAction === 'library_practice') {
        setModal({ type: 'notebook' });
        return;
      }
      if (npc.stationAction === 'village_dengue_camp') {
        setModal({ type: 'monsoon_village', speakerNpcId: npc.id });
        return;
      }
      if (npc.stationAction === 'security_check') {
        if (isAfterDismissal(gameMinutesRef.current)) {
          const msgBn = 'কলেজ ছুটি হয়ে গেছে! এখন সব ক্লাস বন্ধ। তাড়াতাড়ি হোস্টেলে যাও।';
          speakLecture(msgBn, 'security_kaku_dismiss', 'bn', 'male');
          showToast('Security Kaku: কলেজ ছুটি হয়ে গেছে! তাড়াতাড়ি হোস্টেলে যাও।');
          return;
        }
        const msgBn = uniformOn
          ? 'বেশ ভালো! তোমার কলেজ ড্রেস আর আইডেন্টিটি কার্ড যাচাই হয়ে গেছে। এখন ভেতরে ঢুকে ১০:৪০-এর প্রার্থনা ও ১১টার ক্লাসে যাও।'
          : 'আরে দাঁড়াও! তুমি এখনো কলেজ ড্রেস পরোনি। আমি ড্রেস ঠিক করে দিচ্ছি—আইডি কার্ড দেখিয়ে ভেতরে যাও!';
        speakLecture(msgBn, 'security_kaku_check', 'bn', 'male');
        if (!uniformOn) {
          setUniformOn(true);
          try {
            localStorage.setItem('bed_uniform_on', '1');
          } catch {
            // ignore storage errors
          }
        }
        if (!idCheckedToday) {
          setIdCheckedToday(true);
          updateSave((p) => {
            const nextXp = p.xp + 10;
            return { ...p, xp: nextXp, level: computeLevelFromXp(nextXp) };
          });
          sfx.correct();
          showToast('ড্রেস ও আইডি কার্ড যাচাই সম্পন্ন ✓ (+10 XP)');
        } else {
          showToast('ড্রেস ও আইডি কার্ড ঠিক আছে ✓');
        }
        return;
      }

      // Fallback idle faculty wisdom
      const randomLine = npc.idleLines[Math.floor(Math.random() * npc.idleLines.length)];
      setModal({
        type: 'dialogue',
        npcId: npc.id,
        lines: [
          {
            speakerId: npc.id,
            speakerName: npc.name,
            speakerRole: npc.role,
            portrait: npc.portrait,
            text: randomLine,
            side: 'right',
          },
        ],
        onFinishAction: 'close',
      });
    },
    []
  );

  // Trigger keyboard interaction [E] / [Space] / [Enter]
  const handlePrimaryAction = useCallback(() => {
    if (modalRef.current.type !== 'none') return;
    if (nearestNpcId) {
      const npc = liveNpcsRef.current.find((n) => n.id === nearestNpcId);
      if (npc) {
        interactWithNpc(npc);
        return;
      }
    }
    if (nearestPeerId) {
      sfx.talk();
      setModal({ type: 'classmate_chat', peerId: nearestPeerId });
    }
  }, [nearestNpcId, nearestPeerId, interactWithNpc]);

  // Keyboard Listeners (respects text inputs & supports Escape to close overlays)
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const onDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        Boolean(target?.isContentEditable);

      const k = e.key.toLowerCase();
      if (k === 'escape') {
        setMenuOpen(false);
        setDayJourneyOpen(false);
        setScenarioOpen(false);
        setTeacherGamesOpen(false);
        setBondsOpen(false);
        setMemoryAlbumOpen(false);
        setIdCardOpen(false);
        setBlackboardOpen(false);
        setNoticeBoardOpen(false);
        setConvocationOpen(false);
        setSportsOpen(false);
        setAlpanaOpen(false);
        setPaperSetterOpen(false);
        setReportCardOpen(false);
        setHostelDecorOpen(false);
        return;
      }
      if (isTyping) return;

      const overlayOpen =
        menuOpen ||
        dayJourneyOpen ||
        scenarioOpen ||
        teacherGamesOpen ||
        bondsOpen ||
        memoryAlbumOpen ||
        idCardOpen ||
        blackboardOpen ||
        noticeBoardOpen ||
        convocationOpen ||
        sportsOpen ||
        alpanaOpen ||
        paperSetterOpen ||
        reportCardOpen ||
        hostelDecorOpen;
      if (overlayOpen) return;

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
      }
      keysRef.current.add(k);
      if ((k === 'e' || k === 'enter' || k === ' ') && modalRef.current.type === 'none') {
        handlePrimaryAction();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      keysRef.current.clear();
    };
  }, [
    screen,
    handlePrimaryAction,
    menuOpen,
    dayJourneyOpen,
    scenarioOpen,
    teacherGamesOpen,
    bondsOpen,
    memoryAlbumOpen,
    idCardOpen,
    blackboardOpen,
    noticeBoardOpen,
    convocationOpen,
    sportsOpen,
    alpanaOpen,
    paperSetterOpen,
    reportCardOpen,
    hostelDecorOpen,
  ]);

  // Main 60fps Canvas Simulation & Render Loop
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed += dt;

      const gfx = saveRef.current?.graphicsQuality || 'high';
      const dprCap = gfx === 'low' ? 1 : gfx === 'medium' ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const rect = canvas.getBoundingClientRect();
      const vw = Math.max(300, rect.width);
      const vh = Math.max(300, rect.height);
      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Cozy RPG camera zoom so characters, teachers & doorways feel crisp and clearly readable
      const targetZoom = vw < 430 ? 0.88 : vw < 640 ? 0.94 : vw < 820 ? 1.0 : vw < 1100 ? 1.04 : 1.12;
      const sim = simRef.current;
      sim.zoom += (targetZoom - sim.zoom) * 0.15;

      const curSave = saveRef.current;
      const isPaused = modalRef.current.type !== 'none';

      // Advance 24-hour compressed day cycle (24 real minutes = 24 game hours)
      if (!isPaused && curSave) {
        gameMinutesRef.current = normalizeGameMinutes(
          gameMinutesRef.current + dt * GAME_MINUTES_PER_REAL_SECOND
        );
        const nowPhase = getDayPhase(gameMinutesRef.current);
        if (nowPhase !== prevDayPhaseRef.current) {
          prevDayPhaseRef.current = nowPhase;
          if (nowPhase === 'hostel_morning') {
            sfx.bell();
            setIdCheckedToday(false);
            setBreakfastDoneToday(false);
            setAssemblyDoneToday(false);
            setUniformOn(false);
            securityEscortRef.current.voiceCount = 0;
            showToast('সকাল ৬:৩০টা! হস্টেলের ঘণ্টা বেজেছে — ঘুম থেকে উঠে খাবার খেয়ে কলেজ ড্রেস পরো।');
          } else if (nowPhase === 'assembly') {
            sfx.bell();
            showToast('সকাল ১০:৪০টা! সবাই অ্যাসেম্বলি হলে যাও, সকালের প্রার্থনা শুরু হচ্ছে।');
          } else if (nowPhase === 'college_hours') {
            sfx.bell();
            showToast('সকাল ১১:০০টা! ক্লাস ও সব কলেজ অ্যাক্টিভিটি শুরু হলো।');
          } else if (nowPhase === 'dismissal') {
            sfx.bell();
            securityEscortRef.current.voiceCount = 0;
            securityEscortRef.current.lastWarnAt = 0;
            updateSave((p) => (p.bellPhase === 'class_active' ? { ...p, bellPhase: 'break' } : p));
            showToast('৪:৩০টা ছুটির ঘণ্টা! সব ক্লাস বন্ধ — Security Kaku তোমায় হস্টেলে যেতে বলছেন।');
            speakLecture(
              'কলেজ ছুটি হয়ে গেছে! সব ক্লাস বন্ধ হয়ে গেছে। সবাই বাড়ি চলে যাচ্ছে, তুমি তাড়াতাড়ি হোস্টেলে যাও।',
              'dismissal_bell',
              'bn',
              'male'
            );
          }
        }
        const nowOnCampus = areCollegeNpcsOnCampus(gameMinutesRef.current);
        if (nowOnCampus !== prevOnCampusRef.current) {
          prevOnCampusRef.current = nowOnCampus;
        }
        if (elapsed - lastClockUiPushRef.current > 0.5) {
          lastClockUiPushRef.current = elapsed;
          setClockMin(gameMinutesRef.current);
        }
        if (elapsed - lastClockPersistRef.current > 15) {
          lastClockPersistRef.current = elapsed;
          const m = Math.round(gameMinutesRef.current);
          updateSave((p) => ({ ...p, gameMinutes: m }));
        }
      }

      // Movement input vector
      let ix = 0;
      let iy = 0;
      if (!isPaused) {
        const keys = keysRef.current;
        if (keys.has('w') || keys.has('arrowup')) iy -= 1;
        if (keys.has('s') || keys.has('arrowdown')) iy += 1;
        if (keys.has('a') || keys.has('arrowleft')) ix -= 1;
        if (keys.has('d') || keys.has('arrowright')) ix += 1;

        // Virtual joystick override
        if (Math.hypot(joyVecRef.current.dx, joyVecRef.current.dy) > 0.05) {
          ix = joyVecRef.current.dx;
          iy = joyVecRef.current.dy;
          tapTargetRef.current = null;
        } else if (Math.hypot(ix, iy) > 0.1) {
          tapTargetRef.current = null;
        } else if (tapTargetRef.current) {
          const dx = tapTargetRef.current.x - sim.x;
          const dy = tapTargetRef.current.y - sim.y;
          const dist = Math.hypot(dx, dy);
          if (dist < (tapTargetRef.current.npcId ? 68 : 16)) {
            const clickedNpcId = tapTargetRef.current.npcId;
            tapTargetRef.current = null;
            if (clickedNpcId) {
              const targetNpc = liveNpcsRef.current.find((n) => n.id === clickedNpcId);
              if (targetNpc) interactWithNpc(targetNpc);
            }
          } else {
            ix = dx / dist;
            iy = dy / dist;
          }
        }
      }

      const mag = Math.hypot(ix, iy);
      if (mag > 1) {
        ix /= mag;
        iy /= mag;
      }

      // Apply movement with clean axis-separated wall sliding (+ Shift sprint + Outdoor Bicycle/Toto speed!)
      const staminaBoost = curSave && curSave.stamina < 15 ? 0.78 : 1;
      const isSprinting =
        keysRef.current.has('shift') && Boolean(curSave && curSave.stamina >= 15);
      const userSpeedMult = Math.min(2, Math.max(0.5, curSave?.moveSpeed ?? 1));
      const curRoomDef = getRoomAt(sim.x, sim.y);
      const rideSpeedMult = curRoomDef.isOutdoor
        ? rideModeRef.current === 'toto'
          ? 1.65
          : rideModeRef.current === 'bicycle'
            ? 1.45
            : 1
        : 1;
      const moveSpeed =
        PLAYER_SPEED * staminaBoost * userSpeedMult * rideSpeedMult * (isSprinting ? 1.38 : 1);
      sim.vx = ix * moveSpeed;
      sim.vy = iy * moveSpeed;

      if (mag > 0.05) {
        const nextX = sim.x + sim.vx * dt;
        const nextY = sim.y + sim.vy * dt;
        if (isWalkable(nextX, sim.y, 15)) {
          sim.x = Math.max(96, Math.min(WORLD_WIDTH - 96, nextX));
        }
        if (isWalkable(sim.x, nextY, 15)) {
          const prevY = sim.y;
          const clampedY = Math.max(92, Math.min(WORLD_HEIGHT - 92, nextY));
          // Gentle physical gate check by Security Kaku when entering campus without uniform/ID
          const tryingGateNorth =
            prevY >= 1035 &&
            clampedY < 1035 &&
            sim.x > 1060 &&
            sim.x < 1430 &&
            isCollegeOpen(gameMinutesRef.current) &&
            (!uniformOnRef.current || !idCheckedTodayRef.current);
          if (tryingGateNorth) {
            sim.y = 1038;
            const nowMs = Date.now();
            if (nowMs - lastGateBlockToastRef.current > 4500) {
              lastGateBlockToastRef.current = nowMs;
              const missingMsg = !uniformOnRef.current
                ? 'Security Kaku: দাঁড়াও! আগে হোস্টেল থেকে কলেজ ড্রেস পরে এসো।'
                : 'Security Kaku: দাঁড়াও! আগে গেটে আইডি কার্ড চেক করাও।';
              showToast(missingMsg);
            }
          } else {
            sim.y = clampedY;
          }
        }

        // Facing direction
        if (Math.abs(ix) > Math.abs(iy)) {
          sim.facing = ix > 0 ? 'right' : 'left';
        } else {
          sim.facing = iy > 0 ? 'down' : 'up';
        }
        sim.walkPhase += dt * 11.5;

        stepSoundTimerRef.current -= dt;
        if (stepSoundTimerRef.current <= 0) {
          const surf =
            sim.roomId === 'balughata_road'
              ? 'road'
              : sim.roomId === 'courtyard' || sim.roomId === 'sports_ground' || sim.roomId === 'village'
                ? 'grass'
                : 'tile';
          sfx.footstepSurface(surf);
          stepSoundTimerRef.current = isSprinting ? 0.21 : 0.29;
        }

        dustTimerRef.current -= dt;
        if (dustTimerRef.current <= 0) {
          dustPuffsRef.current.push({
            x: sim.x + (Math.random() - 0.5) * 10,
            y: sim.y + 4,
            r: 4 + Math.random() * 2.5,
            life: 0.72,
          });
          if (dustPuffsRef.current.length > 26) {
            dustPuffsRef.current.shift();
          }
          dustTimerRef.current = 0.14;
        }
      }

      // Detect room changes, track visited rooms & check Late-to-Class entry!
      const room = getRoomAt(sim.x, sim.y);
      if (room.id !== sim.roomId) {
        const prevRoom = sim.roomId;
        sim.roomId = room.id;
        if (!room.id.includes('corridor')) {
          sfx.roomEnter();
        }
        updateSave((p) => {
          const dg = ensureDailyGoals(p);
          const visited = dg.roomsVisited.includes(room.id)
            ? dg.roomsVisited
            : [...dg.roomsVisited, room.id];
          return {
            ...p,
            x: Math.round(sim.x),
            y: Math.round(sim.y),
            currentRoomId: room.id,
            dailyGoals: { ...dg, roomsVisited: visited },
          };
        });
        // Entering Room 101 during an active scheduled class -> On-Time bonus vs Late questioning!
        if (
          room.id === 'room101' &&
          prevRoom !== 'room101' &&
          curSave?.bellPhase === 'class_active' &&
          modalRef.current.type === 'none'
        ) {
          const elapsedSec =
            classBellStartedAtRef.current > 0
              ? Math.floor((Date.now() - classBellStartedAtRef.current) / 1000)
              : 0;
          if (elapsedSec > CLASS_ON_TIME_WINDOW_SEC && !lateCheckedForPeriodRef.current) {
            lateCheckedForPeriodRef.current = true;
            sfx.lateWarning();
            const sem = (curSave.currentSemester || 1) as Semester;
            const teacherId = curSave.currentClassTeacherId || CLASS_FACULTY_POOL[0].id;
            setModal({
              type: 'late_entry',
              teacherId,
              lateSeconds: elapsedSec,
              semester: sem,
            });
          } else if (elapsedSec <= CLASS_ON_TIME_WINDOW_SEC && !onTimeAwardedForPeriodRef.current) {
            onTimeAwardedForPeriodRef.current = true;
            sfx.correct();
            updateSave((p) => {
              const nextXp = p.xp + 15;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                onTimeCount: (p.onTimeCount || 0) + 1,
              };
            });
            spawnFloatingText('+15 XP · On Time', '#86EFAC');
            showToast('সময়মতো ক্লাসে এসেছ! (+15 Punctuality XP)');
          }
        }
      }

      // Smooth camera tracking with safe top/bottom HUD offsets so top rooms NEVER hide under the mobile header!
      const halfViewW = vw / (2 * sim.zoom);
      const halfViewH = vh / (2 * sim.zoom);
      const topHudWorld = (vw < 768 ? 116 : 96) / sim.zoom;
      const bottomHudWorld = (vw < 768 ? 108 : 36) / sim.zoom;
      const verticalShift = (topHudWorld - bottomHudWorld) * 0.5;
      const minCamY = halfViewH - topHudWorld;
      const maxCamY = WORLD_HEIGHT - halfViewH + bottomHudWorld;
      const desiredCamX =
        WORLD_WIDTH < halfViewW * 2
          ? WORLD_WIDTH / 2
          : Math.max(halfViewW, Math.min(WORLD_WIDTH - halfViewW, sim.x));
      const desiredCamY =
        minCamY >= maxCamY
          ? WORLD_HEIGHT / 2
          : Math.max(minCamY, Math.min(maxCamY, sim.y - verticalShift));
      sim.camX += (desiredCamX - sim.camX) * Math.min(1, dt * 8);
      sim.camY += (desiredCamY - sim.camY) * Math.min(1, dt * 8);

      // Update ambient particles
      for (const pt of particlesRef.current) {
        pt.x += (pt.vx + Math.sin(elapsed + pt.phase) * 6) * dt;
        pt.y += pt.vy * dt;
        if (pt.x > 1900) pt.x = 620;
        if (pt.y > 1120) pt.y = 650;
      }

      // Living Peer Daily Routine:
      // 10:40–11:00 Assembly Hall • active class → Room 101 • 1:15–2:00 Lunch → Canteen/Courtyard • 3:30–4:30 → Sports/Library/Courtyard
      const isClassInSession = curSave?.bellPhase === 'class_active';
      const nowMin = gameMinutesRef.current;
      const inAssembly = isAssemblyTime(nowMin);
      const inLunchBreak = nowMin >= 13 * 60 + 15 && nowMin < 14 * 60;
      const inAfternoonActivity = nowMin >= 15 * 60 + 30 && nowMin < 16 * 60 + 30;
      const studentsPresent = areCollegeNpcsOnCampus(nowMin);
      const visiblePeers = studentsPresent ? roamingPeersRef.current : [];
      const canteenRoom = getRoomById('canteen');
      const sportsRoom = getRoomById('sports_ground');
      const libraryRoom = getRoomById('library');
      const courtyardRoom = getRoomById('courtyard');
      visiblePeers.forEach((peer, idx) => {
        const steerToward = (tx: number, ty: number, face: Direction = 'up') => {
          const dx = tx - peer.x;
          const dy = ty - peer.y;
          const dist = Math.hypot(dx, dy);
          peer.x += dx * Math.min(1, dt * 3.8);
          peer.y += dy * Math.min(1, dt * 3.8);
          if (dist > 8) {
            peer.facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
            peer.walkPhase += dt * 7.2;
          } else {
            peer.facing = face;
            peer.walkPhase = 0;
          }
        };

        if (inAssembly) {
          const col = idx % 5;
          const row = Math.floor(idx / 5) % 4;
          steerToward(940 + col * 80, 1920 + row * 48, 'up');
        } else if (isClassInSession) {
          steerToward(peer.seatX, peer.seatY, 'up');
        } else if (inLunchBreak && canteenRoom && courtyardRoom) {
          if (idx % 2 === 0) {
            const col = Math.floor(idx / 2) % 3;
            const row = Math.floor(idx / 6) % 2;
            steerToward(canteenRoom.x + 160 + col * 140, canteenRoom.y + 180 + row * 80, 'down');
          } else {
            const col = Math.floor(idx / 2) % 4;
            steerToward(courtyardRoom.x + 360 + col * 140, courtyardRoom.y + 240 + (idx % 3) * 45, 'right');
          }
        } else if (inAfternoonActivity && sportsRoom && libraryRoom && courtyardRoom) {
          const group = idx % 3;
          if (group === 0) {
            steerToward(sportsRoom.x + 180 + ((idx * 73) % 520), sportsRoom.y + 140 + ((idx * 41) % 160), 'right');
          } else if (group === 1) {
            steerToward(libraryRoom.x + 120 + ((idx * 57) % 280), libraryRoom.y + 180 + ((idx * 37) % 120), 'up');
          } else {
            steerToward(courtyardRoom.x + 260 + ((idx * 89) % 680), courtyardRoom.y + 180 + ((idx * 53) % 160), 'down');
          }
        } else {
          peer.y += (peer.roamY - peer.y) * Math.min(1, dt * 5);
          peer.x += peer.speed * peer.dir * dt;
          peer.walkPhase += dt * 7.5;
          if (peer.x >= peer.maxX) {
            peer.x = peer.maxX;
            peer.dir = -1;
            peer.facing = 'left';
          } else if (peer.x <= peer.minX) {
            peer.x = peer.minX;
            peer.dir = 1;
            peer.facing = 'right';
          }
        }
      });

      // Security Kaku follows the student after 4:30 PM until they leave the college campus!
      const sec = securityEscortRef.current;
      const shouldEscort =
        !isPaused &&
        isAfterDismissal(gameMinutesRef.current) &&
        isInsideCollegeCampus(sim.roomId);
      if (shouldEscort) {
        if (!sec.active) {
          sec.active = true;
          sec.x = sim.x + (sim.x > 1360 ? -90 : 90);
          sec.y = Math.min(WORLD_HEIGHT - 120, Math.max(120, sim.y + 42));
        }
        const dx = sim.x - sec.x;
        const dy = sim.y - sec.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 64) {
          const step = Math.min(dist - 58, 118 * dt);
          sec.x += (dx / dist) * step;
          sec.y += (dy / dist) * step;
          sec.facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
          sec.walkPhase += dt * 8;
        } else {
          sec.walkPhase = 0;
        }
        const nowMs = Date.now();
        if (nowMs - sec.lastWarnAt > 7000) {
          sec.lastWarnAt = nowMs;
          showToast('Security Kaku: কলেজ ছুটি হয়ে গেছে! তাড়াতাড়ি হোস্টেলে যাও।');
          if (sec.voiceCount < 2) {
            sec.voiceCount += 1;
            speakLecture('কলেজ ছুটি হয়ে গেছে! তাড়াতাড়ি হোস্টেলে যাও।', 'sec_escort_warn', 'bn', 'male');
          }
        }
      } else {
        sec.active = false;
        sec.x = 1360;
        sec.y = 1094;
        sec.facing = 'up';
        sec.walkPhase = 0;
      }

      // Decay footstep dust puffs
      for (let i = dustPuffsRef.current.length - 1; i >= 0; i--) {
        const d = dustPuffsRef.current[i];
        d.life -= dt * 1.45;
        d.r += dt * 9;
        if (d.life <= 0) dustPuffsRef.current.splice(i, 1);
      }

      // Decay floating XP/reward texts
      for (let i = floatingTextsRef.current.length - 1; i >= 0; i--) {
        const ft = floatingTextsRef.current[i];
        ft.y -= dt * 36;
        ft.life -= dt * 0.9;
        if (ft.life <= 0) floatingTextsRef.current.splice(i, 1);
      }

      // Update tap marker fade
      if (tapMarkerRef.current) {
        tapMarkerRef.current.life -= dt * 1.9;
        if (tapMarkerRef.current.life <= 0) tapMarkerRef.current = null;
      }

      // Check nearest NPC proximity & AUTO-TALK near their table!
      let foundNpc: NpcDef | null = null;
      let bestDist = INTERACT_DIST;
      for (const npc of liveNpcsRef.current) {
        const d = Math.hypot(npc.x - sim.x, npc.y - sim.y);
        if (d > LEAVE_RESET_DIST && autoTalkBlockedRef.current.has(npc.id)) {
          autoTalkBlockedRef.current.delete(npc.id);
        }
        if (d < bestDist) {
          bestDist = d;
          foundNpc = npc;
        }
      }
      const nextNearId = foundNpc?.id || null;
      if (nextNearId !== sim.lastNearestId) {
        sim.lastNearestId = nextNearId;
        setNearestNpcId(nextNearId);
      }

      // Check nearest roaming classmate for peer chat!
      let closestPeerId: string | null = null;
      let closestPeerDist = 74;
      for (const peer of visiblePeers) {
        const pd = Math.hypot(peer.x - sim.x, peer.y - sim.y);
        if (pd < closestPeerDist) {
          closestPeerDist = pd;
          closestPeerId = peer.id;
        }
      }
      if (closestPeerId !== lastNearestPeerIdRef.current) {
        lastNearestPeerIdRef.current = closestPeerId;
        setNearestPeerId(closestPeerId);
      }

      // National Flag Vande Mataram soft instrumental (or continuous when user explicitly toggles Calm Flute ON)
      const flagDist = Math.hypot(sim.x - 1489, sim.y - 743);
      const canPlayFlagMusic =
        !curSave?.muted &&
        modalRef.current.type === 'none' &&
        (ambientMusicOnRef.current || sim.roomId === 'courtyard');
      if (canPlayFlagMusic && (ambientMusicOnRef.current || flagDist < 128)) {
        startVandeMataram();
      } else if (!canPlayFlagMusic || (!ambientMusicOnRef.current && flagDist > 168)) {
        stopVandeMataram();
      }

      // Interactive 2D Corridor Zones: Washroom (+15 Energy), Rest Room (+25 Energy), Stairs prompt
      const onWashroom =
        sim.roomId === 'lower_corridor' &&
        sim.x >= 2225 &&
        sim.x <= 2343 &&
        sim.y >= 1134 &&
        sim.y <= 1232;
      const onRestroom =
        sim.roomId === 'lower_corridor' &&
        sim.x >= 2354 &&
        sim.x <= 2472 &&
        sim.y >= 1134 &&
        sim.y <= 1232;
      const onStairs =
        (sim.roomId === 'upper_corridor' &&
          ((sim.x >= 100 && sim.x <= 228 && sim.y >= 488 && sim.y <= 574) ||
            (sim.x >= 2342 && sim.x <= 2468 && sim.y >= 488 && sim.y <= 574))) ||
        (sim.roomId === 'lower_corridor' &&
          sim.x >= 100 &&
          sim.x <= 228 &&
          sim.y >= 1138 &&
          sim.y <= 1228);
      if (onStairs !== nearStairsRef.current) {
        nearStairsRef.current = onStairs;
        setNearStairs2D(onStairs);
      }

      const nowMs = Date.now();
      if (onWashroom && !isPaused && nowMs > (facilityCooldownRef.current.washroom || 0)) {
        facilityCooldownRef.current.washroom = nowMs + 12000;
        sfx.correct();
        updateSave((p) => ({
          ...p,
          stamina: Math.min(p.maxStamina, p.stamina + 15),
        }));
        spawnFloatingText('+15 Energy', '#7DD3FC');
        showToast('Washroom · ফ্রেশ হয়ে গেলে (+15 Energy)');
      } else if (onRestroom && !isPaused && nowMs > (facilityCooldownRef.current.restroom || 0)) {
        facilityCooldownRef.current.restroom = nowMs + 14000;
        sfx.correct();
        updateSave((p) => ({
          ...p,
          stamina: Math.min(p.maxStamina, p.stamina + 25),
        }));
        spawnFloatingText('+25 Energy', '#86EFAC');
        showToast('Rest Room · একটু বিশ্রাম নিলে (+25 Energy)');
      }

      // Throttled floating direction compass arrow (~6 times/sec)
      if (elapsed - lastCompassTickRef.current > 0.16) {
        lastCompassTickRef.current = elapsed;
        let targetRoom: RoomDef | undefined;
        let targetLabel = '';
        if (curSave?.bellPhase === 'class_active' && sim.roomId !== 'room101') {
          targetRoom = getRoomById('room101');
          targetLabel = 'Room 101';
        } else if ((curSave?.weatherSeason || 'sunny') === 'monsoon' && sim.roomId !== 'village') {
          targetRoom = getRoomById('village');
          targetLabel = 'Village';
        } else if (activeQuestRef.current && sim.roomId !== activeQuestRef.current.roomId) {
          targetRoom = getRoomById(activeQuestRef.current.roomId);
          targetLabel = targetRoom?.shortTag.en || '';
        }
        if (targetRoom) {
          const dx = targetRoom.spawnX - sim.x;
          const dy = targetRoom.spawnY - sim.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 140) {
            setCompassInfo({
              label: targetLabel,
              angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI + 90,
              distM: Math.round(dist / 24),
            });
          } else {
            setCompassInfo(null);
          }
        } else {
          setCompassInfo(null);
        }
      }

      // Automatic dialogue trigger when walking near an NPC's table (no E press needed!)
      if (
        foundNpc &&
        !isPaused &&
        Date.now() > autoTalkCooldownUntilRef.current &&
        !autoTalkBlockedRef.current.has(foundNpc.id)
      ) {
        autoTalkBlockedRef.current.add(foundNpc.id);
        autoTalkCooldownUntilRef.current = Date.now() + 900;
        interactWithNpc(foundNpc);
      }

      // Render Campus World with dynamic lighting tied to 24h/10m clock when set to 'auto'
      const effectiveTimeOfDay =
        !curSave?.timeOfDay || curSave.timeOfDay === 'auto'
          ? getAutoTimeOfDayFromClock(gameMinutesRef.current)
          : resolveTimeOfDay(
              curSave?.timeOfDay,
              activeQuestRef.current?.semester ?? (curSave && curSave.semExamsPassed.length === 4 ? 4 : 1)
            );

      const npcsForRender = securityEscortRef.current.active
        ? liveNpcsRef.current.map((npc) =>
            npc.id === 'security_kaku'
              ? {
                  ...npc,
                  roomId: sim.roomId,
                  x: securityEscortRef.current.x,
                  y: securityEscortRef.current.y,
                  facing: securityEscortRef.current.facing,
                }
              : npc
          )
        : liveNpcsRef.current;

      const speechBubbles: SpeechBubble[] = [];
      const secNpc = npcsForRender.find((n) => n.id === 'security_kaku');
      if (secNpc) {
        if (securityEscortRef.current.active) {
          speechBubbles.push({
            x: secNpc.x,
            y: secNpc.y,
            text: curSave?.language === 'en' ? 'Closed! Go to Hostel →' : 'ছুটি! হস্টেলে যাও →',
            tone: 'warn',
          });
        } else if (
          sim.roomId === 'courtyard' &&
          isCollegeOpen(gameMinutesRef.current) &&
          (!uniformOnRef.current || !idCheckedTodayRef.current)
        ) {
          speechBubbles.push({
            x: secNpc.x,
            y: secNpc.y,
            text: curSave?.language === 'en' ? 'Show Uniform & ID!' : 'ড্রেস ও আইডি দেখাও!',
            tone: 'info',
          });
        } else if (sim.roomId === 'courtyard' && isAssemblyTime(gameMinutesRef.current)) {
          speechBubbles.push({
            x: secNpc.x,
            y: secNpc.y,
            text: curSave?.language === 'en' ? '10:40 Assembly Prayer!' : '১০:৪০ প্রার্থনায় যাও!',
            tone: 'cheer',
          });
        }
      }
      // Show 1 subtle ambient speech bubble over the closest friendly NPC (keeps canvas clean!)
      if (speechBubbles.length === 0 && !securityEscortRef.current.active) {
        let bestNpc: NpcDef | null = null;
        let bestDist = 220;
        for (const n of npcsForRender) {
          if (n.id === 'security_kaku' || n.roomId !== sim.roomId) continue;
          const d = Math.hypot(n.x - sim.x, n.y - sim.y);
          if (d < bestDist && d > 58) {
            bestDist = d;
            bestNpc = n;
          }
        }
        if (bestNpc) {
          const line = getNpcAmbientBubble(bestNpc.id, (curSave?.language || 'bn') === 'bn');
          if (line) {
            speechBubbles.push({
              x: bestNpc.x,
              y: bestNpc.y,
              text: line,
              tone: 'info',
            });
          }
        }
      }

      renderCampusWorld(
        ctx,
        vw,
        vh,
        sim.camX,
        sim.camY,
        sim.zoom,
        {
          x: sim.x,
          y: sim.y,
          vx: sim.vx,
          vy: sim.vy,
          facing: sim.facing,
          walkPhase: sim.walkPhase,
          gender: curSave?.gender || 'male',
          avatarId: curSave?.avatarId,
          name: curSave?.playerName || '',
          currentRoomId: sim.roomId,
          wearingUniform: uniformOnRef.current,
          rideMode: rideModeRef.current,
          casualOutfitId: curSave?.casualOutfitId,
          hostelDecorIds: curSave?.hostelDecorIds,
        },
        npcsForRender,
        curSave?.language || 'bn',
        activeQuestRef.current,
        completedRoomsRef.current,
        foundNpc,
        tapMarkerRef.current,
        particlesRef.current,
        elapsed,
        effectiveTimeOfDay,
        visiblePeers,
        dustPuffsRef.current,
        floatingTextsRef.current,
        curSave?.weatherSeason || 'sunny',
        curSave?.graphicsQuality || 'high',
        speechBubbles,
        curSave?.festivalTheme || 'normal'
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [screen, updateSave, interactWithNpc]);

  // Tap-to-Walk / Tap-to-Talk directly on the canvas (awesome on mobile phones!)
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (modal.type !== 'none') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const sim = simRef.current;
    const wx = (sx - rect.width / 2) / sim.zoom + sim.camX;
    const wy = (sy - rect.height / 2) / sim.zoom + sim.camY;

    // Did user tap right on the Courtyard physical Notice Board?
    if (wx >= 950 && wx <= 1090 && wy >= 675 && wy <= 740) {
      sfx.click();
      setNoticeBoardOpen(true);
      return;
    }

    // Did user tap right on an NPC?
    for (const npc of liveNpcsRef.current) {
      if (Math.hypot(wx - npc.x, wy - (npc.y - 24)) < 46) {
        if (Math.hypot(sim.x - npc.x, sim.y - npc.y) < INTERACT_DIST + 16) {
          interactWithNpc(npc);
          return;
        }
        tapTargetRef.current = { x: npc.x, y: npc.y, npcId: npc.id };
        tapMarkerRef.current = { x: npc.x, y: npc.y, life: 1 };
        return;
      }
    }

    // Did user tap on a real-name student NPC? Show their greeting card!
    const activePeers = areCollegeNpcsOnCampus(gameMinutesRef.current) ? roamingPeersRef.current : [];
    for (const peer of activePeers) {
      if (Math.hypot(wx - peer.x, wy - (peer.y - 22)) < 44) {
        if (Math.hypot(sim.x - peer.x, sim.y - peer.y) < 115) {
          sfx.talk();
          setModal({
            type: 'student_greet',
            student: {
              rollNumber: peer.rollNumber,
              name: peer.name,
              session: peer.session,
              semester: peer.semester,
              section: peer.section,
            },
          });
          return;
        }
        tapTargetRef.current = { x: peer.x, y: peer.y };
        tapMarkerRef.current = { x: peer.x, y: peer.y, life: 1 };
        return;
      }
    }

    tapTargetRef.current = { x: wx, y: wy };
    tapMarkerRef.current = { x: wx, y: wy, life: 1 };
  };

  // Answer recording (updates streak, XP multiplier, badges, daily goal, accuracy)
  const handleAnswerQuestion = (q: QuestionDef, isCorrect: boolean) => {
    updateSave((prev) => {
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      const bestStreak = Math.max(prev.bestStreak, nextStreak);
      const mult = nextStreak >= 5 ? 2.5 : nextStreak >= 3 ? 2 : nextStreak >= 2 ? 1.5 : 1;
      const xpGain = isCorrect ? Math.round(25 * mult) : 5;
      const newXp = prev.xp + xpGain;
      const newLevel = computeLevelFromXp(newXp);
      const leveledUp = newLevel > prev.level;
      if (leveledUp) {
        sfx.levelUp();
        spawnFloatingText('LEVEL UP!', '#FDE047', simRef.current.x, simRef.current.y - 96);
      }
      spawnFloatingText(
        isCorrect ? `+${xpGain} XP` : '+5 XP',
        isCorrect ? '#86EFAC' : '#CBD5E1'
      );

      const badges = [...prev.unlockedBadgeIds];
      if (nextStreak >= 5 && !badges.includes('badge_streak_master')) {
        badges.push('badge_streak_master');
      }

      const dg = ensureDailyGoals(prev);
      const prevWeak = prev.weakQuestionIds || [];
      const nextWeak = isCorrect
        ? prevWeak.filter((id) => id !== q.id)
        : prevWeak.includes(q.id)
          ? prevWeak
          : [...prevWeak, q.id];

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        streak: nextStreak,
        bestStreak,
        confidence: Math.min(100, Math.max(20, prev.confidence + (isCorrect ? 3 : -2))),
        stamina: Math.max(10, prev.stamina - 3),
        credits: prev.credits + (isCorrect ? 8 : 0),
        unlockedBadgeIds: badges,
        weakQuestionIds: nextWeak,
        dailyGoals: {
          ...dg,
          questionsRight: dg.questionsRight + (isCorrect ? 1 : 0),
        },
        answeredQuestions: {
          ...prev.answeredQuestions,
          [q.id]: {
            correct: isCorrect,
            attempts: (prev.answeredQuestions[q.id]?.attempts || 0) + 1,
            lastSemester: q.semester,
          },
        },
      };
    });
  };

  // Quest Completion handler
  const completeQuest = (questId: string, score?: number, total?: number) => {
    const q = quests.find((item) => item.id === questId);
    if (!q || !save) return;

    const passed =
      !q.isSemesterExam || typeof score !== 'number' || typeof total !== 'number'
        ? true
        : score / Math.max(1, total) >= (q.minPassRatio ?? 0.5);

    if (!passed) {
      sfx.wrong();
      setModal({
        type: 'quest_complete',
        questTitle: q.title,
        xp: 40,
        credits: 20,
        score,
        total,
        isExam: true,
        examPassed: false,
      });
      updateSave((p) => ({
        ...p,
        xp: p.xp + 40,
        level: computeLevelFromXp(p.xp + 40),
        credits: p.credits + 20,
      }));
      return;
    }

    sfx.questComplete();
    const note = STUDY_NOTES.find((n) => n.id === q.unlockNoteId);
    const badge = q.unlockBadgeId ? BADGES.find((b) => b.id === q.unlockBadgeId) : undefined;

    updateSave((prev) => {
      const completedIds = prev.completedQuestIds.includes(q.id)
        ? prev.completedQuestIds
        : [...prev.completedQuestIds, q.id];
      const nextQuest = quests.find((item) => !completedIds.includes(item.id)) || null;
      const unlockedNotes = prev.unlockedNoteIds.includes(q.unlockNoteId)
        ? prev.unlockedNoteIds
        : [...prev.unlockedNoteIds, q.unlockNoteId];
      const unlockedBadges =
        q.unlockBadgeId && !prev.unlockedBadgeIds.includes(q.unlockBadgeId)
          ? [...prev.unlockedBadgeIds, q.unlockBadgeId]
          : prev.unlockedBadgeIds;
      const passedExams: Semester[] =
        q.isSemesterExam && !prev.semExamsPassed.includes(q.semester)
          ? [...prev.semExamsPassed, q.semester]
          : prev.semExamsPassed;
      const miniCleared =
        q.miniGame && !prev.miniGamesCleared.includes(q.miniGame)
          ? [...prev.miniGamesCleared, q.miniGame]
          : prev.miniGamesCleared;

      const newXp = prev.xp + q.xpReward;
      return {
        ...prev,
        xp: newXp,
        level: computeLevelFromXp(newXp),
        credits: prev.credits + q.creditReward,
        completedQuestIds: completedIds,
        activeQuestId: nextQuest?.id || null,
        unlockedNoteIds: unlockedNotes,
        unlockedBadgeIds: unlockedBadges,
        semExamsPassed: passedExams,
        miniGamesCleared: miniCleared,
        stamina: Math.max(15, prev.stamina - 6),
      };
    });

    spawnFloatingText(`+${q.xpReward} XP`, '#FDE68A');

    setModal({
      type: 'quest_complete',
      questTitle: q.title,
      xp: q.xpReward,
      credits: q.creditReward,
      score,
      total,
      badge,
      note,
      isExam: q.isSemesterExam,
      examPassed: true,
    });
  };

  const handleJumpToRoom = (room: RoomDef) => {
    sfx.roomEnter();
    simRef.current.x = room.spawnX;
    simRef.current.y = room.spawnY;
    simRef.current.roomId = room.id;
    tapTargetRef.current = null;
    updateSave((p) => {
      const dg = ensureDailyGoals(p);
      const visited = dg.roomsVisited.includes(room.id)
        ? dg.roomsVisited
        : [...dg.roomsVisited, room.id];
      return {
        ...p,
        x: room.spawnX,
        y: room.spawnY,
        currentRoomId: room.id,
        dailyGoals: { ...dg, roomsVisited: visited },
      };
    });
    setModal({ type: 'none' });
    showToast(room.name[activeLang]);
  };

  const handleResetGame = () => {
    clearSave();
    setSave(null);
    setModal({ type: 'none' });
    setBreakGameSec(BREAK_GAME_SECONDS);
    setScreen('TITLE');
  };

  // Ring the College Class Bell -> Assign a DIFFERENT real teacher & gather all classmates inside Room 101!
  const triggerClassBell = useCallback(() => {
    const cur = saveRef.current;
    if (!cur) return;
    if (!isClassHours(gameMinutesRef.current)) {
      const msg = isAfterDismissal(gameMinutesRef.current)
        ? 'কলেজ ছুটি হয়ে গেছে (৪:৩০ PM)! এখন হোস্টেলে ফিরে গিয়ে বিশ্রাম নাও।'
        : isAssemblyTime(gameMinutesRef.current)
          ? 'এখন সকালের প্রার্থনার সময় (১০:৪০–১১:০০)! আগে অ্যাসেম্বলি হলে যাও।'
          : 'ক্লাস শুরু হবে সকাল ১১:০০ টায়! তার আগে হস্টেল ও আইডি চেক শেষ করো।';
      showToast(msg);
      return;
    }
    if (cur.bellPhase === 'exam_ready' || cur.bellPhase === 'remedial_required') return;
    if ((cur.classesDoneInSem || 0) >= activeClassesPerSem) return;
    sfx.bell();
    classBellStartedAtRef.current = Date.now();
    setClassElapsedSec(0);
    lateCheckedForPeriodRef.current = false;
    onTimeAwardedForPeriodRef.current = false;
    const used = cur.usedTeacherIdsInSem || [];
    const nextTeacher = pickNextClassTeacher(used, cur.classesDoneInSem || 0);
    updateSave((p) => ({
      ...p,
      bellPhase: 'class_active',
      currentClassTeacherId: nextTeacher.id,
    }));
    showToast(
      `ক্লাসের ঘণ্টা বেজেছে! ৬০ সেকেন্ডের মধ্যে রুম ১০১-এ যাও (${nextTeacher.name.bn}), নাহলে দেরি হবে!`
    );
  }, [updateSave, showToast, activeClassesPerSem]);

  // Real 2-minute session countdown between classes (ONLY during 11:00 AM – 4:30 PM college class hours!)
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save) return;
    if ((save.bellPhase || 'break') !== 'break') return;
    if ((save.classesDoneInSem || 0) >= activeClassesPerSem) return;

    const effectiveIntervalSec = Math.max(
      60,
      liveSettings.breakRealSeconds && liveSettings.breakRealSeconds >= 60
        ? liveSettings.breakRealSeconds
        : BREAK_REAL_SECONDS
    );
    const id = window.setInterval(() => {
      if (!isClassHours(gameMinutesRef.current)) return;
      setBreakGameSec((prev) => {
        const next = Math.max(0, prev - 1);
        if (next === 0) {
          window.setTimeout(() => triggerClassBell(), 0);
          return effectiveIntervalSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [portalMode, screen, save?.bellPhase, save?.classesDoneInSem, activeClassesPerSem, liveSettings.breakRealSeconds, triggerClassBell]);

  // Track active class On-Time (0..60s), Late (60..120s), and Missed (>120s) windows!
  useEffect(() => {
    if (portalMode !== 'student' || screen !== 'PLAYING' || !save) return;
    if (save.bellPhase !== 'class_active') return;
    if (classBellStartedAtRef.current === 0) {
      classBellStartedAtRef.current = Date.now();
    }
    const id = window.setInterval(() => {
      const elapsedSec = Math.max(0, Math.floor((Date.now() - classBellStartedAtRef.current) / 1000));
      setClassElapsedSec(elapsedSec);

      // If student is already in a class or late modal, pause auto-miss penalty
      if (modalRef.current.type === 'class_session' || modalRef.current.type === 'late_entry') {
        return;
      }

      if (elapsedSec >= CLASS_MISSED_WINDOW_SEC) {
        sfx.lateWarning();
        classBellStartedAtRef.current = 0;
        setClassElapsedSec(0);
        setBreakGameSec(BREAK_GAME_SECONDS);
        updateSave((p) => ({
          ...p,
          bellPhase: 'break',
          currentClassTeacherId: undefined,
          missedClassesCount: (p.missedClassesCount || 0) + 1,
          confidence: Math.max(20, p.confidence - 5),
        }));
        showToast(
          'সময়ে ক্লাসে যোগ না দেওয়ায় এটি Missed হিসেবে নথিভুক্ত হয়েছে! (-5 Confidence) পরের ক্লাস ২ মিনিট পর।'
        );
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [portalMode, screen, save?.bellPhase, updateSave, showToast]);

  const handleOpenActiveClass = () => {
    if (!save) return;
    const r101 = getRoomById('room101');
    if (r101) {
      simRef.current.x = r101.spawnX;
      simRef.current.y = r101.spawnY;
      simRef.current.roomId = r101.id;
    }
    const sem = (save.currentSemester || 1) as Semester;
    const nextClassNum = (save.classesDoneInSem || 0) + 1;
    const teacherId = save.currentClassTeacherId || CLASS_FACULTY_POOL[0].id;
    updateSave((p) => ({
      ...p,
      x: r101?.spawnX ?? p.x,
      y: r101?.spawnY ?? p.y,
      currentRoomId: 'room101',
    }));
    const elapsedSec =
      classBellStartedAtRef.current > 0
        ? Math.floor((Date.now() - classBellStartedAtRef.current) / 1000)
        : 0;
    if (elapsedSec > CLASS_ON_TIME_WINDOW_SEC && !lateCheckedForPeriodRef.current) {
      lateCheckedForPeriodRef.current = true;
      sfx.lateWarning();
      setModal({
        type: 'late_entry',
        teacherId,
        lateSeconds: elapsedSec,
        semester: sem,
      });
      return;
    }
    if (elapsedSec <= CLASS_ON_TIME_WINDOW_SEC && !onTimeAwardedForPeriodRef.current) {
      onTimeAwardedForPeriodRef.current = true;
      sfx.correct();
      updateSave((p) => {
        const nextXp = p.xp + 15;
        return {
          ...p,
          xp: nextXp,
          level: computeLevelFromXp(nextXp),
          onTimeCount: (p.onTimeCount || 0) + 1,
        };
      });
      spawnFloatingText('+15 XP · On Time', '#86EFAC');
      showToast('সময়মতো ক্লাসে এসেছ! (+15 Punctuality XP)');
    }
    setModal({
      type: 'class_session',
      semester: sem,
      classNumber: nextClassNum,
      teacherId,
      questionIds: getClassQuestions(sem, nextClassNum),
    });
  };

  const handleFinishClassPeriod = (correctCount: number, totalCount: number) => {
    if (!save) return;
    sfx.bell(); // Dismissal bell! Students rise and stroll outside again
    const sem = (save.currentSemester || 1) as Semester;
    const doneNow = (save.classesDoneInSem || 0) + 1;
    const teacherId = save.currentClassTeacherId || CLASS_FACULTY_POOL[0].id;
    const unlockedExam = doneNow >= activeClassesPerSem;
    const xpGain = 80 + correctCount * 20;

    updateSave((p) => {
      const nextXp = p.xp + xpGain;
      const used = p.usedTeacherIdsInSem || [];
      return {
        ...p,
        xp: nextXp,
        level: computeLevelFromXp(nextXp),
        credits: p.credits + 35,
        classesDoneInSem: doneNow,
        usedTeacherIdsInSem: used.includes(teacherId) ? used : [...used, teacherId],
        bellPhase: unlockedExam ? 'exam_ready' : 'break',
        currentClassTeacherId: undefined,
      };
    });
    classBellStartedAtRef.current = 0;
    setClassElapsedSec(0);
    lateCheckedForPeriodRef.current = false;
    onTimeAwardedForPeriodRef.current = false;
    setBreakGameSec(BREAK_GAME_SECONDS);
    spawnFloatingText(`+${xpGain} XP`, '#FDE68A');
    setModal({ type: 'none' });
    showToast(
      unlockedExam
        ? save.language === 'bn'
          ? `${activeClassesPerSem}টি ক্লাস সম্পন্ন! পরীক্ষা হলে সেমিস্টার ${sem} পরীক্ষা শুরু হয়েছে (পাস নম্বর ${liveSettings.passRatioPct}%)।`
          : `${activeClassesPerSem}/${activeClassesPerSem} classes done! Semester ${sem} Exam is ready (${liveSettings.passRatioPct}% pass mark)!`
        : save.language === 'bn'
          ? `ছুটির ঘণ্টা! ক্লাস ${doneNow}/${activeClassesPerSem} শেষ (${correctCount}/${totalCount})। ২ মিনিটের বিরতি শুরু!`
          : `Recess Bell! Period ${doneNow}/${activeClassesPerSem} done (${correctCount}/${totalCount}). 2-min break started!`
    );
  };

  const handleFinishSemesterCycleExam = (score: number, total: number, sem: Semester) => {
    const ratio = score / Math.max(1, total);
    const passed = ratio >= activePassRatio;
    if (!passed) {
      sfx.wrong();
      updateSave((p) => {
        const next: PlayerSave = {
          ...p,
          xp: p.xp + 30,
          level: computeLevelFromXp(p.xp + 30),
          bellPhase: 'remedial_required',
          semExamScores: { ...(p.semExamScores || {}), [sem]: { score, total } },
        };
        void syncStudentResultToCloud(next).catch(() => undefined);
        return next;
      });
      setModal({
        type: 'quest_complete',
        questTitle: {
          bn: `সেমিস্টার ${sem} পরীক্ষা (পুনরায় চেষ্টা)`,
          en: `Semester ${sem} Exam (Needs Remedial)`,
        },
        xp: 30,
        credits: 10,
        score,
        total,
        isExam: true,
        examPassed: false,
        needsRemedial: true,
      });
      return;
    }

    // Passed >= Admin passRatioPct! Promote to next semester!
    sfx.questComplete();
    const nextSem = (sem < 4 ? sem + 1 : 4) as Semester;
    const isGrad = sem === 4;
    updateSave((p) => {
      const nextXp = p.xp + (isGrad ? 500 : 320);
      const next: PlayerSave = {
        ...p,
        xp: nextXp,
        level: computeLevelFromXp(nextXp),
        credits: p.credits + (isGrad ? 250 : 120),
        semExamsPassed: p.semExamsPassed.includes(sem) ? p.semExamsPassed : [...p.semExamsPassed, sem],
        semExamScores: { ...(p.semExamScores || {}), [sem]: { score, total } },
        currentSemester: nextSem,
        classesDoneInSem: isGrad ? activeClassesPerSem : 0,
        usedTeacherIdsInSem: [],
        bellPhase: 'break',
        currentClassTeacherId: undefined,
      };
      void syncStudentResultToCloud(next).catch(() => undefined);
      return next;
    });
    setBreakGameSec(BREAK_GAME_SECONDS);
    spawnFloatingText(isGrad ? 'GRADUATED!' : `SEM ${nextSem}!`, '#86EFAC');
    setModal({
      type: 'quest_complete',
      questTitle: {
        bn: isGrad
          ? 'বি.এড. সম্পন্ন! অভিনন্দন!'
          : `সেমিস্টার ${sem} উত্তীর্ণ → সেমিস্টার ${nextSem}!`,
        en: isGrad
          ? 'B.Ed. Completed! Congratulations!'
          : `Semester ${sem} Passed → Promoted to Semester ${nextSem}!`,
      },
      xp: isGrad ? 500 : 320,
      credits: isGrad ? 250 : 120,
      score,
      total,
      isExam: true,
      examPassed: true,
    });
    if (nextSem === 3 && !isGrad) {
      showToast(
        save?.language === 'bn'
          ? 'সেমিস্টার ৩ শুরু! এখন সরকারি স্কুলে পাঠদান ও সহ-পাঠ্যক্রমিক কার্যক্রম খোলা!'
          : 'Semester 3 unlocked! Visit the Govt. School for teaching practice & activities!'
      );
    }
  };

  const handleCompleteActivity = (item: ActivityScenarioDef, kind: 'school' | 'outreach') => {
    sfx.questComplete();
    const key = kind === 'school' ? 'govtSchoolDoneIds' : 'outreachDoneIds';
    const currentExisting = save?.[key] || [];
    const firstTimeNow = !currentExisting.includes(item.id);
    const gainedLD = kind === 'school' && firstTimeNow;
    updateSave((p) => {
      const existing = p[key] || [];
      const firstTime = !existing.includes(item.id);
      const xpGain = firstTime ? item.xpReward : Math.round(item.xpReward * 0.25);
      const crGain = firstTime ? item.creditReward : 10;
      const hintGain = firstTime ? item.hintReward : 0;
      const nextXp = p.xp + xpGain;
      const prevLD = p.learningDesignsCount ?? (p.govtSchoolDoneIds || []).length * 12;
      return {
        ...p,
        xp: nextXp,
        level: computeLevelFromXp(nextXp),
        credits: p.credits + crGain,
        confidence: Math.min(100, p.confidence + 4),
        hintTokens: (p.hintTokens ?? 3) + hintGain,
        [key]: firstTime ? [...existing, item.id] : existing,
        learningDesignsCount: kind === 'school' && firstTime ? Math.min(60, prevLD + 12) : prevLD,
      };
    });
    spawnFloatingText(gainedLD ? `+${item.xpReward} XP · +12 LD` : `+${item.xpReward} XP`, '#6EE7B7');
    showToast(
      save?.language === 'bn'
        ? gainedLD
          ? `সম্পন্ন: ${item.title.bn} (+১২ লার্নিং ডিজাইন!)`
          : `সম্পন্ন: ${item.title.bn}`
        : gainedLD
          ? `Completed: ${item.title.en} (+12 Learning Designs!)`
          : `Completed: ${item.title.en}`
    );
  };

  // ---------------- PORTAL SEPARATION ----------------
  if (portalMode === 'admin') {
    return (
      <AdminPortal
        language={activeLang}
        onToggleLanguage={toggleLanguage}
        liveSettings={liveSettings}
        collegeLogoUrl={collegeLogoUrl}
        liveQuestionDocs={liveQuestionDocs}
        liveNotices={liveNotices}
        onBackToStudentPortal={() => {
          sfx.click();
          setPortalMode('student');
        }}
      />
    );
  }

  // Maintenance gate controlled live from Admin Portal
  if (liveSettings.maintenanceMode) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#141C24] text-[#FAF7F0] p-5">
        <div className="max-w-md w-full rounded-2xl bg-[#1D2A38] border border-[#D9A441]/60 p-6 space-y-4 text-center">
          <Megaphone className="w-9 h-9 text-[#FDE68A] mx-auto" />
          <h2 className="font-display text-xl font-bold">{liveSettings.collegeName}</h2>
          <p className="text-sm text-[#CBD5E1]">{liveSettings.maintenanceMessage}</p>
          <button
            type="button"
            onClick={() => setPortalMode('admin')}
            className="min-h-[42px] px-5 rounded-xl bg-[#D9A441] text-[#141C24] text-xs font-bold cursor-pointer"
          >
            {activeLang === 'bn' ? 'অ্যাডমিন পোর্টালে যান' : 'Open Admin Portal'}
          </button>
        </div>
      </div>
    );
  }

  // ---------------- STUDENT PORTAL SCREENS ----------------
  if (screen === 'TITLE') {
    return (
      <TitleScreen
        existingSave={save}
        collegeName={liveSettings.collegeName}
        collegeLogoUrl={collegeLogoUrl}
        onOpenAdmin={() => {
          sfx.click();
          setPortalMode('admin');
        }}
        onContinue={handleContinue}
        onLoginSuccess={handleFrontPageLogin}
      />
    );
  }

  if (screen === 'CHARACTER_SELECT' || !save) {
    return (
      <CharacterSelect
        language={activeLang}
        initialVerifiedStudent={pendingVerifiedStudent}
        onBack={() => {
          setPendingVerifiedStudent(null);
          setScreen('TITLE');
        }}
        onConfirm={handleStartNewConfirm}
      />
    );
  }

  const currentRoom = getRoomById(save.currentRoomId) || getRoomAt(save.x, save.y);
  const nextXpGoal = xpForNextLevel(save.level);
  const activeQuestRoom = activeQuest ? getRoomById(activeQuest.roomId) : null;

  const sleepAtHostelBed = () => {
    const nextMins = HOSTEL_WAKE_MIN; // 06:30 AM Hostel wake-up bell!
    gameMinutesRef.current = nextMins;
    prevOnCampusRef.current = false;
    prevDayPhaseRef.current = 'hostel_morning';
    securityEscortRef.current.active = false;
    securityEscortRef.current.voiceCount = 0;
    setClockMin(nextMins);
    setIdCheckedToday(false);
    setBreakfastDoneToday(false);
    setAssemblyDoneToday(false);
    setUniformOn(false);
    try {
      localStorage.setItem('bed_uniform_on', '0');
    } catch {
      // ignore
    }
    updateSave((p) => {
      const nextXp = p.xp + 20;
      const nextLevel = computeLevelFromXp(nextXp);
      if (nextLevel > p.level) sfx.levelUp();
      return {
        ...p,
        xp: nextXp,
        level: nextLevel,
        stamina: p.maxStamina,
        bellPhase: 'break',
        gameMinutes: nextMins,
        hostelDoneIds: (p.hostelDoneIds || []).includes('sleep')
          ? p.hostelDoneIds
          : [...(p.hostelDoneIds || []), 'sleep'],
      };
    });
    sfx.bell();
    speakLecture(
      'সুপ্রভাত! সকাল সাড়ে ছয়টা বেজেছে, হস্টেলের ঘণ্টা বাজছে। এখন ঘুম থেকে উঠে হস্টেল ক্যান্টিনে সকালের খাবার খাও এবং কলেজ ড্রেস পরে কলেজে যাও।',
      'hostel_sleep',
      'bn',
      'female'
    );
    showToast('সকাল ৬:৩০টা · হস্টেল বেল বেজেছে! খাবার খেয়ে কলেজ ড্রেস পরো (+20 XP)');
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#1D2D22] select-none touch-none">
      {/* Live 3D Open-World Campus (Default!) or 2D Interior Floorplan */}
      {viewMode === '3d' ? (
        <World3DView
          playerName={save.playerName}
          playerRollNumber={save.rollNumber}
          gender={save.gender}
          semester={(save.currentSemester || 1) as Semester}
          clockMin={clockMin}
          paused={modal.type !== 'none'}
          muted={Boolean(save.muted)}
          uniformOn={uniformOn}
          joystickVec={joyState}
          studentNpcs={roamingPeersRef.current}
          onToggleUniform={() => {
            setUniformOn((prev) => {
              const next = !prev;
              try {
                localStorage.setItem('bed_uniform_on', next ? '1' : '0');
              } catch {
                // ignore storage errors
              }
              showToast(next ? 'কলেজ ড্রেস (Uniform) পরা হয়েছে ✓' : 'ক্যাজুয়াল ড্রেস চালু');
              return next;
            });
          }}
          onSecurityCheckSpeak={(textBn) => {
            sfx.talk();
            speakLecture(textBn, `sec_kaku_${Date.now()}`, 'bn', 'male');
            showToast(textBn);
          }}
          onOpenFacility={(kind) => {
            if (kind === 'washroom') {
              sfx.correct();
              updateSave((p) => ({
                ...p,
                stamina: Math.min(p.maxStamina, p.stamina + 15),
              }));
              speakLecture('ওয়াশরুম থেকে ফ্রেশ হয়ে এলে! তোমার এনার্জি কিছুটা বেড়েছে।', 'washroom_use', 'bn', 'female');
              showToast('Washroom · ফ্রেশ হয়ে গেলে (+15 Energy)');
            } else if (kind === 'restroom') {
              sfx.correct();
              updateSave((p) => ({
                ...p,
                stamina: Math.min(p.maxStamina, p.stamina + 25),
              }));
              speakLecture('বিশ্রাম কক্ষে একটু জিরিয়ে নিলে! এখন আবার মন দিয়ে ক্লাস করতে পারবে।', 'restroom_use', 'bn', 'female');
              showToast('Rest Room · একটু বিশ্রাম নিলে (+25 Energy)');
            } else {
              sfx.talk();
              speakLecture('সিঁড়ি দিয়ে প্রথম বা দ্বিতীয় তলার ক্লাসরুম, লাইব্রেরি বা আইসিটি ল্যাবে যেতে পারো।', 'stairs_info', 'bn', 'female');
              setModal({ type: 'map' });
            }
          }}
          onTriggerFlagMusic={(near) => {
            if (near) startVandeMataram();
            else stopVandeMataram();
          }}
          onSleepAtBed={sleepAtHostelBed}
          onOpenHostel={() => setModal({ type: 'hostel' })}
          onOpenCanteen={() => {
            sfx.talk();
            setModal({ type: 'canteen' });
          }}
          onOpenRoomMenu={(roomId) => {
            const alias: Record<string, string> = {
              principal_office: 'principal',
              multipurpose_hall: 'auditorium',
              art_music: 'music_studio',
            };
            const room = getRoomById(alias[roomId] || roomId);
            if (room) {
              setViewMode('2d');
              handleJumpToRoom(room);
            }
          }}
          onOpenVillage={(v) => {
            sfx.talk();
            speakLecture(v.greetingBn, `village_${v.id}`, 'bn', v.villagerGender);
            setModal({ type: 'monsoon_village' });
          }}
          onGreetStudent={(stu) => {
            sfx.talk();
            setModal({
              type: 'student_greet',
              student: {
                rollNumber: stu.rollNumber,
                name: stu.name,
                session: stu.session,
                semester: stu.semester,
                section: stu.section,
              },
            });
          }}
          onMissionReward={(xpGain, crGain, toastBn) => {
            updateSave((p) => {
              const nextXp = p.xp + xpGain;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + 4),
              };
            });
            showToast(toastBn);
          }}
          onSwitchTo2D={() => setViewMode('2d')}
        />
      ) : (
        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          className="block h-full w-full touch-none cursor-pointer"
        />
      )}

      {/* Calm, Minimal Top Game HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-2.5 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-4 sm:pt-3 flex flex-col gap-1.5">
        <div className="pointer-events-auto flex items-center justify-between gap-2 rounded-2xl bg-[#13202D]/94 border border-[#FAF7F0]/14 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[#FAF7F0] shadow-lg backdrop-blur-md">
          {/* Left: Avatar + Room + Quiet Unboxed Metadata */}
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={
                save.customPhotoDataUrl ||
                (save.gender === 'male' ? GAME_ASSETS.portraitAnirban : GAME_ASSETS.portraitRiya)
              }
              alt={save.playerName}
              referrerPolicy="no-referrer"
              onClick={() => setModal({ type: 'profile' })}
              title={save.language === 'bn' ? 'প্রোফাইল' : 'Profile'}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover object-top border-2 cursor-pointer shrink-0"
              style={{
                borderColor:
                  (REWARD_SHOP_ITEMS.find((i) => i.id === (save.equippedFrame || 'frame_classic')) ||
                    REWARD_SHOP_ITEMS[0]).ringColor,
              }}
            />
            <div className="min-w-0">
              <div className="text-[13px] sm:text-sm font-bold leading-tight text-[#FAF7F0] truncate">
                {save.language === 'bn' ? currentRoom.shortTag.bn : currentRoom.shortTag.en}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#CBD5E1] font-mono-num tabular-nums">
                <span
                  className={areCollegeNpcsOnCampus(clockMin) ? 'text-[#FDE68A]' : 'text-[#93C5FD]'}
                  title={`Campus Clock (24 min = 24 hrs) · ${getDayPhase(clockMin)}`}
                >
                  {formatGameClock(clockMin)}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#86EFAC]">
                  {save.language === 'bn' ? `শক্তি ${save.stamina}` : `Energy ${save.stamina}`}
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
                <span className="hidden sm:inline text-[#E2E8F0]">
                  {save.language === 'bn' ? `সেম ${save.currentSemester || 1}` : `Sem ${save.currentSemester || 1}`}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Strictly 4 Obvious Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={save.language === 'bn' ? 'সাউন্ড চালু/বন্ধ' : 'Toggle sound'}
              title={save.language === 'bn' ? 'সাউন্ড চালু/বন্ধ' : 'Sound ON / OFF'}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl bg-white/8 hover:bg-white/16 text-[#FAF7F0] transition-colors cursor-pointer"
            >
              {save.muted ? (
                <VolumeX className="w-[18px] h-[18px] text-[#94A3B8]" />
              ) : (
                <Volume2 className="w-[18px] h-[18px] text-[#FDE68A]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'map' })}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white/8 hover:bg-white/16 text-xs font-semibold text-[#FAF7F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapIcon className="w-4 h-4 text-[#D9A441]" />
              {save.language === 'bn' ? 'ম্যাপ' : 'Map'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
              title={save.language === 'bn' ? '2D / 3D দৃশ্য বদলাও' : 'Switch 2D / 3D View'}
              className="inline-flex items-center gap-1 min-h-[40px] px-2.5 rounded-xl bg-white/8 hover:bg-white/16 text-xs font-semibold text-[#FAF7F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Box className="w-4 h-4 text-[#7DD3FC]" />
              <span>{viewMode === '3d' ? '3D' : '2D'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="relative inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#D9A441] hover:bg-[#E5B454] text-xs font-bold text-[#111923] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Menu className="w-4 h-4" />
              <span>{save.language === 'bn' ? 'মেনু' : 'Menu'}</span>
              {(liveCrises.some((c) => c.status === 'active') || micLive) && (
                <span className="h-2 w-2 rounded-full bg-rose-600" />
              )}
            </button>
          </div>
        </div>

        {/* Optional Single Slim Crisis Alert (only when live crisis is active) */}
        {modal.type === 'none' && liveCrises.some((c) => c.status === 'active') && (
          <button
            type="button"
            onClick={() => setModal({ type: 'online_hub', initialTab: 'crisis' })}
            className="pointer-events-auto self-start inline-flex items-center gap-2 rounded-xl bg-rose-700/95 border border-rose-200/60 px-3 py-1.5 text-xs font-semibold text-white shadow-md cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-200 shrink-0" />
            <span>
              {save.language === 'bn' ? 'দলগত সমস্যা: ' : 'Group Crisis: '}
              {liveCrises.find((c) => c.status === 'active')?.title}
            </span>
          </button>
        )}

        {/* Live Schedule Bar: follows real college day (6:30 Hostel -> 10:00 ID Check -> 10:40 Assembly -> 11:00–4:30 Classes -> 4:30 Dismissal) */}
        {modal.type === 'none' && (() => {
          const curSem = (save.currentSemester || 1) as Semester;
          const doneCls = save.classesDoneInSem || 0;
          const phase = save.bellPhase || 'break';
          const dayPhase = getDayPhase(clockMin);
          const mm = String(Math.floor(breakGameSec / 60)).padStart(2, '0');
          const ss = String(Math.floor(breakGameSec % 60)).padStart(2, '0');
          const activeTeacher = CLASS_FACULTY_POOL.find((f) => f.id === save.currentClassTeacherId);

          // 1) After 4:30 PM Dismissal: ALL classes closed — guide player back to Hostel!
          if (dayPhase === 'dismissal' || dayPhase === 'evening' || dayPhase === 'night') {
            return (
              <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#7F1D1D]/95 border border-[#FCA5A5]/60 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FEE2E2]">
                  <Bell className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                  <span>
                    {save.language === 'bn'
                      ? 'কলেজ ছুটি (৪:৩০ PM) · সব ক্লাস বন্ধ'
                      : 'College Closed (4:30 PM)'}
                  </span>
                </div>
                {currentRoom.id !== 'hostel_room' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const hostel = getRoomById('hostel_room');
                      if (hostel) handleJumpToRoom(hostel);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#312E81] hover:bg-[#3730A3] border border-[#FDE047]/65 px-3 py-1.5 text-[11px] font-bold text-[#FEF9C3] cursor-pointer"
                  >
                    <BedDouble className="w-3.5 h-3.5 shrink-0" />
                    <span>{save.language === 'bn' ? 'হস্টেলে যাও →' : 'Go to Hostel →'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={sleepAtHostelBed}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#312E81] hover:bg-[#3730A3] border border-[#FDE047]/65 px-3 py-1.5 text-[11px] font-bold text-[#FEF9C3] cursor-pointer"
                  >
                    <BedDouble className="w-3.5 h-3.5 shrink-0" />
                    <span>{save.language === 'bn' ? 'বিছানায় ঘুমাও (৬:৩০ AM)' : 'Sleep → 6:30 AM'}</span>
                  </button>
                )}
              </div>
            );
          }

          // 2) 6:30 AM – 10:00 AM Hostel Morning Routine (Breakfast -> Uniform -> College Gate)
          if (dayPhase === 'hostel_morning') {
            return (
              <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F]/94 border border-[#FDE68A]/50 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FEF3C7]">
                  <Sun className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                  <span>
                    {!breakfastDoneToday
                      ? 'সকালের রুটিন ১/৩: হস্টেল ক্যান্টিনে খাবার খাও'
                      : !uniformOn
                        ? 'সকালের রুটিন ২/৩: কলেজ ড্রেস ও আইডি পরো'
                        : 'সকালের রুটিন ৩/৩: ১০:০০ টায় কলেজে যাও!'}
                  </span>
                </div>
                {!breakfastDoneToday || !uniformOn ? (
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'hostel' })}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] hover:bg-[#E8B857] px-3 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
                  >
                    {!breakfastDoneToday ? 'হস্টেল ক্যান্টিন →' : 'কলেজ ড্রেস পরো →'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      gameMinutesRef.current = COLLEGE_OPEN_MIN;
                      prevDayPhaseRef.current = 'morning_arrival';
                      prevOnCampusRef.current = true;
                      setClockMin(COLLEGE_OPEN_MIN);
                      const gate = getRoomById('courtyard');
                      if (gate) handleJumpToRoom(gate);
                      sfx.bell();
                      showToast('সকাল ১০:০০টা! গেটে Security Kaku-র কাছে আইডি কার্ড চেক করাও।');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] hover:bg-[#115E59] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                  >
                    কলেজ গেটে যাও (১০:০০) →
                  </button>
                )}
              </div>
            );
          }

          // 3) 10:00 AM – 10:40 AM Gate Entry & Security ID Check
          if (dayPhase === 'morning_arrival') {
            return (
              <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F]/94 border border-[#FDE68A]/50 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FEF3C7]">
                  <School className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                  <span>
                    {idCheckedToday
                      ? 'আইডি চেক সম্পন্ন ✓ · ১০:৪০ AM অ্যাসেম্বলি প্রার্থনা'
                      : 'গেটে Security Kaku-র কাছে ড্রেস ও আইডি চেক করাও'}
                  </span>
                </div>
                {!idCheckedToday ? (
                  <button
                    type="button"
                    onClick={() => {
                      const kaku = liveNpcsRef.current.find((n) => n.id === 'security_kaku');
                      if (kaku) interactWithNpc(kaku);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] hover:bg-[#E8B857] px-3 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
                  >
                    আইডি চেক করাও ✓
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      gameMinutesRef.current = ASSEMBLY_START_MIN;
                      prevDayPhaseRef.current = 'assembly';
                      setClockMin(ASSEMBLY_START_MIN);
                      const aud = getRoomById('auditorium');
                      if (aud) handleJumpToRoom(aud);
                      sfx.bell();
                      showToast('সকাল ১০:৪০টা! সবাই অ্যাসেম্বলি হলে প্রার্থনার জন্য এসেছে।');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] hover:bg-[#115E59] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                  >
                    অ্যাসেম্বলি হলে যাও (১০:৪০) →
                  </button>
                )}
              </div>
            );
          }

          // 4) 10:40 AM – 11:00 AM Morning Assembly Prayer
          if (dayPhase === 'assembly') {
            return (
              <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#4C1D95]/95 border border-[#DDD6FE]/60 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#F5F3FF]">
                  <Flower2 className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                  <span>
                    {assemblyDoneToday
                      ? 'প্রার্থনা সম্পন্ন ✓ · ১১:০০ AM ক্লাস শুরু হবে'
                      : 'সকাল ১০:৪০ AM · অ্যাসেম্বলি হলে প্রার্থনা'}
                  </span>
                </div>
                {currentRoom.id !== 'auditorium' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const aud = getRoomById('auditorium');
                      if (aud) handleJumpToRoom(aud);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#FDE047] hover:bg-[#FACC15] px-3 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
                  >
                    অ্যাসেম্বলি হলে যাও →
                  </button>
                ) : !assemblyDoneToday ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAssemblyDoneToday(true);
                      startVandeMataram();
                      updateSave((p) => {
                        const nextXp = p.xp + 25;
                        return {
                          ...p,
                          xp: nextXp,
                          level: computeLevelFromXp(nextXp),
                          confidence: Math.min(100, p.confidence + 5),
                        };
                      });
                      sfx.correct();
                      showToast('সকালের প্রার্থনা সম্পন্ন! (+25 XP) · ১১:০০ AM থেকে ক্লাস শুরু হবে।');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#FDE047] hover:bg-[#FACC15] px-3 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
                  >
                    সকালের প্রার্থনা করো (বন্দে মাতরম)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      gameMinutesRef.current = CLASS_START_MIN;
                      prevDayPhaseRef.current = 'college_hours';
                      setClockMin(CLASS_START_MIN);
                      sfx.bell();
                      showToast('সকাল ১১:০০টা! ক্লাস ও সব কলেজ অ্যাক্টিভিটি শুরু হলো।');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] hover:bg-[#115E59] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                  >
                    ১১:০০ ক্লাস শুরু করো →
                  </button>
                )}
              </div>
            );
          }

          if (phase === 'remedial_required') {
            return (
              <button
                type="button"
                onClick={() => {
                  const attempt = save.examAttemptBySem?.[curSem] || 0;
                  setModal({ type: 'remedial', semester: curSem, attemptIndex: attempt });
                }}
                className="pointer-events-auto self-start inline-flex items-center gap-2 rounded-lg bg-[#9A3412]/95 border border-[#FDBA74] px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FEF3C7] cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                {save.language === 'bn'
                  ? `রিমেডিয়াল ক্লাস · অধ্যক্ষ ড. গৌতম দাস (Sem ${curSem})`
                  : `Remedial Required · Dr. Goutam Das (Sem ${curSem})`}
              </button>
            );
          }

          if (phase === 'exam_ready') {
            return (
              <button
                type="button"
                onClick={() => {
                  const attempt = save.examAttemptBySem?.[curSem] || 0;
                  setModal({
                    type: 'quiz',
                    isSemesterCycleExam: true,
                    isExam: true,
                    semester: curSem,
                    title: {
                      bn: `সেমিস্টার ${curSem} পরীক্ষা (সেট ${attempt + 1})`,
                      en: `Semester ${curSem} Exam (Set ${attempt + 1})`,
                    },
                    questionIds: getRotatedExamQuestions(curSem, attempt, activeExamQCount),
                  });
                }}
                className="pointer-events-auto self-start inline-flex items-center gap-2 rounded-lg bg-[#7C2D12]/95 border border-[#FDE047] px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FEF9C3] cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                {save.language === 'bn'
                  ? `পরীক্ষা শুরু করো · Sem ${curSem} (পাস ${liveSettings.passRatioPct}%)`
                  : `Start Sem ${curSem} Exam (${liveSettings.passRatioPct}% Pass)`}
              </button>
            );
          }

          if (phase === 'class_active') {
            const isLate = classElapsedSec > CLASS_ON_TIME_WINDOW_SEC;
            const remSec = Math.max(
              0,
              isLate
                ? CLASS_MISSED_WINDOW_SEC - classElapsedSec
                : CLASS_ON_TIME_WINDOW_SEC - classElapsedSec
            );
            const rmm = String(Math.floor(remSec / 60)).padStart(2, '0');
            const rss = String(remSec % 60).padStart(2, '0');
            return (
              <button
                type="button"
                onClick={handleOpenActiveClass}
                className={`pointer-events-auto self-start inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] sm:text-xs font-bold text-white cursor-pointer font-mono-num ${
                  isLate
                    ? 'bg-[#B45309]/95 border-[#FDE68A]'
                    : 'bg-[#1D4ED8]/95 border-[#93C5FD]'
                }`}
              >
                <Bell className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                <span>
                  {save.language === 'bn'
                    ? isLate
                      ? `দেরি হয়েছে! এখনই ক্লাসে ঢোকো · ${rmm}:${rss} (${activeTeacher?.name.bn || ''})`
                      : `ক্লাস চলছে · রুম ১০১-এ যাও · ${rmm}:${rss} (${activeTeacher?.name.bn || ''})`
                    : isLate
                      ? `Late! Join Room 101 · ${rmm}:${rss} left (${activeTeacher?.name.en || ''})`
                      : `Class Live · On-Time ${rmm}:${rss} · Room 101 (${activeTeacher?.name.en || ''})`}
                </span>
              </button>
            );
          }

          return (
            <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#1A2A3B]/92 border border-[#D9A441]/50 px-2.5 py-1.5 text-[11px] sm:text-xs text-[#FEF3C7] font-mono-num">
                <Bell className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>
                  {save.language === 'bn'
                    ? `সেম ${curSem} · ক্লাস ${doneCls}/${activeClassesPerSem} · পরের ক্লাস ${mm}:${ss}`
                    : `Sem ${curSem} · ${doneCls}/${activeClassesPerSem} · Next Class ${mm}:${ss}`}
                </span>
              </div>
              <button
                type="button"
                onClick={triggerClassBell}
                className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] hover:bg-[#E8B857] px-2.5 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer whitespace-nowrap"
              >
                {save.language === 'bn' ? 'এখনই ক্লাস' : 'Start Class'}
              </button>
              <button
                type="button"
                onClick={() => setDayJourneyOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#142030]/92 hover:bg-[#1E3A5F] border border-[#D9A441]/55 px-2.5 py-1.5 text-[11px] font-bold text-[#FDE68A] cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                {save.language === 'bn' ? 'আজকের দিন' : "Today's Day"}
              </button>
              {activeQuest && (
                <button
                  type="button"
                  onClick={() => {
                    if (activeQuestRoom) {
                      handleJumpToRoom(activeQuestRoom);
                    } else {
                      setModal({ type: 'map' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 max-w-[260px] sm:max-w-sm rounded-lg bg-[#0F3D3E]/95 hover:bg-[#134E4A] border border-[#5EEAD4]/55 px-2.5 py-1.5 text-[11px] text-[#ECFDF5] cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0" />
                  <span className="truncate font-medium">
                    {save.language === 'bn' ? 'এখন: ' : 'Next: '}
                    {activeQuest.objectiveHint[save.language]}
                  </span>
                  <span className="shrink-0 font-bold text-[#99F6E4]">
                    {save.language === 'bn' ? 'যাও →' : 'Go →'}
                  </span>
                </button>
              )}
            </div>
          );
        })()}

        {!activeQuest && modal.type === 'none' && (
          <button
            type="button"
            onClick={() => setModal({ type: 'certificate' })}
            className="pointer-events-auto self-start inline-flex items-center gap-2 rounded-xl bg-[#13202D]/92 border border-[#D9A441]/60 px-3 py-1.5 text-xs font-semibold text-[#FEF3C7] shadow-md cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#FDE68A]" />
            {save.language === 'bn' ? 'স্নাতক সনদ দেখো' : 'View Certificate'}
          </button>
        )}

        {/* Quiet Context Action Chip (Only ONE calm chip inside specific rooms; all other features live in Menu!) */}
        {modal.type === 'none' &&
          (() => {
            if (save.currentRoomId === 'room101' && save.bellPhase === 'class_active') {
              const teacher =
                CLASS_FACULTY_POOL.find((f) => f.id === save.currentClassTeacherId) ||
                CLASS_FACULTY_POOL[0];
              const tag = `room_live_${teacher.id}`;
              const isSpeaking = speakingTag === tag;
              return (
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) {
                      stopLectureSpeech();
                    } else {
                      const narration = [
                        `${teacher.name.bn} বলছেন। ${teacher.subject.bn}।`,
                        teacher.lecture.unitSummary.bn,
                        ...(teacher.lecture.learningObjectives?.length
                          ? ['আজকের শিক্ষণের লক্ষ্য।', ...teacher.lecture.learningObjectives.map((o, idx) => `${idx + 1}। ${o.bn}`)]
                          : []),
                        ...teacher.lecture.keyPoints.map((pt, idx) => `${idx + 1}। ${pt.bn}`),
                        ...(teacher.lecture.realExample ? [`বাস্তব উদাহরণ। ${teacher.lecture.realExample.bn}`] : []),
                        ...(teacher.lecture.examFocus ? [`পরীক্ষা ও ভাইভা ফোকাস। ${teacher.lecture.examFocus.bn}`] : []),
                        ...(teacher.lecture.summaryTakeaway ? [teacher.lecture.summaryTakeaway.bn] : []),
                      ].join(' ');
                      speakLecture(narration, tag, 'bn', teacher.gender);
                    }
                  }}
                  className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#FAF7F0]/18 px-3 py-1.5 text-[11px] font-semibold text-[#FEF3C7] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>
                    {isSpeaking
                      ? save.language === 'bn'
                        ? 'অডিও বন্ধ করো'
                        : 'Stop Audio'
                      : save.language === 'bn'
                        ? `লেকচার শোনো · ${teacher.name.bn}`
                        : `Listen · ${teacher.name.en}`}
                  </span>
                </button>
              );
            }
            const lec = ROOM_AUDIO_LECTURES[save.currentRoomId];
            if (lec) {
              const sem = (save.currentSemester || 1) as Semester;
              const roomFaculty = getSemesterRoomFacultyByRoomId(sem, save.currentRoomId);
              const voiceGender = roomFaculty ? roomFaculty.gender : lec.voiceGender;
              const tag = `room_lecture_${save.currentRoomId}`;
              const isSpeaking = speakingTag === tag;
              return (
                <div className="pointer-events-auto self-start flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) {
                        stopLectureSpeech();
                      } else {
                        speakLecture(
                          `${lec.titleBn}। ${lec.narration.bn}`,
                          tag,
                          'bn',
                          voiceGender
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#FAF7F0]/18 px-3 py-1.5 text-[11px] font-semibold text-[#FEF3C7] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    <span>
                      {isSpeaking
                        ? save.language === 'bn'
                          ? 'অডিও বন্ধ করো'
                          : 'Stop Audio'
                        : save.language === 'bn'
                          ? `অডিও গাইড · ${lec.roomLabel}`
                          : `Audio · ${lec.roomLabel}`}
                    </span>
                  </button>
                  {save.currentRoomId === 'library' && (
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'library_books' })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9A441] px-3 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {save.language === 'bn' ? 'বই নাও' : 'Issue Books'}
                    </button>
                  )}
                </div>
              );
            }
            if (save.currentRoomId === 'canteen') {
              return (
                <button
                  type="button"
                  onClick={() => setModal({ type: 'group_quiz' })}
                  className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#D9A441]/50 px-3 py-1.5 text-[11px] font-semibold text-[#FEF3C7] cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5 text-[#D9A441]" />
                  {save.language === 'bn' ? 'ক্যান্টিন কুইজ (+50 XP)' : 'Canteen Quiz (+50 XP)'}
                </button>
              );
            }
            if (save.currentRoomId === 'exam_hall') {
              return (
                <button
                  type="button"
                  onClick={() => setModal({ type: 'viva' })}
                  className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#D9A441]/50 px-3 py-1.5 text-[11px] font-semibold text-[#FEF3C7] cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5 text-[#D9A441]" />
                  {save.language === 'bn' ? 'ভাইভা শুরু করো' : 'Start Viva'}
                </button>
              );
            }
            if (save.currentRoomId === 'sports_ground') {
              return (
                <button
                  type="button"
                  onClick={() => setModal({ type: 'yoga' })}
                  className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#FAF7F0]/18 px-3 py-1.5 text-[11px] font-semibold text-[#FEF3C7] cursor-pointer"
                >
                  <Wind className="w-3.5 h-3.5 text-[#7DD3FC]" />
                  {save.language === 'bn' ? 'যোগা বিরতি' : 'Morning Yoga'}
                </button>
              );
            }
            return null;
          })()}

        {/* Soft Vande Mataram Instrumental Indicator near National Flag */}
        {modal.type === 'none' && vmActive && (
          <div className="pointer-events-none self-start inline-flex items-center gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#D9A441]/50 px-3 py-1 text-[11px] font-semibold text-[#FEF3C7] shadow-md">
            <Volume2 className="w-3.5 h-3.5 text-[#FDE68A]" />
            <span>♪ বন্দেমাতরম · জাতীয় পতাকা</span>
          </div>
        )}

        {/* Live Admin Notice Banner inside Student Portal */}
        {modal.type === 'none' && latestActiveNotice && dismissedNoticeId !== latestActiveNotice.id && (
          <div
            className={`pointer-events-auto self-start max-w-md flex items-start gap-2 rounded-lg border px-3 py-1.5 text-[11px] sm:text-xs shadow-lg ${
              latestActiveNotice.priority === 'urgent'
                ? 'bg-[#7F1D1D]/95 border-[#FCA5A5] text-[#FEE2E2]'
                : latestActiveNotice.priority === 'exam'
                  ? 'bg-[#78350F]/95 border-[#FCD34D] text-[#FEF3C7]'
                  : 'bg-[#13202D]/95 border-[#93C5FD]/60 text-[#E0F2FE]'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <strong className="mr-1.5">
                {save.language === 'bn' ? latestActiveNotice.titleBn : latestActiveNotice.titleEn}:
              </strong>
              <span>
                {save.language === 'bn' ? latestActiveNotice.bodyBn : latestActiveNotice.bodyEn}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDismissedNoticeId(latestActiveNotice.id)}
              aria-label="Dismiss notice"
              className="p-0.5 rounded hover:bg-white/15 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="pointer-events-none fixed left-1/2 top-[104px] -translate-x-1/2 z-30 rounded-xl bg-[#13202D]/95 border border-[#D9A441]/60 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FEF3C7] shadow-xl max-w-[90vw] text-center">
          {toast}
        </div>
      )}

      {/* Floating Direction Compass Arrow (2D mode; 3D mode has live GTA Radar Minimap!) */}
      {viewMode === '2d' && modal.type === 'none' && compassInfo && (
        <div className="pointer-events-none fixed right-3 top-[122px] sm:right-4 sm:top-[116px] z-20 flex items-center gap-2 rounded-xl bg-[#13202D]/88 border border-[#D9A441]/55 px-2.5 py-1.5 text-[11px] text-[#FEF3C7] font-mono-num shadow-lg">
          <Navigation
            className="w-4 h-4 text-[#FDE047] transition-transform duration-150 shrink-0"
            style={{ transform: `rotate(${Math.round(compassInfo.angleDeg)}deg)` }}
          />
          <span>
            {compassInfo.label} · {compassInfo.distM}m
          </span>
        </div>
      )}

      {/* Interactive Student Nearby Prompt Pill */}
      {modal.type === 'none' && !nearestNpc && nearestPeerId && areCollegeNpcsOnCampus(clockMin) && (() => {
        const peer = roamingPeersRef.current.find((p) => p.id === nearestPeerId);
        if (!peer) return null;
        return (
          <button
            type="button"
            onClick={() => {
              sfx.talk();
              setModal({
                type: 'student_greet',
                student: {
                  rollNumber: peer.rollNumber,
                  name: peer.name,
                  session: peer.session,
                  semester: peer.semester,
                  section: peer.section,
                },
              });
            }}
            className="fixed bottom-[106px] left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-[#1E3A5F]/95 border border-[#D9A441] px-4 py-2 text-xs font-bold text-[#FEF3C7] shadow-xl cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE047]" />
            <span>Meet {peer.shortName} (Sem {peer.semester})</span>
          </button>
        );
      })()}

      {/* Quick Hostel Room & Sleep Actions when inside 2D Hostel Wing */}
      {viewMode === '2d' && modal.type === 'none' && currentRoom.id === 'hostel_room' && (
        <div className="fixed bottom-[152px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={sleepAtHostelBed}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#312E81] border border-[#FDE047] px-4 py-2 text-xs font-bold text-[#FEF9C3] shadow-xl cursor-pointer"
          >
            <BedDouble className="w-4 h-4 text-[#FDE047]" />
            <span>বিছানায় ঘুমাও (৬:৩০ AM বেল)</span>
          </button>
          <button
            type="button"
            onClick={() => setModal({ type: 'hostel' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#7C2D12] border border-[#FDE68A] px-3.5 py-2 text-xs font-bold text-[#FEF3C7] shadow-xl cursor-pointer"
          >
            <span>হস্টেল মেনু</span>
          </button>
        </div>
      )}

      {/* Quick Stairs Floor Switch Prompt when standing at a 2D Staircase */}
      {viewMode === '2d' && modal.type === 'none' && nearStairs2D && (
        <div className="fixed bottom-[152px] left-1/2 -translate-x-1/2 z-20">
          <button
            type="button"
            onClick={() => setModal({ type: 'map' })}
            className="inline-flex items-center gap-2 rounded-full bg-[#1E3A5F]/95 border border-[#D9A441] px-4 py-2 text-xs font-bold text-[#FEF3C7] shadow-xl cursor-pointer"
          >
            <MapIcon className="w-4 h-4 text-[#FDE047]" />
            <span>{save.language === 'bn' ? 'সিঁড়ি · অন্য তলায় যাও (GF / 1F / 2F)' : 'Stairs · Switch Floor (GF / 1F / 2F)'}</span>
          </button>
        </div>
      )}

      {/* Compact Interactive Emote & ID Card Bar (triggers warm NPC replies & bonds!) */}
      {viewMode === '2d' && modal.type === 'none' && !menuOpen && (
        <div className="fixed bottom-[98px] md:bottom-14 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full bg-[#13202D]/85 border border-[#D9A441]/55 px-2 py-1 shadow-lg backdrop-blur-sm">
          {(
            [
              { emoji: '🙏', label: 'নমস্কার!', reply: '🙏 আশীর্বাদ!', aria: 'Namaskar' },
              { emoji: '👋', label: 'হ্যালো!', reply: '👋 নমস্কার!', aria: 'Wave' },
              { emoji: '😊', label: '😊', reply: '😊 দারুণ!', aria: 'Smile' },
            ] as const
          ).map((em) => (
            <button
              key={em.aria}
              type="button"
              aria-label={em.aria}
              onClick={() => {
                const now = Date.now();
                const sim = simRef.current;
                sfx.click();
                spawnFloatingText(`${em.emoji} ${em.label}`, '#FDE68A', sim.x, sim.y - 74);
                if (now - lastEmoteAtRef.current < 2600) return;
                lastEmoteAtRef.current = now;
                const nearby = liveNpcsRef.current.find(
                  (n) => n.roomId === sim.roomId && Math.hypot(n.x - sim.x, n.y - sim.y) < 165
                );
                if (nearby) {
                  sfx.correct();
                  spawnFloatingText(em.reply, '#86EFAC', nearby.x, nearby.y - 84);
                  addNpcBond(nearby.id, 4, nearby.x, nearby.y);
                }
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 active:scale-95 text-base transition cursor-pointer"
            >
              {em.emoji}
            </button>
          ))}
          <div className="h-5 w-px bg-white/20 mx-0.5" />
          <button
            type="button"
            aria-label={save.language === 'bn' ? 'স্টুডেন্ট আইডি কার্ড' : 'Student ID Card'}
            onClick={() => {
              sfx.click();
              setIdCardOpen(true);
            }}
            className="flex h-9 items-center gap-1 rounded-full bg-[#D9A441]/25 hover:bg-[#D9A441]/40 border border-[#D9A441]/60 px-2.5 text-[11px] font-bold text-[#FDE68A] cursor-pointer whitespace-nowrap"
          >
            <span>🪪</span>
            <span>{save.language === 'bn' ? 'আইডি' : 'ID'}</span>
          </button>
          <button
            type="button"
            aria-label={save.language === 'bn' ? 'হাঁটা / সাইকেল / টোটো বদলাও' : 'Toggle Walk / Bicycle / Toto'}
            onClick={() => {
              const next: 'walk' | 'bicycle' | 'toto' =
                rideMode === 'walk' ? 'bicycle' : rideMode === 'bicycle' ? 'toto' : 'walk';
              setRideMode(next);
              sfx.correct();
              const label =
                next === 'bicycle'
                  ? '🚲 সাইকেল মোড চালু! (বাইরে দ্রুত চলবে)'
                  : next === 'toto'
                    ? '🛺 টোটো রাইড চালু! (বালুঘাটা রোডে +দ্রুত গতি)'
                    : '🚶 হাঁটার মোড চালু!';
              showToast(label);
            }}
            className={`flex h-9 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold cursor-pointer whitespace-nowrap ${
              rideMode === 'walk'
                ? 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                : 'bg-[#15803D]/85 hover:bg-[#166534] border-[#86EFAC]/70 text-[#FEF08A]'
            }`}
          >
            <span>{rideMode === 'bicycle' ? '🚲' : rideMode === 'toto' ? '🛺' : '🚶'}</span>
            <span className="hidden sm:inline">
              {rideMode === 'bicycle'
                ? save.language === 'bn'
                  ? 'সাইকেল'
                  : 'Bike'
                : rideMode === 'toto'
                  ? save.language === 'bn'
                    ? 'টোটো'
                    : 'Toto'
                  : save.language === 'bn'
                    ? 'রাইড'
                    : 'Ride'}
            </span>
          </button>
        </div>
      )}

      {/* Subtle Desktop Controls Hint (hidden in 3D mode where bottom dock lives) */}
      {viewMode === '2d' && modal.type === 'none' && (
        <div className="pointer-events-none hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-10 items-center gap-3 rounded-lg bg-[#13202D]/80 border border-white/15 px-3.5 py-1.5 text-[11px] text-[#E2E8F0] font-mono-num">
          <span>WASD / Arrows · Move</span>
          <span>·</span>
          <span>Shift · Sprint</span>
          <span>·</span>
          <span>Click · Walk / Chat</span>
          <span>·</span>
          <span>E · Talk</span>
          <span>·</span>
          <span>XP {save.xp}/{nextXpGoal}</span>
        </div>
      )}

      {/* Responsive Mobile Touch Joystick & Action Button */}
      {modal.type === 'none' && (
        <MobileControls
          language={save.language}
          controlMode={save.controlMode || 'joystick'}
          canInteract={Boolean(nearestNpc)}
          interactLabel={
            nearestNpc?.stationAction === 'canteen_chai'
              ? save.language === 'bn'
                ? 'চা খাও'
                : 'Chai'
              : nearestNpc?.stationAction === 'sheets_desk'
                ? 'Sheets'
                : save.language === 'bn'
                  ? 'কথা বলো'
                  : 'Talk'
          }
          onVectorChange={(dx, dy) => {
            joyVecRef.current = { dx, dy };
            setJoyState({ dx, dy });
          }}
          onInteract={handlePrimaryAction}
          onOpenMap={() => setModal({ type: 'map' })}
        />
      )}

      {/* ================= MODALS ================= */}
      {modal.type === 'dialogue' && (
        <DialogueModal
          lines={modal.lines}
          language={save.language}
          playerGender={save.gender}
          muted={save.muted}
          onFinish={() => {
            if (modal.onFinishAction === 'start_quiz' && modal.questId) {
              const q = quests.find((item) => item.id === modal.questId);
              if (q && q.quizQuestionIds.length > 0) {
                setModal({
                  type: 'quiz',
                  questId: q.id,
                  title: q.title,
                  questionIds: q.quizQuestionIds,
                  isExam: q.isSemesterExam,
                  semester: q.semester,
                });
                return;
              }
            }
            if (modal.onFinishAction === 'start_minigame' && modal.questId) {
              const q = quests.find((item) => item.id === modal.questId);
              if (q?.miniGame) {
                setModal({ type: 'minigame', gameType: q.miniGame, questId: q.id });
                return;
              }
            }
            setModal({ type: 'none' });
          }}
        />
      )}

      {modal.type === 'quiz' && (
        <QuizModal
          title={modal.title}
          questionIds={modal.questionIds}
          language={save.language}
          streak={save.streak}
          hintTokens={save.hintTokens ?? 3}
          isExam={modal.isExam}
          onUseHint={() => {
            updateSave((p) => ({
              ...p,
              hintTokens: Math.max(0, (p.hintTokens ?? 3) - 1),
            }));
          }}
          onAnswerQuestion={handleAnswerQuestion}
          onComplete={(correctCount, totalCount) => {
            if (modal.isSemesterCycleExam && modal.semester) {
              handleFinishSemesterCycleExam(correctCount, totalCount, modal.semester);
            } else if (modal.questId) {
              completeQuest(modal.questId, correctCount, totalCount);
            } else {
              sfx.questComplete();
              setModal({ type: 'none' });
              showToast(
                save.language === 'bn'
                  ? `অনুশীলন শেষ! স্কোর: ${correctCount}/${totalCount}`
                  : `Practice complete! Score: ${correctCount}/${totalCount}`
              );
            }
          }}
          onCancel={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'class_session' && (
        <ClassSessionModal
          language={save.language}
          semester={modal.semester}
          classNumber={modal.classNumber}
          teacherId={modal.teacherId}
          questionIds={modal.questionIds}
          onAnswerQuestion={handleAnswerQuestion}
          onFinishClass={handleFinishClassPeriod}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'late_entry' && (
        <LateEntryModal
          teacherId={modal.teacherId}
          lateSeconds={modal.lateSeconds}
          semester={modal.semester}
          onResolve={(opt) => {
            updateSave((p) => {
              const nextXp = p.xp + opt.xpDelta;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                confidence: Math.min(100, Math.max(20, p.confidence + opt.confidenceDelta)),
                lateCount: (p.lateCount || 0) + 1,
              };
            });
            const sem = modal.semester;
            const nextClassNum = (save.classesDoneInSem || 0) + 1;
            setModal({
              type: 'class_session',
              semester: sem,
              classNumber: nextClassNum,
              teacherId: modal.teacherId,
              questionIds: getClassQuestions(sem, nextClassNum),
            });
          }}
        />
      )}

      {modal.type === 'monsoon_village' && (
        <MonsoonVillageModal
          language={save.language}
          playerGender={save.gender}
          speakerNpcId={modal.speakerNpcId}
          doneIds={save.villageMissionsDone || []}
          onCompleteMission={(item) => {
            const firstTimeNow = !(save.villageMissionsDone || []).includes(item.id);
            sfx.questComplete();
            updateSave((p) => {
              const existing = p.villageMissionsDone || [];
              const firstTime = !existing.includes(item.id);
              const xpGain = firstTime ? item.xpReward : Math.round(item.xpReward * 0.25);
              const crGain = firstTime ? item.creditReward : 10;
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + 5),
                hintTokens: (p.hintTokens ?? 3) + (firstTime ? item.hintReward : 0),
                villageMissionsDone: firstTime ? [...existing, item.id] : existing,
              };
            });
            spawnFloatingText(firstTimeNow ? `+${item.xpReward} XP · Safe Village` : '+XP', '#7DD3FC');
            showToast(`দারুণ কাজ! ${item.title.en} সম্পন্ন হয়েছে—গ্রামবাসীরা এখন ডেঙ্গু-ম্যালেরিয়া বিষয়ে সচেতন।`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'remedial' && (
        <RemedialClassModal
          language={save.language}
          semester={modal.semester}
          attemptIndex={modal.attemptIndex}
          onAnswerQuestion={handleAnswerQuestion}
          onCompleteRemedial={() => {
            const sem = modal.semester;
            sfx.goalComplete();
            updateSave((p) => {
              const prevAttempt = p.examAttemptBySem?.[sem] || 0;
              const prevRem = p.remedialCountBySem?.[sem] || 0;
              return {
                ...p,
                bellPhase: 'exam_ready',
                examAttemptBySem: { ...(p.examAttemptBySem || {}), [sem]: prevAttempt + 1 },
                remedialCountBySem: { ...(p.remedialCountBySem || {}), [sem]: prevRem + 1 },
              };
            });
            setModal({ type: 'none' });
            showToast(
              save.language === 'bn'
                ? 'রিমেডিয়াল সম্পন্ন! এখন সম্পূর্ণ নতুন প্রশ্নে পুনরায় পরীক্ষা দিতে পারো!'
                : 'Remedial complete! Your retake exam now has completely changed questions!'
            );
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'govt_school' && (
        <GovtSchoolModal
          language={save.language}
          doneIds={save.govtSchoolDoneIds || []}
          onCompleteActivity={(item) => handleCompleteActivity(item, 'school')}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'outreach' && (
        <OutreachModal
          language={save.language}
          doneIds={save.outreachDoneIds || []}
          onCompleteProgram={(item) => handleCompleteActivity(item, 'outreach')}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'syllabus' && (
        <SyllabusModal
          save={save}
          onMasterLesson={(lessonId, xp) => {
            updateSave((p) => {
              const existing = p.masteredLessonIds || [];
              if (existing.includes(lessonId)) return p;
              const nextXp = p.xp + xp;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                masteredLessonIds: [...existing, lessonId],
              };
            });
            spawnFloatingText(`+${xp} XP`, '#4ADE80');
          }}
          onSelectOptionalCourse={(courseId) => {
            const chosen = OPTIONAL_COURSES_1411.find((o) => o.id === courseId);
            updateSave((p) => ({ ...p, optionalCourseId: courseId }));
            if (chosen) {
              showToast(
                save.language === 'bn'
                  ? `ঐচ্ছিক বিষয় (1.4.11) নির্বাচিত: ${chosen.name.bn}`
                  : `Course 1.4.11 Optional selected: ${chosen.name.en}`
              );
            }
          }}
          onToggleMicroSkill={(skillId) => {
            const alreadyDone = (save.microSkillsDone || []).includes(skillId);
            if (alreadyDone) {
              sfx.click();
              showToast(
                save.language === 'bn'
                  ? 'এই মাইক্রো-টিচিং দক্ষতাটি ইতিমধ্যেই সম্পন্ন হয়েছে ✓'
                  : 'This Micro-Teaching skill is already practiced ✓'
              );
              return;
            }
            updateSave((p) => {
              const existing = p.microSkillsDone || [];
              if (existing.includes(skillId)) return p;
              const nextXp = p.xp + 40;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + 15,
                microSkillsDone: [...existing, skillId],
              };
            });
            sfx.goalComplete();
            spawnFloatingText('+40 XP · +15 Cr', '#6EE7B7');
            showToast(
              save.language === 'bn'
                ? 'মাইক্রো-টিচিং দক্ষতা সম্পন্ন! (+40 XP · +15 Cr)'
                : 'Micro-Teaching skill practiced! (+40 XP · +15 Cr)'
            );
          }}
          onOpenCertificate={() => setModal({ type: 'certificate' })}
          onOpenSheets={() => setModal({ type: 'sheets' })}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'minigame' && (
        <MiniGameModal
          gameType={modal.gameType}
          language={save.language}
          onComplete={(score, total) => {
            if (modal.questId) {
              completeQuest(modal.questId, score, total);
            } else {
              sfx.questComplete();
              updateSave((p) => ({
                ...p,
                xp: p.xp + score * 20,
                level: computeLevelFromXp(p.xp + score * 20),
                credits: p.credits + score * 10,
                miniGamesCleared: p.miniGamesCleared.includes(modal.gameType)
                  ? p.miniGamesCleared
                  : [...p.miniGamesCleared, modal.gameType],
              }));
              spawnFloatingText(`+${score * 20} XP`, '#FDE68A');
              setModal({ type: 'none' });
              showToast(
                save.language === 'bn'
                  ? `ড্রিল সম্পন্ন! স্কোর: ${score}/${total}`
                  : `Drill complete! Score: ${score}/${total}`
              );
            }
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'map' && (
        <MapModal
          language={save.language}
          currentRoomId={save.currentRoomId}
          playerX={simRef.current.x}
          playerY={simRef.current.y}
          activeQuest={activeQuest}
          completedRooms={completedRooms}
          bellPhase={save.bellPhase}
          isMonsoon={(save.weatherSeason || 'sunny') === 'monsoon'}
          onJumpToRoom={handleJumpToRoom}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'notebook' && (
        <NotebookModal
          save={save}
          onStartPractice={(sem) => {
            const ids = getPracticeQuestionSet(sem, 6);
            setModal({
              type: 'quiz',
              isPractice: true,
              title: sem
                ? { bn: `সেমিস্টার ${sem} প্র্যাকটিস কুইজ`, en: `Semester ${sem} Practice Drill` }
                : { bn: 'মিশ্র বি.এড. প্র্যাকটিস কুইজ', en: 'Mixed B.Ed. Practice Drill' },
              questionIds: ids,
            });
          }}
          onStartWeakPractice={(ids) => {
            if (ids.length === 0) return;
            setModal({
              type: 'quiz',
              isPractice: true,
              title: { bn: 'দুর্বল প্রশ্ন রিভিশন', en: 'Weak Questions Revision' },
              questionIds: ids,
            });
          }}
          onStartMiniGame={(gameType) => {
            sfx.click();
            setModal({ type: 'minigame', gameType });
          }}
          onFlipFlashcard={(cardId) => {
            updateSave((p) => {
              const mastered = p.masteredFlashcards || [];
              if (mastered.includes(cardId)) return p;
              const dg = ensureDailyGoals(p);
              const nextXp = p.xp + 10;
              spawnFloatingText('+10 XP', '#93C5FD');
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                masteredFlashcards: [...mastered, cardId],
                dailyGoals: { ...dg, flashcardsFlipped: dg.flashcardsFlipped + 1 },
              };
            });
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'profile' && (
        <ProfileModal
          save={save}
          quests={quests}
          onOpenSheets={() => setModal({ type: 'sheets' })}
          onOpenCertificate={() => setModal({ type: 'certificate' })}
          onOpenShop={() => setModal({ type: 'rewards_shop' })}
          onOpenViva={() => setModal({ type: 'viva' })}
          onSelectMethodSubjects={(methodSubjects) => {
            updateSave((p) => ({ ...p, methodSubjects }));
            showToast(`Method Subjects saved: ${methodSubjects[0]} & ${methodSubjects[1]}`);
          }}
          onUpdateProfile={(patch) => {
            updateSave((p) => ({
              ...p,
              playerName: patch.playerName,
              gender: patch.gender,
              avatarId: patch.avatarId,
              bio: patch.bio,
              hobby: patch.hobby,
            }));
            spawnFloatingText('Profile Updated ✓', '#86EFAC');
            showToast('তোমার প্রোফাইল সেভ হয়েছে (ID ও Password অপরিবর্তিত)।');
          }}
          onSetTimeOfDay={(timeOfDay) => {
            updateSave((p) => ({ ...p, timeOfDay }));
          }}
          onSetFestivalTheme={(festivalTheme) => {
            updateSave((p) => ({ ...p, festivalTheme }));
            showToast(
              festivalTheme === 'normal'
                ? 'Campus switched to Regular Day.'
                : `Festival mode activated!`
            );
          }}
          collegeName={liveSettings.collegeName}
          onClaimGoal={(goalId, xpGain, creditGain, hintGain) => {
            updateSave((p) => {
              const dg = ensureDailyGoals(p);
              if (dg.claimedIds.includes(goalId)) return p;
              sfx.goalComplete();
              const nextXp = p.xp + xpGain;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              spawnFloatingText(`+${xpGain} XP · +${hintGain} Hint`, '#FDE047');
              showToast(
                p.language === 'bn'
                  ? `লক্ষ্য পুরস্কার! +${xpGain} XP, +${creditGain} Cr, +${hintGain} হিন্ট`
                  : `Goal reward! +${xpGain} XP, +${creditGain} Cr, +${hintGain} Hint`
              );
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + creditGain,
                hintTokens: (p.hintTokens ?? 3) + hintGain,
                dailyGoals: { ...dg, claimedIds: [...dg.claimedIds, goalId] },
              };
            });
          }}
          onResetGame={handleResetGame}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'canteen' && (
        <CanteenModal
          save={save}
          onBuyItem={(cost, staminaGain, confGain, hintGain) => {
            if (save.credits < cost) return;
            sfx.chaiSip();
            updateSave((p) => {
              const dg = ensureDailyGoals(p);
              return {
                ...p,
                credits: p.credits - cost,
                stamina: Math.min(p.maxStamina, p.stamina + staminaGain),
                confidence: Math.min(100, p.confidence + confGain),
                hintTokens: (p.hintTokens ?? 3) + hintGain,
                totalChaiDrunk: p.totalChaiDrunk + 1,
                dailyGoals: { ...dg, chaiHad: dg.chaiHad + 1 },
              };
            });
            spawnFloatingText(
              hintGain > 0 ? `+${staminaGain}% · +${hintGain} Hint` : `+${staminaGain}% Stamina`,
              '#FDBA74'
            );
            showToast(
              save.language === 'bn'
                ? hintGain > 0
                  ? `রিফ্রেশড! +${hintGain}টি 50/50 হিন্টও যুক্ত হয়েছে!`
                  : 'আহ! এনার্জি ফিরে এসেছে!'
                : hintGain > 0
                  ? `Refreshed! +${hintGain} 50/50 hint token added!`
                  : 'Refreshed! Stamina restored!'
            );
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'certificate' && (
        <CertificateModal
          save={save}
          quests={quests}
          collegeLogoUrl={collegeLogoUrl}
          onOpenSheets={() => setModal({ type: 'sheets' })}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'quest_complete' && (
        <QuestCompleteModal
          language={save.language}
          questTitle={modal.questTitle}
          xp={modal.xp}
          credits={modal.credits}
          score={modal.score}
          total={modal.total}
          badge={modal.badge}
          note={modal.note}
          isExam={modal.isExam}
          examPassed={modal.examPassed}
          needsRemedial={modal.needsRemedial}
          collegeLogoUrl={collegeLogoUrl}
          onClose={() => {
            if (modal.needsRemedial) {
              const sem = (save.currentSemester || 1) as Semester;
              const attempt = save.examAttemptBySem?.[sem] || 0;
              setModal({ type: 'remedial', semester: sem, attemptIndex: attempt });
              return;
            }
            setModal({ type: 'none' });
          }}
        />
      )}

      {modal.type === 'sheets' && (
        <SheetsExportModal
          save={save}
          quests={quests}
          onSaveSheetMeta={(sheetId, sheetUrl, syncedAt) => {
            updateSave((p) => {
              const next: PlayerSave = {
                ...p,
                lastSheetId: sheetId,
                lastSheetUrl: sheetUrl,
                lastSyncedAt: syncedAt,
              };
              void syncStudentResultToCloud(next).catch(() => undefined);
              return next;
            });
          }}
          onUpdateRollNumber={(rollNumber, playerName) => {
            updateSave((p) => ({ ...p, rollNumber, playerName }));
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'classmate_chat' && (
        <ClassmateChatModal
          peerId={modal.peerId}
          language={save.language}
          playerGender={save.gender}
          muted={save.muted}
          onSelectReply={(peerName, xpGain, confidenceGain) => {
            updateSave((p) => {
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                confidence: Math.min(100, p.confidence + confidenceGain),
              };
            });
            spawnFloatingText(`+${xpGain} XP`, '#93C5FD');
            showToast(`Great chat with ${peerName}! (+${xpGain} XP)`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'study_tools' && (
        <StudyToolsModal
          save={save}
          onRewardLdBuilder={(xpGain, ldGain) => {
            updateSave((p) => {
              const nextXp = p.xp + xpGain;
              const prevLD = p.learningDesignsCount ?? (p.govtSchoolDoneIds || []).length * 12;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                learningDesignsCount: Math.min(60, prevLD + ldGain),
              };
            });
            spawnFloatingText(`+${xpGain} XP · +${ldGain} LD`, '#FDE047');
            showToast(`5E Learning Design mastered! (+${xpGain} XP, +${ldGain} LD)`);
          }}
          onRewardMicroTeaching={(skillId, xpGain) => {
            updateSave((p) => {
              const existing = p.microSkillsDone || [];
              const nextSkills =
                skillId && !existing.includes(skillId) ? [...existing, skillId] : existing;
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                microSkillsDone: nextSkills,
              };
            });
            spawnFloatingText(`+${xpGain} XP`, '#6EE7B7');
          }}
          onAnswerMockQuestion={handleAnswerQuestion}
          onFinishMockExam={(correct, total) => {
            sfx.questComplete();
            showToast(`Mock Exam finished: ${correct}/${total}!`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'leaderboard' && (
        <LeaderboardModal
          save={save}
          onClaimWeeklyChallenge={(weekKey, xpGain, creditGain) => {
            updateSave((p) => {
              if (p.weeklyChallengeClaimedKey === weekKey) return p;
              const nextXp = p.xp + xpGain;
              sfx.questComplete();
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + creditGain,
                weeklyChallengeClaimedKey: weekKey,
              };
            });
            spawnFloatingText(`+${xpGain} XP · +${creditGain} Cr`, '#FDE047');
            showToast(`Weekly Challenge reward claimed! (+${xpGain} XP · +${creditGain} Cr)`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'viva' && (
        <VivaModal
          save={save}
          onCompleteViva={(sem, score, total, grade) => {
            updateSave((p) => {
              const prev = p.vivaScores?.[sem];
              const isBetter = !prev || score >= prev.score;
              const nextXp = p.xp + 60 + score * 10;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + 25,
                vivaScores: {
                  ...(p.vivaScores || {}),
                  [sem]: isBetter ? { score, total, grade } : prev,
                },
              };
            });
            spawnFloatingText(`Viva ${grade}`, '#86EFAC');
            showToast(`External Viva complete! Grade: ${grade} (${score}/${total})`);
          }}
          onCompleteDiaryTask={(taskId, xpReward) => {
            updateSave((p) => {
              const done = p.observationDiaryDone || [];
              if (done.includes(taskId)) return p;
              const nextXp = p.xp + xpReward;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                observationDiaryDone: [...done, taskId],
              };
            });
            spawnFloatingText(`+${xpReward} XP · Diary`, '#FDE047');
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'library_books' && (
        <LibraryBooksModal
          save={save}
          onReadBook={(bookId, xpReward, title) => {
            updateSave((p) => {
              const read = p.booksReadIds || [];
              if (read.includes(bookId)) return p;
              const nextXp = p.xp + xpReward;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                confidence: Math.min(100, p.confidence + 3),
                booksReadIds: [...read, bookId],
              };
            });
            showToast(`Issued & studied: ${title}!`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'group_quiz' && (
        <GroupQuizModal
          save={save}
          onComplete={(correct, total) => {
            updateSave((p) => {
              const nextXp = p.xp + 50 + correct * 10;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + 20,
                confidence: Math.min(100, p.confidence + 6),
                groupQuizCount: (p.groupQuizCount || 0) + 1,
              };
            });
            spawnFloatingText(`+${50 + correct * 10} XP`, '#FDE047');
            showToast(`Canteen Group Quiz complete: ${correct}/${total}!`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'rewards_shop' && (
        <RewardsShopModal
          save={save}
          onBuyOrEquip={(itemId, category, cost, alreadyOwned) => {
            updateSave((p) => {
              if (category === 'Frame') {
                if (alreadyOwned) {
                  showToast('Avatar frame equipped!');
                  return { ...p, equippedFrame: itemId };
                }
                if (p.credits < cost) return p;
                const unlocked = p.unlockedRewards || ['frame_classic'];
                showToast('New avatar frame unlocked & equipped!');
                return {
                  ...p,
                  credits: p.credits - cost,
                  unlockedRewards: unlocked.includes(itemId) ? unlocked : [...unlocked, itemId],
                  equippedFrame: itemId,
                };
              }
              if (p.credits < cost) return p;
              if (itemId === 'perk_hints') {
                showToast('+3 Hint Tokens added!');
                return { ...p, credits: p.credits - cost, hintTokens: (p.hintTokens ?? 3) + 3 };
              }
              if (itemId === 'perk_stamina') {
                showToast('Stamina restored to 100%!');
                return {
                  ...p,
                  credits: p.credits - cost,
                  stamina: p.maxStamina,
                  confidence: Math.min(100, p.confidence + 10),
                };
              }
              return p;
            });
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'cultural_fest' && (
        <CulturalFestModal
          save={save}
          onCompleteItem={(id, xp, credits) => {
            updateSave((p) => {
              const done = p.culturalDoneIds || [];
              const firstTime = !done.includes(id);
              const xpGain = firstTime ? xp : 20;
              const crGain = firstTime ? credits : 10;
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + 4),
                culturalDoneIds: firstTime ? [...done, id] : done,
              };
            });
            spawnFloatingText(`+${xp} XP · Fest`, '#FDE68A');
            showToast('Cultural Fest & Saraswati Puja activity completed!');
          }}
          onCompleteAlpana={() => {
            updateSave((p) => {
              if (p.alpanaDone) return p;
              const nextXp = p.xp + 100;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + 50,
                confidence: Math.min(100, p.confidence + 6),
                alpanaDone: true,
              };
            });
            spawnFloatingText('+100 XP · Alpana!', '#FDE047');
            showToast('Campus Lotus Alpana completed! (+100 XP · +50 Cr)');
          }}
          onSelectFestivalTheme={(theme) => {
            updateSave((p) => ({ ...p, festivalTheme: theme }));
            showToast(theme === 'saraswati_puja' ? 'Saraswati Puja campus decor ON!' : 'Campus decor reset.');
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'ptm' && (
        <PTMModal
          save={save}
          onCompletePTM={(ptmId, xp, credits, confDelta) => {
            updateSave((p) => {
              const done = p.ptmDoneIds || [];
              const firstTime = !done.includes(ptmId);
              const xpGain = firstTime ? xp : 20;
              const crGain = firstTime ? credits : 10;
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + confDelta),
                ptmDoneIds: firstTime ? [...done, ptmId] : done,
              };
            });
            spawnFloatingText(`+${xp} XP · PTM`, '#86EFAC');
            showToast('Parent-Teacher Meeting completed with empathy!');
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'practicum' && (
        <PracticumModal
          save={save}
          onCompleteEpc={(item) => {
            updateSave((p) => {
              const done = p.epcDoneIds || [];
              if (done.includes(item.id)) return p;
              const nextXp = p.xp + item.xpReward;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + item.creditReward,
                epcDoneIds: [...done, item.id],
              };
            });
            spawnFloatingText(`+${item.xpReward} XP · ${item.code}`, '#5EEAD4');
            showToast(`${item.code} practicum completed! (+${item.xpReward} XP)`);
          }}
          onCompleteCase={(caseId, title, xp, credits) => {
            updateSave((p) => {
              const done = p.actionResearchDoneIds || [];
              const firstTime = !done.includes(caseId);
              const xpGain = firstTime ? xp : 25;
              const crGain = firstTime ? credits : 10;
              const nextXp = p.xp + xpGain;
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + (firstTime ? 8 : 2)),
                actionResearchDoneIds: firstTime ? [...done, caseId] : done,
              };
            });
            spawnFloatingText(`+${xp} XP · Research`, '#6EE7B7');
            showToast(`Action Research completed: ${title}`);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'yoga' && (
        <YogaBreathingModal
          save={save}
          onCompleteSession={() => {
            updateSave((p) => {
              const epcDone = p.epcDoneIds || [];
              const nextEpc = epcDone.includes('epc4') ? epcDone : [...epcDone, 'epc4'];
              const nextXp = p.xp + (epcDone.includes('epc4') ? 25 : 55);
              return {
                ...p,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                stamina: Math.min(p.maxStamina, Math.round(p.stamina + p.maxStamina * 0.4)),
                confidence: Math.min(100, p.confidence + 15),
                epcDoneIds: nextEpc,
                yogaSessionsCount: (p.yogaSessionsCount ?? 0) + 1,
              };
            });
            spawnFloatingText('+40% Stamina · +15% Conf', '#67E8F9');
            showToast('Yoga & Pranayama complete! EPC 4 updated.');
            setModal({ type: 'none' });
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'story_hub' && (
        <StoryAndEventsModal
          save={save}
          initialTab={modal.initialTab || 'story'}
          onCompleteStory={(ch) => {
            updateSave((p) => {
              const done = p.storyChaptersDone || [];
              const firstTime = !done.includes(ch.id);
              const xpGain = firstTime ? ch.xpReward : 25;
              const crGain = firstTime ? ch.creditReward : 10;
              const nextXp = p.xp + xpGain;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + crGain,
                confidence: Math.min(100, p.confidence + (firstTime ? 10 : 2)),
                storyChaptersDone: firstTime ? [...done, ch.id] : done,
              };
            });
            spawnFloatingText(`+${ch.xpReward} XP · Story!`, '#FDE047');
            showToast(`Story Chapter completed: ${ch.title}`);
          }}
          onCompleteEvent={(ev) => {
            updateSave((p) => {
              const done = p.randomEventsDone || [];
              if (done.includes(ev.id)) return p;
              const nextXp = p.xp + ev.xpReward;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + ev.creditReward,
                stamina: Math.min(p.maxStamina, p.stamina + ev.staminaBoost),
                randomEventsDone: [...done, ev.id],
              };
            });
            spawnFloatingText(`+${ev.xpReward} XP · Event!`, '#FDBA74');
            showToast(`Campus Event completed: ${ev.title}`);
          }}
          onOpenLuckyBox={(reward) => {
            const todayKey = new Date().toISOString().slice(0, 10);
            updateSave((p) => {
              const nextXp = p.xp + reward.xp;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + reward.credits,
                hintTokens: (p.hintTokens ?? 3) + reward.hints,
                stamina: Math.min(p.maxStamina, p.stamina + reward.stamina),
                luckyBoxOpenedKey: todayKey,
              };
            });
            spawnFloatingText(`+${reward.xp} XP · Lucky Box!`, '#FDE047');
            showToast(reward.labelBn);
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'intro' && (
        <GameIntroModal
          studentName={save.playerName}
          onFinish={() => {
            updateSave((p) => ({ ...p, introSeen: true }));
            setModal({ type: 'none' });
          }}
        />
      )}

      {modal.type === 'settings' && (
        <SettingsModal
          save={save}
          onUpdate={(patch) => updateSave((p) => ({ ...p, ...patch }))}
          onReplayIntro={() => setModal({ type: 'intro' })}
          onSaveAndLogout={handleSaveAndLogout}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'online_hub' && (
        <OnlineHubModal
          save={save}
          initialTab={modal.initialTab}
          playerPos={{
            roomId: simRef.current.roomId,
            x: simRef.current.x,
            y: simRef.current.y,
          }}
          onClose={() => setModal({ type: 'none' })}
          onOnlineConnected={() => setOnlineActive(true)}
          onMicStatusChange={setMicLive}
          onEarnReward={(xp, label) => {
            updateSave((p) => {
              const nextXp = p.xp + xp;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              return { ...p, xp: nextXp, level: nextLevel };
            });
            spawnFloatingText(label, '#4ADE80');
          }}
        />
      )}

      {modal.type === 'hostel' && (
        <HostelModal
          save={save}
          gameMinutes={clockMin}
          uniformOn={uniformOn}
          onDoActivity={(act: HostelActivityDef) => {
            if (act.id === 'breakfast') {
              setBreakfastDoneToday(true);
            }
            if (act.putsOnUniform) {
              setUniformOn(true);
              try {
                localStorage.setItem('bed_uniform_on', '1');
              } catch {
                // ignore
              }
            }
            updateSave((p) => {
              const nextXp = p.xp + act.xp;
              const nextLevel = computeLevelFromXp(nextXp);
              if (nextLevel > p.level) sfx.levelUp();
              const nextStamina = act.advancesToMorning
                ? p.maxStamina
                : Math.max(10, Math.min(p.maxStamina, p.stamina + act.stamina));
              const done = p.hostelDoneIds || [];
              const nextDone = done.includes(act.id) ? done : [...done, act.id];
              const nextMins = act.advancesToMorning ? HOSTEL_WAKE_MIN : gameMinutesRef.current;
              if (act.advancesToMorning) {
                gameMinutesRef.current = nextMins;
                prevOnCampusRef.current = false;
                prevDayPhaseRef.current = 'hostel_morning';
                securityEscortRef.current.active = false;
                setClockMin(nextMins);
                setIdCheckedToday(false);
                setBreakfastDoneToday(false);
                setAssemblyDoneToday(false);
                setUniformOn(false);
                try {
                  localStorage.setItem('bed_uniform_on', '0');
                } catch {
                  // ignore
                }
              }
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                credits: p.credits + act.credits,
                stamina: nextStamina,
                bellPhase: act.advancesToMorning ? 'break' : p.bellPhase,
                hintTokens: (p.hintTokens ?? 3) + (act.hints || 0),
                hostelDoneIds: nextDone,
                gameMinutes: Math.round(nextMins),
              };
            });
            if (act.advancesToMorning) {
              sfx.bell();
              speakLecture(
                'সুপ্রভাত! সকাল সাড়ে ছয়টা বেজেছে, হস্টেলের ঘণ্টা বাজছে। এখন খাবার খেয়ে কলেজ ড্রেস পরে কলেজে যাও।',
                'hostel_sleep',
                'bn',
                'female'
              );
            } else {
              sfx.correct();
            }
            spawnFloatingText(
              act.advancesToMorning ? 'Good Morning! 6:30 AM' : `+${act.xp} XP`,
              '#FDE047'
            );
            showToast(
              act.advancesToMorning
                ? 'সকাল ৬:৩০টা · হস্টেল বেল বেজেছে! খাবার খেয়ে কলেজ ড্রেস পরো (+20 XP)'
                : act.putsOnUniform
                  ? 'কলেজ ড্রেস ও আইডি কার্ড পরা হয়েছে ✓ এবার গেটে Security Kaku-র কাছে যাও!'
                  : `${act.titleBn} সম্পন্ন! (+${act.xp} XP)`
            );
          }}
          onGoToCollegeGate={() => {
            gameMinutesRef.current = COLLEGE_OPEN_MIN;
            prevDayPhaseRef.current = 'morning_arrival';
            prevOnCampusRef.current = true;
            setClockMin(COLLEGE_OPEN_MIN);
            const gate = getRoomById('courtyard');
            if (gate) handleJumpToRoom(gate);
            sfx.bell();
            showToast('সকাল ১০:০০টা! গেটে Security Kaku-র কাছে ড্রেস ও আইডি কার্ড চেক করাও।');
          }}
          onSaveDiary={(text) => {
            updateSave((p) => {
              const nextXp = p.xp + 15;
              const nextLevel = computeLevelFromXp(nextXp);
              return {
                ...p,
                xp: nextXp,
                level: nextLevel,
                hostelDiary: [
                  ...(p.hostelDiary || []),
                  { date: `${new Date().toLocaleDateString('en-IN')} · ${formatGameClock(clockMin)}`, text },
                ],
              };
            });
            spawnFloatingText('+15 XP Diary', '#86EFAC');
            showToast('হস্টেল ডায়েরি সেভ হয়েছে! (+15 XP)');
          }}
          onClose={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'student_greet' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/70 shadow-2xl overflow-hidden">
            <div className="px-4 py-3 bg-[#172636] text-[#FAF7F0] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h4 className="font-display text-sm font-bold truncate">{modal.student.name}</h4>
                <p className="text-[11px] font-mono-num text-[#FDE68A]">
                  ID: {modal.student.rollNumber} · Sem {modal.student.semester} · Sec {modal.student.section}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal({ type: 'none' })}
                className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs sm:text-sm">
              <p className="text-[#334155] leading-relaxed">
                “নমস্কার! আমি <span className="font-bold">{modal.student.name}</span> ({modal.student.session}, সেমিস্টার {modal.student.semester})। একসাথে বি.এড. পড়াশোনা ও অ্যাসাইনমেন্ট করলে কেমন হয়?”
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'online_hub', initialTab: 'chat' })}
                  className="flex-1 min-h-[38px] rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#115E59] cursor-pointer"
                >
                  Open Live Chat
                </button>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'none' })}
                  className="min-h-[38px] px-4 rounded-xl bg-[#E2D9C5] text-[#1C242B] text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CampusMenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        save={save}
        language={save.language}
        onlineCount={onlineCount}
        hasActiveCrisis={liveCrises.some((c) => c.status === 'active')}
        classesPerSem={activeClassesPerSem}
        onOpenMap={() => setModal({ type: 'map' })}
        onOpenNotebook={() => setModal({ type: 'notebook' })}
        onOpenSyllabus={() => setModal({ type: 'syllabus' })}
        onOpenStudyLab={() => setModal({ type: 'study_tools' })}
        onOpenGovtSchool={() => setModal({ type: 'govt_school' })}
        onOpenViva={() => setModal({ type: 'viva' })}
        onOpenStoryHub={(tab) => setModal({ type: 'story_hub', initialTab: tab })}
        onOpenCulturalFest={() => setModal({ type: 'cultural_fest' })}
        onOpenPTM={() => setModal({ type: 'ptm' })}
        onOpenPracticum={() => setModal({ type: 'practicum' })}
        onOpenYoga={() => setModal({ type: 'yoga' })}
        onOpenHostel={() => setModal({ type: 'hostel' })}
        onOpenVillage={() => setModal({ type: 'monsoon_village' })}
        onOpenOutreach={() => setModal({ type: 'outreach' })}
        onOpenOnlineHub={(tab) => setModal({ type: 'online_hub', initialTab: tab })}
        onOpenLeaderboard={() => setModal({ type: 'leaderboard' })}
        onToggleWeather={toggleWeatherSeason}
        onOpenSheets={() => setModal({ type: 'sheets' })}
        onOpenSettings={() => setModal({ type: 'settings' })}
        onOpenProfile={() => setModal({ type: 'profile' })}
        onStartClassNow={() => {
          if (save.bellPhase === 'class_active') {
            handleOpenActiveClass();
          } else {
            triggerClassBell();
          }
        }}
        onToggleLanguage={toggleLanguage}
        onOpenDayJourney={() => setDayJourneyOpen(true)}
        onOpenScenario={() => setScenarioOpen(true)}
        onOpenTeacherGames={() => setTeacherGamesOpen(true)}
        onOpenBonds={() => setBondsOpen(true)}
        onOpenMemoryAlbum={() => setMemoryAlbumOpen(true)}
        onOpenIdCard={() => setIdCardOpen(true)}
        onOpenBlackboard={() => setBlackboardOpen(true)}
        onOpenNoticeBoard={() => setNoticeBoardOpen(true)}
        onOpenConvocation={() => setConvocationOpen(true)}
        onOpenSports={() => setSportsOpen(true)}
        onOpenAlpana={() => setAlpanaOpen(true)}
        onOpenPaperSetter={() => setPaperSetterOpen(true)}
        onOpenReportCard={() => setReportCardOpen(true)}
        onOpenHostelDecor={() => setHostelDecorOpen(true)}
        onToggleAmbientMusic={() => {
          const next = !save.ambientMusicOn;
          updateSave((prev) => ({ ...prev, ambientMusicOn: next }));
          showToast(next ? 'শান্ত বাঁশির সুর চালু হয়েছে ♪' : 'বাঁশির সুর বন্ধ করা হলো');
        }}
        onOpenQuickGuide={() => setQuickGuideOpen(true)}
      />

      {dayJourneyOpen && save && (
        <DayJourneyModal
          save={save}
          language={save.language}
          classesPerSem={activeClassesPerSem}
          scenariosDoneCount={scenariosDoneCount}
          onWalkCourtyard={() => {
            const r = getRoomById('courtyard');
            if (r) handleJumpToRoom(r);
          }}
          onStartScenario={() => setScenarioOpen(true)}
          onStartClass={() => {
            if (save.bellPhase === 'class_active') {
              handleOpenActiveClass();
            } else {
              triggerClassBell();
            }
          }}
          onVisitCanteen={() => {
            const r = getRoomById('canteen');
            if (r) handleJumpToRoom(r);
          }}
          onOpenNcteMap={() => setModal({ type: 'map' })}
          onOpenTeacherGames={() => setTeacherGamesOpen(true)}
          onOpenBonds={() => setBondsOpen(true)}
          onOpenMemoryAlbum={() => setMemoryAlbumOpen(true)}
          onClose={() => setDayJourneyOpen(false)}
        />
      )}

      {scenarioOpen && save && (
        <TeachingScenarioModal
          language={save.language}
          onReward={(xp, confidenceDelta) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              const nextLevel = computeLevelFromXp(nextXp);
              return {
                ...prev,
                xp: nextXp,
                level: nextLevel,
                confidence: Math.min(100, Math.max(20, prev.confidence + confidenceDelta)),
              };
            });
            if (leveledUp) sfx.levelUp();
            setScenariosDoneCount((prev) => {
              const next = prev + 1;
              try {
                localStorage.setItem('bed_scenarios_done', String(next));
              } catch {
                // ignore storage quota errors
              }
              return next;
            });
            showToast(leveledUp ? `লেভেল আপ! +${xp} XP` : `+${xp} XP`);
          }}
          onClose={() => setScenarioOpen(false)}
        />
      )}

      {teacherGamesOpen && save && (
        <TeacherMiniGamesModal
          language={save.language}
          onReward={(xp, confidenceDelta) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              const nextLevel = computeLevelFromXp(nextXp);
              return {
                ...prev,
                xp: nextXp,
                level: nextLevel,
                confidence: Math.min(100, Math.max(20, prev.confidence + confidenceDelta)),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(leveledUp ? `লেভেল আপ! +${xp} XP` : `+${xp} XP`);
          }}
          onClose={() => setTeacherGamesOpen(false)}
        />
      )}

      {bondsOpen && save && (
        <BondsModal
          language={save.language}
          npcBonds={save.npcBonds}
          onJumpToRoom={handleJumpToRoom}
          onClose={() => setBondsOpen(false)}
        />
      )}

      {memoryAlbumOpen && save && (
        <MemoryAlbumModal
          save={save}
          language={save.language}
          onClaimMemory={(memoryId, xpReward, titleBn) => {
            const snap = saveRef.current;
            const already = snap?.claimedMemoryIds?.includes(memoryId);
            const leveledUp =
              !already && snap ? computeLevelFromXp(snap.xp + xpReward) > snap.level : false;
            updateSave((prev) => {
              const prevClaimed = prev.claimedMemoryIds || [];
              if (prevClaimed.includes(memoryId)) return prev;
              const nextXp = prev.xp + xpReward;
              const nextLevel = computeLevelFromXp(nextXp);
              return {
                ...prev,
                xp: nextXp,
                level: nextLevel,
                claimedMemoryIds: [...prevClaimed, memoryId],
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(
              leveledUp
                ? `লেভেল আপ! স্মৃতি সংরক্ষিত: ${titleBn} (+${xpReward} XP)`
                : `স্মৃতি সংরক্ষিত: ${titleBn} (+${xpReward} XP)`
            );
          }}
          onAddNote={(text) => {
            const today = new Date().toLocaleDateString('bn-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            updateSave((prev) => ({
              ...prev,
              scrapbookNotes: [
                { id: `note_${Date.now()}`, date: today, text },
                ...(prev.scrapbookNotes || []),
              ].slice(0, 40),
            }));
            showToast('স্মৃতিকথা সংরক্ষিত হয়েছে ✓');
          }}
          onDeleteNote={(id) => {
            updateSave((prev) => ({
              ...prev,
              scrapbookNotes: (prev.scrapbookNotes || []).filter((n) => n.id !== id),
            }));
          }}
          onSetFestivalTheme={(festivalTheme) => {
            updateSave((prev) => ({ ...prev, festivalTheme }));
            const label =
              festivalTheme === 'saraswati_puja'
                ? 'সরস্বতী পুজোর সাজ চালু হলো!'
                : festivalTheme === 'teachers_day'
                  ? 'শিক্ষক দিবসের সাজ চালু হলো!'
                  : festivalTheme === 'environment_day'
                    ? 'পরিবেশ দিবসের সাজ চালু হলো!'
                    : 'ক্যাম্পাস স্বাভাবিক সাজে ফিরেছে';
            showToast(label);
          }}
          onClose={() => setMemoryAlbumOpen(false)}
        />
      )}

      {idCardOpen && save && (
        <StudentIdCardModal
          save={save}
          language={save.language}
          wearingUniform={uniformOn}
          idCheckedToday={idCheckedToday}
          onClose={() => setIdCardOpen(false)}
        />
      )}

      {blackboardOpen && save && (
        <BlackboardStudioModal
          language={save.language}
          onComplete={(xp, promptLabel) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              return {
                ...prev,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                confidence: Math.min(100, prev.confidence + 8),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(
              leveledUp
                ? `লেভেল আপ! ব্ল্যাকবোর্ড পাঠ: ${promptLabel} (+${xp} XP)`
                : `ব্ল্যাকবোর্ড পাঠ উপস্থাপন: ${promptLabel} (+${xp} XP)`
            );
          }}
          onClose={() => setBlackboardOpen(false)}
        />
      )}

      {noticeBoardOpen && save && (
        <NoticeBoardModal
          save={save}
          language={save.language}
          clockMin={clockMin}
          dailyClaimed={dailyNoticeClaimedDate === new Date().toISOString().slice(0, 10)}
          onClaimDailyNotice={() => {
            const todayKey = new Date().toISOString().slice(0, 10);
            if (dailyNoticeClaimedDate === todayKey) return;
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + 25) > snap.level : false;
            setDailyNoticeClaimedDate(todayKey);
            try {
              localStorage.setItem('bed_notice_claimed_date', todayKey);
            } catch {
              // ignore storage errors
            }
            updateSave((prev) => {
              const nextXp = prev.xp + 25;
              return {
                ...prev,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                confidence: Math.min(100, prev.confidence + 4),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(leveledUp ? 'লেভেল আপ! আজকের নোটিশ বোনাস (+25 XP)' : 'আজকের নোটিশ বোনাস (+25 XP)');
          }}
          onOpenTeacherGames={() => setTeacherGamesOpen(true)}
          onOpenConvocation={() => setConvocationOpen(true)}
          onClose={() => setNoticeBoardOpen(false)}
        />
      )}

      {convocationOpen && save && (
        <ConvocationModal
          save={save}
          language={save.language}
          onClose={() => setConvocationOpen(false)}
        />
      )}

      {sportsOpen && save && (
        <SportsMiniGameModal
          language={save.language}
          bestScore={save.sportsBestScore || 0}
          onReward={(xp, staminaGain, labelBn, newScore) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              return {
                ...prev,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                stamina: Math.min(prev.maxStamina, prev.stamina + staminaGain),
                sportsBestScore: Math.max(prev.sportsBestScore || 0, newScore),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(leveledUp ? `লেভেল আপ! ${labelBn} (+${xp} XP)` : `${labelBn} (+${xp} XP)`);
          }}
          onClose={() => setSportsOpen(false)}
        />
      )}

      {alpanaOpen && save && (
        <AlpanaPujaModal
          language={save.language}
          offeringsCount={save.alpanaOfferings || 0}
          onOfferPuja={(xp) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              return {
                ...prev,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                alpanaDone: true,
                alpanaOfferings: (prev.alpanaOfferings || 0) + 1,
                confidence: Math.min(100, prev.confidence + 6),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(
              leveledUp
                ? `লেভেল আপ! সরস্বতী পূজায় পুষ্পাঞ্জলি সম্পন্ন (+${xp} XP)`
                : `পুষ্পাঞ্জলি ও আলপনা সম্পন্ন! (+${xp} XP)`
            );
          }}
          onClose={() => setAlpanaOpen(false)}
        />
      )}

      {paperSetterOpen && save && (
        <MiniPaperSetterModal
          language={save.language}
          onReward={(xp, labelBn) => {
            const snap = saveRef.current;
            const leveledUp = snap ? computeLevelFromXp(snap.xp + xp) > snap.level : false;
            updateSave((prev) => {
              const nextXp = prev.xp + xp;
              return {
                ...prev,
                xp: nextXp,
                level: computeLevelFromXp(nextXp),
                customPapersCount: (prev.customPapersCount || 0) + 1,
                confidence: Math.min(100, prev.confidence + 5),
              };
            });
            if (leveledUp) sfx.levelUp();
            showToast(leveledUp ? `লেভেল আপ! ${labelBn} (+${xp} XP)` : `${labelBn} সম্পন্ন (+${xp} XP)`);
          }}
          onClose={() => setPaperSetterOpen(false)}
        />
      )}

      {reportCardOpen && save && (
        <ReportCardModal
          save={save}
          language={save.language}
          onClose={() => setReportCardOpen(false)}
        />
      )}

      {hostelDecorOpen && save && (
        <HostelDecorModal
          save={save}
          language={save.language}
          onBuyDecor={(id, cost, labelBn) => {
            updateSave((prev) => {
              const owned = prev.hostelDecorIds || [];
              if (owned.includes(id) || prev.credits < cost) return prev;
              return {
                ...prev,
                credits: prev.credits - cost,
                hostelDecorIds: [...owned, id],
              };
            });
            showToast(`হস্টেল রুমে বসানো হলো: ${labelBn}`);
          }}
          onSelectOutfit={(outfitId, labelBn) => {
            updateSave((prev) => ({ ...prev, casualOutfitId: outfitId }));
            showToast(`পোশাকের রঙ পরিবর্তন: ${labelBn}`);
          }}
          onClose={() => setHostelDecorOpen(false)}
        />
      )}

      {quickGuideOpen && viewMode === '2d' && modal.type === 'none' && !menuOpen && (
        <QuickGuideCard
          onDismiss={() => {
            setQuickGuideOpen(false);
            updateSave((prev) => ({ ...prev, quickGuideSeen: true }));
          }}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
