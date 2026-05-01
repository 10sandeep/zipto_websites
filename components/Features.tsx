'use client';
import { Zap, DollarSign, Shield, MapPin, CreditCard, Clock } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Real-time Booking',
    desc: 'Instant ride confirmation in under 30 seconds. No waiting, no hassle.',
    iconBg: '#eff6ff',
    iconColor: '#2563eb',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    desc: 'Transparent fares with no surge pricing. Always know what you pay.',
    iconBg: '#f0fdf4',
    iconColor: '#16a34a',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    desc: 'All drivers are verified, trained, and background-checked for your safety.',
    iconBg: '#f5f3ff',
    iconColor: '#7c3aed',
  },
  {
    icon: MapPin,
    title: 'Live Driver Tracking',
    desc: 'Track your driver in real-time on the map. Share your trip with loved ones.',
    iconBg: '#fff7ed',
    iconColor: '#ea580c',
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    desc: 'Pay via UPI, card, or wallet. Fast checkout, zero friction.',
    iconBg: '#fdf2f8',
    iconColor: '#db2777',
  },
  {
    icon: Clock,
    title: 'On-time Arrival',
    desc: 'Drivers arrive within 3 minutes on average. Your time is valuable.',
    iconBg: '#ecfeff',
    iconColor: '#0891b2',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            Everything you need
          </div>
          <h2 className="font-display font-800 text-slate-900 tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Why riders <span className="text-gradient">choose Zipto</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            Every feature is crafted around making your ride experience seamless from start to finish.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, iconBg, iconColor }, i) => (
            <div
              key={title}
              className="group glass-card rounded-2xl p-7 cursor-default transition-all duration-300"
              style={{ transitionProperty: 'box-shadow, transform' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(37,99,235,0.12)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '';
                (e.currentTarget as HTMLElement).style.transform = '';
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: iconBg }}
              >
                <Icon size={22} style={{ color: iconColor }} />
              </div>
              <h3 className="font-display font-700 text-lg text-slate-900 mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>

              {/* Bottom accent */}
              <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-1.5 text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Learn more <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
