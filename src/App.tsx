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
} from 'lucide-react';
import { GAME_ASSETS } from './game/assets';
import {
  getNpcVoiceGender,
  sfx,
  setAudioMuted,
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
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallBanner';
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

interface PatrolPeer extends RoamingPeer {
  minX: number;
  maxX: number;
  speed: number;
  dir: 1 | -1;
  roamY: number;
  seatX: number;
  seatY: number;
}

function createRoamingPeers(): PatrolPeer[] {
  return [
    {
      id: 'peer_aritra',
      name: 'Aritra',
      x: 780,
      y: 582,
      roamY: 582,
      seatX: 650,
      seatY: 292,
      minX: 280,
      maxX: 1520,
      speed: 58,
      dir: 1,
      facing: 'right',
      walkPhase: 0,
      appearance: {
        skin: '#D6A47C',
        hair: '#1E293B',
        hairStyle: 'short',
        top: '#0F766E',
        bottom: '#1E293B',
        accent: '#5EEAD4',
        outfit: 'shirt_pants',
        hasBackpack: true,
        propInHand: 'notebook',
      },
    },
    {
      id: 'peer_tania',
      name: 'Tania',
      x: 1740,
      y: 582,
      roamY: 582,
      seatX: 716,
      seatY: 292,
      minX: 1320,
      maxX: 2300,
      speed: 50,
      dir: -1,
      facing: 'left',
      walkPhase: 1.4,
      appearance: {
        skin: '#E0B28B',
        hair: '#1C1917',
        hairStyle: 'bun',
        top: '#9D174D',
        bottom: '#FAF7F0',
        accent: '#FBCFE8',
        outfit: 'kurti_dupatta',
        hasBackpack: true,
      },
    },
    {
      id: 'peer_ritam',
      name: 'Ritam',
      x: 1120,
      y: 942,
      roamY: 942,
      seatX: 908,
      seatY: 292,
      minX: 900,
      maxX: 1560,
      speed: 44,
      dir: 1,
      facing: 'right',
      walkPhase: 2.2,
      appearance: {
        skin: '#C8956C',
        hair: '#0F172A',
        hairStyle: 'parted',
        top: '#1D4ED8',
        bottom: '#334155',
        accent: '#DBEAFE',
        outfit: 'shirt_pants',
        hasGlasses: true,
        propInHand: 'notebook',
      },
    },
    {
      id: 'peer_mousumi',
      name: 'Mousumi',
      x: 980,
      y: 1212,
      roamY: 1212,
      seatX: 974,
      seatY: 292,
      minX: 380,
      maxX: 1960,
      speed: 54,
      dir: 1,
      facing: 'right',
      walkPhase: 0.7,
      appearance: {
        skin: '#D9A983',
        hair: '#1F2937',
        hairStyle: 'bob',
        top: '#B45309',
        bottom: '#FEF3C7',
        accent: '#FDE68A',
        outfit: 'kurti_dupatta',
        hasBackpack: true,
      },
    },
  ];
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
  const [toast, setToast] = useState<string | null>(null);
  const [nearestNpcId, setNearestNpcId] = useState<string | null>(null);
  const [nearestPeerId, setNearestPeerId] = useState<string | null>(null);
  const [speakingTag, setSpeakingTag] = useState<string>('');
  const [vmActive, setVmActive] = useState<boolean>(false);
  const [compassInfo, setCompassInfo] = useState<{ label: string; angleDeg: number; distM: number } | null>(null);
  const [breakGameSec, setBreakGameSec] = useState<number>(BREAK_GAME_SECONDS);
  const [classElapsedSec, setClassElapsedSec] = useState<number>(0);
  const [pendingVerifiedStudent, setPendingVerifiedStudent] = useState<AuthorizedStudentRecord | null>(null);
  const autoTalkBlockedRef = useRef<Set<string>>(new Set());
  const autoTalkCooldownUntilRef = useRef<number>(0);
  const classBellStartedAtRef = useRef<number>(0);
  const lateCheckedForPeriodRef = useRef<boolean>(false);
  const onTimeAwardedForPeriodRef = useRef<boolean>(false);
  const lastRoomIdForAudioRef = useRef<string>('');
  const roomLectureAutoPlayedKeyRef = useRef<string>('');
  const lastNearestPeerIdRef = useRef<string | null>(null);
  const lastCompassTickRef = useRef<number>(0);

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

    return NPCS.map((npc) => {
      if (npc.id === 'prof_aparna' && classTeacher) {
        return {
          ...npc,
          name: classTeacher.name,
          role: classTeacher.role,
          roomId: 'room101',
          x: 810,
          y: 192,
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
  }, [activeQuest, save?.bellPhase, save?.currentClassTeacherId, save?.currentSemester]);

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
      setAudioMuted(save.muted);
      setPrefLang(save.language);
    }
  }, [save?.muted, save?.language]);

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

  // STRICT ROOM-ONLY LIVE LECTURE AUDIO: auto-speaks inside Room 101 class OR any of the 7 lecture rooms, stops immediately on exit!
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

    const inActiveClassroom = curRoom === 'room101' && save.bellPhase === 'class_active';
    const roomLecture = ROOM_AUDIO_LECTURES[curRoom];

    // Leaving a room immediately kills its lecture audio
    if (prevRoom && prevRoom !== curRoom) {
      if (speakingTag.startsWith('room_live_') || speakingTag.startsWith('room_lecture_')) {
        stopLectureSpeech();
      }
      roomLectureAutoPlayedKeyRef.current = '';
    }

    if (!inActiveClassroom && !roomLecture) {
      if (speakingTag.startsWith('room_live_') || speakingTag.startsWith('room_lecture_')) {
        stopLectureSpeech();
      }
      return;
    }

    if (inActiveClassroom) {
      const teacher =
        CLASS_FACULTY_POOL.find((f) => f.id === save.currentClassTeacherId) || CLASS_FACULTY_POOL[0];
      const playKey = `cls_${save.currentSemester || 1}_${save.classesDoneInSem || 0}_${teacher.id}`;
      if (roomLectureAutoPlayedKeyRef.current !== playKey && modal.type === 'none') {
        roomLectureAutoPlayedKeyRef.current = playKey;
        const narration = [
          `${teacher.name.en}। ${teacher.subject.bn}।`,
          teacher.lecture.unitSummary.bn,
          ...teacher.lecture.keyPoints.map((pt, idx) => `${idx + 1}। ${pt.bn}`),
        ].join(' ');
        speakLecture(narration, `room_live_${teacher.id}`, 'bn', teacher.gender);
      }
      return;
    }

    if (roomLecture && modal.type === 'none') {
      const sem = (save.currentSemester || 1) as Semester;
      const roomFaculty = getSemesterRoomFacultyByRoomId(sem, curRoom);
      const voiceGender = roomFaculty ? roomFaculty.gender : roomLecture.voiceGender;
      const playKey = `rm_${curRoom}_s${sem}`;
      if (roomLectureAutoPlayedKeyRef.current !== playKey) {
        roomLectureAutoPlayedKeyRef.current = playKey;
        speakLecture(
          `${roomLecture.title}। ${roomLecture.narration.bn}`,
          `room_lecture_${curRoom}`,
          'bn',
          voiceGender
        );
      }
    }
  }, [
    portalMode,
    screen,
    save?.currentRoomId,
    save?.bellPhase,
    save?.currentClassTeacherId,
    save?.currentSemester,
    save?.classesDoneInSem,
    save?.muted,
    save?.language,
    modal.type,
    speakingTag,
  ]);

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
    setModal({ type: 'none' });
    autoTalkBlockedRef.current.clear();
    setScreen('PLAYING');
    showToast(`স্বাগতম ${name}! প্রথম ১০ মিনিটের ক্লাসের কাউন্টডাউন শুরু হয়েছে।`);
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
    setAudioMuted(nextMuted);
    updateSave((p) => ({ ...p, muted: nextMuted }));
  };

  // Trigger interaction with an NPC
  const interactWithNpc = useCallback(
    (npc: NpcDef) => {
      const currentSave = saveRef.current;
      if (!currentSave) return;
      sfx.talk();
      tapTargetRef.current = null;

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
          if (line.speakerId === npc.id) {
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

  // Keyboard Listeners
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const onDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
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
  }, [screen, handlePrimaryAction]);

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

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const vw = Math.max(300, rect.width);
      const vh = Math.max(300, rect.height);
      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Responsive zoom so characters & full top rooms stay crisp and clearly visible on phones
      const targetZoom = vw < 430 ? 0.68 : vw < 640 ? 0.76 : vw < 820 ? 0.86 : vw < 1100 ? 0.96 : 1.06;
      const sim = simRef.current;
      sim.zoom += (targetZoom - sim.zoom) * 0.15;

      const curSave = saveRef.current;
      const isPaused = modalRef.current.type !== 'none';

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

      // Apply movement with clean axis-separated wall sliding
      const staminaBoost = curSave && curSave.stamina < 15 ? 0.78 : 1;
      const moveSpeed = PLAYER_SPEED * staminaBoost;
      sim.vx = ix * moveSpeed;
      sim.vy = iy * moveSpeed;

      if (mag > 0.05) {
        const nextX = sim.x + sim.vx * dt;
        const nextY = sim.y + sim.vy * dt;
        if (isWalkable(nextX, sim.y, 15)) {
          sim.x = Math.max(96, Math.min(WORLD_WIDTH - 96, nextX));
        }
        if (isWalkable(sim.x, nextY, 15)) {
          sim.y = Math.max(92, Math.min(WORLD_HEIGHT - 92, nextY));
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
          sfx.step();
          stepSoundTimerRef.current = 0.28;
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
        // Entering Room 101 during an active 10-minute scheduled class -> On-Time bonus vs Late questioning!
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

      // Classmates sit neatly at Room 101 desks during class bell, otherwise stroll outside!
      const isClassInSession = curSave?.bellPhase === 'class_active';
      for (const peer of roamingPeersRef.current) {
        if (isClassInSession) {
          peer.x += (peer.seatX - peer.x) * Math.min(1, dt * 8);
          peer.y += (peer.seatY - peer.y) * Math.min(1, dt * 8);
          peer.facing = 'up';
          peer.walkPhase = 0;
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
      for (const peer of roamingPeersRef.current) {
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

      // National Flag Vande Mataram soft instrumental (cy_flag center ≈ 1489, 743 in courtyard)
      const flagDist = Math.hypot(sim.x - 1489, sim.y - 743);
      const canPlayFlagMusic =
        sim.roomId === 'courtyard' &&
        !curSave?.muted &&
        modalRef.current.type === 'none';
      if (canPlayFlagMusic && flagDist < 128) {
        startVandeMataram();
      } else if (!canPlayFlagMusic || flagDist > 168) {
        stopVandeMataram();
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

      // Render Campus World with dynamic lighting, roaming peers, dust puffs, floating texts & monsoon rain
      const effectiveTimeOfDay = resolveTimeOfDay(
        curSave?.timeOfDay,
        activeQuestRef.current?.semester ?? (curSave && curSave.semExamsPassed.length === 4 ? 4 : 1)
      );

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
        },
        liveNpcsRef.current,
        curSave?.language || 'bn',
        activeQuestRef.current,
        completedRoomsRef.current,
        foundNpc,
        tapMarkerRef.current,
        particlesRef.current,
        elapsed,
        effectiveTimeOfDay,
        roamingPeersRef.current,
        dustPuffsRef.current,
        floatingTextsRef.current,
        curSave?.weatherSeason || 'sunny'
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

    // Did user tap on a classmate? Open interactive peer chat!
    for (const peer of roamingPeersRef.current) {
      if (Math.hypot(wx - peer.x, wy - (peer.y - 22)) < 44) {
        if (Math.hypot(sim.x - peer.x, sim.y - peer.y) < 110) {
          sfx.talk();
          setModal({ type: 'classmate_chat', peerId: peer.id });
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
      `ক্লাসের ঘণ্টা বেজেছে! ৯০ সেকেন্ডের মধ্যে Room 101-এ যাও (${nextTeacher.name.en}), নাহলে Late হবে!`
    );
  }, [updateSave, showToast, activeClassesPerSem]);

  // Real 10-minute session countdown between classes (from when the game opens!)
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

  // Track active class On-Time (0..90s), Late (90..240s), and Missed (>240s) windows!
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
          'এই ১০ মিনিটের ক্লাসে সময়ে যোগ না দেওয়ায় এটি Missed হিসেবে নথিভুক্ত হয়েছে! (-5 Confidence) পরের ক্লাস ১০ মিনিট পর।'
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
          ? `ছুটির ঘণ্টা! ক্লাস ${doneNow}/${activeClassesPerSem} শেষ (${correctCount}/${totalCount})। ১০ মিনিটের বিরতি শুরু!`
          : `Recess Bell! Period ${doneNow}/${activeClassesPerSem} done (${correctCount}/${totalCount}). Break started!`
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

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#2B3B2E] select-none touch-none">
      {/* Live 60fps Campus Canvas */}
      <canvas
        ref={canvasRef}
        onPointerDown={handleCanvasPointerDown}
        className="block h-full w-full touch-none cursor-pointer"
      />

      {/* Compact Top Game HUD (safe-area aware & slim on mobile!) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-2 pt-[max(0.4rem,env(safe-area-inset-top))] sm:px-4 sm:pt-3 flex flex-col gap-1">
        <div className="pointer-events-auto flex items-center justify-between gap-1.5 rounded-xl bg-[#13202D]/90 border border-[#D9A441]/40 backdrop-blur-md px-2 py-1.5 sm:px-4 sm:py-2 text-[#FAF7F0] shadow-lg">
          {/* Player Identity & Room */}
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={save.gender === 'male' ? GAME_ASSETS.portraitAnirban : GAME_ASSETS.portraitRiya}
              alt={save.playerName}
              referrerPolicy="no-referrer"
              onClick={() => setModal({ type: 'profile' })}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover object-top border-2 cursor-pointer shrink-0"
              style={{
                borderColor:
                  (REWARD_SHOP_ITEMS.find((i) => i.id === (save.equippedFrame || 'frame_classic')) ||
                    REWARD_SHOP_ITEMS[0]).ringColor,
              }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold leading-tight truncate">
                <span className="truncate">{currentRoom.shortTag.en}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs text-[#CBD5E1] font-mono-num">
                <span>Lv.{save.level}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-0.5 text-[#86EFAC]">
                  <Zap className="w-3 h-3" />
                  {save.stamina}%
                </span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline items-center gap-0.5 text-[#FDE68A]">
                  <Lightbulb className="inline w-3 h-3 mr-0.5 -mt-0.5" />
                  {save.hintTokens ?? 3}
                </span>
                <span className="hidden md:inline">·</span>
                <span className="hidden md:inline text-[#FDE68A]">
                  ID: {save.rollNumber} · Sem {save.currentSemester || 1}
                </span>
                {save.streak >= 2 && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-0.5 text-[#FBBF24]">
                      <Flame className="w-3 h-3" />
                      {save.streak}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Functional Toolbar — All Tabs Strictly in English */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleWeatherSeason}
              title="Toggle Monsoon / Rainy Season"
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                (save.weatherSeason || 'sunny') === 'monsoon'
                  ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                  : 'bg-white/10 hover:bg-white/20 text-[#FDE68A]'
              }`}
            >
              {(save.weatherSeason || 'sunny') === 'monsoon' ? (
                <CloudRain className="w-4 h-4 text-[#E0F2FE]" />
              ) : (
                <Sun className="w-4 h-4 text-[#FDE047]" />
              )}
              <span className="hidden xl:inline">
                {(save.weatherSeason || 'sunny') === 'monsoon' ? 'Monsoon' : 'Sunny'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'monsoon_village' })}
              title="Village Dengue & Malaria Outreach Camp"
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                (save.weatherSeason || 'sunny') === 'monsoon'
                  ? 'bg-[#0C4A6E] hover:bg-[#075985] text-[#BAE6FD]'
                  : 'bg-white/10 hover:bg-white/20 text-[#7DD3FC]'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              <span className="hidden lg:inline">Village</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'map' })}
              title="Campus Map"
              className="hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <MapIcon className="w-4 h-4 text-[#D9A441]" />
              Map
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'notebook' })}
              title="Study Notebook"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 sm:px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#93C5FD]" />
              <span className="hidden lg:inline">Notes</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'syllabus' })}
              title="Official WBUTTEPA Syllabus & Marksheet"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 sm:px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <ScrollText className="w-4 h-4 text-[#FDE68A]" />
              <span className="hidden lg:inline">Syllabus</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'govt_school' })}
              title="Govt. School Internship (Sem 3)"
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                (save.currentSemester || 1) === 3
                  ? 'bg-[#15803D] hover:bg-[#166534] text-[#FEF9C3]'
                  : 'bg-white/10 hover:bg-white/20 text-[#FAF7F0]'
              }`}
            >
              <School className="w-4 h-4 text-[#86EFAC]" />
              <span className="hidden lg:inline">School</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'study_tools' })}
              title="Study Lab: 5E LD Builder, Micro-Teaching & Mock Exam"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 sm:px-2.5 rounded-lg bg-[#D9A441]/25 hover:bg-[#D9A441]/40 border border-[#D9A441]/50 text-xs font-semibold text-[#FEF3C7] whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#FDE68A]" />
              <span className="hidden lg:inline">Lab</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'leaderboard' })}
              title="Batch Leaderboard"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-[#FDE047]" />
              <span className="hidden xl:inline">Rank</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'outreach' })}
              title="College Outreach Programs"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#5EEAD4]" />
              <span className="hidden xl:inline">Outreach</span>
            </button>
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => setModal({ type: 'sheets' })}
              title="Send Results to Google Sheets"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2 sm:px-2.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#CCFBF1]" />
              <span className="hidden sm:inline">Sheets</span>
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'profile' })}
              title="Profile & Badges"
              className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <User className="w-4 h-4 text-[#FDE68A]" />
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              title="Toggle Instruction Language"
              className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] px-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 sm:mr-1" />
              <span className="hidden sm:inline">{save.language === 'bn' ? 'EN' : 'BN'}</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              title="Mute Audio"
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              {save.muted ? <VolumeX className="w-4 h-4 text-[#94A3B8]" /> : <Volume2 className="w-4 h-4 text-[#E2E8F0]" />}
            </button>
          </div>
        </div>

        {/* Live Class Bell Schedule Bar (5 Classes -> 40% Exam -> Principal Remedial -> Next Sem) */}
        {modal.type === 'none' && (() => {
          const curSem = (save.currentSemester || 1) as Semester;
          const doneCls = save.classesDoneInSem || 0;
          const phase = save.bellPhase || 'break';
          const mm = String(Math.floor(breakGameSec / 60)).padStart(2, '0');
          const ss = String(Math.floor(breakGameSec % 60)).padStart(2, '0');
          const activeTeacher = CLASS_FACULTY_POOL.find((f) => f.id === save.currentClassTeacherId);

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
                <Bell className="w-3.5 h-3.5 text-[#FDE047] animate-bounce shrink-0" />
                <span>
                  {isLate
                    ? `Late! Join Room 101 · ${rmm}:${rss} left (${activeTeacher?.name.en || ''})`
                    : `Class Live · On-Time ${rmm}:${rss} · Room 101 (${activeTeacher?.name.en || ''})`}
                </span>
              </button>
            );
          }

          return (
            <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#1A2A3B]/90 border border-[#D9A441]/50 px-2.5 py-1.5 text-[11px] sm:text-xs text-[#FEF3C7] font-mono-num">
                <Bell className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>
                  Sem {curSem} · {doneCls}/{activeClassesPerSem} · Next Class {mm}:{ss}
                </span>
              </div>
              <button
                type="button"
                onClick={triggerClassBell}
                className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] hover:bg-[#E8B857] px-2.5 py-1.5 text-[11px] font-bold text-[#141C24] cursor-pointer"
              >
                Next Bell
              </button>
              {activeQuest && (
                <button
                  type="button"
                  onClick={() => setModal({ type: 'map' })}
                  className="hidden sm:inline-flex items-center gap-1.5 max-w-xs rounded-lg bg-[#1A2A3B]/85 border border-white/20 px-2.5 py-1.5 text-[11px] text-[#E2E8F0] truncate cursor-pointer"
                >
                  <Compass className="w-3 h-3 text-[#F59E0B] shrink-0" />
                  <span className="truncate">{activeQuest.objectiveHint[save.language]}</span>
                </button>
              )}
            </div>
          );
        })()}

        {!activeQuest && modal.type === 'none' && (
          <div className="pointer-events-auto self-start flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setModal({ type: 'certificate' })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F]/95 border border-[#D9A441] px-3 py-1.5 text-xs font-bold text-[#FEF3C7] cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#FDE68A]" />
              {save.language === 'bn' ? 'স্নাতক সনদ দেখো' : 'View Certificate'}
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'sheets' })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#065F46]/92 border border-[#6EE7B7] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#CCFBF1]" />
              {save.language === 'bn' ? 'Sheets-এ পাঠাও' : 'Export to Sheets'}
            </button>
          </div>
        )}

        {/* Festival / Event Decorative Banner */}
        {modal.type === 'none' &&
          (save.festivalTheme || 'normal') !== 'normal' &&
          (() => {
            const theme = FESTIVAL_THEMES.find((f) => f.id === save.festivalTheme);
            if (!theme || !theme.bannerText) return null;
            return (
              <div
                className="pointer-events-none self-start inline-flex items-center gap-2 rounded-lg px-3 py-1 text-[11px] font-bold text-[#141C24] shadow-md"
                style={{ backgroundColor: theme.accentHex }}
              >
                <span>{theme.bannerText}</span>
              </div>
            );
          })()}

        {/* Strict Room-Only Audio Indicator for Active Room 101 Class OR Any of the 7 Lecture Rooms */}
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
                        `${teacher.name.en}। ${teacher.subject.bn}।`,
                        teacher.lecture.unitSummary.bn,
                        ...teacher.lecture.keyPoints.map((pt, idx) => `${idx + 1}। ${pt.bn}`),
                      ].join(' ');
                      speakLecture(narration, tag, 'bn', teacher.gender);
                    }
                  }}
                  className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E]/95 border border-[#5EEAD4]/70 px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-pulse text-[#FDE047]' : ''}`} />
                  <span>
                    {isSpeaking
                      ? `Audio Live · Room 101 (${teacher.name.en}) · Stop`
                      : `Play Lecture · Room 101 (${teacher.name.en})`}
                  </span>
                </button>
              );
            }
            const lec = ROOM_AUDIO_LECTURES[save.currentRoomId];
            if (!lec) return null;
            const sem = (save.currentSemester || 1) as Semester;
            const roomFaculty = getSemesterRoomFacultyByRoomId(sem, save.currentRoomId);
            const voiceGender = roomFaculty ? roomFaculty.gender : lec.voiceGender;
            const tag = `room_lecture_${save.currentRoomId}`;
            const isSpeaking = speakingTag === tag;
            return (
              <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) {
                      stopLectureSpeech();
                    } else {
                      speakLecture(
                        `${lec.title}। ${lec.narration.bn}`,
                        tag,
                        'bn',
                        voiceGender
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E]/92 border border-[#5EEAD4]/60 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-pulse text-[#FDE047]' : ''}`} />
                  <span>
                    {isSpeaking ? `Audio Live · ${lec.roomLabel} · Stop` : `Play Audio · ${lec.roomLabel}`}
                  </span>
                </button>
                {save.currentRoomId === 'library' && (
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'library_books' })}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] px-2.5 py-1 text-[11px] font-bold text-[#141C24] cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Issue Books
                  </button>
                )}
              </div>
            );
          })()}

        {/* Soft Vande Mataram Instrumental Indicator near National Flag */}
        {modal.type === 'none' && vmActive && (
          <div className="pointer-events-none self-start inline-flex items-center gap-1.5 rounded-lg bg-[#9A3412]/92 border border-[#FDBA74]/80 px-3 py-1 text-[11px] font-bold text-[#FEF3C7] shadow-md">
            <Volume2 className="w-3.5 h-3.5 animate-pulse text-[#FDE68A]" />
            <span>♪ Vande Mataram · National Flag</span>
          </div>
        )}

        {/* Contextual Quick Action Pills for Courtyard Events, Canteen & Exam Hall */}
        {modal.type === 'none' && save.currentRoomId === 'courtyard' && (
          <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setModal({ type: 'cultural_fest' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A3412]/95 border border-[#FDE68A]/80 px-2.5 py-1 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
            >
              <Flower2 className="w-3.5 h-3.5 text-[#FDE68A]" />
              Puja & Fest
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'ptm' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D]/95 border border-[#86EFAC]/80 px-2.5 py-1 text-[11px] font-bold text-[#DCFCE7] cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#BBF7D0]" />
              PTM Roleplay
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'practicum' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#134E4A]/95 border border-[#99F6E4]/80 px-2.5 py-1 text-[11px] font-bold text-[#CCFBF1] cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#5EEAD4]" />
              EPC & Research
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'yoga' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C4A6E]/95 border border-[#7DD3FC]/80 px-2.5 py-1 text-[11px] font-bold text-[#E0F2FE] cursor-pointer"
            >
              <Wind className="w-3.5 h-3.5 text-[#7DD3FC]" />
              Yoga Break
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'story_hub', initialTab: 'story' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4C1D95]/95 border border-[#C4B5FD]/80 px-2.5 py-1 text-[11px] font-bold text-[#F5F3FF] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
              Story Mode
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'story_hub', initialTab: 'lucky' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B45309]/95 border border-[#FDE68A]/80 px-2.5 py-1 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5 text-[#FDE047]" />
              Lucky Box
            </button>
          </div>
        )}
        {modal.type === 'none' && save.currentRoomId === 'canteen' && (
          <button
            type="button"
            onClick={() => setModal({ type: 'group_quiz' })}
            className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-lg bg-[#9A3412]/95 border border-[#FDBA74] px-3 py-1 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
          >
            <Users className="w-3.5 h-3.5 text-[#FDE047]" />
            Canteen Group Quiz (+50 XP)
          </button>
        )}
        {modal.type === 'none' && save.currentRoomId === 'exam_hall' && (
          <button
            type="button"
            onClick={() => setModal({ type: 'viva' })}
            className="pointer-events-auto self-start inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A5F]/95 border border-[#D9A441] px-3 py-1 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5 text-[#FDE047]" />
            Start External Viva & Diary
          </button>
        )}
        {modal.type === 'none' &&
          ['auditorium', 'science_lab', 'music_studio', 'sports_ground'].includes(save.currentRoomId) && (
            <div className="pointer-events-auto self-start flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setModal({ type: 'story_hub', initialTab: 'story' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4C1D95]/95 border border-[#C4B5FD] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
                Play Story Chapters
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'story_hub', initialTab: 'events' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A3412]/95 border border-[#FDBA74] px-3 py-1 text-[11px] font-bold text-[#FEF3C7] cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5 text-[#FDE047]" />
                Campus Events
              </button>
              {save.currentRoomId === 'sports_ground' && (
                <button
                  type="button"
                  onClick={() => setModal({ type: 'yoga' })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D]/95 border border-[#86EFAC] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  <Wind className="w-3.5 h-3.5 text-[#BBF7D0]" />
                  Morning Yoga
                </button>
              )}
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

      {/* Floating Direction Compass Arrow (non-blocking) */}
      {modal.type === 'none' && compassInfo && (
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

      {/* Interactive Classmate Nearby Prompt Pill */}
      {modal.type === 'none' && !nearestNpc && nearestPeerId && (() => {
        const peer = roamingPeersRef.current.find((p) => p.id === nearestPeerId);
        if (!peer) return null;
        return (
          <button
            type="button"
            onClick={() => {
              sfx.talk();
              setModal({ type: 'classmate_chat', peerId: peer.id });
            }}
            className="fixed bottom-[106px] left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-[#1E3A5F]/95 border border-[#D9A441] px-4 py-2 text-xs font-bold text-[#FEF3C7] shadow-xl cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE047]" />
            <span>Chat with {peer.name}</span>
          </button>
        );
      })()}

      {/* Subtle Desktop Controls Hint (hidden on touch/mobile) */}
      {modal.type === 'none' && (
        <div className="pointer-events-none hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-10 items-center gap-3 rounded-lg bg-[#13202D]/78 border border-white/15 px-3.5 py-1.5 text-[11px] text-[#E2E8F0] font-mono-num">
          <span>WASD / Arrows · Move</span>
          <span>·</span>
          <span>Click floor / classmate · Walk or Chat</span>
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

      <OfflineIndicator />
    </div>
  );
}
