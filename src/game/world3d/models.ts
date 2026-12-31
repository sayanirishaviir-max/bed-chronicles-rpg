import * as THREE from 'three';
import {
  createChalkboardTexture,
  createExtraArtTexture,
  createInteriorTileTexture,
  createInteriorWallTexture,
  createNameTagSprite,
  createRugTexture,
  createSignTexture,
  createStuccoBumpTexture,
  createStuccoTexture,
  createTerracottaRoofTexture,
  createWallArtTexture,
  WallArtKind,
  WallStyle,
} from './textures';

export interface ArticulatedCharacter {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  head: THREE.Mesh;
}

export interface CharacterColors {
  skin: string;
  hair: string;
  top: string;
  bottom: string;
  accent?: string;
  isFemale?: boolean;
  hasBackpack?: boolean;
  isSecurity?: boolean;
  hasIdCard?: boolean;
  label?: string;
  labelBg?: string;
}

/**
 * Multi-part articulated 3D human character with PROMINENT expressive face
 * (sclera eyes + irises, eyebrows, nose, ears, rosy cheeks, warm smile!).
 * Grounded feet at y = 0.
 */
export function buildCharacterModel(c: CharacterColors): ArticulatedCharacter {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const skinMat = new THREE.MeshStandardMaterial({ color: c.skin, roughness: 0.68, metalness: 0.02 });
  const hairMat = new THREE.MeshStandardMaterial({ color: c.hair, roughness: 0.85, metalness: 0.04 });
  const topMat = new THREE.MeshStandardMaterial({ color: c.top, roughness: 0.65, metalness: 0.04 });
  const botMat = new THREE.MeshStandardMaterial({ color: c.bottom, roughness: 0.78, metalness: 0.02 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.52, metalness: 0.16 });
  const accMat = new THREE.MeshStandardMaterial({ color: c.accent || '#FDE68A', roughness: 0.58, metalness: 0.1 });

  // Soft ground contact shadow disc
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  group.add(shadow);

  // Legs (natural rounded tapered limbs, pivot at hip)
  const legGeo = new THREE.CylinderGeometry(0.095, 0.078, 0.72, 12);
  legGeo.translate(0, -0.36, 0);
  const shoeGeo = new THREE.BoxGeometry(0.18, 0.1, 0.28);

  const leftLeg = new THREE.Mesh(legGeo, botMat);
  leftLeg.position.set(-0.12, 0.78, 0);
  leftLeg.castShadow = true;
  const lShoe = new THREE.Mesh(shoeGeo, shoeMat);
  lShoe.position.set(0, -0.72, 0.05);
  leftLeg.add(lShoe);
  bodyGroup.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, botMat);
  rightLeg.position.set(0.12, 0.78, 0);
  rightLeg.castShadow = true;
  const rShoe = new THREE.Mesh(shoeGeo, shoeMat);
  rShoe.position.set(0, -0.72, 0.05);
  rightLeg.add(rShoe);
  bodyGroup.add(rightLeg);

  // Natural contoured human torso (rounded shoulders & waist taper — never boxy!)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.21, 0.64, 14), topMat);
  torso.scale.set(1.08, 1, 0.72);
  torso.position.set(0, 1.12, 0);
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Rounded shoulders cap
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), topMat);
  shoulders.scale.set(1.18, 0.48, 0.68);
  shoulders.position.set(0, 1.38, 0);
  bodyGroup.add(shoulders);

  // Collar / Dupatta / Belt accent
  const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.235, 0.08, 14), accMat);
  sash.scale.set(1.06, 1, 0.76);
  sash.position.set(0, c.isFemale ? 0.94 : 0.84, 0);
  bodyGroup.add(sash);

  // Visible hanging College ID Card Badge on chest
  if (c.hasIdCard || c.isSecurity) {
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.3, 0.02),
      new THREE.MeshBasicMaterial({ color: c.isSecurity ? '#FACC15' : '#1E3A8A' })
    );
    strap.position.set(0, 1.24, 0.165);
    bodyGroup.add(strap);
    const idCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.16, 0.02),
      new THREE.MeshBasicMaterial({ color: '#F8FAFC' })
    );
    idCard.position.set(0, 1.09, 0.17);
    bodyGroup.add(idCard);
  }

  if (c.isFemale) {
    const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.46, 14), topMat);
    flare.scale.set(1.06, 1, 0.82);
    flare.position.set(0, 0.68, 0);
    flare.castShadow = true;
    bodyGroup.add(flare);
  }

  if (c.hasBackpack) {
    const pack = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.42, 0.16),
      new THREE.MeshStandardMaterial({ color: '#2E3744', roughness: 0.78, metalness: 0.08 })
    );
    pack.position.set(0, 1.14, -0.2);
    pack.castShadow = true;
    bodyGroup.add(pack);
  }

  // Smooth rounded arms
  const armGeo = new THREE.CylinderGeometry(0.068, 0.056, 0.56, 10);
  armGeo.translate(0, -0.24, 0);
  const handGeo = new THREE.SphereGeometry(0.068, 10, 10);

  const leftArm = new THREE.Mesh(armGeo, topMat);
  leftArm.position.set(-0.32, 1.36, 0);
  leftArm.castShadow = true;
  const lHand = new THREE.Mesh(handGeo, skinMat);
  lHand.position.set(0, -0.52, 0);
  leftArm.add(lHand);
  bodyGroup.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, topMat);
  rightArm.position.set(0.32, 1.36, 0);
  rightArm.castShadow = true;
  const rHand = new THREE.Mesh(handGeo, skinMat);
  rHand.position.set(0, -0.52, 0);
  rightArm.add(rHand);
  bodyGroup.add(rightArm);

  // ===== NECK & PROMINENT EXPRESSIVE FACE =====
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 10), skinMat);
  neck.position.set(0, 1.47, 0);
  bodyGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.285, 20, 18), skinMat);
  head.position.set(0, 1.72, 0);
  head.castShadow = true;
  bodyGroup.add(head);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const lEar = new THREE.Mesh(earGeo, skinMat);
  lEar.position.set(-0.275, -0.01, 0);
  const rEar = new THREE.Mesh(earGeo, skinMat);
  rEar.position.set(0.275, -0.01, 0);
  head.add(lEar, rEar);

  // Eyes (crisp white sclera + dark iris + tiny bright glint)
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const irisMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
  [-0.095, 0.095].forEach((ex) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), scleraMat);
    sclera.scale.set(1, 0.85, 0.55);
    sclera.position.set(ex, 0.035, 0.25);
    head.add(sclera);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), irisMat);
    iris.position.set(ex, 0.035, 0.274);
    head.add(iris);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 6), scleraMat);
    glint.position.set(ex + 0.01, 0.048, 0.296);
    head.add(glint);

    // Distinct expressive eyebrow
    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(0.088, 0.022, 0.025),
      new THREE.MeshBasicMaterial({ color: c.hair })
    );
    brow.position.set(ex, 0.1, 0.268);
    brow.rotation.z = ex < 0 ? 0.08 : -0.08;
    head.add(brow);
  });

  // Sculpted nose bridge
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.095, 8), skinMat);
  nose.rotation.x = Math.PI / 2.2;
  nose.position.set(0, -0.015, 0.29);
  head.add(nose);

  // Subtle rosy cheeks
  const cheekMat = new THREE.MeshBasicMaterial({ color: '#F4A6A6', transparent: true, opacity: 0.42 });
  [-0.145, 0.145].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.04, 10), cheekMat);
    cheek.position.set(cx, -0.045, 0.242);
    cheek.rotation.y = cx < 0 ? -0.55 : 0.55;
    head.add(cheek);
  });

  // Warm smiling lips
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.014, 6, 12, Math.PI),
    new THREE.MeshBasicMaterial({ color: c.isFemale ? '#BE123C' : '#7C2D12' })
  );
  smile.position.set(0, -0.09, 0.258);
  smile.rotation.x = Math.PI;
  head.add(smile);

  // Security Kaku mustache!
  if (c.isSecurity) {
    const stache = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.036, 0.035),
      new THREE.MeshBasicMaterial({ color: '#374151' })
    );
    stache.position.set(0, -0.065, 0.275);
    head.add(stache);
  }

  // Hair cap / bun / Security Cap
  if (c.isSecurity) {
    const capCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.295, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: '#1E3A5F', roughness: 0.72 })
    );
    capCrown.position.set(0, 0.22, 0);
    head.add(capCrown);
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.04, 0.26),
      new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.35 })
    );
    visor.position.set(0, 0.145, 0.22);
    head.add(visor);
    const emblem = new THREE.Mesh(
      new THREE.CircleGeometry(0.045, 10),
      new THREE.MeshBasicMaterial({ color: '#FACC15' })
    );
    emblem.position.set(0, 0.23, 0.29);
    head.add(emblem);
  } else {
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.position.set(0, 0.025, -0.018);
    head.add(hairCap);
    if (c.isFemale) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 10), hairMat);
      bun.position.set(0, -0.03, -0.28);
      head.add(bun);
    }
  }

  if (c.label) {
    const sprite = createNameTagSprite(c.label, c.labelBg);
    sprite.position.set(0, 2.52, 0);
    group.add(sprite);
  }

  return { group, bodyGroup, leftLeg, rightLeg, leftArm, rightArm, head };
}

export function animateCharacter(char: ArticulatedCharacter, speedNorm: number, time: number) {
  const swing = Math.min(1, speedNorm) * 0.68;
  const phase = time * (4.2 + speedNorm * 6.8);
  char.leftLeg.rotation.x = Math.sin(phase) * swing;
  char.rightLeg.rotation.x = -Math.sin(phase) * swing;
  char.leftArm.rotation.x = -Math.sin(phase) * swing * 0.9;
  char.rightArm.rotation.x = Math.sin(phase) * swing * 0.9;
  char.bodyGroup.position.y =
    speedNorm > 0.05 ? Math.abs(Math.cos(phase)) * 0.075 : Math.sin(time * 2.1) * 0.015;
}

export const COLLEGE_FLOOR_HEIGHT = 4.4;
export const COLLEGE_GF_Y = 0.5;

/**
 * Hero U-SHAPED 3-Storey NCTE Heritage B.Ed. College Building (56m × 27m):
 * - Main North Block: x -28..+28, z -15..-2
 * - West Wing: x -28..-14, z -2..+12 (GF: Principal + Admin/IQAC | 1F: Central Library | 2F: Art/Music)
 * - East Wing: x +14..+28, z -2..+12 (GF: Grand Staff Room | 1F: Common Rooms | 2F: Exam Control)
 * - TWIN Staircases: West (x -10.2..-6.4) & East (x +6.4..+10.2) with REAL stairwell cutouts!
 */
export interface CollegeWallCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  floor: 0 | 1 | 2;
}

