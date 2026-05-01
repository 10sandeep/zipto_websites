'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const links = ['Features', 'How It Works', 'Services', 'Drivers', 'FAQ'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id.toLowerCase().replace(/\s+/g, '-'))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_40px_rgba(37,99,235,0.10)] border-b border-blue-100/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group select-none">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow duration-300">
            <Zap size={17} className="text-white fill-white" />
          </div>
          <span className="font-display font-800 text-xl text-slate-900 tracking-tight">
            Zip<span className="text-blue-600">to</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-0.5">
          {links.map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              {l}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="btn-outline px-5 py-2 rounded-xl text-sm font-semibold">
            Sign In
          </button>
          <button className="btn-primary px-5 py-2 rounded-xl text-sm font-semibold">
            Book a Ride
          </button>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-blue-50 text-slate-700 transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-[400px]' : 'max-h-0'}`}>
        <div className="bg-white/97 backdrop-blur-xl border-t border-blue-100 px-5 py-4 flex flex-col gap-1">
          {links.map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              {l}
            </button>
          ))}
          <div className="flex gap-3 mt-3 pt-3 border-t border-blue-100">
            <button className="btn-outline flex-1 py-2.5 rounded-xl text-sm font-semibold">Sign In</button>
            <button className="btn-primary flex-1 py-2.5 rounded-xl text-sm font-semibold">Book a Ride</button>
          </div>
        </div>
      </div>
    </header>
  );
}
