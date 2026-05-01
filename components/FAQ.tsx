'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How do I book a ride on Zipto?',
    a: 'Simply open the app, enter your pickup and destination locations, select your preferred ride type (Bike, Auto, or Cab), and tap "Book Now". Your driver will be assigned instantly and you can track them on the map.',
  },
  {
    q: 'What areas does Zipto currently serve?',
    a: 'Zipto is currently operational in Bhubaneswar and Cuttack. We are rapidly expanding across Odisha and plan to cover major cities in Eastern India very soon. Stay tuned for announcements!',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Our pricing is transparent and distance-based with no hidden fees. Bike rides start at ₹25, Autos at ₹50, and Cabs at ₹90. You always see the estimated fare before confirming your booking.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept all major UPI apps (GPay, PhonePe, Paytm), credit/debit cards, net banking, and the Zipto wallet. Cash payments are also accepted for select vehicle categories.',
  },
  {
    q: 'How do I become a driver for Zipto?',
    a: "Register through the Zipto Driver app or website. You'll need a valid driving license, vehicle registration, and a background verification. Our onboarding team will guide you through the entire process within 48 hours.",
  },
  {
    q: 'Is it safe to ride with Zipto?',
    a: 'Safety is our top priority. All drivers go through rigorous background checks, vehicle inspections, and safety training. You can share your live trip with family, and our support team is available 24/7.',
  },
  {
    q: 'Can I schedule a ride in advance?',
    a: "Yes! You can schedule rides up to 7 days in advance. Just select \"Schedule Ride\" in the app, pick your date/time, and we'll have a driver ready for you. A reminder notification will be sent 30 minutes before.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 section-pattern"
      style={{ background: 'linear-gradient(145deg, #f8faff 0%, #eff6ff 40%, #ffffff 100%)' }}
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            Got questions?
          </div>
          <h2
            className="font-display font-800 text-slate-900 tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
          <p className="text-slate-500 text-lg">
            Everything you need to know about Zipto.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
              style={open === i ? { boxShadow: '0 8px 24px rgba(37,99,235,0.10)' } : {}}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span
                  className="font-semibold text-sm md:text-base transition-colors"
                  style={{ color: open === i ? '#2563eb' : '#1e293b' }}
                >
                  {q}
                </span>
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ml-4 transition-all duration-200"
                  style={{
                    background: open === i ? '#2563eb' : '#f1f5f9',
                  }}
                >
                  {open === i
                    ? <Minus size={14} className="text-white" />
                    : <Plus size={14} style={{ color: '#64748b' }} />
                  }
                </div>
              </button>

              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: open === i ? '200px' : '0' }}
              >
                <p className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
