'use client';
import { TrendingUp, Clock, Users, Award, ChevronRight } from 'lucide-react';

const benefits = [
  { icon: TrendingUp, title: 'Earn More',       desc: 'Keep up to 85% of every fare. Weekly payouts, no delays.'    },
  { icon: Clock,      title: 'Flexible Hours',  desc: 'Work when you want. No fixed shifts or mandatory minimums.'  },
  { icon: Users,      title: 'Supportive Team', desc: '24/7 driver support and a community that has your back.'     },
  { icon: Award,      title: 'Bonuses & Perks', desc: 'Weekly bonuses for top drivers + fuel and maintenance perks.' },
];

export default function Drivers() {
  return (
    <section id="drivers" className="py-24 section-pattern"
      style={{ background: 'linear-gradient(145deg, #f8faff 0%, #eff6ff 40%, #ffffff 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5">
              Drive with Zipto
            </div>
            <h2 className="font-display font-800 text-slate-900 tracking-tight mb-5 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Turn your ride<br />into <span className="text-gradient">real income</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-[440px]">
              Join thousands of drivers who earn on their own terms. Whether it's a side hustle or
              a full-time gig — Zipto makes it worth your while.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {benefits.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="glass-card rounded-2xl p-5 transition-all duration-200"
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(37,99,235,0.10)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = ''}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: '#dbeafe' }}>
                    <Icon size={16} style={{ color: '#2563eb' }} />
                  </div>
                  <h4 className="font-semibold text-slate-800 text-sm mb-1">{title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="btn-primary px-7 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-2">
                Register as Driver
                <ChevronRight size={16} />
              </button>
              <button className="btn-outline px-7 py-3.5 rounded-2xl text-sm font-semibold">
                Learn More
              </button>
            </div>
          </div>

          {/* Right — earnings card */}
          <div className="flex justify-center">
            <div className="relative">
              <div
                className="glass-card rounded-3xl p-8 max-w-[320px]"
                style={{ boxShadow: '0 24px 48px rgba(37,99,235,0.12)' }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">This week</p>
                    <p className="font-display font-800 text-gradient" style={{ fontSize: '2rem' }}>₹4,850</p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, #2563eb, #1e40af)',
                      boxShadow: '0 8px 20px rgba(37,99,235,0.30)',
                    }}
                  >
                    <TrendingUp size={20} className="text-white" />
                  </div>
                </div>

                {/* Bar chart */}
                <div className="flex items-end gap-2 h-20 mb-5">
                  {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-lg transition-all"
                        style={{
                          height: `${h}%`,
                          background: i === 5 ? '#2563eb' : '#bfdbfe',
                        }}
                      />
                      <span className="text-[9px] text-slate-400">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 space-y-3" style={{ borderTop: '1px solid #f1f5f9' }}>
                  {[
                    { label: 'Total rides',   value: '38'      },
                    { label: 'Avg. per ride', value: '₹127'    },
                    { label: 'Rating',        value: '4.92 ★'  },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-slate-400">{label}</span>
                      <span className="font-semibold text-slate-700">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badge */}
              <div
                className="absolute -top-4 -right-4 rounded-2xl px-4 py-2"
                style={{
                  background: 'linear-gradient(135deg, #10b981, #0d9488)',
                  boxShadow: '0 8px 20px rgba(16,185,129,0.30)',
                }}
              >
                <p className="text-white text-[11px] font-bold">Top Driver</p>
                <p className="text-emerald-200 text-[10px]">This month 🏆</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
