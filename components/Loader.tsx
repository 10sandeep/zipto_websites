'use client';
import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 1600);
    const t2 = setTimeout(() => setVisible(false), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center transition-opacity duration-500"
      style={{
        zIndex: 9999,
        background: 'white',
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? 'none' : 'auto',
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center scale-in"
            style={{
              background: 'linear-gradient(135deg, #2563eb, #1e40af)',
              boxShadow: '0 16px 40px rgba(37,99,235,0.40)',
            }}
          >
            <Zap size={28} className="text-white fill-white" />
          </div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-2xl animate-ping"
            style={{ border: '2px solid #60a5fa', opacity: 0.4 }}
          />
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-display font-800 text-2xl text-slate-900">Zip</span>
          <span className="font-display font-800 text-2xl" style={{ color: '#2563eb' }}>to</span>
        </div>

        <div className="flex gap-1.5 mt-1">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full animate-bounce"
              style={{ background: '#2563eb', animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
