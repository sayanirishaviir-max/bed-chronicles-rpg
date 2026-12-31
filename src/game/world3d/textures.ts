import * as THREE from 'three';

function seededRand(seedInit: number): () => number {
  let s = seedInit;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

export function createGrassTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(42);

  // Natural muted Bengal meadow green base (never neon!)
  ctx.fillStyle = '#476138';
  ctx.fillRect(0, 0, 512, 512);

  // Soft mottled earth & dry grass patches
  for (let i = 0; i < 160; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 16 + rand() * 44;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const tone = rand();
    if (tone < 0.35) {
      g.addColorStop(0, 'rgba(92, 108, 56, 0.32)');
    } else if (tone < 0.65) {
      g.addColorStop(0, 'rgba(54, 77, 41, 0.36)');
    } else {
      g.addColorStop(0, 'rgba(112, 96, 62, 0.22)');
    }
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine organic grass blades & subtle soil speckles
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const h = 3 + rand() * 7;
    const lean = (rand() - 0.5) * 4;
    ctx.strokeStyle =
      rand() < 0.45
        ? 'rgba(60, 86, 42, 0.65)'
        : rand() < 0.8
          ? 'rgba(98, 122, 63, 0.58)'
          : 'rgba(136, 120, 74, 0.42)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + lean, y - h);
    ctx.stroke();
  }
  return finalizeTexture(c, 52, 52, maxAnisotropy, true);
}

export function createGrassBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(99);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const v = Math.floor(85 + rand() * 110);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 3);
  }
  return finalizeTexture(c, 52, 52, maxAnisotropy, false);
}

export function createRoadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(121);

  // Real weathered bituminous asphalt
  ctx.fillStyle = '#2B313B';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle dark tire track wear in both lanes
  const drawTrack = (xCenter: number) => {
    const grad = ctx.createLinearGradient(xCenter - 46, 0, xCenter + 46, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, 'rgba(12,15,20,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(xCenter - 46, 0, 92, 512);
  };
  drawTrack(130);
  drawTrack(382);

  // Mineral aggregate grit
  for (let i = 0; i < 9000; i++) {
    const b = rand();
    ctx.fillStyle =
      b < 0.5 ? 'rgba(220,225,232,0.065)' : b < 0.85 ? 'rgba(10,12,16,0.22)' : 'rgba(180,165,145,0.05)';
    ctx.fillRect(rand() * 512, rand() * 512, 2, 2);
  }

  // Hairline asphalt tar cracks
  ctx.strokeStyle = 'rgba(12,14,18,0.45)';
  ctx.lineWidth = 1.4;
  for (let k = 0; k < 5; k++) {
    let cx = 60 + rand() * 390;
    let cy = rand() * 512;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 6; s++) {
      cx += (rand() - 0.5) * 28;
      cy += 18 + rand() * 24;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // Slightly faded real-world white shoulder stripes
  ctx.fillStyle = 'rgba(226,232,240,0.78)';
  ctx.fillRect(18, 0, 10, 512);
  ctx.fillRect(484, 0, 10, 512);

  // Weathered dashed yellow centerline
  ctx.fillStyle = 'rgba(234,179,8,0.88)';
  ctx.fillRect(249, 28, 14, 185);
  ctx.fillRect(249, 286, 14, 185);
  return finalizeTexture(c, 1, 18, maxAnisotropy, true);
}

export function createRoadBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(202);
  ctx.fillStyle = '#7F7F7F';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const v = Math.floor(60 + rand() * 145);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }
  return finalizeTexture(c, 1, 18, maxAnisotropy, false);
}

export function createStuccoTexture(baseHex: string, maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(303);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical monsoon weathering & soft limewash variation
  const wetGrad = ctx.createLinearGradient(0, 0, 0, 512);
  wetGrad.addColorStop(0, 'rgba(70,58,42,0.14)');
  wetGrad.addColorStop(0.14, 'rgba(0,0,0,0)');
  wetGrad.addColorStop(0.84, 'rgba(0,0,0,0)');
  wetGrad.addColorStop(1, 'rgba(62,55,44,0.2)');
  ctx.fillStyle = wetGrad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 240; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 12 + rand() * 34;
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,250,240,0.04)' : 'rgba(92,68,48,0.035)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine plaster trowel grit
  for (let i = 0; i < 2800; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(40,30,20,0.06)';
    ctx.fillRect(rand() * 512, rand() * 512, 3, 2);
  }

  // Subtle architectural cornice molding grooves
  ctx.fillStyle = 'rgba(105,78,54,0.14)';
  ctx.fillRect(0, 120, 512, 4);
  ctx.fillRect(0, 256, 512, 4);
  ctx.fillRect(0, 392, 512, 4);
  return finalizeTexture(c, 2, 1, maxAnisotropy, true);
}