export function buildCollegeBuilding(maxAnisotropy: number): {
  group: THREE.Group;
  windowMats: THREE.MeshStandardMaterial[];
  ceilingFans: THREE.Group[];
  roomColliders: CollegeWallCollider[];
} {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];
  const ceilingFans: THREE.Group[] = [];
  const roomColliders: CollegeWallCollider[] = [];

  const creamTex = createStuccoTexture('#E6DCC8', maxAnisotropy);
  const stuccoBump = createStuccoBumpTexture(maxAnisotropy);
  const wallMat = new THREE.MeshStandardMaterial({
    map: creamTex,
    bumpMap: stuccoBump,
    bumpScale: 0.048,
    roughness: 0.86,
    metalness: 0.02,
  });
  const corridorTileTex = createInteriorTileTexture('#EAE3D5', '#9C9488', maxAnisotropy, 12, 6);
  const wingTileTex = createInteriorTileTexture('#E2D7C5', '#8C7A68', maxAnisotropy, 4, 4);
  const labTileTex = createInteriorTileTexture('#D5E3E8', '#78909C', maxAnisotropy, 4, 3);
  const innerFloorMat = new THREE.MeshStandardMaterial({ map: corridorTileTex, roughness: 0.36, metalness: 0.08 });
  const quadFloorMat = new THREE.MeshStandardMaterial({ color: '#C6BFA8', roughness: 0.82, metalness: 0.02 });
  const staffFloorMat = new THREE.MeshStandardMaterial({ map: wingTileTex, roughness: 0.42, metalness: 0.06 });
  const labFloorMat = new THREE.MeshStandardMaterial({ map: labTileTex, roughness: 0.34, metalness: 0.08 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#7A2E19', roughness: 0.72, metalness: 0.05 });
  const accentGoldMat = new THREE.MeshStandardMaterial({ color: '#C9963B', roughness: 0.3, metalness: 0.72 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#6B4226', roughness: 0.62, metalness: 0.06 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: '#3E2516', roughness: 0.5, metalness: 0.08 });
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#2E2A26', roughness: 0.45, metalness: 0.15 });
  const dadoTealMat = new THREE.MeshStandardMaterial({ color: '#26535E', roughness: 0.72 });
  const dadoSageMat = new THREE.MeshStandardMaterial({ color: '#4B6352', roughness: 0.74 });
  const dadoWarmMat = new THREE.MeshStandardMaterial({ color: '#7D4E35', roughness: 0.74 });
  const dadoBlueMat = new THREE.MeshStandardMaterial({ color: '#2E476B', roughness: 0.74 });
  const curtainMat = new THREE.MeshStandardMaterial({ color: '#9F4B3E', roughness: 0.88, side: THREE.DoubleSide });
  const curtainBlueMat = new THREE.MeshStandardMaterial({ color: '#335C7D', roughness: 0.88, side: THREE.DoubleSide });
  const ledMat = new THREE.MeshBasicMaterial({ color: '#FFFBEB' });
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#EDE7DC', roughness: 0.74, metalness: 0.04 });
  const slabMat = new THREE.MeshStandardMaterial({ color: '#9DA5B0', roughness: 0.86, metalness: 0.04 });
  const railMat = new THREE.MeshStandardMaterial({ color: '#1F2937', roughness: 0.32, metalness: 0.84 });
  const stepMat = new THREE.MeshStandardMaterial({ color: '#828B97', roughness: 0.86, metalness: 0.04 });
  const chairMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.62 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#64748B', roughness: 0.38, metalness: 0.65 });
  const rugMat = new THREE.MeshStandardMaterial({ map: createRugTexture(), roughness: 0.92 });
  const potMat = new THREE.MeshStandardMaterial({ color: '#A0522D', roughness: 0.82 });
  const plantLeafMat = new THREE.MeshStandardMaterial({ color: '#2E6B35', roughness: 0.78 });
  const screenGlowMat = new THREE.MeshStandardMaterial({ color: '#0F172A', emissive: '#38BDF8', emissiveIntensity: 0.7 });
  const artCache: Partial<Record<WallArtKind, THREE.MeshBasicMaterial>> = {};
  const extraArtCache: Partial<Record<'diploma' | 'floral_art' | 'library_rules' | 'lab_safety', THREE.MeshBasicMaterial>> = {};

  const H = COLLEGE_FLOOR_HEIGHT;
  const gfY = COLLEGE_GF_Y;

  // Helpers
  const addBox = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, cast = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    if (cast) m.castShadow = true;
    group.add(m);
    return m;
  };
  const addSign = (title: string, sub: string, x: number, y: number, z: number, bg: string, border: string, rotY = 0, w = 4.6, h = 1.0) => {
    const s = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: createSignTexture(title, sub, bg, border), side: THREE.DoubleSide })
    );
    s.position.set(x, y, z);
    s.rotation.y = rotY;
    group.add(s);
  };
  const addWallArt = (kind: WallArtKind, x: number, y: number, z: number, w: number, h: number, rotY = 0) => {
    if (!artCache[kind]) {
      artCache[kind] = new THREE.MeshBasicMaterial({ map: createWallArtTexture(kind), side: THREE.DoubleSide });
    }
    const frame = addBox(w + 0.16, h + 0.16, 0.07, x, y, z, darkWoodMat);
    frame.rotation.y = rotY;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artCache[kind]!);
    const nx = Math.sin(rotY) * 0.048;
    const nz = Math.cos(rotY) * 0.048;
    plane.position.set(x + nx, y, z + nz);
    plane.rotation.y = rotY;
    group.add(plane);
  };
  const addExtraArt = (kind: 'diploma' | 'floral_art' | 'library_rules' | 'lab_safety', x: number, y: number, z: number, w: number, h: number, rotY = 0) => {
    if (!extraArtCache[kind]) {
      extraArtCache[kind] = new THREE.MeshBasicMaterial({ map: createExtraArtTexture(kind), side: THREE.DoubleSide });
    }
    const frame = addBox(w + 0.16, h + 0.16, 0.07, x, y, z, darkWoodMat);
    frame.rotation.y = rotY;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), extraArtCache[kind]!);
    plane.position.set(x + Math.sin(rotY) * 0.048, y, z + Math.cos(rotY) * 0.048);
    plane.rotation.y = rotY;
    group.add(plane);
  };
  const sconceGlowMat = new THREE.MeshBasicMaterial({ color: '#FEF08A' });
  const addSconce = (x: number, y: number, z: number, rotY = 0) => {
    const base = addBox(0.24, 0.16, 0.1, x, y, z, accentGoldMat);
    base.rotation.y = rotY;
    const shade = addBox(0.32, 0.24, 0.18, x + Math.sin(rotY) * 0.12, y + 0.12, z + Math.cos(rotY) * 0.12, sconceGlowMat);
    shade.rotation.y = rotY;
  };
  const acMat = new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.35, metalness: 0.1 });
  const addAcUnit = (x: number, y: number, z: number, rotY = 0) => {
    const body = addBox(1.55, 0.42, 0.32, x, y, z, acMat);
    body.rotation.y = rotY;
    const vent = addBox(1.36, 0.08, 0.08, x + Math.sin(rotY) * 0.16, y - 0.14, z + Math.cos(rotY) * 0.16, steelMat);
    vent.rotation.y = rotY;
  };
  const addChalkboard = (heading: string, lines: string[], x: number, y: number, z: number, rotY = 0, w = 4.8, h = 1.9) => {
    const mat = new THREE.MeshBasicMaterial({ map: createChalkboardTexture(heading, lines), side: THREE.DoubleSide });
    addBox(w + 0.18, h + 0.18, 0.08, x, y, z, darkWoodMat).rotation.y = rotY;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    plane.position.set(x + Math.sin(rotY) * 0.055, y, z + Math.cos(rotY) * 0.055);
    plane.rotation.y = rotY;
    group.add(plane);
    // Wooden chalk tray below board
    const tray = addBox(w * 0.88, 0.08, 0.22, x + Math.sin(rotY) * 0.12, y - h / 2 - 0.06, z + Math.cos(rotY) * 0.12, woodMat);
    tray.rotation.y = rotY;
  };
  const addPlant = (x: number, y: number, z: number, scale = 1) => {
    const pg = new THREE.Group();
    pg.position.set(x, y, z);
    pg.scale.setScalar(scale);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.48, 10), potMat);
    pot.position.y = 0.24;
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 10), baseboardMat);
    soil.position.y = 0.47;
    pg.add(pot, soil);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.72, 5), plantLeafMat);
      leaf.position.set(Math.cos(a) * 0.16, 0.82 + (i % 2) * 0.12, Math.sin(a) * 0.16);
      leaf.rotation.z = -Math.cos(a) * 0.55;
      leaf.rotation.x = Math.sin(a) * 0.55;
      pg.add(leaf);
    }
    group.add(pg);
  };
  const addLedTube = (x: number, y: number, z: number, len = 2.6, rotY = 0) => {
    const casing = addBox(len, 0.08, 0.16, x, y, z, steelMat);
    casing.rotation.y = rotY;
    const glow = addBox(len - 0.1, 0.05, 0.1, x, y - 0.04, z, ledMat);
    glow.rotation.y = rotY;
  };
  const addFan = (x: number, y: number, z: number) => {
    const fg = new THREE.Group();
    fg.position.set(x, y, z);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 10), pillarMat);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), railMat);
    rod.position.y = 0.25;
    fg.add(hub, rod);
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 0.18), pillarMat);
      b.rotation.y = (i / 3) * Math.PI * 2;
      b.position.set(Math.cos((i / 3) * Math.PI * 2) * 0.72, 0, Math.sin((i / 3) * Math.PI * 2) * 0.72);
      fg.add(b);
    }
    group.add(fg);
    ceilingFans.push(fg);
  };
  const addPartition = (w: number, d: number, x: number, yB: number, z: number, dadoMat: THREE.Material, floor?: 0 | 1 | 2) => {
    addBox(w, H - 0.14, d, x, yB + (H - 0.14) / 2, z, wallMat, true);
    addBox(w + 0.02, 1.12, d + 0.02, x, yB + 0.56, z, dadoMat);
    addBox(w + 0.06, 0.09, d + 0.06, x, yB + 1.14, z, darkWoodMat);
    addBox(w + 0.06, 0.12, d + 0.06, x, yB + H - 0.22, z, trimMat);
    if (floor !== undefined) {
      roomColliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        floor,
      });
    }
  };
  const doorGlassMat = new THREE.MeshStandardMaterial({
    color: '#CFE8F7',
    emissive: '#FEF3C7',
    emissiveIntensity: 0.08,
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.32,
  });
  const transomGlassMat = new THREE.MeshStandardMaterial({
    color: '#E2E8F0',
    emissive: '#FEF3C7',
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.48,
    roughness: 0.2,
    metalness: 0.2,
  });
  const doorLeafMat = new THREE.MeshStandardMaterial({ color: '#5D351E', roughness: 0.48, metalness: 0.08 });
  const doorPanelMat = new THREE.MeshStandardMaterial({ color: '#452413', roughness: 0.56, metalness: 0.06 });
  const matCache = new Map<string, THREE.MeshStandardMaterial>();
  const getColorMat = (hex: string, rough = 0.84) => {
    const key = `${hex}_${rough}`;
    if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color: hex, roughness: rough }));
    return matCache.get(key)!;
  };
  let wallSeed = 1001;
  const getRoomWallMat = (wallHex: string, dadoHex: string, style: WallStyle = 'panel') => {
    const key = `walltex_${wallHex}_${dadoHex}_${style}`;
    if (!matCache.has(key)) {
      const tex = createInteriorWallTexture(wallHex, dadoHex, style, maxAnisotropy, wallSeed++);
      matCache.set(key, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82 }));
    }
    return matCache.get(key)!;
  };
  /**
   * Builds a REAL full-height room wall (axis-aligned along X or Z) with procedural plaster/wallpaper
   * texture, painted dado wainscoting, granite baseboard, crown molding, AND TRUE CUTOUT OPENINGS
   * for both doorways (paneled wooden door + brass knob + transom + nameplate) AND transparent
   * glass observation windows (sill + mullions + see-through glass + pleated curtains)!
   */
  const addRoomWall = (opts: {
    axis: 'x' | 'z';
    pos: number;      // fixed coordinate on perpendicular axis
    from: number;     // start coordinate along axis
    to: number;       // end coordinate along axis
    floor: 0 | 1 | 2;
    wallHex: string;
    dadoHex: string;
    style?: WallStyle;
    doorAt?: number;  // center of open doorway along axis
    doorW?: number;
    doorFace?: 1 | -1; // direction sign for plaque/door swing
    winAt?: number[]; // center coordinates for REAL see-through cutout windows
    winW?: number;
    curtainHex?: string;
    plaque?: string;
    plaqueSub?: string;
    plaqueBg?: string;
  }) => {
    const {
      axis, pos, from, to, floor, wallHex, dadoHex, style = 'panel',
      doorAt, doorW = 2.7, doorFace = 1, winAt = [], winW = 2.1, curtainHex = '#9F1239',
      plaque, plaqueSub = '', plaqueBg = '#1E3A5F',
    } = opts;
    const yB = gfY + floor * H;
    const wH = H - 0.18;
    const thick = 0.24;
    const doorH = 2.55;
    const winBot = 1.24;
    const winTop = 2.74;
    const wMat = getRoomWallMat(wallHex, dadoHex, style);
    const dMat = getColorMat(dadoHex, 0.7);
    const curtMat = getColorMat(curtainHex, 0.88);

    const placeBoxSeg = (s: number, e: number, yLow: number, yHigh: number, addCol: boolean, hasDado: boolean, hasCrown: boolean) => {
      const len = e - s;
      const h = yHigh - yLow;
      if (len <= 0.08 || h <= 0.08) return;
      const mid = (s + e) / 2;
      const yc = (yLow + yHigh) / 2;
      if (axis === 'x') {
        addBox(len, h, thick, mid, yB + yc, pos, wMat, true);
        if (hasDado) {
          addBox(len, 1.12, thick + 0.03, mid, yB + 0.56, pos, dMat);
          addBox(len, 0.08, thick + 0.08, mid, yB + 1.14, pos, darkWoodMat);
          addBox(len, 0.14, thick + 0.09, mid, yB + 0.07, pos, baseboardMat);
        }
        if (hasCrown) {
          addBox(len, 0.14, thick + 0.08, mid, yB + wH - 0.07, pos, pillarMat);
        }
        if (addCol) roomColliders.push({ minX: s, maxX: e, minZ: pos - thick / 2, maxZ: pos + thick / 2, floor });
      } else {
        addBox(thick, h, len, pos, yB + yc, mid, wMat, true);
        if (hasDado) {
          addBox(thick + 0.03, 1.12, len, pos, yB + 0.56, mid, dMat);
          addBox(thick + 0.08, 0.08, len, pos, yB + 1.14, mid, darkWoodMat);
          addBox(thick + 0.09, 0.14, len, pos, yB + 0.07, mid, baseboardMat);
        }
        if (hasCrown) {
          addBox(thick + 0.08, 0.14, len, pos, yB + wH - 0.07, mid, pillarMat);
        }
        if (addCol) roomColliders.push({ minX: pos - thick / 2, maxX: pos + thick / 2, minZ: s, maxZ: e, floor });
      }
    };

    // Collect & sort ALL real wall openings (doorways + windows)
    type Opening = { kind: 'door' | 'win'; s: number; e: number; c: number; w: number };
    const openings: Opening[] = [];
    if (doorAt !== undefined) {
      const s = Math.max(from + 0.05, doorAt - doorW / 2);
      const e = Math.min(to - 0.05, doorAt + doorW / 2);
      if (e > s + 0.4) openings.push({ kind: 'door', s, e, c: (s + e) / 2, w: e - s });
    }
    for (const wx of winAt) {
      const s = Math.max(from + 0.08, wx - winW / 2);
      const e = Math.min(to - 0.08, wx + winW / 2);
      // Skip if window overlaps an already-placed opening
      const overlaps = openings.some((o) => s < o.e + 0.18 && e > o.s - 0.18);
      if (!overlaps && e > s + 0.4) openings.push({ kind: 'win', s, e, c: (s + e) / 2, w: e - s });
    }
    openings.sort((a, b) => a.s - b.s);

    // Build solid wall piers between openings
    let cursor = from;
    for (const op of openings) {
      if (op.s > cursor + 0.08) {
        placeBoxSeg(cursor, op.s, 0, wH, true, true, true);
      }

      if (op.kind === 'door') {
        // Lintel wall above doorway
        placeBoxSeg(op.s, op.e, doorH, wH, false, false, true);
        const leafW = Math.min(1.08, op.w * 0.42);
        if (axis === 'x') {
          // Teak frame jambs + architrave header
          addBox(0.14, doorH, thick + 0.12, op.s, yB + doorH / 2, pos, darkWoodMat);
          addBox(0.14, doorH, thick + 0.12, op.e, yB + doorH / 2, pos, darkWoodMat);
          addBox(op.w + 0.3, 0.18, thick + 0.14, op.c, yB + doorH, pos, darkWoodMat);
          // Frosted transom glass above door
          addBox(op.w - 0.14, 0.36, 0.06, op.c, yB + doorH + 0.3, pos, transomGlassMat);
          // Open hinged recessed paneled teak door leaf + brass knob!
          const lx = op.s + 0.1;
          const lz = pos - doorFace * (leafW / 2 + 0.09);
          addBox(0.08, doorH - 0.08, leafW, lx, yB + (doorH - 0.08) / 2, lz, doorLeafMat);
          addBox(0.1, 0.72, leafW - 0.24, lx, yB + 0.72, lz, doorPanelMat);
          addBox(0.1, 0.72, leafW - 0.24, lx, yB + 1.72, lz, doorPanelMat);
          addBox(0.18, 0.07, 0.07, lx + 0.02, yB + 1.05, pos - doorFace * (leafW - 0.12), accentGoldMat);
          if (plaque) {
            addSign(plaque, plaqueSub, op.c, yB + doorH + 0.96, pos + doorFace * 0.19, plaqueBg, '#FDE047', doorFace === 1 ? 0 : Math.PI, 3.1, 0.66);
          }
        } else {
          addBox(thick + 0.12, doorH, 0.14, pos, yB + doorH / 2, op.s, darkWoodMat);
          addBox(thick + 0.12, doorH, 0.14, pos, yB + doorH / 2, op.e, darkWoodMat);
          addBox(thick + 0.14, 0.18, op.w + 0.3, pos, yB + doorH, op.c, darkWoodMat);
          addBox(0.06, 0.36, op.w - 0.14, pos, yB + doorH + 0.3, op.c, transomGlassMat);
          const lx = pos - doorFace * (leafW / 2 + 0.09);
          const lz = op.s + 0.1;
          addBox(leafW, doorH - 0.08, 0.08, lx, yB + (doorH - 0.08) / 2, lz, doorLeafMat);
          addBox(leafW - 0.24, 0.72, 0.1, lx, yB + 0.72, lz, doorPanelMat);
          addBox(leafW - 0.24, 0.72, 0.1, lx, yB + 1.72, lz, doorPanelMat);
          addBox(0.07, 0.07, 0.18, pos - doorFace * (leafW - 0.12), yB + 1.05, lz + 0.02, accentGoldMat);
          if (plaque) {
            addSign(plaque, plaqueSub, pos + doorFace * 0.19, yB + doorH + 0.96, op.c, plaqueBg, '#FDE047', doorFace === 1 ? Math.PI / 2 : -Math.PI / 2, 3.1, 0.66);
          }
        }
      } else {
        // REAL CUTOUT TRANSPARENT WINDOW (solid knee wall below sill + lintel above + mullions + curtains!)
        placeBoxSeg(op.s, op.e, 0, winBot, true, true, false);
        placeBoxSeg(op.s, op.e, winTop, wH, false, false, true);
        const wCenterY = yB + (winBot + winTop) / 2;
        const wInnerH = winTop - winBot;
        if (axis === 'x') {
          // Sill, jambs, header, mullions & clear glass pane
          addBox(op.w + 0.26, 0.1, thick + 0.18, op.c, yB + winBot, pos, pillarMat);
          addBox(op.w + 0.22, 0.12, thick + 0.12, op.c, yB + winTop, pos, darkWoodMat);
          addBox(0.11, wInnerH, thick + 0.1, op.s, wCenterY, pos, darkWoodMat);
          addBox(0.11, wInnerH, thick + 0.1, op.e, wCenterY, pos, darkWoodMat);
          addBox(0.06, wInnerH, 0.1, op.c, wCenterY, pos, darkWoodMat);
          addBox(op.w - 0.08, 0.06, 0.1, op.c, wCenterY, pos, darkWoodMat);
          addBox(op.w - 0.12, wInnerH - 0.12, 0.05, op.c, wCenterY, pos, doorGlassMat);
          // Pleated curtains flanking window inside
          addBox(0.36, wInnerH + 0.45, 0.08, op.s + 0.18, wCenterY - 0.05, pos - doorFace * 0.22, curtMat);
          addBox(0.36, wInnerH + 0.45, 0.08, op.e - 0.18, wCenterY - 0.05, pos - doorFace * 0.22, curtMat);
        } else {
          addBox(thick + 0.18, 0.1, op.w + 0.26, pos, yB + winBot, op.c, pillarMat);
          addBox(thick + 0.12, 0.12, op.w + 0.22, pos, yB + winTop, op.c, darkWoodMat);
          addBox(thick + 0.1, wInnerH, 0.11, pos, wCenterY, op.s, darkWoodMat);
          addBox(thick + 0.1, wInnerH, 0.11, pos, wCenterY, op.e, darkWoodMat);
          addBox(0.1, wInnerH, 0.06, pos, wCenterY, op.c, darkWoodMat);
          addBox(0.1, 0.06, op.w - 0.08, pos, wCenterY, op.c, darkWoodMat);
          addBox(0.05, wInnerH - 0.12, op.w - 0.12, pos, wCenterY, op.c, doorGlassMat);
          addBox(0.08, wInnerH + 0.45, 0.36, pos - doorFace * 0.22, wCenterY - 0.05, op.s + 0.18, curtMat);
          addBox(0.08, wInnerH + 0.45, 0.36, pos - doorFace * 0.22, wCenterY - 0.05, op.e - 0.18, curtMat);
        }
      }
      cursor = op.e;
    }
    if (to > cursor + 0.08) {
      placeBoxSeg(cursor, to, 0, wH, true, true, true);
    }
  };
  const addWorkstation = (x: number, yB: number, z: number) => {
    addBox(1.5, 0.76, 0.78, x, yB + 0.38, z, woodMat, true);
    addBox(0.68, 0.44, 0.06, x, yB + 1.04, z - 0.18, screenGlowMat);
    addBox(0.18, 0.12, 0.14, x, yB + 0.8, z - 0.18, railMat);
    addBox(0.46, 0.03, 0.16, x, yB + 0.78, z + 0.14, railMat);
    addBox(0.2, 0.42, 0.42, x + 0.52, yB + 0.96, z - 0.14, railMat);
    addBox(0.5, 0.46, 0.5, x, yB + 0.23, z + 0.68, chairMat);
    addBox(0.5, 0.48, 0.08, x, yB + 0.68, z + 0.9, chairMat);
  };
  const addStudentDesk = (x: number, yB: number, z: number) => {
    addBox(2.2, 0.72, 0.56, x, yB + 0.36, z, woodMat, true);
    addBox(2.2, 0.42, 0.34, x, yB + 0.21, z + 0.56, darkWoodMat);
    addBox(2.22, 0.06, 0.58, x, yB + 0.73, z, pillarMat);
  };

  // ===== U-SHAPED GROUND PLINTH + INNER ASSEMBLY QUAD =====
  addBox(57.6, gfY, 14.2, 0, gfY / 2, -8.5, innerFloorMat);      // Main North block
  addBox(14.8, gfY, 14.6, -21.0, gfY / 2, 5.0, innerFloorMat);    // West wing
  addBox(14.8, gfY, 14.6, 21.0, gfY / 2, 5.0, innerFloorMat);     // East wing
  addBox(27.8, 0.14, 14.2, 0, 0.07, 5.0, quadFloorMat);           // Paved Inner Assembly Quad!

  // Broad portico entrance steps + Barrier-Free PWD Wheelchair Ramp (NCTE mandatory!)
  for (let i = 0; i < 2; i++) {
    addBox(10.0, 0.22, 1.0 + (1 - i) * 0.55, 0, 0.11 + i * 0.22, -0.8 + (1 - i) * 0.45, stepMat);
  }
  const pwdRamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 4.4), stepMat);
  pwdRamp.position.set(-7.6, 0.24, 0.6);
  pwdRamp.rotation.x = 0.115;
  pwdRamp.receiveShadow = true;
  group.add(pwdRamp);
  addSign('PWD RAMP', 'Barrier-Free', -7.6, 1.55, 2.2, '#0369A1', '#BAE6FD', 0, 2.2, 0.55);

  // ===== BUILD ALL 3 U-SHAPED OPEN-FRONT STOREYS (GF, 1F, 2F) =====
  for (let f = 0; f < 3; f++) {
    const yB = gfY + f * H;

    // Upper floor slabs (leaving clean twin stairwell openings on Main Block!)
    if (f > 0) {
      // Main North Block slab segments excluding West Stair (-10.2..-6.4, -14.2..-6.2) & East Stair (6.4..10.2, -14.2..-6.2)
      addBox(18.4, 0.34, 13.8, -19.4, yB - 0.17, -8.5, slabMat, true);
      addBox(12.8, 0.34, 13.8, 0, yB - 0.17, -8.5, slabMat, true);
      addBox(18.4, 0.34, 13.8, 19.4, yB - 0.17, -8.5, slabMat, true);
      // Small rear landing strips behind stairwells
      addBox(4.0, 0.34, 1.4, -8.3, yB - 0.17, -14.7, slabMat);
      addBox(4.0, 0.34, 1.4, 8.3, yB - 0.17, -14.7, slabMat);
      // Front walkway bridges across stairs
      addBox(4.0, 0.34, 4.6, -8.3, yB - 0.17, -3.9, slabMat);
      addBox(4.0, 0.34, 4.6, 8.3, yB - 0.17, -3.9, slabMat);
      // West & East Wing slabs
      addBox(14.6, 0.34, 14.4, -21.0, yB - 0.17, 5.0, slabMat, true);
      addBox(14.6, 0.34, 14.4, 21.0, yB - 0.17, 5.0, slabMat, true);

      // Decorative terracotta cornice belt band wrapping around U-shape!
      addBox(57.2, 0.28, 0.38, 0, yB - 0.05, -1.65, trimMat);
      addBox(14.8, 0.28, 0.38, -21.0, yB - 0.05, 12.15, trimMat);
      addBox(14.8, 0.28, 0.38, 21.0, yB - 0.05, 12.15, trimMat);
      addBox(0.38, 0.28, 14.0, -13.7, yB - 0.05, 5.0, trimMat);
      addBox(0.38, 0.28, 14.0, 13.7, yB - 0.05, 5.0, trimMat);

      // Sleek open-air iron veranda railings along Quad balconies!
      addBox(27.4, 0.09, 0.12, 0, yB + 1.05, -1.8, railMat);
      addBox(0.12, 0.09, 13.8, -13.9, yB + 1.05, 5.0, railMat);
      addBox(0.12, 0.09, 13.8, 13.9, yB + 1.05, 5.0, railMat);
      for (let rx = -13; rx <= 13; rx += 2) {
        addBox(0.07, 1.05, 0.07, rx, yB + 0.52, -1.8, railMat);
      }
      for (let rz = -1; rz <= 11; rz += 2) {
        addBox(0.07, 1.05, 0.07, -13.9, yB + 0.52, rz, railMat);
        addBox(0.07, 1.05, 0.07, 13.9, yB + 0.52, rz, railMat);
      }
      // Subtle balcony floor badges
      addSign(f === 1 ? '1ST FLOOR · LIBRARY & LABS' : '2ND FLOOR · HALL & STUDIO', '', 0, yB + 0.55, -1.55, '#172636', '#FDE047', 0, 7.6, 0.78);
    }

    // Perimeter exterior walls (North, Far West, Far East, and South gable faces of wings)
    addBox(56.0, H, 0.5, 0, yB + H / 2, -15.0, wallMat, true);     // North back wall
    addBox(0.5, H, 27.2, -28.0, yB + H / 2, -1.5, wallMat, true);  // Far West wall
    addBox(0.5, H, 27.2, 28.0, yB + H / 2, -1.5, wallMat, true);   // Far East wall
    addBox(14.2, H, 0.5, -21.0, yB + H / 2, 12.0, wallMat, true);  // West wing front gable
    addBox(14.2, H, 0.5, 21.0, yB + H / 2, 12.0, wallMat, true);   // East wing front gable

    // Heritage architectural windows on wing front facades AND side walls with mullions & curtains!
    const winMat = new THREE.MeshStandardMaterial({
      color: '#1E3A5F',
      emissive: '#FBBF24',
      emissiveIntensity: 0.14,
      roughness: 0.14,
      metalness: 0.72,
    });
    windowMats.push(winMat);
    [-24.0, -18.0, 18.0, 24.0].forEach((wx) => {
      addBox(2.8, 2.0, 0.14, wx, yB + 2.15, 12.26, trimMat);
      addBox(2.45, 1.7, 0.18, wx, yB + 2.15, 12.3, winMat);
      addBox(0.08, 1.72, 0.22, wx, yB + 2.15, 12.32, pillarMat);
      addBox(2.48, 0.08, 0.22, wx, yB + 2.15, 12.32, pillarMat);
      addBox(3.1, 0.16, 0.65, wx, yB + 3.24, 12.55, slabMat, true);
      // Soft interior curtains flanking wing windows
      const cMat = wx < 0 ? curtainMat : curtainBlueMat;
      addBox(0.45, 1.85, 0.06, wx - 1.05, yB + 2.1, 11.66, cMat);
      addBox(0.45, 1.85, 0.06, wx + 1.05, yB + 2.1, 11.66, cMat);
    });
    // Side wing exterior windows + interior curtains
    [-8.5, 2.0, 8.2].forEach((wz) => {
      [-28.26, 28.26].forEach((sx) => {
        const inward = sx < 0 ? 1 : -1;
        addBox(0.14, 1.85, 2.5, sx, yB + 2.2, wz, trimMat);
        addBox(0.18, 1.55, 2.2, sx + (sx < 0 ? -0.04 : 0.04), yB + 2.2, wz, winMat);
        addBox(0.22, 1.58, 0.08, sx + (sx < 0 ? -0.05 : 0.05), yB + 2.2, wz, pillarMat);
        addBox(0.65, 0.14, 2.8, sx + (sx < 0 ? -0.28 : 0.28), yB + 3.2, wz, slabMat, true);
        addBox(0.06, 1.75, 0.42, sx + inward * 0.6, yB + 2.15, wz - 0.95, f === 1 ? curtainBlueMat : curtainMat);
        addBox(0.06, 1.75, 0.42, sx + inward * 0.6, yB + 2.15, wz + 0.95, f === 1 ? curtainBlueMat : curtainMat);
      });
    });

    // Full-perimeter Interior Dado Wainscoting, Chair Rail & Dark Granite Baseboard!
    const fDado = f === 0 ? dadoWarmMat : f === 1 ? dadoTealMat : dadoBlueMat;
    addBox(55.4, 1.12, 0.08, 0, yB + 0.56, -14.7, fDado);
    addBox(55.4, 0.08, 0.12, 0, yB + 1.14, -14.68, darkWoodMat);
    addBox(55.4, 0.14, 0.14, 0, yB + 0.07, -14.67, baseboardMat);
    [-27.7, 27.7].forEach((sx) => {
      addBox(0.08, 1.12, 26.4, sx, yB + 0.56, -1.5, fDado);
      addBox(0.12, 0.08, 26.4, sx, yB + 1.14, -1.5, darkWoodMat);
      addBox(0.14, 0.14, 26.4, sx, yB + 0.07, -1.5, baseboardMat);
    });
    // Interior wing front dado walls
    [-21.0, 21.0].forEach((wx) => {
      addBox(13.6, 1.12, 0.08, wx, yB + 0.56, 11.7, fDado);
      addBox(13.6, 0.08, 0.12, wx, yB + 1.14, 11.68, darkWoodMat);
    });

    // Structural stairwell side walls (all floors — flush from back wall z=-14.7 to front wall z=-5.8, ZERO corner gap!)
    addPartition(0.28, 8.9, -10.5, yB, -10.25, fDado, f as 0 | 1 | 2);
    addPartition(0.28, 8.9, 10.5, yB, -10.25, fDado, f as 0 | 1 | 2);

    // ===== SEPARATE ENCLOSED 4-SIDED TEXTURED & DECORATED ROOM WALLS + REAL CUTOUT WINDOWS + DOORS! =====
    if (f === 0) {
      // 1) Sick / Medical Room (Mint Cream Ceramic Tile + Emerald Dado)
      addRoomWall({ axis: 'z', pos: -18.0, from: -14.7, to: -5.8, floor: 0, wallHex: '#E8F5F0', dadoHex: '#1F6B54', style: 'tile' });
      addRoomWall({
        axis: 'x', pos: -5.8, from: -27.7, to: -18.0, floor: 0,
        wallHex: '#E8F5F0', dadoHex: '#1F6B54', style: 'tile', doorAt: -21.2, doorW: 2.6, doorFace: 1,
        winAt: [-25.2], winW: 2.0, curtainHex: '#0F766E', plaque: 'SICK ROOM', plaqueSub: 'চিকিৎসা কক্ষ', plaqueBg: '#065F46',
      });
      // 2) PWD / M & F Washrooms (Sky White Tile + Cerulean Dado)
      addRoomWall({
        axis: 'x', pos: -5.8, from: -18.0, to: -10.5, floor: 0,
        wallHex: '#EBF4FA', dadoHex: '#0284C7', style: 'tile', doorAt: -14.2, doorW: 2.4, doorFace: 1,
        plaque: 'WASHROOM', plaqueSub: 'PWD / M & F', plaqueBg: '#0369A1',
      });
      // 3) Classroom 101 Pedagogy (Sage Cream Paneled + Forest Dado)
      addRoomWall({
        axis: 'x', pos: -5.8, from: 10.5, to: 27.7, floor: 0,
        wallHex: '#EEF2E6', dadoHex: '#3C5E42', style: 'panel', doorAt: 14.5, doorW: 2.8, doorFace: 1,
        winAt: [19.8, 24.4], winW: 2.2, curtainHex: '#3F6212', plaque: 'ROOM 101', plaqueSub: 'Pedagogy', plaqueBg: '#1E40AF',
      });
      // 4) Principal's Office (West Wing GF North — FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: -27.7, to: -14.2, floor: 0, wallHex: '#F2E8D8', dadoHex: '#5C2F1E', style: 'panel', winAt: [-21.0], winW: 2.6, curtainHex: '#7C2D12' });
      addRoomWall({ axis: 'x', pos: 5.4, from: -27.7, to: -14.2, floor: 0, wallHex: '#F2E8D8', dadoHex: '#5C2F1E', style: 'panel' });
      addRoomWall({
        axis: 'z', pos: -14.2, from: -1.8, to: 5.4, floor: 0,
        wallHex: '#F2E8D8', dadoHex: '#5C2F1E', style: 'panel', doorAt: 2.2, doorW: 2.6, doorFace: 1,
        winAt: [-0.45], winW: 1.5, curtainHex: '#7C2D12', plaque: 'PRINCIPAL', plaqueSub: 'ড. গৌতম দাস', plaqueBg: '#7C2D12',
      });
      // 5) Admin & IQAC Office (West Wing GF South — fixed non-overlapping window!)
      addRoomWall({
        axis: 'z', pos: -14.2, from: 5.4, to: 11.7, floor: 0,
        wallHex: '#F0E6DA', dadoHex: '#8C3B22', style: 'stripe', doorAt: 9.0, doorW: 2.5, doorFace: 1,
        winAt: [6.45], winW: 1.4, curtainHex: '#9A3412', plaque: 'ADMIN & IQAC', plaqueSub: 'স্কলারশিপ অফিস', plaqueBg: '#9A3412',
      });
      // 6) East Wing Grand Faculty Staff Room (FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: 14.2, to: 27.7, floor: 0, wallHex: '#EFE6D8', dadoHex: '#5A3B28', style: 'panel', winAt: [21.0], winW: 2.6, curtainHex: '#92400E' });
      addRoomWall({
        axis: 'z', pos: 14.2, from: -1.8, to: 11.7, floor: 0,
        wallHex: '#EFE6D8', dadoHex: '#5A3B28', style: 'panel', doorAt: 1.5, doorW: 3.0, doorFace: -1,
        winAt: [5.6, 9.2], winW: 2.0, curtainHex: '#92400E', plaque: 'STAFF ROOM', plaqueSub: 'শিক্ষক কক্ষ', plaqueBg: '#B45309',
      });
      // Textured full-height interior back-wall liners (zero z-fight, rich room identity on ALL walls!)
      addBox(9.4, 3.18, 0.08, -22.9, yB + 2.72, -14.64, getRoomWallMat('#E8F5F0', '#1F6B54', 'tile'));
      addBox(7.2, 3.18, 0.08, -14.2, yB + 2.72, -14.64, getRoomWallMat('#EBF4FA', '#0284C7', 'tile'));
      addBox(16.8, 3.18, 0.08, 19.1, yB + 2.72, -14.64, getRoomWallMat('#EEF2E6', '#3C5E42', 'panel'));
      addBox(0.08, 3.18, 6.9, -27.64, yB + 2.72, 1.8, getRoomWallMat('#F2E8D8', '#5C2F1E', 'panel'));
      addBox(0.08, 3.18, 6.0, -27.64, yB + 2.72, 8.6, getRoomWallMat('#F0E6DA', '#8C3B22', 'stripe'));
      addBox(0.08, 3.18, 13.0, 27.64, yB + 2.72, 5.0, getRoomWallMat('#EFE6D8', '#5A3B28', 'panel'));
    } else if (f === 1) {
      // 1) ICT Resource Centre (Ice Blue Striped + Tech Navy Dado)
      addRoomWall({
        axis: 'x', pos: -5.8, from: -27.7, to: -10.5, floor: 1,
        wallHex: '#E4EEF7', dadoHex: '#1E3A5F', style: 'stripe', doorAt: -14.5, doorW: 2.8, doorFace: 1,
        winAt: [-19.6, -24.4], winW: 2.2, curtainHex: '#1E3A8A', plaque: 'ICT LAB', plaqueSub: 'কম্পিউটার ল্যাব', plaqueBg: '#0369A1',
      });
      // 2) Psychology Resource Lab (Lavender Cream Paneled + Plum Dado — full 4 walls!)
      addRoomWall({ axis: 'z', pos: -6.0, from: -14.7, to: -5.8, floor: 1, wallHex: '#F1ECF7', dadoHex: '#4C3A72', style: 'panel' });
      addRoomWall({ axis: 'z', pos: 6.0, from: -14.7, to: -5.8, floor: 1, wallHex: '#F1ECF7', dadoHex: '#4C3A72', style: 'panel' });
      addRoomWall({
        axis: 'x', pos: -5.8, from: -6.0, to: 6.0, floor: 1,
        wallHex: '#F1ECF7', dadoHex: '#4C3A72', style: 'panel', doorAt: 0, doorW: 2.6, doorFace: 1,
        winAt: [-3.4, 3.4], winW: 1.7, curtainHex: '#6D28D9', plaque: 'PSYCH LAB', plaqueSub: 'মনোবিজ্ঞান ল্যাব', plaqueBg: '#6D28D9',
      });
      // 3) Science & Math Lab (Mint White Tile + Emerald Dado)
      addRoomWall({
        axis: 'x', pos: -5.8, from: 10.5, to: 27.7, floor: 1,
        wallHex: '#E8F3EC', dadoHex: '#1B5E3F', style: 'tile', doorAt: 14.5, doorW: 2.8, doorFace: 1,
        winAt: [19.8, 24.4], winW: 2.2, curtainHex: '#15803D', plaque: 'SCIENCE LAB', plaqueSub: 'বিজ্ঞান ও গণিত', plaqueBg: '#15803D',
      });
      // 4) West Wing Central Library (FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: -27.7, to: -14.2, floor: 1, wallHex: '#F2EBDA', dadoHex: '#4A3120', style: 'panel', winAt: [-21.0], winW: 2.8, curtainHex: '#0F766E' });
      addRoomWall({
        axis: 'z', pos: -14.2, from: -1.8, to: 11.7, floor: 1,
        wallHex: '#F2EBDA', dadoHex: '#4A3120', style: 'panel', doorAt: 4.8, doorW: 3.0, doorFace: 1,
        winAt: [0.8, 8.8], winW: 2.1, curtainHex: '#0F766E', plaque: 'LIBRARY', plaqueSub: 'কেন্দ্রীয় গ্রন্থাগার', plaqueBg: '#0F766E',
      });
      // 5) East Wing Girls' & Boys' Common Rooms (FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: 14.2, to: 27.7, floor: 1, wallHex: '#F7EBF0', dadoHex: '#9D2B5B', style: 'stripe', winAt: [21.0], winW: 2.6, curtainHex: '#BE185D' });
      addRoomWall({ axis: 'x', pos: 5.2, from: 14.2, to: 27.7, floor: 1, wallHex: '#F7EBF0', dadoHex: '#9D2B5B', style: 'stripe' });
      addRoomWall({
        axis: 'z', pos: 14.2, from: -1.8, to: 5.2, floor: 1,
        wallHex: '#F7EBF0', dadoHex: '#9D2B5B', style: 'stripe', doorAt: 2.0, doorW: 2.5, doorFace: -1,
        winAt: [-0.4], winW: 1.35, curtainHex: '#BE185D', plaque: 'GIRLS ROOM', plaqueSub: 'ছাত্রী কমন রুম', plaqueBg: '#BE185D',
      });
      addRoomWall({
        axis: 'z', pos: 14.2, from: 5.2, to: 11.7, floor: 1,
        wallHex: '#E7EEF7', dadoHex: '#1E40AF', style: 'stripe', doorAt: 8.6, doorW: 2.5, doorFace: -1,
        winAt: [6.4], winW: 1.35, curtainHex: '#1E40AF', plaque: 'BOYS ROOM', plaqueSub: 'ছাত্র কমন রুম', plaqueBg: '#1E40AF',
      });
      addBox(16.8, 3.18, 0.08, -19.1, yB + 2.72, -14.64, getRoomWallMat('#E4EEF7', '#1E3A5F', 'stripe'));
      addBox(11.6, 3.18, 0.08, 0, yB + 2.72, -14.64, getRoomWallMat('#F1ECF7', '#4C3A72', 'panel'));
      addBox(16.8, 3.18, 0.08, 19.1, yB + 2.72, -14.64, getRoomWallMat('#E8F3EC', '#1B5E3F', 'tile'));
      addBox(0.08, 3.18, 13.0, -27.64, yB + 2.72, 5.0, getRoomWallMat('#F2EBDA', '#4A3120', 'panel'));
      addBox(0.08, 3.18, 6.7, 27.64, yB + 2.72, 1.7, getRoomWallMat('#F7EBF0', '#9D2B5B', 'stripe'));
      addBox(0.08, 3.18, 6.2, 27.64, yB + 2.72, 8.4, getRoomWallMat('#E7EEF7', '#1E40AF', 'stripe'));
    } else {
      // 1) Micro-Teaching Seminar Studio (Sky Cream Paneled + Cobalt Dado)
      addRoomWall({
        axis: 'x', pos: -5.8, from: -27.7, to: -10.5, floor: 2,
        wallHex: '#E6EFF8', dadoHex: '#1D4E89', style: 'panel', doorAt: -14.5, doorW: 2.8, doorFace: 1,
        winAt: [-19.6, -24.4], winW: 2.2, curtainHex: '#1D4ED8', plaque: 'MICRO STUDIO', plaqueSub: 'মাইক্রো-টিচিং', plaqueBg: '#1D4ED8',
      });
      // 2) Grand Multipurpose Auditorium (Warm Ivory Velvet Acoustic Panels + Deep Crimson Dado!)
      addRoomWall({
        axis: 'x', pos: -5.8, from: 10.5, to: 27.7, floor: 2,
        wallHex: '#F2E8D8', dadoHex: '#6B1D1D', style: 'velvet', doorAt: 14.2, doorW: 3.4, doorFace: 1,
        winAt: [20.2, 24.6], winW: 2.0, curtainHex: '#7F1D1D', plaque: 'AUDITORIUM', plaqueSub: '২৫০ আসন হল', plaqueBg: '#7F1D1D',
      });
      // 3) West Wing Art, Craft & Music Studio (FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: -27.7, to: -14.2, floor: 2, wallHex: '#F7EEDA', dadoHex: '#9E4B1E', style: 'stripe', winAt: [-21.0], winW: 2.8, curtainHex: '#B45309' });
      addRoomWall({
        axis: 'z', pos: -14.2, from: -1.8, to: 11.7, floor: 2,
        wallHex: '#F7EEDA', dadoHex: '#9E4B1E', style: 'stripe', doorAt: 4.8, doorW: 3.0, doorFace: 1,
        winAt: [0.8, 8.8], winW: 2.1, curtainHex: '#B45309', plaque: 'ART & MUSIC', plaqueSub: 'চারুকলা ও সংগীত', plaqueBg: '#B45309',
      });
      // 4) East Wing Exam Control & Placement Cell (FULLY 4-WALLED including North corridor wall!)
      addRoomWall({ axis: 'x', pos: -1.8, from: 14.2, to: 27.7, floor: 2, wallHex: '#E9EDF2', dadoHex: '#334155', style: 'panel', winAt: [21.0], winW: 2.6, curtainHex: '#334155' });
      addRoomWall({
        axis: 'z', pos: 14.2, from: -1.8, to: 11.7, floor: 2,
        wallHex: '#E9EDF2', dadoHex: '#334155', style: 'panel', doorAt: 4.8, doorW: 2.8, doorFace: -1,
        winAt: [1.0, 8.8], winW: 2.0, curtainHex: '#334155', plaque: 'EXAM CELL', plaqueSub: 'পরীক্ষা নিয়ন্ত্রণ', plaqueBg: '#374151',
      });
      addBox(16.8, 3.18, 0.08, -19.1, yB + 2.72, -14.64, getRoomWallMat('#E6EFF8', '#1D4E89', 'panel'));
      addBox(16.8, 3.18, 0.08, 19.1, yB + 2.72, -14.64, getRoomWallMat('#F2E8D8', '#6B1D1D', 'velvet'));
      addBox(0.08, 3.18, 13.0, -27.64, yB + 2.72, 5.0, getRoomWallMat('#F7EEDA', '#9E4B1E', 'stripe'));
      addBox(0.08, 3.18, 13.0, 27.64, yB + 2.72, 5.0, getRoomWallMat('#E9EDF2', '#334155', 'panel'));
    }

    // Veranda colonnade pillars framing the open Inner Quad!
    [-13.9, 13.9].forEach((px) => {
      [0.5, 5.0, 9.5].forEach((pz) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, H - 0.1, 12), pillarMat);
        col.position.set(px, yB + H / 2, pz);
        col.castShadow = true;
        group.add(col);
        addBox(0.62, 0.22, 0.62, px, yB + 0.11, pz, trimMat);
      });
    });
    [-12, -6, 6, 12].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, H - 0.1, 12), pillarMat);
      col.position.set(px, yB + H / 2, -2.0);
      col.castShadow = true;
      group.add(col);
      addBox(0.62, 0.22, 0.62, px, yB + 0.11, -2.0, trimMat);
    });

    // Red fire extinguisher cylinder beside East Staircase on every floor (NCTE Fire Safety!)
    const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 8), new THREE.MeshStandardMaterial({ color: '#DC2626', roughness: 0.35 }));
    ext.position.set(10.8, yB + 1.15, -14.3);
    group.add(ext);

    // Ceiling LED Tube Lights + Spinning Ceiling Fans across corridors & wings!
    [-19.5, 0, 19.5].forEach((lx) => addLedTube(lx, yB + H - 0.24, -10.5, 3.0));
    [-21.0, 21.0].forEach((wx) => {
      addLedTube(wx, yB + H - 0.24, 2.2, 2.8, Math.PI / 2);
      addLedTube(wx, yB + H - 0.24, 8.2, 2.8, Math.PI / 2);
    });
    addFan(0, yB + H - 0.45, -8.8);
    addFan(-21.0, yB + H - 0.45, 4.5);
    addFan(21.0, yB + H - 0.45, 4.5);
    addFan(-19.0, yB + H - 0.45, -9.2);
    addFan(19.0, yB + H - 0.45, -9.2);

    // Potted palms flanking main corridor entries on every floor
    addPlant(-12.6, yB, -2.8, 0.95);
    addPlant(12.6, yB, -2.8, 0.95);
    addPlant(-14.8, yB, 10.6, 0.88);
    addPlant(14.8, yB, 10.6, 0.88);
  }

  // ===== ROOF SLABS, TERRACOTTA PARAPETS & HERITAGE CENTRAL CLOCK PEDIMENT TOWER =====
  const roofY = gfY + 3 * H;
  addBox(57.4, 0.42, 14.2, 0, roofY, -8.5, trimMat, true);
  addBox(15.2, 0.42, 14.8, -21.0, roofY, 5.0, trimMat, true);
  addBox(15.2, 0.42, 14.8, 21.0, roofY, 5.0, trimMat, true);
  // Roof parapet trim
  addBox(56.8, 0.85, 0.35, 0, roofY + 0.62, -1.65, pillarMat);
  addBox(14.6, 0.85, 0.35, -21.0, roofY + 0.62, 12.15, pillarMat);
  addBox(14.6, 0.85, 0.35, 21.0, roofY + 0.62, 12.15, pillarMat);

  // Grand Central Pediment Clock Tower + College Signboard!
  addBox(14.0, 3.6, 3.2, 0, roofY + 1.85, -3.2, wallMat, true);
  const pediment = new THREE.Mesh(new THREE.ConeGeometry(8.2, 2.2, 4), trimMat);
  pediment.position.set(0, roofY + 4.75, -3.2);
  pediment.rotation.y = Math.PI / 4;
  pediment.scale.set(1.25, 1, 0.35);
  group.add(pediment);
  const clockDial = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), new THREE.MeshBasicMaterial({ color: '#FAF7F0' }));
  clockDial.position.set(0, roofY + 2.25, -1.55);
  const clockRim = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.08, 8, 24), accentGoldMat);
  clockRim.position.set(0, roofY + 2.25, -1.55);
  const handH = addBox(0.08, 0.55, 0.05, 0, roofY + 2.48, -1.5, railMat);
  handH.rotation.z = -0.7;
  const handM = addBox(0.06, 0.78, 0.05, 0.14, roofY + 2.28, -1.49, railMat);
  handM.rotation.z = 1.1;
  group.add(clockDial, clockRim);

  addSign('PURBA MEDINIPUR B.ED. COLLEGE', 'NCTE Recognized · Balughata Road · Chaitanyapur', 0, roofY + 0.9, -1.42, '#172636', '#D9A441', 0, 18.0, 2.2);
  addSign('ADMIN & PRINCIPAL WING', 'অধ্যক্ষ ও অফিস', -21.0, roofY + 1.1, 12.42, '#7C2D12', '#FDE047', 0, 10.5, 1.45);
  addSign('STAFF & HALL WING', 'শিক্ষক কক্ষ ও হল', 21.0, roofY + 1.1, 12.42, '#1E3A5F', '#FDE047', 0, 10.5, 1.45);

  // Overhead water tanks on North Roof
  [-22, 22].forEach((tx) => {
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.0, 14), new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.45 }));
    tk.position.set(tx, roofY + 1.2, -11.5);
    group.add(tk);
  });

  // ===== TWIN FIRE-SAFE STAIRCASES: WEST (-8.3) & EAST (+8.3) =====
  for (let f = 0; f < 2; f++) {
    const yStart = gfY + f * H;
    // West Staircase (climbs North z: -6.2 -> -14.0)
    for (let s = 0; s < 14; s++) {
      const t = s / 13;
      addBox(3.4, 0.28, 0.62, -8.3, yStart + 0.14 + t * (H - 0.14), -6.2 - s * 0.56, stepMat, true);
    }
    // East Staircase (climbs North z: -6.2 -> -14.0)
    for (let s = 0; s < 14; s++) {
      const t = s / 13;
      addBox(3.4, 0.28, 0.62, 8.3, yStart + 0.14 + t * (H - 0.14), -6.2 - s * 0.56, stepMat, true);
    }
    addSign(`STAIRS ↑ ${f + 1}F`, 'পশ্চিম সিঁড়ি', -8.3, yStart + 3.2, -5.2, '#1E3A5F', '#FDE047', 0, 3.0, 0.72);
    addSign(`STAIRS ↑ ${f + 1}F`, 'পূর্ব সিঁড়ি', 8.3, yStart + 3.2, -5.2, '#1E3A5F', '#FDE047', 0, 3.0, 0.72);
  }

  // ===== GROUND FLOOR (GF) FULLY FURNISHED & WALL-DECORATED NCTE ROOMS =====
  // 1) Reception & Foyer (Center)
  addBox(4.8, 1.05, 1.15, 0, gfY + 0.52, -10.5, darkWoodMat, true);
  addBox(0.65, 0.42, 0.06, -1.2, gfY + 1.26, -10.45, screenGlowMat);
  addBox(0.65, 0.42, 0.06, 1.2, gfY + 1.26, -10.45, screenGlowMat);
  addBox(1.8, 0.5, 0.72, -3.4, gfY + 0.25, -7.2, chairMat); // visitor sofa
  addBox(1.8, 0.5, 0.72, 3.4, gfY + 0.25, -7.2, chairMat);
  addWallArt('noticeboard', -3.6, gfY + 2.25, -14.58, 2.2, 1.35);
  addWallArt('portrait_tagore', 0, gfY + 2.45, -14.58, 1.25, 1.0);
  addWallArt('quote', 3.6, gfY + 2.25, -14.58, 2.2, 1.35);
  addWallArt('clock', 0, gfY + 3.55, -14.58, 0.7, 0.7);
  addPlant(-2.9, gfY, -10.5, 0.85);
  addPlant(2.9, gfY, -10.5, 0.85);
  addSign('RECEPTION & FOYER', 'স্বাগতম · প্রবেশ লবি', 0, gfY + 3.72, -14.55, '#0F766E', '#CCFBF1', 0, 4.0, 0.78);

  // 2) Sick & Medical Room (NW corner) — 2 beds, privacy screen, red-cross cabinet & chart
  addBox(9.2, 0.04, 8.8, -22.8, gfY + 0.02, -10.2, labFloorMat);
  [-25.4, -22.4].forEach((bx) => {
    addBox(1.35, 0.48, 2.4, bx, gfY + 0.24, -12.4, new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.85 }));
    addBox(1.35, 0.16, 0.55, bx, gfY + 0.54, -13.2, new THREE.MeshStandardMaterial({ color: '#93C5FD' }));
    addBox(1.35, 0.08, 1.2, bx, gfY + 0.5, -11.9, new THREE.MeshStandardMaterial({ color: '#BAE6FD' }));
  });
  addBox(0.08, 1.85, 1.8, -23.9, gfY + 0.92, -12.4, curtainBlueMat); // privacy screen
  addBox(1.1, 1.3, 0.42, -19.4, gfY + 1.55, -14.42, new THREE.MeshStandardMaterial({ color: '#DC2626' }));
  addBox(0.14, 0.62, 0.05, -19.4, gfY + 1.55, -14.19, pillarMat);
  addBox(0.62, 0.14, 0.05, -19.4, gfY + 1.55, -14.19, pillarMat);
  addWallArt('india_map', -24.2, gfY + 2.25, -14.58, 1.85, 1.2);
  addSign('SICK / MEDICAL ROOM', 'চিকিৎসা কক্ষ', -22.8, gfY + 3.45, -14.55, '#065F46', '#A7F3D0', 0, 4.2, 0.85);

  // 3) PWD & Common Washrooms (NW mid) — tiled wall, sink vanity, mirror & stalls
  addBox(7.2, 0.04, 8.8, -14.2, gfY + 0.02, -10.2, labFloorMat);
  addBox(3.4, 0.82, 0.72, -14.2, gfY + 0.41, -14.2, pillarMat); // vanity counter
  addBox(3.0, 1.05, 0.05, -14.2, gfY + 1.72, -14.56, new THREE.MeshStandardMaterial({ color: '#E0F2FE', roughness: 0.08, metalness: 0.85 })); // mirror!
  [-15.2, -13.2].forEach((sx) => addBox(0.62, 0.14, 0.48, sx, gfY + 0.85, -14.2, new THREE.MeshStandardMaterial({ color: '#FFFFFF' })));
  addBox(0.14, 2.2, 2.2, -16.8, gfY + 1.1, -12.6, new THREE.MeshStandardMaterial({ color: '#0284C7' }));
  addBox(0.14, 2.2, 2.2, -11.6, gfY + 1.1, -12.6, new THREE.MeshStandardMaterial({ color: '#0284C7' }));
  addSign('WASHROOM · PWD/M/F', 'শৌচাগার', -14.2, gfY + 3.45, -14.55, '#0369A1', '#BAE6FD', 0, 4.2, 0.85);

  // 4) Principal's Office (West Wing GF North) — plush rug, carved desk, PC, portraits, trophy shelf!
  addBox(13.0, 0.04, 7.0, -21.0, gfY + 0.02, 1.8, staffFloorMat);
  addBox(4.8, 0.03, 3.4, -21.2, gfY + 0.045, 1.9, rugMat);
  addBox(3.5, 0.84, 1.45, -21.2, gfY + 0.42, 1.8, darkWoodMat, true);
  addBox(0.68, 0.42, 0.06, -22.0, gfY + 1.08, 1.55, screenGlowMat);
  addBox(0.95, 1.25, 0.82, -21.2, gfY + 0.62, 0.3, new THREE.MeshStandardMaterial({ color: '#1F2937' })); // leather chair
  addBox(0.66, 0.72, 0.66, -22.2, gfY + 0.36, 3.2, chairMat);
  addBox(0.66, 0.72, 0.66, -20.2, gfY + 0.36, 3.2, chairMat);
  addBox(3.0, 2.5, 0.56, -26.8, gfY + 1.25, 1.8, darkWoodMat); // bookshelf / trophies
  [-0.8, 0, 0.8].forEach((tz) => addBox(0.28, 0.38, 0.28, -26.6, gfY + 2.05, 1.8 + tz, accentGoldMat));
  addWallArt('portrait_tagore', -27.55, gfY + 2.35, 3.4, 1.4, 1.05, Math.PI / 2);
  addWallArt('portrait_vidyasagar', -27.55, gfY + 2.35, 0.1, 1.4, 1.05, Math.PI / 2);
  addExtraArt('diploma', -24.5, gfY + 2.35, 5.2, 1.75, 1.15, Math.PI);
  addWallArt('clock', -21.2, gfY + 2.8, 5.2, 0.75, 0.75, Math.PI);
  addSconce(-27.52, gfY + 2.65, 1.8, Math.PI / 2);
  addAcUnit(-17.2, gfY + 3.45, 5.15, Math.PI);
  addPlant(-18.2, gfY, 0.2, 0.9);
  addSign("PRINCIPAL'S OFFICE", 'ড. গৌতম দাস', -21.2, gfY + 3.45, 5.18, '#7C2D12', '#FDE047', Math.PI, 4.2, 0.85);

  // 5) Admin & IQAC Office (West Wing GF South) — scholarship noticeboard, dual PC counter, filing cabinets
  addBox(13.0, 0.04, 6.2, -21.0, gfY + 0.02, 8.6, staffFloorMat);
  addBox(4.2, 0.82, 1.05, -21.2, gfY + 0.41, 8.2, woodMat, true);
  addBox(0.68, 0.42, 0.06, -22.2, gfY + 1.04, 8.0, screenGlowMat);
  addBox(0.68, 0.42, 0.06, -20.2, gfY + 1.04, 8.0, screenGlowMat);
  addBox(1.2, 2.0, 0.6, -26.6, gfY + 1.0, 7.6, steelMat);
  addBox(1.2, 2.0, 0.6, -26.6, gfY + 1.0, 9.2, steelMat);
  addWallArt('noticeboard', -27.55, gfY + 2.25, 8.4, 2.0, 1.25, Math.PI / 2);
  addWallArt('timetable', -21.2, gfY + 2.2, 5.62, 2.1, 1.25, 0);
  addExtraArt('diploma', -24.4, gfY + 2.2, 5.62, 1.7, 1.1, 0);
  addSconce(-17.8, gfY + 2.65, 5.62, 0);
  addSign('ADMIN & IQAC OFFICE', 'স্কলারশিপ · Oasis/Aikyashree', -21.0, gfY + 3.45, 11.55, '#9A3412', '#FEF3C7', Math.PI, 4.4, 0.86);

  // 6) Classroom 101 (GF North-East) — Chalkboard with Bengali lesson, 6 desks, teacher podium, wall charts!
  addChalkboard('B.Ed. কোর্স ১.১.১ · শিশু ও বিকাশ', ['• শারীরিক ও মানসিক বিকাশের স্তর', '• পিয়াজে ও ভাইগটস্কির তত্ত্ব', '• শ্রেণিকক্ষে শিখন পরিবেশ'], 19.0, gfY + 2.15, -14.52, 0, 5.0, 1.9);
  addBox(1.2, 0.92, 0.72, 14.8, gfY + 0.46, -12.6, darkWoodMat); // teacher podium
  [16.2, 21.8].forEach((dx) => {
    [-10.4, -8.3, -6.2].forEach((dz) => addStudentDesk(dx, gfY, dz));
  });
  addWallArt('india_map', 25.0, gfY + 2.2, -14.54, 1.85, 1.2);
  addWallArt('quote', 13.0, gfY + 2.2, -14.54, 1.85, 1.2);
  addWallArt('timetable', 27.52, gfY + 2.25, -10.2, 2.1, 1.3, -Math.PI / 2);
  addWallArt('clock', 19.0, gfY + 3.55, -14.54, 0.65, 0.65);
  addSconce(12.2, gfY + 2.75, -14.52, 0);
  addSconce(26.2, gfY + 2.75, -14.52, 0);
  addSign('ROOM 101 · PEDAGOGY', 'নিচতলা শ্রেণিকক্ষ', 19.0, gfY + 3.45, -14.55, '#1E40AF', '#BFDBFE', 0, 4.2, 0.8);

  // 7) Grand Faculty Staff Room (East Wing GF) — long conference table, 8 chairs, locker rack, tea corner, noticeboard!
  addBox(13.0, 0.04, 13.0, 21.0, gfY + 0.02, 5.0, staffFloorMat);
  addBox(7.2, 0.03, 4.6, 21.0, gfY + 0.045, 5.0, rugMat);
  addBox(6.8, 0.82, 2.8, 21.0, gfY + 0.41, 5.0, darkWoodMat, true);
  // Notebooks & tea cups on faculty table
  [18.8, 20.4, 22.0, 23.4].forEach((fx) => {
    addBox(0.45, 0.05, 0.34, fx, gfY + 0.85, 4.6, new THREE.MeshStandardMaterial({ color: fx % 2 === 0 ? '#1E40AF' : '#991B1B' }));
    addBox(0.12, 0.14, 0.12, fx + 0.34, gfY + 0.89, 5.2, pillarMat);
  });
  [18.2, 20.0, 21.8, 23.6].forEach((cx) => {
    addBox(0.62, 0.68, 0.62, cx, gfY + 0.34, 3.0, chairMat);
    addBox(0.62, 0.68, 0.62, cx, gfY + 0.34, 7.0, chairMat);
  });
  // Faculty wooden locker/cubby rack + wall art + AC + sconces
  addBox(0.62, 2.3, 4.8, 27.1, gfY + 1.15, 5.0, darkWoodMat);
  addBox(0.7, 1.25, 0.7, 26.8, gfY + 0.62, 0.8, new THREE.MeshStandardMaterial({ color: '#0284C7' })); // water cooler
  addWallArt('noticeboard', 27.55, gfY + 2.35, 1.2, 2.2, 1.35, -Math.PI / 2);
  addWallArt('timetable', 27.55, gfY + 2.35, 8.8, 2.2, 1.35, -Math.PI / 2);
  addWallArt('portrait_vidyasagar', 21.0, gfY + 2.25, 11.55, 1.5, 1.1, Math.PI);
  addExtraArt('floral_art', 17.6, gfY + 2.25, 11.55, 1.5, 1.05, Math.PI);
  addExtraArt('diploma', 24.4, gfY + 2.25, 11.55, 1.5, 1.05, Math.PI);
  addAcUnit(24.6, gfY + 3.45, -1.52, 0);
  addSconce(27.52, gfY + 2.75, 5.0, -Math.PI / 2);
  addSconce(17.5, gfY + 2.75, -1.55, 0);
  addSign('STAFF ROOM', 'শিক্ষক কক্ষ · সব শিক্ষক', 21.0, gfY + 3.45, -1.2, '#B45309', '#FDE047', 0, 5.0, 0.95);

  // ===== 1ST FLOOR (1F) FULLY FURNISHED & WALL-DECORATED NCTE LIBRARY & LABS =====
  const y1 = gfY + H;
  // 1) Central Library & Reading Room (West Wing 1F)
  addBox(13.0, 0.04, 13.0, -21.0, y1 + 0.02, 5.0, staffFloorMat);
  const bookColors = ['#991B1B', '#1E40AF', '#0F766E', '#B45309', '#6D28D9'];
  for (let s = 0; s < 4; s++) {
    addBox(3.4, 2.6, 0.52, -25.0, y1 + 1.3, 0.2 + s * 3.0, darkWoodMat);
    for (let row = 0; row < 3; row++) {
      for (let b = 0; b < 5; b++) {
        addBox(0.56, 0.42, 0.58, -26.2 + b * 0.62, y1 + 0.72 + row * 0.76, 0.2 + s * 3.0, new THREE.MeshStandardMaterial({ color: bookColors[(s + b + row) % bookColors.length] }));
      }
    }
  }
  addBox(4.4, 0.78, 1.45, -18.2, y1 + 0.39, 3.8, woodMat, true);
  addBox(4.4, 0.78, 1.45, -18.2, y1 + 0.39, 7.6, woodMat, true);
  [-19.5, -18.2, -16.9].forEach((lx) => {
    addBox(0.45, 0.45, 0.45, lx, y1 + 0.22, 2.8, chairMat);
    addBox(0.45, 0.45, 0.45, lx, y1 + 0.22, 8.6, chairMat);
  });
  addWallArt('quote', -21.0, y1 + 2.35, 11.55, 2.3, 1.35, Math.PI);
  addExtraArt('library_rules', -17.6, y1 + 2.35, 11.55, 1.85, 1.2, Math.PI);
  addWallArt('portrait_tagore', -27.55, y1 + 2.35, 5.0, 1.4, 1.05, Math.PI / 2);
  addSconce(-27.52, y1 + 2.8, 2.0, Math.PI / 2);
  addSconce(-27.52, y1 + 2.8, 8.0, Math.PI / 2);
  addAcUnit(-17.4, y1 + 3.45, -1.52, 0);
  addSign('CENTRAL LIBRARY', 'কেন্দ্রীয় গ্রন্থাগার', -21.0, y1 + 3.45, -1.2, '#0F766E', '#99F6E4', 0, 5.0, 0.95);

  // 2) ICT Resource Centre (North-West 1F) — 8 computer workstations + projector screen + AC!
  addBox(16.8, 0.04, 12.2, -19.2, y1 + 0.02, -8.5, labFloorMat);
  for (let c = 0; c < 4; c++) {
    addWorkstation(-24.8 + c * 3.0, y1, -11.9);
    addWorkstation(-24.8 + c * 3.0, y1, -8.2);
  }
  addWallArt('smart_screen', -19.2, y1 + 2.35, -14.54, 3.8, 1.85);
  addWallArt('clock', -12.6, y1 + 3.25, -14.54, 0.65, 0.65);
  addAcUnit(-25.4, y1 + 3.45, -14.48, 0);
  addSconce(-27.52, y1 + 2.7, -9.8, Math.PI / 2);
  addSign('ICT COMPUTER LAB', 'কম্পিউটার ও ডিজিটাল ল্যাব', -19.2, y1 + 3.65, -14.55, '#0369A1', '#BAE6FD', 0, 4.4, 0.8);

  // 3) Psychology Resource Lab (North-Center 1F)
  addBox(3.4, 0.78, 1.3, 0, y1 + 0.39, -10.8, woodMat, true);
  [-1.1, 1.1].forEach((cx) => {
    addBox(0.54, 0.6, 0.54, cx, y1 + 0.3, -9.6, chairMat);
    addBox(0.54, 0.6, 0.54, cx, y1 + 0.3, -12.0, chairMat);
  });
  addBox(2.2, 2.1, 0.52, -3.6, y1 + 1.05, -14.3, steelMat);
  addWallArt('quote', 0, y1 + 2.25, -14.54, 2.4, 1.35);
  addWallArt('timetable', 3.4, y1 + 2.25, -14.54, 2.2, 1.3);
  addExtraArt('floral_art', -5.78, y1 + 2.25, -10.5, 1.65, 1.1, Math.PI / 2);
  addSconce(5.78, y1 + 2.65, -10.5, -Math.PI / 2);
  addSign('PSYCHOLOGY LAB', 'মনোবিজ্ঞান ও গাইডেন্স', 0, y1 + 3.55, -14.55, '#6D28D9', '#DDD6FE', 0, 4.2, 0.8);

  // 4) Science & Math Curriculum Lab (North-East 1F) — dark slab benches, flasks, Periodic Table & safety chart!
  addBox(16.8, 0.04, 12.2, 19.2, y1 + 0.02, -8.5, labFloorMat);
  addBox(5.6, 0.92, 1.25, 19.0, y1 + 0.46, -11.8, new THREE.MeshStandardMaterial({ color: '#1F2937', roughness: 0.32 }));
  addBox(5.6, 0.92, 1.25, 19.0, y1 + 0.46, -8.2, new THREE.MeshStandardMaterial({ color: '#1F2937', roughness: 0.32 }));
  const flaskCols = ['#38BDF8', '#4ADE80', '#F472B6', '#FACC15'];
  [17.2, 18.4, 19.6, 20.8].forEach((fx, i) => {
    const flask = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.58, 8), new THREE.MeshStandardMaterial({ color: flaskCols[i], emissive: flaskCols[i], emissiveIntensity: 0.25 }));
    flask.position.set(fx, y1 + 1.22, -11.8);
    group.add(flask);
  });
  addWallArt('science_chart', 19.0, y1 + 2.25, -14.54, 3.6, 1.85);
  addWallArt('india_map', 24.4, y1 + 2.2, -14.54, 2.0, 1.3);
  addExtraArt('lab_safety', 13.8, y1 + 2.25, -14.54, 2.1, 1.3);
  addSconce(27.52, y1 + 2.7, -9.8, -Math.PI / 2);
  addSign('SCIENCE & MATH LAB', 'কারিকুলাম ও মডেল ল্যাব', 19.0, y1 + 3.65, -14.55, '#15803D', '#BBF7D0', 0, 4.4, 0.8);

  // 5) Boys' & Girls' Common Rooms (East Wing 1F) — separated cleanly by z=5.2 wall! ZERO overlap!
  addBox(13.0, 0.04, 6.6, 21.0, y1 + 0.02, 1.7, staffFloorMat); // Girls' room floor
  addBox(13.0, 0.04, 6.2, 21.0, y1 + 0.02, 8.4, staffFloorMat); // Boys' room floor
  // Girls' Common Room: rose sofa, round tea table & chairs, floral art
  addBox(3.4, 0.58, 1.15, 22.8, y1 + 0.29, 2.6, new THREE.MeshStandardMaterial({ color: '#9D174D' }));
  addBox(1.4, 0.68, 1.4, 18.4, y1 + 0.34, 2.2, woodMat); // clean tea table inside Girls' room!
  addBox(0.5, 0.45, 0.5, 17.2, y1 + 0.22, 2.2, new THREE.MeshStandardMaterial({ color: '#BE185D' }));
  addBox(0.5, 0.45, 0.5, 19.6, y1 + 0.22, 2.2, new THREE.MeshStandardMaterial({ color: '#BE185D' }));
  addExtraArt('floral_art', 27.55, y1 + 2.3, 2.2, 1.85, 1.2, -Math.PI / 2);
  addWallArt('painting', 24.4, y1 + 2.3, -1.55, 1.8, 1.15, 0);
  // Boys' Common Room: navy sofa, Carrom board centered cleanly at z=8.4, painting & noticeboard!
  addBox(3.4, 0.58, 1.15, 22.8, y1 + 0.29, 8.2, new THREE.MeshStandardMaterial({ color: '#1E40AF' }));
  addBox(1.8, 0.72, 1.8, 18.4, y1 + 0.36, 8.4, woodMat); // Carrom board table cleanly inside Boys' room!
  addBox(1.4, 0.06, 1.4, 18.4, y1 + 0.74, 8.4, new THREE.MeshStandardMaterial({ color: '#FEF3C7' }));
  addWallArt('painting', 27.55, y1 + 2.3, 8.2, 2.0, 1.3, -Math.PI / 2);
  addWallArt('noticeboard', 21.0, y1 + 2.25, 11.55, 2.2, 1.35, Math.PI);
  addSconce(27.52, y1 + 2.65, 5.0, -Math.PI / 2);
  addSign('COMMON ROOMS (B/G)', 'ছাত্র ও ছাত্রী বিশ্রাম কক্ষ', 21.0, y1 + 3.45, -1.2, '#BE185D', '#FBCFE8', 0, 5.0, 0.95);

  // ===== 2ND FLOOR (2F) GRAND MULTIPURPOSE HALL, MICRO-TEACHING, ART & MUSIC, EXAM CELL =====
  const y2 = gfY + 2 * H;
  // 1) Grand Multipurpose Auditorium Stage with Velvet Curtains, Lectern & 9 Audience Benches!
  addBox(13.0, 0.55, 3.6, 18.0, y2 + 0.28, -12.7, darkWoodMat);
  addBox(12.8, 3.3, 0.22, 18.0, y2 + 2.15, -14.42, new THREE.MeshStandardMaterial({ color: '#7F1D1D', roughness: 0.85 }));
  addBox(1.3, 3.3, 0.38, 12.2, y2 + 2.15, -13.9, new THREE.MeshStandardMaterial({ color: '#991B1B' }));
  addBox(1.3, 3.3, 0.38, 23.8, y2 + 2.15, -13.9, new THREE.MeshStandardMaterial({ color: '#991B1B' }));
  addBox(0.95, 1.15, 0.7, 18.0, y2 + 1.12, -11.8, woodMat); // podium lectern!
  [14.2, 18.0, 21.8].forEach((ax) => {
    [-8.6, -6.9, -5.2].forEach((az) => addBox(2.9, 0.62, 0.62, ax, y2 + 0.31, az, new THREE.MeshStandardMaterial({ color: '#7F1D1D' })));
  });
  addAcUnit(25.2, y2 + 3.45, -14.42, 0);
  addSconce(11.8, y2 + 2.75, -14.42, 0);
  addSconce(24.6, y2 + 2.75, -14.42, 0);
  addSign('MULTIPURPOSE HALL · 250 SEATS', 'সাংস্কৃতিক অনুষ্ঠান ও অডিটোরিয়াম', 18.0, y2 + 3.6, -14.1, '#7F1D1D', '#FDE047', 0, 6.4, 1.0);

  // 2) Micro-Teaching Seminar Room (North-West 2F)
  addWallArt('smart_screen', -19.2, y2 + 2.25, -14.54, 4.2, 2.0);
  [-22.2, -16.2].forEach((dx) => {
    addStudentDesk(dx, y2, -9.8);
    addStudentDesk(dx, y2, -7.2);
  });
  addWallArt('clock', -13.2, y2 + 3.2, -14.54, 0.68, 0.68);
  addExtraArt('diploma', -25.2, y2 + 2.25, -14.54, 1.7, 1.1);
  addAcUnit(-14.6, y2 + 3.45, -14.48, 0);
  addSign('MICRO-TEACHING STUDIO', 'মাইক্রো-টিচিং ও সেমিনার', -19.2, y2 + 3.65, -14.55, '#1D4ED8', '#DBEAFE', 0, 4.4, 0.8);

  // 3) Art, Craft & Music Studio (West Wing 2F) — easels, paintings, harmonium & tabla on rug!
  addBox(13.0, 0.04, 13.0, -21.0, y2 + 0.02, 5.0, staffFloorMat);
  addBox(4.4, 0.03, 3.2, -18.5, y2 + 0.045, 5.5, rugMat);
  addBox(1.4, 0.65, 0.72, -18.5, y2 + 0.33, 5.5, new THREE.MeshStandardMaterial({ color: '#92400E' })); // Harmonium
  addBox(0.36, 0.38, 0.36, -17.3, y2 + 0.2, 5.5, pillarMat); // Tabla
  [1.2, 4.2, 7.2].forEach((ez) => {
    addBox(1.1, 1.65, 0.08, -24.4, y2 + 1.25, ez, woodMat);
    addBox(0.92, 1.05, 0.1, -24.35, y2 + 1.38, ez, new THREE.MeshStandardMaterial({ color: '#FEF08A' }));
  });
  addWallArt('painting', -27.55, y2 + 2.35, 2.2, 2.2, 1.35, Math.PI / 2);
  addExtraArt('floral_art', -27.55, y2 + 2.35, 7.6, 2.2, 1.35, Math.PI / 2);
  addWallArt('painting', -21.0, y2 + 2.3, 11.55, 2.2, 1.35, Math.PI);
  addSconce(-27.52, y2 + 2.75, 5.0, Math.PI / 2);
  addSign('ART & MUSIC STUDIO', 'চারুকলা ও সংগীত', -21.0, y2 + 3.45, -1.2, '#B45309', '#FDE68A', 0, 5.0, 0.95);

  // 4) Exam Control & Placement Cell (East Wing 2F) — steel almirahs, controller desk, charts!
  addBox(13.0, 0.04, 13.0, 21.0, y2 + 0.02, 5.0, staffFloorMat);
  addBox(3.6, 0.84, 1.35, 20.8, y2 + 0.42, 4.8, darkWoodMat, true);
  addBox(0.68, 0.42, 0.06, 20.0, y2 + 1.06, 4.5, screenGlowMat);
  addBox(1.4, 2.4, 0.65, 26.8, y2 + 1.2, 2.6, steelMat);
  addBox(1.4, 2.4, 0.65, 26.8, y2 + 1.2, 4.8, steelMat);
  addBox(1.4, 2.4, 0.65, 26.8, y2 + 1.2, 7.0, steelMat);
  addWallArt('noticeboard', 21.0, y2 + 2.3, 11.55, 2.3, 1.4, Math.PI);
  addExtraArt('diploma', 24.4, y2 + 2.3, 11.55, 1.7, 1.15, Math.PI);
  addWallArt('timetable', 27.55, y2 + 2.3, 9.2, 2.0, 1.3, -Math.PI / 2);
  addAcUnit(24.6, y2 + 3.45, -1.52, 0);
  addSconce(17.5, y2 + 2.75, -1.55, 0);
  addSign('EXAM & PLACEMENT CELL', 'পরীক্ষা নিয়ন্ত্রণ কক্ষ', 21.0, y2 + 3.45, -1.2, '#374151', '#E2E8F0', 0, 5.2, 0.95);

  return { group, windowMats, ceilingFans, roomColliders };
}

