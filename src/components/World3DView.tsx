import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  BedDouble,
  Coffee,
  School,
  Compass,
  Volume2,
  MapPin,
  Users,
  ShieldCheck,
  Shirt,
  Sparkles,
  Droplets,
  CheckCircle2,
  IdCard,
  Bell,
  Layers,
  Bike,
  Star,
  ArrowUp,
  Flag,
  Building2,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import {
  animateCharacter,
  ArticulatedCharacter,
  buildCampusFountain,
  buildCampusGateArch,
  buildCanteenPavilion,
  buildCharacterModel,
  buildCollectibleStar,
  buildCollegeBuilding,
  buildCompoundWall,
  buildFlagpole,
  buildGardenBench,
  buildHostelBuilding,
  buildMissionBeacon,
  buildParkingShed,
  buildRoadVehicle,
  buildSaraswatiStatue,
  buildSecurityBooth,
  buildSportsCourt,
  buildStreetLamp,
  buildStudentScooter,
  buildTrafficSignal,
  buildVillageCluster,
  COLLEGE_FLOOR_HEIGHT,
  COLLEGE_GF_Y,
} from '../game/world3d/models';
import { BlueprintRoom, NCTE_COLLEGE_ORIGIN_Z } from '../game/world3d/collegePlan';
import { BuildingPlanModal } from './BuildingPlanModal';
import { WORLD_MISSIONS, WORLD_STARS } from '../game/world3d/missions';
import { MinimapSnapshot, RadarMinimap } from './RadarMinimap';
import {
  createBarkTexture,
  createCloudTexture,
  createCourtyardTileTexture,
  createGrassBumpTexture,
  createGrassTexture,
  createRoadBumpTexture,
  createRoadTexture,
  createSkyDomeTexture,
} from '../game/world3d/textures';
import {
  sfx,
  startWorldAmbience,
  stopWorldAmbience,
  unlockAudioOnGesture,
  updateWorldAmbience,
} from '../game/audio';
import { areCollegeNpcsOnCampus, isCanteenOpen } from '../game/dayCycle';
import { CampusStudentNpc } from '../game/studentNpcs';
import { SURROUNDING_VILLAGES, SurroundingVillage } from '../game/villagesData';
import { Semester } from '../game/types';

export type CameraPreset = 'tps' | 'street' | 'top' | 'bird' | 'orbit';

interface World3DViewProps {
  playerName: string;
  playerRollNumber: string;
  gender: 'male' | 'female';
  semester: Semester;
  clockMin: number;
  paused: boolean;
  muted: boolean;
  uniformOn: boolean;
  joystickVec: { dx: number; dy: number };
  studentNpcs: CampusStudentNpc[];
  onToggleUniform: () => void;
  onSecurityCheckSpeak: (textBn: string) => void;
  onOpenFacility: (kind: 'washroom' | 'restroom' | 'stairs') => void;
  onTriggerFlagMusic: (near: boolean) => void;
  onSleepAtBed: () => void;
  onOpenHostel: () => void;
  onOpenCanteen: () => void;
  onOpenRoomMenu: (roomId: string) => void;
  onOpenVillage: (village: SurroundingVillage) => void;
  onGreetStudent: (student: CampusStudentNpc) => void;
  onMissionReward?: (xp: number, credits: number, toastBn: string) => void;
  onSwitchTo2D: () => void;
}

interface CollisionBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  floor?: 0 | 1 | 2; // undefined = all floors
}

interface RoadVehicleState {
  mesh: THREE.Group;
  lane: 'east' | 'west';
  speed: number;
  baseSpeed: number;
  x: number;
  z: number;
  kind: 'car' | 'bus' | 'police';
  redLight?: THREE.MeshBasicMaterial;
  blueLight?: THREE.MeshBasicMaterial;
  beamMat: THREE.MeshBasicMaterial;
}

interface Waypoint {
  x: number;
  y: number;
  z: number;
}

interface TeacherAgent {
  name: string;
  roomLabel: string;
  roomId: string;
  char: ArticulatedCharacter;
  staffPos: Waypoint;
  classPath: Waypoint[]; // from Staff Room → Stairs → Classroom
  pos: THREE.Vector3;
  yaw: number;
  pathIdx: number;
  targetMode: 'staff' | 'class';
}

const COLLEGE_ORIGIN_Z = NCTE_COLLEGE_ORIGIN_Z;
const FLOOR_Y: [number, number, number] = [
  COLLEGE_GF_Y,
  COLLEGE_GF_Y + COLLEGE_FLOOR_HEIGHT,
  COLLEGE_GF_Y + COLLEGE_FLOOR_HEIGHT * 2,
];

const CAMERA_PRESETS: Record<
  CameraPreset,
  { label: string; dist: number; pitch: number; lookY: number; fov: number }
> = {
  tps: { label: 'TPS Chase', dist: 14, pitch: 0.4, lookY: 2.1, fov: 56 },
  street: { label: 'Street View', dist: 10, pitch: 0.14, lookY: 2.8, fov: 62 },
  top: { label: 'Top-Down', dist: 32, pitch: 1.32, lookY: 0.6, fov: 50 },
  bird: { label: "Bird's Eye", dist: 78, pitch: 0.85, lookY: 1.5, fov: 54 },
  orbit: { label: 'Drone Orbit', dist: 58, pitch: 0.44, lookY: 5.5, fov: 52 },
};

const QUICK_SPOTS: Array<{ id: string; label: string; x: number; z: number; floor?: 0 | 1 | 2 }> = [
  { id: 'principal', label: 'Principal', x: -20.5, z: COLLEGE_ORIGIN_Z + 4.8, floor: 0 },
  { id: 'staff', label: 'Staff Room', x: 20.8, z: COLLEGE_ORIGIN_Z + 8.5, floor: 0 },
  { id: 'library', label: '1F Library', x: -20.8, z: COLLEGE_ORIGIN_Z + 4.8, floor: 1 },
  { id: 'ict', label: '1F ICT Lab', x: -18.8, z: COLLEGE_ORIGIN_Z - 8.5, floor: 1 },
  { id: 'hall', label: '2F Auditorium', x: 11.0, z: COLLEGE_ORIGIN_Z - 8.5, floor: 2 },
  { id: 'sports', label: 'Sports', x: -44, z: 6, floor: 0 },
  { id: 'parking', label: 'Parking', x: -15, z: 22.8, floor: 0 },
  { id: 'security', label: 'Security', x: 4.0, z: 10.2, floor: 0 },
  { id: 'saraswati', label: 'Saraswati', x: -20, z: 22.8, floor: 0 },
  { id: 'flag', label: 'Flag', x: 20, z: 22.8, floor: 0 },
  { id: 'fountain', label: 'Fountain', x: 0, z: 21.5, floor: 0 },
  { id: 'hostel', label: 'Hostel Bed', x: 42.8, z: -1.4, floor: 0 },
  { id: 'canteen', label: 'Canteen', x: -42, z: 21.5, floor: 0 },
  { id: 'chaitanyapur', label: 'Chaitanyapur', x: -102, z: 22, floor: 0 },
  { id: 'bajitpur', label: 'Bajitpur', x: -82, z: -78, floor: 0 },
  { id: 'uttar_kalinagar', label: 'U. Kalinagar', x: 108, z: 8, floor: 0 },
  { id: 'bhupatinagar', label: 'Bhupatinagar', x: -66, z: 112, floor: 0 },
  { id: 'uttar_ranichak', label: 'U. Ranichak', x: 86, z: 106, floor: 0 },
];

// Reusable math helpers outside render loop (zero GC!)
const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _sunColorDay = new THREE.Color('#FFF6E5');
const _sunColorSunset = new THREE.Color('#FDBA74');
const _sunColorNight = new THREE.Color('#93C5FD');
const _skyDay = new THREE.Color('#87CEEB');
const _skySunset = new THREE.Color('#F59E0B');
const _skyNight = new THREE.Color('#0F172A');
const _skyTmp = new THREE.Color();

