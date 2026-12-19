import * as THREE from 'three';
import { Project } from '../../types';

export interface PalaceTextureBundle {
  stoneAlbedo: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  marbleFloorAlbedo: THREE.CanvasTexture;
  marbleFloorRough: THREE.CanvasTexture;
  marbleInlayAlbedo: THREE.CanvasTexture;
  wallBoiserieAlbedo: THREE.CanvasTexture;
  ceilingCofferAlbedo: THREE.CanvasTexture;
  darkWoodAlbedo: THREE.CanvasTexture;
  darkWoodBump: THREE.CanvasTexture;
  royalCarpetAlbedo: THREE.CanvasTexture;
  windowGlowMap: THREE.CanvasTexture;
  slateRoofAlbedo: THREE.CanvasTexture;
  groundAlbedo: THREE.CanvasTexture;
  courtyardAlbedo: THREE.CanvasTexture;
  barkAlbedo: THREE.CanvasTexture;
  barkBump: THREE.CanvasTexture;
  leafClusterTexture: THREE.CanvasTexture;
  cypressFoliageTexture: THREE.CanvasTexture;
  moonTexture: THREE.CanvasTexture;
  cloudTexture: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  crestTexture: THREE.CanvasTexture;
  doorCrestTexture: THREE.CanvasTexture;
  execDisplayTexture: THREE.CanvasTexture;
  techMonitorTextures: THREE.CanvasTexture[];
  paintingTextures: THREE.CanvasTexture[];
  bookshelfTexture: THREE.CanvasTexture;
  facadeSignTexture: THREE.CanvasTexture;
  gateSignTexture: THREE.CanvasTexture;
  bannerTexture: THREE.CanvasTexture;
  sparkleTexture: THREE.CanvasTexture;
  dispose: () => void;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createPalaceTextures(maxAnisotropy: number): PalaceTextureBundle {
  const textures: THREE.Texture[] = [];
  const aniso = Math.min(maxAnisotropy || 4, 8);
  const track = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // 1. Palace Ashlar Limestone-Obsidian Stone (Albedo + Bump)
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext('2d')!;
  const stoneBumpCanvas = document.createElement('canvas');
  stoneBumpCanvas.width = 512;
  stoneBumpCanvas.height = 512;
  const sbctx = stoneBumpCanvas.getContext('2d')!;
  const randStone = seededRandom(101);

  sctx.fillStyle = '#181424';
  sctx.fillRect(0, 0, 512, 512);
  sbctx.fillStyle = '#565656';
  sbctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : 64;
    const colW = 128;
    for (let c = -1; c <= 4; c++) {
      const x = c * colW + offset;
      const y = r * rowH;
      const shade = 26 + Math.floor(randStone() * 16);
      const purpleTint = Math.floor(randStone() * 12);
      sctx.fillStyle = `rgb(${shade + 5}, ${shade + 2}, ${shade + 14 + purpleTint})`;
      sctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
      // Warm champagne mortar seam & chisel bevel
      sctx.strokeStyle = 'rgba(218, 182, 108, 0.14)';
      sctx.lineWidth = 1.6;
      sctx.strokeRect(x + 3, y + 3, colW - 6, rowH - 6);
      sctx.fillStyle = 'rgba(240, 232, 255, 0.05)';
      sctx.fillRect(x + 4, y + 4, colW - 8, 3);
      for (let i = 0; i < 42; i++) {
        const px = x + 4 + randStone() * (colW - 8);
        const py = y + 4 + randStone() * (rowH - 8);
        sctx.fillStyle = randStone() > 0.5 ? 'rgba(230,224,248,0.06)' : 'rgba(6,4,12,0.12)';
        sctx.fillRect(px, py, 2 + randStone() * 4, 2);
      }
      const bVal = 158 + Math.floor(randStone() * 58);
      sbctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      sbctx.fillRect(x + 3, y + 3, colW - 6, rowH - 6);
    }
  }
  const stoneAlbedo = track(configureTexture(new THREE.CanvasTexture(stoneCanvas), true, aniso, 3, 2));
  const stoneBump = track(configureTexture(new THREE.CanvasTexture(stoneBumpCanvas), false, aniso, 3, 2));

  // 2. Luxury Nero Marquina Dark Marble Floor with Silver & Subtle Gold Veining
  const marbleCanvas = document.createElement('canvas');
  marbleCanvas.width = 512;
  marbleCanvas.height = 512;
  const mctx = marbleCanvas.getContext('2d')!;
  const marbleRoughCanvas = document.createElement('canvas');
  marbleRoughCanvas.width = 512;
  marbleRoughCanvas.height = 512;
  const mrctx = marbleRoughCanvas.getContext('2d')!;
  const randMarble = seededRandom(202);

  mctx.fillStyle = '#120e1c';
  mctx.fillRect(0, 0, 512, 512);
  mrctx.fillStyle = '#1f1f1f';
  mrctx.fillRect(0, 0, 512, 512);

  for (let ty = 0; ty < 2; ty++) {
    for (let tx = 0; tx < 2; tx++) {
      const gx = tx * 256;
      const gy = ty * 256;
      const grad = mctx.createLinearGradient(gx, gy, gx + 256, gy + 256);
      grad.addColorStop(0, (tx + ty) % 2 === 0 ? '#161222' : '#1a1627');
      grad.addColorStop(0.5, '#1f1930');
      grad.addColorStop(1, '#141020');
      mctx.fillStyle = grad;
      mctx.fillRect(gx + 2, gy + 2, 252, 252);

      const veins = 8 + Math.floor(randMarble() * 5);
      for (let v = 0; v < veins; v++) {
        let vx = gx + randMarble() * 256;
        let vy = gy + randMarble() * 60;
        mctx.beginPath();
        mctx.moveTo(vx, vy);
        mrctx.beginPath();
        mrctx.moveTo(vx, vy);
        for (let seg = 0; seg < 12; seg++) {
          vx += (randMarble() - 0.35) * 34;
          vy += 12 + randMarble() * 19;
          mctx.lineTo(vx, vy);
          mrctx.lineTo(vx, vy);
        }
        const pick = randMarble();
        if (pick > 0.65) {
          mctx.strokeStyle = `rgba(218, 184, 114, ${0.22 + randMarble() * 0.24})`;
        } else if (pick > 0.28) {
          mctx.strokeStyle = `rgba(222, 226, 244, ${0.16 + randMarble() * 0.22})`;
        } else {
          mctx.strokeStyle = `rgba(162, 126, 232, ${0.18 + randMarble() * 0.2})`;
        }
        mctx.lineWidth = 0.8 + randMarble() * 2.0;
        mctx.stroke();

        mrctx.strokeStyle = 'rgba(85, 85, 85, 0.38)';
        mrctx.lineWidth = 1.2;
        mrctx.stroke();
      }
      mctx.strokeStyle = 'rgba(212, 178, 108, 0.32)';
      mctx.lineWidth = 2;
      mctx.strokeRect(gx + 1, gy + 1, 254, 254);
    }
  }
  const marbleFloorAlbedo = track(configureTexture(new THREE.CanvasTexture(marbleCanvas), true, aniso, 6, 7));
  const marbleFloorRough = track(configureTexture(new THREE.CanvasTexture(marbleRoughCanvas), false, aniso, 6, 7));

