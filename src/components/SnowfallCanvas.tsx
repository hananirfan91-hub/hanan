import React, { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  depth: 0 | 1 | 2; // 0: far crisp, 1: mid soft, 2: near bokeh glow
  fallSpeed: number;
  windBias: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  tint: 'white' | 'ice' | 'blue';
  vxOffset: number;
}

const TINT_RGB: Record<Snowflake['tint'], string> = {
  white: '244, 247, 251', // #F4F7FB
  ice: '185, 213, 245',   // #B9D5F5
  blue: '139, 197, 255',  // #8BC5FF
};

function createFlake(width: number, height: number, spawnAtTop = false): Snowflake {
  const roll = Math.random();
  const depth: 0 | 1 | 2 = roll < 0.52 ? 0 : roll < 0.86 ? 1 : 2;

  const radius =
    depth === 0
      ? 0.8 + Math.random() * 0.9
      : depth === 1
      ? 1.5 + Math.random() * 1.2
      : 2.6 + Math.random() * 1.4;

  const fallSpeed =
    depth === 0
      ? 18 + Math.random() * 16
      : depth === 1
      ? 30 + Math.random() * 20
      : 44 + Math.random() * 22;

  const opacity =
    depth === 0
      ? 0.22 + Math.random() * 0.22
      : depth === 1
      ? 0.34 + Math.random() * 0.24
      : 0.24 + Math.random() * 0.22;

  const tintRoll = Math.random();
  const tint: Snowflake['tint'] =
    tintRoll < 0.58 ? 'white' : tintRoll < 0.88 ? 'ice' : 'blue';

  return {
    x: Math.random() * width,
    y: spawnAtTop ? -radius * 3 - Math.random() * 40 : Math.random() * height,
    radius,
    depth,
    fallSpeed,
    windBias: (depth === 0 ? 4 : depth === 1 ? 8 : 11) + (Math.random() - 0.3) * 6,
    swayAmp: depth === 0 ? 6 + Math.random() * 8 : 10 + Math.random() * 14,
    swayFreq: 0.45 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    opacity,
    tint,
    vxOffset: 0,
  };
}

function getTargetFlakeCount(width: number, height: number): number {
  const areaCount = Math.floor((width * height) / 16500);
  if (width < 640) {
    return Math.max(36, Math.min(54, areaCount));
  }
  if (width < 1024) {
    return Math.max(55, Math.min(82, areaCount));
  }
  return Math.max(72, Math.min(115, areaCount));
}

export const SnowfallCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId = 0;
    let isPaused = document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    // Pre-render soft radial glow sprite per tint for depth === 2 flakes (60fps friendly)
    const glowSprites: Record<Snowflake['tint'], HTMLCanvasElement> = {
      white: document.createElement('canvas'),
      ice: document.createElement('canvas'),
      blue: document.createElement('canvas'),
    };
    const spriteSize = 32;
    const half = spriteSize / 2;

    (Object.keys(TINT_RGB) as Snowflake['tint'][]).forEach((tint) => {
      const sprite = glowSprites[tint];
      sprite.width = spriteSize;
      sprite.height = spriteSize;
      const sCtx = sprite.getContext('2d');
      if (!sCtx) return;
      const rgb = TINT_RGB[tint];
      const grad = sCtx.createRadialGradient(half, half, 0.5, half, half, half);
      grad.addColorStop(0, `rgba(${rgb}, 0.95)`);
      grad.addColorStop(0.35, `rgba(${rgb}, 0.55)`);
      grad.addColorStop(0.7, `rgba(${rgb}, 0.16)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(half, half, half, 0, Math.PI * 2);
      sCtx.fill();
    });

    const pointer = { x: -9999, y: -9999, active: false };
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const resizeCanvas = () => {
      const prevWidth = width || window.innerWidth;
      const prevHeight = height || window.innerHeight;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetFlakeCount(width, height);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, false));
      } else {
        const scaleX = width / Math.max(1, prevWidth);
        const scaleY = height / Math.max(1, prevHeight);
        flakes.forEach((flake) => {
          flake.x *= scaleX;
          flake.y *= scaleY;
        });

        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, false));
        }
        if (flakes.length > targetCount) {
          flakes.length = targetCount;
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused) {
        lastTime = performance.now();
      }
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (isPaused || motionQuery.matches) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Gentle global atmospheric gust wave
      const globalGust = Math.sin(elapsed * 0.22) * 5;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        // Vertical fall
        f.y += f.fallSpeed * dt;

        // Subtle sinusoidal horizontal flutter + light wind
        const swayVelocity = Math.cos(elapsed * f.swayFreq + f.phase) * f.swayAmp;

        // Gentle pointer breeze interaction on desktop
        if (isFinePointer && pointer.active && f.depth >= 1) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const influenceRadius = 96;
          if (distSq < influenceRadius * influenceRadius && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / influenceRadius) * 28;
            f.vxOffset += (dx / dist) * force * dt;
          }
        }

        // Smoothly damp pointer velocity offset
        f.vxOffset *= Math.pow(0.08, dt);

        f.x += (f.windBias + globalGust + swayVelocity) * dt + f.vxOffset * dt * 12;

        // Wrap around viewport edges smoothly
        if (f.y > height + f.radius * 4) {
          f.y = -f.radius * 3;
          f.x = Math.random() * width;
          f.vxOffset = 0;
        }
        if (f.x > width + f.radius * 4) {
          f.x = -f.radius * 3;
        } else if (f.x < -f.radius * 4) {
          f.x = width + f.radius * 3;
        }

        if (f.depth === 2) {
          ctx.globalAlpha = f.opacity;
          const size = f.radius * 3.4;
          ctx.drawImage(glowSprites[f.tint], f.x - size / 2, f.y - size / 2, size, size);
        } else {
          ctx.globalAlpha = f.opacity;
          ctx.fillStyle = `rgb(${TINT_RGB[f.tint]})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleReducedMotionChange);
    if (isFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    lastTime = performance.now();
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleReducedMotionChange);
      if (isFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[15]"
    />
  );
};