/**
 * Realistic Indian College Campus Perimeter Compound Wall (cream masonry + terracotta cap + iron grills).
 * Encloses x: -60..+60, z: -36..+28.4 with wide Grand Gate driveway opening at x: -6.2..+6.2, z: 28.4.
 */
export function buildCompoundWall(): THREE.Group {
  const group = new THREE.Group();
  const masonryMat = new THREE.MeshStandardMaterial({ color: '#E3D7C1', roughness: 0.86 });
  const capMat = new THREE.MeshStandardMaterial({ color: '#7A2E19', roughness: 0.72 });
  const grillMat = new THREE.MeshStandardMaterial({ color: '#1F2937', roughness: 0.36, metalness: 0.82 });

  const buildRun = (x1: number, z1: number, x2: number, z2: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const seg = new THREE.Group();
    seg.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
    seg.rotation.y = Math.atan2(dx, dz) + Math.PI / 2;

    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 1.25, 0.42), masonryMat);
    base.position.y = 0.625;
    base.castShadow = true;
    base.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.14, 0.54), capMat);
    cap.position.y = 1.32;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), grillMat);
    topRail.position.y = 2.08;
    seg.add(base, cap, topRail);

    // Repeating masonry piers & vertical grill bars
    const piers = Math.max(2, Math.round(len / 12));
    for (let i = 0; i <= piers; i++) {
      const px = -len / 2 + (i / piers) * len;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.35, 0.68), masonryMat);
      pier.position.set(px, 1.175, 0);
      pier.castShadow = true;
      const pierCap = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.18, 0.84), capMat);
      pierCap.position.set(px, 2.44, 0);
      seg.add(pier, pierCap);
    }
    const barStep = 1.1;
    for (let bx = -len / 2 + 0.8; bx < len / 2 - 0.6; bx += barStep) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.72, 0.05), grillMat);
      bar.position.set(bx, 1.72, 0);
      seg.add(bar);
    }
    group.add(seg);
  };

  buildRun(-60, -36, 60, -36);   // North boundary
  buildRun(-60, -36, -60, 28.4); // West boundary
  buildRun(60, -36, 60, 28.4);   // East boundary
  buildRun(-60, 28.4, -6.4, 28.4); // South-West front wall (stops at Gate!)
  buildRun(6.4, 28.4, 60, 28.4);   // South-East front wall (stops at Gate!)
  return group;
}

