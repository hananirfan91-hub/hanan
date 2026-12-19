import * as THREE from 'three';
import { PROJECTS, SKILL_CATEGORIES } from '../../data/portfolioData';
import {
  PalaceTextureBundle,
  createProjectPanelTexture,
  createCertificateFrameTexture,
  createRoomLabelTexture,
  createBookSpineTexture,
  createShelfHeaderTexture,
} from './palaceTextures';
import { createGrandHallMainFrame, GrandHallFrameController } from './palaceLedReel';
import { PalaceZone } from './palaceTypes';

export interface SkillBookData {
  id: string;
  badge: string;
  title: string;
  category: string;
  description: string;
}

export interface AboutBookData {
  id: string;
  badge: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  linkPage?: 'about' | 'experience' | 'contact';
}

export interface AnimatedBookRef {
  mesh: THREE.Group;
  hitBox: THREE.Mesh;
  restLocalZ: number;
  id: string;
  kind: 'project' | 'skill' | 'about';
  label: string;
}

export const SKILL_BOOKS: SkillBookData[] = SKILL_CATEGORIES.flatMap((cat) =>
  cat.skills.map((s) => ({
    id: `${cat.id}-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    badge: cat.id.slice(0, 3).toUpperCase(),
    title: s.name,
    category: cat.name,
    description: s.description,
  }))
);

export const ABOUT_BOOKS: AboutBookData[] = [
  {
    id: 'about-biography',
    badge: '01',
    title: 'Biography & Story',
    category: 'About Hanan Irfan',
    summary:
      'Hanan Irfan (Abdul Hanan Irfan) is an AI Developer, Full-Stack Web Engineer, Entrepreneur, and SEO, AEO & GEO Specialist based in Rahim Yar Khan, Punjab, Pakistan.',
    highlights: [
      'Multidisciplinary Developer focused on practical, search-ready digital products.',
      'Builds AI-powered tools, modern React & TypeScript SaaS apps, and content platforms.',
      'Combines clean engineering with Technical SEO, AEO, and GEO visibility.',
    ],
    linkPage: 'about',
  },
  {
    id: 'about-education',
    badge: '02',
    title: 'Education — KFUEIT',
    category: 'Academic Background',
    summary:
      'Pursuing a Bachelor of Science in Computer Science at Khwaja Fareed University of Engineering and Information Technology (KFUEIT), Rahim Yar Khan.',
    highlights: [
      'Current Standing: 5th Semester · CGPA 3.65.',
      'Recognized with the Dean\'s Honor Certificate (Faculty of IT, Nov 2026).',
      'Leads hands-on engineering projects alongside campus computing societies.',
    ],
    linkPage: 'experience',
  },
  {
    id: 'about-leadership',
    badge: '03',
    title: 'Leadership & Ventures',
    category: 'Roles & Founding Work',
    summary:
      'Active founder and student technology leader building live platforms and mentoring peers across software engineering and digital strategy.',
    highlights: [
      'Founder & AI Developer — The Sports Room (under HI Digital Group, co-founded with Urwah Farooq).',
      'Development Team Head — ACM KFUEIT Student Chapter.',
      'Campus Ambassador — D\'Educationist @ KFUEIT.',
    ],
    linkPage: 'experience',
  },
  {
    id: 'about-certificates',
    badge: '04',
    title: 'Honors & Certificates',
    category: 'Verified Credentials',
    summary:
      'Verified industry and academic credentials backing applied AI development, web engineering, and community leadership.',
    highlights: [
      'Google AI Professional Certificate — 8-Course Specialization (Google & Coursera).',
      'Dean\'s Honor Certificate — KFUEIT Faculty of Information Technology.',
      'ACM KFUEIT Certificate of Appreciation & Nayi Manzil Web Development Certificate.',
    ],
    linkPage: 'experience',
  },
  {
    id: 'about-philosophy',
    badge: '05',
    title: 'Philosophy & Mission',
    category: 'Engineering Principles',
    summary:
      'Meaningful digital products live at the intersection of solid engineering, clear search visibility, and practical real-world usefulness.',
    highlights: [
      'Prioritize fast, crawlable, accessible architecture over hollow visuals.',
      'Design systems that work cleanly for both human readers and AI answer engines.',
      'Ship live, verifiable products that deliver lasting value.',
    ],
    linkPage: 'about',
  },
  {
    id: 'about-contact',
    badge: '06',
    title: 'Direct Contact & Links',
    category: 'Work Together',
    summary:
      'Available for AI development, full-stack web applications, Technical SEO audits, and AEO/GEO consulting worldwide from Pakistan.',
    highlights: [
      'Email: hananirfan91@gmail.com',
      'Location: Rahim Yar Khan, Punjab, Pakistan',
      'GitHub: github.com/hananirfan91-hub · LinkedIn: linkedin.com/in/hananirfan',
    ],
    linkPage: 'contact',
  },
];

export interface AnimatedBird {
  group: THREE.Group;
  leftWing: THREE.Object3D;
  rightWing: THREE.Object3D;
  radiusX: number;
  radiusZ: number;
  altitude: number;
  speed: number;
  phase: number;
  flapSpeed: number;
  centerZ: number;
}

export interface FlickerLight {
  light?: THREE.PointLight;
  flame: THREE.Mesh;
  baseIntensity: number;
  baseScaleY: number;
  phase: number;
}

export interface BuiltPalaceScene {
  root: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
  interactiveMeshes: THREE.Object3D[];
  birds: AnimatedBird[];
  clouds: { mesh: THREE.Mesh; speed: number; baseX: number }[];
  swayingTrees: { group: THREE.Group; phase: number; amp: number }[];
  flickers: FlickerLight[];
  chandeliers: THREE.Group[];
  floatingPanels: { mesh: THREE.Object3D; baseY: number; phase: number }[];
  lightningBolts: { line: THREE.Line; mat: THREE.LineBasicMaterial; phase: number }[];
  cloudFlashes: { sprite: THREE.Sprite; mat: THREE.SpriteMaterial; baseOpacity: number; phase: number }[];
  cloudSparkles: THREE.Points;
  lightningLight: THREE.PointLight;
  waterJets: THREE.Mesh[];
  floatingBrandEmblem: THREE.Group;
  interactiveBooks: AnimatedBookRef[];
  grandHallFrame: GrandHallFrameController;
  particles: THREE.Points;
  stars: THREE.InstancedMesh;
  doorSpillLight: THREE.PointLight;
  poolMesh: THREE.Mesh;
  markDisposed: () => void;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

const ROOM4_CERTIFICATES = [
  {
    title: "Dean's Honor Certificate — KFUEIT",
    issuer: 'Faculty of Information Technology',
    date: 'Nov 2026',
    image: '/images/certificates/deans-honor-certificate-2026.webp',
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google & Coursera (X7TCM4MBEUWP)',
    date: '16 Nov 2026',
    image: '/images/certificates/google-ai-professional-certificate-2026.png',
  },
  {
    title: 'ACM KFUEIT Certificate of Appreciation',
    issuer: 'ACM Student Chapter — KFUEIT',
    date: '2025–26',
    image: '/certificate.webp',
  },
  {
    title: 'Web Development — Nayi Manzil',
    issuer: 'Nayi Manzil',
    date: 'Completed',
    image: '/abdul-hanan-irfan-nayi-manzil-web-development-certificate.webp',
  },
  {
    title: "Ambassador of D'Educationist",
    issuer: "D'Educationist — KFUEIT",
    date: '2025–Present',
    image: '/deducationist-ambassador.webp',
  },
];

function createSeededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function buildLuxuryPalace(
  textures: PalaceTextureBundle,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltPalaceScene {
  const root = new THREE.Group();
  const interactiveMeshes: THREE.Object3D[] = [];
  const birds: AnimatedBird[] = [];
  const clouds: { mesh: THREE.Mesh; speed: number; baseX: number }[] = [];
  const swayingTrees: { group: THREE.Group; phase: number; amp: number }[] = [];
  const flickers: FlickerLight[] = [];
  const chandeliers: THREE.Group[] = [];
  const floatingPanels: { mesh: THREE.Object3D; baseY: number; phase: number }[] = [];
  const lightningBolts: { line: THREE.Line; mat: THREE.LineBasicMaterial; phase: number }[] = [];
  const cloudFlashes: { sprite: THREE.Sprite; mat: THREE.SpriteMaterial; baseOpacity: number; phase: number }[] = [];
  const waterJets: THREE.Mesh[] = [];
  const interactiveBooks: AnimatedBookRef[] = [];

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  let isDisposed = false;

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const rand = createSeededRand(2026);
  const enableShadows = !isSoftwareGl;
  const aniso = Math.min(maxAnisotropy || 4, 8);
  const textureLoader = new THREE.TextureLoader();

  // Async real-image texture upgrade (keeps procedural canvas immediately visible; safe on failure/dispose)
  function upgradeMaterialWithImage(
    mat: THREE.MeshBasicMaterial | THREE.MeshStandardMaterial,
    url: string,
    isDarkScreen = false
  ) {
    if (!url || isSoftwareGl) return;
    textureLoader.load(
      url,
      (loaded) => {
        if (isDisposed) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = aniso;
        extraTextures.push(loaded);
        mat.map = loaded;
        if (isDarkScreen) mat.color.setHex(0xffffff);
        mat.needsUpdate = true;
      },
      undefined,
      () => {
        // Silently keep the crisp procedural canvas texture fallback
      }
    );
  }

  // ========== SHARED LUXURY PBR MATERIALS ==========
  const matStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.stoneAlbedo,
      bumpMap: textures.stoneBump,
      bumpScale: 0.08,
      roughness: 0.86,
      metalness: 0.04,
    })
  );

  const matStoneDark = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161221,
      bumpMap: textures.stoneBump,
      bumpScale: 0.05,
      roughness: 0.86,
      metalness: 0.04,
    })
  );

  const matStoneTrim = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2c243d,
      roughness: 0.78,
      metalness: 0.08,
    })
  );

  const matGold = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd8b25a,
      emissive: 0x3b2809,
      emissiveIntensity: 0.16,
      roughness: 0.34,
      metalness: 0.84,
    })
  );

  const matSilver = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc9cee0,
      roughness: 0.32,
      metalness: 0.82,
    })
  );

  const matVioletMetal = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8d63dd,
      emissive: 0x3b1f70,
      emissiveIntensity: 0.6,
      roughness: 0.24,
      metalness: 0.72,
    })
  );

  const matMarbleFloor = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6e2f2,
      map: textures.marbleFloorAlbedo,
      roughness: 0.76,
      metalness: 0.04,
    })
  );

  const matMarblePillar = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x201930,
      roughness: 0.72,
      metalness: 0.06,
    })
  );

  const matBoiserie = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.wallBoiserieAlbedo,
      roughness: 0.8,
      metalness: 0.05,
    })
  );

  const matCeilingCoffer = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.ceilingCofferAlbedo,
      roughness: 0.84,
      metalness: 0.05,
    })
  );

  const matCarpet = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.royalCarpetAlbedo,
      roughness: 0.94,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  const matCarpetRunner = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2b1147,
      roughness: 0.94,
      metalness: 0.02,
    })
  );

  const matSlateRoof = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.slateRoofAlbedo,
      roughness: 0.78,
      metalness: 0.12,
    })
  );

  const matDarkWood = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.darkWoodAlbedo,
      bumpMap: textures.darkWoodBump,
      bumpScale: 0.04,
      roughness: 0.74,
      metalness: 0.04,
    })
  );

  const matBookshelf = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.bookshelfTexture,
      roughness: 0.72,
      metalness: 0.08,
    })
  );

  const matVelvetPurple = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b1a60,
      roughness: 0.9,
      metalness: 0.05,
    })
  );

  const matVelvetDeep = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x27103f,
      roughness: 0.92,
      metalness: 0.04,
    })
  );

  const matVelvetGoldTrim = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b2478,
      roughness: 0.88,
      metalness: 0.08,
    })
  );

  const matWindowGlow = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeadcff,
      map: textures.windowGlowMap,
      emissive: 0xa47af0,
      emissiveMap: textures.windowGlowMap,
      emissiveIntensity: 1.15,
      roughness: 0.16,
      metalness: 0.1,
    })
  );

  const matWarmGlass = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff0d4,
      emissive: 0xffc675,
      emissiveIntensity: 2.35,
      roughness: 0.12,
      metalness: 0.1,
    })
  );

  const matCrystal = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4edff,
      emissive: 0xb086f5,
      emissiveIntensity: 0.42,
      roughness: 0.08,
      metalness: 0.22,
      transparent: true,
      opacity: 0.86,
      clearcoat: 1.0,
    })
  );

  const matHoloGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x9b70ef,
      emissive: 0x5c34b5,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.18,
      transparent: true,
      opacity: 0.36,
      clearcoat: 0.9,
      side: THREE.DoubleSide,
    })
  );

  const matCeramicPot = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x20182b,
      roughness: 0.32,
      metalness: 0.24,
    })
  );

  const matDarkLeaf = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x163226,
      roughness: 0.72,
      metalness: 0.06,
    })
  );

  const matDarkLeafAlt = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e3f2f,
      roughness: 0.68,
      metalness: 0.05,
    })
  );

  const matStripPurple = trackMat(new THREE.MeshBasicMaterial({ color: 0xa274f5 }));
  const matStripGold = trackMat(new THREE.MeshBasicMaterial({ color: 0xe3bf72 }));
  const matStripSilver = trackMat(new THREE.MeshBasicMaterial({ color: 0xdce0f2 }));
  const matFlame = trackMat(new THREE.MeshBasicMaterial({ color: 0xffd28a }));

  const matBark = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.barkAlbedo,
      bumpMap: textures.barkBump,
      bumpScale: 0.14,
      roughness: 0.94,
      metalness: 0.02,
    })
  );
  const matLeafCard = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdff5e6,
      map: textures.leafClusterTexture,
      alphaTest: 0.36,
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
  );
  const matLeafCardMoon = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc2d8e6,
      map: textures.leafClusterTexture,
      alphaTest: 0.36,
      roughness: 0.74,
      metalness: 0.06,
      side: THREE.DoubleSide,
    })
  );
  const matCypressCard = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd8f0e0,
      map: textures.cypressFoliageTexture,
      alphaTest: 0.34,
      roughness: 0.8,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
  );
  const matCourtyard = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.courtyardAlbedo,
      roughness: 0.82,
      metalness: 0.05,
    })
  );

  const matWater = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0c0a18,
      roughness: 0.22,
      metalness: 0.55,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    })
  );

  const matGround = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.groundAlbedo,
      roughness: 0.92,
      metalness: 0.06,
    })
  );

  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );

  // Shared helper geometries
  const boxGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
  const cylGeo = trackGeo(new THREE.CylinderGeometry(1, 1, 1, 12));
  const coneGeo = trackGeo(new THREE.ConeGeometry(1, 1, 12));
  const flameGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.34, 6));
  const sphereGeo = trackGeo(new THREE.SphereGeometry(1, 12, 10));

  function addBox(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    cast = false,
    receive = true
  ): THREE.Mesh {
    const m = new THREE.Mesh(boxGeo, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = enableShadows && cast;
    m.receiveShadow = receive;
    parent.add(m);
    return m;
  }

  // ==================== ARCHITECTURAL & FURNITURE BUILDERS ====================

  const colShaftGeo = trackGeo(new THREE.CylinderGeometry(0.38, 0.44, 1, 14));
  function createColumn(height: number, scale = 1): THREE.Group {
    const g = new THREE.Group();
    const baseH = 0.42 * scale;
    const capH = 0.52 * scale;
    const shaftH = Math.max(0.5, height - baseH - capH);

    addBox(g, 1.25 * scale, baseH * 0.65, 1.25 * scale, 0, baseH * 0.325, 0, matStoneTrim, true);
    const torus = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.46 * scale, 0.09 * scale, 8, 16)),
      matGold
    );
    torus.rotation.x = Math.PI / 2;
    torus.position.y = baseH * 0.78;
    g.add(torus);

    const shaft = new THREE.Mesh(colShaftGeo, matMarblePillar);
    shaft.scale.set(scale, shaftH, scale);
    shaft.position.y = baseH + shaftH / 2;
    shaft.castShadow = enableShadows;
    shaft.receiveShadow = true;
    g.add(shaft);

    const neck = new THREE.Mesh(cylGeo, matGold);
    neck.scale.set(0.45 * scale, 0.1 * scale, 0.45 * scale);
    neck.position.y = baseH + shaftH;
    g.add(neck);

    const cap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.62 * scale, 0.39 * scale, capH * 0.62, 12)),
      matStoneTrim
    );
    cap.position.y = baseH + shaftH + capH * 0.31;
    g.add(cap);

    addBox(g, 1.34 * scale, capH * 0.36, 1.34 * scale, 0, height - capH * 0.18, 0, matStoneTrim, true);
    addBox(g, 1.38 * scale, 0.05 * scale, 1.38 * scale, 0, height - capH * 0.36, 0, matGold);
    return g;
  }

  function createArchedWindow(width: number, height: number): THREE.Group {
    const g = new THREE.Group();
    const archR = width / 2;
    const rectH = height - archR;

    addBox(g, width + 0.36, rectH + 0.25, 0.28, 0, rectH / 2, 0, matStoneTrim);
    const frameArch = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(archR + 0.18, archR + 0.18, 0.28, 16, 1, false, 0, Math.PI)),
      matStoneTrim
    );
    frameArch.rotation.z = Math.PI / 2;
    frameArch.rotation.y = Math.PI / 2;
    frameArch.position.set(0, rectH, 0);
    g.add(frameArch);

    addBox(g, width, rectH, 0.12, 0, rectH / 2, 0.12, matWindowGlow);
    const glassArch = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(archR, archR, 0.12, 16, 1, false, 0, Math.PI)),
      matWindowGlow
    );
    glassArch.rotation.z = Math.PI / 2;
    glassArch.rotation.y = Math.PI / 2;
    glassArch.position.set(0, rectH, 0.12);
    g.add(glassArch);

    addBox(g, width + 0.56, 0.22, 0.52, 0, -0.04, 0.18, matStoneTrim);
    return g;
  }

  // Draped luxury curtained arched window (interior rooms)
  function createCurtainedWindow(width: number, height: number): THREE.Group {
    const g = createArchedWindow(width, height);
    // Gold curtain rod & finials
    const rod = new THREE.Mesh(cylGeo, matGold);
    rod.scale.set(0.06, width + 1.85, 0.06);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, height + 0.25, 0.42);
    g.add(rod);
    [-1, 1].forEach((side) => {
      const finial = new THREE.Mesh(sphereGeo, matGold);
      finial.scale.setScalar(0.12);
      finial.position.set(side * (width / 2 + 0.98), height + 0.25, 0.42);
      g.add(finial);
      // Heavy pleated velvet curtain panels
      addBox(g, 0.65, height + 0.2, 0.34, side * (width / 2 + 0.38), height / 2 + 0.08, 0.38, matVelvetPurple, true);
      addBox(g, 0.28, height + 0.16, 0.4, side * (width / 2 + 0.14), height / 2 + 0.08, 0.44, matVelvetDeep);
      // Gold tie-back band
      addBox(g, 0.72, 0.12, 0.44, side * (width / 2 + 0.36), height * 0.34, 0.42, matGold);
    });
    return g;
  }

  function createLanternPedestal(addPointLight = false, intensity = 1.4): THREE.Group {
    const g = new THREE.Group();
    addBox(g, 0.9, 0.35, 0.9, 0, 0.175, 0, matStoneTrim, true);
    addBox(g, 0.62, 1.35, 0.62, 0, 1.025, 0, matStoneDark, true);
    addBox(g, 0.82, 0.22, 0.82, 0, 1.81, 0, matGold);

    addBox(g, 0.56, 0.08, 0.56, 0, 1.96, 0, matSilver);
    addBox(g, 0.44, 0.68, 0.44, 0, 2.34, 0, matWarmGlass);
    const cap = new THREE.Mesh(coneGeo, matGold);
    cap.scale.set(0.45, 0.38, 0.45);
    cap.position.y = 2.86;
    g.add(cap);

    const flame = new THREE.Mesh(flameGeo, matFlame);
    flame.position.y = 2.35;
    g.add(flame);

    const glow = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: textures.glowSprite,
          color: 0xf0d6a8,
          transparent: true,
          opacity: 0.46,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    glow.position.y = 2.36;
    glow.scale.set(2.4, 2.4, 1);
    g.add(glow);

    let light: THREE.PointLight | undefined;
    if (addPointLight) {
      light = new THREE.PointLight(0xffcb8a, intensity, 12, 2);
      light.position.y = 2.55;
      g.add(light);
    }
    flickers.push({ light, flame, baseIntensity: intensity, baseScaleY: 1, phase: rand() * Math.PI * 2 });
    return g;
  }

  function createWallSconce(): THREE.Group {
    const g = new THREE.Group();
    addBox(g, 0.26, 0.62, 0.08, 0, 0, 0.04, matGold);
    addBox(g, 0.08, 0.08, 0.36, 0, 0.08, 0.22, matGold);
    const globe = new THREE.Mesh(sphereGeo, matWarmGlass);
    globe.scale.set(0.14, 0.22, 0.14);
    globe.position.set(0, 0.26, 0.34);
    g.add(globe);
    const halo = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: textures.glowSprite,
          color: 0xffd59e,
          transparent: true,
          opacity: 0.36,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    halo.position.set(0, 0.26, 0.38);
    halo.scale.set(1.5, 1.5, 1);
    g.add(halo);
    return g;
  }

  function createChandelier(scale = 1): THREE.Group {
    const g = new THREE.Group();
    const chain = new THREE.Mesh(cylGeo, matGold);
    chain.scale.set(0.05 * scale, 2.5 * scale, 0.05 * scale);
    chain.position.y = 1.25 * scale;
    g.add(chain);

    const tiers = [
      { r: 2.35 * scale, y: -0.2 * scale, count: 12 },
      { r: 1.55 * scale, y: -1.1 * scale, count: 8 },
      { r: 0.85 * scale, y: -1.9 * scale, count: 6 },
    ];
    const armGeo = trackGeo(new THREE.TorusGeometry(1, 0.045, 8, 28));
    const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.14 * scale, 0));

    tiers.forEach((tier, ti) => {
      const hoop = new THREE.Mesh(armGeo, ti % 2 === 0 ? matGold : matSilver);
      hoop.scale.set(tier.r, tier.r, 1);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = tier.y;
      g.add(hoop);

      for (let i = 0; i < tier.count; i++) {
        const ang = (i / tier.count) * Math.PI * 2;
        const cx = Math.cos(ang) * tier.r;
        const cz = Math.sin(ang) * tier.r;

        const prism = new THREE.Mesh(prismGeo, matCrystal);
        prism.position.set(cx, tier.y - 0.26 * scale, cz);
        prism.scale.set(0.75, 1.9, 0.75);
        g.add(prism);

        if (ti < 2) {
          const flame = new THREE.Mesh(flameGeo, matFlame);
          flame.scale.set(0.82 * scale, 0.82 * scale, 0.82 * scale);
          flame.position.set(cx, tier.y + 0.26 * scale, cz);
          g.add(flame);
          flickers.push({ flame, baseIntensity: 0, baseScaleY: 0.82 * scale, phase: rand() * Math.PI * 2 });
        }
      }
    });

    const core = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.45 * scale, 1)), matCrystal);
    core.position.y = -2.45 * scale;
    g.add(core);

    const halo = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: textures.glowSprite,
          color: 0xf4dfbf,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    halo.position.y = -0.8 * scale;
    halo.scale.set(8.2 * scale, 4.8 * scale, 1);
    g.add(halo);
    return g;
  }

  // Tufted Royal Sofa (Chesterfield silhouette + gold legs + throw pillows)
  function createLuxurySofa(length = 3.2): THREE.Group {
    const g = new THREE.Group();
    // Gold legs
    [
      [-length / 2 + 0.18, 0.4],
      [length / 2 - 0.18, 0.4],
      [-length / 2 + 0.18, -0.4],
      [length / 2 - 0.18, -0.4],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(cylGeo, matGold);
      leg.scale.set(0.06, 0.22, 0.06);
      leg.position.set(lx, 0.11, lz);
      g.add(leg);
    });
    // Dark wood plinth & gold trim
    addBox(g, length, 0.14, 1.05, 0, 0.25, 0, matDarkWood, true);
    addBox(g, length + 0.04, 0.04, 1.09, 0, 0.31, 0, matGold);
    // Seat cushions
    addBox(g, length - 0.48, 0.28, 0.92, 0, 0.46, 0.06, matVelvetPurple, true);
    // Backrest with gold top rail
    addBox(g, length, 0.88, 0.28, 0, 0.78, -0.4, matVelvetDeep, true);
    addBox(g, length - 0.08, 0.06, 0.3, 0, 1.24, -0.4, matGold);
    // Rolled side armrests
    [-1, 1].forEach((s) => {
      addBox(g, 0.26, 0.56, 1.04, s * (length / 2 - 0.13), 0.62, 0, matVelvetDeep, true);
      const roll = new THREE.Mesh(cylGeo, matVelvetPurple);
      roll.scale.set(0.14, 1.04, 0.14);
      roll.rotation.x = Math.PI / 2;
      roll.position.set(s * (length / 2 - 0.13), 0.92, 0);
      g.add(roll);
      // Throw pillow
      const pillow = new THREE.Mesh(boxGeo, matVelvetGoldTrim);
      pillow.scale.set(0.42, 0.42, 0.16);
      pillow.position.set(s * (length / 2 - 0.48), 0.76, -0.14);
      pillow.rotation.z = s * 0.22;
      pillow.rotation.y = -s * 0.3;
      g.add(pillow);
    });
    return g;
  }

  function createArmchair(): THREE.Group {
    const g = createLuxurySofa(1.25);
    return g;
  }

  // Dark marble coffee table with gold frame & sculpted vase centerpiece
  function createCoffeeTable(w = 1.9, d = 1.15): THREE.Group {
    const g = new THREE.Group();
    [
      [-w / 2 + 0.12, -d / 2 + 0.12],
      [w / 2 - 0.12, -d / 2 + 0.12],
      [-w / 2 + 0.12, d / 2 - 0.12],
      [w / 2 - 0.12, d / 2 - 0.12],
    ].forEach(([lx, lz]) => {
      addBox(g, 0.08, 0.56, 0.08, lx, 0.28, lz, matGold);
    });
    addBox(g, w, 0.07, d, 0, 0.58, 0, matMarbleFloor, true);
    addBox(g, w + 0.06, 0.05, d + 0.06, 0, 0.54, 0, matGold);
    // Decorative gold vase
    const vaseBase = new THREE.Mesh(cylGeo, matGold);
    vaseBase.scale.set(0.14, 0.34, 0.14);
    vaseBase.position.set(-0.28, 0.78, 0);
    g.add(vaseBase);
    const vaseTop = new THREE.Mesh(sphereGeo, matGold);
    vaseTop.scale.set(0.19, 0.16, 0.19);
    vaseTop.position.set(-0.28, 0.84, 0);
    g.add(vaseTop);
    // Candle + glowing flame
    const candle = new THREE.Mesh(cylGeo, matSilver);
    candle.scale.set(0.06, 0.24, 0.06);
    candle.position.set(0.28, 0.72, 0.1);
    g.add(candle);
    const flame = new THREE.Mesh(flameGeo, matFlame);
    flame.scale.set(0.55, 0.55, 0.55);
    flame.position.set(0.28, 0.9, 0.1);
    g.add(flame);
    flickers.push({ flame, baseIntensity: 0, baseScaleY: 0.55, phase: rand() * Math.PI * 2 });
    return g;
  }

  // Grand Luxury Dining Table + 8 Velvet Gold-Trimmed Chairs + Candelabras
  function createDiningSet(): THREE.Group {
    const g = new THREE.Group();
    const tw = 2.4;
    const td = 6.2;
    // Ornate pedestal legs
    [-1.9, 1.9].forEach((tz) => {
      addBox(g, 1.2, 0.18, 0.85, 0, 0.09, tz, matGold);
      addBox(g, 0.6, 0.95, 0.55, 0, 0.6, tz, matDarkWood, true);
    });
    // Dark marble tabletop with gold border trim
    addBox(g, tw, 0.14, td, 0, 1.12, 0, matMarbleFloor, true);
    addBox(g, tw + 0.12, 0.08, td + 0.12, 0, 1.07, 0, matGold);

    // 2 Brass Candelabra centerpieces
    [-1.4, 1.4].forEach((cz) => {
      const stem = new THREE.Mesh(cylGeo, matGold);
      stem.scale.set(0.07, 0.62, 0.07);
      stem.position.set(0, 1.5, cz);
      g.add(stem);
      addBox(g, 0.52, 0.05, 0.06, 0, 1.72, cz, matGold);
      [-0.22, 0, 0.22].forEach((ox) => {
        const fl = new THREE.Mesh(flameGeo, matFlame);
        fl.scale.set(0.55, 0.6, 0.55);
        fl.position.set(ox, 1.92, cz);
        g.add(fl);
        flickers.push({ flame: fl, baseIntensity: 0, baseScaleY: 0.6, phase: rand() * Math.PI * 2 });
      });
    });

    // 8 High-back velvet dining chairs (4 per side)
    [-1, 1].forEach((side) => {
      [-2.1, -0.7, 0.7, 2.1].forEach((cz) => {
        const ch = new THREE.Group();
        ch.position.set(side * 1.55, 0, cz);
        ch.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        addBox(ch, 0.68, 0.1, 0.68, 0, 0.56, 0, matVelvetPurple, true);
        addBox(ch, 0.68, 0.92, 0.1, 0, 1.06, -0.3, matVelvetDeep, true);
        addBox(ch, 0.72, 0.06, 0.12, 0, 1.53, -0.3, matGold);
        [
          [-0.28, -0.28],
          [0.28, -0.28],
          [-0.28, 0.28],
          [0.28, 0.28],
        ].forEach(([lx, lz]) => {
          addBox(ch, 0.06, 0.54, 0.06, lx, 0.27, lz, matGold);
        });
        g.add(ch);
      });
    });
    return g;
  }

  // Floor-to-ceiling Designer Bookshelf filled with leather-bound volumes
  function createBookshelf(width = 4.4, height = 6.2): THREE.Group {
    const g = new THREE.Group();
    addBox(g, width, height, 0.68, 0, height / 2, 0, matDarkWood, true);
    addBox(g, width + 0.26, 0.28, 0.84, 0, height + 0.14, 0.04, matDarkWood);
    addBox(g, width + 0.3, 0.08, 0.88, 0, height - 0.02, 0.05, matGold);
    addBox(g, width + 0.16, 0.18, 0.78, 0, 0.09, 0.04, matGold);
    // Front books texture panel
    const shelfFace = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(width - 0.32, height - 0.62)),
      matBookshelf
    );
    shelfFace.position.set(0, height / 2 + 0.02, 0.355);
    g.add(shelfFace);
    return g;
  }

  // Indoor Potted Luxury Palm / Ornamental Plant
  function createIndoorPlant(scale = 1): THREE.Group {
    const g = new THREE.Group();
    const urn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.46 * scale, 0.3 * scale, 0.92 * scale, 14)),
      matCeramicPot
    );
    urn.position.y = 0.46 * scale;
    urn.castShadow = enableShadows;
    g.add(urn);
    const rim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.46 * scale, 0.045 * scale, 8, 18)),
      matGold
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.92 * scale;
    g.add(rim);

    // Sculpted layered arching leaves
    const leafGeo = trackGeo(new THREE.ConeGeometry(0.24 * scale, 1.35 * scale, 6));
    for (let i = 0; i < 9; i++) {
      const ang = (i / 9) * Math.PI * 2 + rand() * 0.25;
      const tilt = i < 3 ? 0.22 : 0.62;
      const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? matDarkLeaf : matDarkLeafAlt);
      leaf.position.set(Math.cos(ang) * 0.28 * scale, (1.42 + (i < 3 ? 0.28 : 0)) * scale, Math.sin(ang) * 0.28 * scale);
      leaf.rotation.z = -Math.cos(ang) * tilt;
      leaf.rotation.x = Math.sin(ang) * tilt;
      g.add(leaf);
    }
    return g;
  }

  // Gold-framed Oil Painting / Fine Art Wall Decoration
  function createFramedPainting(tex: THREE.Texture, w = 2.4, h = 3.2): THREE.Group {
    const g = new THREE.Group();
    addBox(g, w + 0.26, h + 0.26, 0.14, 0, 0, 0, matGold);
    addBox(g, w + 0.1, h + 0.1, 0.16, 0, 0, 0.01, matDarkWood);
    const art = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(w, h)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: tex,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    art.position.z = 0.105;
    g.add(art);
    return g;
  }

  // Tech Lab Triple-Monitor Luxury Workstation
  function createWorkstation(texIdx: number): THREE.Group {
    const g = new THREE.Group();
    // Sleek dark marble & gold desk
    addBox(g, 3.8, 0.1, 1.5, 0, 1.05, 0, matMarbleFloor, true);
    addBox(g, 3.86, 0.04, 1.56, 0, 1.0, 0, matGold);
    addBox(g, 0.14, 1.0, 1.2, -1.7, 0.5, 0, matStoneTrim);
    addBox(g, 0.14, 1.0, 1.2, 1.7, 0.5, 0, matStoneTrim);
    // Illuminated purple under-desk strip
    addBox(g, 3.2, 0.04, 0.06, 0, 0.96, 0.68, matStripPurple);

    // Primary centered monitor
    const mTex = textures.techMonitorTextures[texIdx % textures.techMonitorTextures.length];
    addBox(g, 2.15, 1.28, 0.08, 0, 1.92, -0.45, matStoneDark);
    addBox(g, 2.21, 0.04, 0.1, 0, 2.58, -0.45, matGold);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.04, 1.18)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: mTex,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    screen.position.set(0, 1.92, -0.39);
    screen.layers.set(1);
    screen.userData = { interactiveType: 'room', zone: 'skills' };
    g.add(screen);
    interactiveMeshes.push(screen);

    // Side angled dual monitors
    [-1, 1].forEach((side) => {
      const sTex = textures.techMonitorTextures[(texIdx + (side < 0 ? 1 : 2)) % textures.techMonitorTextures.length];
      const holder = new THREE.Group();
      holder.position.set(side * 1.48, 1.88, -0.2);
      holder.rotation.y = -side * 0.42;
      addBox(holder, 1.22, 0.86, 0.07, 0, 0, 0, matStoneDark);
      const sMesh = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(1.14, 0.76)),
        trackMat(
          new THREE.MeshBasicMaterial({
            map: sTex,
            toneMapped: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
          })
        )
      );
      sMesh.position.z = 0.05;
      holder.add(sMesh);
      g.add(holder);
    });

    // Keyboard & mouse slab
    addBox(g, 0.96, 0.04, 0.3, -0.1, 1.12, 0.3, matSilver);
    addBox(g, 0.14, 0.04, 0.22, 0.56, 1.12, 0.3, matGold);

    // Executive chair positioned in front
    const chair = new THREE.Group();
    chair.position.set(0, 0, 1.15);
    addBox(chair, 0.88, 0.14, 0.84, 0, 0.56, 0, matVelvetPurple, true);
    addBox(chair, 0.84, 1.05, 0.14, 0, 1.1, 0.38, matVelvetDeep, true);
    addBox(chair, 0.86, 0.06, 0.16, 0, 1.64, 0.38, matGold);
    const stem = new THREE.Mesh(cylGeo, matGold);
    stem.scale.set(0.06, 0.52, 0.06);
    stem.position.y = 0.26;
    chair.add(stem);
    g.add(chair);
    return g;
  }

  // Room Label plaque
  function createRoomSign(num: string, title: string, zone: PalaceZone): THREE.Group {
    const g = new THREE.Group();
    const tex = createRoomLabelTexture(num, title, maxAnisotropy);
    extraTextures.push(tex);
    const mat = trackMat(new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95 }));
    const plaque = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(4.2, 1.05)), mat);
    plaque.layers.set(1);
    plaque.userData = { interactiveType: 'room', zone };
    g.add(plaque);
    interactiveMeshes.push(plaque);
    return g;
  }

  // =========================================================================
  // 1. SKY DOME, FULL MOON, STARS & DRIFTING CLOUDS
  // =========================================================================
  const skyGeo = trackGeo(new THREE.SphereGeometry(260, 40, 28));
  const skyMat = trackMat(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x030510) },
        uMid: { value: new THREE.Color(0x0d1229) },
        uHorizon: { value: new THREE.Color(0x221d40) },
        uMoonDir: { value: new THREE.Vector3(36, 48, -110).normalize() },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uMoonDir;
        varying vec3 vWorldPos;
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
          col = mix(col, uTop, smoothstep(0.22, 0.78, h));

          // Soft atmospheric Mie scattering halo around moon
          float moonDot = max(dot(dir, uMoonDir), 0.0);
          col += vec3(0.45, 0.52, 0.85) * pow(moonDot, 10.0) * 0.26;
          col += vec3(0.85, 0.90, 1.0) * pow(moonDot, 96.0) * 0.42;

          // Subtle diagonal Milky Way stardust band across upper midnight sky
          float bandDist = abs(dir.y * 0.78 - dir.x * 0.52 + dir.z * 0.12 - 0.12);
          float band = smoothstep(0.32, 0.0, bandDist) * smoothstep(0.06, 0.35, h);
          float neb = vnoise(dir.xz * 7.5 + dir.y * 4.0) * 0.65 + vnoise(dir.xy * 15.0) * 0.35;
          col += vec3(0.26, 0.28, 0.52) * band * neb * 0.28;

          // Warm subtle twilight band hugging the distant mountain crest
          float hGlow = exp(-abs(h - 0.025) * 14.0);
          col += vec3(0.14, 0.11, 0.26) * hGlow;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  root.add(new THREE.Mesh(skyGeo, skyMat));

  const moonMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(24, 24)),
    trackMat(new THREE.MeshBasicMaterial({ map: textures.moonTexture, transparent: true, fog: false, depthWrite: false }))
  );
  moonMesh.position.set(36, 48, -110);
  moonMesh.lookAt(0, 6, 40);
  root.add(moonMesh);

  const moonHalo = new THREE.Sprite(
    trackMat(
      new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: 0xc2b2f5,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    )
  );
  moonHalo.position.set(36, 48, -112);
  moonHalo.scale.set(78, 78, 1);
  root.add(moonHalo);

  const starCount = 750;
  const starGeo = trackGeo(new THREE.OctahedronGeometry(0.24, 0));
  const starMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf4f2ff, fog: false }));
  const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < starCount; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = 0.08 + rand() * 0.44 * Math.PI;
    const r = 165 + rand() * 30;
    dummy.position.set(
      Math.cos(theta) * Math.sin(phi) * r,
      Math.cos(phi) * r + 14,
      Math.sin(theta) * Math.sin(phi) * r
    );
    const sc = 0.45 + rand() * 1.35;
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    stars.setMatrixAt(i, dummy.matrix);
    const tint = new THREE.Color().setHSL(0.72 + (rand() - 0.5) * 0.14, 0.25, 0.85 + rand() * 0.15);
    stars.setColorAt(i, tint);
  }
  stars.instanceMatrix.needsUpdate = true;
  if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
  stars.computeBoundingSphere();
  root.add(stars);

  const cloudPlaneGeo = trackGeo(new THREE.PlaneGeometry(88, 44));
  for (let i = 0; i < 16; i++) {
    const cm = new THREE.Mesh(
      cloudPlaneGeo,
      trackMat(
        new THREE.MeshBasicMaterial({
          map: textures.cloudTexture,
          color: i % 3 === 0 ? 0xe0e6fa : i % 3 === 1 ? 0xbec6e4 : 0x9fa8cc,
          transparent: true,
          opacity: 0.42 + rand() * 0.24,
          depthWrite: false,
          fog: false,
        })
      )
    );
    const ang = (i / 16) * Math.PI * 2;
    const dist = 108 + rand() * 44;
    const bx = i < 10 ? (rand() - 0.5) * 230 : Math.cos(ang) * dist;
    const bz = i < 10 ? -128 + rand() * 52 : Math.sin(ang) * dist;
    cm.position.set(bx, 34 + rand() * 34, bz);
    cm.lookAt(0, cm.position.y * 0.7, 0);
    cm.scale.set(0.85 + rand() * 0.75, 0.78 + rand() * 0.48, 1);
    root.add(cm);
    clouds.push({ mesh: cm, speed: 0.28 + rand() * 0.62, baseX: bx });

    // Internal cloud flash sprite for subtle moonlit lightning blooms
    if (i < 6) {
      const cfMat = trackMat(
        new THREE.SpriteMaterial({
          map: textures.glowSprite,
          color: 0xe6d6ff,
          transparent: true,
          opacity: 0.04,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
      );
      const cf = new THREE.Sprite(cfMat);
      cf.position.set(bx, cm.position.y + 1.5, bz + 3.0);
      cf.scale.set(42 + rand() * 22, 20 + rand() * 10, 1);
      root.add(cf);
      cloudFlashes.push({ sprite: cf, mat: cfMat, baseOpacity: 0.05, phase: rand() * 18 });
    }
  }

  // Jagged branching 3D sky lightning bolts hidden behind upper clouds until flash ticks
  const boltCoords = [
    [-38, 62, -78],
    [22, 66, -84],
    [-6, 68, -92],
    [48, 58, -70],
  ];
  boltCoords.forEach(([bx, by, bz], bi) => {
    const pts: THREE.Vector3[] = [];
    let cx = bx;
    let cy = by;
    for (let s = 0; s < 10; s++) {
      pts.push(new THREE.Vector3(cx, cy, bz + (rand() - 0.5) * 4));
      cx += (rand() - 0.5) * 9.5;
      cy -= 3.2 + rand() * 2.8;
    }
    const bGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(pts));
    const bMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xf4edff,
        transparent: true,
        opacity: 0,
        fog: false,
      })
    );
    const bolt = new THREE.Line(bGeo, bMat);
    root.add(bolt);
    lightningBolts.push({ line: bolt, mat: bMat, phase: bi * 5.2 + 1.8 });
  });

  // Sky flash light kept unattached to scene graph so WebGL stays lean & zero light-budget spikes occur
  const lightningLight = new THREE.PointLight(0xd9c2ff, 0, 160, 1.1);
  lightningLight.position.set(0, 56, -54);

  // Twinkling sparkling mist motes around upper clouds & spires
  const sparkCount = isSoftwareGl ? 110 : 240;
  const spPos = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) {
    const a = rand() * Math.PI * 2;
    const rad = 24 + rand() * 92;
    spPos[i * 3] = Math.cos(a) * rad;
    spPos[i * 3 + 1] = 24 + rand() * 44;
    spPos[i * 3 + 2] = Math.sin(a) * rad - 18;
  }
  const spGeo = trackGeo(new THREE.BufferGeometry());
  spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
  const spMat = trackMat(
    new THREE.PointsMaterial({
      map: textures.sparkleTexture,
      color: 0xf3ebff,
      size: 1.85,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  const cloudSparkles = new THREE.Points(spGeo, spMat);
  root.add(cloudSparkles);

  // =========================================================================
  // 2. MIDNIGHT LANDSCAPE, MOUNTAINS, PROMENADE, POOL & TREES
  // =========================================================================
  const ground = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(190, 48)), matGround);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  root.add(ground);

  // Continuous sculpted procedural mountain range terrain ring (jagged ridges, valleys & moonlit snow crests)
  const radSegs = 128;
  const ringSegs = 20;
  const innerR = 98;
  const outerR = 205;
  const mPositions: number[] = [];
  const mColors: number[] = [];
  const mIndices: number[] = [];

  const colBase = new THREE.Color(0x0b0d18);
  const colRock = new THREE.Color(0x1f243d);
  const colSnow = new THREE.Color(0x9fb0d6);
  const tmpCol = new THREE.Color();

  const ridgeNoise = (angle: number, t: number): number => {
    const a = angle;
    const n1 = Math.sin(a * 3.0 + 0.4) * 0.42 + Math.cos(a * 5.0 - 0.9) * 0.28;
    const n2 = Math.abs(Math.sin(a * 7.0 + t * 2.1 + 1.3)) * -0.45 + 0.45;
    const n3 = Math.abs(Math.sin(a * 13.0 - t * 3.4 + 0.5)) * -0.25 + 0.25;
    const n4 = Math.sin(a * 21.0 + t * 5.2) * 0.08 + Math.cos(a * 29.0 - t * 4.0) * 0.05;
    return n1 + n2 * 1.15 + n3 * 0.8 + n4;
  };

  for (let ir = 0; ir <= ringSegs; ir++) {
    const t = ir / ringSegs;
    const r = THREE.MathUtils.lerp(innerR, outerR, t);
    // Natural bell profile: rises smoothly from ground foothills to jagged mid-range crests then eases off
    const env = Math.pow(Math.sin(t * Math.PI), 0.72);
    for (let ia = 0; ia <= radSegs; ia++) {
      const a = (ia / radSegs) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      // Gently lower the front approach sightline so the landing camera always frames the palace clearly
      const frontOpen = z > 32 ? THREE.MathUtils.smoothstep(Math.abs(x), 18, 95) * 0.75 + 0.22 : 1.0;
      const backMajesty = z < -45 ? 1.25 : 0.95;
      const raw = Math.max(0, ridgeNoise(a, t) + 0.42);
      const sharpPeak = Math.pow(raw, 1.35);
      const y = ir === 0 || ir === ringSegs ? -1.8 : -0.6 + sharpPeak * env * 34.0 * frontOpen * backMajesty;
      mPositions.push(x, y, z);

      // Elevation-based rock to moonlit snow blending
      const hNorm = THREE.MathUtils.clamp((y + 0.4) / 36.0, 0, 1);
      if (hNorm < 0.46) {
        tmpCol.copy(colBase).lerp(colRock, hNorm / 0.46);
      } else {
        const snowFactor = THREE.MathUtils.smoothstep(hNorm, 0.48, 0.86);
        tmpCol.copy(colRock).lerp(colSnow, snowFactor);
      }
      mColors.push(tmpCol.r, tmpCol.g, tmpCol.b);
    }
  }

  for (let ir = 0; ir < ringSegs; ir++) {
    for (let ia = 0; ia < radSegs; ia++) {
      const a = ir * (radSegs + 1) + ia;
      const b = a + 1;
      const c = (ir + 1) * (radSegs + 1) + ia;
      const d = c + 1;
      mIndices.push(a, c, b, b, c, d);
    }
  }

  const mountainRangeGeo = trackGeo(new THREE.BufferGeometry());
  mountainRangeGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPositions, 3));
  mountainRangeGeo.setAttribute('color', new THREE.Float32BufferAttribute(mColors, 3));
  mountainRangeGeo.setIndex(mIndices);
  mountainRangeGeo.computeVertexNormals();

  const mountainRangeMat = trackMat(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.92,
      metalness: 0.05,
      flatShading: true,
    })
  );
  const mountainRange = new THREE.Mesh(mountainRangeGeo, mountainRangeMat);
  root.add(mountainRange);

  // Royal paved courtyard plaza & grand entry promenade with clean vertical separation (zero Z-fighting)
  addBox(root, 64, 0.08, 72, 0, 0.07, -4, matCourtyard, false, true);
  addBox(root, 9.6, 0.12, 52, 0, 0.13, 36, matCourtyard, false, true);
  addBox(root, 0.2, 0.16, 52, -4.85, 0.15, 36, matGold);
  addBox(root, 0.2, 0.16, 52, 4.85, 0.15, 36, matGold);

  addBox(root, 12.6, 0.34, 8.6, 0, 0.17, 25.5, matStoneTrim, false, true);
  const poolMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(11.4, 7.4)), matWater);
  poolMesh.rotation.x = -Math.PI / 2;
  poolMesh.position.set(0, 0.36, 25.5);
  poolMesh.receiveShadow = true;
  root.add(poolMesh);

  // Sculpted Royal Multi-Tier Courtyard Fountain with Sparkling Animated Water Jets!
  const fountain = new THREE.Group();
  fountain.position.set(0, 0.36, 25.5);
  const fBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.4, 1.85, 0.55, 16)), matStoneTrim);
  fBase.position.y = 0.275;
  fountain.add(fBase);
  const fBowl1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.35, 1.1, 0.42, 20)), matMarblePillar);
  fBowl1.position.y = 0.75;
  fountain.add(fBowl1);
  const fRim1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.35, 0.08, 8, 24)), matGold);
  fRim1.rotation.x = Math.PI / 2;
  fRim1.position.y = 0.96;
  fountain.add(fRim1);
  const fStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.45, 0.65, 1.35, 14)), matStoneTrim);
  fStem.position.y = 1.62;
  fountain.add(fStem);
  const fBowl2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.25, 0.5, 0.32, 16)), matMarblePillar);
  fBowl2.position.y = 2.38;
  fountain.add(fBowl2);
  const fRim2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.25, 0.06, 8, 20)), matGold);
  fRim2.rotation.x = Math.PI / 2;
  fRim2.position.y = 2.54;
  fountain.add(fRim2);
  const fSpire = new THREE.Mesh(coneGeo, matGold);
  fSpire.scale.set(0.28, 0.95, 0.28);
  fSpire.position.y = 3.0;
  fountain.add(fSpire);

  // Sparkling glowing water jet arcs
  const jetMat = trackMat(
    new THREE.MeshBasicMaterial({ color: 0xcae6ff, transparent: true, opacity: 0.72 })
  );
  for (let j = 0; j < 8; j++) {
    const ja = (j / 8) * Math.PI * 2;
    const jet = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.035, 0.08, 1.8, 8)), jetMat);
    jet.position.set(Math.cos(ja) * 0.78, 1.95, Math.sin(ja) * 0.78);
    jet.rotation.z = -Math.cos(ja) * 0.58;
    jet.rotation.x = Math.sin(ja) * 0.58;
    fountain.add(jet);
    waterJets.push(jet);
  }
  const topJet = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.14, 1.6, 8)), jetMat);
  topJet.position.y = 4.05;
  fountain.add(topJet);
  waterJets.push(topJet);

  const fountainGlow = new THREE.Sprite(
    trackMat(
      new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: 0xaed4ff,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );
  fountainGlow.position.y = 2.1;
  fountainGlow.scale.set(5.4, 5.4, 1);
  fountain.add(fountainGlow);
  root.add(fountain);

  // Monumental Royal Entrance Gate Archway ("HANAN IRFAN · HI")
  addBox(root, 13.6, 0.72, 1.35, 0, 6.95, 49, matStoneTrim, true);
  addBox(root, 14.0, 0.16, 1.5, 0, 7.36, 49, matGold);
  addBox(root, 14.0, 0.12, 1.5, 0, 6.56, 49, matGold);
  const gateSignMat = trackMat(new THREE.MeshBasicMaterial({ map: textures.gateSignTexture }));
  const gateSignFront = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.6, 1.44)), gateSignMat);
  gateSignFront.position.set(0, 8.15, 49.08);
  root.add(gateSignFront);
  const gateSignBack = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.6, 1.44)), gateSignMat);
  gateSignBack.position.set(0, 8.15, 48.92);
  gateSignBack.rotation.y = Math.PI;
  root.add(gateSignBack);
  addBox(root, 8.85, 1.62, 0.14, 0, 8.15, 49, matDarkWood);
  addBox(root, 9.0, 0.09, 0.22, 0, 8.98, 49, matGold);

  // Ornate Perimeter Royal Entry Gates & Low Stone Courtyard Balustrade
  [-1, 1].forEach((side) => {
    addBox(root, 1.45, 6.7, 1.45, side * 5.8, 3.35, 49, matStone, true);
    addBox(root, 1.72, 0.36, 1.72, side * 5.8, 6.75, 49, matGold);
    const gOrb = new THREE.Mesh(sphereGeo, matWarmGlass);
    gOrb.scale.setScalar(0.42);
    gOrb.position.set(side * 5.8, 7.3, 49);
    root.add(gOrb);
    addBox(root, 28, 1.15, 0.72, side * 20.5, 0.575, 49, matStoneDark, true);
    addBox(root, 28.2, 0.18, 0.88, side * 20.5, 1.24, 49, matStoneTrim);
    addBox(root, 28.2, 0.08, 0.92, side * 20.5, 1.36, 49, matGold);
    for (let p = 0; p < 14; p++) {
      addBox(root, 0.07, 1.35, 0.07, side * (8.0 + p * 1.9), 2.02, 49, matStoneTrim);
      const tip = new THREE.Mesh(coneGeo, matGold);
      tip.scale.set(0.09, 0.25, 0.09);
      tip.position.set(side * (8.0 + p * 1.9), 2.82, 49);
      root.add(tip);
    }
  });

  [14, 22, 31, 40].forEach((lz) => {
    const leftL = createLanternPedestal(false, 2.2);
    leftL.position.set(-6.1, 0, lz);
    root.add(leftL);
    const rightL = createLanternPedestal(false, 2.2);
    rightL.position.set(6.1, 0, lz);
    root.add(rightL);
  });

  // Ultra-Realistic Multi-Branch Estate Trees with Furrowed Bark & Alpha-Tested Leaf Cards (ALL 360°)
  const treeCoords: [number, number, number, boolean][] = [
    [-12, 16, 1.05, true], [12, 16, 1.08, true], [-16.5, 25, 1.25, false], [16.5, 25, 1.2, false],
    [-14, 35, 1.15, true], [14, 35, 1.18, true], [-23, 12, 1.35, false], [23, 12, 1.3, false],
    [-29, 23, 1.42, true], [29, 23, 1.4, true], [-26, 37, 1.28, false], [26, 37, 1.32, false],
    [-34, 6, 1.5, true], [34, 6, 1.48, true], [-37, 19, 1.38, false], [37, 19, 1.4, false],
    [-20, 44, 1.22, true], [20, 44, 1.24, true], [-33, -9, 1.55, false], [33, -9, 1.55, false],
    [-39, -23, 1.48, true], [39, -23, 1.48, true], [-35, -37, 1.52, false], [35, -37, 1.52, false],
    [-22, -49, 1.45, true], [22, -49, 1.45, true], [-13, -57, 1.52, false], [13, -57, 1.52, false],
    [0, -61, 1.65, false], [-36, -3, 1.35, true], [36, -3, 1.35, true],
  ];

  const branchGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.14, 1, 7));
  const twigGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.06, 1, 6));
  const leafCardGeo = trackGeo(new THREE.PlaneGeometry(3.2, 3.0));
  const cypressPlaneGeo = trackGeo(new THREE.PlaneGeometry(3.4, 9.6));

  treeCoords.forEach(([tx, tz, sc, isCypress]) => {
    const tg = new THREE.Group();
    tg.position.set(tx, 0, tz);

    const sh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(6.4 * sc, 6.4 * sc)), shadowMat);
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.06;
    tg.add(sh);

    // Flared root buttresses anchored firmly in the ground
    for (let r = 0; r < 4; r++) {
      const ra = (r / 4) * Math.PI * 2 + rand() * 0.4;
      const rootLeg = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11 * sc, 0.28 * sc, 0.95 * sc, 6)),
        matBark
      );
      rootLeg.position.set(Math.cos(ra) * 0.26 * sc, 0.38 * sc, Math.sin(ra) * 0.26 * sc);
      rootLeg.rotation.z = -Math.cos(ra) * 0.38;
      rootLeg.rotation.x = Math.sin(ra) * 0.38;
      tg.add(rootLeg);
    }

    if (isCypress) {
      // Realistic Tall Italian Cypress using tapered trunk + 4 crossed alpha-tested needle bough silhouettes
      const trunk = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.1 * sc, 0.28 * sc, 6.2 * sc, 8)),
        matBark
      );
      trunk.position.y = 3.1 * sc;
      trunk.castShadow = enableShadows;
      tg.add(trunk);

      const foliageGroup = new THREE.Group();
      foliageGroup.position.y = 5.4 * sc;
      for (let p = 0; p < 4; p++) {
        const card = new THREE.Mesh(cypressPlaneGeo, matCypressCard);
        card.rotation.y = (p * Math.PI) / 4;
        card.scale.set((0.88 + rand() * 0.2) * sc, (0.95 + rand() * 0.14) * sc, 1);
        card.castShadow = enableShadows;
        foliageGroup.add(card);
      }
      // Upper feathery cap
      for (let p = 0; p < 2; p++) {
        const tip = new THREE.Mesh(cypressPlaneGeo, matCypressCard);
        tip.position.y = 2.6 * sc;
        tip.rotation.y = (p * Math.PI) / 2 + 0.4;
        tip.scale.set(0.45 * sc, 0.55 * sc, 1);
        foliageGroup.add(tip);
      }
      tg.add(foliageGroup);
    } else {
      // Realistic Broadleaf Oak / Estate Tree: slightly bent trunk + primary limbs + secondary twigs + crossed botanical leaf cards!
      const leanX = (rand() - 0.5) * 0.22;
      const trunk = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.18 * sc, 0.36 * sc, 4.3 * sc, 9)),
        matBark
      );
      trunk.position.set(leanX * sc, 2.1 * sc, 0);
      trunk.rotation.z = -leanX * 0.28;
      trunk.castShadow = enableShadows;
      tg.add(trunk);

      const limbCount = 5;
      for (let b = 0; b < limbCount; b++) {
        const ang = (b / limbCount) * Math.PI * 2 + rand() * 0.4;
        const blen = (2.3 + rand() * 0.85) * sc;
        const limb = new THREE.Mesh(branchGeo, matBark);
        limb.scale.set(sc * 1.15, blen, sc * 1.15);
        limb.position.set(
          Math.cos(ang) * blen * 0.32 + leanX * sc,
          (3.65 + (b % 2) * 0.55) * sc,
          Math.sin(ang) * blen * 0.32
        );
        limb.rotation.z = -Math.cos(ang) * 0.72;
        limb.rotation.x = Math.sin(ang) * 0.72;
        limb.castShadow = enableShadows;
        tg.add(limb);

        // Secondary branching fork
        const twig = new THREE.Mesh(twigGeo, matBark);
        const tAng = ang + (b % 2 === 0 ? 0.55 : -0.55);
        twig.scale.set(sc, 1.45 * sc, sc);
        twig.position.set(
          Math.cos(ang) * 1.15 * sc + Math.cos(tAng) * 0.45 * sc,
          (4.65 + rand() * 0.65) * sc,
          Math.sin(ang) * 1.15 * sc + Math.sin(tAng) * 0.45 * sc
        );
        twig.rotation.z = -Math.cos(tAng) * 0.85;
        twig.rotation.x = Math.sin(tAng) * 0.85;
        tg.add(twig);

        // Crossed organic botanical leaf-cluster cards perched at each branch tip
        const tipX = Math.cos(ang) * 1.68 * sc + leanX * sc;
        const tipY = (4.85 + rand() * 1.15) * sc;
        const tipZ = Math.sin(ang) * 1.68 * sc;
        for (let k = 0; k < 3; k++) {
          const card = new THREE.Mesh(leafCardGeo, k === 2 ? matLeafCardMoon : matLeafCard);
          card.position.set(
            tipX + (rand() - 0.5) * 0.55 * sc,
            tipY + (rand() - 0.5) * 0.45 * sc,
            tipZ + (rand() - 0.5) * 0.55 * sc
          );
          card.rotation.set(
            (k === 2 ? 0.95 : 0.25) + (rand() - 0.5) * 0.4,
            ang + (k * Math.PI) / 3,
            (rand() - 0.5) * 0.35
          );
          const cs = (0.76 + rand() * 0.44) * sc;
          card.scale.set(cs, cs, 1);
          tg.add(card);
        }
      }

      // Lush layered center crown cards (soft moonlit silhouette)
      for (let c = 0; c < 4; c++) {
        const crown = new THREE.Mesh(leafCardGeo, c % 2 === 0 ? matLeafCard : matLeafCardMoon);
        crown.position.set(
          (rand() - 0.5) * 1.1 * sc,
          (5.85 + rand() * 1.25) * sc,
          (rand() - 0.5) * 1.1 * sc
        );
        crown.rotation.set(
          c === 3 ? -Math.PI / 2 + 0.35 : (rand() - 0.5) * 0.45,
          (c * Math.PI) / 4,
          (rand() - 0.5) * 0.35
        );
        const cs = (0.98 + rand() * 0.34) * sc;
        crown.scale.set(cs, cs, 1);
        tg.add(crown);
      }
    }

    root.add(tg);
    swayingTrees.push({ group: tg, phase: rand() * Math.PI * 2, amp: 0.009 + rand() * 0.009 });
  });

  // =========================================================================
  // 3. GRAND PALACE EXTERIOR FACADE, WINGS, TURRETS & ROTUNDA DOME
  // =========================================================================
  const palaceGroup = new THREE.Group();
  root.add(palaceGroup);

  addBox(palaceGroup, 50, 1.6, 42, 0, 0.8, -18, matStoneDark, false, true);
  // Lower exterior foundation trim slabs cleanly below interior marble floor top (y = 1.64) to prevent Z-fighting
  addBox(palaceGroup, 50.6, 0.24, 42.6, 0, 1.46, -18, matStoneTrim);
  addBox(palaceGroup, 15.6, 1.6, 6.2, 0, 0.8, 2.8, matStoneDark, false, true);
  addBox(palaceGroup, 16.0, 0.24, 6.6, 0, 1.46, 2.8, matGold);

  for (let i = 0; i < 8; i++) {
    const stepY = (i + 1) * (1.6 / 8);
    const stepZ = 11.2 - i * 0.72;
    const stepW = 12.6 - i * 0.35;
    addBox(palaceGroup, stepW, stepY, 0.76, 0, stepY / 2, stepZ, matStoneTrim, false, true);
  }
  [-6.8, 6.8].forEach((sx) => {
    addBox(palaceGroup, 1.15, 2.0, 6.2, sx, 1.0, 8.6, matStone, true, true);
    const pLantern = createLanternPedestal(false, 1.6);
    pLantern.scale.setScalar(0.8);
    pLantern.position.set(sx, 1.95, 10.6);
    palaceGroup.add(pLantern);
  });

  addBox(palaceGroup, 4.5, 13.0, 1.4, -4.5, 8.1, -0.2, matStone, true, true);
  addBox(palaceGroup, 4.5, 13.0, 1.4, 4.5, 8.1, -0.2, matStone, true, true);
  addBox(palaceGroup, 4.6, 6.4, 1.4, 0, 11.4, -0.2, matStone, true, true);

  addBox(palaceGroup, 0.55, 6.8, 1.7, -2.52, 5.0, 0.0, matStoneTrim);
  addBox(palaceGroup, 0.55, 6.8, 1.7, 2.52, 5.0, 0.0, matStoneTrim);
  addBox(palaceGroup, 5.9, 0.72, 1.9, 0, 8.45, 0.05, matStoneTrim);
  addBox(palaceGroup, 5.4, 0.14, 1.96, 0, 8.1, 0.08, matGold);

  const doorSpillLight = new THREE.PointLight(0xd9ab6e, 7.5, 18, 1.7);
  doorSpillLight.position.set(0, 4.6, 1.8);
  palaceGroup.add(doorSpillLight);

  [-5.6, -3.1, 3.1, 5.6].forEach((px) => {
    const col = createColumn(11.4, 1.05);
    col.position.set(px, 1.6, 4.1);
    palaceGroup.add(col);
  });

  addBox(palaceGroup, 14.2, 1.25, 5.6, 0, 13.5, 2.1, matStoneTrim, true);
  addBox(palaceGroup, 14.6, 0.25, 6.0, 0, 14.22, 2.1, matGold);

  const pedShape = new THREE.Shape();
  pedShape.moveTo(-7.2, 0);
  pedShape.lineTo(0, 3.4);
  pedShape.lineTo(7.2, 0);
  pedShape.closePath();
  const pediment = new THREE.Mesh(
    trackGeo(new THREE.ExtrudeGeometry(pedShape, { depth: 1.4, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.18, bevelSegments: 2 })),
    matStone
  );
  pediment.position.set(0, 14.3, 3.3);
  pediment.castShadow = enableShadows;
  palaceGroup.add(pediment);

  const crestMesh = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(1.15, 32)),
    trackMat(new THREE.MeshBasicMaterial({ map: textures.crestTexture }))
  );
  crestMesh.position.set(0, 15.65, 4.92);
  palaceGroup.add(crestMesh);

  // Illuminated Royal "HANAN IRFAN" Facade Frieze Sign above Front Entrance!
  const frontSignFrame = new THREE.Group();
  frontSignFrame.position.set(0, 13.52, 5.05);
  addBox(frontSignFrame, 9.6, 1.85, 0.22, 0, 0, -0.06, matDarkWood, true);
  addBox(frontSignFrame, 9.76, 0.08, 0.28, 0, 0.96, 0, matGold);
  addBox(frontSignFrame, 9.76, 0.08, 0.28, 0, -0.96, 0, matGold);
  const frontSignMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(9.3, 1.66)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: textures.facadeSignTexture,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    )
  );
  frontSignMesh.position.z = 0.12;
  frontSignFrame.add(frontSignMesh);
  palaceGroup.add(frontSignFrame);

  const centerTopWin = createArchedWindow(2.6, 4.2);
  centerTopWin.position.set(0, 9.1, 0.56);
  palaceGroup.add(centerTopWin);

  [-15.2, 15.2].forEach((wx) => {
    addBox(palaceGroup, 17.0, 11.4, 2.2, wx, 7.3, -1.3, matStone, true, true);
    addBox(palaceGroup, 17.4, 0.45, 2.7, wx, 7.2, -1.2, matStoneTrim);
    addBox(palaceGroup, 17.6, 0.65, 2.9, wx, 13.1, -1.2, matStoneTrim);
    addBox(palaceGroup, 17.7, 0.16, 3.0, wx, 13.48, -1.2, matGold);

    const mansard = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(6.8, 9.4, 3.6, 4)), matSlateRoof);
    mansard.rotation.y = Math.PI / 4;
    mansard.scale.set(1.38, 1, 0.55);
    mansard.position.set(wx, 15.25, -3.5);
    palaceGroup.add(mansard);

    [-5.0, 0, 5.0].forEach((bx) => {
      const wLow = createArchedWindow(2.0, 3.9);
      wLow.position.set(wx + bx, 2.45, -0.15);
      palaceGroup.add(wLow);
      const wHigh = createArchedWindow(1.85, 3.4);
      wHigh.position.set(wx + bx, 8.2, -0.15);
      palaceGroup.add(wHigh);
      addBox(palaceGroup, 0.55, 11.0, 0.45, wx + bx + (bx < 0 ? 2.5 : -2.5), 7.3, -0.05, matStoneTrim);
    });
  });

  const turretGeo = trackGeo(new THREE.CylinderGeometry(3.2, 3.55, 14.5, 8));
  const spireGeo = trackGeo(new THREE.ConeGeometry(4.0, 9.8, 8));
  [
    [-23.6, -0.8, 1.0],
    [23.6, -0.8, 1.0],
    [-23.6, -35.5, 0.96],
    [23.6, -35.5, 0.96],
  ].forEach(([tx, tz, sc]) => {
    const tg = new THREE.Group();
    tg.position.set(tx, 1.6, tz);
    tg.scale.setScalar(sc);
    const body = new THREE.Mesh(turretGeo, matStone);
    body.position.y = 7.25;
    body.castShadow = enableShadows;
    tg.add(body);
    const ring = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.75, 3.75, 0.72, 8)), matStoneTrim);
    ring.position.y = 14.5;
    tg.add(ring);
    const goldRing = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.85, 3.85, 0.16, 8)), matGold);
    goldRing.position.y = 14.92;
    tg.add(goldRing);
    const roof = new THREE.Mesh(spireGeo, matSlateRoof);
    roof.position.y = 19.75;
    roof.castShadow = enableShadows;
    tg.add(roof);
    const finial = new THREE.Mesh(cylGeo, matGold);
    finial.scale.set(0.08, 3.2, 0.08);
    finial.position.y = 26.0;
    tg.add(finial);
    const orb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 10, 10)), matVioletMetal);
    orb.position.y = 27.6;
    tg.add(orb);
    const tw = createArchedWindow(1.15, 2.75);
    tw.position.set(0, 8.8, tz > -10 ? 3.25 : -3.25);
    if (tz < -10) tw.rotation.y = Math.PI;
    tg.add(tw);
    palaceGroup.add(tg);
  });

  const domeGroup = new THREE.Group();
  domeGroup.position.set(0, 14.0, -7.5);
  palaceGroup.add(domeGroup);
  const drum = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(6.4, 6.8, 4.2, 16)), matStone);
  drum.position.y = 2.1;
  domeGroup.add(drum);
  const drumTrim = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(6.85, 6.85, 0.35, 16)), matGold);
  drumTrim.position.y = 4.2;
  domeGroup.add(drumTrim);
  const clerestory = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(6.45, 6.45, 1.35, 16)), matWindowGlow);
  clerestory.position.y = 2.6;
  domeGroup.add(clerestory);

  const domePts: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    domePts.push(new THREE.Vector2(Math.max(0.15, Math.cos(t * Math.PI * 0.48) * 6.5), Math.sin(t * Math.PI * 0.5) * 6.4));
  }
  const domeMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(domePts, 24)), matSlateRoof);
  domeMesh.position.y = 4.3;
  domeMesh.castShadow = enableShadows;
  domeGroup.add(domeMesh);

  const cupola = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.15, 1.35, 2.2, 10)), matWindowGlow);
  cupola.position.y = 11.4;
  domeGroup.add(cupola);
  const cupolaCap = new THREE.Mesh(coneGeo, matGold);
  cupolaCap.scale.set(1.5, 2.4, 1.5);
  cupolaCap.position.y = 13.7;
  domeGroup.add(cupolaCap);
  const topSpire = new THREE.Mesh(cylGeo, matGold);
  topSpire.scale.set(0.09, 3.6, 0.09);
  topSpire.position.y = 16.5;
  domeGroup.add(topSpire);

  // === COMPLETE 360° EXTERIOR: REAR FACADE, SIDE FACADES, BALCONIES & TERRACE ===
  // Exterior Rear Wall (offset cleanly outside interior boiserie wall to prevent Z-fighting)
  addBox(palaceGroup, 46.2, 12.2, 1.2, 0, 7.7, -39.95, matStone, true, true);
  addBox(palaceGroup, 46.8, 0.45, 1.6, 0, 7.4, -40.05, matStoneTrim);
  addBox(palaceGroup, 47.0, 0.65, 1.8, 0, 13.7, -40.05, matStoneTrim);
  addBox(palaceGroup, 47.2, 0.16, 1.9, 0, 14.08, -40.05, matGold);
  // Rear arched windows across both stories
  [-17, -11, 11, 17].forEach((rx) => {
    const rw1 = createArchedWindow(1.9, 3.7);
    rw1.position.set(rx, 2.5, -40.1);
    rw1.rotation.y = Math.PI;
    palaceGroup.add(rw1);
    const rw2 = createArchedWindow(1.8, 3.3);
    rw2.position.set(rx, 8.2, -40.1);
    rw2.rotation.y = Math.PI;
    palaceGroup.add(rw2);
  });
  // Rear Portico Terrace + 4 Columns + Pediment + Crest + Sign
  addBox(palaceGroup, 14.2, 1.6, 5.2, 0, 0.8, -42.0, matStoneDark, false, true);
  [-5.2, -2.8, 2.8, 5.2].forEach((rx) => {
    const rc = createColumn(11.4, 0.96);
    rc.position.set(rx, 1.6, -43.2);
    palaceGroup.add(rc);
  });
  addBox(palaceGroup, 13.6, 1.2, 4.6, 0, 13.5, -41.4, matStoneTrim, true);
  addBox(palaceGroup, 14.0, 0.22, 4.9, 0, 14.2, -41.4, matGold);
  const rearSignMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(8.8, 1.56)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: textures.facadeSignTexture,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    )
  );
  rearSignMesh.position.set(0, 13.52, -43.92);
  rearSignMesh.rotation.y = Math.PI;
  palaceGroup.add(rearSignMesh);
  for (let i = 0; i < 6; i++) {
    addBox(palaceGroup, 11.4 - i * 0.4, (i + 1) * (1.6 / 6), 0.72, 0, ((i + 1) * (1.6 / 6)) / 2, -46.8 + i * 0.68, matStoneTrim);
  }

  // Exterior Left & Right Side Wing Facades (offset cleanly outside interior boiserie walls — zero Z-fighting!)
  [-1, 1].forEach((side) => {
    const sx = side * 23.25;
    addBox(palaceGroup, 1.4, 12.2, 34.4, sx, 7.7, -18.5, matStone, true, true);
    addBox(palaceGroup, 1.75, 0.45, 34.8, sx + side * 0.12, 7.4, -18.5, matStoneTrim);
    addBox(palaceGroup, 1.9, 0.65, 35.0, sx + side * 0.16, 13.7, -18.5, matStoneTrim);
    addBox(palaceGroup, 2.0, 0.16, 35.2, sx + side * 0.2, 14.08, -18.5, matGold);
    // Side mansard roof trim
    const sRoof = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.2, 2.6, 34.4)), matSlateRoof);
    sRoof.position.set(side * 20.1, 15.25, -18.5);
    palaceGroup.add(sRoof);
    [-28, -21, -14, -7].forEach((sz) => {
      const sw1 = createArchedWindow(1.9, 3.7);
      sw1.position.set(sx + side * 0.76, 2.5, sz);
      sw1.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      palaceGroup.add(sw1);
      const sw2 = createArchedWindow(1.75, 3.2);
      sw2.position.set(sx + side * 0.76, 8.2, sz);
      sw2.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      palaceGroup.add(sw2);
      // Decorative Juliette balcony under upper window
      addBox(palaceGroup, 1.15, 0.18, 2.8, sx + side * 1.18, 8.05, sz, matStoneTrim);
      addBox(palaceGroup, 0.08, 0.75, 2.7, sx + side * 1.68, 8.48, sz, matGold);
    });
  });

  // Main Roof Terrace Slab cleanly above interior ceiling (zero Z-fighting!)
  addBox(palaceGroup, 45.4, 0.45, 38.4, 0, 14.32, -19.8, matSlateRoof);

  // =========================================================================
  // 4. INTERACTIVE DOUBLE ROYAL PALACE DOORS (Black Walnut + Silver & Gold)
  // =========================================================================
  const doorHeight = 6.5;
  const doorLeafW = 2.22;
  function buildDoorLeaf(side: -1 | 1): THREE.Group {
    const pivot = new THREE.Group();
    pivot.position.set(side * 2.25, 1.62, 0.15);
    const cx = -side * (doorLeafW / 2);
    addBox(pivot, doorLeafW, doorHeight, 0.24, cx, doorHeight / 2, 0, matDarkWood, true, true);
    addBox(pivot, doorLeafW - 0.14, 0.14, 0.29, cx, doorHeight - 0.15, 0, matGold);
    addBox(pivot, doorLeafW - 0.14, 0.14, 0.29, cx, 0.15, 0, matGold);
    addBox(pivot, 0.12, doorHeight, 0.29, -side * 0.12, doorHeight / 2, 0, matGold);
    addBox(pivot, 0.12, doorHeight, 0.29, -side * (doorLeafW - 0.08), doorHeight / 2, 0, matGold);

    [1.45, 3.4, 5.2].forEach((py) => {
      addBox(pivot, 1.48, 1.38, 0.3, cx, py, 0, matStoneDark);
      addBox(pivot, 1.56, 0.06, 0.32, cx, py + 0.71, 0, matGold);
      addBox(pivot, 1.56, 0.06, 0.32, cx, py - 0.71, 0, matGold);
    });

    // Embossed gold "HI" royal crest medallion pushed cleanly clear of door trim (zero Z-fighting)
    const doorMed = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.46, 24)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: textures.doorCrestTexture,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    doorMed.position.set(cx, 5.2, 0.24);
    pivot.add(doorMed);

    const handleX = -side * (doorLeafW - 0.36);
    const rosette = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.1, 12)), matGold);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(handleX, 2.55, 0.18);
    pivot.add(rosette);
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.19, 0.036, 8, 18)), matGold);
    ring.position.set(handleX, 2.32, 0.24);
    pivot.add(ring);
    return pivot;
  }

  const leftDoorPivot = buildDoorLeaf(-1);
  const rightDoorPivot = buildDoorLeaf(1);
  palaceGroup.add(leftDoorPivot);
  palaceGroup.add(rightDoorPivot);

  const doorHitBox = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(5.2, 6.8, 1.2)),
    trackMat(new THREE.MeshBasicMaterial({ visible: false, depthWrite: false }))
  );
  doorHitBox.position.set(0, 4.9, 0.4);
  doorHitBox.layers.set(1);
  doorHitBox.userData = { interactiveType: 'doors' };
  palaceGroup.add(doorHitBox);
  interactiveMeshes.push(doorHitBox);

  // =========================================================================
  // 5. FULLY FURNISHED LUXURY PALACE INTERIOR (5 ROYAL PORTFOLIO ROOMS)
  // Floor top surface: y = 1.64 | Ceiling: y = 13.6
  // =========================================================================
  const interior = new THREE.Group();
  root.add(interior);

  // Polished dark marble floor with subtle gold & silver veins
  addBox(interior, 44, 0.08, 39, 0, 1.6, -19.5, matMarbleFloor, false, true);

  // Coffered ornamental ceiling with gold trim
  addBox(interior, 44, 0.6, 39, 0, 13.7, -19.5, matCeilingCoffer);

  // Boiserie paneled interior perimeter walls
  addBox(interior, 0.8, 12.2, 39, -22, 7.6, -19.5, matBoiserie);
  addBox(interior, 0.8, 12.2, 39, 22, 7.6, -19.5, matBoiserie);
  addBox(interior, 44, 12.2, 0.8, 0, 7.6, -38.8, matBoiserie);

  // Rear gallery glowing curtained window
  const rearWin = createCurtainedWindow(5.8, 8.6);
  rearWin.position.set(0, 2.8, -38.05);
  interior.add(rearWin);

  // Ceiling structural beams + gold & purple cove LED lines
  [-6, -12, -18, -24, -30, -35].forEach((bz) => {
    addBox(interior, 43, 0.45, 0.55, 0, 13.2, bz, matStoneTrim);
    addBox(interior, 36, 0.06, 0.12, 0, 12.96, bz + 0.34, bz === -12 || bz === -30 ? matStripGold : matStripPurple);
  });

  // Grand Hall Central Compass Medallion & Royal Runner Carpet (clean vertical gaps — zero Z-fighting or glare!)
  const medMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.marbleInlayAlbedo,
      transparent: true,
      depthWrite: false,
      roughness: 0.78,
      metalness: 0.12,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  const medallion = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.2, 8.2)), medMat);
  medallion.rotation.x = -Math.PI / 2;
  medallion.position.set(0, 1.692, -8.8);
  interior.add(medallion);

  addBox(interior, 3.6, 0.025, 35, 0, 1.662, -18.5, matCarpetRunner, false, true);
  addBox(interior, 0.12, 0.032, 35, -1.84, 1.668, -18.5, matGold);
  addBox(interior, 0.12, 0.032, 35, 1.84, 1.668, -18.5, matGold);

  // Grand Hall Colonnade Fluted Pillars
  [-4.8, 4.8].forEach((px) => {
    [-4.5, -9.8, -15.0, -22.5, -28.0, -33.5].forEach((pz) => {
      const pCol = createColumn(11.6, 0.78);
      pCol.position.set(px, 1.64, pz);
      interior.add(pCol);
    });
  });

  // Divider Archway Wall separating Executive Hall from Rear Wings (z = -18.5)
  addBox(interior, 14, 12, 0.6, -14.5, 7.6, -18.5, matBoiserie);
  addBox(interior, 14, 12, 0.6, 14.5, 7.6, -18.5, matBoiserie);
  addBox(interior, 15, 4.2, 0.65, 0, 11.4, -18.5, matBoiserie);
  addBox(interior, 0.36, 7.8, 0.85, -7.2, 5.5, -18.5, matGold);
  addBox(interior, 0.36, 7.8, 0.85, 7.2, 5.5, -18.5, matGold);
  addBox(interior, 14.8, 0.36, 0.85, 0, 9.35, -18.5, matGold);

  // Mezzanine Balcony & Grand Bifurcated Staircases with Silver/Gold Balusters!
  [-1, 1].forEach((side) => {
    addBox(interior, 10.6, 0.42, 4.4, side * 16.5, 6.2, -16.2, matStoneTrim);
    addBox(interior, 10.6, 0.1, 4.5, side * 16.5, 6.45, -16.2, matGold);
    // Balcony handrail
    addBox(interior, 10.6, 0.1, 0.16, side * 16.5, 7.45, -14.1, matGold);
    // Balusters across mezzanine
    for (let b = 0; b < 11; b++) {
      addBox(interior, 0.08, 0.96, 0.08, side * (11.5 + b * 0.98), 6.95, -14.1, matSilver);
    }
    // Sweeping staircase flight with risers & balusters
    for (let s = 0; s < 11; s++) {
      const sy = 1.64 + (s + 1) * (4.55 / 11);
      const sx = side * (7.8 + s * 0.42);
      addBox(interior, 0.48, 0.24, 2.25, sx, sy, -16.4, matStoneTrim, true);
      addBox(interior, 0.48, 0.04, 2.28, sx, sy + 0.14, -16.4, matGold);
      addBox(interior, 0.06, 0.92, 0.06, sx, sy + 0.58, -15.35, matSilver);
    }
    // Angled gold stair handrail
    const rail = addBox(interior, 5.4, 0.09, 0.12, side * 9.9, 4.95, -15.35, matGold);
    rail.rotation.z = side * 0.78;
  });

  // Grand Chandeliers hanging across Executive Hall & Projects Gallery
  const mainChandelier = createChandelier(1.2);
  mainChandelier.position.set(0, 12.15, -9.2);
  interior.add(mainChandelier);
  chandeliers.push(mainChandelier);

  const galleryChandelier = createChandelier(1.0);
  galleryChandelier.position.set(0, 12.15, -28.0);
  interior.add(galleryChandelier);
  chandeliers.push(galleryChandelier);

  // Room 00 Executive Hall: Grand Hall Main Architectural Showcase Frame (Static HI Display — Click to Open About Me!)
  const grandHallFrame = createGrandHallMainFrame(maxAnisotropy, isSoftwareGl);
  const execFrame = new THREE.Group();
  execFrame.position.set(0, 7.35, -17.55);
  // Heavy brushed obsidian & champagne gold architectural bezel
  addBox(execFrame, 9.2, 5.2, 0.28, 0, 0, -0.09, matStoneDark, true);
  addBox(execFrame, 9.46, 0.16, 0.38, 0, 2.66, 0, matGold);
  addBox(execFrame, 9.46, 0.16, 0.38, 0, -2.66, 0, matGold);
  addBox(execFrame, 0.16, 5.46, 0.38, -4.65, 0, 0, matGold);
  addBox(execFrame, 0.16, 5.46, 0.38, 4.65, 0, 0, matGold);
  addBox(execFrame, 8.6, 0.05, 0.12, 0, -2.76, 0.16, matStripGold);

  const execScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(8.92, 5.02)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: grandHallFrame.texture,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    )
  );
  execScreen.position.z = 0.13;
  execScreen.layers.set(1);
  execScreen.userData = { interactiveType: 'led-about', zone: 'about' };
  execFrame.add(execScreen);
  interactiveMeshes.push(execScreen);
  interior.add(execFrame);

  // Executive Hall Luxury Furniture placed cleanly clear of the 3 visible library bookshelves
  [-7.2, 7.2].forEach((sx, si) => {
    const sofa = createLuxurySofa(3.2);
    sofa.position.set(sx, 1.64, -6.6);
    sofa.rotation.y = si === 0 ? Math.PI / 2 : -Math.PI / 2;
    interior.add(sofa);

    const ct = createCoffeeTable(1.6, 0.92);
    ct.position.set(sx + (si === 0 ? 1.5 : -1.5), 1.64, -6.6);
    ct.rotation.y = Math.PI / 2;
    interior.add(ct);
  });

  // Indoor potted palms beside the grand colonnade entrance
  [
    [-3.6, -2.2], [3.6, -2.2], [-3.6, -15.2], [3.6, -15.2],
  ].forEach(([px, pz]) => {
    const plant = createIndoorPlant(1.22);
    plant.position.set(px, 1.64, pz);
    interior.add(plant);
  });

  // Illuminated wall sconces across perimeter walls
  [-6.5, -13.5, -24.5, -31.5].forEach((wz) => {
    const scL = createWallSconce();
    scL.position.set(-21.55, 5.2, wz);
    scL.rotation.y = Math.PI / 2;
    interior.add(scL);
    const scR = createWallSconce();
    scR.position.set(21.55, 5.2, wz);
    scR.rotation.y = -Math.PI / 2;
    interior.add(scR);
  });

  // Royal Hanging "HI" Silk Tapestry Banners Suspended Between Colonnade Pillars
  [-4.8, 4.8].forEach((bx, bi) => {
    [-7.1, -12.4, -25.2].forEach((bz) => {
      const ban = new THREE.Group();
      ban.position.set(bx + (bi === 0 ? 0.55 : -0.55), 9.65, bz);
      ban.rotation.y = bi === 0 ? Math.PI / 2 : -Math.PI / 2;
      const rod = new THREE.Mesh(cylGeo, matGold);
      rod.scale.set(0.045, 1.45, 0.045);
      rod.rotation.z = Math.PI / 2;
      rod.position.y = 1.25;
      ban.add(rod);
      const fabric = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(1.22, 2.55)),
        trackMat(new THREE.MeshStandardMaterial({ map: textures.bannerTexture, roughness: 0.88, side: THREE.DoubleSide }))
      );
      ban.add(fabric);
      interior.add(ban);
    });
  });

  // Gold Stanchions with Velvet Ropes lining the Grand Hall Carpet Runner
  [-2.2, 2.2].forEach((sx) => {
    [-3.6, -7.2, -10.8, -14.4].forEach((sz, si) => {
      const post = new THREE.Group();
      post.position.set(sx, 1.64, sz);
      const base = new THREE.Mesh(cylGeo, matGold);
      base.scale.set(0.22, 0.08, 0.22);
      base.position.y = 0.04;
      post.add(base);
      const shaft = new THREE.Mesh(cylGeo, matGold);
      shaft.scale.set(0.04, 1.05, 0.04);
      shaft.position.y = 0.56;
      post.add(shaft);
      const knob = new THREE.Mesh(sphereGeo, matGold);
      knob.scale.setScalar(0.08);
      knob.position.y = 1.12;
      post.add(knob);
      interior.add(post);
      if (si < 3) {
        const rope = addBox(interior, 0.06, 0.06, 3.55, sx, 2.48, sz - 1.8, matVelvetPurple);
        rope.castShadow = false;
      }
    });
  });

  // Black-Lacquer Royal Grand Piano in Executive Hall (south-east showcase corner)
  const piano = new THREE.Group();
  piano.position.set(10.8, 1.64, -12.6);
  piano.rotation.y = -Math.PI * 0.72;
  // Curved lacquer body
  addBox(piano, 2.4, 0.38, 1.85, 0, 1.08, 0, matStoneDark, true);
  addBox(piano, 1.35, 0.38, 1.45, -0.75, 1.08, 0.45, matStoneDark, true);
  // Gold perimeter trim & propped open lid
  addBox(piano, 2.44, 0.05, 1.88, 0, 1.28, 0, matGold);
  const lid = addBox(piano, 2.38, 0.05, 1.75, 0, 1.78, -0.25, matStoneDark, true);
  lid.rotation.x = 0.46;
  // Keyboard tray & ivory keys
  addBox(piano, 1.65, 0.14, 0.44, 0.25, 0.96, 1.08, matStoneDark);
  addBox(piano, 1.54, 0.06, 0.28, 0.25, 1.04, 1.12, matStripSilver);
  // 3 Gold-tipped turned legs + bench
  [
    [0.95, 0.78],
    [-0.95, 0.78],
    [-0.85, -0.78],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(cylGeo, matGold);
    leg.scale.set(0.08, 0.96, 0.08);
    leg.position.set(lx, 0.48, lz);
    piano.add(leg);
  });
  addBox(piano, 1.15, 0.56, 0.48, 0.25, 0.28, 1.85, matVelvetDeep, true);
  addBox(piano, 1.18, 0.06, 0.52, 0.25, 0.58, 1.85, matGold);
  interior.add(piano);

  // Ornate Walnut Grandfather Clock beside the left grand staircase
  const clockCase = new THREE.Group();
  clockCase.position.set(-10.4, 1.64, -14.2);
  addBox(clockCase, 0.92, 3.85, 0.62, 0, 1.925, 0, matDarkWood, true);
  addBox(clockCase, 1.06, 0.24, 0.72, 0, 3.92, 0, matGold);
  const dial = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.32, 20)), matWarmGlass);
  dial.position.set(0, 3.2, 0.325);
  clockCase.add(dial);
  const pendulum = new THREE.Mesh(cylGeo, matGold);
  pendulum.scale.set(0.04, 1.15, 0.04);
  pendulum.position.set(0, 1.75, 0.32);
  clockCase.add(pendulum);
  interior.add(clockCase);

  // Room Signposts pointing into every chamber
  const signAbout = createRoomSign('01', 'Executive Hall & Bio', 'about');
  signAbout.position.set(-9.6, 5.2, -5.8);
  signAbout.rotation.y = Math.PI / 3;
  interior.add(signAbout);

  const signSkills = createRoomSign('02', 'Technology Lab', 'skills');
  signSkills.position.set(9.6, 5.2, -5.8);
  signSkills.rotation.y = -Math.PI / 3;
  interior.add(signSkills);

  const signProjects = createRoomSign('03', 'Projects Gallery', 'projects');
  signProjects.position.set(0, 10.95, -17.75);
  interior.add(signProjects);

  const signExp = createRoomSign('04', 'Achievements Hall', 'experience');
  signExp.position.set(-12.2, 5.2, -22.2);
  signExp.rotation.y = Math.PI / 3;
  interior.add(signExp);

  const signContact = createRoomSign('05', 'Executive Office', 'contact');
  signContact.position.set(12.2, 5.2, -22.2);
  signContact.rotation.y = -Math.PI / 3;
  interior.add(signContact);

  // -------------------------------------------------------------------------
  // INTERACTIVE GRAND HALL BOOKSHELVES: VISIBLE CLICKABLE PROJECT & SKILL BOOKS!
  // -------------------------------------------------------------------------
  const bookCoverColors = ['#1b162e', '#231c3c', '#1e1b35', '#291f40'];
  const bookBodyGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.92, 0.56));
  const bookPagesMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xede3cc, roughness: 0.9 }));

  function buildInteractiveLibraryShelf(
    headerTitle: string,
    headerSub: string,
    items: { id: string; badge: string; title: string; kind: 'project' | 'skill' | 'about' }[],
    shelfX: number,
    shelfZ: number,
    rotY: number,
    compactRows = false
  ) {
    const sg = new THREE.Group();
    sg.position.set(shelfX, 1.64, shelfZ);
    sg.rotation.y = rotY;

    const shelfW = compactRows ? 6.8 : 5.4;
    const shelfH = compactRows ? 1.68 : 5.2;
    const shelfD = 0.92;
    // Sleek obsidian marble & brushed champagne-gold architectural gallery shelving
    addBox(sg, shelfW, shelfH, 0.14, 0, shelfH / 2, -shelfD / 2 + 0.08, matStoneDark, true);
    addBox(sg, 0.22, shelfH, shelfD, -shelfW / 2 + 0.11, shelfH / 2, 0, matMarblePillar, true);
    addBox(sg, 0.22, shelfH, shelfD, shelfW / 2 - 0.11, shelfH / 2, 0, matMarblePillar, true);
    addBox(sg, shelfW + 0.28, 0.18, shelfD + 0.16, 0, shelfH + 0.09, 0.04, matMarblePillar);
    addBox(sg, shelfW + 0.34, 0.08, shelfD + 0.24, 0, shelfH - 0.02, 0.05, matGold);
    addBox(sg, shelfW + 0.18, 0.16, shelfD + 0.1, 0, 0.08, 0.03, matGold);

    // Illuminated HI shelf header sign mounted directly above bookcase
    const hTex = createShelfHeaderTexture(headerTitle, headerSub, maxAnisotropy);
    extraTextures.push(hTex);
    const signW = compactRows ? 5.6 : 4.9;
    const signY = compactRows ? shelfH + 0.44 : shelfH + 0.72;
    addBox(sg, signW, 0.66, 0.14, 0, signY, 0.1, matStoneDark);
    addBox(sg, signW + 0.12, 0.06, 0.2, 0, signY + 0.36, 0.12, matGold);
    const hMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(signW - 0.18, 0.56)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: hTex,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    hMesh.position.set(0, signY, 0.2);
    sg.add(hMesh);

    const rowsCount = compactRows ? 1 : 3;
    const shelfYLevels = compactRows ? [0.28] : [0.68, 2.15, 3.62];
    shelfYLevels.forEach((sy) => {
      addBox(sg, shelfW - 0.32, 0.12, shelfD - 0.06, 0, sy, 0, matMarblePillar, true);
      addBox(sg, shelfW - 0.32, 0.035, shelfD - 0.04, 0, sy + 0.075, 0.01, matGold);
    });

    const perRow = Math.ceil(items.length / rowsCount);
    items.forEach((item, idx) => {
      const rIdx = Math.min(rowsCount - 1, Math.floor(idx / perRow));
      const cIdx = idx - rIdx * perRow;
      const colsThisRow = rIdx === rowsCount - 1 ? items.length - rIdx * perRow : perRow;
      const usableW = shelfW - 0.95;
      const spacing = colsThisRow > 1 ? Math.min(0.95, usableW / (colsThisRow - 0.15)) : 0.72;
      const startX = -((colsThisRow - 1) * spacing) / 2;
      const bx = startX + cIdx * spacing;
      const by = shelfYLevels[rowsCount - 1 - rIdx] + 0.62;
      const bz = 0.08;

      const bookGroup = new THREE.Group();
      bookGroup.position.set(bx, by, bz);

      const spineHex = bookCoverColors[idx % bookCoverColors.length];
      const spineTex = createBookSpineTexture(item.title, item.badge, spineHex, maxAnisotropy);
      extraTextures.push(spineTex);

      const coverMat = trackMat(
        new THREE.MeshStandardMaterial({ color: spineHex, roughness: 0.6, metalness: 0.22 })
      );
      const spineMat = trackMat(new THREE.MeshBasicMaterial({ map: spineTex, toneMapped: false }));

      const hVar = compactRows ? 1.08 + (idx % 2) * 0.07 : 0.96 + (idx % 3) * 0.08;
      const bookMesh = new THREE.Mesh(bookBodyGeo, [
        coverMat,
        coverMat,
        bookPagesMat,
        coverMat,
        spineMat,
        coverMat,
      ]);
      bookMesh.scale.set(compactRows ? 1.48 : 1.24, hVar, 1.06);
      bookMesh.castShadow = enableShadows;
      bookGroup.add(bookMesh);

      const interactiveType =
        item.kind === 'project'
          ? 'book-project'
          : item.kind === 'about'
          ? 'book-about'
          : 'book-skill';
      const label =
        item.kind === 'project'
          ? `Project: ${item.title}`
          : item.kind === 'about'
          ? `About Me: ${item.title}`
          : `Skill: ${item.title}`;

      const hitBox = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(compactRows ? 0.66 : 0.5, 1.24, 0.78)),
        trackMat(new THREE.MeshBasicMaterial({ visible: false, depthWrite: false }))
      );
      hitBox.layers.set(1);
      hitBox.userData = { interactiveType, bookId: item.id, label };
      bookGroup.add(hitBox);
      interactiveMeshes.push(hitBox);
      interactiveBooks.push({
        mesh: bookGroup,
        hitBox,
        restLocalZ: bz,
        id: item.id,
        kind: item.kind,
        label,
      });

      sg.add(bookGroup);
    });

    interior.add(sg);
  }

  // Left Grand Hall Showcase (unobstructed between pillars -9.8 & -15.0): PROJECTS LIBRARY
  buildInteractiveLibraryShelf(
    'PROJECTS LIBRARY',
    'CLICK ANY BOOK TO OPEN PROJECT',
    PROJECTS.map((p) => ({ id: p.id, badge: p.number, title: p.title, kind: 'project' as const })),
    -7.4,
    -12.2,
    Math.PI * 0.34
  );

  // Right Grand Hall Showcase (unobstructed between pillars -9.8 & -15.0): SKILLS LIBRARY
  buildInteractiveLibraryShelf(
    'SKILLS LIBRARY',
    'CLICK ANY BOOK TO OPEN SKILL',
    SKILL_BOOKS.slice(0, 15).map((sb, i) => ({
      id: sb.id,
      badge: String(i + 1).padStart(2, '0'),
      title: sb.title,
      kind: 'skill' as const,
    })),
    7.4,
    -12.2,
    -Math.PI * 0.34
  );

  // Center Grand Hall Credenza directly beneath the Main Frame: ABOUT ME LIBRARY (6 clickable volumes!)
  buildInteractiveLibraryShelf(
    'ABOUT ME LIBRARY',
    'CLICK ANY VOLUME TO READ',
    ABOUT_BOOKS.map((ab) => ({
      id: ab.id,
      badge: ab.badge,
      title: ab.title,
      kind: 'about' as const,
    })),
    0,
    -16.85,
    0,
    true
  );

  // -------------------------------------------------------------------------
  // ROOM 1 (WEST SALON): ABOUT ME & BIO LOUNGE (x = -14.5, z = -10.2)
  // -------------------------------------------------------------------------
  const roomAbout = new THREE.Group();
  roomAbout.position.set(-14.5, 1.64, -10.2);
  interior.add(roomAbout);

  // Ornate woven area carpet
  const aboutRug = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.4, 8.8)), matCarpet);
  aboutRug.rotation.x = -Math.PI / 2;
  aboutRug.position.set(-1.2, 0.032, 0);
  roomAbout.add(aboutRug);

  // Marble fireplace hearth with gold mantle & glowing embers
  addBox(roomAbout, 1.6, 3.3, 4.4, -6.5, 1.65, 0, matStone, true);
  addBox(roomAbout, 1.9, 0.25, 4.8, -6.5, 3.38, 0, matGold);
  const fireCore = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.9, 0.8, 1.8)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0xffa652 }))
  );
  fireCore.position.set(-5.85, 0.65, 0);
  roomAbout.add(fireCore);
  flickers.push({ flame: fireCore, baseIntensity: 0, baseScaleY: 1, phase: rand() * Math.PI * 2 });

  // Secondary Crisp Static "About Hanan Irfan" Frame inside Room 1 Bio Lounge
  const aboutLedFrame = new THREE.Group();
  aboutLedFrame.position.set(-5.6, 5.3, 0);
  aboutLedFrame.rotation.y = Math.PI / 2;
  addBox(aboutLedFrame, 4.4, 2.55, 0.16, 0, 0, -0.05, matDarkWood);
  addBox(aboutLedFrame, 4.54, 0.08, 0.22, 0, 1.3, 0, matGold);
  addBox(aboutLedFrame, 4.54, 0.08, 0.22, 0, -1.3, 0, matGold);
  const aboutLedMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(4.2, 2.36)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: grandHallFrame.texture,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    )
  );
  aboutLedMesh.position.z = 0.09;
  aboutLedMesh.layers.set(1);
  aboutLedMesh.userData = { interactiveType: 'led-about', zone: 'about' };
  aboutLedFrame.add(aboutLedMesh);
  interactiveMeshes.push(aboutLedMesh);
  roomAbout.add(aboutLedFrame);

  // Framed fine-art paintings flanking fireplace
  const artA = createFramedPainting(textures.paintingTextures[0], 1.9, 2.8);
  artA.rotation.y = Math.PI / 2;
  artA.position.set(-6.95, 4.8, -4.4);
  roomAbout.add(artA);

  const artB = createFramedPainting(textures.paintingTextures[1], 1.9, 2.8);
  artB.rotation.y = Math.PI / 2;
  artB.position.set(-6.95, 4.8, 4.4);
  roomAbout.add(artB);

  // Tufted sofa, two armchairs, coffee table & plants
  const aboutSofa = createLuxurySofa(3.2);
  aboutSofa.position.set(1.2, 0, 0);
  aboutSofa.rotation.y = -Math.PI / 2;
  roomAbout.add(aboutSofa);

  const aboutCoffee = createCoffeeTable(2.0, 1.25);
  aboutCoffee.position.set(-1.3, 0, 0);
  aboutCoffee.rotation.y = Math.PI / 2;
  roomAbout.add(aboutCoffee);

  [-2.6, 2.6].forEach((az) => {
    const arm = createArmchair();
    arm.position.set(-1.6, 0, az);
    arm.rotation.y = az > 0 ? Math.PI : 0;
    roomAbout.add(arm);
  });

  const aboutPlant = createIndoorPlant(1.1);
  aboutPlant.position.set(-4.8, 0, -4.8);
  roomAbout.add(aboutPlant);

  // -------------------------------------------------------------------------
  // ROOM 2 (EAST WING): TECHNOLOGY & EXPERTISE LABORATORY (x = +14.5, z = -10.2)
  // -------------------------------------------------------------------------
  const roomSkills = new THREE.Group();
  roomSkills.position.set(14.5, 1.64, -10.2);
  interior.add(roomSkills);

  // Large curved architectural tech monitor array along far wall
  addBox(roomSkills, 0.65, 6.8, 12.6, 6.5, 3.4, 0, matStoneDark);
  addBox(roomSkills, 0.78, 0.16, 12.8, 6.5, 6.88, 0, matGold);
  addBox(roomSkills, 0.78, 0.1, 12.8, 6.5, 0.25, 0, matStripPurple);

  textures.techMonitorTextures.forEach((tTex, ti) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(6.05, 4.05, -3.7 + ti * 3.7);
    mGroup.rotation.y = -Math.PI / 2;
    addBox(mGroup, 3.3, 2.15, 0.12, 0, 0, 0, matDarkWood);
    addBox(mGroup, 3.38, 0.06, 0.16, 0, 1.1, 0, matGold);
    const panel = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.14, 1.96)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: tTex,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    panel.position.z = 0.085;
    panel.layers.set(1);
    panel.userData = { interactiveType: 'room', zone: 'skills' };
    mGroup.add(panel);
    interactiveMeshes.push(panel);
    roomSkills.add(mGroup);
  });

  // Two full triple-monitor executive workstations facing the tech wall
  const ws1 = createWorkstation(0);
  ws1.position.set(1.2, 0, -2.5);
  ws1.rotation.y = -Math.PI / 2;
  roomSkills.add(ws1);

  const ws2 = createWorkstation(1);
  ws2.position.set(1.2, 0, 2.6);
  ws2.rotation.y = -Math.PI / 2;
  roomSkills.add(ws2);

  // Floating translucent holographic glass panels hovering softly in the lab
  [
    [-1.4, 3.3, -2.8, 0.35],
    [-1.8, 3.8, 0.0, 0],
    [-1.4, 3.3, 2.8, -0.35],
  ].forEach(([hx, hy, hz, ry], hi) => {
    const holo = new THREE.Group();
    holo.position.set(hx, hy, hz);
    holo.rotation.y = -Math.PI / 2 + ry;
    const glass = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.75, 1.05)), matHoloGlass);
    glass.layers.set(1);
    glass.userData = { interactiveType: 'room', zone: 'skills' };
    holo.add(glass);
    interactiveMeshes.push(glass);
    addBox(holo, 1.79, 0.04, 0.03, 0, 0.54, 0, matStripGold);
    addBox(holo, 1.79, 0.04, 0.03, 0, -0.54, 0, matStripPurple);
    roomSkills.add(holo);
    floatingPanels.push({ mesh: holo, baseY: hy, phase: hi * 1.4 });
  });

  // Floating Glowing 3D Holographic "HI" Brand Emblem inside Tech Lab!
  const floatingBrandEmblem = new THREE.Group();
  floatingBrandEmblem.position.set(-2.4, 3.2, 0);
  const embPed = new THREE.Group();
  embPed.position.set(-2.4, 0, 0);
  addBox(embPed, 1.5, 1.25, 1.5, 0, 0.625, 0, matStoneDark, true);
  addBox(embPed, 1.64, 0.1, 1.64, 0, 1.28, 0, matGold);
  roomSkills.add(embPed);
  const embRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95, 0.045, 10, 32)), matGold);
  floatingBrandEmblem.add(embRing1);
  const embRing2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.74, 0.032, 8, 28)), matVioletMetal);
  embRing2.rotation.y = Math.PI / 2;
  floatingBrandEmblem.add(embRing2);
  const embDisc = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.56, 28)),
    trackMat(new THREE.MeshBasicMaterial({ map: textures.crestTexture, side: THREE.DoubleSide }))
  );
  floatingBrandEmblem.add(embDisc);
  roomSkills.add(floatingBrandEmblem);

  const labPlant = createIndoorPlant(1.1);
  labPlant.position.set(4.8, 0, 5.2);
  roomSkills.add(labPlant);

  // -------------------------------------------------------------------------
  // ROOM 3: PROJECTS GALLERY — 11 Brightly Lit Museum Display Pedestals!
  // -------------------------------------------------------------------------

  PROJECTS.forEach((project, idx) => {
    const isLeft = idx % 2 === 0;
    const row = Math.floor(idx / 2);
    const px = isLeft ? -5.8 : 5.8;
    const pz = -21.2 - row * 3.05;

    const exhibit = new THREE.Group();
    exhibit.position.set(px, 1.64, pz);
    exhibit.rotation.y = isLeft ? Math.PI * 0.24 : -Math.PI * 0.24;

    // Marble pedestal with brushed gold plinth & top collar
    addBox(exhibit, 2.65, 1.18, 0.96, 0, 0.64, 0, matStoneDark, true);
    addBox(exhibit, 2.8, 0.1, 1.06, 0, 1.26, 0, matGold);
    addBox(exhibit, 2.72, 0.06, 1.02, 0, 0.055, 0, matGold);

    // Larger crisp museum frame with thick champagne-gold bezel
    addBox(exhibit, 3.42, 2.18, 0.14, 0, 2.57, 0, matStoneDark);
    addBox(exhibit, 3.54, 0.09, 0.2, 0, 3.68, 0, matGold);
    addBox(exhibit, 3.54, 0.09, 0.2, 0, 1.46, 0, matGold);
    addBox(exhibit, 0.09, 2.28, 0.2, -1.73, 2.57, 0, matGold);
    addBox(exhibit, 0.09, 2.28, 0.2, 1.73, 2.57, 0, matGold);

    const pTex = createProjectPanelTexture(project, maxAnisotropy);
    extraTextures.push(pTex);
    const screenMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: pTex,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    if (project.image && !project.image.endsWith('.svg')) {
      upgradeMaterialWithImage(screenMat, project.image, true);
    }

    const screen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.26, 2.02)), screenMat);
    screen.position.set(0, 2.57, 0.105);
    screen.layers.set(1);
    screen.userData = { interactiveType: 'project', projectId: project.id, label: `Project: ${project.title}` };
    exhibit.add(screen);
    interactiveMeshes.push(screen);

    const psh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.5, 2.2)), shadowMat);
    psh.rotation.x = -Math.PI / 2;
    psh.position.y = 0.015;
    exhibit.add(psh);

    interior.add(exhibit);
  });

  // Viewing benches centered gently along the gallery corridor
  [-24.2, -31.8].forEach((bz) => {
    addBox(interior, 0.9, 0.48, 2.6, -2.5, 1.88, bz, matVelvetPurple, true);
    addBox(interior, 0.96, 0.08, 2.68, -2.5, 1.68, bz, matGold);
    addBox(interior, 0.9, 0.48, 2.6, 2.5, 1.88, bz, matVelvetPurple, true);
    addBox(interior, 0.96, 0.08, 2.68, 2.5, 1.68, bz, matGold);
  });

  // -------------------------------------------------------------------------
  // ROOM 4: ACHIEVEMENTS & EXPERIENCE HALL (x = -14.5, z = -28.0)
  // Real Certificates in Illuminated Gold Frames + Grand Formal Dining Table
  // -------------------------------------------------------------------------
  const roomExp = new THREE.Group();
  roomExp.position.set(-14.5, 1.64, -28.0);
  interior.add(roomExp);

  // Woven royal carpet beneath formal banquet/awards table
  const expRug = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(7.8, 9.8)), matCarpet);
  expRug.rotation.x = -Math.PI / 2;
  expRug.position.set(-0.6, 0.032, 0);
  roomExp.add(expRug);

  // Grand Luxury Dining / Formal Council Table with 8 velvet chairs & candelabras
  const diningSet = createDiningSet();
  diningSet.position.set(-0.6, 0, 0);
  roomExp.add(diningSet);

  // 5 Large Illuminated Gold-Framed Certificate Plaques on the West Wall!
  ROOM4_CERTIFICATES.forEach((cert, i) => {
    const cz = -6.6 + i * 3.3;
    const frameGroup = new THREE.Group();
    frameGroup.position.set(-6.9, 4.3, cz);
    frameGroup.rotation.y = Math.PI / 2;

    addBox(frameGroup, 2.75, 1.98, 0.14, 0, 0, -0.04, matGold);
    addBox(frameGroup, 2.58, 1.82, 0.16, 0, 0, -0.02, matDarkWood);
    const certTex = createCertificateFrameTexture(cert.title, cert.issuer, cert.date, maxAnisotropy);
    extraTextures.push(certTex);
    const certMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: certTex,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    upgradeMaterialWithImage(certMat, cert.image, true);

    const plaque = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(2.44, 1.68)), certMat);
    plaque.position.z = 0.09;
    plaque.layers.set(1);
    plaque.userData = { interactiveType: 'room', zone: 'experience' };
    frameGroup.add(plaque);
    interactiveMeshes.push(plaque);
    roomExp.add(frameGroup);

    // Matching marble & gold trophy plinth below each plaque
    addBox(roomExp, 0.9, 1.35, 0.9, -5.8, 0.675, cz, matStoneTrim, true);
    addBox(roomExp, 1.0, 0.1, 1.0, -5.8, 1.4, cz, matGold);
    const trophy = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.32, 0)),
      i === 0 ? matGold : matCrystal
    );
    trophy.position.set(-5.8, 1.92, cz);
    trophy.scale.set(0.8, 1.35, 0.8);
    roomExp.add(trophy);
  });

  // Curtained moonlit rear window in Achievements Hall
  const expWin = createCurtainedWindow(3.2, 6.2);
  expWin.position.set(-0.6, 1.2, -10.1);
  roomExp.add(expWin);

  // -------------------------------------------------------------------------
  // ROOM 5: PRIVATE EXECUTIVE OFFICE (x = +14.5, z = -28.0)
  // Executive Desk, Chair, Dual Monitors, Lamp, Bookshelves, Guest Sofa & Window
  // -------------------------------------------------------------------------
  const roomContact = new THREE.Group();
  roomContact.position.set(14.5, 1.64, -28.0);
  interior.add(roomContact);

  const officeRug = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.6, 9.2)), matCarpet);
  officeRug.rotation.x = -Math.PI / 2;
  officeRug.position.set(1.5, 0.032, 0);
  roomContact.add(officeRug);

  // Carved black walnut & gold executive desk
  addBox(roomContact, 2.2, 1.18, 4.6, 1.8, 0.59, 0, matDarkWood, true);
  addBox(roomContact, 2.48, 0.12, 4.9, 1.8, 1.22, 0, matMarbleFloor);
  addBox(roomContact, 2.54, 0.06, 4.96, 1.8, 1.16, 0, matGold);

  // Dual desktop monitors angled subtly toward executive chair
  [-0.72, 0.72].forEach((mz, mi) => {
    const mon = new THREE.Group();
    mon.position.set(1.55, 1.85, mz);
    mon.rotation.y = -Math.PI / 2 + (mi === 0 ? -0.18 : 0.18);
    addBox(mon, 1.22, 0.78, 0.06, 0, 0, 0, matStoneDark);
    const sc = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.14, 0.68)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: textures.techMonitorTextures[mi === 0 ? 0 : 2],
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        })
      )
    );
    sc.position.z = 0.05;
    sc.layers.set(1);
    sc.userData = { interactiveType: 'room', zone: 'contact' };
    mon.add(sc);
    interactiveMeshes.push(sc);
    roomContact.add(mon);
  });

  // Glowing brass executive desk lamp
  addBox(roomContact, 0.34, 0.08, 0.34, 1.8, 1.32, -1.75, matGold);
  const lampStem = new THREE.Mesh(cylGeo, matGold);
  lampStem.scale.set(0.05, 0.76, 0.05);
  lampStem.position.set(1.8, 1.72, -1.75);
  roomContact.add(lampStem);
  const lampShade = new THREE.Mesh(coneGeo, matWarmGlass);
  lampShade.scale.set(0.45, 0.36, 0.45);
  lampShade.position.set(1.8, 2.16, -1.75);
  roomContact.add(lampShade);

  // High-back royal leather/velvet executive chair
  addBox(roomContact, 1.15, 0.62, 1.15, 3.85, 0.42, 0, matVelvetPurple, true);
  addBox(roomContact, 0.24, 1.65, 1.12, 4.35, 1.32, 0, matVelvetDeep, true);
  addBox(roomContact, 0.26, 0.08, 1.16, 4.35, 2.18, 0, matGold);

  // Floor-to-ceiling filled designer bookshelves flanking the office wall
  [-3.3, 3.3].forEach((bz) => {
    const bk = createBookshelf(3.8, 6.4);
    bk.position.set(6.75, 0, bz);
    bk.rotation.y = -Math.PI / 2;
    roomContact.add(bk);
  });
  // Framed fine-art portrait centered between bookshelves
  const officeArt = createFramedPainting(textures.paintingTextures[2], 2.1, 3.0);
  officeArt.position.set(6.8, 4.3, 0);
  officeArt.rotation.y = -Math.PI / 2;
  roomContact.add(officeArt);

  // Guest velvet sofa + side coffee table inside executive office
  const guestSofa = createLuxurySofa(2.9);
  guestSofa.position.set(-1.3, 0, 3.4);
  guestSofa.rotation.y = Math.PI;
  roomContact.add(guestSofa);
  const guestTable = createCoffeeTable(1.6, 0.9);
  guestTable.position.set(-1.3, 0, 1.9);
  roomContact.add(guestTable);

  // Large draped moonlit arched window
  const offWin = createCurtainedWindow(3.2, 6.4);
  offWin.position.set(1.6, 1.2, -10.1);
  roomContact.add(offWin);

  const officePlant = createIndoorPlant(1.15);
  officePlant.position.set(4.8, 0, -4.8);
  roomContact.add(officePlant);

  // =========================================================================
  // 6. FLYING BIRDS (Composite 3-part animated wings)
  // =========================================================================
  const birdBodyGeo = trackGeo(new THREE.ConeGeometry(0.14, 0.65, 5));
  birdBodyGeo.rotateX(Math.PI / 2);
  const wingGeo = trackGeo(new THREE.BoxGeometry(1.15, 0.04, 0.34));
  const birdMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x0b0816, fog: true }));

  for (let i = 0; i < 14; i++) {
    const bg = new THREE.Group();
    bg.add(new THREE.Mesh(birdBodyGeo, birdMat));
    const leftWing = new THREE.Group();
    const lwMesh = new THREE.Mesh(wingGeo, birdMat);
    lwMesh.position.x = -0.58;
    leftWing.add(lwMesh);
    bg.add(leftWing);
    const rightWing = new THREE.Group();
    const rwMesh = new THREE.Mesh(wingGeo, birdMat);
    rwMesh.position.x = 0.58;
    rightWing.add(rwMesh);
    bg.add(rightWing);
    bg.scale.setScalar(0.85 + rand() * 0.7);
    root.add(bg);

    birds.push({
      group: bg,
      leftWing,
      rightWing,
      radiusX: 18 + rand() * 26,
      radiusZ: 12 + rand() * 18,
      altitude: 16 + rand() * 22,
      speed: 0.14 + rand() * 0.16,
      phase: rand() * Math.PI * 2,
      flapSpeed: 5.5 + rand() * 3.0,
      centerZ: -4 + rand() * 24,
    });
  }

  // =========================================================================
  // 7. FLOATING ATMOSPHERIC DUST PARTICLES (Gold & Violet Mist Motes)
  // =========================================================================
  const particleCount = isSoftwareGl ? 180 : 380;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const inside = i < particleCount * 0.48;
    if (inside) {
      pPos[i * 3] = (rand() - 0.5) * 36;
      pPos[i * 3 + 1] = 2.0 + rand() * 10.5;
      pPos[i * 3 + 2] = -2 - rand() * 34;
    } else {
      pPos[i * 3] = (rand() - 0.5) * 70;
      pPos[i * 3 + 1] = 1.0 + rand() * 24;
      pPos[i * 3 + 2] = 2 + rand() * 44;
    }
  }
  const pGeo = trackGeo(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = trackMat(
    new THREE.PointsMaterial({
      color: 0xe3d1ff,
      map: textures.glowSprite,
      size: 0.42,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const particles = new THREE.Points(pGeo, pMat);
  root.add(particles);

  return {
    root,
    leftDoorPivot,
    rightDoorPivot,
    interactiveMeshes,
    birds,
    clouds,
    swayingTrees,
    flickers,
    chandeliers,
    floatingPanels,
    lightningBolts,
    cloudFlashes,
    cloudSparkles,
    lightningLight,
    waterJets,
    floatingBrandEmblem,
    interactiveBooks,
    grandHallFrame,
    particles,
    stars,
    doorSpillLight,
    poolMesh,
    markDisposed: () => {
      isDisposed = true;
      grandHallFrame.dispose();
    },
    disposables: {
      geometries,
      materials,
      textures: extraTextures,
    },
  };
}
