import React, { useEffect, useRef } from 'react';

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse tracker with smoothing
    const mouse = {
      x: width * 0.5,
      y: height * 0.3,
      targetX: width * 0.5,
      targetY: height * 0.3,
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      mouse.targetX = clientX;
      mouse.targetY = clientY;
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove);

    // Particles array for ambient fluid mesh
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      maxAlpha: number;
      hue: number;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor(width / 35), 45);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 120 + 80,
        alpha: Math.random() * 0.08 + 0.02,
        maxAlpha: Math.random() * 0.12 + 0.03,
        hue: Math.random() > 0.5 ? 185 : 210, // Cyan to Deep Blue
      });
    }

    let time = 0;

    const render = () => {
      time += 0.005;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Mouse interactive radial glow
      const mouseGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        320
      );
      mouseGlow.addColorStop(0, 'rgba(0, 229, 255, 0.08)');
      mouseGlow.addColorStop(0.5, 'rgba(0, 104, 237, 0.03)');
      mouseGlow.addColorStop(1, 'rgba(13, 17, 23, 0)');

      ctx.fillStyle = mouseGlow;
      ctx.fillRect(0, 0, width, height);

      // Render floating ambient particles
      particles.forEach((p) => {
        p.x += p.vx + Math.sin(time + p.y * 0.005) * 0.2;
        p.y += p.vy + Math.cos(time + p.x * 0.005) * 0.2;

        if (p.x < -p.size) p.x = width + p.size;
        if (p.x > width + p.size) p.x = -p.size;
        if (p.y < -p.size) p.y = height + p.size;
        if (p.y > height + p.size) p.y = -p.size;

        const pGlow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        pGlow.addColorStop(0, `hsla(${p.hue}, 100%, 50%, ${p.alpha})`);
        pGlow.addColorStop(1, 'rgba(13, 17, 23, 0)');

        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[0] bg-transparent opacity-80"
    />
  );
};
