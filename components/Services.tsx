'use client';

const services = [
  {
    emoji: '🏍️',
    title: 'Bike Ride',
    tag: 'Most Popular',
    tagStyle: { background: '#dbeafe', color: '#1d4ed8' },
    price: 'From ₹25',
    desc: 'Zip through traffic fast. Ideal for solo commutes and quick errands in the city.',
    features: ['2-min pickup', 'Beat traffic', 'Eco-friendly'],
    cardBg: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(37,99,235,0.03) 100%)',
  },
  {
    emoji: '🛺',
    title: 'Auto Ride',
    tag: 'Best Value',
    tagStyle: { background: '#ede9fe', color: '#6d28d9' },
    price: 'From ₹50',
    desc: 'Comfortable 3-wheeler rides for short to medium distances. Open-air experience.',
    features: ['Up to 3 riders', 'Affordable', 'City-wide'],
    cardBg: 'linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(109,40,217,0.03) 100%)',
  },
  {
    emoji: '🚗',
    title: 'Cab Ride',
    tag: 'Premium',
    tagStyle: { background: '#dcfce7', color: '#15803d' },
    price: 'From ₹90',
    desc: 'AC cabin comfort for longer journeys, airport drops, and group travel.',
    features: ['Air conditioned', 'Spacious', 'Airport ready'],
    cardBg: 'linear-gradient(135deg, rgba(22,163,74,0.08) 0%, rgba(5,150,105,0.03) 100%)',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            Our fleet
          </div>
          <h2 className="font-display font-800 text-slate-900 tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Pick your <span className="text-gradient">ride type</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            From quick bike hops to comfortable cab journeys — we've got every trip covered.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {services.map(({ emoji, title, tag, tagStyle, price, desc, features, cardBg }) => (
            <div
              key={title}
              className="relative group rounded-3xl p-8 cursor-default overflow-hidden transition-all duration-300"
              style={{
                background: cardBg,
                border: '1px solid rgba(255,255,255,0.8)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 24px 48px rgba(37,99,235,0.12)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = '';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
              }}
            >
              {/* Tag */}
              <span className="text-[11px] font-bold px-3 py-1 rounded-full" style={tagStyle}>
                {tag}
              </span>

              {/* Emoji */}
              <div className="text-6xl mt-5 mb-4 inline-block transition-transform duration-300 group-hover:scale-110">
                {emoji}
              </div>

              <div className="flex items-end justify-between mb-3">
                <h3 className="font-display font-700 text-2xl text-slate-900">{title}</h3>
                <span className="text-blue-600 font-bold text-lg">{price}</span>
              </div>

              <p className="text-slate-500 text-sm leading-relaxed mb-6">{desc}</p>

              <ul className="space-y-2 mb-7">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                      style={{ background: '#dbeafe', color: '#2563eb' }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button className="btn-primary w-full py-3 rounded-2xl text-sm font-semibold">
                Book Now →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
