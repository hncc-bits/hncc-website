import { useEffect, useRef } from 'react';

const COLORS = ['#ffffff', '#e0f2fe', '#bae6fd'];

function createSnowflakeSprite(color) {
  const size = 48;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const center = size / 2;
  const r = size * 0.4;

  sctx.translate(center, center);
  sctx.strokeStyle = color;
  sctx.lineWidth = r * 0.18;
  sctx.lineCap = 'round';
  sctx.lineJoin = 'round';

  for (let arm = 0; arm < 6; arm += 1) {
    sctx.save();
    sctx.rotate((arm * Math.PI) / 3);

    // Main arm stem
    sctx.beginPath();
    sctx.moveTo(0, 0);
    sctx.lineTo(0, -r);
    sctx.stroke();

    // Symmetric V-branches matching the uploaded snowflake icon
    sctx.beginPath();
    sctx.moveTo(-r * 0.28, -r * 0.76);
    sctx.lineTo(0, -r * 0.48);
    sctx.lineTo(r * 0.28, -r * 0.76);
    sctx.stroke();

    sctx.restore();
  }

  return sprite;
}

function createFlake(width, height, spawnAtTop = false) {
  return {
    x: Math.random() * width,
    y: spawnAtTop ? -Math.random() * 24 : Math.random() * height,
    size: 10 + Math.random() * 11, // Crisp 10-21px diameter snowflake icon
    vy: 14 + Math.random() * 14, // Constant slow vertical speed (14-28 CSS px/sec)
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.5,
    alpha: 0.35 + Math.random() * 0.45,
    colorIndex: Math.floor(Math.random() * COLORS.length),
  };
}

function getTargetCount(width, height) {
  return Math.min(55, Math.max(18, Math.round((width * height) / 28000)));
}

function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const sprites = COLORS.map((color) => createSnowflakeSprite(color));

    let active = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes = [];
    let rafId = null;
    let lastTime = null;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetCount(width, height);
      while (flakes.length < targetCount) {
        flakes.push(createFlake(width, height, false));
      }
      if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
      for (let i = 0; i < flakes.length; i += 1) {
        if (flakes[i].x > width) {
          flakes[i].x = Math.random() * width;
        }
        if (flakes[i].y > height) {
          flakes[i].y = Math.random() * height;
        }
      }
    };

    const drawFrame = (dt) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        if (dt > 0) {
          flake.y += flake.vy * dt;
          flake.rotation += flake.rotSpeed * dt;

          if (flake.y > height + flake.size) {
            flake.y = -flake.size;
            flake.x = Math.random() * width;
          }
        }

        const sprite = sprites[flake.colorIndex];
        const half = flake.size / 2;
        ctx.save();
        ctx.globalAlpha = flake.alpha;
        ctx.translate(flake.x, flake.y);
        ctx.rotate(flake.rotation);
        ctx.drawImage(sprite, -half, -half, flake.size, flake.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    syncCanvasSize();

    if (prefersReducedMotion) {
      drawFrame(0);
      window.addEventListener('resize', syncCanvasSize);
      return () => {
        active = false;
        window.removeEventListener('resize', syncCanvasSize);
      };
    }

    const tick = (now) => {
      if (!active) return;

      if (lastTime === null) {
        lastTime = now;
      }
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;

      // Ignore stalled frames (>100ms) and clamp dt so speed never spikes
      const dt = rawDt > 0.1 ? 0 : Math.min(rawDt, 0.033);

      if (!document.hidden) {
        drawFrame(dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      syncCanvasSize();
      lastTime = null;
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        lastTime = null;
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="tsparticles"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}

export default Snowfall;