/**
 * Grand Ornamental Courtyard Water Fountain (centerpiece of the massive campus!)
 */
export function buildCampusFountain(): THREE.Group {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#D6D0C4', roughness: 0.55, metalness: 0.08 });
  const waterMat = new THREE.MeshStandardMaterial({ color: '#0EA5E9', roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.88 });
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.72, 24), stoneMat);
  basin.position.y = 0.36;
  basin.receiveShadow = true;
  const water = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.7, 0.16, 24), waterMat);
  water.position.y = 0.68;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.75, 1.9, 14), stoneMat);
  stem.position.y = 1.45;
  const tier = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 0.8, 0.45, 16), stoneMat);
  tier.position.y = 2.4;
  const plume = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 12), new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.8 }));
  plume.position.y = 3.0;
  group.add(basin, water, stem, tier, plume);
  return group;
}

/**
 * Outdoor Campus Sports & Playground Court (Badminton / Volleyball from pmbedcollege.com!)
 */
export function buildSportsCourt(): THREE.Group {
  const group = new THREE.Group();
  const turf = new THREE.Mesh(
    new THREE.BoxGeometry(20, 0.1, 14),
    new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.9 })
  );
  turf.position.y = 0.05;
  turf.receiveShadow = true;
  const lineMat = new THREE.MeshBasicMaterial({ color: '#F8FAFC' });
  const addLine = (w: number, d: number, x: number, z: number) => {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lineMat);
    l.rotation.x = -Math.PI / 2;
    l.position.set(x, 0.115, z);
    group.add(l);
  };
  addLine(18, 0.18, 0, -6);
  addLine(18, 0.18, 0, 6);
  addLine(0.18, 12, -9, 0);
  addLine(0.18, 12, 9, 0);
  addLine(0.18, 12, 0, 0);

  const poleMat = new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.78, roughness: 0.3 });
  [-6.4, 6.4].forEach((pz) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5, 8), poleMat);
    p.position.set(0, 1.25, pz);
    group.add(p);
  });
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(12.8, 0.95),
    new THREE.MeshBasicMaterial({ color: '#E2E8F0', transparent: true, opacity: 0.52, side: THREE.DoubleSide })
  );
  net.rotation.y = Math.PI / 2;
  net.position.set(0, 2.0, 0);
  group.add(turf, net);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 1.3),
    new THREE.MeshBasicMaterial({ map: createSignTexture('SPORTS COURT', 'খেলার মাঠ ও ফিটনেস', '#14532D', '#FDE047'), side: THREE.DoubleSide })
  );
  sign.position.set(0, 3.0, -7.2);
  group.add(sign);
  return group;
}