export function createStuccoBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(404);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3600; i++) {
    const v = Math.floor(100 + rand() * 60);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * 256, rand() * 256, 3, 2);
  }
  return finalizeTexture(c, 2, 1, maxAnisotropy, false);
}

export function createCourtyardTileTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(505);

  // Dark weathered mortar base
  ctx.fillStyle = '#8C8170';
  ctx.fillRect(0, 0, 512, 512);

  // Realistic interlocking paver stones with slight color shift & speckling
  const step = 64;
  for (let y = 0; y < 512; y += step) {
    const offset = ((y / step) % 2) * (step / 2);
    for (let x = -step; x < 512 + step; x += step) {
      const shade = Math.floor((rand() - 0.5) * 18);
      const r = 196 + shade;
      const g = 186 + shade;
      const b = 169 + shade;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + offset + 3, y + 3, step - 6, step - 6);
      // Soft top highlight bevel
      ctx.fillStyle = 'rgba(255,252,245,0.2)';
      ctx.fillRect(x + offset + 3, y + 3, step - 6, 3);
      // Soft bottom shadow bevel
      ctx.fillStyle = 'rgba(60,50,38,0.16)';
      ctx.fillRect(x + offset + 3, y + step - 6, step - 6, 3);
    }
  }
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(55,48,38,0.08)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(rand() * 512, rand() * 512, 2, 2);
  }
  return finalizeTexture(c, 8, 6, maxAnisotropy, true);
}

export function createTerracottaRoofTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(606);

  ctx.fillStyle = '#7C321A';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 32) {
      const shade = Math.floor((rand() - 0.5) * 28);
      ctx.fillStyle = `rgb(${152 + shade}, ${66 + Math.floor(shade * 0.5)}, ${36 + Math.floor(shade * 0.3)})`;
      ctx.fillRect(x + 1, y + 1, 30, 26);
      ctx.fillStyle = 'rgba(255,210,180,0.12)';
      ctx.fillRect(x + 1, y + 1, 10, 26);
      ctx.fillStyle = 'rgba(30,10,5,0.34)';
      ctx.fillRect(x, y + 27, 32, 5);
    }
  }
  return finalizeTexture(c, 4, 3, maxAnisotropy, true);
}

export function createBarkTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(707);
  ctx.fillStyle = '#4A3628';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 5) {
    const shade = Math.floor((rand() - 0.5) * 26);
    ctx.fillStyle = `rgb(${74 + shade}, ${54 + Math.floor(shade * 0.8)}, ${40 + Math.floor(shade * 0.6)})`;
    ctx.fillRect(x, 0, 4 + rand() * 3, 256);
  }
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(25,18,12,0.45)' : 'rgba(120,100,80,0.18)';
    ctx.fillRect(rand() * 256, rand() * 256, 2, 12 + rand() * 24);
  }
  return finalizeTexture(c, 2, 2, maxAnisotropy, true);
}

