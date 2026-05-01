'use client';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 85000, suffix: '+', label: 'Rides Completed',  sub: 'and growing every day'     },
  { value: 1200,  suffix: '+', label: 'Active Drivers',   sub: 'verified & trained'         },
  { value: 6,     suffix: '',  label: 'Cities Covered',   sub: 'expanding across Odisha'    },
  { value: 4.9,   suffix: '',  label: 'Average Rating',   sub: 'from 12,000+ reviews'       },
];

function useCounter(target: number, duration = 2000, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const isFloat = !Number.isInteger(target);
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isFloat ? +(eased * target).toFixed(1) : Math.round(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, sub, delay }: {
  value: number; suffix: string; label: string; sub: string; delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count = useCounter(value, 2000, started);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-2xl p-8 text-center transition-all duration-300 cursor-default"
      style={{
        background: 'rgba(255,255,255,0.12)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.20)',
        animationDelay: `${delay}s`,
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.18)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
        (e.currentTarget as HTMLElement).style.transform = '';
      }}
    >
      <div className="font-display font-800 mb-2 text-gradient-white"
        style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'white' }}
      >
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-semibold text-white text-lg mb-1">{label}</div>
      <div className="text-blue-200 text-sm">{sub}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 40%, #1e3a8a 100%)' }}
    >
      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.04)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.04)', filter: 'blur(60px)' }} />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative" style={{ zIndex: 10 }}>
        <div className="text-center mb-14">
          <h2 className="font-display font-800 text-white tracking-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Zipto by the numbers
          </h2>
          <p className="text-blue-200 text-lg">Real impact, real growth — every single day.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