/**
 * Covered Student Two-Wheeler & E-Scooter Parking Shed!
 */
export function buildParkingShed(): THREE.Group {
  const group = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.72, roughness: 0.38 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#0F766E', roughness: 0.55, metalness: 0.25 });
  const pad = new THREE.Mesh(new THREE.BoxGeometry(12, 0.1, 6.2), new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.88 }));
  pad.position.y = 0.05;
  pad.receiveShadow = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.18, 6.6), roofMat);
  roof.position.y = 3.15;
  roof.rotation.x = 0.08;
  roof.castShadow = true;
  group.add(pad, roof);
  [[-5.6, -2.7], [5.6, -2.7], [-5.6, 2.7], [5.6, 2.7]].forEach(([x, z]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.1, 8), metalMat);
    post.position.set(x, 1.55, z);
    group.add(post);
  });
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 0.95),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PARKING · E-SCOOTER', 'সাইকেল ও স্কুটার শেড', '#0F766E', '#FEF08A'), side: THREE.DoubleSide })
  );
  sign.position.set(0, 3.85, 3.2);
  group.add(sign);
  return group;
}

/**
 * Concrete & Teak Campus Courtyard Bench!
 */
export function buildGardenBench(): THREE.Group {
  const group = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#854D27', roughness: 0.7 });
  const stone = new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.82 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.65), wood);
  seat.position.y = 0.55;
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 0.1), wood);
  back.position.set(0, 0.92, -0.28);
  [-0.95, 0.95].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.55), stone);
    leg.position.set(lx, 0.27, 0);
    group.add(leg);
  });
  group.add(seat, back);
  return group;
}