export function createSkyDomeTexture(mode: 'day' | 'sunset' | 'night'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  if (mode === 'night') {
    g.addColorStop(0, '#070E1C');
    g.addColorStop(0.45, '#132138');
    g.addColorStop(0.68, '#1E2D45');
    g.addColorStop(1, '#101827');
  } else if (mode === 'sunset') {
    g.addColorStop(0, '#2B3E6B');
    g.addColorStop(0.32, '#8F4F65');
    g.addColorStop(0.55, '#E4894D');
    g.addColorStop(0.7, '#F9C784');
    g.addColorStop(1, '#D8A373');
  } else {
    g.addColorStop(0, '#2E6FA8');
    g.addColorStop(0.35, '#5B9AD1');
    g.addColorStop(0.58, '#A9CCE8');
    g.addColorStop(0.72, '#DCEAF2');
    g.addColorStop(1, '#CBD8CF');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCloudTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const blobs = [
    { x: 64, y: 74, r: 42 },
    { x: 108, y: 58, r: 52 },
    { x: 158, y: 66, r: 46 },
    { x: 196, y: 78, r: 34 },
  ];
  blobs.forEach((b) => {
    const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
    g.addColorStop(0, 'rgba(255,253,248,0.88)');
    g.addColorStop(0.55, 'rgba(235,240,246,0.52)');
    g.addColorStop(1, 'rgba(220,232,245,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSignTexture(
  title: string,
  subtitle: string,
  bgHex: string,
  borderHex: string,
  textHex = '#FFFFFF',
  subHex = '#FDE68A'
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, c.width - 16, c.height - 16);
  ctx.fillStyle = textHex;
  ctx.font = '800 32px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, c.width / 2, subtitle ? 56 : 74);
  if (subtitle) {
    ctx.fillStyle = subHex;
    ctx.font = '600 22px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subtitle, c.width / 2, 102);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createNameTagSprite(text: string, bg = 'rgba(15,23,42,0.82)', color = '#FEF3C7'): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 72;
  const ctx = c.getContext('2d')!;
  ctx.font = '700 26px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
  const tw = Math.min(340, ctx.measureText(text).width + 38);
  const bx = (384 - tw) / 2;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(bx, 12, tw, 48, 12);
  ctx.fill();
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 192, 37);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3.8, 0.72, 1);
  sprite.renderOrder = 10;
  return sprite;
}

export function createInteriorTileTexture(baseHex: string, groutHex: string, maxAnisotropy: number, repeatX = 6, repeatY = 3): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(777);
  ctx.fillStyle = groutHex;
  ctx.fillRect(0, 0, 256, 256);
  const step = 64;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      ctx.fillStyle = baseHex;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      // subtle marble / ceramic gloss flecks
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(30,25,20,0.04)';
        ctx.fillRect(x + 3 + rand() * (step - 8), y + 3 + rand() * (step - 8), 6 + rand() * 8, 2);
      }
    }
  }
  return finalizeTexture(c, repeatX, repeatY, maxAnisotropy, true);
}

