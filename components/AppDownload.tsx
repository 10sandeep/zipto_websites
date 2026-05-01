'use client';
import { Smartphone, Zap, Shield, MapPin } from 'lucide-react';

const benefits = [
  { icon: Zap,        text: 'Book a ride in under 30 seconds'    },
  { icon: MapPin,     text: 'Real-time driver tracking on map'   },
  { icon: Shield,     text: 'Safe & encrypted payment gateway'   },
  { icon: Smartphone, text: 'Works on all Android & iOS devices' },
];

export default function AppDownload() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div
          className="rounded-3xl overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e3a8a 100%)' }}
        >
          {/* BG decoration */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            className="absolute top-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'rgba(255,255,255,0.05)', filter: 'blur(60px)' }}
          />
          <div
            className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'rgba(255,255,255,0.04)', filter: 'blur(50px)' }}
          />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center p-10 md:p-16" style={{ zIndex: 10 }}>

            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 text-blue-100 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.20)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                Download the app
              </div>
              <h2 className="font-display font-800 text-white tracking-tight mb-5 leading-tight"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                Your rides,<br />in your pocket.
              </h2>
              <p className="text-blue-200 text-lg leading-relaxed mb-8 max-w-sm">
                Download the Zipto app and book rides instantly. Available for free on iOS and Android.
              </p>

              {/* Benefits */}
              <ul className="space-y-3 mb-10">
                {benefits.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm text-blue-100">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)' }}
                    >
                      <Icon size={13} className="text-white" />
                    </div>
                    {text}
                  </li>
                ))}
              </ul>

              {/* Store buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  className="flex items-center gap-3 px-5 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-lg"
                  style={{ background: 'white', color: '#0f172a' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#eff6ff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'white'}
                >
                  <span className="text-2xl">🍎</span>
                  <div className="text-left">
                    <div className="text-[10px] text-slate-500 leading-none mb-0.5">Download on the</div>
                    <div className="font-bold text-sm">App Store</div>
                  </div>
                </button>
                <button
                  className="flex items-center gap-3 px-5 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-lg"
                  style={{ background: 'white', color: '#0f172a' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#eff6ff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'white'}
                >
                  <span className="text-2xl">▶️</span>
                  <div className="text-left">
                    <div className="text-[10px] text-slate-500 leading-none mb-0.5">Get it on</div>
                    <div className="font-bold text-sm">Google Play</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Right — Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative float">
                {/* Phone shell */}
                <div
                  className="w-[220px] rounded-[40px] p-2.5 shadow-2xl"
                  style={{
                    background: '#0f172a',
                    border: '1px solid #334155',
                    boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Notch */}
                  <div className="flex justify-center mb-1">
                    <div className="w-16 h-4 rounded-full" style={{ background: '#1e293b' }} />
                  </div>

                  {/* Screen */}
                  <div className="rounded-[28px] overflow-hidden h-[400px] relative" style={{ background: 'white' }}>
                    {/* Status bar */}
                    <div className="flex justify-between items-center px-5 py-2" style={{ background: '#2563eb' }}>
                      <span className="text-white text-[10px] font-semibold">9:41</span>
                      <span className="text-white text-[10px]">●●●</span>
                    </div>

                    {/* App content */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-[10px] text-slate-400">Good morning</p>
                          <p className="text-sm font-bold text-slate-800">Rahul Kumar 👋</p>
                        </div>
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ background: '#2563eb' }}
                        >
                          R
                        </div>
                      </div>

                      {/* Search bar */}
                      <div
                        className="rounded-xl px-3 py-2 flex items-center gap-2 mb-3"
                        style={{ background: '#f1f5f9' }}
                      >
                        <MapPin size={11} style={{ color: '#3b82f6' }} />
                        <span className="text-[11px] text-slate-400">Where to?</span>
                      </div>

                      {/* Ride types */}
                      <div className="flex gap-2 mb-3">
                        {['🏍️', '🛺', '🚗'].map((e, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-xl p-2 text-center"
                            style={{
                              background: i === 0 ? '#2563eb' : 'white',
                              border: `1px solid ${i === 0 ? '#2563eb' : '#e2e8f0'}`,
                            }}
                          >
                            <div className="text-base">{e}</div>
                            <div
                              className="text-[9px] font-semibold mt-0.5"
                              style={{ color: i === 0 ? 'white' : '#64748b' }}
                            >
                              {['Bike', 'Auto', 'Cab'][i]}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Map mini */}
                      <div
                        className="h-[120px] rounded-xl flex items-center justify-center mb-3 relative overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #dbeafe, #eff6ff)' }}
                      >
                        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 220 120" fill="none">
                          {[20, 40, 60, 80, 100].map(y => <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="#3b82f6" strokeWidth="0.5" />)}
                          {[30, 70, 110, 150, 190].map(x => <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="#3b82f6" strokeWidth="0.5" />)}
                        </svg>
                        <div className="text-2xl relative z-10">🗺️</div>
                      </div>

                      <button
                        className="w-full text-white text-[11px] font-bold py-2.5 rounded-xl"
                        style={{ background: '#2563eb' }}
                      >
                        Book Ride Now →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Floating notification */}
                <div
                  className="absolute -right-8 top-16 rounded-2xl px-3 py-2.5 flex items-center gap-2 w-36"
                  style={{
                    background: 'white',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    border: '1px solid #f1f5f9',
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    style={{ background: '#dcfce7', color: '#16a34a' }}
                  >
                    ✓
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-800">Driver nearby</p>
                    <p className="text-[9px] text-slate-400">1 min away</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
