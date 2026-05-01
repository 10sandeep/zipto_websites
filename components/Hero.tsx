'use client';
import { MapPin, Navigation, Star, Clock, Shield, ChevronRight } from 'lucide-react';

const trustBadges = [
  { icon: Star,   label: '4.9 Rating',      sub: 'from 12k+ users'   },
  { icon: Shield, label: 'Verified Drivers', sub: 'fully screened'    },
  { icon: Clock,  label: '< 3 min pickup',   sub: 'avg. wait time'    },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[68px]"
      style={{ background: 'linear-gradient(145deg, #f8faff 0%, #eff6ff 40%, #ffffff 100%)' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 section-pattern opacity-50 pointer-events-none" />
      <div
        className="absolute top-10 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', transform: 'translateX(30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)', transform: 'translateX(-30%)' }}
      />

      {/* Floating dots */}
      <div className="absolute top-32 right-[38%] w-4 h-4 rounded-full float pointer-events-none hidden lg:block" style={{ background: 'rgba(59,130,246,0.25)' }} />
      <div className="absolute top-60 right-[28%] w-2.5 h-2.5 rounded-full float-delay pointer-events-none hidden lg:block" style={{ background: 'rgba(37,99,235,0.20)' }} />
      <div className="absolute bottom-40 left-[12%] w-5 h-5 rounded-full float pointer-events-none hidden lg:block" style={{ background: 'rgba(147,197,253,0.30)' }} />

      <div className="max-w-7xl mx-auto px-5 md:px-8 w-full py-16 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

        {/* LEFT */}
        <div className="fade-in-up">
          <div className="inline-flex items-center gap-2 text-blue-700 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(219,234,254,0.8)', border: '1px solid rgba(147,197,253,0.6)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Now live in Bhubaneswar &amp; Cuttack
          </div>

          <h1 className="font-display font-800 leading-[1.06] text-slate-900 tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.6rem, 5vw, 4rem)' }}
          >
            Smart Ride<br />Booking{' '}
            <span className="text-gradient">Made Simple</span>
          </h1>

          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-[480px]">
            Affordable, fast, and safe rides at your fingertips. Book a bike, auto, or cab
            in seconds — and get there in style.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <button className="btn-primary px-7 py-3.5 rounded-2xl text-base font-semibold flex items-center gap-2">
              Book a Ride
              <ChevronRight size={18} />
            </button>
            <button className="btn-outline px-7 py-3.5 rounded-2xl text-base font-semibold">
              Become a Driver
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6">
            {trustBadges.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Icon size={15} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{label}</p>
                  <p className="text-xs text-slate-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Booking UI mockup */}
        <div className="relative flex justify-center lg:justify-end scale-in" style={{ animationDelay: '0.2s' }}>

          {/* Floating stat cards */}
          <div className="absolute -left-4 top-8 glass-card rounded-2xl px-4 py-3 flex items-center gap-3 float z-10 hidden sm:flex">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#dcfce7' }}>
              <span className="text-green-600 text-xs font-bold">✓</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">Ride confirmed!</p>
              <p className="text-[11px] text-slate-400">Driver 2 min away</p>
            </div>
          </div>

          <div className="absolute -right-2 bottom-20 glass-card rounded-2xl px-4 py-3 float-delay z-10 hidden sm:flex items-center gap-2">
            <div className="flex" style={{ marginRight: '4px' }}>
              {['#3b82f6', '#2563eb', '#1d4ed8'].map((c, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full border-2 border-white"
                  style={{ background: c, marginLeft: i > 0 ? '-8px' : '0' }}
                />
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-700">320 rides today</p>
          </div>

          {/* Main booking card */}
          <div className="glass-card rounded-3xl p-6 w-full max-w-[340px] shadow-2xl" style={{ boxShadow: '0 25px 60px rgba(37,99,235,0.15), 0 8px 32px rgba(37,99,235,0.08)' }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-display font-700 text-lg text-slate-900">Book your ride</p>
                <p className="text-xs text-slate-400 mt-0.5">Fast. Safe. Affordable.</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Navigation size={18} className="text-white" />
              </div>
            </div>

            {/* Location inputs */}
            <div className="space-y-2 mb-4">
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-600" />
                <input
                  readOnly
                  defaultValue="My Location"
                  className="w-full rounded-xl pl-9 pr-4 py-3 text-sm font-medium text-slate-700 outline-none cursor-default"
                  style={{ background: '#eff6ff', border: '1px solid #bfdbfe' }}
                />
              </div>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <MapPin size={14} className="text-slate-400" />
                </div>
                <input
                  readOnly
                  defaultValue="Where to?"
                  className="w-full rounded-xl pl-9 pr-4 py-3 text-sm font-medium text-slate-400 outline-none cursor-default"
                  style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                />
              </div>
            </div>

            {/* Ride types */}
            <div className="grid grid-cols-3 gap-2 mb-5">
              {[
                { icon: '🏍️', label: 'Bike',  price: '₹25', active: true  },
                { icon: '🛺',  label: 'Auto',  price: '₹50', active: false },
                { icon: '🚗',  label: 'Cab',   price: '₹90', active: false },
              ].map(({ icon, label, price, active }) => (
                <div
                  key={label}
                  className={`rounded-xl p-2.5 text-center border transition-all cursor-pointer ${
                    active ? 'border-blue-600' : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                  style={active ? { background: '#2563eb' } : {}}
                >
                  <div className="text-xl mb-1">{icon}</div>
                  <p className={`text-[11px] font-semibold ${active ? 'text-white' : 'text-slate-700'}`}>{label}</p>
                  <p className={`text-[10px] mt-0.5 ${active ? 'text-blue-200' : 'text-slate-400'}`}>{price}</p>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden h-[130px] mb-4" style={{ background: 'linear-gradient(135deg, #dbeafe, #eff6ff)', border: '1px solid #bfdbfe' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 340 130" fill="none">
                  {[20, 40, 60, 80, 100].map(y => <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="#3b82f6" strokeWidth="0.5" />)}
                  {[40, 80, 120, 160, 200, 240, 280].map(x => <line key={x} x1={x} y1="0" x2={x} y2="130" stroke="#3b82f6" strokeWidth="0.5" />)}
                </svg>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 340 130" fill="none">
                  <path d="M50 100 Q100 60 170 65 Q230 70 290 30" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="6 4" fill="none" strokeLinecap="round" />
                  <circle cx="50" cy="100" r="6" fill="#2563eb" />
                  <circle cx="50" cy="100" r="10" fill="#2563eb" opacity="0.2" />
                  <circle cx="290" cy="30" r="6" fill="#1d4ed8" />
                  <circle cx="290" cy="30" r="10" fill="#1d4ed8" opacity="0.2" />
                  <rect x="155" y="52" width="30" height="20" rx="6" fill="#2563eb" />
                  <text x="170" y="65" textAnchor="middle" fontSize="10" fill="white">🏍</text>
                </svg>
              </div>
            </div>

            <button className="btn-primary w-full py-3.5 rounded-2xl text-sm font-bold tracking-wide">
              Confirm Booking →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