  // 3. Grand Hall Central Compass Medallion Inlay with "HI" Royal Monogram
  const inlayCanvas = document.createElement('canvas');
  inlayCanvas.width = 512;
  inlayCanvas.height = 512;
  const ictx = inlayCanvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;
  const bg = ictx.createRadialGradient(cx, cy, 12, cx, cy, 248);
  bg.addColorStop(0, 'rgba(138, 94, 224, 0.4)');
  bg.addColorStop(0.58, 'rgba(28, 20, 48, 0.96)');
  bg.addColorStop(0.96, 'rgba(12, 9, 20, 0.98)');
  bg.addColorStop(1, 'rgba(12, 9, 20, 0)');
  ictx.fillStyle = bg;
  ictx.beginPath();
  ictx.arc(cx, cy, 248, 0, Math.PI * 2);
  ictx.fill();

  [238, 216, 170, 152, 92, 64].forEach((r, idx) => {
    ictx.beginPath();
    ictx.arc(cx, cy, r, 0, Math.PI * 2);
    ictx.strokeStyle = idx % 2 === 0 ? 'rgba(224, 190, 118, 0.9)' : 'rgba(220, 224, 242, 0.72)';
    ictx.lineWidth = idx === 0 ? 5 : 2.2;
    ictx.stroke();
  });

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const outer = i % 2 === 0 ? 212 : 162;
    const inner = 72;
    ictx.beginPath();
    ictx.moveTo(cx + Math.cos(ang - 0.14) * inner, cy + Math.sin(ang - 0.14) * inner);
    ictx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
    ictx.lineTo(cx + Math.cos(ang + 0.14) * inner, cy + Math.sin(ang + 0.14) * inner);
    ictx.closePath();
    ictx.fillStyle = i % 2 === 0 ? 'rgba(218, 184, 114, 0.78)' : 'rgba(218, 222, 240, 0.56)';
    ictx.fill();
  }
  ictx.fillStyle = '#faf4e6';
  ictx.font = '700 62px Georgia, serif';
  ictx.textAlign = 'center';
  ictx.textBaseline = 'middle';
  ictx.fillText('HI', cx, cy + 4);
  const marbleInlayAlbedo = track(new THREE.CanvasTexture(inlayCanvas));
  marbleInlayAlbedo.colorSpace = THREE.SRGBColorSpace;
  marbleInlayAlbedo.anisotropy = aniso;

  // 4. Palace Interior Boiserie / Gold-Trimmed Wall Paneling
  const bCanvas = document.createElement('canvas');
  bCanvas.width = 512;
  bCanvas.height = 512;
  const bctx = bCanvas.getContext('2d')!;
  bctx.fillStyle = '#201830';
  bctx.fillRect(0, 0, 512, 512);
  for (let sx = 0; sx < 512; sx += 32) {
    bctx.fillStyle = sx % 64 === 0 ? 'rgba(142, 102, 214, 0.08)' : 'rgba(0,0,0,0.08)';
    bctx.fillRect(sx, 0, 16, 512);
  }
  bctx.strokeStyle = 'rgba(216, 180, 110, 0.48)';
  bctx.lineWidth = 4;
  bctx.strokeRect(28, 36, 200, 290);
  bctx.strokeRect(284, 36, 200, 290);
  bctx.strokeStyle = 'rgba(216, 220, 238, 0.22)';
  bctx.lineWidth = 2;
  bctx.strokeRect(42, 50, 172, 262);
  bctx.strokeRect(298, 50, 172, 262);
  bctx.fillStyle = '#151020';
  bctx.fillRect(0, 365, 512, 147);
  bctx.fillStyle = '#cfa95c';
  bctx.fillRect(0, 358, 512, 8);
  bctx.strokeStyle = 'rgba(216, 180, 110, 0.4)';
  bctx.lineWidth = 3;
  bctx.strokeRect(28, 392, 200, 96);
  bctx.strokeRect(284, 392, 200, 96);
  const wallBoiserieAlbedo = track(configureTexture(new THREE.CanvasTexture(bCanvas), true, aniso, 3, 1));

  // 5. Ornamental Coffered Ceiling with Subtle Gold & Silver Trim
  const cfCanvas = document.createElement('canvas');
  cfCanvas.width = 512;
  cfCanvas.height = 512;
  const cfctx = cfCanvas.getContext('2d')!;
  cfctx.fillStyle = '#171026';
  cfctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 2; y++) {
    for (let x = 0; x < 2; x++) {
      const rx = x * 256;
      const ry = y * 256;
      cfctx.fillStyle = '#211836';
      cfctx.fillRect(rx + 18, ry + 18, 220, 220);
      cfctx.fillStyle = '#110c1c';
      cfctx.fillRect(rx + 36, ry + 36, 184, 184);
      cfctx.strokeStyle = 'rgba(218, 184, 114, 0.48)';
      cfctx.lineWidth = 4;
      cfctx.strokeRect(rx + 26, ry + 26, 204, 204);
      cfctx.strokeStyle = 'rgba(218, 222, 240, 0.24)';
      cfctx.lineWidth = 2;
      cfctx.strokeRect(rx + 48, ry + 48, 160, 160);
    }
  }
  const ceilingCofferAlbedo = track(configureTexture(new THREE.CanvasTexture(cfCanvas), true, aniso, 4, 4));

  // 6. Royal Black Walnut / Ebony Wood
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const wctx = woodCanvas.getContext('2d')!;
  const woodBumpCanvas = document.createElement('canvas');
  woodBumpCanvas.width = 512;
  woodBumpCanvas.height = 512;
  const wbctx = woodBumpCanvas.getContext('2d')!;
  const randWood = seededRandom(303);
  wctx.fillStyle = '#17111d';
  wctx.fillRect(0, 0, 512, 512);
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 200; i++) {
    const x = randWood() * 512;
    const w = 1 + randWood() * 4;
    const tone = 16 + Math.floor(randWood() * 14);
    wctx.fillStyle = `rgba(${tone + 10}, ${tone + 2}, ${tone + 12}, 0.5)`;
    wctx.fillRect(x, 0, w, 512);
    const bv = 100 + Math.floor(randWood() * 80);
    wbctx.fillStyle = `rgba(${bv},${bv},${bv},0.45)`;
    wbctx.fillRect(x, 0, w, 512);
  }
  const darkWoodAlbedo = track(configureTexture(new THREE.CanvasTexture(woodCanvas), true, aniso, 1, 2));
  const darkWoodBump = track(configureTexture(new THREE.CanvasTexture(woodBumpCanvas), false, aniso, 1, 2));

  // 7. Royal Woven Area Carpet (Deep Plum, Gold & Silver Filigree)
  const rgCanvas = document.createElement('canvas');
  rgCanvas.width = 512;
  rgCanvas.height = 512;
  const rgctx = rgCanvas.getContext('2d')!;
  rgctx.fillStyle = '#2b1344';
  rgctx.fillRect(0, 0, 512, 512);
  rgctx.strokeStyle = '#cfa95c';
  rgctx.lineWidth = 10;
  rgctx.strokeRect(20, 20, 472, 472);
  rgctx.strokeStyle = '#dadce8';
  rgctx.lineWidth = 3;
  rgctx.strokeRect(42, 42, 428, 428);
  rgctx.strokeStyle = 'rgba(216, 180, 110, 0.55)';
  rgctx.lineWidth = 3;
  rgctx.strokeRect(60, 60, 392, 392);
  rgctx.beginPath();
  rgctx.moveTo(256, 126);
  rgctx.lineTo(386, 256);
  rgctx.lineTo(256, 386);
  rgctx.lineTo(126, 256);
  rgctx.closePath();
  rgctx.fillStyle = '#3d1e61';
  rgctx.fill();
  rgctx.strokeStyle = '#dcb96d';
  rgctx.lineWidth = 4;
  rgctx.stroke();
  rgctx.beginPath();
  rgctx.arc(256, 256, 48, 0, Math.PI * 2);
  rgctx.fillStyle = '#180c26';
  rgctx.fill();
  rgctx.strokeStyle = '#cfd3e6';
  rgctx.lineWidth = 3;
  rgctx.stroke();
  const royalCarpetAlbedo = track(new THREE.CanvasTexture(rgCanvas));
  royalCarpetAlbedo.colorSpace = THREE.SRGBColorSpace;
  royalCarpetAlbedo.anisotropy = aniso;

  // 8. Palace Glowing Arched Window Mullions
  const winCanvas = document.createElement('canvas');
  winCanvas.width = 256;
  winCanvas.height = 512;
  const wnctx = winCanvas.getContext('2d')!;
  const wGrad = wnctx.createLinearGradient(0, 0, 0, 512);
  wGrad.addColorStop(0, '#d6c6ff');
  wGrad.addColorStop(0.38, '#8d6ad6');
  wGrad.addColorStop(0.75, '#f6e8cc');
  wGrad.addColorStop(1, '#583b92');
  wnctx.fillStyle = wGrad;
  wnctx.fillRect(0, 0, 256, 512);
  const bokeh = wnctx.createRadialGradient(128, 220, 12, 128, 220, 128);
  bokeh.addColorStop(0, 'rgba(255, 240, 204, 0.96)');
  bokeh.addColorStop(0.5, 'rgba(196, 162, 248, 0.45)');
  bokeh.addColorStop(1, 'rgba(72, 48, 124, 0)');
  wnctx.fillStyle = bokeh;
  wnctx.fillRect(0, 0, 256, 512);
  wnctx.fillStyle = '#14101d';
  wnctx.fillRect(120, 0, 16, 512);
  wnctx.fillRect(58, 0, 8, 512);
  wnctx.fillRect(190, 0, 8, 512);
  for (let my = 80; my < 512; my += 96) {
    wnctx.fillRect(0, my, 256, 12);
  }
  const windowGlowMap = track(new THREE.CanvasTexture(winCanvas));
  windowGlowMap.colorSpace = THREE.SRGBColorSpace;
  windowGlowMap.anisotropy = aniso;

  // 9. Slate Roof
  const roofCanvas = document.createElement('canvas');
  roofCanvas.width = 256;
  roofCanvas.height = 256;
  const rctx = roofCanvas.getContext('2d')!;
  const randRoof = seededRandom(404);
  rctx.fillStyle = '#181628';
  rctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    const off = ((y / 16) % 2) * 16;
    for (let x = -16; x < 256; x += 32) {
      const s = 24 + Math.floor(randRoof() * 18);
      rctx.fillStyle = `rgb(${s}, ${s + 2}, ${s + 22})`;
      rctx.fillRect(x + off + 1, y + 1, 30, 14);
      rctx.strokeStyle = 'rgba(218, 190, 128, 0.1)';
      rctx.strokeRect(x + off + 1, y + 1, 30, 14);
    }
  }
  const slateRoofAlbedo = track(configureTexture(new THREE.CanvasTexture(roofCanvas), true, aniso, 4, 3));

  // 10. Ground Lawn (richer moonlit estate grass / midnight garden)
  const groundCanvas = document.createElement('canvas');
  groundCanvas.width = 512;
  groundCanvas.height = 512;
  const gctx = groundCanvas.getContext('2d')!;
  const randG = seededRandom(505);
  gctx.fillStyle = '#0e1318';
  gctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const gx = randG() * 512;
    const gy = randG() * 512;
    const s = 14 + Math.floor(randG() * 22);
    gctx.fillStyle = `rgba(${s}, ${s + 14}, ${s + 12}, 0.42)`;
    gctx.beginPath();
    gctx.arc(gx, gy, 1 + randG() * 5, 0, Math.PI * 2);
    gctx.fill();
  }
  const groundAlbedo = track(configureTexture(new THREE.CanvasTexture(groundCanvas), true, aniso, 20, 20));

  // 10b. Royal Courtyard Stone Pavers (laid cut limestone slabs + gold-dust seams)
  const cpCanvas = document.createElement('canvas');
  cpCanvas.width = 512;
  cpCanvas.height = 512;
  const cpctx = cpCanvas.getContext('2d')!;
  const randCp = seededRandom(519);
  cpctx.fillStyle = '#120f1c';
  cpctx.fillRect(0, 0, 512, 512);
  for (let py = 0; py < 8; py++) {
    const off = (py % 2) * 32;
    for (let px = -1; px < 9; px++) {
      const sh = 32 + Math.floor(randCp() * 18);
      cpctx.fillStyle = `rgb(${sh + 4}, ${sh + 1}, ${sh + 14})`;
      cpctx.fillRect(px * 64 + off + 2, py * 64 + 2, 60, 60);
      cpctx.strokeStyle = 'rgba(208, 178, 114, 0.14)';
      cpctx.lineWidth = 1;
      cpctx.strokeRect(px * 64 + off + 3, py * 64 + 3, 58, 58);
    }
  }
  const courtyardAlbedo = track(configureTexture(new THREE.CanvasTexture(cpCanvas), true, aniso, 6, 8));

  // 10c. Realistic Furrowed Tree Bark (Albedo + Bump)
  const barkCanvas = document.createElement('canvas');
  barkCanvas.width = 256;
  barkCanvas.height = 512;
  const bkC = barkCanvas.getContext('2d')!;
  const barkBumpCanvas = document.createElement('canvas');
  barkBumpCanvas.width = 256;
  barkBumpCanvas.height = 512;
  const bkB = barkBumpCanvas.getContext('2d')!;
  const randBark = seededRandom(612);
  bkC.fillStyle = '#2d201a';
  bkC.fillRect(0, 0, 256, 512);
  bkB.fillStyle = '#707070';
  bkB.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 240; i++) {
    const bx = randBark() * 256;
    const by = randBark() * 512;
    const bw = 2 + randBark() * 7;
    const bh = 38 + randBark() * 120;
    const v = 24 + Math.floor(randBark() * 34);
    bkC.fillStyle = `rgba(${v + 18}, ${v + 8}, ${v}, 0.65)`;
    bkC.fillRect(bx, by, bw, bh);
    bkC.fillStyle = 'rgba(12, 8, 6, 0.45)';
    bkC.fillRect(bx + bw, by, 1.5, bh);
    const bv = 90 + Math.floor(randBark() * 130);
    bkB.fillStyle = `rgb(${bv},${bv},${bv})`;
    bkB.fillRect(bx, by, bw, bh);
  }
  const barkAlbedo = track(configureTexture(new THREE.CanvasTexture(barkCanvas), true, aniso, 2, 3));
  const barkBump = track(configureTexture(new THREE.CanvasTexture(barkBumpCanvas), false, aniso, 2, 3));

  // 10d. Realistic Alpha-Tested Feathery Leaf Cluster Card (Deciduous Oaks / Garden Trees)
  const lcCanvas = document.createElement('canvas');
  lcCanvas.width = 512;
  lcCanvas.height = 512;
  const lctx = lcCanvas.getContext('2d')!;
  const randLeaf = seededRandom(733);
  lctx.clearRect(0, 0, 512, 512);
  // Subtle organic inner twigs
  lctx.strokeStyle = '#33241c';
  lctx.lineWidth = 4;
  for (let t = 0; t < 7; t++) {
    const ang = -Math.PI * 0.9 + (t / 6) * Math.PI * 0.8 + (randLeaf() - 0.5) * 0.25;
    lctx.beginPath();
    lctx.moveTo(256, 360);
    lctx.quadraticCurveTo(
      256 + Math.cos(ang) * 90,
      300 + Math.sin(ang) * 80,
      256 + Math.cos(ang) * 185,
      256 + Math.sin(ang) * 155
    );
    lctx.stroke();
  }
  // Layered painted individual almond-shaped leaves with rich emerald/olive/moonlit tones
  const leafColors = ['#183b28', '#224f35', '#2a5f3e', '#1c4430', '#326c47', '#3f6d52', '#264d42'];
  for (let i = 0; i < 165; i++) {
    const a = randLeaf() * Math.PI * 2;
    const rad = Math.pow(randLeaf(), 0.6) * 205;
    const lx = 256 + Math.cos(a) * rad;
    const ly = 250 + Math.sin(a) * rad * 0.92;
    const lr = 16 + randLeaf() * 24;
    const rot = randLeaf() * Math.PI * 2;
    lctx.save();
    lctx.translate(lx, ly);
    lctx.rotate(rot);
    lctx.fillStyle = leafColors[Math.floor(randLeaf() * leafColors.length)];
    lctx.beginPath();
    lctx.ellipse(0, 0, lr, lr * 0.48, 0, 0, Math.PI * 2);
    lctx.fill();
    // Tiny moonlit highlight edge on top leaves
    if (randLeaf() > 0.62) {
      lctx.strokeStyle = 'rgba(148, 212, 168, 0.28)';
      lctx.lineWidth = 1.5;
      lctx.beginPath();
      lctx.moveTo(-lr * 0.7, 0);
      lctx.lineTo(lr * 0.7, 0);
      lctx.stroke();
    }
    lctx.restore();
  }
  const leafClusterTexture = track(new THREE.CanvasTexture(lcCanvas));
  leafClusterTexture.colorSpace = THREE.SRGBColorSpace;
  leafClusterTexture.anisotropy = aniso;

  // 10e. Realistic Alpha-Tested Cypress / Pine Bough Texture
  const cyCanvas = document.createElement('canvas');
  cyCanvas.width = 256;
  cyCanvas.height = 512;
  const cyctx = cyCanvas.getContext('2d')!;
  const randCy = seededRandom(821);
  cyctx.clearRect(0, 0, 256, 512);
  const pineColors = ['#102b1f', '#173a2a', '#1d4935', '#24523c', '#2d5946'];
  for (let i = 0; i < 220; i++) {
    const t = randCy(); // 0 = top tip, 1 = bottom base
    const y = 26 + t * 460;
    const maxSpread = 10 + t * 102;
    const x = 128 + (randCy() - 0.5) * maxSpread * 1.9;
    const w = 10 + randCy() * 20;
    const h = 18 + randCy() * 34;
    cyctx.save();
    cyctx.translate(x, y);
    cyctx.rotate((x < 128 ? -0.35 : 0.35) + (randCy() - 0.5) * 0.45);
    cyctx.fillStyle = pineColors[Math.floor(randCy() * pineColors.length)];
    cyctx.beginPath();
    cyctx.ellipse(0, 0, w * 0.48, h * 0.52, 0, 0, Math.PI * 2);
    cyctx.fill();
    cyctx.restore();
  }
  const cypressFoliageTexture = track(new THREE.CanvasTexture(cyCanvas));
  cypressFoliageTexture.colorSpace = THREE.SRGBColorSpace;
  cypressFoliageTexture.anisotropy = aniso;

  // 11. Moon
  const moonCanvas = document.createElement('canvas');
  moonCanvas.width = 512;
  moonCanvas.height = 512;
  const mnctx = moonCanvas.getContext('2d')!;
  const randM = seededRandom(606);
  const mg = mnctx.createRadialGradient(256, 256, 10, 256, 256, 248);
  mg.addColorStop(0, '#fffdf7');
  mg.addColorStop(0.74, '#e4e0f2');
  mg.addColorStop(0.95, '#b8b4d6');
  mg.addColorStop(1, 'rgba(184,180,214,0)');
  mnctx.fillStyle = mg;
  mnctx.beginPath();
  mnctx.arc(256, 256, 246, 0, Math.PI * 2);
  mnctx.fill();
  for (let i = 0; i < 36; i++) {
    const a = randM() * Math.PI * 2;
    const d = Math.sqrt(randM()) * 195;
    const mx = 256 + Math.cos(a) * d;
    const my = 256 + Math.sin(a) * d;
    const mr = 8 + randM() * 38;
    const cr = mnctx.createRadialGradient(mx, my, 1, mx, my, mr);
    cr.addColorStop(0, 'rgba(122, 114, 152, 0.28)');
    cr.addColorStop(1, 'rgba(122, 114, 152, 0)');
    mnctx.fillStyle = cr;
    mnctx.beginPath();
    mnctx.arc(mx, my, mr, 0, Math.PI * 2);
    mnctx.fill();
  }
  const moonTexture = track(new THREE.CanvasTexture(moonCanvas));
  moonTexture.colorSpace = THREE.SRGBColorSpace;

  // 12. Realistic Volumetric Billowing Moonlit Storm Clouds (silver rims + shadowed bellies)
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = 1024;
  cloudCanvas.height = 512;
  const cctx = cloudCanvas.getContext('2d')!;
  const randC = seededRandom(707);
  cctx.clearRect(0, 0, 1024, 512);
  // Deep shadowed lower cumulus body
  for (let i = 0; i < 32; i++) {
    const t = i / 31;
    const x = 140 + t * 744 + (randC() - 0.5) * 90;
    const y = 278 + Math.sin(t * Math.PI) * -28 + (randC() - 0.5) * 44;
    const rx = 74 + randC() * 88;
    const cg = cctx.createRadialGradient(x, y, 8, x, y, rx);
    cg.addColorStop(0, 'rgba(34, 28, 62, 0.58)');
    cg.addColorStop(0.55, 'rgba(24, 18, 48, 0.28)');
    cg.addColorStop(1, 'rgba(14, 10, 28, 0)');
    cctx.fillStyle = cg;
    cctx.beginPath();
    cctx.arc(x, y, rx, 0, Math.PI * 2);
    cctx.fill();
  }
  // Upper sculpted silver-lavender moonlit cloud domes
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const arch = Math.sin(t * Math.PI);
    const x = 155 + t * 714 + (randC() - 0.5) * 84;
    const y = 228 - arch * 68 + (randC() - 0.5) * 34;
    const rx = 56 + randC() * 76;
    const cg = cctx.createRadialGradient(x, y - rx * 0.28, 4, x, y, rx);
    cg.addColorStop(0, 'rgba(222, 224, 252, 0.44)');
    cg.addColorStop(0.36, 'rgba(148, 134, 204, 0.24)');
    cg.addColorStop(0.75, 'rgba(58, 46, 102, 0.12)');
    cg.addColorStop(1, 'rgba(20, 14, 40, 0)');
    cctx.fillStyle = cg;
    cctx.beginPath();
    cctx.arc(x, y, rx, 0, Math.PI * 2);
    cctx.fill();
  }
  const cloudTexture = track(new THREE.CanvasTexture(cloudCanvas));
  cloudTexture.colorSpace = THREE.SRGBColorSpace;
  cloudTexture.anisotropy = aniso;

  // 13. Glow Sprite & Contact Shadow
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const glctx = glowCanvas.getContext('2d')!;
  const glg = glctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glg.addColorStop(0, 'rgba(255, 248, 232, 1)');
  glg.addColorStop(0.28, 'rgba(218, 188, 255, 0.65)');
  glg.addColorStop(0.62, 'rgba(140, 100, 230, 0.18)');
  glg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  glctx.fillStyle = glg;
  glctx.fillRect(0, 0, 128, 128);
  const glowSprite = track(new THREE.CanvasTexture(glowCanvas));
  glowSprite.colorSpace = THREE.SRGBColorSpace;

  const shCanvas = document.createElement('canvas');
  shCanvas.width = 256;
  shCanvas.height = 256;
  const shctx = shCanvas.getContext('2d')!;
  const shg = shctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  shg.addColorStop(0, 'rgba(4, 3, 10, 0.68)');
  shg.addColorStop(0.55, 'rgba(4, 3, 10, 0.3)');
  shg.addColorStop(1, 'rgba(4, 3, 10, 0)');
  shctx.fillStyle = shg;
  shctx.fillRect(0, 0, 256, 256);
  const contactShadow = track(new THREE.CanvasTexture(shCanvas));

  // 14. Royal Crest Medallion ("HI" Gold + Silver)
  const crestCanvas = document.createElement('canvas');
  crestCanvas.width = 512;
  crestCanvas.height = 512;
  const crctx = crestCanvas.getContext('2d')!;
  crctx.fillStyle = '#140e24';
  crctx.fillRect(0, 0, 512, 512);
  crctx.strokeStyle = '#dfb868';
  crctx.lineWidth = 14;
  crctx.beginPath();
  crctx.arc(256, 256, 210, 0, Math.PI * 2);
  crctx.stroke();
  crctx.strokeStyle = '#dce0f2';
  crctx.lineWidth = 5;
  crctx.beginPath();
  crctx.arc(256, 256, 182, 0, Math.PI * 2);
  crctx.stroke();
  crctx.fillStyle = '#fcf8ef';
  crctx.font = '700 185px Georgia, serif';
  crctx.textAlign = 'center';
  crctx.textBaseline = 'middle';
  crctx.fillText('HI', 256, 266);
  const crestTexture = track(new THREE.CanvasTexture(crestCanvas));
  crestTexture.colorSpace = THREE.SRGBColorSpace;
  crestTexture.anisotropy = aniso;

  // 14b. Door Medallion ("HI" Gold Crest)
  const dcCanvas = document.createElement('canvas');
  dcCanvas.width = 256;
  dcCanvas.height = 256;
  const dcctx = dcCanvas.getContext('2d')!;
  dcctx.fillStyle = '#1b1128';
  dcctx.fillRect(0, 0, 256, 256);
  dcctx.strokeStyle = '#e5c172';
  dcctx.lineWidth = 10;
  dcctx.beginPath();
  dcctx.arc(128, 128, 108, 0, Math.PI * 2);
  dcctx.stroke();
  dcctx.fillStyle = '#f8eed6';
  dcctx.font = '700 96px Georgia, serif';
  dcctx.textAlign = 'center';
  dcctx.textBaseline = 'middle';
  dcctx.fillText('HI', 128, 134);
  const doorCrestTexture = track(new THREE.CanvasTexture(dcCanvas));
  doorCrestTexture.colorSpace = THREE.SRGBColorSpace;
  doorCrestTexture.anisotropy = aniso;

  // 15. Room 1 Static Fallback Display
  const exCanvas = document.createElement('canvas');
  exCanvas.width = 1024;
  exCanvas.height = 512;
  const ectx = exCanvas.getContext('2d')!;
  const eg = ectx.createLinearGradient(0, 0, 1024, 512);
  eg.addColorStop(0, '#0f0a1d');
  eg.addColorStop(0.5, '#1e1438');
  eg.addColorStop(1, '#0b0815');
  ectx.fillStyle = eg;
  ectx.fillRect(0, 0, 1024, 512);
  ectx.strokeStyle = 'rgba(216, 182, 110, 0.72)';
  ectx.lineWidth = 6;
  ectx.strokeRect(20, 20, 984, 472);
  ectx.fillStyle = '#d8b66e';
  ectx.font = '600 24px sans-serif';
  ectx.textAlign = 'center';
  ectx.fillText('EXECUTIVE INTRODUCTION HALL', 512, 132);
  ectx.fillStyle = '#f9f7fd';
  ectx.font = '700 86px Georgia, serif';
  ectx.fillText('HANAN IRFAN', 512, 250);
  ectx.fillStyle = '#d7c8fc';
  ectx.font = '500 32px sans-serif';
  ectx.fillText('AI Developer  |  SEO, AEO & GEO Specialist', 512, 322);
  const execDisplayTexture = track(new THREE.CanvasTexture(exCanvas));
  execDisplayTexture.colorSpace = THREE.SRGBColorSpace;
  execDisplayTexture.anisotropy = aniso;

  // 16. Filled Designer Bookshelf Canvas Texture (ambient shelves in office)
  const bkCanvas = document.createElement('canvas');
  bkCanvas.width = 512;
  bkCanvas.height = 512;
  const bkctx = bkCanvas.getContext('2d')!;
  const randBk = seededRandom(808);
  bkctx.fillStyle = '#120d16';
  bkctx.fillRect(0, 0, 512, 512);
  const spineColors = ['#2d1b3d', '#1c182a', '#3b242c', '#182433', '#2e2720', '#241438', '#33283d'];
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = shelf * 128;
    bkctx.fillStyle = '#241920';
    bkctx.fillRect(0, sy + 112, 512, 16);
    bkctx.fillStyle = 'rgba(210, 176, 108, 0.35)';
    bkctx.fillRect(0, sy + 112, 512, 3);
    let bx = 10;
    while (bx < 496) {
      const bw = 12 + Math.floor(randBk() * 18);
      if (bx + bw > 504) break;
      const bh = 68 + Math.floor(randBk() * 34);
      const by = sy + 112 - bh;
      bkctx.fillStyle = spineColors[Math.floor(randBk() * spineColors.length)];
      bkctx.fillRect(bx, by, bw - 2, bh);
      bkctx.fillStyle = 'rgba(216, 182, 110, 0.65)';
      bkctx.fillRect(bx + 1, by + 10, bw - 4, 2);
      bkctx.fillRect(bx + 1, by + bh - 12, bw - 4, 2);
      if (randBk() > 0.4) {
        bkctx.fillRect(bx + 2, by + Math.floor(bh * 0.45), bw - 6, 3);
      }
      bx += bw + (randBk() > 0.85 ? 8 : 1);
    }
  }
  const bookshelfTexture = track(new THREE.CanvasTexture(bkCanvas));
  bookshelfTexture.colorSpace = THREE.SRGBColorSpace;
  bookshelfTexture.anisotropy = aniso;

  // 17. Tech Lab Monitor Display Textures (Real skill domains — NO invented percentages!)
  const techTopics = [
    { header: 'AI & ENGINEERING', lines: ['AI Development & Integration', 'Frontend Development', 'Full-Stack Development', 'React and TypeScript'] },
    { header: 'SEARCH INTELLIGENCE', lines: ['Technical SEO', 'On-Page SEO', 'Keyword Research', 'SEO Content Strategy'] },
    { header: 'AEO, GEO & DATA', lines: ['Answer Engine Optimization', 'Generative Engine Optimization', 'Supabase and Firebase', 'Database Mgmt & UI/UX'] },
  ];
  const techMonitorTextures = techTopics.map((topic) => {
    const tc = document.createElement('canvas');
    tc.width = 512;
    tc.height = 320;
    const tctx = tc.getContext('2d')!;
    const tg = tctx.createLinearGradient(0, 0, 512, 320);
    tg.addColorStop(0, '#0d0919');
    tg.addColorStop(1, '#1d1436');
    tctx.fillStyle = tg;
    tctx.fillRect(0, 0, 512, 320);
    tctx.strokeStyle = 'rgba(210, 176, 108, 0.72)';
    tctx.lineWidth = 4;
    tctx.strokeRect(12, 12, 488, 296);
    tctx.fillStyle = '#d8b66e';
    tctx.font = '600 20px sans-serif';
    tctx.fillText(topic.header, 36, 56);
    tctx.strokeStyle = 'rgba(176, 146, 240, 0.4)';
    tctx.beginPath();
    tctx.moveTo(36, 72);
    tctx.lineTo(476, 72);
    tctx.stroke();
    topic.lines.forEach((ln, li) => {
      const ly = 122 + li * 48;
      tctx.fillStyle = 'rgba(155, 118, 230, 0.25)';
      tctx.fillRect(36, ly - 24, 440, 36);
      tctx.fillStyle = '#f5f3fc';
      tctx.font = '500 22px sans-serif';
      tctx.fillText(ln, 52, ly);
    });
    const tex = track(new THREE.CanvasTexture(tc));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = aniso;
    return tex;
  });

  // 18. Framed Royal Abstract Paintings
  const paintingConfigs = [
    { c1: '#140c24', c2: '#3a1e63', acc: '#d4b26a', sub: '#cfd3e8' },
    { c1: '#11101d', c2: '#2d1c47', acc: '#e0c688', sub: '#9e7ce6' },
    { c1: '#1a1129', c2: '#261838', acc: '#c9a65e', sub: '#d8daf0' },
  ];
  const paintingTextures = paintingConfigs.map((cfg, pi) => {
    const pc = document.createElement('canvas');
    pc.width = 256;
    pc.height = 384;
    const pctx = pc.getContext('2d')!;
    const pg = pctx.createLinearGradient(0, 0, 256, 384);
    pg.addColorStop(0, cfg.c1);
    pg.addColorStop(1, cfg.c2);
    pctx.fillStyle = pg;
    pctx.fillRect(0, 0, 256, 384);
    pctx.beginPath();
    pctx.arc(128, 130 + pi * 18, 56, 0, Math.PI * 2);
    pctx.strokeStyle = cfg.acc;
    pctx.lineWidth = 4;
    pctx.stroke();
    pctx.beginPath();
    pctx.arc(128, 130 + pi * 18, 36, 0, Math.PI * 2);
    pctx.fillStyle = 'rgba(218, 184, 114, 0.25)';
    pctx.fill();
    pctx.fillStyle = cfg.sub;
    pctx.globalAlpha = 0.22;
    pctx.fillRect(28, 220, 200, 12);
    pctx.fillRect(48, 254, 160, 8);
    pctx.globalAlpha = 1;
    pctx.strokeStyle = 'rgba(218, 184, 114, 0.45)';
    pctx.lineWidth = 3;
    pctx.strokeRect(18, 18, 220, 348);
    const tex = track(new THREE.CanvasTexture(pc));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = aniso;
    return tex;
  });

  // 19. Illuminated Royal Facade Branding Sign ("HANAN IRFAN")
  const fsCanvas = document.createElement('canvas');
  fsCanvas.width = 1024;
  fsCanvas.height = 192;
  const fsctx = fsCanvas.getContext('2d')!;
  const fsg = fsctx.createLinearGradient(0, 0, 1024, 192);
  fsg.addColorStop(0, '#0f0a1d');
  fsg.addColorStop(0.5, '#211542');
  fsg.addColorStop(1, '#0f0a1d');
  fsctx.fillStyle = fsg;
  fsctx.fillRect(0, 0, 1024, 192);
  fsctx.strokeStyle = '#e5c476';
  fsctx.lineWidth = 6;
  fsctx.strokeRect(10, 10, 1004, 172);
  fsctx.strokeStyle = 'rgba(218, 222, 240, 0.45)';
  fsctx.lineWidth = 2;
  fsctx.strokeRect(20, 20, 984, 152);
  fsctx.fillStyle = '#fff9ee';
  fsctx.font = '700 72px Georgia, serif';
  fsctx.textAlign = 'center';
  fsctx.textBaseline = 'middle';
  fsctx.shadowColor = 'rgba(224, 190, 112, 0.72)';
  fsctx.shadowBlur = 18;
  fsctx.fillText('HANAN IRFAN', 512, 82);
  fsctx.shadowBlur = 0;
  fsctx.fillStyle = '#e2c074';
  fsctx.font = '600 22px sans-serif';
  fsctx.fillText('HI PALACE   ·   AI DEVELOPER   ·   SEO, AEO & GEO', 512, 144);
  const facadeSignTexture = track(new THREE.CanvasTexture(fsCanvas));
  facadeSignTexture.colorSpace = THREE.SRGBColorSpace;
  facadeSignTexture.anisotropy = aniso;

  // 19b. Courtyard Gate Archway Sign ("HANAN IRFAN · HI ESTATE")
  const gsCanvas = document.createElement('canvas');
  gsCanvas.width = 768;
  gsCanvas.height = 128;
  const gsctx = gsCanvas.getContext('2d')!;
  gsctx.fillStyle = '#0e091b';
  gsctx.fillRect(0, 0, 768, 128);
  gsctx.strokeStyle = '#e2bf72';
  gsctx.lineWidth = 5;
  gsctx.strokeRect(8, 8, 752, 112);
  gsctx.fillStyle = '#fcf6e8';
  gsctx.font = '700 46px Georgia, serif';
  gsctx.textAlign = 'center';
  gsctx.textBaseline = 'middle';
  gsctx.fillText('HANAN IRFAN  ·  HI', 384, 52);
  gsctx.fillStyle = '#d8b66e';
  gsctx.font = '600 17px sans-serif';
  gsctx.fillText('WELCOME TO MY DIGITAL PALACE', 384, 94);
  const gateSignTexture = track(new THREE.CanvasTexture(gsCanvas));
  gateSignTexture.colorSpace = THREE.SRGBColorSpace;
  gateSignTexture.anisotropy = aniso;

  // 20. Royal Hanging Tapestry Banner ("HI" Gold Crest on Deep Plum Silk)
  const bnCanvas = document.createElement('canvas');
  bnCanvas.width = 256;
  bnCanvas.height = 640;
  const bnctx = bnCanvas.getContext('2d')!;
  const bng = bnctx.createLinearGradient(0, 0, 0, 640);
  bng.addColorStop(0, '#2e1452');
  bng.addColorStop(0.5, '#421d70');
  bng.addColorStop(1, '#1c0c34');
  bnctx.fillStyle = bng;
  bnctx.fillRect(0, 0, 256, 640);
  bnctx.strokeStyle = '#e4be6a';
  bnctx.lineWidth = 10;
  bnctx.strokeRect(18, 18, 220, 560);
  bnctx.strokeStyle = 'rgba(232, 234, 248, 0.45)';
  bnctx.lineWidth = 3;
  bnctx.strokeRect(34, 34, 188, 528);
  bnctx.beginPath();
  bnctx.arc(128, 230, 64, 0, Math.PI * 2);
  bnctx.strokeStyle = '#e6c57a';
  bnctx.lineWidth = 5;
  bnctx.stroke();
  bnctx.fillStyle = '#faf6ee';
  bnctx.font = '700 68px Georgia, serif';
  bnctx.textAlign = 'center';
  bnctx.textBaseline = 'middle';
  bnctx.fillText('HI', 128, 236);
  bnctx.fillStyle = '#e2be6c';
  bnctx.font = '600 18px sans-serif';
  bnctx.fillText('HANAN', 128, 355);
  bnctx.fillText('IRFAN', 128, 382);
  bnctx.fillStyle = 'rgba(220, 224, 242, 0.68)';
  bnctx.font = '500 14px sans-serif';
  bnctx.fillText('HI ESTATE', 128, 430);
  const bannerTexture = track(new THREE.CanvasTexture(bnCanvas));
  bannerTexture.colorSpace = THREE.SRGBColorSpace;
  bannerTexture.anisotropy = aniso;

  // 21. Crisp Star/Lightning Sparkle Sprite
  const spCanvas = document.createElement('canvas');
  spCanvas.width = 128;
  spCanvas.height = 128;
  const spctx = spCanvas.getContext('2d')!;
  const spg = spctx.createRadialGradient(64, 64, 0, 64, 64, 62);
  spg.addColorStop(0, 'rgba(255,255,255,1)');
  spg.addColorStop(0.22, 'rgba(232,216,255,0.9)');
  spg.addColorStop(0.55, 'rgba(170,130,255,0.28)');
  spg.addColorStop(1, 'rgba(0,0,0,0)');
  spctx.fillStyle = spg;
  spctx.fillRect(0, 0, 128, 128);
  spctx.strokeStyle = 'rgba(255,255,255,0.95)';
  spctx.lineWidth = 3;
  spctx.beginPath();
  spctx.moveTo(64, 6);
  spctx.lineTo(64, 122);
  spctx.moveTo(6, 64);
  spctx.lineTo(122, 64);
  spctx.stroke();
  const sparkleTexture = track(new THREE.CanvasTexture(spCanvas));
  sparkleTexture.colorSpace = THREE.SRGBColorSpace;

  return {
    stoneAlbedo,
    stoneBump,
    marbleFloorAlbedo,
    marbleFloorRough,
    marbleInlayAlbedo,
    wallBoiserieAlbedo,
    ceilingCofferAlbedo,
    darkWoodAlbedo,
    darkWoodBump,
    royalCarpetAlbedo,
    windowGlowMap,
    slateRoofAlbedo,
    groundAlbedo,
    courtyardAlbedo,
    barkAlbedo,
    barkBump,
    leafClusterTexture,
    cypressFoliageTexture,
    moonTexture,
    cloudTexture,
    glowSprite,
    contactShadow,
    crestTexture,
    doorCrestTexture,
    execDisplayTexture,
    techMonitorTextures,
    paintingTextures,
    bookshelfTexture,
    facadeSignTexture,
    gateSignTexture,
    bannerTexture,
    sparkleTexture,
    dispose: () => {
      textures.forEach((t) => t.dispose());
    },
  };
}

