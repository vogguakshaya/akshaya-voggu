import { useEffect, useRef } from 'react';

const PALETTES = [
  { name: 'blue', rgb: '56, 189, 248', coreRgb: '186, 230, 253' },
  { name: 'indigo', rgb: '129, 140, 248', coreRgb: '224, 231, 255' },
  { name: 'purple', rgb: '168, 85, 247', coreRgb: '243, 232, 255' },
];

/**
 * Creates a small offscreen radial glow sprite for fast, smooth Canvas2D rendering.
 */
function createGlowSprite(rgb, coreRgb) {
  const size = 48;
  const half = size / 2;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (!sCtx) return sprite;

  const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, `rgba(${coreRgb}, 0.95)`);
  grad.addColorStop(0.22, `rgba(${rgb}, 0.65)`);
  grad.addColorStop(0.55, `rgba(${rgb}, 0.14)`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);

  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Full-page neural-network particle constellation background.
 * - Renders layered blue/indigo/purple nodes with organic drift and distance-based links
 * - Follows mouse/touch gently with a subtle radial aura
 * - Scales particle density for mobile & desktop and cleans up all listeners on unmount
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let animationFrameId = null;
    let resizeTimeoutId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.4,
      x: width * 0.5,
      y: height * 0.4,
      active: false,
      strength: 0,
    };

    const sprites = PALETTES.map((palette) =>
      createGlowSprite(palette.rgb, palette.coreRgb)
    );

    let particles = [];
    let linkDistance = 135;
    let pointerRadius = 175;

    const computeConfig = () => {
      isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const area = width * height;

      if (isMobile) {
        linkDistance = 102;
        pointerRadius = 125;
        return Math.min(82, Math.max(48, Math.floor(area / 9500)));
      }

      if (isTablet) {
        linkDistance = 122;
        pointerRadius = 155;
        return Math.min(135, Math.max(90, Math.floor(area / 9500)));
      }

      linkDistance = 138;
      pointerRadius = 185;
      return Math.min(220, Math.max(135, Math.floor(area / 9200)));
    };

    const createParticles = () => {
      const count = computeConfig();
      particles = Array.from({ length: count }, (_, index) => {
        const depth = 0.28 + Math.random() * 0.72; // 0.28 (far) -> 1.0 (near)
        const angle = Math.random() * Math.PI * 2;
        const baseSpeed = (0.11 + Math.random() * 0.22) * (0.55 + depth * 0.6);
        // Bias toward blue & indigo with subtle purple accents
        const paletteRoll = Math.random();
        const paletteIndex = paletteRoll < 0.46 ? 0 : paletteRoll < 0.74 ? 1 : 2;

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * baseSpeed,
          vy: Math.sin(angle) * baseSpeed,
          baseVx: Math.cos(angle) * baseSpeed,
          baseVy: Math.sin(angle) * baseSpeed,
          radius: (0.65 + depth * 1.45),
          alpha: 0.22 + depth * 0.52,
          depth,
          phase: index * 0.47 + Math.random() * Math.PI * 2,
          driftFreq: 0.00035 + Math.random() * 0.00035,
          paletteIndex,
        };
      });
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawAmbientGlow = () => {
      // Subtle static ambient blue & purple nebula washes for neural depth
      const blueGlow = ctx.createRadialGradient(
        width * 0.22,
        height * 0.22,
        0,
        width * 0.22,
        height * 0.22,
        Math.max(width, height) * 0.48
      );
      blueGlow.addColorStop(0, 'rgba(37, 99, 235, 0.075)');
      blueGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.028)');
      blueGlow.addColorStop(1, 'rgba(5, 9, 20, 0)');
      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      const purpleGlow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.72,
        0,
        width * 0.78,
        height * 0.72,
        Math.max(width, height) * 0.5
      );
      purpleGlow.addColorStop(0, 'rgba(139, 92, 246, 0.08)');
      purpleGlow.addColorStop(0.5, 'rgba(99, 102, 241, 0.03)');
      purpleGlow.addColorStop(1, 'rgba(5, 9, 20, 0)');
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawPointerGlow = () => {
      if (pointer.strength <= 0.01) return;

      const glowRadius = isMobile ? 180 : 280;
      const aura = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        glowRadius
      );
      aura.addColorStop(0, `rgba(99, 102, 241, ${0.085 * pointer.strength})`);
      aura.addColorStop(0.38, `rgba(56, 189, 248, ${0.045 * pointer.strength})`);
      aura.addColorStop(0.75, `rgba(168, 85, 247, ${0.018 * pointer.strength})`);
      aura.addColorStop(1, 'rgba(5, 9, 20, 0)');

      ctx.fillStyle = aura;
      ctx.fillRect(
        pointer.x - glowRadius,
        pointer.y - glowRadius,
        glowRadius * 2,
        glowRadius * 2
      );
    };

    const renderFrame = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation and fade
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.06;

      drawAmbientGlow();
      drawPointerGlow();

      const maxDistSq = linkDistance * linkDistance;
      const pointerDistSq = pointerRadius * pointerRadius;
      const margin = 28;

      // 1. Update particle positions gently & organically
      if (!prefersReducedMotion) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          // Gentle low-frequency sinusoidal steering for organic drift
          const wobbleX = Math.cos(time * p.driftFreq + p.phase) * 0.012 * p.depth;
          const wobbleY = Math.sin(time * p.driftFreq * 1.15 + p.phase) * 0.012 * p.depth;

          p.vx += (p.baseVx + wobbleX - p.vx) * 0.025;
          p.vy += (p.baseVy + wobbleY - p.vy) * 0.025;

          // Subtle response to pointer movement
          if (pointer.strength > 0.02) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 16 && distSq < pointerDistSq) {
              const dist = Math.sqrt(distSq);
              const influence = (1 - dist / pointerRadius) * pointer.strength;
              // Gentle tangential swirl + subtle pull toward cursor field
              const nx = dx / dist;
              const ny = dy / dist;
              p.vx += (nx * 0.022 - ny * 0.014) * influence * p.depth;
              p.vy += (ny * 0.022 + nx * 0.014) * influence * p.depth;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          // Seamless edge wrap
          if (p.x < -margin) p.x = width + margin;
          else if (p.x > width + margin) p.x = -margin;

          if (p.y < -margin) p.y = height + margin;
          else if (p.y > height + margin) p.y = -margin;
        }
      }

      // 2. Draw fine distance-based neural connections
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        let connections = 0;

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const proximity = 1 - dist / linkDistance;
            const depthFactor = (a.depth + b.depth) * 0.5;
            const alpha = proximity * proximity * (0.14 + depthFactor * 0.14);

            if (alpha > 0.012) {
              const usePurple = a.paletteIndex === 2 || b.paletteIndex === 2;
              const rgb = usePurple ? '139, 92, 246' : '96, 165, 250';
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
              ctx.stroke();

              connections += 1;
              if (connections >= 6) break;
            }
          }
        }

        // Delicate links from nearby nodes to pointer
        if (pointer.strength > 0.04) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pDistSq = pdx * pdx + pdy * pdy;

          if (pDistSq < pointerDistSq) {
            const pDist = Math.sqrt(pDistSq);
            const alpha = (1 - pDist / pointerRadius) * 0.2 * pointer.strength * a.depth;
            if (alpha > 0.015) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
              ctx.stroke();
            }
          }
        }
      }

      // 3. Draw glowing particles with depth-scaled size & opacity
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const sprite = sprites[p.paletteIndex];
        const drawSize = p.radius * 7.2;

        ctx.globalAlpha = p.alpha;
        ctx.drawImage(
          sprite,
          p.x - drawSize * 0.5,
          p.y - drawSize * 0.5,
          drawSize,
          drawSize
        );
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion && document.visibilityState !== 'hidden') {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (prefersReducedMotion) {
        renderFrame(0);
      } else {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleResize = () => {
      if (resizeTimeoutId) window.clearTimeout(resizeTimeoutId);
      resizeTimeoutId = window.setTimeout(() => {
        resizeCanvas();
        if (prefersReducedMotion) renderFrame(0);
      }, 120);
    };

    const handlePointerMove = (event) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };

    const handleTouchMove = (event) => {
      if (event.touches && event.touches.length > 0) {
        pointer.targetX = event.touches[0].clientX;
        pointer.targetY = event.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        startLoop();
      }
    };

    const handleMotionPreferenceChange = (event) => {
      prefersReducedMotion = event.matches;
      startLoop();
    };

    resizeCanvas();
    startLoop();

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handlePointerLeave, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionPreferenceChange);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      if (resizeTimeoutId) window.clearTimeout(resizeTimeoutId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handlePointerLeave);
      window.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionPreferenceChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