/**
 * Grand Iron College Entrance Gate Arch right off Balughata Road!
 */
export function buildCampusGateArch(): THREE.Group {
  const group = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#DDD2BE', roughness: 0.78 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.78, roughness: 0.32 });
  [-7.2, 7.2].forEach((px) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, 6.2, 1.6), pillarMat);
    p.position.set(px, 3.1, 0);
    p.castShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.42, 2.0), new THREE.MeshStandardMaterial({ color: '#6E3219', roughness: 0.7 }));
    cap.position.set(px, 6.35, 0);
    group.add(p, cap);
  });
  const arch = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.45, 0.5), ironMat);
  arch.position.set(0, 6.1, 0);
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(13.0, 1.75),
    new THREE.MeshBasicMaterial({
      map: createSignTexture('PURBA MEDINIPUR B.ED. COLLEGE', 'ESTD · BALUGHATA ROAD · CHAITANYAPUR', '#172636', '#D9A441'),
      side: THREE.DoubleSide,
    })
  );
  banner.position.set(0, 7.1, 0);
  group.add(arch, banner);
  return group;
}

/**
 * Sacred Maa Saraswati Statue on a marble lotus pedestal inside the college campus!
 */
export function buildSaraswatiStatue(): THREE.Group {
  const group = new THREE.Group();
  const marbleMat = new THREE.MeshStandardMaterial({ color: '#FAF7F0', roughness: 0.32, metalness: 0.08 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#D9A441', roughness: 0.24, metalness: 0.85 });
  const lotusMat = new THREE.MeshStandardMaterial({ color: '#F472B6', roughness: 0.48 });

  // Two-tier marble mandap plinth
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.1, 0.45, 8), marbleMat);
  base1.position.y = 0.22;
  base1.receiveShadow = true;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.15, 0.75, 8), marbleMat);
  base2.position.y = 0.82;
  base2.castShadow = true;
  group.add(base1, base2);

  // Lotus petals ring
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 6), lotusMat);
    petal.position.set(Math.cos(a) * 1.15, 1.38, Math.sin(a) * 1.15);
    petal.rotation.z = -Math.cos(a) * 0.65;
    petal.rotation.x = Math.sin(a) * 0.65;
    group.add(petal);
  }

  // Seated Maa Saraswati silhouette in white & gold saree
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.9, 1.5, 16), marbleMat);
  robe.position.y = 2.05;
  robe.castShadow = true;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.85, 12), marbleMat);
  torso.position.y = 2.9;
  const goldBorder = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 8, 20), goldMat);
  goldBorder.position.set(0, 2.85, 0);
  goldBorder.rotation.x = Math.PI / 2.2;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), marbleMat);
  head.position.y = 3.65;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 8), goldMat);
  crown.position.y = 4.08;
  // Golden Aura Halo behind head
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.06, 8, 28), goldMat);
  halo.position.set(0, 3.72, -0.25);
  // Diagonal Veena held gently
  const veena = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.9, 8), new THREE.MeshStandardMaterial({ color: '#92400E', roughness: 0.45 }));
  veena.position.set(0, 2.82, 0.36);
  veena.rotation.z = 0.82;
  group.add(robe, torso, goldBorder, head, crown, halo, veena);

  // Brass Pradip diya lamp glow in front
  const diya = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), new THREE.MeshBasicMaterial({ color: '#FDE047' }));
  diya.position.set(0, 1.35, 1.8);
  group.add(diya);

  // Small white Swan (Hamsa) symbol beside pedestal
  const swan = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), marbleMat);
  swan.scale.set(1, 0.85, 1.4);
  swan.position.set(1.5, 1.4, 0.7);
  group.add(swan);

  // Elegant signboard plaque
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 1.0),
    new THREE.MeshBasicMaterial({ map: createSignTexture('MAA SARASWATI', 'বিদ্যা ও জ্ঞানের দেবী · প্রণাম', '#7C2D12', '#FDE047') })
  );
  plaque.position.set(0, 0.9, 2.95);
  group.add(plaque);

  return group;
}

