import * as THREE from 'three';

export interface GrandHallFrameController {
  texture: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Crisp high-resolution static showcase display mounted inside the Grand Hall
 * main architectural frame. Zero autoplay loops, zero separate video controls.
 * Clicking the frame opens the About Me content directly.
 */
export function createGrandHallMainFrame(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): GrandHallFrameController {
  const width = 1024;
  const height = 576;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy || 4, 8);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  let portraitImg: HTMLImageElement | null = null;
  let portraitReady = false;
  let disposed = false;

  const paint = () => {
    // Deep rich obsidian-violet royal backdrop
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#0a0714');
    bg.addColorStop(0.5, '#191030');
    bg.addColorStop(1, '#080510');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle warm champagne radial behind portrait
    const aura = ctx.createRadialGradient(215, 290, 20, 215, 290, 260);
    aura.addColorStop(0, 'rgba(218, 180, 102, 0.28)');
    aura.addColorStop(0.55, 'rgba(130, 86, 224, 0.14)');
    aura.addColorStop(1, 'rgba(10, 7, 20, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    // Crisp double champagne-gold architectural frame border
    ctx.strokeStyle = '#dfb968';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, width - 36, height - 36);
    ctx.strokeStyle = 'rgba(216, 220, 240, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(30, 30, width - 60, height - 60);

    // Top bar branding
    ctx.fillStyle = '#e5c57e';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('HI  ·  EXECUTIVE INTRODUCTION HALL', 54, 68);

    ctx.fillStyle = 'rgba(224, 218, 244, 0.85)';
    ctx.textAlign = 'right';
    ctx.fillText('RAHIM YAR KHAN, PAKISTAN', width - 54, 68);

    ctx.strokeStyle = 'rgba(223, 185, 104, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(54, 86);
    ctx.lineTo(width - 54, 86);
    ctx.stroke();

    // Portrait aperture on left
    const cx = 212;
    const cy = 298;
    const r = 112;

    ctx.strokeStyle = '#e5c57e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(218, 222, 240, 0.48)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (portraitReady && portraitImg) {
      const iw = portraitImg.naturalWidth || 1;
      const ih = portraitImg.naturalHeight || 1;
      const scale = Math.max((r * 2) / iw, (r * 2) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(portraitImg, cx - dw / 2, cy - dh / 2, dw, dh);
    } else {
      const pg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      pg.addColorStop(0, '#2b1950');
      pg.addColorStop(1, '#110b22');
      ctx.fillStyle = pg;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = '#fbf4e4';
      ctx.font = '700 88px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('HI', cx, cy + 4);
    }
    ctx.restore();

    // Right side identity & highlights
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#e5c57e';
    ctx.font = '600 18px sans-serif';
    ctx.fillText('ABOUT ME', 376, 178);

    ctx.fillStyle = '#fffdf8';
    ctx.font = '700 68px Georgia, serif';
    ctx.fillText('HANAN IRFAN', 376, 248);

    ctx.fillStyle = '#d9ccfc';
    ctx.font = '500 25px sans-serif';
    ctx.fillText('AI Developer  ·  SEO, AEO & GEO Specialist', 376, 294);

    ctx.fillStyle = '#d4d0e6';
    ctx.font = '400 20px sans-serif';
    ctx.fillText('BS Computer Science — KFUEIT (5th Semester, CGPA 3.65)', 376, 344);
    ctx.fillText('Founder & AI Developer — The Sports Room (HI Digital Group)', 376, 378);
    ctx.fillText('ACM KFUEIT Dev Head  ·  Google AI Professional Certificate', 376, 412);

    // Subtle divider & direct click hint bar
    ctx.fillStyle = 'rgba(223, 185, 104, 0.14)';
    ctx.fillRect(376, 444, 592, 54);
    ctx.strokeStyle = 'rgba(223, 185, 104, 0.58)';
    ctx.lineWidth = 2;
    ctx.strokeRect(376, 444, 592, 54);

    ctx.fillStyle = '#f8e6bd';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CLICK THIS FRAME TO OPEN FULL ABOUT ME', 672, 478);

    // Subtle footer line
    ctx.fillStyle = 'rgba(210, 204, 232, 0.72)';
    ctx.font = '500 16px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('hananirfan91@gmail.com  ·  hanan56.vercel.app', 54, height - 48);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#e5c57e';
    ctx.fillText('Click any book on the shelves to open instantly', width - 54, height - 48);

    texture.needsUpdate = true;
  };

  paint();

  if (typeof Image !== 'undefined' && !isSoftwareGl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      portraitImg = img;
      portraitReady = true;
      paint();
    };
    img.onerror = () => {
      const fb = new Image();
      fb.crossOrigin = 'anonymous';
      fb.onload = () => {
        if (disposed) return;
        portraitImg = fb;
        portraitReady = true;
        paint();
      };
      fb.src = '/avatar.jpg';
    };
    img.src = '/avatar.webp';
  }

  return {
    texture,
    dispose: () => {
      disposed = true;
      texture.dispose();
    },
  };
}
