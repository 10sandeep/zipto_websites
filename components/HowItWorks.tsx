'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Car, Navigation, Smile } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    number: '01',
    title: 'Enter Location',
    desc: 'Set your pickup and drop-off point. Use GPS or type an address.',
    bg: '#2563eb',
  },
  {
    icon: Car,
    number: '02',
    title: 'Choose Your Ride',
    desc: 'Pick from bike, auto, or cab options. See fares instantly.',
    bg: '#1d4ed8',
  },
  {
    icon: Navigation,
    number: '03',
    title: 'Track Your Driver',
    desc: 'Watch your driver approach in real-time on the live map.',
    bg: '#1e40af',
  },
  {
    icon: Smile,
    number: '04',
    title: 'Enjoy the Trip',
    desc: 'Sit back, relax, and rate your experience after the ride.',
    bg: '#1e3a8a',
  },
];

/* ── Reusable animated step card ── */
function StepCard({
  step,
  index,
  isInView,
}: {
  step: (typeof steps)[0];
  index: number;
  isInView: boolean;
}) {
  const Icon = step.icon;
  const delay = 0.15 + index * 0.18;

  return (
    <motion.div
      className="flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Icon bubble */}
      <motion.div
        className="relative mb-6"
        initial={{ scale: 0, rotate: -20 }}
        animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -20 }}
        transition={{
          duration: 0.5,
          delay: delay + 0.05,
          type: 'spring',
          stiffness: 260,
          damping: 16,
        }}
      >
        {/* Pulsing glow ring */}
        {isInView && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: step.bg, opacity: 0.25 }}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.55, 1] }}
            transition={{ duration: 2.2, delay: delay + 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <div
          className="w-[52px] h-[52px] rounded-full flex items-center justify-center relative z-10"
          style={{
            background: step.bg,
            boxShadow: `0 8px 24px ${step.bg}55`,
          }}
        >
          <Icon size={22} className="text-white" />
        </div>

        {/* Step number badge */}
        <motion.div
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center z-20"
          style={{ background: 'white', border: '2px solid #bfdbfe' }}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.35, delay: delay + 0.25, type: 'spring', stiffness: 300 }}
        >
          <span className="text-[10px] font-bold text-blue-700">{index + 1}</span>
        </motion.div>
      </motion.div>

      {/* Card */}
      <motion.div
        className="glass-card rounded-2xl p-6 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.55, delay: delay + 0.12, ease: 'easeOut' }}
        whileHover={{ y: -6, boxShadow: '0 16px 32px rgba(37,99,235,0.14)', transition: { duration: 0.25 } }}
      >
        <motion.div
          className="text-xs font-bold text-blue-400 mb-2 font-display tracking-widest"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.3 }}
        >
          {step.number}
        </motion.div>
        <h3 className="font-display font-700 text-lg text-slate-900 mb-2">{step.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
      </motion.div>
    </motion.div>
  );
}

/* ── Animated connector line ── */
function ConnectorLine({ isInView }: { isInView: boolean }) {
  return (
    <div
      className="hidden lg:block absolute h-[2px] overflow-hidden"
      style={{
        top: '52px',
        left: 'calc(12.5% + 26px)',
        right: 'calc(12.5% + 26px)',
        background: 'rgba(37,99,235,0.12)',
        zIndex: 0,
        borderRadius: '2px',
      }}
    >
      <motion.div
        className="h-full"
        style={{
          background: 'linear-gradient(to right, #2563eb, #1d4ed8, #1e3a8a)',
          originX: 0,
        }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.0, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

/* ── Section header ── */
function SectionHeader({ isInView }: { isInView: boolean }) {
  return (
    <div className="text-center mb-16">
      <motion.div
        className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4"
        initial={{ opacity: 0, y: -16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        Simple &amp; fast
      </motion.div>

      <motion.h2
        className="font-display font-800 text-slate-900 tracking-tight mb-4"
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        How it <span className="text-gradient">works</span>
      </motion.h2>

      <motion.p
        className="text-slate-500 text-lg max-w-md mx-auto"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
      >
        Get from A to B in four effortless steps.
      </motion.p>
    </div>
  );
}

/* ── Main export ── */
export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px 0px' });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-24 section-pattern"
      style={{ background: 'linear-gradient(145deg, #f8faff 0%, #eff6ff 50%, #ffffff 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader isInView={isInView} />

        {/* Steps grid + animated line */}
        <div className="relative">
          <ConnectorLine isInView={isInView} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative" style={{ zIndex: 10 }}>
            {steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