export function createBookSpineTexture(
  title: string,
  badge: string,
  coverHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 160, 0);
  grad.addColorStop(0, '#0d0914');
  grad.addColorStop(0.18, coverHex);
  grad.addColorStop(0.82, coverHex);
  grad.addColorStop(1, '#09060e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 160, 512);

  // Embossed gold spine ribs & foil bands
  ctx.fillStyle = '#e0be72';
  ctx.fillRect(10, 26, 140, 8);
  ctx.fillRect(10, 44, 140, 3);
  ctx.fillRect(10, 464, 140, 3);
  ctx.fillRect(10, 478, 140, 8);
  ctx.strokeStyle = 'rgba(224, 190, 114, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 56, 132, 398);

  // Number / badge at top
  ctx.fillStyle = '#f2d99b';
  ctx.font = '700 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge.slice(0, 4), 80, 96);

  // Vertical crisp readable title rotated along spine
  ctx.save();
  ctx.translate(80, 272);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#fff9ee';
  const clean = title.length > 20 ? title.slice(0, 19) + '…' : title;
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(clean, 0, 0);
  ctx.restore();

  // Bottom tiny HI stamp
  ctx.fillStyle = '#e0be72';
  ctx.font = '700 18px Georgia, serif';
  ctx.fillText('HI', 80, 434);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createShelfHeaderTexture(
  title: string,
  subtitle: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#120c22';
  ctx.fillRect(0, 0, 768, 128);
  ctx.strokeStyle = '#e4c274';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 752, 112);
  ctx.fillStyle = '#fff9ee';
  ctx.font = '700 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 384, 52);
  ctx.fillStyle = '#e0be72';
  ctx.font = '600 19px sans-serif';
  ctx.fillText(subtitle, 384, 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createProjectPanelTexture(project: Project, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#110c20');
  grad.addColorStop(0.55, '#20153a');
  grad.addColorStop(1, '#0d0a16');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = 'rgba(214, 180, 108, 0.72)';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 488, 296);

  ctx.strokeStyle = 'rgba(182, 152, 245, 0.48)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 472, 280);

  ctx.fillStyle = '#d8b66e';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(`EXHIBIT ${project.number}   ${project.category.toUpperCase()}`, 36, 58);

  ctx.fillStyle = '#f6f4fc';
  ctx.font = '700 32px Georgia, serif';
  const words = project.title.split(' ');
  let line = '';
  let y = 118;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 432) {
      ctx.fillText(line, 36, y);
      line = w;
      y += 40;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 36, y);

  ctx.fillStyle = '#d0cce2';
  ctx.font = '400 16px sans-serif';
  const snippet = project.description.slice(0, 96) + (project.description.length > 96 ? '...' : '');
  const sWords = snippet.split(' ');
  let sLine = '';
  let sy = Math.max(y + 42, 196);
  for (const w of sWords) {
    const test = sLine ? `${sLine} ${w}` : w;
    if (ctx.measureText(test).width > 432) {
      ctx.fillText(sLine, 36, sy);
      sLine = w;
      sy += 24;
      if (sy > 246) break;
    } else {
      sLine = test;
    }
  }
  if (sLine && sy <= 250) ctx.fillText(sLine, 36, sy);

  ctx.fillStyle = '#e7dfcb';
  ctx.font = '600 15px sans-serif';
  ctx.fillText(`${project.status}  —  Click to inspect`, 36, 282);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createCertificateFrameTexture(
  title: string,
  issuer: string,
  date: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#151024';
  ctx.fillRect(0, 0, 512, 360);
  ctx.strokeStyle = '#d6b46c';
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 324);
  ctx.strokeStyle = 'rgba(218, 222, 240, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 452, 300);

  ctx.fillStyle = '#d6b46c';
  ctx.font = '600 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(issuer.toUpperCase(), 256, 98);

  ctx.fillStyle = '#f8f6fc';
  ctx.font = '700 30px Georgia, serif';
  const words = title.split(' ');
  let ln = '';
  let y = 162;
  for (const w of words) {
    const test = ln ? `${ln} ${w}` : w;
    if (ctx.measureText(test).width > 400) {
      ctx.fillText(ln, 256, y);
      ln = w;
      y += 38;
    } else {
      ln = test;
    }
  }
  if (ln) ctx.fillText(ln, 256, y);

  ctx.fillStyle = '#cfc4f5';
  ctx.font = '500 18px sans-serif';
  ctx.fillText(`Awarded to Abdul Hanan Irfan  ·  ${date}`, 256, 286);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createRoomLabelTexture(
  num: string,
  title: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(13, 9, 24, 0.94)';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(216, 182, 110, 0.78)';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);
  ctx.fillStyle = '#d8b66e';
  ctx.font = '600 19px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`ROOM ${num}`, 256, 44);
  ctx.fillStyle = '#f6f4fc';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText(title, 256, 92);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}