/**
 * Security Guard Booth right at the College Main Entrance Gate!
 */
export function buildSecurityBooth(): THREE.Group {
  const group = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.75 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#1E3A5F', roughness: 0.65 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 2.4), wallMat);
  box.position.y = 1.4;
  box.castShadow = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 3.0), roofMat);
  roof.position.y = 2.9;
  const win = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.95, 0.14),
    new THREE.MeshStandardMaterial({ color: '#BAE6FD', roughness: 0.15, metalness: 0.65 })
  );
  win.position.set(0, 1.75, 1.2);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 0.75),
    new THREE.MeshBasicMaterial({ map: createSignTexture('SECURITY GATE', 'ড্রেস ও আইডি চেক', '#1E3A5F', '#FACC15') })
  );
  sign.position.set(0, 3.45, 1.2);
  group.add(box, roof, win, sign);
  return group;
}

/**
 * Realistic Moving Vehicles on Balughata Road (Car, Bus & Flashing POLICE Patrol Car!)
 */
export function buildRoadVehicle(kind: 'car' | 'bus' | 'police', color = '#991B1B'): {
  group: THREE.Group;
  redLight?: THREE.MeshBasicMaterial;
  blueLight?: THREE.MeshBasicMaterial;
  beamMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();
  const tireMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.9, metalness: 0.05 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.25, metalness: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#D1D5DB', roughness: 0.2, metalness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.08, metalness: 0.9 });
  const headMat = new THREE.MeshBasicMaterial({ color: '#FEF3C7' });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#DC2626' });

  const isBus = kind === 'bus';
  const bodyLen = isBus ? 8.8 : 4.65;
  const bodyW = isBus ? 2.45 : 2.02;
  const bodyColor = kind === 'police' ? '#F3F4F6' : kind === 'bus' ? '#C27A14' : color;
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.24, metalness: 0.56 });

  // Soft grounded vehicle under-shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(bodyLen + 0.65, bodyW + 0.55),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  if (isBus) {
    // Realistic tall Indian school/college bus body with side windows & stripe
    const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyLen, 1.3, bodyW), bodyMat);
    lower.position.y = 1.08;
    lower.castShadow = true;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(bodyLen - 0.12, 1.05, bodyW - 0.06), glassMat);
    upper.position.y = 2.15;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(bodyLen - 0.06, 0.24, bodyW - 0.02), new THREE.MeshStandardMaterial({ color: '#F3F4F6', roughness: 0.45 }));
    roof.position.y = 2.74;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(bodyLen + 0.04, 0.22, bodyW + 0.04), new THREE.MeshBasicMaterial({ color: '#1E293B' }));
    stripe.position.y = 1.38;
    group.add(lower, upper, roof, stripe);
  } else {
    // Realistic sculpted sedan/SUV silhouette (lower body + sloped cabin + chrome bumpers + side mirrors!)
    const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyLen, 0.64, bodyW), bodyMat);
    lower.position.y = 0.68;
    lower.castShadow = true;
    const hoodBevel = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.18, bodyW - 0.08), bodyMat);
    hoodBevel.position.set(1.55, 1.02, 0);
    hoodBevel.rotation.z = -0.14;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.62, bodyW - 0.2), bodyMat);
    cabin.position.set(-0.22, 1.28, 0);
    cabin.castShadow = true;
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, bodyW - 0.28), glassMat);
    windshield.position.set(0.96, 1.26, 0);
    windshield.rotation.z = 0.42;
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.54, bodyW - 0.28), glassMat);
    rearGlass.position.set(-1.38, 1.26, 0);
    rearGlass.rotation.z = -0.4;
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.44, bodyW - 0.17), glassMat);
    sideGlass.position.set(-0.22, 1.28, 0);
    group.add(lower, hoodBevel, cabin, windshield, rearGlass, sideGlass);

    // Side view mirrors
    [-bodyW / 2 - 0.08, bodyW / 2 + 0.08].forEach((mz) => {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.18), bodyMat);
      mirror.position.set(0.75, 1.06, mz);
      group.add(mirror);
    });

    if (kind === 'police') {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(bodyLen + 0.04, 0.2, bodyW + 0.04),
        new THREE.MeshBasicMaterial({ color: '#1E3A8A' })
      );
      stripe.position.y = 0.7;
      group.add(stripe);
    }
  }

  // Chrome front & rear bumpers
  [-bodyLen / 2 - 0.04, bodyLen / 2 + 0.04].forEach((bx) => {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, bodyW + 0.06), chromeMat);
    bumper.position.set(bx, 0.48, 0);
    group.add(bumper);
  });

  // 4 Realistic wheels with silver alloy rims!
  const wheelGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.3, 16);
  wheelGeo.rotateX(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.32, 12);
  hubGeo.rotateX(Math.PI / 2);
  const wX = isBus ? 2.9 : 1.42;
  const wZ = bodyW / 2 - 0.05;
  [[-wX, -wZ], [wX, -wZ], [-wX, wZ], [wX, wZ]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, tireMat);
    w.position.set(x, 0.41, z);
    const hub = new THREE.Mesh(hubGeo, rimMat);
    hub.position.set(x, 0.41, z);
    group.add(w, hub);
  });

  // Headlights & Taillights
  [-0.7, 0.7].forEach((hz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.34), headMat);
    hl.position.set(bodyLen / 2 + 0.02, 0.74, hz);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.34), tailMat);
    tl.position.set(-bodyLen / 2 - 0.02, 0.74, hz);
    group.add(hl, tl);
  });

  // Flashing Police Siren Light Bar!
  let redLight: THREE.MeshBasicMaterial | undefined;
  let blueLight: THREE.MeshBasicMaterial | undefined;
  if (kind === 'police') {
    redLight = new THREE.MeshBasicMaterial({ color: '#EF4444' });
    blueLight = new THREE.MeshBasicMaterial({ color: '#3B82F6' });
    const mount = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 1.15), tireMat);
    mount.position.set(-0.2, 1.62, 0);
    const barL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.48), redLight);
    barL.position.set(-0.2, 1.72, -0.32);
    const barR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.48), blueLight);
    barR.position.set(-0.2, 1.72, 0.32);
    group.add(mount, barL, barR);
  }

  // Soft headlight ground glow cones (illuminated brightly at sunset/night!)
  const beamMat = new THREE.MeshBasicMaterial({
    color: '#FEF3C7',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  [-0.68, 0.68].forEach((bz) => {
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 6.2, 12, 1, true), beamMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.set(bodyLen / 2 + 3.1, 0.42, bz);
    group.add(beam);
  });

  return { group, redLight, blueLight, beamMat };
}

