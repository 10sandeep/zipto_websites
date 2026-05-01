'use client';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Student, Utkal University',
    initials: 'PS',
    avatarBg: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    rating: 5,
    text: 'Zipto has completely changed my daily commute. Bikes arrive in under 2 minutes and the prices are unbeatable. I use it every single day to get to college.',
  },
  {
    name: 'Arjun Mishra',
    role: 'Software Engineer',
    initials: 'AM',
    avatarBg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    rating: 5,
    text: 'I was skeptical at first but the experience is fantastic. Clean UI, accurate tracking, and super responsive support team. 10/10 would recommend to everyone.',
  },
  {
    name: 'Sunita Patel',
    role: 'Business Owner',
    initials: 'SP',
    avatarBg: 'linear-gradient(135deg, #10b981, #0d9488)',
    rating: 5,
    text: 'As a local business owner I rely on Zipto for quick parcel deliveries. It is reliable, fast, and the driver network is impressive for a city like Bhubaneswar.',
  },
  {
    name: 'Rohan Das',
    role: 'College Professor',
    initials: 'RD',
    avatarBg: 'linear-gradient(135deg, #f97316, #d97706)',
    rating: 5,
    text: 'What I love most is the driver tracking feature. I can share my live location with my family and they always know I am safe. Really thoughtful design.',
  },
  {
    name: 'Meena Rao',
    role: 'Homemaker',
    initials: 'MR',
    avatarBg: 'linear-gradient(135deg, #ec4899, #e11d48)',
    rating: 5,
    text: 'The auto rides are great for school pick-ups. Very affordable and all drivers have been courteous and professional. My kids love it too!',
  },
  {
    name: 'Vikram Nayak',
    role: 'Freelancer',
    initials: 'VN',
    avatarBg: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    rating: 4,
    text: 'Smooth payment process and love the wallet feature. App is intuitive — no learning curve at all. Great product for a growing city like ours.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            Loved by riders
          </div>
          <h2
            className="font-display font-800 text-slate-900 tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            What our <span className="text-gradient">riders say</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Real reviews from real people who rely on Zipto every day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, initials, avatarBg, rating, text }, i) => (
            <div
              key={name}
              className="glass-card rounded-2xl p-7 transition-all duration-300 cursor-default"
              style={{ animationDelay: `${i * 0.05}s` }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(37,99,235,0.10)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = '';
                (e.currentTarget as HTMLElement).style.boxShadow = '';
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }, (_, j) => (
                  <span key={j} style={{ color: j < rating ? '#f59e0b' : '#e2e8f0', fontSize: '1rem' }}>★</span>
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                &ldquo;{text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid #f1f5f9' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: avatarBg }}
                >
                  {initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{name}</p>
                  <p className="text-slate-400 text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