export function createRugTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 160;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#7F1D1D';
  ctx.fillRect(0, 0, 256, 160);
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 140);
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 212, 116);
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.moveTo(128, 36);
  ctx.lineTo(192, 80);
  ctx.lineTo(128, 124);
  ctx.lineTo(64, 80);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 3;
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createChalkboardTexture(heading: string, lines: string[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 224;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(888);
  ctx.fillStyle = '#183B2C';
  ctx.fillRect(0, 0, 512, 224);
  // dusty chalk smudge
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    ctx.beginPath();
    ctx.arc(rand() * 512, rand() * 224, 14 + rand() * 26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#854D0E';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, 512, 224);
  ctx.fillStyle = '#FEF08A';
  ctx.font = '700 24px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(heading, 256, 46);
  ctx.strokeStyle = 'rgba(254,240,138,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(86, 58);
  ctx.lineTo(426, 58);
  ctx.stroke();
  ctx.fillStyle = 'rgba(241,245,249,0.92)';
  ctx.font = '500 18px "Noto Sans Bengali", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  lines.forEach((ln, i) => ctx.fillText(ln, 38, 94 + i * 32));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export type WallArtKind =
  | 'noticeboard'
  | 'portrait_tagore'
  | 'portrait_vidyasagar'
  | 'timetable'
  | 'science_chart'
  | 'india_map'
  | 'quote'
  | 'painting'
  | 'smart_screen'
  | 'clock';

export function createWallArtTexture(kind: WallArtKind): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = kind === 'clock' ? 192 : 384;
  c.height = kind === 'clock' ? 192 : 256;
  const ctx = c.getContext('2d')!;

  if (kind === 'clock') {
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, 192, 192);
    ctx.fillStyle = '#FAF7F0';
    ctx.beginPath();
    ctx.arc(96, 96, 84, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#C9963B';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.fillStyle = '#1E293B';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(96 + Math.cos(a) * 66, 96 + Math.sin(a) * 66, i % 3 === 0 ? 5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(96, 96);
    ctx.lineTo(132, 68);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(96, 96);
    ctx.lineTo(96, 40);
    ctx.stroke();
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.arc(96, 96, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'noticeboard') {
    ctx.fillStyle = '#78350F';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#B47E44';
    ctx.fillRect(14, 14, 356, 228);
    const notes = [
      { x: 26, y: 28, w: 102, h: 112, bg: '#FEF9C3', pin: '#DC2626', t: 'NOTICE' },
      { x: 142, y: 26, w: 106, h: 98, bg: '#DBEAFE', pin: '#1D4ED8', t: 'EXAM' },
      { x: 262, y: 30, w: 94, h: 120, bg: '#DCFCE7', pin: '#15803D', t: 'IQAC' },
      { x: 34, y: 150, w: 142, h: 76, bg: '#FCE7F3', pin: '#9D174D', t: 'HOLIDAY' },
      { x: 192, y: 142, w: 156, h: 86, bg: '#FFFFFF', pin: '#D97706', t: 'TIME TABLE' },
    ];
    for (const n of notes) {
      ctx.fillStyle = n.bg;
      ctx.fillRect(n.x, n.y, n.w, n.h);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(n.t, n.x + 10, n.y + 22);
      ctx.fillStyle = '#475569';
      for (let ln = 0; ln < 4; ln++) {
        ctx.fillRect(n.x + 10, n.y + 34 + ln * 12, n.w - 22 - (ln === 3 ? 20 : 0), 3);
      }
      ctx.fillStyle = n.pin;
      ctx.beginPath();
      ctx.arc(n.x + n.w / 2, n.y + 7, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'portrait_tagore' || kind === 'portrait_vidyasagar') {
    const isTagore = kind === 'portrait_tagore';
    ctx.fillStyle = '#3E2516';
    ctx.fillRect(0, 0, 384, 256);
    ctx.strokeStyle = '#D9A441';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 360, 232);
    ctx.fillStyle = '#EADCC4';
    ctx.fillRect(26, 26, 332, 204);
    // Warm sepia vignette bust silhouette
    ctx.fillStyle = isTagore ? '#4A3628' : '#2C2623';
    ctx.beginPath();
    ctx.ellipse(192, 178, 72, 48, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#C99B75';
    ctx.beginPath();
    ctx.arc(192, 102, 34, 0, Math.PI * 2);
    ctx.fill();
    if (isTagore) {
      // white flowing beard & hair
      ctx.fillStyle = '#F1ECE2';
      ctx.beginPath();
      ctx.ellipse(192, 134, 28, 30, 0, 0, Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(192, 92, 36, Math.PI, 0);
      ctx.fill();
    } else {
      // classic shawl across shoulder
      ctx.fillStyle = '#FAF7F0';
      ctx.beginPath();
      ctx.ellipse(192, 176, 62, 32, 0, Math.PI, 0);
      ctx.fill();
    }
    ctx.fillStyle = '#3E2516';
    ctx.font = 'bold 17px "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isTagore ? 'রবীন্দ্রনাথ ঠাকুর' : 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 192, 214);
  } else if (kind === 'timetable') {
    ctx.fillStyle = '#1E3A5F';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#FAF7F0';
    ctx.fillRect(10, 10, 364, 236);
    ctx.fillStyle = '#1E3A5F';
    ctx.fillRect(10, 10, 364, 42);
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('B.Ed. CLASS TIMETABLE', 192, 38);
    for (let r = 0; r < 6; r++) {
      for (let col = 0; col < 5; col++) {
        ctx.fillStyle = r % 2 === 0 ? '#E2E8F0' : '#FFFFFF';
        ctx.fillRect(18 + col * 70, 62 + r * 28, 66, 24);
        ctx.fillStyle = col === 0 ? '#1E3A5F' : '#334155';
        ctx.fillRect(24 + col * 70, 72 + r * 28, 42, 4);
      }
    }
  } else if (kind === 'science_chart') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(10, 10, 364, 236);
    ctx.fillStyle = '#15803D';
    ctx.fillRect(10, 10, 364, 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PERIODIC TABLE & LAB CHART', 192, 33);
    const palette = ['#FCA5A5', '#FDE047', '#93C5FD', '#86EFAC', '#FDBA74', '#DDD6FE'];
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 10; col++) {
        if (r === 0 && col > 0 && col < 9) continue;
        ctx.fillStyle = palette[(r + col) % palette.length];
        ctx.fillRect(20 + col * 34, 58 + r * 34, 30, 30);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.strokeRect(20 + col * 34, 58 + r * 34, 30, 30);
      }
    }
  } else if (kind === 'india_map') {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#DBEAFE';
    ctx.fillRect(10, 10, 364, 236);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(155, 42);
    ctx.lineTo(222, 48);
    ctx.lineTo(260, 104);
    ctx.lineTo(228, 128);
    ctx.lineTo(192, 220);
    ctx.lineTo(150, 145);
    ctx.lineTo(126, 118);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.arc(236, 118, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INDIA · WEST BENGAL', 192, 238);
  } else if (kind === 'quote') {
    ctx.fillStyle = '#7C2D12';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#FEFCE8';
    ctx.fillRect(12, 12, 360, 232);
    ctx.strokeStyle = '#D9A441';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 344, 216);
    ctx.fillStyle = '#7C2D12';
    ctx.font = 'bold 21px "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('“শিক্ষা হল মানুষের মধ্যে', 192, 92);
    ctx.fillText('নিহিত পূর্ণতার প্রকাশ”', 192, 130);
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 16px "Noto Sans Bengali", sans-serif';
    ctx.fillText('— স্বামী বিবেকানন্দ', 192, 180);
  } else if (kind === 'smart_screen') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 384, 256);
    const g = ctx.createLinearGradient(0, 0, 384, 256);
    g.addColorStop(0, '#1E3A8A');
    g.addColorStop(1, '#0F766E');
    ctx.fillStyle = g;
    ctx.fillRect(14, 14, 356, 228);
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MICRO-TEACHING SKILLS', 192, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 15px sans-serif';
    ctx.fillText('1. Set Induction · 2. Explanation', 192, 108);
    ctx.fillText('3. Stimulus Variation · 4. Questioning', 192, 140);
    ctx.fillText('5. Reinforcement · 6. Blackboard Use', 192, 172);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(72, 202, 240, 12);
  } else {
    // Bengal watercolor painting!
    ctx.fillStyle = '#451A03';
    ctx.fillRect(0, 0, 384, 256);
    const g = ctx.createLinearGradient(0, 14, 0, 242);
    g.addColorStop(0, '#FDBA74');
    g.addColorStop(0.45, '#FEF3C7');
    g.addColorStop(0.55, '#0F766E');
    g.addColorStop(1, '#14532D');
    ctx.fillStyle = g;
    ctx.fillRect(14, 14, 356, 228);
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(240, 92, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(75, 165);
    ctx.quadraticCurveTo(130, 182, 185, 165);
    ctx.lineTo(170, 176);
    ctx.lineTo(92, 176);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export type WallStyle = 'panel' | 'stripe' | 'tile' | 'plain' | 'velvet';

/**
 * Generates a realistic textured interior wall canvas with subtle plaster grain,
 * ambient ceiling/floor shadow gradient, delicate pattern (paneling / stripes / ceramic tile / velvet),
 * and decorative molding accents so every room feels like a genuine decorated college interior.
 */
export function createInteriorWallTexture(
  wallHex: string,
  accentHex: string,
  style: WallStyle,
  maxAnisotropy: number,
  seedNum = 909
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(seedNum);

  ctx.fillStyle = wallHex;
  ctx.fillRect(0, 0, 512, 256);

  // Delicate architectural motif per room theme
  if (style === 'stripe') {
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.085;
    for (let x = 0; x < 512; x += 32) {
      ctx.fillRect(x, 0, 12, 256);
    }
    ctx.globalAlpha = 1;
  } else if (style === 'tile') {
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.16;
    ctx.lineWidth = 2;
    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (style === 'panel' || style === 'velvet') {
    // Raised wainscoting / decorative upper wall frame rectangles
    const cols = 4;
    const cw = 512 / cols;
    for (let i = 0; i < cols; i++) {
      const px = i * cw + 14;
      const pw = cw - 28;
      if (style === 'velvet') {
        ctx.fillStyle = accentHex;
        ctx.globalAlpha = 0.1;
        ctx.fillRect(px, 24, pw, 208);
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = accentHex;
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(px, 24, pw, 208);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(px + 3, 27, pw - 6, 202);
      ctx.globalAlpha = 1;
    }
  }

  // Soft vertical ambient occlusion gradient (darker near ceiling & bottom baseboard)
  const ao = ctx.createLinearGradient(0, 0, 0, 256);
  ao.addColorStop(0, 'rgba(30,24,18,0.14)');
  ao.addColorStop(0.16, 'rgba(255,255,255,0.03)');
  ao.addColorStop(0.84, 'rgba(0,0,0,0)');
  ao.addColorStop(1, 'rgba(28,22,16,0.16)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, 0, 512, 256);

  // Fine trowel plaster grain so no wall ever looks like a flat plastic box
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(40,30,20,0.05)';
    ctx.fillRect(rand() * 512, rand() * 256, 2 + rand() * 2, 2);
  }

  return finalizeTexture(c, 2, 1, maxAnisotropy, true);
}

/**
 * Generates decorative academic posters/diplomas/floral paintings for interior room walls.
 */
export function createExtraArtTexture(
  kind: 'diploma' | 'floral_art' | 'library_rules' | 'lab_safety'
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  if (kind === 'diploma') {
    ctx.fillStyle = '#451A03';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#FEFCE8';
    ctx.fillRect(14, 14, 356, 228);
    ctx.strokeStyle = '#C9963B';
    ctx.lineWidth = 6;
    ctx.strokeRect(22, 22, 340, 212);
    ctx.fillStyle = '#7C2D12';
    ctx.font = 'bold 18px serif';
    ctx.textAlign = 'center';
    ctx.fillText('NCTE RECOGNITION CERTIFICATE', 192, 68);
    ctx.fillStyle = '#334155';
    ctx.font = '600 14px sans-serif';
    ctx.fillText('Purba Medinipur B.Ed. College', 192, 108);
    ctx.fillText('Accredited Teacher Education Institute', 192, 134);
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.arc(192, 184, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 3;
    ctx.stroke();
  } else if (kind === 'floral_art') {
    ctx.fillStyle = '#3E2516';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#FFF7ED';
    ctx.fillRect(14, 14, 356, 228);
    const petals = ['#EC4899', '#F97316', '#F59E0B', '#A855F7'];
    for (let f = 0; f < 4; f++) {
      const fx = 84 + f * 72;
      const fy = 112 + (f % 2 === 0 ? -10 : 18);
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fx, 212);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.fillStyle = petals[f];
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * 14, fy + Math.sin(a) * 14, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(fx, fy, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'library_rules') {
    ctx.fillStyle = '#0F766E';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#F0FDFA';
    ctx.fillRect(12, 12, 360, 232);
    ctx.fillStyle = '#0F766E';
    ctx.fillRect(12, 12, 360, 42);
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIBRARY RULES · নীরবতা বজায় রাখুন', 192, 40);
    ctx.fillStyle = '#134E4A';
    ctx.font = '600 15px "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'left';
    ['• নীরবতা ও শৃঙ্খলা বজায় রাখুন', '• বই ১৪ দিনের জন্য ইস্যু করা হয়', '• মোবাইল সাইলেন্ট মোডে রাখুন', '• পাঠ্য ও রেফারেন্স বই যত্নে রাখুন'].forEach((ln, i) => {
      ctx.fillText(ln, 34, 92 + i * 36);
    });
  } else {
    ctx.fillStyle = '#15803D';
    ctx.fillRect(0, 0, 384, 256);
    ctx.fillStyle = '#F0FDF4';
    ctx.fillRect(12, 12, 360, 232);
    ctx.fillStyle = '#15803D';
    ctx.fillRect(12, 12, 360, 42);
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LAB SAFETY GUIDELINES', 192, 40);
    ctx.fillStyle = '#14532D';
    ctx.font = '600 15px sans-serif';
    ctx.textAlign = 'left';
    ['• Wear lab coat & handle glass carefully', '• Keep chemicals labelled & capped', '• Switch off apparatus after practicals', '• First-aid box near entrance door'].forEach((ln, i) => {
      ctx.fillText(ln, 30, 92 + i * 36);
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