/**
 * Working Traffic Signal Light Post at the College Highway Crossing!
 */
export function buildTrafficSignal(): {
  group: THREE.Group;
  redMat: THREE.MeshBasicMaterial;
  yellowMat: THREE.MeshBasicMaterial;
  greenMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.78, roughness: 0.3 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 10), poleMat);
  pole.position.y = 3.1;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 3.2), poleMat);
  arm.position.set(0, 6.0, 1.5);
  const housing = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.65, 0.52), poleMat);
  housing.position.set(0, 5.4, 2.9);

  const redMat = new THREE.MeshBasicMaterial({ color: '#EF4444' });
  const yellowMat = new THREE.MeshBasicMaterial({ color: '#334155' });
  const greenMat = new THREE.MeshBasicMaterial({ color: '#334155' });

  const redLamp = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), redMat);
  redLamp.position.set(-0.34, 5.9, 2.9);
  redLamp.rotation.y = -Math.PI / 2;
  const yelLamp = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), yellowMat);
  yelLamp.position.set(-0.34, 5.4, 2.9);
  yelLamp.rotation.y = -Math.PI / 2;
  const grnLamp = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), greenMat);
  grnLamp.position.set(-0.34, 4.9, 2.9);
  grnLamp.rotation.y = -Math.PI / 2;

  group.add(pole, arm, housing, redLamp, yelLamp, grnLamp);
  return { group, redMat, yellowMat, greenMat };
}

/**
 * 2-Storey Student Hostel Building across Balughata Road with realistic interactive 3D BED!
 */
export function buildHostelBuilding(maxAnisotropy: number): {
  group: THREE.Group;
  bedWorldOffset: THREE.Vector3;
  windowMats: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];

  const peachTex = createStuccoTexture('#EFE1CE', maxAnisotropy);
  const wallMat = new THREE.MeshStandardMaterial({ map: peachTex, roughness: 0.82, metalness: 0.02 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#7C2D12', roughness: 0.72, metalness: 0.05 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#6B4226', roughness: 0.68, metalness: 0.05 });
  const slabMat = new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.8 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.5, 11.5), woodMat);
  base.position.set(0, 0.25, 0);
  base.receiveShadow = true;
  group.add(base);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(15, 7.2, 0.6), wallMat);
  backWall.position.set(0, 4.1, -5.2);
  backWall.castShadow = true;
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.2, 10.6), wallMat);
  leftWall.position.set(-7.2, 4.1, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.2, 10.6), wallMat);
  rightWall.position.set(7.2, 4.1, 0);
  const slab1 = new THREE.Mesh(new THREE.BoxGeometry(15.8, 0.35, 11.8), slabMat);
  slab1.position.set(0, 3.85, 0);
  const floor2Front = new THREE.Mesh(new THREE.BoxGeometry(15, 3.7, 0.5), wallMat);
  floor2Front.position.set(0, 5.85, 4.6);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.5, 12.6), roofMat);
  roof.position.set(0, 7.9, 0);
  group.add(backWall, leftWall, rightWall, slab1, floor2Front, roof);

  const winMat = new THREE.MeshStandardMaterial({
    color: '#1E293B',
    emissive: '#FDE047',
    emissiveIntensity: 0.25,
    roughness: 0.16,
    metalness: 0.65,
  });
  windowMats.push(winMat);
  for (let wx = -4.8; wx <= 4.8; wx += 3.2) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.4, 0.18), winMat);
    w.position.set(wx, 5.9, 4.88);
    group.add(w);
  }

  // Realistic 3D Hostel Bed
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-3.2, 0.5, -1.8);
  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 3.8), woodMat);
  bedFrame.position.y = 0.25;
  const headBoard = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.25, 0.2), woodMat);
  headBoard.position.set(0, 0.85, -1.85);
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.34, 3.5), new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.9 }));
  mattress.position.set(0, 0.62, 0.05);
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.28, 2.3), new THREE.MeshStandardMaterial({ color: '#1E40AF', roughness: 0.88 }));
  blanket.position.set(0, 0.72, 0.65);
  const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 0.65), new THREE.MeshStandardMaterial({ color: '#FEF3C7', roughness: 0.9 }));
  pillow.position.set(0, 0.86, -1.15);
  bedGroup.add(bedFrame, headBoard, mattress, blanket, pillow);
  group.add(bedGroup);

  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.3), woodMat);
  desk.position.set(3.4, 1.35, -2.5);
  group.add(desk);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.6, 1.95, 32),
    new THREE.MeshBasicMaterial({ color: '#FDE047', side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(-3.2, 0.55, 0.6);
  group.add(ring);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 2.5),
    new THREE.MeshBasicMaterial({
      map: createSignTexture('STUDENT HOSTEL · 2 FLOORS', 'বিছানায় ঘুমাও · সকাল ১০:০০ টায় ওঠো', '#7C2D12', '#FDE047'),
    })
  );
  sign.position.set(0, 9.25, 5.8);
  group.add(sign);

  return { group, bedWorldOffset: new THREE.Vector3(-3.2, 0, 0.6), windowMats };
}

export function buildCanteenPavilion(maxAnisotropy: number): THREE.Group {
  const group = new THREE.Group();
  const roofTex = createTerracottaRoofTexture(maxAnisotropy);
  const base = new THREE.Mesh(new THREE.BoxGeometry(10, 0.35, 7), new THREE.MeshStandardMaterial({ color: '#E5DEC9', roughness: 0.85 }));
  base.position.y = 0.17;
  base.receiveShadow = true;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.15, 1.2), new THREE.MeshStandardMaterial({ color: '#92400E', roughness: 0.72 }));
  counter.position.set(0, 0.9, -1.2);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(7.2, 2.2, 4), new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.8 }));
  roof.position.set(0, 4.9, 0);
  roof.rotation.y = Math.PI / 4;
  group.add(base, counter, roof);
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#FAF7F0', roughness: 0.75 });
  [[-4.2, -2.8], [4.2, -2.8], [-4.2, 2.8], [4.2, 2.8]].forEach(([px, pz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.8, 10), pillarMat);
    p.position.set(px, 2.2, pz);
    group.add(p);
  });
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.6, 1.5),
    new THREE.MeshBasicMaterial({ map: createSignTexture('CANTEEN · BANDANA DIDI', 'চা, সিঙাড়া ও টিফিন', '#9A3412', '#FDE68A') })
  );
  sign.position.set(0, 4.2, 4.1);
  group.add(sign);
  return group;
}

export function buildFlagpole(): { group: THREE.Group; flagMesh: THREE.Mesh } {
  const group = new THREE.Group();
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.1, 0.45, 8), new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.85 }));
  base1.position.y = 0.22;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 0.4, 8), new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.8 }));
  base2.position.y = 0.62;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 9.5, 12), new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.85, roughness: 0.22 }));
  pole.position.y = 5.4;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), new THREE.MeshStandardMaterial({ color: '#FACC15', metalness: 0.9, roughness: 0.18 }));
  finial.position.y = 10.25;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 170;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#FF9933';
  ctx.fillRect(0, 0, 256, 57);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 57, 256, 56);
  ctx.fillStyle = '#138808';
  ctx.fillRect(0, 113, 256, 57);
  ctx.strokeStyle = '#000080';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 85, 22, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128, 85);
    ctx.lineTo(128 + Math.cos(a) * 21, 85 + Math.sin(a) * 21);
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const flagGeo = new THREE.PlaneGeometry(3.2, 2.05, 16, 6);
  flagGeo.translate(1.6, 0, 0);
  const flagMesh = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.72 }));
  flagMesh.position.set(0.06, 9.0, 0);
  group.add(base1, base2, pole, finial, flagMesh);
  return { group, flagMesh };
}

export function buildVillageCluster(
  nameEn: string,
  nameBn: string,
  themeColor: string,
  hasPond: boolean,
  maxAnisotropy: number
): THREE.Group {
  const group = new THREE.Group();
  const roofTex = createTerracottaRoofTexture(maxAnisotropy);
  const cottageWall = new THREE.MeshStandardMaterial({ color: '#E8D5B7', roughness: 0.88 });
  const roofMat = new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.82 });
  const doorMat = new THREE.MeshStandardMaterial({ color: '#5A3820', roughness: 0.75 });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(16, 17, 0.16, 20), new THREE.MeshStandardMaterial({ color: '#9C8263', roughness: 0.95 }));
  pad.position.y = 0.08;
  pad.receiveShadow = true;
  group.add(pad);
  [
    { x: -7, z: -5, ry: 0.4, w: 6.2, d: 4.5, h: 3.1 },
    { x: 6.5, z: -6, ry: -0.5, w: 5.5, d: 4.2, h: 2.9 },
    { x: -8, z: 6.5, ry: 1.1, w: 5.8, d: 4.4, h: 3.0 },
    { x: 7, z: 5.5, ry: -1.3, w: 5.2, d: 4.0, h: 2.8 },
  ].forEach((h) => {
    const cg = new THREE.Group();
    cg.position.set(h.x, 0.16, h.z);
    cg.rotation.y = h.ry;
    const body = new THREE.Mesh(new THREE.BoxGeometry(h.w, h.h, h.d), cottageWall);
    body.position.y = h.h / 2;
    body.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(h.w * 0.72, 2.2, 4), roofMat);
    roof.position.y = h.h + 1.05;
    roof.rotation.y = Math.PI / 4;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.18), doorMat);
    door.position.set(0, 0.95, h.d / 2 + 0.05);
    cg.add(body, roof, door);
    group.add(cg);
  });
  if (hasPond) {
    const pond = new THREE.Mesh(new THREE.CircleGeometry(4.4, 24), new THREE.MeshStandardMaterial({ color: '#0EA5E9', roughness: 0.14, metalness: 0.35 }));
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(0, 0.2, -1);
    group.add(pond);
  }
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.4, 0.32), doorMat);
  postL.position.set(-4.2, 2.2, 12.5);
  const postR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.4, 0.32), doorMat);
  postR.position.set(4.2, 2.2, 12.5);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 2.2, 0.28),
    new THREE.MeshBasicMaterial({ map: createSignTexture(nameEn.toUpperCase(), nameBn, themeColor, '#FEF08A') })
  );
  board.position.set(0, 4.4, 12.5);
  group.add(postL, postR, board);
  return group;
}

export function buildStreetLamp(): { group: THREE.Group; bulbMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 5.2, 8), new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.8, roughness: 0.3 }));
  pole.position.y = 2.6;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.12), new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.8, roughness: 0.3 }));
  arm.position.set(0.42, 5.15, 0);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#FEF08A' });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), bulbMat);
  bulb.position.set(0.82, 4.95, 0);
  group.add(pole, arm, bulb);
  return { group, bulbMat };
}

/**
 * Sporty Rideable College E-Scooter / Bike for fast open-world cruising across campus & 5 villages!
 */
export function buildStudentScooter(): {
  group: THREE.Group;
  frontWheel: THREE.Group;
  rearWheel: THREE.Group;
  headBeamMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#0F766E', roughness: 0.28, metalness: 0.55 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.2, metalness: 0.9 });
  const seatMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.78, metalness: 0.05 });
  const tireMat = new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.9, metalness: 0.05 });
  const accentMat = new THREE.MeshStandardMaterial({ color: '#FACC15', roughness: 0.35, metalness: 0.4 });

  // Ground shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 2.35),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  group.add(shadow);

  const makeWheel = (zPos: number) => {
    const wg = new THREE.Group();
    wg.position.set(0, 0.34, zPos);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 10, 18), tireMat);
    tire.rotation.y = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12), chromeMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(tire, rim);
    group.add(wg);
    return wg;
  };
  const frontWheel = makeWheel(0.76);
  const rearWheel = makeWheel(-0.74);

  // Sculpted scooter floorboard + rear fairing + front shield
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 1.05), seatMat);
  deck.position.set(0, 0.36, 0.02);
  deck.castShadow = true;
  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.48, 0.95), bodyMat);
  rearBody.position.set(0, 0.62, -0.5);
  rearBody.castShadow = true;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.78), seatMat);
  seat.position.set(0, 0.92, -0.46);
  const frontShield = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.85, 0.24), bodyMat);
  frontShield.position.set(0, 0.78, 0.6);
  frontShield.rotation.x = -0.18;
  frontShield.castShadow = true;
  const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.26), accentMat);
  goldStripe.position.set(0, 0.84, 0.61);
  goldStripe.rotation.x = -0.18;
  // Chrome handlebar stem & grips
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.62, 10), chromeMat);
  stem.position.set(0, 1.15, 0.56);
  stem.rotation.x = -0.18;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 10), chromeMat);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.4, 0.5);
  const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.18, 8), seatMat);
  gripL.rotation.z = Math.PI / 2;
  gripL.position.set(-0.42, 1.4, 0.5);
  const gripR = gripL.clone();
  gripR.position.x = 0.42;

  const headLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 10),
    new THREE.MeshBasicMaterial({ color: '#FEF9C3' })
  );
  headLamp.position.set(0, 1.12, 0.74);
  const tailLamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.1, 0.06),
    new THREE.MeshBasicMaterial({ color: '#EF4444' })
  );
  tailLamp.position.set(0, 0.74, -0.98);

  const headBeamMat = new THREE.MeshBasicMaterial({
    color: '#FEF9C3',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const headBeam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 5.2, 12, 1, true), headBeamMat);
  headBeam.rotation.x = -Math.PI / 2;
  headBeam.position.set(0, 0.48, 3.3);

  group.add(deck, rearBody, seat, frontShield, goldStripe, stem, bar, gripL, gripR, headLamp, tailLamp, headBeam);
  return { group, frontWheel, rearWheel, headBeamMat };
}

/**
 * Spinning Golden B.Ed. Knowledge Star Collectible!
 */
export function buildCollectibleStar(): THREE.Group {
  const group = new THREE.Group();
  const starMat = new THREE.MeshStandardMaterial({
    color: '#FACC15',
    emissive: '#F59E0B',
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.85,
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), starMat);
  core.position.y = 1.25;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: '#FEF08A', transparent: true, opacity: 0.8 })
  );
  ring.position.y = 1.25;
  const floorGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.68, 20),
    new THREE.MeshBasicMaterial({ color: '#FACC15', transparent: true, opacity: 0.26, depthWrite: false })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = 0.06;
  group.add(core, ring, floorGlow);
  return group;
}

/**
 * GTA / Vice City style Objective Mission Beacon (ground ring + translucent vertical light pillar)!
 */
export function buildMissionBeacon(): THREE.Group {
  const group = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({ color: '#FACC15', side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.85, 32), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.14;

  const innerMat = new THREE.MeshBasicMaterial({ color: '#FEF08A', side: THREE.DoubleSide, transparent: true, opacity: 0.42, depthWrite: false });
  const inner = new THREE.Mesh(new THREE.CircleGeometry(1.42, 24), innerMat);
  inner.rotation.x = -Math.PI / 2;
  inner.position.y = 0.12;

  const pillarMat = new THREE.MeshBasicMaterial({
    color: '#FACC15',
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 18, 20, 1, true), pillarMat);
  pillar.position.y = 9.0;

  const arrow = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 1.35, 6),
    new THREE.MeshBasicMaterial({ color: '#FACC15' })
  );
  arrow.rotation.x = Math.PI;
  arrow.position.y = 4.2;

  group.add(ring, inner, pillar, arrow);
  return group;
}
