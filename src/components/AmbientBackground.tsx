import React, { useEffect, useRef } from 'react';

// Sacred Geometry Lotus Mandala in Antique Champagne Gold
export const SacredLotusMandala: React.FC<{ className?: string }> = ({
  className = 'w-[600px] h-[600px]',
}) => (
  <svg
    viewBox="0 0 400 400"
    className={`pointer-events-none ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="emeraldMandalaGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F0DCA6" stopOpacity="0.42" />
        <stop offset="40%" stopColor="#C6A15B" stopOpacity="0.2" />
        <stop offset="72%" stopColor="#123C32" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#051813" stopOpacity="0" />
      </radialGradient>
    </defs>

    <circle cx="200" cy="200" r="185" fill="url(#emeraldMandalaGlow)" opacity="0.35" />
    <circle cx="200" cy="200" r="190" stroke="#F0DCA6" strokeWidth="0.7" strokeDasharray="6 7" opacity="0.45" />
    <circle cx="200" cy="200" r="160" stroke="#C6A15B" strokeWidth="0.8" opacity="0.45" />
    <circle cx="200" cy="200" r="120" stroke="#F0DCA6" strokeWidth="0.6" strokeDasharray="4 5" opacity="0.38" />
    <circle cx="200" cy="200" r="80" stroke="#C6A15B" strokeWidth="0.8" opacity="0.45" />
    <circle cx="200" cy="200" r="40" stroke="#FAF0CE" strokeWidth="0.7" opacity="0.52" />

    {Array.from({ length: 12 }).map((_, i) => (
      <g key={`outer-${i}`} transform={`rotate(${i * 30} 200 200)`}>
        <path
          d="M200 35 C238 85 238 140 200 180 C162 140 162 85 200 35 Z"
          stroke="#F0DCA6"
          strokeWidth="0.85"
          fill="rgba(240, 220, 166, 0.03)"
          opacity="0.55"
        />
        <circle cx="200" cy="24" r="2.2" fill="#F0DCA6" opacity="0.72" />
      </g>
    ))}

    {Array.from({ length: 12 }).map((_, i) => (
      <g key={`inner-${i}`} transform={`rotate(${i * 30 + 15} 200 200)`}>
        <path
          d="M200 78 C222 115 222 145 200 172 C178 145 178 115 200 78 Z"
          stroke="#C6A15B"
          strokeWidth="0.75"
          fill="rgba(198, 161, 91, 0.045)"
          opacity="0.48"
        />
      </g>
    ))}

    <circle cx="200" cy="200" r="7" fill="#F0DCA6" opacity="0.78" />
    <circle cx="200" cy="200" r="3" fill="#FFF9EF" opacity="0.9" />
  </svg>
);

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let lastWidth = width;

    const onResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) > 40) {
        lastWidth = window.innerWidth;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Calm floating champagne-gold motes & soft bokeh orbs
    const count = window.innerWidth < 640 ? 22 : 42;
    const motes = Array.from({ length: count }, (_, i) => {
      const isBokeh = i % 6 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isBokeh ? Math.random() * 14 + 7 : Math.random() * 2 + 0.7,
        alpha: isBokeh ? Math.random() * 0.09 + 0.03 : Math.random() * 0.42 + 0.14,
        speedY: -(Math.random() * 0.22 + 0.06),
        speedX: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        isBokeh,
        color: i % 3 === 0 ? '#FAF0CE' : i % 3 === 1 ? '#F0DCA6' : '#C6A15B',
      };
    });

    let frame = 0;
    let isRunning = true;

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < count; i++) {
        const p = motes[i];
        p.y += p.speedY;
        p.x += p.speedX;
        const twinkle = 0.78 + 0.22 * Math.sin(frame * 0.025 + p.phase);

        if (p.y < -25) p.y = height + 25;
        if (p.x < -25) p.x = width + 25;
        if (p.x > width + 25) p.x = -25;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.isBokeh) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(198,161,91,0)');
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = p.color;
        }
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fill();
      }

      frame++;
      animId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        cancelAnimationFrame(animId);
      } else if (!isRunning) {
        isRunning = true;
        animId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility, { passive: true });
    render();

    return () => {
      isRunning = false;
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      id="ambient-background"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#051813]"
      aria-hidden="true"
    >
      {/* Layered Deep Emerald, Dark Teal & Warm Champagne Gold Ambient Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-[680px] bg-gradient-to-b from-[#13463A]/60 via-[#0B3028]/35 to-transparent blur-[110px]" />
      <div className="absolute top-[28%] -left-40 w-[560px] h-[560px] rounded-full bg-[#C6A15B]/16 blur-[130px]" />
      <div className="absolute top-[48%] -right-40 w-[580px] h-[580px] rounded-full bg-[#0E4A42]/38 blur-[130px]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[520px] bg-gradient-to-t from-[#C6A15B]/16 via-[#0B3028]/30 to-transparent blur-[120px]" />

      {/* Subtle Diagonal Champagne Light Beams */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(240,220,166,0.08)_0%,transparent_48%),radial-gradient(ellipse_at_80%_75%,rgba(198,161,91,0.08)_0%,transparent_48%)]" />

      {/* Floating Golden Motes & Soft Bokeh */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* Rotating Sacred Lotus Mandala */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.18]">
        <SacredLotusMandala className="w-[460px] h-[460px] sm:w-[740px] sm:h-[740px] lg:w-[960px] lg:h-[960px] animate-spin-slow" />
      </div>
    </div>
  );
};
