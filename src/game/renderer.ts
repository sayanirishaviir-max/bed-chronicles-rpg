import {
  CharacterAppearance,
  Direction,
  Gender,
  Language,
  NpcDef,
  PropItem,
  QuestDef,
  RoomDef,
  TimeOfDay,
  WeatherSeason,
} from './types';
import { ROOMS, WALLS, WORLD_HEIGHT, WORLD_WIDTH } from './campusData';
import { getAvatarPreset } from './avatars';

export interface RenderPlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: Direction;
  walkPhase: number;
  gender: Gender;
  avatarId?: string;
  name: string;
  currentRoomId: string;
}

export interface TapMarker {
  x: number;
  y: number;
  life: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export interface DustPuff {
  x: number;
  y: number;
  r: number;
  life: number;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

export interface RoamingPeer {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: Direction;
  walkPhase: number;
  appearance: CharacterAppearance;
}

const LANTERN_POSITIONS: Array<[number, number]> = [
  [560, 488],
  [1060, 488],
  [1600, 488],
  [2060, 488],
  [774, 650],
  [1726, 650],
  [774, 1108],
  [1726, 1108],
  [586, 1244],
  [1480, 1244],
];

// Procedural tile pattern cache so 60fps stays silky on mobile
const patternCache = new Map<string, CanvasPattern | null>();

function getPlayerAppearance(gender: Gender, avatarId?: string): CharacterAppearance {
  return getAvatarPreset(avatarId, gender).appearance;
}

function getFloorPattern(ctx: CanvasRenderingContext2D, style: RoomDef['floor']): CanvasPattern | null {
  if (patternCache.has(style)) return patternCache.get(style)!;

  const tile = document.createElement('canvas');
  tile.width = 96;
  tile.height = 96;
  const t = tile.getContext('2d');
  if (!t) return null;

  switch (style) {
    case 'courtyard': {
      t.fillStyle = '#D9CBB2';
      t.fillRect(0, 0, 96, 96);
      // Warm sandstone flagstones
      const stones = [
        [0, 0, 48, 32, '#DDD0B7'],
        [48, 0, 48, 32, '#D2C2A6'],
        [0, 32, 32, 32, '#CFC0A3'],
        [32, 32, 64, 32, '#E0D4BC'],
        [0, 64, 56, 32, '#D8C9AE'],
        [56, 64, 40, 32, '#CBBBA0'],
      ] as const;
      stones.forEach(([x, y, w, h, c]) => {
        t.fillStyle = c;
        t.fillRect(x + 1, y + 1, w - 2, h - 2);
      });
      // Subtle grain flecks
      t.fillStyle = 'rgba(110,85,55,0.08)';
      for (let i = 0; i < 36; i++) {
        t.fillRect((i * 29) % 94, (i * 17) % 94, 2, 2);
      }
      break;
    }
    case 'corridor': {
      t.fillStyle = '#E6DEC9';
      t.fillRect(0, 0, 96, 96);
      t.strokeStyle = 'rgba(120,100,75,0.16)';
      t.lineWidth = 1;
      for (let x = 0; x < 96; x += 48) {
        for (let y = 0; y < 96; y += 48) {
          t.fillStyle = (x + y) % 96 === 0 ? '#EAE2CE' : '#E0D6BF';
          t.fillRect(x, y, 48, 48);
          t.strokeRect(x, y, 48, 48);
        }
      }
      break;
    }
    case 'terrazzo': {
      t.fillStyle = '#F2EDE2';
      t.fillRect(0, 0, 96, 96);
      t.strokeStyle = 'rgba(100,116,139,0.15)';
      t.strokeRect(0, 0, 48, 48);
      t.strokeRect(48, 0, 48, 48);
      t.strokeRect(0, 48, 48, 48);
      t.strokeRect(48, 48, 48, 48);
      const chips = ['#CBD5E1', '#D6B89C', '#94A3B8', '#E2C9AA'];
      for (let i = 0; i < 40; i++) {
        t.fillStyle = chips[i % chips.length];
        t.fillRect((i * 23) % 92, (i * 37) % 92, 2.5, 2.5);
      }
      break;
    }
    case 'wood_office':
    case 'library_oak':
    case 'exam_parquet': {
      const base = style === 'wood_office' ? '#8B5A3C' : style === 'library_oak' ? '#B07D4F' : '#A6784B';
      const alt = style === 'wood_office' ? '#7D4E33' : style === 'library_oak' ? '#A26F43' : '#986C42';
      const seam = 'rgba(40,22,12,0.28)';
      for (let y = 0; y < 96; y += 24) {
        const offset = (y / 24) % 2 === 0 ? 0 : 24;
        for (let x = -24; x < 96; x += 48) {
          t.fillStyle = ((x + y) / 24) % 2 === 0 ? base : alt;
          t.fillRect(x + offset, y, 48, 24);
          t.strokeStyle = seam;
          t.strokeRect(x + offset, y, 48, 24);
          t.fillStyle = 'rgba(255,235,205,0.06)';
          t.fillRect(x + offset + 2, y + 6, 44, 2);
        }
      }
      break;
    }
    case 'studio_slate': {
      t.fillStyle = '#D9CFC1';
      t.fillRect(0, 0, 96, 96);
      for (let y = 0; y < 96; y += 32) {
        t.fillStyle = (y / 32) % 2 === 0 ? '#DDD3C5' : '#D2C7B8';
        t.fillRect(0, y, 96, 32);
        t.fillStyle = 'rgba(60,48,36,0.12)';
        t.fillRect(0, y, 96, 1);
      }
      break;
    }
    case 'lab_tile': {
      t.fillStyle = '#EBF0F5';
      t.fillRect(0, 0, 96, 96);
      t.strokeStyle = 'rgba(67,56,202,0.12)';
      t.strokeRect(0, 0, 48, 48);
      t.strokeRect(48, 48, 48, 48);
      t.fillStyle = '#E2E8F0';
      t.fillRect(48, 0, 48, 48);
      t.fillRect(0, 48, 48, 48);
      break;
    }
    case 'ict_grid': {
      t.fillStyle = '#DCE6EE';
      t.fillRect(0, 0, 96, 96);
      t.strokeStyle = 'rgba(3,105,161,0.14)';
      t.lineWidth = 1;
      for (let i = 0; i <= 96; i += 32) {
        t.beginPath();
        t.moveTo(i, 0);
        t.lineTo(i, 96);
        t.stroke();
        t.beginPath();
        t.moveTo(0, i);
        t.lineTo(96, i);
        t.stroke();
      }
      break;
    }
    case 'art_terracotta': {
      t.fillStyle = '#D9B199';
      t.fillRect(0, 0, 96, 96);
      for (let x = 0; x < 96; x += 48) {
        for (let y = 0; y < 96; y += 48) {
          t.fillStyle = (x + y) % 96 === 0 ? '#DFBDA7' : '#D2A68C';
          t.fillRect(x + 1, y + 1, 46, 46);
        }
      }
      break;
    }
    case 'canteen_check': {
      t.fillStyle = '#F5EDE0';
      t.fillRect(0, 0, 96, 96);
      t.fillStyle = '#D9B391';
      t.fillRect(0, 0, 48, 48);
      t.fillRect(48, 48, 48, 48);
      break;
    }
    case 'village_earth': {
      t.fillStyle = '#7C6245';
      t.fillRect(0, 0, 96, 96);
      t.fillStyle = '#6E563B';
      t.fillRect(0, 0, 48, 48);
      t.fillRect(48, 48, 48, 48);
      // Soft wet monsoon soil flecks & moss tufts
      for (let i = 0; i < 24; i++) {
        t.fillStyle = i % 3 === 0 ? 'rgba(74, 124, 68, 0.25)' : 'rgba(54, 41, 26, 0.2)';
        t.fillRect((i * 19) % 92, (i * 31) % 92, 4, 3);
      }
      break;
    }
    case 'science_lab': {
      t.fillStyle = '#E0F2FE';
      t.fillRect(0, 0, 96, 96);
      t.strokeStyle = 'rgba(2, 132, 199, 0.16)';
      t.lineWidth = 1;
      for (let i = 0; i <= 96; i += 32) {
        t.strokeRect(i, 0, 32, 32);
        t.strokeRect(i, 32, 32, 32);
        t.strokeRect(i, 64, 32, 32);
      }
      t.fillStyle = '#BAE6FD';
      t.fillRect(32, 32, 32, 32);
      break;
    }
    case 'stage_velvet': {
      t.fillStyle = '#6D1D1D';
      t.fillRect(0, 0, 96, 96);
      t.fillStyle = '#7C2323';
      t.fillRect(0, 0, 48, 48);
      t.fillRect(48, 48, 48, 48);
      t.fillStyle = 'rgba(253, 224, 71, 0.08)';
      t.fillRect(0, 47, 96, 2);
      break;
    }
    case 'music_marble': {
      t.fillStyle = '#F3E8FF';
      t.fillRect(0, 0, 96, 96);
      t.fillStyle = '#E9D5FF';
      t.fillRect(0, 0, 48, 48);
      t.fillRect(48, 48, 48, 48);
      t.strokeStyle = 'rgba(126, 34, 206, 0.14)';
      t.beginPath();
      t.moveTo(0, 24);
      t.lineTo(96, 72);
      t.stroke();
      break;
    }
    case 'turf_sports': {
      t.fillStyle = '#2F855A';
      t.fillRect(0, 0, 96, 96);
      t.fillStyle = '#276749';
      t.fillRect(0, 0, 48, 96);
      t.fillStyle = 'rgba(255,255,255,0.06)';
      t.fillRect(0, 0, 96, 2);
      break;
    }
  }

  const pat = ctx.createPattern(tile, 'repeat');
  patternCache.set(style, pat);
  return pat;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawProp(ctx: CanvasRenderingContext2D, p: PropItem, time: number) {
  // Subtle contact shadow
  if (p.collidable && p.type !== 'rug' && p.type !== 'blackboard' && p.type !== 'smartboard' && p.type !== 'wall_chart') {
    ctx.fillStyle = 'rgba(20, 18, 15, 0.22)';
    drawRoundedRect(ctx, p.x + 5, p.y + 8, p.w, p.h, 6);
    ctx.fill();
  }

  switch (p.type) {
    case 'rug': {
      ctx.fillStyle = '#7F1D1D';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, p.x + 9, p.y + 9, p.w - 18, p.h - 18, 4);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(254,243,199,0.35)';
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, p.x + 18, p.y + 18, p.w - 36, p.h - 36, 3);
      ctx.stroke();
      break;
    }
    case 'desk_principal':
    case 'desk_teacher': {
      ctx.fillStyle = p.type === 'desk_principal' ? '#4E2E1E' : '#784D2E';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 5);
      ctx.fill();
      ctx.strokeStyle = '#2B180E';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Top bevel highlight
      ctx.fillStyle = 'rgba(255,228,196,0.16)';
      ctx.fillRect(p.x + 6, p.y + 5, p.w - 12, 8);
      // Ledger / papers & pen stand
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(p.x + 24, p.y + 18, 34, 24);
      ctx.fillStyle = '#1E3A5F';
      ctx.fillRect(p.x + p.w - 48, p.y + 14, 28, 20);
      // Brass nameplate
      ctx.fillStyle = '#D9A441';
      ctx.fillRect(p.x + p.w / 2 - 22, p.y + p.h - 12, 44, 6);
      break;
    }
    case 'desk_student':
    case 'desk_exam': {
      // Wooden desk top
      ctx.fillStyle = p.type === 'desk_exam' ? '#92623A' : '#A47148';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.strokeStyle = '#4A2F1B';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Bench legs / steel frame hint
      ctx.fillStyle = '#334155';
      ctx.fillRect(p.x + 12, p.y + p.h - 4, 8, 6);
      ctx.fillRect(p.x + p.w - 20, p.y + p.h - 4, 8, 6);
      // Open notebook on desk
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(p.x + 18, p.y + 8, 24, 18);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.strokeRect(p.x + 18, p.y + 8, 24, 18);
      break;
    }
    case 'desk_computer': {
      ctx.fillStyle = '#475569';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      // Two glowing computer monitors
      for (const ox of [20, 72]) {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(p.x + ox, p.y + 8, 34, 20);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(p.x + ox + 3, p.y + 11, 28, 14);
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(p.x + ox + 4, p.y + 32, 26, 7);
      }
      break;
    }
    case 'server_rack': {
      ctx.fillStyle = '#1E293B';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(p.x + 6, p.y + 8 + i * 15, p.w - 12, 10);
        ctx.fillStyle = (Math.floor(time * 2 + i) % 2 === 0) ? '#22C55E' : '#38BDF8';
        ctx.fillRect(p.x + 10, p.y + 11 + i * 15, 4, 4);
      }
      break;
    }
    case 'blackboard': {
      ctx.fillStyle = '#5C3A21';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 3);
      ctx.fill();
      ctx.fillStyle = '#144530';
      ctx.fillRect(p.x + 5, p.y + 4, p.w - 10, p.h - 8);
      // Chalk lines
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p.x + 22, p.y + 10);
      ctx.lineTo(p.x + p.w * 0.42, p.y + 10);
      ctx.moveTo(p.x + p.w * 0.52, p.y + 13);
      ctx.lineTo(p.x + p.w - 28, p.y + 13);
      ctx.stroke();
      break;
    }
    case 'smartboard': {
      ctx.fillStyle = '#334155';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 3);
      ctx.fill();
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(p.x + 6, p.y + 4, p.w - 12, p.h - 8);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(p.x + 18, p.y + 7, 56, 8);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(p.x + 84, p.y + 7, p.w - 104, 8);
      break;
    }
    case 'wall_chart': {
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
      if (p.label) {
        ctx.fillStyle = '#78350F';
        ctx.font = 'bold 10px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.label, p.x + p.w / 2, p.y + 14);
      }
      break;
    }
    case 'bookshelf': {
      ctx.fillStyle = '#4A2C1D';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 3);
      ctx.fill();
      const colors = ['#991B1B', '#1E3A8A', '#065F46', '#B45309', '#6D28D9', '#374151'];
      for (let bx = p.x + 6; bx < p.x + p.w - 10; bx += 9) {
        ctx.fillStyle = colors[(bx * 3) % colors.length];
        ctx.fillRect(bx, p.y + 7, 7, p.h - 14);
      }
      break;
    }
    case 'trophy_case': {
      ctx.fillStyle = '#3B2314';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(p.x + 6, p.y + 6, p.w - 12, p.h - 12);
      // Brass trophies
      ctx.fillStyle = '#D9A441';
      for (const tx of [24, 55, 86]) {
        ctx.beginPath();
        ctx.arc(p.x + tx, p.y + 18, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(p.x + tx - 3, p.y + 24, 6, 6);
      }
      break;
    }
    case 'podium': {
      ctx.fillStyle = '#6B4226';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.fillStyle = '#FEF9C3';
      ctx.fillRect(p.x + 12, p.y + 8, p.w - 24, 18);
      ctx.strokeStyle = '#3E2723';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
      break;
    }
    case 'sofa': {
      ctx.fillStyle = '#475569';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.fillStyle = '#64748B';
      drawRoundedRect(ctx, p.x + 8, p.y + 10, p.w - 16, p.h - 16, 5);
      ctx.fill();
      break;
    }
    case 'globe_table': {
      ctx.fillStyle = '#7C5333';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#4A2F1B';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Globe & reading lamp
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(p.x + 34, p.y + p.h / 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath();
      ctx.arc(p.x + 30, p.y + p.h / 2 - 4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(p.x + p.w - 28, p.y + p.h / 2, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'desk_canteen': {
      ctx.fillStyle = '#FFF7ED';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Tiny chai cups
      ctx.fillStyle = '#C2410C';
      ctx.beginPath();
      ctx.arc(p.x + 30, p.y + 24, 6, 0, Math.PI * 2);
      ctx.arc(p.x + p.w - 30, p.y + 38, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(p.x + 30, p.y + 24, 3, 0, Math.PI * 2);
      ctx.arc(p.x + p.w - 30, p.y + 38, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'counter_chai': {
      ctx.fillStyle = '#7C2D12';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 6);
      ctx.fill();
      ctx.fillStyle = '#FDE68A';
      ctx.fillRect(p.x + 8, p.y + 6, p.w - 16, 14);
      // Steaming brass kettle
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(p.x + 76, p.y + 32, 16, 0, Math.PI * 2);
      ctx.fill();
      // Rising steam puffs
      const sOff = (time * 18) % 16;
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(p.x + 76, p.y + 16 - sOff, 5, 0, Math.PI * 2);
      ctx.fill();
      // Snack tray
      ctx.fillStyle = '#E2E8F0';
      drawRoundedRect(ctx, p.x + 150, p.y + 20, 74, 24, 4);
      ctx.fill();
      ctx.fillStyle = '#B45309';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(p.x + 166 + i * 20, p.y + 32, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'wheelchair_table': {
      ctx.fillStyle = '#0F766E';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 24);
      ctx.fill();
      ctx.strokeStyle = '#064E3B';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#ECFDF5';
      ctx.beginPath();
      ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 22, 0, Math.PI * 2);
      ctx.fill();
      // Inclusive star mark
      ctx.fillStyle = '#047857';
      ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UDL', p.x + p.w / 2, p.y + p.h / 2 + 4);
      break;
    }
    case 'easel': {
      ctx.fillStyle = '#78350F';
      ctx.fillRect(p.x + 8, p.y + 4, 28, 36);
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(p.x + 10, p.y + 6, 24, 24);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(p.x + 18, p.y + 15, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(p.x + 22, p.y + 17, 7, 7);
      break;
    }
    case 'tripod_camera': {
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p.x + 19, p.y + 16);
      ctx.lineTo(p.x + 6, p.y + 36);
      ctx.moveTo(p.x + 19, p.y + 16);
      ctx.lineTo(p.x + 32, p.y + 36);
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      drawRoundedRect(ctx, p.x + 6, p.y + 4, 26, 16, 3);
      ctx.fill();
      // Recording indicator dot (actual camera hardware)
      ctx.fillStyle = Math.floor(time * 2) % 2 === 0 ? '#EF4444' : '#7F1D1D';
      ctx.beginPath();
      ctx.arc(p.x + 28, p.y + 10, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bench': {
      ctx.fillStyle = '#6B4226';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.fillStyle = '#8B5A3C';
      ctx.fillRect(p.x + 4, p.y + 5, p.w - 8, 8);
      ctx.fillRect(p.x + 4, p.y + 18, p.w - 8, 8);
      break;
    }
    case 'noticeboard': {
      ctx.fillStyle = '#5C3A21';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.fillStyle = '#B4885A';
      ctx.fillRect(p.x + 6, p.y + 5, p.w - 12, p.h - 10);
      // Pinned paper notices
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(p.x + 12, p.y + 8, 22, 18);
      ctx.fillRect(p.x + 44, p.y + 8, 28, 16);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(p.x + 82, p.y + 8, 22, 18);
      break;
    }
    case 'fountain': {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      // Stone basin
      ctx.fillStyle = '#9C8E7A';
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      // Shimmering water
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.w / 2 - 10, p.h / 2 - 10, 0, 0, Math.PI * 2);
      ctx.fill();
      // Animated concentric ripples
      for (let i = 0; i < 2; i++) {
        const r = 12 + ((time * 18 + i * 20) % 34);
        ctx.strokeStyle = `rgba(224, 242, 254, ${Math.max(0, 1 - r / 48)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.88, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Center pedestal
      ctx.fillStyle = '#D6CBB8';
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.arc(cx, cy, 5 + Math.sin(time * 5) * 1.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'planter': {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.arc(cx, cy, p.w / 2 - 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15803D';
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + Math.sin(time * 1.5) * 0.04;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, p.w / 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath();
      ctx.arc(cx - 2, cy - 2, p.w / 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'tree_banyan': {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      const sway = Math.sin(time * 1.2) * 3;
      // Wide dappled ground shadow
      ctx.fillStyle = 'rgba(20, 35, 22, 0.25)';
      ctx.beginPath();
      ctx.ellipse(cx + 16, cy + 28, p.w * 0.72, p.h * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      // Trunk
      ctx.fillStyle = '#5C4033';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Layered heritage canopy
      const lobes = [
        [-32, -10, 44, '#14532D'],
        [34, -8, 42, '#166534'],
        [0, -28, 48, '#15803D'],
        [-14, 10, 38, '#166534'],
        [18, 12, 36, '#15803D'],
      ] as const;
      lobes.forEach(([ox, oy, r, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx + ox + sway * 0.6, cy + oy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      // Sunlit crown highlights
      ctx.fillStyle = 'rgba(134, 239, 172, 0.28)';
      ctx.beginPath();
      ctx.arc(cx - 12 + sway, cy - 26, 26, 0, Math.PI * 2);
      ctx.arc(cx + 22 + sway, cy - 16, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'saraswati_statue': {
      const cx = p.x + p.w / 2;
      const baseBottom = p.y + p.h;
      const glowPulse = 0.85 + Math.sin(time * 2.2) * 0.15;

      // Ground contact shadow
      ctx.fillStyle = 'rgba(20, 28, 22, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx + 8, baseBottom - 4, p.w * 0.56, 26, 0, 0, Math.PI * 2);
      ctx.fill();

      // Radiant subtle golden-ivory ground aura
      const aura = ctx.createRadialGradient(cx, p.y + 26, 8, cx, p.y + 26, 78);
      aura.addColorStop(0, `rgba(254, 243, 199, ${0.42 * glowPulse})`);
      aura.addColorStop(0.55, `rgba(245, 158, 11, ${0.14 * glowPulse})`);
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, p.y + 26, 78, 0, Math.PI * 2);
      ctx.fill();

      // Stepped heritage sandstone & marble pedestal (বেদী)
      ctx.fillStyle = '#7C2D12';
      drawRoundedRect(ctx, p.x + 2, p.y + 72, p.w - 4, 46, 8);
      ctx.fill();
      ctx.strokeStyle = '#D9A441';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Second cream-marble step
      ctx.fillStyle = '#EFE9DC';
      drawRoundedRect(ctx, p.x + 12, p.y + 56, p.w - 24, 34, 6);
      ctx.fill();
      ctx.strokeStyle = '#B8A88D';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Top altar slab
      ctx.fillStyle = '#FAF7F0';
      drawRoundedRect(ctx, p.x + 20, p.y + 42, p.w - 40, 20, 5);
      ctx.fill();
      ctx.strokeStyle = '#C5902E';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Engraved plaque on front of pedestal
      ctx.fillStyle = '#1E293B';
      drawRoundedRect(ctx, cx - 40, p.y + 92, 80, 18, 4);
      ctx.fill();
      ctx.strokeStyle = '#D9A441';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#FDE68A';
      ctx.font = '700 10px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('সরস্বতী মূর্তি', cx, p.y + 104.5);

      // Marigold garland swags draped along front ledge
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const gx = p.x + 20 + t * (p.w - 40);
        const gy = p.y + 74 + Math.sin(t * Math.PI) * 10;
        ctx.fillStyle = i % 2 === 0 ? '#F59E0B' : '#EA580C';
        ctx.beginPath();
        ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Corner brass diya lamps with gentle flickering flames
      for (const dx of [-52, 52]) {
        const lx = cx + dx;
        const ly = p.y + 62;
        ctx.fillStyle = '#B45309';
        ctx.beginPath();
        ctx.ellipse(lx, ly + 4, 7, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.ellipse(lx, ly - 1 + Math.sin(time * 9 + dx) * 0.8, 2.8, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luminous golden halo (প্রভামণ্ডল) behind Goddess Saraswati
      ctx.save();
      ctx.fillStyle = `rgba(254, 240, 138, ${0.42 * glowPulse})`;
      ctx.strokeStyle = '#D9A441';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, p.y + 2, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(217, 164, 65, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(cx, p.y + 2, 31, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Sculpted pink-and-white lotus seat (পদ্মাসন)
      for (let i = -3; i <= 3; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#F472B6' : '#FBCFE8';
        ctx.strokeStyle = '#BE185D';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(cx + i * 7.5, p.y + 42 - Math.abs(i) * 1.1, 7, 11, i * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Flowing pure white saree with gold border (শ্বেতবস্ত্র)
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#D9A441';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 24, p.y + 40);
      ctx.quadraticCurveTo(cx - 20, p.y + 18, cx - 10, p.y + 12);
      ctx.lineTo(cx + 10, p.y + 12);
      ctx.quadraticCurveTo(cx + 22, p.y + 18, cx + 25, p.y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upper draped torso & gold sash
      ctx.fillStyle = '#FAF7F0';
      ctx.beginPath();
      ctx.moveTo(cx - 11, p.y + 14);
      ctx.lineTo(cx + 11, p.y + 14);
      ctx.lineTo(cx + 8, p.y + 30);
      ctx.lineTo(cx - 8, p.y + 30);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 9, p.y + 14);
      ctx.lineTo(cx + 9, p.y + 34);
      ctx.stroke();

      // Dark flowing hair behind head
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.ellipse(cx, p.y + 4, 10, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Serene marble-ivory face
      ctx.fillStyle = '#FEF3E2';
      ctx.beginPath();
      ctx.arc(cx, p.y + 1, 7.6, 0, Math.PI * 2);
      ctx.fill();
      // Subtle red bindi
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(cx, p.y - 1.5, 1.3, 0, Math.PI * 2);
      ctx.fill();
      // Serene closed/half-open eyes
      ctx.strokeStyle = '#1C1917';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - 3.6, p.y + 0.5);
      ctx.lineTo(cx - 1.4, p.y + 0.8);
      ctx.moveTo(cx + 1.4, p.y + 0.8);
      ctx.lineTo(cx + 3.6, p.y + 0.5);
      ctx.stroke();

      // Golden crown (মুকুট)
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 7, p.y - 4);
      ctx.lineTo(cx - 5, p.y - 13);
      ctx.lineTo(cx, p.y - 19);
      ctx.lineTo(cx + 5, p.y - 13);
      ctx.lineTo(cx + 7, p.y - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Graceful Veena (বীণা) held diagonally
      ctx.save();
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx - 22, p.y + 34);
      ctx.lineTo(cx + 18, p.y + 8);
      ctx.stroke();
      // Veena gourd resonator
      ctx.fillStyle = '#B45309';
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx - 17, p.y + 31, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 13, p.y + 11, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Small swan (হংস) sculpture on right side of altar
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx + 34, p.y + 42, 8, 5, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 40, p.y + 34, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + 43, p.y + 34);
      ctx.lineTo(cx + 46, p.y + 35);
      ctx.stroke();

      break;
    }
    case 'tree_palm': {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      const sway = Math.sin(time * 1.6 + 1) * 3;
      ctx.fillStyle = 'rgba(20, 35, 22, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx + 12, cy + 20, 44, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2 + sway * 0.015;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.fillStyle = i % 2 === 0 ? '#15803D' : '#16A34A';
        ctx.beginPath();
        ctx.ellipse(26, 0, 26, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'flagpole': {
      const cx = p.x + p.w / 2;
      const base = p.y + p.h - 4;
      // Stepped white/terracotta college flag pedestal
      ctx.fillStyle = '#E7E5E4';
      drawRoundedRect(ctx, cx - 18, base - 14, 36, 14, 4);
      ctx.fill();
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Silver mast
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, base - 12);
      ctx.lineTo(cx, p.y - 36);
      ctx.stroke();
      // Waving saffron-white-green pennant
      const wave = Math.sin(time * 4.2) * 3.5;
      ctx.fillStyle = '#F97316';
      ctx.fillRect(cx + 2, p.y - 34, 34, 7);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cx + 2, p.y - 27 + wave * 0.2, 34, 7);
      ctx.fillStyle = '#15803D';
      ctx.fillRect(cx + 2, p.y - 20 + wave * 0.4, 34, 7);
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx + 19, p.y - 23.5 + wave * 0.2, 2.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(cx, p.y - 38, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bell_tower': {
      const cx = p.x + p.w / 2;
      const swing = Math.sin(time * 3.5) * 0.08;
      // Timber/iron frame
      ctx.fillStyle = '#451A03';
      ctx.fillRect(p.x + 8, p.y + 8, 6, p.h - 10);
      ctx.fillRect(p.x + p.w - 14, p.y + 8, 6, p.h - 10);
      ctx.fillRect(p.x + 4, p.y + 4, p.w - 8, 8);
      // Hanging brass bell
      ctx.save();
      ctx.translate(cx, p.y + 12);
      ctx.rotate(swing);
      ctx.fillStyle = '#D97706';
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(8, 0);
      ctx.lineTo(13, 22);
      ctx.lineTo(-13, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(0, 24, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#FEF3C7';
      ctx.font = '700 8px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BELL', cx, p.y + p.h + 4);
      break;
    }
    case 'hut': {
      // Cozy Bengal village mud & thatch cottage
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      drawRoundedRect(ctx, p.x + 10, p.y + 18, p.w, p.h - 8, 12);
      ctx.fill();
      // Mud walls
      ctx.fillStyle = '#D6C2A3';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, p.x + 10, p.y + 42, p.w - 20, p.h - 46, 6);
      ctx.fill();
      ctx.stroke();
      // Warm doorway & window glow
      ctx.fillStyle = '#451A03';
      drawRoundedRect(ctx, p.x + p.w / 2 - 14, p.y + p.h - 42, 28, 38, 4);
      ctx.fill();
      ctx.fillStyle = '#FDE68A';
      ctx.fillRect(p.x + 28, p.y + 62, 18, 16);
      ctx.fillRect(p.x + p.w - 46, p.y + 62, 18, 16);
      // Sloped straw thatch roof
      ctx.fillStyle = '#92400E';
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x - 4, p.y + 52);
      ctx.lineTo(p.x + p.w / 2, p.y + 4);
      ctx.lineTo(p.x + p.w + 4, p.y + 52);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Roof highlight stripes
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.35)';
      ctx.lineWidth = 2;
      for (let i = 1; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(p.x + p.w / 2, p.y + 8);
        ctx.lineTo(p.x + (p.w / 6) * i, p.y + 50);
        ctx.stroke();
      }
      break;
    }
    case 'puddle_stagnant': {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      ctx.fillStyle = 'rgba(14, 116, 144, 0.62)';
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.w / 2, p.h / 2, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Expanding raindrop ripples
      for (let i = 0; i < 2; i++) {
        const rr = 6 + ((time * 22 + i * 24) % (p.w * 0.42));
        ctx.strokeStyle = `rgba(224, 242, 254, ${Math.max(0, 0.7 - rr / (p.w * 0.45))})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx + (i === 0 ? -12 : 14), cy + (i === 0 ? -4 : 5), rr, rr * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Subtle Dengue warning badge
      ctx.fillStyle = 'rgba(185, 28, 28, 0.88)';
      drawRoundedRect(ctx, cx - 28, cy - 10, 56, 18, 4);
      ctx.fill();
      ctx.fillStyle = '#FEF2F2';
      ctx.font = '700 9px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CLEAN!', cx, cy + 2.5);
      break;
    }
    case 'mosquito_net_stall': {
      ctx.fillStyle = '#0F766E';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#99F6E4';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // White health cross & camp roof banner
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, p.x + 14, p.y + 12, p.w - 28, p.h - 24, 5);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(p.x + p.w / 2 - 4, p.y + 19, 8, 24);
      ctx.fillRect(p.x + p.w / 2 - 12, p.y + 27, 24, 8);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('HEALTH CAMP', p.x + p.w / 2, p.y + p.h - 14);
      break;
    }
    case 'handpump': {
      const cx = p.x + p.w / 2;
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.arc(cx, p.y + p.h / 2 + 6, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.arc(cx, p.y + p.h / 2 + 8, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(cx - 5, p.y + 8, 10, 26);
      ctx.fillRect(cx + 2, p.y + 12, 16, 5);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 8px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SAFE H2O', cx, p.y + p.h + 4);
      break;
    }
    case 'village_banner': {
      ctx.fillStyle = '#7C2D12';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FEF9C3';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DENGUE & MALARIA CAMP', p.x + p.w / 2, p.y + 24);
      break;
    }
    case 'drain_clean': {
      ctx.fillStyle = '#334155';
      drawRoundedRect(ctx, p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(p.x + 6, p.y + 9, p.w - 12, 10);
      ctx.fillStyle = '#E0F2FE';
      ctx.font = '700 8px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CLEAN DRAIN', p.x + p.w / 2, p.y + 17);
      break;
    }
  }
}

// ==========================================================
// PROMINENT, REALISTIC ARTICULATED CHARACTER BODY RENDERER
// Tall ~72px visual silhouette with distinct shoulders, arms,
// legs, shoes, stride swing, clothing, backpack, hair & face!
// ==========================================================
export function drawCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: Direction,
  walkPhase: number,
  isMoving: boolean,
  appearance: CharacterAppearance,
  label?: string,
  highlightColor?: string,
  time = 0,
  isPlayer = false
) {
  const stride = isMoving ? Math.sin(walkPhase) : 0;
  const bob = isMoving ? Math.abs(Math.cos(walkPhase)) * 3.2 : Math.sin(time * 2.2) * 0.9;
  const armSwing = stride * 7.5;
  const legSwing = stride * 8.5;

  ctx.save();
  ctx.translate(x, y);

  // Player / active quest ground ring
  if (highlightColor) {
    const pulse = 1 + Math.sin(time * 4) * 0.08;
    ctx.strokeStyle = highlightColor;
    ctx.lineWidth = isPlayer ? 2.5 : 3;
    ctx.globalAlpha = isPlayer ? 0.65 : 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 6, 26 * pulse, 11 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Sun-angled directional cast shadow + tight contact shadow
  ctx.fillStyle = 'rgba(18, 20, 24, 0.24)';
  ctx.beginPath();
  ctx.ellipse(6, 7, 19, 8.5, 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(12, 14, 18, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 5, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const bodyY = -bob;
  const isSide = facing === 'left' || facing === 'right';
  const dirSign = facing === 'left' ? -1 : 1;

  // BACKPACK (rendered behind torso when facing down/side; on top when facing up)
  const drawBackpack = () => {
    if (!appearance.hasBackpack) return;
    const bpColor = '#3E2723';
    const bpAccent = '#B45309';
    if (facing === 'up') {
      ctx.fillStyle = bpColor;
      drawRoundedRect(ctx, -13, bodyY - 40, 26, 24, 6);
      ctx.fill();
      ctx.fillStyle = bpAccent;
      drawRoundedRect(ctx, -10, bodyY - 30, 20, 11, 3);
      ctx.fill();
    } else if (isSide) {
      const bx = facing === 'right' ? -16 : 6;
      ctx.fillStyle = bpColor;
      drawRoundedRect(ctx, bx, bodyY - 40, 11, 22, 4);
      ctx.fill();
    }
  };

  if (facing !== 'up') drawBackpack();

  // ---------------- LEGS & SHOES ----------------
  const isLongGarment = appearance.outfit === 'saree';
  if (!isLongGarment) {
    const leftLegY = bodyY - 16 + (isSide ? -legSwing * 0.4 : legSwing * 0.5);
    const rightLegY = bodyY - 16 + (isSide ? legSwing * 0.4 : -legSwing * 0.5);
    const leftLegX = isSide ? -3 + legSwing * 0.7 * dirSign : -6.5;
    const rightLegX = isSide ? 2 - legSwing * 0.7 * dirSign : 6.5;

    // Left leg
    ctx.fillStyle = appearance.bottom;
    drawRoundedRect(ctx, leftLegX - 4.8, leftLegY, 9.6, 17, 4);
    ctx.fill();
    // Shoe
    ctx.fillStyle = '#1C1917';
    drawRoundedRect(ctx, leftLegX - 5, leftLegY + 13.5, 10.5, 6, 3);
    ctx.fill();

    // Right leg
    ctx.fillStyle = appearance.bottom;
    drawRoundedRect(ctx, rightLegX - 4.8, rightLegY, 9.6, 17, 4);
    ctx.fill();
    ctx.fillStyle = '#1C1917';
    drawRoundedRect(ctx, rightLegX - 5, rightLegY + 13.5, 10.5, 6, 3);
    ctx.fill();
  } else {
    // Graceful Saree pleats with soft step peek
    ctx.fillStyle = appearance.bottom;
    ctx.beginPath();
    ctx.moveTo(-13, bodyY - 22);
    ctx.lineTo(13, bodyY - 22);
    ctx.lineTo(15 + stride * 1.5, bodyY + 2);
    ctx.lineTo(-15 + stride * 1.5, bodyY + 2);
    ctx.closePath();
    ctx.fill();
    // Gold/accent border hem
    ctx.fillStyle = appearance.accent;
    ctx.fillRect(-14.5 + stride * 1.5, bodyY - 2, 29, 4);
    // Shoes
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.ellipse(-6, bodyY + 4, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.ellipse(6, bodyY + 4, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------------- BACK ARM (when side-facing) ----------------
  const torsoWidth = isSide ? 20 : 30;
  const shoulderY = bodyY - 43;

  const drawArm = (sideOffset: number, swingY: number, isFrontHand: boolean) => {
    const ax = sideOffset;
    const ay = shoulderY + 3;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(isSide ? swingY * 0.04 * dirSign : swingY * 0.015);
    // Sleeve
    ctx.fillStyle = appearance.top;
    drawRoundedRect(ctx, -4.5, 0, 9, 16, 4);
    ctx.fill();
    // Forearm & hand
    ctx.fillStyle = appearance.skin;
    drawRoundedRect(ctx, -3.5, 13, 7, 10, 3.5);
    ctx.fill();
    // Subtle held prop
    if (isFrontHand && appearance.propInHand && appearance.propInHand !== 'none') {
      if (appearance.propInHand === 'notebook') {
        ctx.fillStyle = '#7C2D12';
        ctx.fillRect(-4, 17, 11, 13);
        ctx.fillStyle = '#FAF7F0';
        ctx.fillRect(-2.5, 18.5, 8, 10);
      } else if (appearance.propInHand === 'tablet') {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(-4, 16, 11, 13);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(-2.5, 17.5, 8, 9);
      } else if (appearance.propInHand === 'teacup') {
        ctx.fillStyle = '#FDE68A';
        ctx.fillRect(-3, 18, 7, 6);
      } else if (appearance.propInHand === 'briefcase') {
        ctx.fillStyle = '#451A03';
        drawRoundedRect(ctx, -6, 20, 14, 10, 2);
        ctx.fill();
      } else if (appearance.propInHand === 'chalk') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-1, 20, 3, 6);
      }
    }
    ctx.restore();
  };

  if (isSide) {
    drawArm(dirSign * -2, -armSwing, false);
  } else {
    drawArm(-torsoWidth / 2 - 2.5, armSwing, false);
    drawArm(torsoWidth / 2 + 2.5, -armSwing, true);
  }

  // ---------------- PROMINENT CONTOURED TORSO ----------------
  ctx.fillStyle = appearance.top;
  drawRoundedRect(ctx, -torsoWidth / 2, shoulderY, torsoWidth, 27, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(15,23,42,0.22)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Subtle shoulder light highlight
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(-torsoWidth / 2 + 4, shoulderY + 2, torsoWidth - 8, 5);

  // Outfit-specific realistic detailing
  if (appearance.outfit === 'blazer') {
    // Crisp inner shirt V + tie
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.moveTo(-6, shoulderY);
    ctx.lineTo(6, shoulderY);
    ctx.lineTo(0, shoulderY + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = appearance.accent;
    ctx.fillRect(-2, shoulderY + 2, 4, 15);
  } else if (appearance.outfit === 'saree') {
    // Draped diagonal saree pallu
    ctx.fillStyle = appearance.bottom;
    ctx.beginPath();
    ctx.moveTo(-torsoWidth / 2 + 1, shoulderY + 1);
    ctx.lineTo(-2, shoulderY + 1);
    ctx.lineTo(torsoWidth / 2 - 1, shoulderY + 25);
    ctx.lineTo(torsoWidth / 2 - 9, shoulderY + 27);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = appearance.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (appearance.outfit === 'kurti_dupatta') {
    // Graceful draped dupatta sash
    ctx.fillStyle = appearance.bottom;
    ctx.fillRect(-torsoWidth / 2 + 2, shoulderY, 7, 29);
    // Hem extension for kurti
    ctx.fillStyle = appearance.top;
    ctx.fillRect(-torsoWidth / 2 + 1, shoulderY + 22, torsoWidth - 2, 10);
    ctx.fillStyle = appearance.accent;
    ctx.fillRect(-torsoWidth / 2 + 1, shoulderY + 29, torsoWidth - 2, 2.5);
  } else if (appearance.outfit === 'sweater_shirt') {
    ctx.fillStyle = appearance.accent;
    ctx.beginPath();
    ctx.moveTo(-5, shoulderY);
    ctx.lineTo(5, shoulderY);
    ctx.lineTo(0, shoulderY + 10);
    ctx.closePath();
    ctx.fill();
  } else if (appearance.outfit === 'shirt_pants') {
    // Belt + collar hint
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(-torsoWidth / 2 + 1, shoulderY + 24, torsoWidth - 2, 3.5);
    if (facing !== 'up') {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillRect(-1, shoulderY + 2, 2, 22);
    }
  }

  // College ID Lanyard Badge
  if (appearance.hasLanyard && facing !== 'up') {
    ctx.strokeStyle = '#1E40AF';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, shoulderY);
    ctx.lineTo(0, shoulderY + 13);
    ctx.lineTo(6, shoulderY);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-3.5, shoulderY + 12, 7, 8);
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(-2.5, shoulderY + 13, 5, 2.5);
  }

  // Front arm (when side-facing)
  if (isSide) {
    drawArm(dirSign * 2, armSwing, true);
  }

  // Backpack drawn on top if facing away (up)
  if (facing === 'up') drawBackpack();

  // ---------------- NECK & REALISTIC HEAD ----------------
  const headCenterY = shoulderY - 12.5;
  ctx.fillStyle = appearance.skin;
  ctx.fillRect(-4.5, shoulderY - 5, 9, 8);

  // Head silhouette (warmly shaded)
  ctx.fillStyle = appearance.skin;
  ctx.beginPath();
  ctx.ellipse(0, headCenterY, 12.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,35,20,0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Ears
  if (!isSide) {
    ctx.fillStyle = appearance.skin;
    ctx.beginPath();
    ctx.arc(-12.5, headCenterY + 1, 2.8, 0, Math.PI * 2);
    ctx.arc(12.5, headCenterY + 1, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hair styles
  ctx.fillStyle = appearance.hair;
  if (facing === 'up') {
    ctx.beginPath();
    ctx.ellipse(0, headCenterY - 1, 13.2, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();
    if (appearance.hairStyle === 'bun') {
      ctx.beginPath();
      ctx.arc(0, headCenterY + 5, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D97706';
      ctx.fillRect(-5, headCenterY + 1, 10, 2);
    }
  } else {
    // Crown & fringe
    ctx.beginPath();
    ctx.arc(0, headCenterY - 3, 13.2, Math.PI * 0.92, Math.PI * 2.08);
    ctx.fill();
    if (appearance.hairStyle === 'parted' || appearance.hairStyle === 'silver') {
      ctx.beginPath();
      ctx.ellipse(-3, headCenterY - 9, 9, 5, -0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (appearance.hairStyle === 'bob') {
      ctx.fillRect(-13.2, headCenterY - 4, 4, 12);
      ctx.fillRect(9.2, headCenterY - 4, 4, 12);
    } else if (appearance.hairStyle === 'bun') {
      ctx.beginPath();
      ctx.arc(0, headCenterY - 16, 6.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Facial features (eyes, blink, glasses, beard, smile)
  if (facing !== 'up') {
    const blink = Math.sin(time * 0.9 + x * 0.03) > 0.98;
    const eyeShiftX = isSide ? dirSign * 4.5 : 0;
    const eyeY = headCenterY + 1;

    if (appearance.hasBeard) {
      ctx.fillStyle = '#9CA3AF';
      ctx.beginPath();
      ctx.ellipse(eyeShiftX, headCenterY + 8, 9, 5, 0, 0, Math.PI);
      ctx.fill();
    }

    ctx.fillStyle = '#18181B';
    if (blink) {
      ctx.fillRect(-6 + eyeShiftX, eyeY, 4, 1.4);
      ctx.fillRect(2 + eyeShiftX, eyeY, 4, 1.4);
    } else {
      ctx.beginPath();
      ctx.arc(-4.2 + eyeShiftX, eyeY, 1.75, 0, Math.PI * 2);
      if (!isSide) ctx.arc(4.2 + eyeShiftX, eyeY, 1.75, 0, Math.PI * 2);
      ctx.fill();
    }

    if (appearance.hasGlasses) {
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(-7.5 + eyeShiftX, eyeY - 3, 6.2, 5);
      if (!isSide) {
        ctx.strokeRect(1.3 + eyeShiftX, eyeY - 3, 6.2, 5);
        ctx.beginPath();
        ctx.moveTo(-1.3 + eyeShiftX, eyeY - 0.5);
        ctx.lineTo(1.3 + eyeShiftX, eyeY - 0.5);
        ctx.stroke();
      }
    }

    // Gentle smile
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(eyeShiftX, headCenterY + 5.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // Name tag underneath character (subtle, crisp, never cluttered)
  if (label) {
    ctx.font = '600 11px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
    const tw = ctx.measureText(label).width;
    const tagW = tw + 14;
    const tagY = 12;
    ctx.fillStyle = isPlayer ? 'rgba(20, 32, 46, 0.88)' : 'rgba(255, 252, 245, 0.92)';
    drawRoundedRect(ctx, -tagW / 2, tagY, tagW, 19, 5);
    ctx.fill();
    ctx.strokeStyle = isPlayer ? 'rgba(217, 164, 65, 0.7)' : 'rgba(30, 41, 59, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = isPlayer ? '#FEF3C7' : '#1E293B';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, tagY + 13);
  }

  ctx.restore();
}

export function renderCampusWorld(
  ctx: CanvasRenderingContext2D,
  viewportW: number,
  viewportH: number,
  cameraX: number,
  cameraY: number,
  zoom: number,
  player: RenderPlayerState,
  npcs: NpcDef[],
  language: Language,
  activeQuest: QuestDef | null,
  completedRooms: Set<string>,
  nearestNpc: NpcDef | null,
  tapMarker: TapMarker | null,
  particles: Particle[],
  time: number,
  effectiveTimeOfDay: Exclude<TimeOfDay, 'auto'> = 'morning',
  roamingPeers: RoamingPeer[] = [],
  dustPuffs: DustPuff[] = [],
  floatingTexts: FloatingText[] = [],
  weatherSeason: WeatherSeason = 'sunny'
) {
  const isMonsoon = weatherSeason === 'monsoon';
  // Deep heritage exterior framing backdrop matching time of day & season
  ctx.fillStyle = isMonsoon
    ? '#17232E'
    : effectiveTimeOfDay === 'dusk'
      ? '#161F28'
      : effectiveTimeOfDay === 'sunset'
        ? '#352A27'
        : '#2B3B2E';
  ctx.fillRect(0, 0, viewportW, viewportH);

  ctx.save();
  ctx.translate(viewportW / 2, viewportH / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-cameraX, -cameraY);

  // Outer campus lawn border
  ctx.fillStyle = '#3F5D3A';
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // Subtle decorative grass stripes outside walls
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let gx = 0; gx < WORLD_WIDTH; gx += 120) {
    ctx.fillRect(gx, 0, 60, WORLD_HEIGHT);
  }

  // 1. RENDER FLOORS & ROOM BOUNDARIES
  for (const room of ROOMS) {
    const pat = getFloorPattern(ctx, room.floor);
    ctx.fillStyle = pat || '#E6DEC9';
    ctx.fillRect(room.x, room.y, room.w, room.h);

    // Courtyard central lush lawn beds
    if (room.id === 'courtyard') {
      ctx.fillStyle = '#4C7C44';
      drawRoundedRect(ctx, 680, 680, 260, 220, 26);
      ctx.fill();
      drawRoundedRect(ctx, 1550, 680, 270, 220, 26);
      ctx.fill();
      // Stone garden edging
      ctx.strokeStyle = '#B8A88D';
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 680, 680, 260, 220, 26);
      ctx.stroke();
      drawRoundedRect(ctx, 1550, 680, 270, 220, 26);
      ctx.stroke();
    }

    // Subtle inset shade for inactive rooms so current room POPs dramatically
    const isCurrent = room.id === player.currentRoomId;
    if (!isCurrent && !room.id.includes('corridor')) {
      ctx.fillStyle = 'rgba(22, 28, 36, 0.12)';
      ctx.fillRect(room.x, room.y, room.w, room.h);
    }

    // Warm golden morning sunlight beams through rooms
    if (!room.id.includes('corridor')) {
      ctx.save();
      ctx.fillStyle = isCurrent ? 'rgba(255, 241, 198, 0.14)' : 'rgba(255, 241, 198, 0.06)';
      ctx.beginPath();
      ctx.moveTo(room.x + room.w * 0.18, room.y);
      ctx.lineTo(room.x + room.w * 0.45, room.y);
      ctx.lineTo(room.x + room.w * 0.72, room.y + room.h);
      ctx.lineTo(room.x + room.w * 0.42, room.y + room.h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Highlight floor border inside active quest target room
    if (activeQuest && activeQuest.roomId === room.id) {
      const pulse = 0.35 + Math.sin(time * 3.5) * 0.18;
      ctx.strokeStyle = `rgba(217, 150, 32, ${pulse})`;
      ctx.lineWidth = 6;
      ctx.strokeRect(room.x + 8, room.y + 8, room.w - 16, room.h - 16);
    }
  }

  // 2. RENDER FLAT GROUND PROPS (rugs, charts)
  for (const room of ROOMS) {
    for (const p of room.props) {
      if (p.type === 'rug' || p.type === 'wall_chart') drawProp(ctx, p, time);
    }
  }

  // Tap-to-walk destination ripple marker
  if (tapMarker && tapMarker.life > 0) {
    const prog = 1 - tapMarker.life;
    ctx.strokeStyle = `rgba(217, 164, 65, ${tapMarker.life})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(tapMarker.x, tapMarker.y, 10 + prog * 24, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 3. RENDER 3D EXTRUDED ARCHITECTURAL WALLS
  for (const w of WALLS) {
    // Wall drop shadow
    ctx.fillStyle = 'rgba(15, 20, 26, 0.25)';
    ctx.fillRect(w.x + 4, w.y + 8, w.w, w.h);

    if (w.kind === 'pillar') {
      ctx.fillStyle = '#B45309';
      drawRoundedRect(ctx, w.x, w.y - 8, w.w, w.h + 8, 4);
      ctx.fill();
      ctx.fillStyle = '#E7D8C0';
      drawRoundedRect(ctx, w.x + 4, w.y - 4, w.w - 8, w.h - 4, 2);
      ctx.fill();
      continue;
    }

    if (w.kind === 'hedge') {
      ctx.fillStyle = '#14532D';
      drawRoundedRect(ctx, w.x, w.y - 4, w.w, w.h + 4, 6);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.globalAlpha = 0.25;
      ctx.fillRect(w.x + 2, w.y - 3, Math.max(4, w.w - 4), Math.max(4, w.h - 4));
      ctx.globalAlpha = 1;
      continue;
    }

    // Terracotta heritage brick body
    ctx.fillStyle = w.kind === 'brick' ? '#7C3E2A' : '#574238';
    ctx.fillRect(w.x, w.y, w.w, w.h);

    // Top extruded cornice cap
    ctx.fillStyle = w.kind === 'brick' ? '#C28A69' : '#B8A896';
    ctx.fillRect(w.x, w.y - 6, w.w, 8);
    ctx.fillStyle = '#3E2723';
    ctx.fillRect(w.x, w.y + w.h - 2, w.w, 2);
  }

  // East Campus Gate welcome arches to Monsoon Village
  for (const gate of [
    { y: 495, h: 130, label: 'Monsoon Village', sub: language === 'bn' ? 'স্বাস্থ্য ক্যাম্প →' : 'Health Camp →' },
    { y: 1135, h: 110, label: 'Monsoon Village', sub: language === 'bn' ? 'স্বাস্থ্য ক্যাম্প →' : 'Health Camp →' },
  ]) {
    const cy = gate.y + gate.h / 2;
    ctx.save();
    // Teal welcome threshold mat
    ctx.fillStyle = 'rgba(15, 118, 110, 0.28)';
    drawRoundedRect(ctx, 2462, gate.y + 4, 48, gate.h - 8, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Wooden gate pillar posts
    ctx.fillStyle = '#5C3A21';
    drawRoundedRect(ctx, 2475, gate.y - 6, 26, 14, 3);
    ctx.fill();
    drawRoundedRect(ctx, 2475, gate.y + gate.h - 8, 26, 14, 3);
    ctx.fill();
    ctx.fillStyle = '#D9A441';
    ctx.fillRect(2479, gate.y - 2, 18, 4);
    ctx.fillRect(2479, gate.y + gate.h - 4, 18, 4);

    // Animated directional arrow pointing east into village
    const shift = Math.sin(time * 4) * 3;
    ctx.fillStyle = '#5EEAD4';
    ctx.beginPath();
    ctx.moveTo(2498 + shift, cy);
    ctx.lineTo(2486 + shift, cy - 8);
    ctx.lineTo(2486 + shift, cy + 8);
    ctx.closePath();
    ctx.fill();

    // Gate signboard right above opening
    const bw = 132;
    const bh = 36;
    const bx = 2489 - bw / 2;
    const by = gate.y - bh - 10;
    ctx.fillStyle = 'rgba(10, 15, 22, 0.4)';
    drawRoundedRect(ctx, bx + 2, by + 3, bw, bh, 7);
    ctx.fill();
    ctx.fillStyle = '#0F766E';
    drawRoundedRect(ctx, bx, by, bw, bh, 7);
    ctx.fill();
    ctx.strokeStyle = '#99F6E4';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FEF9C3';
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(gate.label, 2489, by + 15);
    ctx.fillStyle = '#CCFBF1';
    ctx.font = '600 9.5px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(gate.sub, 2489, by + 29);
    ctx.restore();
  }

  // 3B. ARCHITECTURAL DOORWAY THRESHOLDS, JAMBS & ENTRY ARROWS (makes every gate unmistakable!)
  interface DoorGateDef {
    roomId: string;
    orientation: 'horizontal' | 'vertical';
    enterDir: 'up' | 'down' | 'left' | 'right';
    x: number; // left edge of gap (or wall center-left for vertical)
    y: number; // top edge of wall (or top of gap for vertical)
    span: number; // gap width or height
    labelEn: string;
    subjectEn: string;
    subjectBn: string;
    badge: string;
    color: string;
    signPos: 'above' | 'below' | 'above_side';
  }

  const DOOR_GATES: DoorGateDef[] = [
    // Top wing south doors (from North Corridor, walk UP into room)
    {
      roomId: 'principal',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 250,
      y: 468,
      span: 120,
      labelEn: "Principal's Office",
      subjectEn: 'Admin · Attendance · Guide',
      subjectBn: 'অধ্যক্ষ কক্ষ · নির্দেশনা',
      badge: 'HQ',
      color: '#92400E',
      signPos: 'above',
    },
    {
      roomId: 'room101',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 750,
      y: 468,
      span: 120,
      labelEn: 'Room 101 · Child Dev',
      subjectEn: 'Childhood & Growing Up',
      subjectBn: 'শিশু বিকাশ ও শিক্ষা মনোবিজ্ঞান',
      badge: 'SEM 1',
      color: '#1E40AF',
      signPos: 'above',
    },
    {
      roomId: 'library',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 1280,
      y: 468,
      span: 120,
      labelEn: 'Central Library',
      subjectEn: 'Books · Notes · Practice',
      subjectBn: 'গ্রন্থাগার · বই ও রিভিশন',
      badge: 'LIB',
      color: '#0F766E',
      signPos: 'above',
    },
    {
      roomId: 'room102',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 1780,
      y: 468,
      span: 120,
      labelEn: 'Room 102 · Pedagogy',
      subjectEn: 'Learning Design & Methods',
      subjectBn: 'পেডাগজি ও পাঠদান পদ্ধতি',
      badge: 'SEM 2',
      color: '#1D4ED8',
      signPos: 'above',
    },
    {
      roomId: 'ict_lab',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 2220,
      y: 468,
      span: 120,
      labelEn: 'ICT & Media Lab',
      subjectEn: 'Digital Ed & Smart Board (EPC 3)',
      subjectBn: 'আইসিটি ও স্মার্ট শিক্ষা (EPC 3)',
      badge: 'SEM 3',
      color: '#0369A1',
      signPos: 'above',
    },
    // Middle wing — Psychology Lab (3 doors)
    {
      roomId: 'psych_lab',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 280,
      y: 632,
      span: 120,
      labelEn: 'Psychology Lab',
      subjectEn: 'Guidance, Tests & Counseling',
      subjectBn: 'মনোবিজ্ঞান ও কাউন্সেলিং ল্যাব',
      badge: 'PSY',
      color: '#4338CA',
      signPos: 'above',
    },
    {
      roomId: 'psych_lab',
      orientation: 'vertical',
      enterDir: 'left',
      x: 586,
      y: 820,
      span: 120,
      labelEn: 'Psychology Lab',
      subjectEn: 'Tests & Counseling',
      subjectBn: 'মনোবিজ্ঞান ল্যাব',
      badge: 'PSY',
      color: '#4338CA',
      signPos: 'above_side',
    },
    {
      roomId: 'psych_lab',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 280,
      y: 1106,
      span: 120,
      labelEn: 'Psychology Lab',
      subjectEn: 'Guidance, Tests & Counseling',
      subjectBn: 'মনোবিজ্ঞান ও কাউন্সেলিং ল্যাব',
      badge: 'PSY',
      color: '#4338CA',
      signPos: 'above',
    },
    // Middle wing — Micro-Teaching Studio (3 doors)
    {
      roomId: 'micro_studio',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 2130,
      y: 632,
      span: 120,
      labelEn: 'Micro-Teaching Studio',
      subjectEn: '5 Teaching Skills & Demo',
      subjectBn: 'মাইক্রো-টিচিং ও ডেমো ক্লাস',
      badge: 'SEM 2',
      color: '#B45309',
      signPos: 'above',
    },
    {
      roomId: 'micro_studio',
      orientation: 'vertical',
      enterDir: 'right',
      x: 1894,
      y: 820,
      span: 120,
      labelEn: 'Micro Studio',
      subjectEn: 'Teaching Demo',
      subjectBn: 'মাইক্রো-টিচিং',
      badge: 'SEM 2',
      color: '#B45309',
      signPos: 'above_side',
    },
    {
      roomId: 'micro_studio',
      orientation: 'horizontal',
      enterDir: 'up',
      x: 2130,
      y: 1106,
      span: 120,
      labelEn: 'Micro-Teaching Studio',
      subjectEn: '5 Teaching Skills & Demo',
      subjectBn: 'মাইক্রো-টিচিং ও ডেমো ক্লাস',
      badge: 'SEM 2',
      color: '#B45309',
      signPos: 'above',
    },
    // Bottom wing north doors (from South Corridor, walk DOWN into room)
    {
      roomId: 'canteen',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 360,
      y: 1256,
      span: 120,
      labelEn: 'Canteen · Bandana Didi',
      subjectEn: 'Chai, Tiffin & Group Quiz',
      subjectBn: 'ক্যান্টিন · বন্দনা দিদি ও আড্ডা',
      badge: 'REST',
      color: '#C2410C',
      signPos: 'below',
    },
    {
      roomId: 'inclusive_room',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1070,
      y: 1256,
      span: 120,
      labelEn: 'Inclusive & Art Room',
      subjectEn: 'UDL, Drama & Art (EPC 2)',
      subjectBn: 'অন্তর্ভুক্তিমূলক শিক্ষা ও চারুকলা',
      badge: 'SEM 4',
      color: '#047857',
      signPos: 'below',
    },
    {
      roomId: 'exam_hall',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1910,
      y: 1256,
      span: 160,
      labelEn: 'Exam & Viva Hall',
      subjectEn: 'Semester Exam & External Viva',
      subjectBn: 'পরীক্ষা, সেমিনার ও ভাইভা হল',
      badge: 'EXAM',
      color: '#7C2D12',
      signPos: 'below',
    },
    // South Annex Walkway exits (from Canteen, Inclusive, Exam Hall down to South Promenade)
    {
      roomId: 'south_promenade',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 560,
      y: 1650,
      span: 120,
      labelEn: 'South Annex Gate',
      subjectEn: 'Science Lab · Auditorium',
      subjectBn: 'বিজ্ঞান ল্যাব ও অডিটোরিয়াম →',
      badge: 'NEW',
      color: '#0284C7',
      signPos: 'above',
    },
    {
      roomId: 'south_promenade',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1210,
      y: 1650,
      span: 120,
      labelEn: 'South Annex Gate',
      subjectEn: 'Auditorium · Music Studio',
      subjectBn: 'মঞ্চ, সংগীত ও খেলার মাঠ →',
      badge: 'NEW',
      color: '#991B1B',
      signPos: 'above',
    },
    {
      roomId: 'south_promenade',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1720,
      y: 1650,
      span: 140,
      labelEn: 'Sports & Stage Way',
      subjectEn: 'Music · Sports · Yoga',
      subjectBn: 'মিউজিক, স্পোর্টস ও যোগা →',
      badge: 'NEW',
      color: '#15803D',
      signPos: 'above',
    },
    // Brand-New South Annex Rooms (4 gates)
    {
      roomId: 'science_lab',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 320,
      y: 1776,
      span: 120,
      labelEn: 'Science & TLM Lab',
      subjectEn: 'Experiments & Low-Cost TLM',
      subjectBn: 'বিজ্ঞান ও টিএলএম ল্যাব',
      badge: 'NEW',
      color: '#0284C7',
      signPos: 'below',
    },
    {
      roomId: 'auditorium',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1020,
      y: 1776,
      span: 160,
      labelEn: 'Seminar Auditorium',
      subjectEn: 'Stage, Debate & Stories',
      subjectBn: 'অডিটোরিয়াম ও মঞ্চ স্টোরি',
      badge: 'STAGE',
      color: '#991B1B',
      signPos: 'below',
    },
    {
      roomId: 'music_studio',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 1740,
      y: 1776,
      span: 120,
      labelEn: 'Music & Art Studio',
      subjectEn: 'Song, Drama & Alpana (EPC 2)',
      subjectBn: 'সংগীত, নাটক ও আর্ট স্টুডিও',
      badge: 'EPC 2',
      color: '#7E22CE',
      signPos: 'below',
    },
    {
      roomId: 'sports_ground',
      orientation: 'horizontal',
      enterDir: 'down',
      x: 2510,
      y: 1776,
      span: 160,
      labelEn: 'Sports & Yoga Ground',
      subjectEn: 'PE, Play & Pranayama (EPC 4)',
      subjectBn: 'খেলার মাঠ ও যোগা প্রাঙ্গণ',
      badge: 'EPC 4',
      color: '#15803D',
      signPos: 'below',
    },
  ];

  // Draw ground mats, wooden door jambs & animated directional chevrons UNDER characters
  for (const g of DOOR_GATES) {
    const isQuest = activeQuest?.roomId === g.roomId;
    const pulse = isQuest ? 0.55 + Math.sin(time * 4.5) * 0.25 : 0.32;
    const arrowShift = Math.sin(time * 4.2) * 3;
    ctx.save();

    if (g.orientation === 'horizontal') {
      const cx = g.x + g.span / 2;
      const matY = g.enterDir === 'up' ? g.y + 4 : g.y - 16;
      const matH = 30;
      // Welcome threshold mat
      ctx.fillStyle = isQuest ? `rgba(245, 158, 11, ${pulse * 0.65})` : 'rgba(250, 247, 240, 0.72)';
      drawRoundedRect(ctx, g.x + 6, matY, g.span - 12, matH, 5);
      ctx.fill();
      ctx.strokeStyle = isQuest ? '#F59E0B' : g.color;
      ctx.lineWidth = isQuest ? 2.6 : 2;
      ctx.stroke();

      // Inner accent carpet stripe
      ctx.fillStyle = isQuest ? 'rgba(217, 119, 6, 0.28)' : `${g.color}28`;
      ctx.fillRect(g.x + 12, matY + 5, g.span - 24, matH - 10);

      // Carved teak door jambs on left & right edge of opening
      for (const jx of [g.x - 4, g.x + g.span - 8]) {
        ctx.fillStyle = '#4A2B18';
        drawRoundedRect(ctx, jx, g.y - 7, 12, 28, 3);
        ctx.fill();
        ctx.fillStyle = isQuest ? '#FBBF24' : '#D9A441';
        ctx.fillRect(jx + 2, g.y - 4, 8, 4);
      }

      // Animated directional chevron pointing INTO the classroom
      const ay = g.enterDir === 'up' ? g.y + 18 - arrowShift : g.y - 2 + arrowShift;
      ctx.fillStyle = isQuest ? '#B45309' : g.color;
      ctx.beginPath();
      if (g.enterDir === 'up') {
        ctx.moveTo(cx, ay - 9);
        ctx.lineTo(cx - 10, ay + 4);
        ctx.lineTo(cx + 10, ay + 4);
      } else {
        ctx.moveTo(cx, ay + 9);
        ctx.lineTo(cx - 10, ay - 4);
        ctx.lineTo(cx + 10, ay - 4);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      const cy = g.y + g.span / 2;
      const matX = g.enterDir === 'left' ? g.x + 4 : g.x - 16;
      const matW = 30;
      ctx.fillStyle = isQuest ? `rgba(245, 158, 11, ${pulse * 0.65})` : 'rgba(250, 247, 240, 0.72)';
      drawRoundedRect(ctx, matX, g.y + 6, matW, g.span - 12, 5);
      ctx.fill();
      ctx.strokeStyle = isQuest ? '#F59E0B' : g.color;
      ctx.lineWidth = isQuest ? 2.6 : 2;
      ctx.stroke();

      // Door jamb posts top & bottom of opening
      for (const jy of [g.y - 4, g.y + g.span - 8]) {
        ctx.fillStyle = '#4A2B18';
        drawRoundedRect(ctx, g.x - 5, jy, 28, 12, 3);
        ctx.fill();
        ctx.fillStyle = isQuest ? '#FBBF24' : '#D9A441';
        ctx.fillRect(g.x - 2, jy + 2, 4, 8);
      }

      // Animated chevron pointing INTO the room
      const ax = g.enterDir === 'left' ? g.x + 18 - arrowShift : g.x - 2 + arrowShift;
      ctx.fillStyle = isQuest ? '#B45309' : g.color;
      ctx.beginPath();
      if (g.enterDir === 'left') {
        ctx.moveTo(ax - 9, cy);
        ctx.lineTo(ax + 4, cy - 10);
        ctx.lineTo(ax + 4, cy + 10);
      } else {
        ctx.moveTo(ax + 9, cy);
        ctx.lineTo(ax - 4, cy - 10);
        ctx.lineTo(ax - 4, cy + 10);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // 4. DEPTH-SORTED PROPS + CHARACTERS (realistic painter's algorithm)
  const renderQueue: Array<{ y: number; draw: () => void }> = [];

  for (const room of ROOMS) {
    for (const p of room.props) {
      if (p.type === 'rug' || p.type === 'wall_chart') continue;
      renderQueue.push({
        y: p.y + p.h,
        draw: () => drawProp(ctx, p, time),
      });
    }
  }

  const playerAppearance = getPlayerAppearance(player.gender, player.avatarId);
  const playerMoved = Math.hypot(player.vx, player.vy) > 5;
  renderQueue.push({
    y: player.y + 4,
    draw: () => {
      drawCharacter(
        ctx,
        player.x,
        player.y,
        player.facing,
        player.walkPhase,
        playerMoved,
        playerAppearance,
        player.name,
        '#D9A441',
        time,
        true
      );
      // Monsoon umbrella when outdoors in rainy season!
      const pRoom = ROOMS.find((r) => player.x >= r.x && player.x <= r.x + r.w && player.y >= r.y && player.y <= r.y + r.h);
      if (isMonsoon && pRoom?.isOutdoor) {
        ctx.save();
        ctx.fillStyle = '#0EA5E9';
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(player.x, player.y - 68, 28, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(player.x, player.y - 68);
        ctx.lineTo(player.x, player.y - 36);
        ctx.stroke();
        ctx.restore();
      }
    },
  });

  // Footstep dust puffs underneath shoes
  for (const puff of dustPuffs) {
    ctx.fillStyle = isMonsoon
      ? `rgba(186, 230, 253, ${puff.life * 0.45})`
      : `rgba(218, 204, 178, ${puff.life * 0.48})`;
    ctx.beginPath();
    ctx.arc(puff.x, puff.y, puff.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Roaming ambient student classmates
  for (const peer of roamingPeers) {
    renderQueue.push({
      y: peer.y + 4,
      draw: () =>
        drawCharacter(
          ctx,
          peer.x,
          peer.y,
          peer.facing,
          peer.walkPhase,
          true,
          peer.appearance,
          peer.name,
          undefined,
          time,
          false
        ),
    });
  }

  for (const npc of npcs) {
    const isQuestNpc = activeQuest?.npcId === npc.id && activeQuest?.roomId === npc.roomId;
    const isNearby = nearestNpc?.id === npc.id;
    let npcFacing: Direction = npc.facing;
    if (isNearby) {
      const dx = player.x - npc.x;
      const dy = player.y - npc.y;
      if (Math.abs(dx) > Math.abs(dy)) npcFacing = dx > 0 ? 'right' : 'left';
      else npcFacing = dy > 0 ? 'down' : 'up';
    }
    renderQueue.push({
      y: npc.y + 4,
      draw: () => {
        // Subtle proximity auto-talk zone ring around each NPC table!
        ctx.save();
        ctx.strokeStyle = isNearby
          ? 'rgba(56, 189, 248, 0.55)'
          : isQuestNpc
            ? 'rgba(245, 158, 11, 0.42)'
            : 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = isNearby ? 2.5 : 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.ellipse(npc.x, npc.y + 4, 86, 54, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        drawCharacter(
          ctx,
          npc.x,
          npc.y,
          npcFacing,
          0,
          false,
          npc.appearance,
          npc.name.en, // Strictly English character names!
          isQuestNpc ? '#F59E0B' : isNearby ? '#38BDF8' : undefined,
          time,
          false
        );

        // Umbrella for outdoor NPCs during Monsoon
        const nRoom = ROOMS.find((r) => r.id === npc.roomId);
        if (isMonsoon && nRoom?.isOutdoor) {
          ctx.save();
          ctx.fillStyle = npc.id === 'asha_didi' ? '#0F766E' : '#334155';
          ctx.strokeStyle = '#E0F2FE';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(npc.x, npc.y - 68, 25, Math.PI, 0, false);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Floating quest diamond beacon above active quest NPC
        if (isQuestNpc) {
          const fy = npc.y - 84 + Math.sin(time * 4.2) * 5;
          ctx.save();
          ctx.translate(npc.x, fy);
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#451A03';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -14);
          ctx.lineTo(12, 0);
          ctx.lineTo(0, 14);
          ctx.lineTo(-12, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#451A03';
          ctx.font = 'bold 14px Plus Jakarta Sans, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('!', 0, 5);
          ctx.restore();
        }
      },
    });
  }

  renderQueue.sort((a, b) => a.y - b.y);
  for (const item of renderQueue) {
    item.draw();
  }

  // 5. PROMINENT OVERHEAD ROOM TAGS (top wing, courtyard & village — avoiding overlap with doorway signboards)
  const DOOR_SIGN_REPLACES_TOP = new Set([
    'canteen',
    'inclusive_room',
    'exam_hall',
    'psych_lab',
    'micro_studio',
    'science_lab',
    'auditorium',
    'music_studio',
    'sports_ground',
    'south_promenade',
  ]);
  for (const room of ROOMS) {
    if (room.id.includes('corridor') || DOOR_SIGN_REPLACES_TOP.has(room.id)) continue;
    const isCurrent = room.id === player.currentRoomId;
    const isQuestRoom = activeQuest?.roomId === room.id;
    const isDone = completedRooms.has(room.id);

    const tagText = room.shortTag.en;
    const semTag = room.semesterTag;

    ctx.save();
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    const mainW = ctx.measureText(tagText).width;
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    const semW = ctx.measureText(semTag).width + 12;
    const totalW = semW + mainW + 30;
    const tagH = 30;

    const tx = room.x + room.w / 2 - totalW / 2;
    const ty = room.y - 16;

    ctx.fillStyle = 'rgba(10, 15, 22, 0.35)';
    drawRoundedRect(ctx, tx + 2, ty + 4, totalW, tagH, 8);
    ctx.fill();

    ctx.fillStyle = isQuestRoom
      ? '#7C2D12'
      : isCurrent
        ? '#142638'
        : 'rgba(24, 34, 46, 0.90)';
    drawRoundedRect(ctx, tx, ty, totalW, tagH, 8);
    ctx.fill();

    ctx.strokeStyle = isQuestRoom
      ? '#F59E0B'
      : isCurrent
        ? '#D9A441'
        : 'rgba(226, 232, 240, 0.35)';
    ctx.lineWidth = isQuestRoom || isCurrent ? 2 : 1.2;
    ctx.stroke();

    ctx.fillStyle = isQuestRoom ? '#F59E0B' : room.accentColor;
    drawRoundedRect(ctx, tx + 4, ty + 4, semW, tagH - 8, 5);
    ctx.fill();
    ctx.fillStyle = isQuestRoom ? '#451A03' : '#FFFFFF';
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(semTag, tx + 4 + semW / 2, ty + 18.5);

    ctx.fillStyle = '#FAF7F0';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(tagText + (isDone ? ' ✓' : ''), tx + semW + 14, ty + 19.5);

    ctx.restore();
  }

  // 5B. ILLUMINATED TWO-LINE DOORWAY SIGNBOARDS (Right at every gate showing Room + Subject!)
  for (const g of DOOR_GATES) {
    const isQuest = activeQuest?.roomId === g.roomId;
    const isDone = completedRooms.has(g.roomId);
    const isCurrent = player.currentRoomId === g.roomId;
    const subText = language === 'bn' ? g.subjectBn : g.subjectEn;
    const titleText = g.labelEn + (isDone ? ' ✓' : '');

    ctx.save();
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    const badgeW = ctx.measureText(g.badge).width + 12;
    ctx.font = '700 12.5px "Plus Jakarta Sans", sans-serif';
    const titleW = ctx.measureText(titleText).width;
    ctx.font = '600 10.5px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
    const subW = ctx.measureText(subText).width;

    const boardW = Math.max(badgeW + titleW + 28, subW + 26, g.orientation === 'vertical' ? 148 : 196);
    const boardH = 44;

    let bx: number;
    let by: number;
    if (g.orientation === 'horizontal') {
      bx = g.x + g.span / 2 - boardW / 2;
      by = g.signPos === 'below' ? g.y + 24 : g.y - boardH - 8;
    } else {
      bx = g.x + 9 - boardW / 2;
      by = g.y - boardH - 12;
    }

    // Drop shadow
    ctx.fillStyle = 'rgba(10, 15, 22, 0.42)';
    drawRoundedRect(ctx, bx + 2, by + 3, boardW, boardH, 9);
    ctx.fill();

    // Signboard body (warm heritage dark plate with glowing active quest trim)
    ctx.fillStyle = isQuest
      ? '#7C2D12'
      : isCurrent
        ? '#0F2940'
        : 'rgba(19, 31, 45, 0.94)';
    drawRoundedRect(ctx, bx, by, boardW, boardH, 9);
    ctx.fill();

    const pulseBorder = isQuest ? 0.8 + Math.sin(time * 4.5) * 0.2 : 1;
    ctx.strokeStyle = isQuest
      ? `rgba(251, 191, 36, ${pulseBorder})`
      : isCurrent
        ? '#D9A441'
        : `${g.color}`;
    ctx.lineWidth = isQuest ? 2.4 : 1.8;
    ctx.stroke();

    // Subtle colored top-edge accent bar
    ctx.fillStyle = isQuest ? '#F59E0B' : g.color;
    drawRoundedRect(ctx, bx + 6, by + 5, badgeW, 18, 4);
    ctx.fill();
    ctx.fillStyle = isQuest ? '#451A03' : '#FFFFFF';
    ctx.font = '700 9.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(g.badge, bx + 6 + badgeW / 2, by + 17.5);

    // Room name
    ctx.fillStyle = '#FAF7F0';
    ctx.font = '700 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(titleText, bx + badgeW + 13, by + 18);

    // Clear subject subtitle underneath
    ctx.fillStyle = isQuest ? '#FDE68A' : '#BAE6FD';
    ctx.font = '600 10.5px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(subText, bx + boardW / 2, by + 35);

    // Tiny mounting brackets connecting signboard to doorway lintel
    ctx.fillStyle = isQuest ? '#F59E0B' : '#D9A441';
    if (g.orientation === 'horizontal') {
      const pinY = g.signPos === 'below' ? by - 4 : by + boardH;
      ctx.fillRect(bx + boardW * 0.28, pinY, 5, 4);
      ctx.fillRect(bx + boardW * 0.72 - 5, pinY, 5, 4);
    }

    ctx.restore();
  }

  // 6. AUTO-TALK PROXIMITY INDICATOR (No E required — talks automatically!)
  if (nearestNpc) {
    const prompt = language === 'bn' ? 'Talking...' : 'Auto-Talk';
    ctx.save();
    ctx.font = '700 11px "IBM Plex Mono", sans-serif';
    const pw = ctx.measureText(prompt).width + 20;
    const px = nearestNpc.x - pw / 2;
    const py = nearestNpc.y - 108 + Math.sin(time * 5) * 2.5;
    ctx.fillStyle = '#0F766E';
    drawRoundedRect(ctx, px, py, pw, 24, 7);
    ctx.fill();
    ctx.strokeStyle = '#99F6E4';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(prompt, nearestNpc.x, py + 16);
    ctx.restore();
  }

  // 7. SUBTLE DIRECTIONAL COMPASS POINTER TOWARD ACTIVE QUEST ROOM
  if (activeQuest) {
    const targetRoom = ROOMS.find((r) => r.id === activeQuest.roomId);
    if (targetRoom && targetRoom.id !== player.currentRoomId) {
      const targetX = targetRoom.x + targetRoom.w / 2;
      const targetY = targetRoom.y + targetRoom.h / 2;
      const dx = targetX - player.x;
      const dy = targetY - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 140) {
        const angle = Math.atan2(dy, dx);
        const ax = player.x + Math.cos(angle) * 58;
        const ay = player.y - 18 + Math.sin(angle) * 44;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(angle);
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(-7, -8);
        ctx.lineTo(-3, 0);
        ctx.lineTo(-7, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // 8. AMBIENT DRIFTING COURTYARD PARTICLES (golden pollen / twilight fireflies)
  for (const pt of particles) {
    const glow = effectiveTimeOfDay === 'dusk' ? 0.55 + Math.sin(time * 4 + pt.phase) * 0.3 : pt.alpha;
    ctx.fillStyle =
      effectiveTimeOfDay === 'dusk'
        ? `rgba(253, 224, 71, ${glow})`
        : `rgba(254, 240, 138, ${glow})`;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, effectiveTimeOfDay === 'dusk' ? pt.size * 1.15 : pt.size, 0, Math.PI * 2);
    ctx.fill();
  }

  // 9. HERITAGE BRASS LANTERN GLOWS (visible during Sunset & Dusk)
  if (effectiveTimeOfDay === 'sunset' || effectiveTimeOfDay === 'dusk') {
    for (const [lx, ly] of LANTERN_POSITIONS) {
      const flick = 0.9 + Math.sin(time * 5 + lx * 0.1) * 0.08;
      const rad = effectiveTimeOfDay === 'dusk' ? 115 * flick : 70 * flick;
      const grad = ctx.createRadialGradient(lx, ly, 4, lx, ly, rad);
      grad.addColorStop(0, effectiveTimeOfDay === 'dusk' ? 'rgba(253, 224, 71, 0.55)' : 'rgba(251, 191, 36, 0.25)');
      grad.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(lx, ly, rad, 0, Math.PI * 2);
      ctx.fill();

      // Tiny lantern lamp bulb
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(lx, ly, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 10. FLOATING WORLD REWARD POPUPS (+XP, Chai!, etc.)
  for (const ft of floatingTexts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, ft.life));
    ctx.font = '700 15px "IBM Plex Mono", "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  ctx.restore();

  // 11. SCREEN-SPACE TIME-OF-DAY & MONSOON RAIN ATMOSPHERE
  if (isMonsoon) {
    // Cool monsoon cloud tint
    ctx.fillStyle = 'rgba(15, 38, 62, 0.24)';
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Subtle distant lightning pulse once every ~9 seconds
    const lightningCycle = time % 9.5;
    if (lightningCycle > 9.1 && lightningCycle < 9.28) {
      ctx.fillStyle = 'rgba(224, 242, 254, 0.14)';
      ctx.fillRect(0, 0, viewportW, viewportH);
    }

    // Slanted falling rain streaks
    ctx.save();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
    ctx.lineWidth = 1.3;
    const dropCount = Math.min(120, Math.floor(viewportW / 9));
    ctx.beginPath();
    for (let i = 0; i < dropCount; i++) {
      const seed = i * 97.3;
      const rx = ((seed + time * -140) % viewportW + viewportW) % viewportW;
      const ry = ((seed * 3.1 + time * 560) % viewportH + viewportH) % viewportH;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 22);
    }
    ctx.stroke();
    ctx.restore();
  } else if (effectiveTimeOfDay === 'sunset') {
    ctx.fillStyle = 'rgba(217, 119, 6, 0.13)';
    ctx.fillRect(0, 0, viewportW, viewportH);
  } else if (effectiveTimeOfDay === 'dusk') {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.fillRect(0, 0, viewportW, viewportH);
  } else if (effectiveTimeOfDay === 'noon') {
    ctx.fillStyle = 'rgba(255, 253, 240, 0.05)';
    ctx.fillRect(0, 0, viewportW, viewportH);
  }

  // 12. COMPACT LIVE MINI-RADAR (Desktop / Tablet viewports >= 768px)
  if (viewportW >= 768) {
    const rw = 166;
    const rh = Math.round((WORLD_HEIGHT / WORLD_WIDTH) * rw);
    const rx = viewportW - rw - 16;
    const ry = viewportH - rh - 18;
    const sx = rw / WORLD_WIDTH;
    const sy = rh / WORLD_HEIGHT;

    ctx.save();
    ctx.fillStyle = 'rgba(16, 26, 36, 0.84)';
    drawRoundedRect(ctx, rx - 4, ry - 4, rw + 8, rh + 8, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(217, 164, 65, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    for (const room of ROOMS) {
      const isCorr = room.id.includes('corridor');
      const isQuest = activeQuest?.roomId === room.id;
      const isCurr = room.id === player.currentRoomId;
      ctx.fillStyle = isCorr
        ? 'rgba(148, 163, 184, 0.35)'
        : isQuest
          ? 'rgba(245, 158, 11, 0.72)'
          : isCurr
            ? 'rgba(56, 189, 248, 0.55)'
            : 'rgba(250, 247, 240, 0.22)';
      ctx.fillRect(rx + room.x * sx, ry + room.y * sy, room.w * sx - 1, room.h * sy - 1);
    }

    // Roaming peer dots
    ctx.fillStyle = '#E2E8F0';
    for (const p of roamingPeers) {
      ctx.beginPath();
      ctx.arc(rx + p.x * sx, ry + p.y * sy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player live marker
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(rx + player.x * sx, ry + player.y * sy, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
