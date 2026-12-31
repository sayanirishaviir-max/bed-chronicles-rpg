import { TimeOfDay } from './types';

// 24 game hours (1440 game minutes) complete in exactly 24 real minutes (1440 real seconds = 1 game min/sec)
export const FULL_DAY_REAL_SECONDS = 1440;
export const GAME_MINUTES_PER_REAL_SECOND = 1440 / FULL_DAY_REAL_SECONDS; // 1.0 game min / sec

// Exact Daily College & Hostel Schedule (in game minutes since midnight 00:00)
export const HOSTEL_WAKE_MIN = 6 * 60 + 30; // 06:30 AM — Hostel morning bell
export const COLLEGE_OPEN_MIN = 10 * 60; // 10:00 AM — Gate open & ID check
export const ASSEMBLY_START_MIN = 10 * 60 + 40; // 10:40 AM — Morning Assembly Prayer
export const CLASS_START_MIN = 11 * 60; // 11:00 AM — Classes & campus activities start
export const COLLEGE_CLOSE_MIN = 16 * 60 + 30; // 04:30 PM — Final dismissal bell
export const CAMPUS_DISMISS_END_MIN = 16 * 60 + 30; // 04:30 PM — All classes close, Security escorts out
export const CANTEEN_CLOSE_MIN = 19 * 60; // 07:00 PM
export const HOSTEL_QUIET_MIN = 22 * 60; // 10:00 PM

// Rooms considered OUTSIDE the college campus (Security Kaku stops following here)
export const NON_CAMPUS_ROOM_IDS = new Set([
  'balughata_road',
  'village',
  'hostel_room',
]);

export type DayPhase =
  | 'hostel_morning'
  | 'morning_arrival'
  | 'assembly'
  | 'college_hours'
  | 'dismissal'
  | 'evening'
  | 'night';

export function normalizeGameMinutes(min: number): number {
  const m = min % 1440;
  return m < 0 ? m + 1440 : m;
}

export function getDayPhase(gameMinutes: number): DayPhase {
  const m = normalizeGameMinutes(gameMinutes);
  if (m >= HOSTEL_WAKE_MIN && m < COLLEGE_OPEN_MIN) return 'hostel_morning';
  if (m >= COLLEGE_OPEN_MIN && m < ASSEMBLY_START_MIN) return 'morning_arrival';
  if (m >= ASSEMBLY_START_MIN && m < CLASS_START_MIN) return 'assembly';
  if (m >= CLASS_START_MIN && m < CAMPUS_DISMISS_END_MIN) return 'college_hours';
  if (m >= CAMPUS_DISMISS_END_MIN && m < 17 * 60 + 30) return 'dismissal';
  if (m >= 17 * 60 + 30 && m < 20 * 60 + 30) return 'evening';
  return 'night';
}

export function isCollegeOpen(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= COLLEGE_OPEN_MIN && m < CAMPUS_DISMISS_END_MIN;
}

export function isClassHours(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= CLASS_START_MIN && m < CAMPUS_DISMISS_END_MIN;
}

export function isAssemblyTime(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= ASSEMBLY_START_MIN && m < CLASS_START_MIN;
}

export function isAfterDismissal(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= CAMPUS_DISMISS_END_MIN || m < HOSTEL_WAKE_MIN;
}

export function isCanteenOpen(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= HOSTEL_WAKE_MIN && m < CANTEEN_CLOSE_MIN;
}

export function isInsideCollegeCampus(roomId: string): boolean {
  return !NON_CAMPUS_ROOM_IDS.has(roomId);
}

/**
 * Returns whether campus NPCs (teachers & roaming students) should be on campus.
 * Between 04:30 PM and 09:59 AM, all college teachers and student NPCs leave the campus!
 * They return automatically at 10:00 AM the next morning.
 */
export function areCollegeNpcsOnCampus(gameMinutes: number): boolean {
  const m = normalizeGameMinutes(gameMinutes);
  return m >= COLLEGE_OPEN_MIN && m < CAMPUS_DISMISS_END_MIN;
}

export function getAutoTimeOfDayFromClock(gameMinutes: number): Exclude<TimeOfDay, 'auto'> {
  const m = normalizeGameMinutes(gameMinutes);
  if (m >= 5 * 60 + 30 && m < 11 * 60) return 'morning';
  if (m >= 11 * 60 && m < 16 * 60) return 'noon';
  if (m >= 16 * 60 && m < 18 * 60 + 30) return 'sunset';
  return 'dusk';
}

export function formatGameClock(gameMinutes: number): string {
  const m = Math.floor(normalizeGameMinutes(gameMinutes));
  const h24 = Math.floor(m / 60);
  const mm = m % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function getDayPhaseLabel(gameMinutes: number): { bn: string; en: string; short: string } {
  const phase = getDayPhase(gameMinutes);
  switch (phase) {
    case 'hostel_morning':
      return { bn: 'সকাল ৬:৩০ · হস্টেলে প্রস্তুত হও', en: 'Hostel Morning Routine', short: 'Hostel' };
    case 'morning_arrival':
      return { bn: 'সকাল ১০:০০ · গেটে আইডি চেক', en: 'Gate Entry & ID Check', short: 'Gate' };
    case 'assembly':
      return { bn: 'সকাল ১০:৪০ · অ্যাসেম্বলি প্রার্থনা', en: 'Morning Assembly Prayer', short: 'Prayer' };
    case 'college_hours':
      return { bn: 'কলেজ ও ক্লাস চলছে (১১:০০–৪:৩০)', en: 'College & Classes (11:00–4:30)', short: 'Open' };
    case 'dismissal':
      return { bn: '৪:৩০ ছুটি · হস্টেলে ফিরে যাও', en: 'Dismissal · Go to Hostel', short: 'Closed' };
    case 'evening':
      return { bn: 'সন্ধ্যা · হস্টেল সময়', en: 'Evening · Hostel', short: 'Hostel' };
    case 'night':
      return { bn: 'রাত · বিশ্রামের সময়', en: 'Night · Rest', short: 'Night' };
  }
}