export function World3DView({
  playerName,
  playerRollNumber,
  gender,
  semester,
  clockMin,
  paused,
  muted,
  uniformOn,
  joystickVec,
  studentNpcs,
  onToggleUniform,
  onSecurityCheckSpeak,
  onOpenFacility,
  onTriggerFlagMusic,
  onSleepAtBed,
  onOpenHostel,
  onOpenCanteen,
  onOpenRoomMenu,
  onOpenVillage,
  onGreetStudent,
  onMissionReward,
  onSwitchTo2D,
}: World3DViewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [camPreset, setCamPreset] = useState<CameraPreset>('tps');
  const [dockOpen, setDockOpen] = useState(true);
  const [planOpen, setPlanOpen] = useState(false);
  const [playerFloor, setPlayerFloor] = useState<0 | 1 | 2>(0);
  const [classBellActive, setClassBellActive] = useState(false); // false = break (teachers in Staff Room!), true = class time (teachers walk to classrooms!)
  const [securityVerified, setSecurityVerified] = useState(false);
  const [securityCardOpen, setSecurityCardOpen] = useState(false);
  const [ridingScooter, setRidingScooter] = useState(false);
  const [speedKmh, setSpeedKmh] = useState(0);
  const [sprintEnergy, setSprintEnergy] = useState(100);
  const [contextLost, setContextLost] = useState(false);
  const [missionIdx, setMissionIdx] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('bed_mission_idx_3d') || '0');
      return Number.isFinite(saved) ? Math.max(0, Math.min(WORLD_MISSIONS.length, saved)) : 0;
    } catch {
      return 0;
    }
  });
  const [missionDistM, setMissionDistM] = useState(0);
  const [collectedStars, setCollectedStars] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('bed_stars_3d') || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });
  const [pickupBanner, setPickupBanner] = useState<string | null>(null);
  const [nearPrompt, setNearPrompt] = useState<
    | null
    | { type: 'bed' }
    | { type: 'scooter' }
    | { type: 'security' }
    | { type: 'saraswati' }
    | { type: 'washroom' }
    | { type: 'sick_room' }
    | { type: 'principal_office' }
    | { type: 'sports' }
    | { type: 'staff_room' }
    | { type: 'classroom'; roomId: string; label: string; teacher: string }
    | { type: 'canteen' }
    | { type: 'flag' }
    | { type: 'village'; village: SurroundingVillage }
    | { type: 'student'; student: CampusStudentNpc }
  >(null);

  const camPresetRef = useRef<CameraPreset>(camPreset);
  camPresetRef.current = camPreset;
  const clockMinRef = useRef(clockMin);
  clockMinRef.current = clockMin;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const uniformRef = useRef(uniformOn);
  uniformRef.current = uniformOn;
  const secVerifiedRef = useRef(securityVerified);
  secVerifiedRef.current = securityVerified;
  const classBellRef = useRef(classBellActive);
  classBellRef.current = classBellActive;
  const joyRef = useRef(joystickVec);
  joyRef.current = joystickVec;
  const studentDataRef = useRef(studentNpcs);
  studentDataRef.current = studentNpcs;
  const callbacksRef = useRef({
    onTriggerFlagMusic,
    onSleepAtBed,
    onOpenHostel,
    onOpenCanteen,
    onOpenRoomMenu,
    onOpenVillage,
    onGreetStudent,
    onSecurityCheckSpeak,
    onOpenFacility,
    onMissionReward,
  });
  callbacksRef.current = {
    onTriggerFlagMusic,
    onSleepAtBed,
    onOpenHostel,
    onOpenCanteen,
    onOpenRoomMenu,
    onOpenVillage,
    onGreetStudent,
    onSecurityCheckSpeak,
    onOpenFacility,
    onMissionReward,
  };

  const ridingRef = useRef(false);
  ridingRef.current = ridingScooter;
  const missionIdxRef = useRef(missionIdx);
  missionIdxRef.current = missionIdx;
  const collectedStarsRef = useRef<Set<string>>(new Set(collectedStars));
  const scooterPosRef = useRef({ x: -15, z: 22.8, yaw: Math.PI / 2, speed: 0 });
  const jumpRef = useRef({ yOffset: 0, vy: 0, grounded: true, trigger: false });
  const sprintEnergyRef = useRef(100);
  const minimapDataRef = useRef<MinimapSnapshot>({
    playerX: 0,
    playerZ: 25,
    playerYaw: Math.PI,
    playerFloor: 0,
    scooterX: -15,
    scooterZ: 22.8,
    riding: false,
    mission: WORLD_MISSIONS[0] ? { x: WORLD_MISSIONS[0].x, z: WORLD_MISSIONS[0].z, floor: WORLD_MISSIONS[0].floor } : null,
    stars: WORLD_STARS.map((s) => ({ x: s.x, z: s.z, collected: false })),
    vehicles: [],
  });
  const pickupTimerRef = useRef<number | null>(null);

  const flashBanner = (msg: string) => {
    setPickupBanner(msg);
    if (pickupTimerRef.current) window.clearTimeout(pickupTimerRef.current);
    pickupTimerRef.current = window.setTimeout(() => setPickupBanner(null), 3200);
  };

  const advanceMission = (id: string) => {
    const cur = WORLD_MISSIONS[missionIdxRef.current];
    if (!cur || cur.id !== id) return;
    const next = missionIdxRef.current + 1;
    missionIdxRef.current = next;
    setMissionIdx(next);
    try {
      localStorage.setItem('bed_mission_idx_3d', String(next));
    } catch {
      // ignore storage errors
    }
    sfx.missionComplete();
    callbacksRef.current.onMissionReward?.(
      cur.xpReward,
      cur.creditReward,
      `মিশন সম্পন্ন! +${cur.xpReward} XP · +${cur.creditReward} Cr`
    );
    flashBanner(`✓ ${cur.titleBn} (+${cur.xpReward} XP)`);
  };

  const triggerJump = () => {
    if (ridingRef.current || !jumpRef.current.grounded) return;
    jumpRef.current.vy = 8.4;
    jumpRef.current.grounded = false;
    sfx.jump();
  };

  const toggleRideScooter = () => {
    if (playerPosRef.current.floor > 0) {
      flashBanner('স্কুটার বাইরে নিচতলার ক্যাম্পাসে রাখা আছে!');
      return;
    }
    sfx.mountToggle();
    setRidingScooter((prev) => {
      const next = !prev;
      if (next) {
        // Bring scooter neatly under player if nearby or jump right onto it
        const sx = scooterPosRef.current.x;
        const sz = scooterPosRef.current.z;
        if (Math.hypot(playerPosRef.current.x - sx, playerPosRef.current.z - sz) > 8) {
          teleportRef.current = { x: sx, z: sz, floor: 0 };
        }
        flashBanner('ই-স্কুটার চালু! WASD চালাও · H হর্ন');
      } else {
        scooterPosRef.current.x = playerPosRef.current.x;
        scooterPosRef.current.z = playerPosRef.current.z;
        scooterPosRef.current.yaw = playerPosRef.current.yaw;
        scooterPosRef.current.speed = 0;
        setSpeedKmh(0);
        flashBanner('স্কুটার পার্ক করা হয়েছে');
      }
      return next;
    });
  };

  const playerPosRef = useRef<{ x: number; y: number; z: number; yaw: number; floor: 0 | 1 | 2 }>({
    x: 0,
    y: 0,
    z: 25,
    yaw: Math.PI,
    floor: 0,
  });
  const camAngleRef = useRef({ yaw: 0, pitch: CAMERA_PRESETS.tps.pitch, dist: CAMERA_PRESETS.tps.dist });
  const teleportRef = useRef<{ x: number; z: number; floor: 0 | 1 | 2 } | null>(null);
  const promptedSecurityWarnRef = useRef(false);
  const eastStairTipAtRef = useRef(0);

  const jumpTo = (x: number, z: number, floor: 0 | 1 | 2 = 0) => {
    teleportRef.current = { x, z, floor };
  };

  const jumpToFloor = (fl: 0 | 1 | 2) => {
    sfx.click();
    if (fl === 0) jumpTo(0, COLLEGE_ORIGIN_Z - 7.5, 0);
    else if (fl === 1) jumpTo(0, COLLEGE_ORIGIN_Z - 7.5, 1);
    else jumpTo(11.0, COLLEGE_ORIGIN_Z - 7.5, 2);
  };

  const handleSelectBlueprintRoom = (room: BlueprintRoom) => {
    sfx.click();
    jumpTo(room.spawnX, room.spawnZ, room.floor);
    flashBanner(`${room.nameBn} (${room.floor === 0 ? 'GF' : `${room.floor}F`})`);
  };

  const toggleClassBell = () => {
    sfx.bell();
    setClassBellActive((prev) => {
      const next = !prev;
      if (next) advanceMission('m_staff_bell');
      onSecurityCheckSpeak(
        next
          ? 'ক্লাসের ঘণ্টা বেজে গেছে! সব শিক্ষক এখন স্টাফ রুম থেকে বেরিয়ে সিঁড়ি দিয়ে নিজের নিজের ক্লাসরুমে যাচ্ছেন।'
          : 'টিফিনের ঘণ্টা বেজেছে! সব শিক্ষক এখন ক্লাস থেকে নেমে স্টাফ রুমে ফিরে আসছেন।'
      );
      return next;
    });
  };

  const handleSecurityVerify = () => {
    if (!uniformOn) {
      onSecurityCheckSpeak('আরে দাঁড়াও! তুমি তো এখনো কলেজের ড্রেস পরোনি। আগে কলেজ ইউনিফর্ম পরে নাও, তারপর ভেতরে যাও।');
      return;
    }
    setSecurityVerified(true);
    setSecurityCardOpen(false);
    advanceMission('m_security');
    onSecurityCheckSpeak('বেশ ভালো! তোমার কলেজ ড্রেস আর আইডেন্টিটি কার্ড ঠিক আছে। এখন তুমি ভেতরে ঢুকে সিঁড়ি দিয়ে সব ফ্লোরে যেতে পারো।');
  };

  const handlePranamSaraswati = () => {
    sfx.templeBell();
    advanceMission('m_saraswati');
    onSecurityCheckSpeak('মা সরস্বতীর আশীর্বাদ তোমার সঙ্গে থাকুক। বিদ্যা, বিনয় আর জ্ঞানে সমৃদ্ধ হও।');
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#B5CFE3');
    scene.fog = new THREE.FogExp2('#C7DCEB', 0.0038);

    const camera = new THREE.PerspectiveCamera(
      CAMERA_PRESETS.tps.fov,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.5,
      460
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight('#DBEAFE', '#4D6B3C', 0.72);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#FFF6E5', 2.15);
    sunLight.position.set(48, 72, 42);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -95;
    sunLight.shadow.camera.right = 95;
    sunLight.shadow.camera.top = 95;
    sunLight.shadow.camera.bottom = -95;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    // Atmospheric Real-World Sky Gradient Dome
    const skyTexDay = createSkyDomeTexture('day');
    const skyTexSunset = createSkyDomeTexture('sunset');
    const skyTexNight = createSkyDomeTexture('night');
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTexDay, side: THREE.BackSide, depthWrite: false, fog: false });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(330, 24, 16), skyMat));
    let currentSkyMode: 'day' | 'sunset' | 'night' = 'day';

    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(11, 24),
      new THREE.MeshBasicMaterial({ color: '#FFF7D6', fog: false })
    );
    sunDisc.position.set(110, 130, -195);
    sunDisc.lookAt(0, 0, 0);
    scene.add(sunDisc);

    // Soft floating Bengal clouds
    const cloudTex = createCloudTexture();
    const cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
    });
    const clouds: Array<{ mesh: THREE.Mesh; speed: number }> = [];
    for (let i = 0; i < 14; i++) {
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(42 + (i % 4) * 14, 19 + (i % 3) * 6), cloudMat);
      cm.position.set(-200 + ((i * 31) % 400), 70 + (i % 5) * 9, -180 + ((i * 53) % 300));
      cm.lookAt(0, 70, 0);
      scene.add(cm);
      clouds.push({ mesh: cm, speed: 1.4 + (i % 4) * 0.45 });
    }

    // Infinite natural grass terrain with bump map
    const groundTex = createGrassTexture(maxAniso);
    const groundBump = createGrassBumpTexture(maxAniso);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(560, 560),
      new THREE.MeshStandardMaterial({
        map: groundTex,
        bumpMap: groundBump,
        bumpScale: 0.08,
        roughness: 0.96,
        metalness: 0,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // ===== MASSIVE GRAND NCTE CAMPUS PLAZA (120m × 65m: x -60..60, z -36..29!) =====
    const plazaTex = createCourtyardTileTexture(maxAniso);
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(120, 0.08, 65),
      new THREE.MeshStandardMaterial({ map: plazaTex, roughness: 0.86 })
    );
    plaza.position.set(0, 0.04, -3.5);
    plaza.receiveShadow = true;
    scene.add(plaza);

    // Decorative green campus lawns framing Saraswati Mandap & Flag Stand
    const lawnMat = new THREE.MeshStandardMaterial({ color: '#456B38', roughness: 0.94 });
    [-20, 20].forEach((lx) => {
      const lawn = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 12), lawnMat);
      lawn.position.set(lx, 0.07, 17);
      lawn.receiveShadow = true;
      scene.add(lawn);
    });

    // Grand Central Courtyard Water Fountain & Flanking Garden Benches
    const fountain = buildCampusFountain();
    fountain.position.set(0, 0, 16);
    scene.add(fountain);
    [
      { x: -8, z: 16, ry: Math.PI / 2 },
      { x: 8, z: 16, ry: -Math.PI / 2 },
      { x: 0, z: 8, ry: 0 },
    ].forEach((b) => {
      const bench = buildGardenBench();
      bench.position.set(b.x, 0, b.z);
      bench.rotation.y = b.ry;
      scene.add(bench);
    });

    // Sports Court (Volleyball / Badminton — Far West!)
    const sportsCourt = buildSportsCourt();
    sportsCourt.position.set(-44, 0, -2);
    scene.add(sportsCourt);

    // Student E-Scooter Parking Shed (South-West beside Gate)
    const parkingShed = buildParkingShed();
    parkingShed.position.set(-15, 0, 22.8);
    scene.add(parkingShed);

    // Grand Iron College Entrance Gate Arch off Balughata Road!
    const gateArch = buildCampusGateArch();
    gateArch.position.set(0, 0, 28.4);
    scene.add(gateArch);

    // Full Perimeter Campus Compound Wall (cream masonry + terracotta cap + iron grills!)
    const compoundWall = buildCompoundWall();
    scene.add(compoundWall);

    // Decorative Brick Walkways & Curbs connecting Gate → Fountain → College → Sports → Hostel → Canteen!
    const walkMat = new THREE.MeshStandardMaterial({ color: '#A5634A', roughness: 0.88 });
    const addWalkway = (w: number, d: number, x: number, z: number) => {
      const wm = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), walkMat);
      wm.position.set(x, 0.085, z);
      wm.receiveShadow = true;
      scene.add(wm);
    };
    addWalkway(6.6, 10.5, 0, 25.0);      // Gate driveway into Fountain plaza
    addWalkway(5.4, 24.0, 0, -2.0);      // Fountain → College Portico grand avenue
    addWalkway(46.0, 3.6, -23, 4.0);     // West avenue toward Sports Court
    addWalkway(46.0, 3.6, 23, 4.0);      // East avenue toward Hostel
    addWalkway(3.2, 14.0, -42, 11.0);    // North-South spur from West avenue → Canteen
    addWalkway(3.2, 6.0, -44, 1.0);      // Spur into Sports Court

    // Low ornamental garden hedges framing Saraswati & National Flag lawns
    const hedgeMat = new THREE.MeshStandardMaterial({ color: '#2F5226', roughness: 0.92 });
    [-20, 20].forEach((lx) => {
      [11.2, 22.8].forEach((hz) => {
        const h = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.42, 0.46), hedgeMat);
        h.position.set(lx, 0.21, hz);
        h.castShadow = true;
        scene.add(h);
      });
    });

    // Weathered Asphalt Highway Roads + raised concrete sidewalk curbs (100% OUTSIDE campus walls!)
    const roadTex = createRoadTexture(maxAniso);
    const roadBump = createRoadBumpTexture(maxAniso);
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      bumpMap: roadBump,
      bumpScale: 0.055,
      roughness: 0.9,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const curbMat = new THREE.MeshStandardMaterial({ color: '#9CA3AF', roughness: 0.88, metalness: 0.04 });
    // Split North sidewalk curb cleanly around the Grand Gate driveway (-6.4..+6.4)
    const curbNW = new THREE.Mesh(new THREE.BoxGeometry(126, 0.22, 0.85), curbMat);
    curbNW.position.set(-69.4, 0.11, 29.0);
    const curbNE = new THREE.Mesh(new THREE.BoxGeometry(126, 0.22, 0.85), curbMat);
    curbNE.position.set(69.4, 0.11, 29.0);
    const curbS = new THREE.Mesh(new THREE.BoxGeometry(270, 0.22, 0.85), curbMat);
    curbS.position.set(0, 0.11, 39.0);
    scene.add(curbNW, curbNE, curbS);
    const addRoadSegment = (x1: number, z1: number, x2: number, z2: number, width = 6.2) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const rMesh = new THREE.Mesh(new THREE.PlaneGeometry(width, Math.hypot(dx, dz)), roadMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.rotation.z = -Math.atan2(dx, dz);
      rMesh.position.set((x1 + x2) / 2, 0.11, (z1 + z2) / 2);
      rMesh.receiveShadow = true;
      scene.add(rMesh);
    };
    // Main Balughata Highway along South edge of campus (z = 34)
    addRoadSegment(-135, 34, 135, 34, 9.6);
    // Exterior Village Roads (NEVER enter the walled campus x:-60..60, z:-36..29!)
    addRoadSegment(-78, 34, -78, -56, 6.2);   // West Ring Road
    addRoadSegment(-78, 18, -102, 18, 5.8);   // → Chaitanyapur
    addRoadSegment(-78, -56, -82, -82, 5.8);  // → Bajitpur
    addRoadSegment(78, 34, 78, 4, 6.2);       // East Ring Road
    addRoadSegment(78, 4, 108, 4, 5.8);       // → Uttar Kalinagar
    addRoadSegment(-42, 34, -66, 98, 5.8);    // → Bhupatinagar (South of highway)
    addRoadSegment(48, 34, 86, 92, 5.8);      // → Uttar Ranichak (South of highway)

    const stripeMat = new THREE.MeshBasicMaterial({ color: '#F8FAFC' });
    for (let sx = -2.2; sx <= 2.2; sx += 0.9) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 7.6), stripeMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.125, 34);
      scene.add(stripe);
    }

    // ===== HERO U-SHAPED 3-STOREY NCTE HERITAGE COLLEGE BUILDING AT (0, 0, -18) =====
    const OZ = COLLEGE_ORIGIN_Z;
    const colliders: CollisionBox[] = [];
    const { group: college, windowMats: collegeWinMats, ceilingFans, roomColliders } = buildCollegeBuilding(maxAniso);
    college.position.set(0, 0, OZ);
    scene.add(college);

    // Campus Perimeter Compound Wall Colliders (open at Grand Gate x: -6.2..+6.2, z: 28.4)
    colliders.push({ minX: -60.5, maxX: 60.5, minZ: -36.5, maxZ: -35.5, floor: 0 });
    colliders.push({ minX: -60.5, maxX: -59.5, minZ: -36.5, maxZ: 28.8, floor: 0 });
    colliders.push({ minX: 59.5, maxX: 60.5, minZ: -36.5, maxZ: 28.8, floor: 0 });
    colliders.push({ minX: -60.5, maxX: -6.4, minZ: 27.9, maxZ: 28.9, floor: 0 });
    colliders.push({ minX: 6.4, maxX: 60.5, minZ: 27.9, maxZ: 28.9, floor: 0 });

    // Outer U-shaped walls for ALL floors (North block x:-28..28 z:OZ-15..OZ-2; Wings z:OZ-2..OZ+12)
    colliders.push({ minX: -28.3, maxX: 28.3, minZ: OZ - 15.4, maxZ: OZ - 14.6 }); // North back wall
    colliders.push({ minX: -28.3, maxX: -27.6, minZ: OZ - 15.4, maxZ: OZ + 12.3 }); // Far West exterior wall
    colliders.push({ minX: 27.6, maxX: 28.3, minZ: OZ - 15.4, maxZ: OZ + 12.3 }); // Far East exterior wall
    colliders.push({ minX: -28.3, maxX: -13.9, minZ: OZ + 11.6, maxZ: OZ + 12.4 }); // West wing south gable wall
    colliders.push({ minX: 13.9, maxX: 28.3, minZ: OZ + 11.6, maxZ: OZ + 12.4 }); // East wing south gable wall

    // Exact auto-generated enclosed room wall colliders (every doorway left cleanly open!)
    for (const rc of roomColliders) {
      colliders.push({
        minX: rc.minX,
        maxX: rc.maxX,
        minZ: rc.minZ + OZ,
        maxZ: rc.maxZ + OZ,
        floor: rc.floor,
      });
    }

    // GF Interior Furniture Colliders
    colliders.push({ minX: -2.6, maxX: 2.6, minZ: OZ - 11.2, maxZ: OZ - 9.8, floor: 0 }); // Reception desk
    colliders.push({ minX: -23.1, maxX: -19.3, minZ: OZ + 1.0, maxZ: OZ + 2.6, floor: 0 }); // Principal desk
    colliders.push({ minX: 17.5, maxX: 24.5, minZ: OZ + 3.5, maxZ: OZ + 6.5, floor: 0 }); // Staff Room conference table
    // Fountain
    colliders.push({ minX: -4.2, maxX: 4.2, minZ: 11.8, maxZ: 20.2, floor: 0 });

    // Separate 2-Storey Student Hostel Building east of grand campus plaza
    const { group: hostel, bedWorldOffset, windowMats: hostelWinMats } = buildHostelBuilding(maxAniso);
    hostel.position.set(46, 0, -2);
    scene.add(hostel);
    const bedWorldPos = new THREE.Vector3(46 + bedWorldOffset.x, 0, -2 + bedWorldOffset.z);
    colliders.push({ minX: 38.4, maxX: 39.4, minZ: -7.5, maxZ: 3.5, floor: 0 });
    colliders.push({ minX: 52.6, maxX: 53.6, minZ: -7.5, maxZ: 3.5, floor: 0 });
    colliders.push({ minX: 38.4, maxX: 53.6, minZ: -7.8, maxZ: -6.6, floor: 0 });

    // Canteen Pavilion west of grand campus plaza
    const canteen = buildCanteenPavilion(maxAniso);
    canteen.position.set(-42, 0, 18);
    scene.add(canteen);
    colliders.push({ minX: -45.5, maxX: -38.5, minZ: 15.8, maxZ: 17.8, floor: 0 });

    // Courtyard Sacred MAA SARASWATI STATUE & National Flag Stand
    const saraswatiGroup = buildSaraswatiStatue();
    saraswatiGroup.position.set(-20, 0, 18);
    scene.add(saraswatiGroup);
    colliders.push({ minX: -22.6, maxX: -17.4, minZ: 15.4, maxZ: 20.6, floor: 0 });

    const { group: flagGroup, flagMesh } = buildFlagpole();
    flagGroup.position.set(20, 0, 18);
    scene.add(flagGroup);
    colliders.push({ minX: 18.2, maxX: 21.8, minZ: 16.2, maxZ: 19.8, floor: 0 });
    const flagBasePositions = flagMesh.geometry.attributes.position.array.slice(0) as Float32Array;

    // Security Guard Booth right beside the grand entrance avenue
    const secBooth = buildSecurityBooth();
    secBooth.position.set(5.8, 0, 9.5);
    scene.add(secBooth);
    colliders.push({ minX: 4.4, maxX: 7.2, minZ: 8.2, maxZ: 10.8, floor: 0 });

    // Traffic Signal Lights & Live Vehicles on Balughata Road
    const sigEast = buildTrafficSignal();
    sigEast.group.position.set(-9, 0, 29.2);
    scene.add(sigEast.group);
    const sigWest = buildTrafficSignal();
    sigWest.group.position.set(9, 0, 38.8);
    sigWest.group.rotation.y = Math.PI;
    scene.add(sigWest.group);

    const vehicles: RoadVehicleState[] = [];
    const vehicleSpecs: Array<{ kind: 'car' | 'bus' | 'police'; lane: 'east' | 'west'; x: number; speed: number; color?: string }> = [
      { kind: 'police', lane: 'east', x: -75, speed: 12.5 },
      { kind: 'car', lane: 'east', x: -34, speed: 10.5, color: '#991B1B' },
      { kind: 'bus', lane: 'east', x: 35, speed: 8.4 },
      { kind: 'car', lane: 'west', x: 82, speed: 11.0, color: '#1E40AF' },
      { kind: 'police', lane: 'west', x: 24, speed: 13.0 },
      { kind: 'car', lane: 'west', x: -45, speed: 10.2, color: '#0F766E' },
    ];
    for (const sp of vehicleSpecs) {
      const built = buildRoadVehicle(sp.kind, sp.color);
      const vz = sp.lane === 'east' ? 31.8 : 36.2;
      built.group.position.set(sp.x, 0.08, vz);
      if (sp.lane === 'west') built.group.rotation.y = Math.PI;
      scene.add(built.group);
      vehicles.push({
        mesh: built.group,
        lane: sp.lane,
        speed: sp.speed,
        baseSpeed: sp.speed,
        x: sp.x,
        z: vz,
        kind: sp.kind,
        redLight: built.redLight,
        blueLight: built.blueLight,
        beamMat: built.beamMat,
      });
    }

    // ===== RIDEABLE STUDENT E-SCOOTER (parked near grand gate!) =====
    const scooterObj = buildStudentScooter();
    scooterObj.group.position.set(scooterPosRef.current.x, 0, scooterPosRef.current.z);
    scooterObj.group.rotation.y = scooterPosRef.current.yaw;
    scene.add(scooterObj.group);

    // ===== GTA-STYLE ROTATING MISSION OBJECTIVE BEACON =====
    const missionBeacon = buildMissionBeacon();
    scene.add(missionBeacon);

    // ===== 13 COLLECTIBLE GOLDEN B.ED. KNOWLEDGE STARS =====
    const starMeshes: Array<{ id: string; x: number; y: number; z: number; xp: number; label: string; group: THREE.Group }> = WORLD_STARS.map((st) => {
      const g = buildCollectibleStar();
      g.position.set(st.x, st.y, st.z);
      g.visible = !collectedStarsRef.current.has(st.id);
      scene.add(g);
      return { ...st, group: g };
    });

    // ===== FOUNTAIN WATER SPRAY DROPLETS =====
    const sprayCount = 42;
    const sprayGeo = new THREE.BufferGeometry();
    const sprayPos = new Float32Array(sprayCount * 3);
    const sprayPhase = new Float32Array(sprayCount);
    for (let i = 0; i < sprayCount; i++) {
      sprayPhase[i] = Math.random();
      sprayPos[i * 3] = 0;
      sprayPos[i * 3 + 1] = 2.8;
      sprayPos[i * 3 + 2] = 16;
    }
    sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
    const sprayPts = new THREE.Points(
      sprayGeo,
      new THREE.PointsMaterial({ color: '#E0F2FE', size: 0.28, transparent: true, opacity: 0.85 })
    );
    scene.add(sprayPts);

    // ===== SUNLIT GOLDEN DUST MOTES / EVENING FIREFLIES =====
    const moteCount = 90;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    const moteBase = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const mx = (Math.random() - 0.5) * 140;
      const my = 1.2 + Math.random() * 11;
      const mz = -25 + Math.random() * 90;
      motePos[i * 3] = mx;
      motePos[i * 3 + 1] = my;
      motePos[i * 3 + 2] = mz;
      moteBase[i * 3] = mx;
      moteBase[i * 3 + 1] = my;
      moteBase[i * 3 + 2] = mz;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({ color: '#FEF08A', size: 0.34, transparent: true, opacity: 0.45 });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // 5 Spread-Out Surrounding Villages
    for (const v of SURROUNDING_VILLAGES) {
      const vg = buildVillageCluster(v.nameEn, v.nameBn, v.themeColor, v.hasPond, maxAniso);
      vg.position.set(v.x, 0, v.z);
      scene.add(vg);
    }

    // Streetlamps along Balughata Road
    const bulbMats: THREE.MeshBasicMaterial[] = [];
    for (let lx = -96; lx <= 96; lx += 24) {
      const { group: lamp, bulbMat } = buildStreetLamp();
      lamp.position.set(lx, 0, 29.0);
      scene.add(lamp);
      bulbMats.push(bulbMat);
    }

    // Layered Organic Multi-Lobe Bengal Trees with bark texture
    const treeCount = 120;
    const barkTex = createBarkTexture(maxAniso);
    const trunkGeo = new THREE.CylinderGeometry(0.2, 0.42, 3.6, 10);
    trunkGeo.translate(0, 1.8, 0);
    const crownMainGeo = new THREE.IcosahedronGeometry(2.1, 1);
    crownMainGeo.scale(1.18, 0.86, 1.12);
    crownMainGeo.translate(0, 4.7, 0);
    const crownSideGeo = new THREE.IcosahedronGeometry(1.55, 1);
    crownSideGeo.translate(1.35, 4.05, 0.55);
    const crownTopGeo = new THREE.IcosahedronGeometry(1.4, 1);
    crownTopGeo.translate(-1.05, 5.25, -0.5);

    const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ map: barkTex, roughness: 0.94 }), treeCount);
    const leafMat = new THREE.MeshStandardMaterial({ color: '#3F6232', roughness: 0.88 });
    const crownsMain = new THREE.InstancedMesh(crownMainGeo, leafMat, treeCount);
    const crownsSide = new THREE.InstancedMesh(crownSideGeo, leafMat, treeCount);
    const crownsTop = new THREE.InstancedMesh(crownTopGeo, leafMat, treeCount);
    trunks.castShadow = !isSoftwareGl;
    crownsMain.castShadow = !isSoftwareGl;

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    let placed = 0;
    let seed = 13;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let attempt = 0; attempt < 950 && placed < treeCount; attempt++) {
      const tx = (rand() - 0.5) * 300;
      const tz = (rand() - 0.5) * 300;
      if (Math.abs(tx) < 64 && tz > -38 && tz < 42) continue;
      if (Math.abs(tz - 34) < 11) continue;
      if (Math.abs(tx + 78) < 7 && tz > -88 && tz < 38) continue; // West Ring Road
      if (Math.abs(tx - 78) < 7 && tz > -2 && tz < 38) continue;  // East Ring Road
      if (Math.abs(tz - 18) < 6.5 && tx < -74 && tx > -110) continue; // Chaitanyapur spur
      if (Math.abs(tz - 4) < 6.5 && tx > 74 && tx < 116) continue;    // U. Kalinagar spur
      if (SURROUNDING_VILLAGES.some((v) => Math.hypot(tx - v.x, tz - v.z) < 22)) continue;
      const s = 0.84 + rand() * 0.52;
      dummy.position.set(tx, 0, tz);
      dummy.rotation.y = rand() * Math.PI * 2;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      trunks.setMatrixAt(placed, dummy.matrix);
      crownsMain.setMatrixAt(placed, dummy.matrix);
      crownsSide.setMatrixAt(placed, dummy.matrix);
      crownsTop.setMatrixAt(placed, dummy.matrix);
      tint.setHSL(0.26 + rand() * 0.06, 0.32 + rand() * 0.14, 0.25 + rand() * 0.11);
      crownsMain.setColorAt(placed, tint);
      tint.offsetHSL(0.02, -0.04, 0.04);
      crownsSide.setColorAt(placed, tint);
      tint.offsetHSL(-0.01, 0.02, 0.05);
      crownsTop.setColorAt(placed, tint);
      placed++;
    }
    trunks.count = placed;
    crownsMain.count = placed;
    crownsSide.count = placed;
    crownsTop.count = placed;
    trunks.computeBoundingSphere();
    crownsMain.computeBoundingSphere();
    crownsSide.computeBoundingSphere();
    crownsTop.computeBoundingSphere();
    scene.add(trunks, crownsMain, crownsSide, crownsTop);

    // ===== PLAYER =====
    const playerChar = buildCharacterModel({
      skin: '#D69E73',
      hair: '#1E293B',
      top: uniformRef.current ? '#F8FAFC' : gender === 'female' ? '#9D174D' : '#1D4ED8',
      bottom: uniformRef.current ? '#0F172A' : gender === 'female' ? '#FAF7F0' : '#334155',
      accent: uniformRef.current ? '#1E40AF' : '#FDE047',
      isFemale: gender === 'female',
      hasBackpack: true,
      hasIdCard: true,
      label: playerName,
      labelBg: 'rgba(23,38,54,0.88)',
    });
    scene.add(playerChar.group);
    const playerTopMat = playerChar.leftArm.material as THREE.MeshStandardMaterial;
    const playerBotMat = playerChar.leftLeg.material as THREE.MeshStandardMaterial;
    let lastUniformState = uniformRef.current;

    // ===== SECURITY KAKU, CANTEEN DIDI & PRINCIPAL DR. GOUTAM DAS =====
    const GF = FLOOR_Y[0];
    const F1 = FLOOR_Y[1];
    const F2 = FLOOR_Y[2];

    const securityKaku = buildCharacterModel({
      skin: '#C48A5E',
      hair: '#4B5563',
      top: '#C2B280',
      bottom: '#374151',
      accent: '#1E3A5F',
      isSecurity: true,
      hasIdCard: true,
      label: 'Security Kaku (ড্রেস ও আইডি চেক)',
      labelBg: 'rgba(30,58,95,0.92)',
    });
    securityKaku.group.position.set(4.0, 0, 10.2);
    scene.add(securityKaku.group);

    const bandanaChar = buildCharacterModel({
      skin: '#D8A27A',
      hair: '#1C1917',
      top: '#C2410C',
      bottom: '#FEF3C7',
      accent: '#FDE047',
      isFemale: true,
      label: 'Bandana Didi (Canteen)',
      labelBg: 'rgba(154,52,18,0.88)',
    });
    bandanaChar.group.position.set(-42, 0, 18.6);
    scene.add(bandanaChar.group);

    const principalChar = buildCharacterModel({
      skin: '#D19A6E',
      hair: '#374151',
      top: '#1E293B',
      bottom: '#FAF7F0',
      accent: '#D9A441',
      hasIdCard: true,
      label: 'Dr. Goutam Das (Principal)',
      labelBg: 'rgba(124,45,18,0.94)',
    });
    principalChar.group.position.set(-21.2, GF, OZ + 0.3);
    scene.add(principalChar.group);

    // ===== 6 REAL VERIFIED FACULTY AGENTS: EAST STAFF ROOM ↔ OPEN DOORS ↔ TWIN STAIRS ↔ 1F / 2F ROOMS! =====
    const STAFF_INSIDE = { x: 15.6, y: GF, z: OZ + 1.5 };
    const STAFF_EXIT = { x: 11.6, y: GF, z: OZ + 1.5 };
    const QUAD_CORRIDOR = { x: 0, y: GF, z: OZ - 4.0 };
    const STAIR_W_BOT = { x: -8.3, y: GF, z: OZ - 5.8 };
    const STAIR_W_TOP = { x: -8.3, y: F1, z: OZ - 14.0 };
    const CORR_1F = { x: 0, y: F1, z: OZ - 4.0 };
    const STAIR_E_BOT = { x: 8.3, y: F1, z: OZ - 5.8 };
    const STAIR_E_TOP = { x: 8.3, y: F2, z: OZ - 14.0 };

    const facultyDefs: Array<{
      name: string;
      roomLabel: string;
      roomId: string;
      isFemale?: boolean;
      top: string;
      staffSeat: Waypoint;
      doorPath: Waypoint[];
      target: Waypoint;
      is2F?: boolean;
    }> = [
      {
        name: 'Dr. Moumita Mitra',
        roomLabel: '1F · Central Library',
        roomId: 'library',
        isFemale: true,
        top: '#9A3412',
        staffSeat: { x: 18.2, y: GF, z: OZ + 2.8 },
        doorPath: [{ x: -12.6, y: F1, z: OZ + 4.8 }],
        target: { x: -20.8, y: F1, z: OZ + 4.8 },
      },
      {
        name: 'Mr. Gobinda Santra',
        roomLabel: '1F · ICT Resource Lab',
        roomId: 'ict_lab',
        top: '#0F766E',
        staffSeat: { x: 20.6, y: GF, z: OZ + 2.8 },
        doorPath: [{ x: -14.5, y: F1, z: OZ - 3.8 }, { x: -14.5, y: F1, z: OZ - 7.0 }],
        target: { x: -18.8, y: F1, z: OZ - 9.2 },
      },
      {
        name: 'Mr. Prasanta Maiti',
        roomLabel: '1F · Science & Math Lab',
        roomId: 'science_lab',
        top: '#1D4ED8',
        staffSeat: { x: 23.2, y: GF, z: OZ + 2.8 },
        doorPath: [{ x: 14.5, y: F1, z: OZ - 3.8 }, { x: 14.5, y: F1, z: OZ - 7.0 }],
        target: { x: 18.5, y: F1, z: OZ - 9.2 },
      },
      {
        name: 'Mr. Dipak Kumar Manna',
        roomLabel: '2F · Multipurpose Hall',
        roomId: 'multipurpose_hall',
        top: '#0369A1',
        staffSeat: { x: 18.2, y: GF, z: OZ + 7.2 },
        doorPath: [{ x: 14.2, y: F2, z: OZ - 3.8 }, { x: 14.2, y: F2, z: OZ - 7.0 }],
        target: { x: 13.0, y: F2, z: OZ - 9.2 },
        is2F: true,
      },
      {
        name: 'Ms. Piyali Bag',
        roomLabel: '2F · Art & Music Studio',
        roomId: 'art_music',
        isFemale: true,
        top: '#7E22CE',
        staffSeat: { x: 20.6, y: GF, z: OZ + 7.2 },
        doorPath: [{ x: -12.6, y: F2, z: OZ + 4.8 }],
        target: { x: -20.8, y: F2, z: OZ + 4.8 },
        is2F: true,
      },
      {
        name: 'Mr. Debabrata Baishnab',
        roomLabel: '2F · Exam Control Cell',
        roomId: 'exam_hall',
        top: '#374151',
        staffSeat: { x: 23.2, y: GF, z: OZ + 7.2 },
        doorPath: [{ x: 12.6, y: F2, z: OZ + 4.8 }],
        target: { x: 20.8, y: F2, z: OZ + 4.8 },
        is2F: true,
      },
    ];

    const teachers: TeacherAgent[] = facultyDefs.map((fd) => {
      const ch = buildCharacterModel({
        skin: '#D69E73',
        hair: '#1E293B',
        top: fd.top,
        bottom: fd.isFemale ? '#FAF7F0' : '#1E293B',
        accent: '#D9A441',
        isFemale: fd.isFemale,
        hasIdCard: true,
        label: fd.name,
        labelBg: 'rgba(124,45,18,0.88)',
      });
      ch.group.position.set(fd.staffSeat.x, fd.staffSeat.y, fd.staffSeat.z);
      scene.add(ch.group);

      const path: Waypoint[] = fd.is2F
        ? [fd.staffSeat, STAFF_INSIDE, STAFF_EXIT, QUAD_CORRIDOR, STAIR_W_BOT, STAIR_W_TOP, CORR_1F, STAIR_E_BOT, STAIR_E_TOP, ...fd.doorPath, fd.target]
        : [fd.staffSeat, STAFF_INSIDE, STAFF_EXIT, QUAD_CORRIDOR, STAIR_W_BOT, STAIR_W_TOP, CORR_1F, ...fd.doorPath, fd.target];
      return {
        name: fd.name,
        roomLabel: fd.roomLabel,
        roomId: fd.roomId,
        char: ch,
        staffPos: fd.staffSeat,
        classPath: path,
        pos: new THREE.Vector3(fd.staffSeat.x, fd.staffSeat.y, fd.staffSeat.z),
        yaw: 0,
        pathIdx: 0,
        targetMode: 'staff',
      };
    });

    // Village host NPCs
    const villagerChars: Array<{ v: SurroundingVillage; char: ArticulatedCharacter }> = SURROUNDING_VILLAGES.map((v) => {
      const ch = buildCharacterModel({
        skin: '#C9966E',
        hair: '#1C1917',
        top: v.themeColor,
        bottom: '#FAF7F0',
        accent: '#FEF08A',
        isFemale: v.villagerGender === 'female',
        label: `${v.villagerName} (${v.nameEn})`,
      });
      ch.group.position.set(v.x, 0.16, v.z + 8);
      scene.add(ch.group);
      return { v, char: ch };
    });

    // Roaming real-name student NPCs inside the Inner Quad & front avenues!
    const studentChars: Array<{ npc: CampusStudentNpc; char: ArticulatedCharacter; phase: number; centerX: number; centerZ: number; radius: number }> = [];
    studentDataRef.current.slice(0, 14).forEach((stu, i) => {
      const ch = buildCharacterModel({
        skin: stu.appearance.skin,
        hair: stu.appearance.hair,
        top: i % 2 === 0 ? '#F8FAFC' : stu.appearance.top,
        bottom: i % 2 === 0 ? '#0F172A' : stu.appearance.bottom,
        accent: stu.appearance.accent,
        isFemale: stu.appearance.outfit === 'kurti_dupatta' || stu.appearance.outfit === 'saree',
        hasBackpack: true,
        hasIdCard: true,
        label: stu.shortName,
        labelBg: 'rgba(15,118,110,0.82)',
      });
      const cx = i < 6 ? (i % 2 === 0 ? -6.5 : 6.5) : Math.cos((i / 8) * Math.PI * 2) * 28;
      const cz = i < 6 ? -13 + (i % 3) * 4.5 : 14 + Math.sin((i / 8) * Math.PI * 2) * 6;
      ch.group.position.set(cx, 0, cz);
      scene.add(ch.group);
      studentChars.push({ npc: stu, char: ch, phase: i * 1.1, centerX: cx, centerZ: cz, radius: i < 6 ? 2.4 : 4.2 });
    });

    if (!isSoftwareGl) renderer.compile(scene, camera);

    // ===== INPUTS & AUDIO UNLOCK =====
    const ensureAudioStarted = () => {
      unlockAudioOnGesture();
      startWorldAmbience();
    };
    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      ensureAudioStarted();
      keys.add(e.code);
      if (e.code === 'Space' && !pausedRef.current) {
        e.preventDefault();
        triggerJump();
      } else if (e.code === 'KeyF' && !pausedRef.current) {
        toggleRideScooter();
      } else if (e.code === 'KeyH' && ridingRef.current) {
        sfx.scooterHorn();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let isDragging = false;
    let lastPX = 0;
    let lastPY = 0;
    const onPointerDown = (e: PointerEvent) => {
      ensureAudioStarted();
      isDragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      camAngleRef.current.yaw -= dx * 0.0065;
      camAngleRef.current.pitch = Math.max(0.08, Math.min(1.42, camAngleRef.current.pitch + dy * 0.0055));
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camAngleRef.current.dist = Math.max(5.5, Math.min(92, camAngleRef.current.dist + e.deltaY * 0.02));
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      camera.aspect = Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ===== ANIMATION LOOP =====
    let frameId = 0;
    let lastTs = performance.now();
    let elapsed = 0;
    let lastNearKey = '';
    let wasFlagNear = false;
    let lastSigState: 'green' | 'yellow' | 'red' = 'green';
    let lastStepAt = 0;
    let lastSirenAt = 0;
    let lastFloorUI = 0;
    let lastHudTick = 0;
    let lastPreset: CameraPreset = camPresetRef.current;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
        else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      if (uniformRef.current !== lastUniformState) {
        lastUniformState = uniformRef.current;
        playerTopMat.color.set(lastUniformState ? '#F8FAFC' : gender === 'female' ? '#9D174D' : '#1D4ED8');
        playerBotMat.color.set(lastUniformState ? '#0F172A' : gender === 'female' ? '#FAF7F0' : '#334155');
      }

      const presetKey = camPresetRef.current;
      const pCfg = CAMERA_PRESETS[presetKey];
      if (presetKey !== lastPreset) {
        lastPreset = presetKey;
        camAngleRef.current.pitch = pCfg.pitch;
        camAngleRef.current.dist = pCfg.dist;
        camera.fov = pCfg.fov;
        camera.updateProjectionMatrix();
      }
      if (presetKey === 'orbit' && !isDragging) camAngleRef.current.yaw += dt * 0.14;

      if (teleportRef.current) {
        playerPosRef.current.x = teleportRef.current.x;
        playerPosRef.current.z = teleportRef.current.z;
        playerPosRef.current.floor = teleportRef.current.floor;
        playerPosRef.current.y = FLOOR_Y[teleportRef.current.floor];
        teleportRef.current = null;
      }

      let moveForward = 0;
      let moveRight = 0;
      if (!pausedRef.current) {
        if (keys.has('KeyW') || keys.has('ArrowUp')) moveForward += 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) moveForward -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) moveRight += 1;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) moveRight -= 1;
        if (Math.hypot(joyRef.current.dx, joyRef.current.dy) > 0.1) {
          moveRight += joyRef.current.dx;
          moveForward -= joyRef.current.dy;
        }
      }

      const moveLen = Math.hypot(moveForward, moveRight);
      const isRiding = ridingRef.current;
      const wantsSprint = !isRiding && (keys.has('ShiftLeft') || keys.has('ShiftRight')) && sprintEnergyRef.current > 4;
      const maxSpeed = isRiding ? 25.5 : wantsSprint ? 15.8 : 10.2;
      if (wantsSprint && moveLen > 0.05) {
        sprintEnergyRef.current = Math.max(0, sprintEnergyRef.current - dt * 24);
      } else {
        sprintEnergyRef.current = Math.min(100, sprintEnergyRef.current + dt * 15);
      }

      const prevX = playerPosRef.current.x;
      const prevZ = playerPosRef.current.z;
      const isInUShape = (tx: number, tz: number, pad = 0) => {
        const inN = Math.abs(tx) < 27.7 + pad && tz <= OZ - 1.8 + pad && tz >= OZ - 14.9 - pad;
        const inW = tx >= -27.7 - pad && tx <= -13.9 + pad && tz > OZ - 1.8 - pad && tz <= OZ + 11.7 + pad;
        const inE = tx >= 13.9 - pad && tx <= 27.7 + pad && tz > OZ - 1.8 - pad && tz <= OZ + 11.7 + pad;
        return inN || inW || inE;
      };

      let curMoveSpeed = 0;
      if (moveLen > 0.05) {
        const nf = moveForward / Math.max(1, moveLen);
        const nr = moveRight / Math.max(1, moveLen);
        const yaw = camAngleRef.current.yaw;
        const fx = -Math.sin(yaw);
        const fz = -Math.cos(yaw);
        const rx = Math.cos(yaw);
        const rz = -Math.sin(yaw);
        const vx = (fx * nf + rx * nr) * maxSpeed;
        const vz = (fz * nf + rz * nr) * maxSpeed;
        curMoveSpeed = Math.hypot(vx, vz);
        const nextX = Math.max(-135, Math.min(135, prevX + vx * dt));
        const nextZ = Math.max(-135, Math.min(135, prevZ + vz * dt));
        const curFloor = playerPosRef.current.floor;
        const blockInsideScooter = isRiding && isInUShape(nextX, nextZ, 0.7);
        const blockUpperOffSlab = curFloor > 0 && !isInUShape(nextX, nextZ, -0.2);
        const hit =
          blockInsideScooter ||
          blockUpperOffSlab ||
          colliders.some(
            (b) =>
              (b.floor === undefined || b.floor === curFloor) &&
              nextX > b.minX - 0.55 &&
              nextX < b.maxX + 0.55 &&
              nextZ > b.minZ - 0.55 &&
              nextZ < b.maxZ + 0.55
          );
        if (!hit) {
          playerPosRef.current.x = nextX;
          playerPosRef.current.z = nextZ;
        }
        const targetYaw = Math.atan2(vx, vz);
        let diff = targetYaw - playerPosRef.current.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        playerPosRef.current.yaw += diff * Math.min(1, dt * (isRiding ? 8 : 11));
      }

      // Dynamic speed FOV kick for exhilarating video-game feel!
      const targetFov = pCfg.fov + (isRiding && curMoveSpeed > 5 ? 9 : wantsSprint && curMoveSpeed > 5 ? 5 : 0);
      if (Math.abs(camera.fov - targetFov) > 0.08) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
        camera.updateProjectionMatrix();
      }

      // Spin corridor & wing ceiling fans!
      for (const fan of ceilingFans) fan.rotation.y += dt * 3.8;

      // ===== REAL WALKABLE TWIN STAIRCASES & U-SHAPE FLOOR TRANSITIONS (GF ↔ 1F ↔ 2F)! =====
      const px = playerPosRef.current.x;
      const pz = playerPosRef.current.z;
      const insideCollege = isInUShape(px, pz);
      let py = insideCollege ? FLOOR_Y[playerPosRef.current.floor] : 0;

      // West Staircase: GF ↔ 1F (x: -10.3..-6.3, z: OZ-6.0..-14.2 = -24.0..-32.2)
      const stairTopZ = OZ - 14.0;
      const stairBotZ = OZ - 6.0;
      if (px >= -10.3 && px <= -6.3 && pz <= stairBotZ && pz >= stairTopZ - 0.3 && playerPosRef.current.floor <= 1) {
        const t = Math.max(0, Math.min(1, (stairBotZ - pz) / 7.8));
        py = GF + t * COLLEGE_FLOOR_HEIGHT;
        if (t > 0.85) playerPosRef.current.floor = 1;
        else if (t < 0.15) playerPosRef.current.floor = 0;
      }
      // East Staircase: 1F ↔ 2F (x: 6.3..10.3, z: OZ-6.0..-14.2 = -24.0..-32.2)
      else if (px >= 6.3 && px <= 10.3 && pz <= stairBotZ && pz >= stairTopZ - 0.3) {
        if (playerPosRef.current.floor >= 1) {
          const t = Math.max(0, Math.min(1, (stairBotZ - pz) / 7.8));
          py = F1 + t * COLLEGE_FLOOR_HEIGHT;
          if (t > 0.85) playerPosRef.current.floor = 2;
          else if (t < 0.15) playerPosRef.current.floor = 1;
        } else if (elapsed - eastStairTipAtRef.current > 4.5) {
          eastStairTipAtRef.current = elapsed;
          flashBanner('আগে পশ্চিম সিঁড়ি (STAIR W) দিয়ে 1F-এ ওঠো বা 1F বোতাম চাপো');
        }
      }

      // Jump physics!
      if (!jumpRef.current.grounded) {
        jumpRef.current.vy -= 22.0 * dt;
        jumpRef.current.yOffset += jumpRef.current.vy * dt;
        if (jumpRef.current.yOffset <= 0) {
          jumpRef.current.yOffset = 0;
          jumpRef.current.vy = 0;
          jumpRef.current.grounded = true;
          sfx.land();
        }
      }

      playerPosRef.current.y = py;
      if (lastFloorUI !== playerPosRef.current.floor) {
        lastFloorUI = playerPosRef.current.floor;
        setPlayerFloor(playerPosRef.current.floor);
      }

      // Update Scooter position & spinning wheels when riding!
      if (isRiding) {
        scooterPosRef.current.x = playerPosRef.current.x;
        scooterPosRef.current.z = playerPosRef.current.z;
        scooterPosRef.current.yaw = playerPosRef.current.yaw;
        scooterPosRef.current.speed = curMoveSpeed;
        scooterObj.group.position.set(playerPosRef.current.x, py, playerPosRef.current.z);
        scooterObj.group.rotation.y = playerPosRef.current.yaw;
        scooterObj.frontWheel.rotation.x += curMoveSpeed * dt * 2.2;
        scooterObj.rearWheel.rotation.x += curMoveSpeed * dt * 2.2;
        playerChar.group.position.set(playerPosRef.current.x, py + 0.56, playerPosRef.current.z);
        playerChar.group.rotation.y = playerPosRef.current.yaw;
        animateCharacter(playerChar, 0, elapsed);
      } else {
        playerChar.group.position.set(playerPosRef.current.x, py + jumpRef.current.yOffset, playerPosRef.current.z);
        playerChar.group.rotation.y = playerPosRef.current.yaw;
        animateCharacter(playerChar, moveLen > 0.05 ? (wantsSprint ? 1.4 : 1) : 0, elapsed);
      }

      if (moveLen > 0.05 && !isRiding && jumpRef.current.grounded && !pausedRef.current && elapsed - lastStepAt > (wantsSprint ? 0.24 : 0.34)) {
        lastStepAt = elapsed;
        const onRoad = Math.abs(pz - 34) < 5.2;
        const onPlaza = Math.abs(px) < 60 && pz > -36 && pz < 29;
        sfx.footstepSurface(onRoad ? 'road' : onPlaza || insideCollege ? 'tile' : 'grass');
      }

      // Clouds drift
      for (const cl of clouds) {
        cl.mesh.position.x += cl.speed * dt;
        if (cl.mesh.position.x > 220) cl.mesh.position.x = -220;
      }

      // Security Kaku Gate Check Reminder
      if (insideCollege && !secVerifiedRef.current && !promptedSecurityWarnRef.current) {
        promptedSecurityWarnRef.current = true;
        setSecurityCardOpen(true);
        callbacksRef.current.onSecurityCheckSpeak(
          uniformRef.current
            ? 'একটু দাঁড়াও বাবু! তোমার আইডেন্টিটি কার্ডটা দেখিয়ে যাও।'
            : 'আরে দাঁড়াও! কলেজ ড্রেস আর আইডেন্টিটি কার্ড না দেখিয়ে ভেতরে ঢোকা যাবে না!'
        );
      } else if (!insideCollege && pz > 2) {
        promptedSecurityWarnRef.current = false;
      }

      // Flag ripple
      const posAttr = flagMesh.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = flagBasePositions[i * 3];
        const by = flagBasePositions[i * 3 + 1];
        posAttr.setZ(i, Math.sin(elapsed * 4.2 - bx * 1.9 + by * 0.4) * (bx * 0.09));
      }
      posAttr.needsUpdate = true;

      // Traffic Signal & Vehicles
      const sigCycle = elapsed % 12;
      const sigState: 'green' | 'yellow' | 'red' = sigCycle < 6 ? 'green' : sigCycle < 7.5 ? 'yellow' : 'red';
      if (sigState === 'green' && lastSigState !== 'green' && Math.abs(pz - 34) < 30 && !mutedRef.current) {
        sfx.carHorn();
      }
      lastSigState = sigState;
      const setSig = (s: typeof sigEast) => {
        s.redMat.color.set(sigState === 'red' ? '#EF4444' : '#334155');
        s.yellowMat.color.set(sigState === 'yellow' ? '#FACC15' : '#334155');
        s.greenMat.color.set(sigState === 'green' ? '#22C55E' : '#334155');
      };
      setSig(sigEast);
      setSig(sigWest);

      const sirenPhase = Math.floor(elapsed / 0.18) % 2 === 0;
      let nearestPoliceDist = 999;
      for (const v of vehicles) {
        let shouldStop = false;
        if (sigState !== 'green') {
          if (v.lane === 'east' && v.x > -15 && v.x < -5.5) shouldStop = true;
          if (v.lane === 'west' && v.x < 15 && v.x > 5.5) shouldStop = true;
        }
        v.speed += ((shouldStop ? 0 : v.baseSpeed) - v.speed) * Math.min(1, dt * 6);
        v.x += (v.lane === 'east' ? 1 : -1) * v.speed * dt;
        if (v.lane === 'east' && v.x > 122) v.x = -122;
        if (v.lane === 'west' && v.x < -122) v.x = 122;
        v.mesh.position.x = v.x;
        if (v.kind === 'police' && v.redLight && v.blueLight) {
          v.redLight.color.set(sirenPhase ? '#FF2222' : '#450A0A');
          v.blueLight.color.set(sirenPhase ? '#172554' : '#3B82F6');
          const pd = Math.hypot(px - v.x, pz - v.z);
          if (pd < nearestPoliceDist) nearestPoliceDist = pd;
        }
      }
      if (nearestPoliceDist < 28 && elapsed - lastSirenAt > 2.4 && !mutedRef.current && !pausedRef.current) {
        lastSirenAt = elapsed;
        sfx.policeSirenBurst(1 - nearestPoliceDist / 28);
      }

      // ===== ANIMATE ALL 6 TEACHERS: STAFF ROOM ↔ STAIRS ↔ 1F / 2F CLASSROOMS! =====
      const onCampus = areCollegeNpcsOnCampus(clockMinRef.current);
      const wantClass = classBellRef.current;
      teachers.forEach((tc, ti) => {
        tc.char.group.visible = onCampus || true; // keep visible inside college so users always see Staff Room & movement!
        const nextMode = wantClass ? 'class' : 'staff';
        if (tc.targetMode !== nextMode) {
          tc.targetMode = nextMode;
        }
        const goalIdx = tc.targetMode === 'class' ? tc.classPath.length - 1 : 0;
        let moving = false;
        if (tc.pathIdx !== goalIdx) {
          const stepDir = tc.pathIdx < goalIdx ? 1 : -1;
          const wp = tc.classPath[tc.pathIdx + stepDir];
          const dx = wp.x - tc.pos.x;
          const dy = wp.y - tc.pos.y;
          const dz = wp.z - tc.pos.z;
          const dist = Math.hypot(dx, dy, dz);
          const spd = 4.2;
          if (dist < 0.25) {
            tc.pos.set(wp.x, wp.y, wp.z);
            tc.pathIdx += stepDir;
          } else {
            moving = true;
            tc.pos.x += (dx / dist) * spd * dt;
            tc.pos.y += (dy / dist) * spd * dt;
            tc.pos.z += (dz / dist) * spd * dt;
            tc.yaw = Math.atan2(dx, dz);
          }
        }
        tc.char.group.position.copy(tc.pos);
        tc.char.group.rotation.y = tc.yaw;
        animateCharacter(tc.char, moving ? 0.85 : 0, elapsed + ti * 0.7);
      });

      const canteenOpen = isCanteenOpen(clockMinRef.current);
      bandanaChar.group.visible = canteenOpen;
      animateCharacter(bandanaChar, 0, elapsed);
      animateCharacter(principalChar, 0, elapsed + 0.9);
      if (Math.hypot(px + 21.2, pz - (OZ + 0.3)) < 9) {
        principalChar.group.rotation.y = Math.atan2(px + 21.2, pz - (OZ + 0.3));
      }
      animateCharacter(securityKaku, 0, elapsed + 0.4);
      if (Math.hypot(px - 4.0, pz - 10.2) < 10) {
        securityKaku.group.rotation.y = Math.atan2(px - 4.0, pz - 10.2);
      }
      for (const vc of villagerChars) animateCharacter(vc.char, 0, elapsed + 0.5);
      for (const sc of studentChars) {
        sc.char.group.visible = onCampus;
        if (onCampus) {
          const t = elapsed * 0.4 + sc.phase;
          const sx = sc.centerX + Math.cos(t) * sc.radius;
          const sz = sc.centerZ + Math.sin(t) * sc.radius * 0.7;
          const dx = sx - sc.char.group.position.x;
          const dz = sz - sc.char.group.position.z;
          sc.char.group.position.set(sx, 0, sz);
          if (Math.hypot(dx, dz) > 0.001) sc.char.group.rotation.y = Math.atan2(dx, dz);
          animateCharacter(sc.char, 0.65, elapsed + sc.phase);
        }
      }

      // Live Day-Night Sky & Soundscape
      const hour = (clockMinRef.current % 1440) / 60;
      const isNight = hour < 6 || hour >= 19;
      const isSunset = (hour >= 16.5 && hour < 19) || (hour >= 6 && hour < 8);
      const nextSkyMode: 'day' | 'sunset' | 'night' = isNight ? 'night' : isSunset ? 'sunset' : 'day';
      if (nextSkyMode !== currentSkyMode) {
        currentSkyMode = nextSkyMode;
        skyMat.map = nextSkyMode === 'night' ? skyTexNight : nextSkyMode === 'sunset' ? skyTexSunset : skyTexDay;
        skyMat.needsUpdate = true;
        cloudMat.opacity = nextSkyMode === 'night' ? 0.22 : nextSkyMode === 'sunset' ? 0.58 : 0.72;
      }
      if (isNight) {
        _skyTmp.copy(_skyNight);
        sunLight.color.copy(_sunColorNight);
        sunLight.intensity = 0.62;
        hemi.intensity = 0.34;
      } else if (isSunset) {
        _skyTmp.copy(_skySunset);
        sunLight.color.copy(_sunColorSunset);
        sunLight.intensity = 1.55;
        hemi.intensity = 0.52;
      } else {
        _skyTmp.copy(_skyDay);
        sunLight.color.copy(_sunColorDay);
        sunLight.intensity = 2.15;
        hemi.intensity = 0.7;
      }
      (scene.background as THREE.Color).lerp(_skyTmp, Math.min(1, dt * 1.4));
      (scene.fog as THREE.FogExp2).color.copy(scene.background as THREE.Color);
      collegeWinMats.forEach((m) => (m.emissiveIntensity = isNight ? 1.15 : isSunset ? 0.55 : 0.12));
      hostelWinMats.forEach((m) => (m.emissiveIntensity = isNight ? 1.3 : 0.3));
      bulbMats.forEach((m) => m.color.set(isNight || isSunset ? '#FDE047' : '#CBD5E1'));
      const beamAlpha = isNight ? 0.24 : isSunset ? 0.12 : 0.0;
      vehicles.forEach((v) => (v.beamMat.opacity = beamAlpha));
      scooterObj.headBeamMat.opacity = isRiding || isNight ? Math.max(beamAlpha, isNight ? 0.26 : 0.08) : 0.0;

      // Fountain water spray arc animation
      const spArr = sprayGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < sprayCount; i++) {
        const p = (sprayPhase[i] + elapsed * 0.72) % 1;
        const ang = (i / sprayCount) * Math.PI * 2 + elapsed * 0.4;
        const r = p * 2.9;
        spArr[i * 3] = Math.cos(ang) * r;
        spArr[i * 3 + 1] = 2.8 + (p * 1.9 - p * p * 4.1);
        spArr[i * 3 + 2] = 16 + Math.sin(ang) * r;
      }
      sprayGeo.attributes.position.needsUpdate = true;

      // Golden motes / fireflies drift
      moteMat.opacity = isNight ? 0.85 : isSunset ? 0.55 : 0.28;
      moteMat.color.set(isNight ? '#BEF264' : '#FEF08A');
      const mArr = moteGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < moteCount; i++) {
        mArr[i * 3] = moteBase[i * 3] + Math.sin(elapsed * 0.45 + i) * 1.6;
        mArr[i * 3 + 1] = moteBase[i * 3 + 1] + Math.cos(elapsed * 0.7 + i * 0.5) * 0.65;
      }
      moteGeo.attributes.position.needsUpdate = true;

      // Spin & collect Golden Knowledge Stars!
      for (const st of starMeshes) {
        if (!st.group.visible) continue;
        st.group.rotation.y = elapsed * 2.1;
        st.group.position.y = st.y + Math.sin(elapsed * 2.8 + st.x) * 0.16;
        if (Math.abs(py - st.y) < 2.2 && Math.hypot(px - st.x, pz - st.z) < 2.3) {
          st.group.visible = false;
          collectedStarsRef.current.add(st.id);
          const arr = Array.from(collectedStarsRef.current);
          setCollectedStars(arr);
          try {
            localStorage.setItem('bed_stars_3d', JSON.stringify(arr));
          } catch {
            // ignore storage errors
          }
          sfx.pickupStar();
          callbacksRef.current.onMissionReward?.(st.xp, 10, `স্টার পেয়েছ! ${st.label} (+${st.xp} XP)`);
          flashBanner(`★ ${st.label} · +${st.xp} XP`);
        }
      }

      // Active Mission Beacon update & auto-completion triggers
      const curM = WORLD_MISSIONS[missionIdxRef.current];
      if (curM) {
        missionBeacon.visible = true;
        missionBeacon.position.set(curM.x, curM.y, curM.z);
        missionBeacon.rotation.y = elapsed * 1.4;
        const mDist = Math.hypot(px - curM.x, pz - curM.z);
        if (curM.id === 'm_flag' && mDist < 6.0) advanceMission('m_flag');
        else if (curM.id === 'm_upper_class' && playerPosRef.current.floor >= 1 && mDist < 8.5) advanceMission('m_upper_class');
        else if (curM.id === 'm_village_ride' && mDist < 18.0) advanceMission('m_village_ride');
        else if (curM.id === 'm_hostel_sleep' && mDist < 5.5) advanceMission('m_hostel_sleep');
      } else {
        missionBeacon.visible = false;
      }

      // Update live radar minimap snapshot (zero React re-renders!)
      minimapDataRef.current = {
        playerX: px,
        playerZ: pz,
        playerYaw: playerPosRef.current.yaw,
        playerFloor: playerPosRef.current.floor,
        scooterX: scooterPosRef.current.x,
        scooterZ: scooterPosRef.current.z,
        riding: isRiding,
        mission: curM ? { x: curM.x, z: curM.z, floor: curM.floor } : null,
        stars: starMeshes.map((st) => ({ x: st.x, z: st.z, collected: !st.group.visible })),
        vehicles: vehicles.map((v) => ({ x: v.x, z: v.z, isPolice: v.kind === 'police' })),
      };

      // Throttled HUD updates (speed, sprint bar, mission distance)
      if (elapsed - lastHudTick > 0.18) {
        lastHudTick = elapsed;
        setSpeedKmh(isRiding ? Math.round(curMoveSpeed * 2.1) : 0);
        setSprintEnergy(Math.round(sprintEnergyRef.current));
        if (curM) setMissionDistM(Math.round(Math.hypot(px - curM.x, pz - curM.z)));
      }

      updateWorldAmbience({
        isNight,
        insideBuilding: insideCollege,
        roadProximity: Math.max(0, 1 - Math.abs(pz - 34) / 38),
      });

      // Smooth damped camera positioning (wall-aware inside enclosed rooms!)
      const cYaw = camAngleRef.current.yaw;
      const cPitch = insideCollege && presetKey === 'tps' ? Math.min(camAngleRef.current.pitch, 0.36) : camAngleRef.current.pitch;
      let cDist = insideCollege && presetKey === 'tps' ? Math.min(camAngleRef.current.dist, 6.8) : camAngleRef.current.dist;
      const targetX = presetKey === 'orbit' ? 0 : playerPosRef.current.x;
      const targetZ = presetKey === 'orbit' ? 2 : playerPosRef.current.z;
      const dirX = Math.sin(cYaw) * Math.cos(cPitch);
      const dirZ = Math.cos(cYaw) * Math.cos(cPitch);

      // Step along camera ray inside the building so enclosed room walls never block the player view
      if (insideCollege && presetKey === 'tps') {
        const curFloor = playerPosRef.current.floor;
        const pad = 0.45;
        let hitDist = cDist;
        for (let t = 1.2; t <= cDist; t += 0.35) {
          const sx = targetX + dirX * t;
          const sz = targetZ + dirZ * t;
          const hit = roomColliders.some(
            (rc) =>
              rc.floor === curFloor &&
              sx >= rc.minX - pad &&
              sx <= rc.maxX + pad &&
              sz >= rc.minZ + OZ - pad &&
              sz <= rc.maxZ + OZ + pad
          );
          if (hit) {
            hitDist = Math.max(1.8, t - 0.5);
            break;
          }
        }
        cDist = hitDist;
      }

      const rawCamY = py + pCfg.lookY + Math.sin(cPitch) * cDist;
      const camY = insideCollege && presetKey === 'tps' ? Math.min(rawCamY, py + COLLEGE_FLOOR_HEIGHT - 0.42) : rawCamY;
      _camGoal.set(
        targetX + dirX * cDist,
        camY,
        targetZ + dirZ * cDist
      );
      _lookGoal.set(targetX, py + pCfg.lookY, targetZ);
      camera.position.lerp(_camGoal, 1 - Math.exp(-8.5 * dt));
      camera.lookAt(_lookGoal);

      // Proximity checks (aligned with NCTE U-shaped college & campus plan!)
      const distBed = Math.hypot(px - bedWorldPos.x, pz - bedWorldPos.z);
      const distFlag = Math.hypot(px - 20, pz - 18);
      const distSaraswati = Math.hypot(px + 20, pz - 18);
      const distSecurity = Math.hypot(px - 4.0, pz - 10.2);
      const distCanteen = Math.hypot(px + 42, pz - 18);
      const distSports = playerPosRef.current.floor === 0 ? Math.hypot(px + 44, pz + 2) : 99;
      const distScooter = !isRiding && playerPosRef.current.floor === 0 ? Math.hypot(px - scooterPosRef.current.x, pz - scooterPosRef.current.z) : 99;
      const distSick = insideCollege && playerPosRef.current.floor === 0 ? Math.hypot(px + 22.8, pz - (OZ - 9.2)) : 99;
      const distWash = insideCollege && playerPosRef.current.floor === 0 ? Math.hypot(px + 14.0, pz - (OZ - 9.2)) : 99;
      const inPrincipal = insideCollege && playerPosRef.current.floor === 0 && px < -14 && pz > OZ - 1.5 && pz < OZ + 6.5;
      const inStaffRoom = insideCollege && playerPosRef.current.floor === 0 && px > 14 && pz > OZ - 1.5 && pz < OZ + 11.5;
      const nearTeacher = teachers.find(
        (t) => Math.abs(t.pos.y - py) < 2.2 && Math.hypot(px - t.pos.x, pz - t.pos.z) < 5.0
      );
      const nearVillage = SURROUNDING_VILLAGES.find((v) => Math.hypot(px - v.x, pz - v.z) < 20);
      const nearStudent = onCampus
        ? studentChars.find((s) => Math.hypot(px - s.char.group.position.x, pz - s.char.group.position.z) < 3.5)
        : undefined;

      const flagPlay = distFlag < 10 && !mutedRef.current && !pausedRef.current;
      if (flagPlay !== wasFlagNear) {
        wasFlagNear = flagPlay;
        callbacksRef.current.onTriggerFlagMusic(flagPlay);
      }

      let nextKey = '';
      if (distSick < 4.5) {
        nextKey = 'sick_room';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'sick_room' });
      } else if (distWash < 4.2) {
        nextKey = 'washroom';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'washroom' });
      } else if (inPrincipal) {
        nextKey = 'principal_office';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'principal_office' });
      } else if (nearTeacher && playerPosRef.current.floor > 0) {
        nextKey = `t_${nearTeacher.roomId}`;
        if (lastNearKey !== nextKey)
          setNearPrompt({ type: 'classroom', roomId: nearTeacher.roomId, label: nearTeacher.roomLabel, teacher: nearTeacher.name });
      } else if (inStaffRoom) {
        nextKey = 'staff_room';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'staff_room' });
      } else if (distBed < 4.8) {
        nextKey = 'bed';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'bed' });
      } else if (distScooter < 4.2) {
        nextKey = 'scooter';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'scooter' });
      } else if (distSports < 9.5) {
        nextKey = 'sports';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'sports' });
      } else if (distSecurity < 5.0) {
        nextKey = 'security';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'security' });
      } else if (distSaraswati < 5.8) {
        nextKey = 'saraswati';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'saraswati' });
      } else if (distCanteen < 6.4 && canteenOpen) {
        nextKey = 'canteen';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'canteen' });
      } else if (nearVillage) {
        nextKey = `v_${nearVillage.id}`;
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'village', village: nearVillage });
      } else if (nearStudent) {
        nextKey = `s_${nearStudent.npc.id}`;
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'student', student: nearStudent.npc });
      } else if (distFlag < 6.0) {
        nextKey = 'flag';
        if (lastNearKey !== nextKey) setNearPrompt({ type: 'flag' });
      } else if (lastNearKey !== '') {
        setNearPrompt(null);
      }
      lastNearKey = nextKey;

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      callbacksRef.current.onTriggerFlagMusic(false);
      stopWorldAmbience();
      if (pickupTimerRef.current) window.clearTimeout(pickupTimerRef.current);
      renderer.dispose();
    };
  }, [playerName, gender, semester]);

  const activeMission = WORLD_MISSIONS[missionIdx] || null;

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing touch-none" />

      {/* Graceful WebGL Context Loss Fallback */}
      {contextLost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/95 text-[#FAF7F0] p-6 text-center">
          <div>
            <p className="text-base font-bold text-[#FDE047]">3D গ্রাফিক্স রিলোড হচ্ছে...</p>
            <button
              type="button"
              onClick={onSwitchTo2D}
              className="mt-3 px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              2D ভিউতে যাও
            </button>
          </div>
        </div>
      )}

      {/* GTA-Style Top-Left Compact Active Mission Card + Star Counter */}
      {!paused && (
        <div className="pointer-events-none fixed left-2.5 sm:left-4 top-[110px] sm:top-[112px] z-20 flex flex-col gap-1.5 max-w-[260px] sm:max-w-[300px]">
          <div className="rounded-xl bg-[#13202D]/94 border border-[#D9A441]/70 px-3 py-2 text-[#FAF7F0] shadow-xl">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono-num text-[#FDE68A]">
              <span className="inline-flex items-center gap-1 font-bold">
                <Flag className="w-3 h-3 text-[#FACC15]" />
                {activeMission ? `Mission ${activeMission.step}/${WORLD_MISSIONS.length}` : 'All Missions Done'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3 h-3 text-[#FDE047]" />
                {collectedStars.length}/{WORLD_STARS.length}
              </span>
            </div>
            {activeMission ? (
              <>
                <p className="mt-0.5 text-[11px] sm:text-xs font-bold leading-snug text-white">
                  {activeMission.titleBn}
                </p>
                <div className="mt-0.5 flex items-center justify-between text-[10px] text-[#CBD5E1] font-mono-num">
                  <span className="truncate">{activeMission.hintBn}</span>
                  <span className="ml-2 shrink-0 text-[#FDE047] font-bold">{missionDistM}m</span>
                </div>
              </>
            ) : (
              <p className="mt-0.5 text-[11px] text-[#86EFAC] font-semibold">
                দারুণ! সব মিশন সম্পন্ন। ক্যাম্পাস ঘুরে সব স্টার সংগ্রহ করো!
              </p>
            )}
          </div>

          {/* Live Sprint Stamina Bar (shows while sprinting or recharging) */}
          {sprintEnergy < 99 && (
            <div className="h-1.5 w-36 rounded-full bg-[#13202D]/90 border border-white/20 overflow-hidden">
              <div
                className="h-full bg-[#4ADE80] transition-all duration-150"
                style={{ width: `${sprintEnergy}%` }}
              />
            </div>
          )}
        </div>
      )}

      {/* GTA-Style Top-Right Live Radar Minimap + Scooter Speedometer */}
      {!paused && (
        <div className="fixed right-3 sm:right-4 top-[112px] z-20 flex flex-col items-end gap-2">
          <RadarMinimap
            dataRef={minimapDataRef}
            onTapMap={() => setPlanOpen(true)}
          />
          {ridingScooter && (
            <div className="rounded-xl bg-[#13202D]/94 border border-[#2DD4BF] px-3 py-1.5 text-right shadow-xl font-mono-num">
              <div className="text-lg font-extrabold leading-none text-[#5EEAD4]">{speedKmh}</div>
              <div className="text-[9px] text-[#CBD5E1]">KM/H · E-Scooter</div>
            </div>
          )}
        </div>
      )}

      {/* Crisp Pickup / Mission Complete Banner */}
      {pickupBanner && !paused && (
        <div className="pointer-events-none fixed left-1/2 top-[156px] sm:top-[120px] -translate-x-1/2 z-30 rounded-xl bg-[#14532D]/95 border border-[#86EFAC] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#FEF9C3] shadow-2xl whitespace-nowrap">
          {pickupBanner}
        </div>
      )}

      {/* Security Kaku Gate Check Card */}
      {securityCardOpen && !paused && (
        <div className="fixed inset-x-3 top-20 sm:left-auto sm:right-4 sm:w-80 z-30 rounded-2xl bg-[#13202D] border-2 border-[#FACC15] p-3.5 text-[#FAF7F0] shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-[#1E3A5F] border border-[#FACC15] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#FACC15]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#FEF08A]">Security Kaku · গেট চেক</h4>
                <p className="text-[11px] text-[#CBD5E1]">কলেজ ড্রেস ও আইডি কার্ড যাচাই</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSecurityCardOpen(false)}
              className="text-[#94A3B8] hover:text-white text-xs font-bold px-1.5 py-0.5 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-2.5 py-2">
              <span className="inline-flex items-center gap-1.5">
                <Shirt className="w-4 h-4 text-[#93C5FD]" />
                কলেজ ইউনিফর্ম (Dress)
              </span>
              {uniformOn ? (
                <span className="inline-flex items-center gap-1 text-[#4ADE80] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> পরা আছে
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onToggleUniform}
                  className="px-2.5 py-1 rounded-lg bg-[#D9A441] text-[#141C24] font-bold cursor-pointer"
                >
                  ড্রেস পরো
                </button>
              )}
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-2.5 py-2">
              <span className="inline-flex items-center gap-1.5">
                <IdCard className="w-4 h-4 text-[#FDE047]" />
                ID Card · {playerRollNumber}
              </span>
              <span className="inline-flex items-center gap-1 text-[#4ADE80] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> সাথে আছে
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSecurityVerify}
            className="mt-3 w-full min-h-[40px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] border border-[#99F6E4] text-white text-xs font-bold cursor-pointer"
          >
            {uniformOn ? 'চেক সম্পন্ন · ভেতরে প্রবেশ করো' : 'আগে কলেজ ড্রেস পরো'}
          </button>
        </div>
      )}

      {/* Contextual Interaction Prompts */}
      {nearPrompt && !paused && (
        <div className="fixed bottom-[126px] sm:bottom-[108px] left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-2 px-3">
          {nearPrompt.type === 'staff_room' && (
            <button
              type="button"
              onClick={toggleClassBell}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#7C2D12] border-2 border-[#FDE047] text-[#FEF9C3] text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Bell className="w-4 h-4 text-[#FDE047]" />
              {classBellActive
                ? 'টিফিনের ঘণ্টা বাজাও (সব শিক্ষক স্টাফ রুমে ফিরবেন)'
                : 'ক্লাসের ঘণ্টা বাজাও (শিক্ষকরা সিঁড়ি দিয়ে ক্লাসে যাবেন!)'}
            </button>
          )}
          {nearPrompt.type === 'classroom' && (
            <button
              type="button"
              onClick={() => onOpenRoomMenu(nearPrompt.roomId)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#1E40AF] border-2 border-[#FDE047] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <School className="w-4 h-4 text-[#FDE047]" />
              {nearPrompt.label} · {nearPrompt.teacher} (ক্লাস শুরু করো)
            </button>
          )}
          {nearPrompt.type === 'scooter' && (
            <button
              type="button"
              onClick={toggleRideScooter}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0F766E] border-2 border-[#5EEAD4] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Bike className="w-4 h-4 text-[#FEF08A]" />
              ই-স্কুটার চালাও (Ride E-Scooter · [F])
            </button>
          )}
          {nearPrompt.type === 'security' && (
            <button
              type="button"
              onClick={() => setSecurityCardOpen(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#1E3A5F] border-2 border-[#FACC15] text-[#FEF9C3] text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#FACC15]" />
              {securityVerified ? 'গেট ক্লিয়ার্ড ✓' : 'Security Kaku — ড্রেস ও আইডি চেক'}
            </button>
          )}
          {nearPrompt.type === 'saraswati' && (
            <button
              type="button"
              onClick={handlePranamSaraswati}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#7C2D12] border-2 border-[#FDE047] text-[#FEF9C3] text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#FDE047]" />
              মা সরস্বতীকে প্রণাম করো
            </button>
          )}
          {nearPrompt.type === 'principal_office' && (
            <button
              type="button"
              onClick={() => {
                onSecurityCheckSpeak('নমস্কার! আমি অধ্যক্ষ ড. গৌতম দাস। নিয়মিত ক্লাস, মাইক্রো-টিচিং আর গ্রন্থাগার ব্যবহার করে একজন আদর্শ শিক্ষক হয়ে ওঠো।');
                onOpenRoomMenu('principal_office');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#7C2D12] border-2 border-[#FDE047] text-[#FEF9C3] text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-[#FDE047]" />
              অধ্যক্ষ ড. গৌতম দাসের সাথে কথা বলো
            </button>
          )}
          {nearPrompt.type === 'sports' && (
            <button
              type="button"
              onClick={() => {
                sfx.missionComplete();
                callbacksRef.current.onMissionReward?.(15, 5, 'স্পোর্টস কোর্টে খেললে! +15 XP · +5 Cr');
                flashBanner('🏐 খেলার মাঠে অনুশীলন! +15 XP');
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#15803D] border border-[#BBF7D0] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-[#FEF08A]" />
              খেলার মাঠে খেলো (Sports Court)
            </button>
          )}
          {nearPrompt.type === 'washroom' && (
            <button
              type="button"
              onClick={() => onOpenFacility('washroom')}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#0369A1] border border-[#BAE6FD] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Droplets className="w-4 h-4 text-[#BAE6FD]" />
              PWD / M & F Washroom (+15 Energy)
            </button>
          )}
          {nearPrompt.type === 'sick_room' && (
            <button
              type="button"
              onClick={() => onOpenFacility('restroom')}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#065F46] border border-[#A7F3D0] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Stethoscope className="w-4 h-4 text-[#A7F3D0]" />
              Sick / Medical Room-এ বিশ্রাম নাও (+25 Energy)
            </button>
          )}
          {nearPrompt.type === 'bed' && (
            <>
              <button
                type="button"
                onClick={onSleepAtBed}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#312E81] border-2 border-[#FDE047] text-[#FEF9C3] text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
              >
                <BedDouble className="w-4 h-4 text-[#FDE047]" />
                বিছানায় ঘুমাও (Sleep → 10:00 AM)
              </button>
              <button
                type="button"
                onClick={onOpenHostel}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#7C2D12] border border-[#FDE68A] text-white text-xs font-bold shadow-xl cursor-pointer"
              >
                Hostel Activities
              </button>
            </>
          )}
          {nearPrompt.type === 'canteen' && (
            <button
              type="button"
              onClick={onOpenCanteen}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#9A3412] border border-[#FDE68A] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <Coffee className="w-4 h-4 text-[#FDE047]" />
              বন্দনা দিদির ক্যান্টিন মেনু
            </button>
          )}
          {nearPrompt.type === 'village' && (
            <button
              type="button"
              onClick={() => onOpenVillage(nearPrompt.village)}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#0F766E] border border-[#FEF08A] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#FEF08A]" />
              {nearPrompt.village.nameBn} ({nearPrompt.village.nameEn}) — কথা বলো
            </button>
          )}
          {nearPrompt.type === 'student' && (
            <button
              type="button"
              onClick={() => onGreetStudent(nearPrompt.student)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#1E3A5F] border border-[#D9A441] text-[#FEF3C7] text-xs font-bold shadow-xl cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#FDE047]" />
              {nearPrompt.student.name} (Sem {nearPrompt.student.semester})
            </button>
          )}
          {nearPrompt.type === 'flag' && (
            <div className="inline-flex items-center gap-2 min-h-[38px] px-4 rounded-xl bg-[#13202D]/90 border border-[#FDE047] text-[#FEF9C3] text-xs font-bold shadow-xl">
              <Volume2 className="w-4 h-4 text-[#FDE047]" />
              বন্দেমাতরম বাজছে · জাতীয় পতাকা
            </div>
          )}
        </div>
      )}

      {/* Collapsible Bottom Control Dock (Camera Angles + Floors GF/1F/2F + Class Bell + Travel!) */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[96vw]">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-t-lg bg-[#13202D]/92 border border-b-0 border-[#D9A441]/60 px-3 py-0.5 text-[10px] font-bold text-[#FDE68A] cursor-pointer"
        >
          <Camera className="w-3 h-3" />
          {dockOpen ? 'Hide Controls' : `Controls · ${playerFloor === 0 ? 'GF' : playerFloor === 1 ? '1F' : '2F'}`}
          {dockOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>

        {dockOpen && (
          <div className="rounded-xl bg-[#13202D]/92 border border-[#D9A441]/55 px-2.5 py-2 shadow-2xl flex flex-col gap-1.5 max-w-[96vw]">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {/* Interactive Architectural Blueprint Modal */}
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setPlanOpen(true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D9A441] text-[#141C24] text-[11px] font-bold whitespace-nowrap cursor-pointer mr-1"
              >
                <Building2 className="w-3 h-3" />
                Blueprint
              </button>
              {/* Live Floor Selector: GF / 1F / 2F */}
              <Layers className="w-3.5 h-3.5 text-[#FDE047] shrink-0 mr-0.5" />
              {([0, 1, 2] as const).map((fl) => (
                <button
                  key={fl}
                  type="button"
                  onClick={() => jumpToFloor(fl)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                    playerFloor === fl ? 'bg-[#FDE047] text-[#141C24]' : 'bg-white/10 text-[#E2E8F0] hover:bg-white/20'
                  }`}
                >
                  {fl === 0 ? 'GF' : `${fl}F`}
                </button>
              ))}
              {/* Live College Bell Button (sends ALL teachers Staff Room ↔ Classrooms!) */}
              <button
                type="button"
                onClick={toggleClassBell}
                className={`ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                  classBellActive ? 'bg-[#1E40AF] text-[#FDE047]' : 'bg-[#9A3412] text-[#FEF9C3]'
                }`}
              >
                <Bell className="w-3 h-3" />
                {classBellActive ? 'Break Bell' : 'Class Bell'}
              </button>
              <button
                type="button"
                onClick={toggleRideScooter}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                  ridingScooter ? 'bg-[#0F766E] text-[#FEF08A]' : 'bg-white/10 text-[#E2E8F0] hover:bg-white/20'
                }`}
              >
                <Bike className="w-3 h-3" />
                {ridingScooter ? 'Park' : 'Scooter'}
              </button>
              <button
                type="button"
                onClick={triggerJump}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#E2E8F0] text-[11px] font-bold whitespace-nowrap cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
                Jump
              </button>
              <button
                type="button"
                onClick={onToggleUniform}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                  uniformOn ? 'bg-[#15803D] text-white' : 'bg-[#7C2D12] text-[#FDE68A]'
                }`}
              >
                <Shirt className="w-3 h-3" />
                {uniformOn ? 'Dress' : 'No Dress'}
              </button>
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCamPreset(key)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                    camPreset === key ? 'bg-[#D9A441] text-[#141C24]' : 'bg-white/10 text-[#E2E8F0] hover:bg-white/20'
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
              <button
                type="button"
                onClick={onSwitchTo2D}
                className="px-2 py-1 rounded-lg bg-[#0F766E] text-white text-[11px] font-bold whitespace-nowrap cursor-pointer"
              >
                2D
              </button>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <Compass className="w-3.5 h-3.5 text-[#93C5FD] shrink-0 mr-0.5" />
              {QUICK_SPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => jumpTo(spot.x, spot.z, spot.floor ?? 0)}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/25 text-[10px] font-semibold text-[#F1F5F9] whitespace-nowrap cursor-pointer"
                >
                  {spot.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive NCTE College Architectural Floor-Plan Blueprint Modal */}
      {planOpen && (
        <BuildingPlanModal
          currentFloor={playerFloor}
          onSelectRoom={handleSelectBlueprintRoom}
          onSelectLandmark={(x, z, fl) => {
            sfx.click();
            jumpTo(x, z, fl);
          }}
          onClose={() => setPlanOpen(false)}
        />
      )}
    </div>
  );
}
