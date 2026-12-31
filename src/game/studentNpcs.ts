import { AUTHORIZED_STUDENTS, AuthorizedStudentRecord } from './authorizedStudents';
import { CharacterAppearance, Direction, Semester } from './types';

export interface CampusStudentNpc {
  id: string;
  rollNumber: string;
  name: string;
  shortName: string;
  session: string;
  semester: Semester;
  section: string;
  x: number;
  y: number;
  roamY: number;
  seatX: number;
  seatY: number;
  minX: number;
  maxX: number;
  speed: number;
  dir: 1 | -1;
  facing: Direction;
  walkPhase: number;
  appearance: CharacterAppearance;
}

const SKIN_PALETTE = ['#C89268', '#D69E73', '#BD8258', '#DEAC86', '#CE966C'];
const TOP_PALETTE_M = ['#1D4ED8', '#0F766E', '#334155', '#15803D', '#0369A1', '#4338CA', '#7C2D12'];
const TOP_PALETTE_F = ['#9D174D', '#B45309', '#7E22CE', '#0F766E', '#BE123C', '#1D4ED8', '#047857'];
const BOTTOM_PALETTE = ['#1E293B', '#334155', '#3F3F46', '#FEF3C7', '#1E3A5F'];

const FEMALE_HINT_NAMES = [
  'ADITI', 'ANANNYA', 'ANANYA', 'ANKITA', 'ANURADHA', 'ARMINTA', 'ARUNDHATI', 'BARNALI', 'BARSHA',
  'CHANDANA', 'FALGUNI', 'GAYATRI', 'ISHITA', 'JAYA', 'JHilik', 'KAKALI', 'KEYA', 'KOEL', 'KRISHNA',
  'LAXMI', 'LIPIKA', 'MADHUMITA', 'MALLIKA', 'MAMONI', 'MANISHA', 'MAUSUMI', 'MITA', 'MONALISA',
  'MOUMITA', 'MOUSUMI', 'MUNMUN', 'NANDINI', 'NEHA', 'NIKITA', 'PAPIYA', 'PARAMITA', 'PAYEL',
  'PIYALI', 'POOJA', 'PRAGATI', 'PRATIMA', 'PRIYA', 'PRIYANKA', 'PUJA', 'PURNIMA', 'RACHANA',
  'RADHIKA', 'RAKHI', 'RINA', 'RITA', 'RIYA', 'ROSHNI', 'RUMI', 'RUNA', 'RUPA', 'SABITA',
  'SAGARIKA', 'SAMPA', 'SANCHITA', 'SANGITA', 'SANTANA', 'SARASWATI', 'SATHI', 'SAYANI', 'SEEMA',
  'SHILA', 'SHILPA', 'SHREYA', 'SIKHA', 'SIMRAN', 'SNEHA', 'SOMA', 'SONALI', 'SONIYA', 'SRABANI',
  'SRIJA', 'SUCHISMITA', 'SUDESHNA', 'SUJATA', 'SUKLA', 'SUMANA', 'SUMITRA', 'SUNITA', 'SUPARNA',
  'SUPRIYA', 'SUSMITA', 'SWAGATA', 'SWAPNA', 'SWATI', 'TANIA', 'TANUSHREE', 'TINA', 'TRIPTI',
  'TUHIN', 'TULIKA', 'USHA', 'DEBIKA', 'DIPANWITA', 'ISHANI', 'KABITA', 'KAMALA', 'MANGALA',
];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function toTitleCase(name: string): string {
  return name
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function guessStudentGender(name: string): 'male' | 'female' {
  const first = name.trim().toUpperCase().split(/\s+/)[0] || '';
  if (FEMALE_HINT_NAMES.some((n) => first === n.toUpperCase())) return 'female';
  if (first.endsWith('A') || first.endsWith('I') || first.endsWith('EE')) return 'female';
  return 'male';
}

export function buildAppearanceFromRoll(rollNumber: string, name: string): CharacterAppearance {
  const h = hashStr(rollNumber + name);
  const gender = guessStudentGender(name);
  const isFemale = gender === 'female';
  return {
    skin: SKIN_PALETTE[h % SKIN_PALETTE.length],
    hair: h % 4 === 0 ? '#111827' : '#1F2937',
    hairStyle: isFemale ? (h % 2 === 0 ? 'bun' : 'bob') : h % 2 === 0 ? 'short' : 'parted',
    top: isFemale
      ? TOP_PALETTE_F[h % TOP_PALETTE_F.length]
      : TOP_PALETTE_M[h % TOP_PALETTE_M.length],
    bottom: isFemale ? '#FAF7F0' : BOTTOM_PALETTE[h % BOTTOM_PALETTE.length],
    accent: '#FEF3C7',
    outfit: isFemale ? (h % 3 === 0 ? 'saree' : 'kurti_dupatta') : 'shirt_pants',
    hasGlasses: h % 5 === 0,
    hasBackpack: h % 2 === 0,
    hasLanyard: true,
    propInHand: h % 3 === 0 ? 'notebook' : 'none',
  };
}

interface PatrolSlot {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  speed: number;
  dir: 1 | -1;
  seatX: number;
  seatY: number;
}

const PATROL_SLOTS: PatrolSlot[] = [
  // North Veranda (1st Floor)
  { x: 460, y: 560, minX: 220, maxX: 960, speed: 52, dir: 1, seatX: 680, seatY: 292 },
  { x: 1120, y: 585, minX: 640, maxX: 1700, speed: 48, dir: -1, seatX: 940, seatY: 292 },
  { x: 1850, y: 550, minX: 1200, maxX: 2350, speed: 56, dir: 1, seatX: 680, seatY: 368 },
  // Courtyard (Exterior Hub)
  { x: 860, y: 920, minX: 680, maxX: 1220, speed: 44, dir: 1, seatX: 940, seatY: 368 },
  { x: 1380, y: 940, minX: 1050, maxX: 1760, speed: 46, dir: -1, seatX: 1715, seatY: 292 },
  { x: 1140, y: 1030, minX: 720, maxX: 1680, speed: 40, dir: 1, seatX: 1965, seatY: 292 },
  { x: 1620, y: 860, minX: 1360, maxX: 1820, speed: 42, dir: -1, seatX: 1715, seatY: 368 },
  // South Veranda
  { x: 520, y: 1190, minX: 240, maxX: 1240, speed: 50, dir: 1, seatX: 1965, seatY: 368 },
  { x: 1360, y: 1200, minX: 740, maxX: 2150, speed: 54, dir: -1, seatX: 680, seatY: 292 },
  { x: 2020, y: 1175, minX: 1480, maxX: 2380, speed: 48, dir: 1, seatX: 940, seatY: 292 },
  // South Promenade (Ground Floor Annex)
  { x: 460, y: 1720, minX: 220, maxX: 1120, speed: 50, dir: 1, seatX: 680, seatY: 368 },
  { x: 1250, y: 1728, minX: 760, maxX: 1880, speed: 46, dir: -1, seatX: 940, seatY: 368 },
  { x: 2140, y: 1722, minX: 1580, maxX: 2680, speed: 52, dir: 1, seatX: 1715, seatY: 292 },
  // Balughata Road walk towards campus gate
  { x: 2740, y: 870, minX: 2540, maxX: 3080, speed: 46, dir: -1, seatX: 1965, seatY: 292 },
];

/**
 * Selects real students from AUTHORIZED_STUDENTS for campus roaming NPCs.
 * Automatically EXCLUDES the current player AND any student whose rollNumber is currently online!
 * When an online student logs in, their NPC disappears and the next offline student takes their slot.
 */
export function buildStudentNpcPool(
  playerRollNumber: string,
  preferredSession: string | undefined,
  preferredSemester: Semester,
  onlineRollNumbers: Set<string>,
  desiredCount = PATROL_SLOTS.length
): CampusStudentNpc[] {
  const excluded = new Set<string>([
    playerRollNumber.trim().toUpperCase(),
    ...Array.from(onlineRollNumbers).map((r) => r.trim().toUpperCase()),
  ]);

  const active = AUTHORIZED_STUDENTS.filter(
    (s) => s.status === 'Active' && !excluded.has(s.id.trim().toUpperCase())
  );

  // Prioritize same session & semester first, then others so campus stays full
  const ranked: AuthorizedStudentRecord[] = [
    ...active.filter((s) => s.session === preferredSession && s.semester === preferredSemester),
    ...active.filter((s) => s.session === preferredSession && s.semester !== preferredSemester),
    ...active.filter((s) => s.session !== preferredSession),
  ];

  const chosen = ranked.slice(0, Math.min(desiredCount, PATROL_SLOTS.length));

  return chosen.map((student, idx) => {
    const slot = PATROL_SLOTS[idx];
    const fullName = toTitleCase(student.name);
    const shortName = fullName.split(' ')[0] || fullName;
    return {
      id: `stu_npc_${student.id}`,
      rollNumber: student.id,
      name: fullName,
      shortName,
      session: student.session,
      semester: student.semester,
      section: student.section,
      x: slot.x,
      y: slot.y,
      roamY: slot.y,
      seatX: slot.seatX,
      seatY: slot.seatY,
      minX: slot.minX,
      maxX: slot.maxX,
      speed: slot.speed,
      dir: slot.dir,
      facing: slot.dir > 0 ? 'right' : 'left',
      walkPhase: (idx * 0.85) % (Math.PI * 2),
      appearance: buildAppearanceFromRoll(student.id, student.name),
    };
  });
}

export function getOfflineRoommateForStudent(
  playerRollNumber: string,
  session: string | undefined,
  semester: Semester
): { id: string; name: string; semester: Semester; section: string } {
  const candidates = AUTHORIZED_STUDENTS.filter(
    (s) => s.id !== playerRollNumber && s.session === session && s.semester === semester
  );
  const pool = candidates.length > 0 ? candidates : AUTHORIZED_STUDENTS.filter((s) => s.id !== playerRollNumber);
  const idx = Math.abs(hashStr(playerRollNumber)) % Math.max(1, pool.length);
  const pick = pool[idx];
  return {
    id: pick.id,
    name: toTitleCase(pick.name),
    semester: pick.semester,
    section: pick.section,
  };
}
