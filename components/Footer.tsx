'use client';
import { Zap, MapPin, Mail, Phone } from 'lucide-react';

const links = {
  Company: ['About Us', 'Careers', 'Blog', 'Press Kit'],
  Riders:  ['Book a Ride', 'Safety Info', 'Pricing', 'Promotions'],
  Drivers: ['Drive with Us', 'Driver App', 'Earnings', 'Support'],
  Legal:   ['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Refund Policy'],
};

const socials = [
  { label: '𝕏',  href: '#' },
  { label: 'IG', href: '#' },
  { label: 'in', href: '#' },
  { label: 'fb', href: '#' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: 'white' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-8">

        {/* Top grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-6 gap-10 pb-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                  boxShadow: '0 4px 12px rgba(59,130,246,0.35)',
                }}
              >
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span className="font-display font-800 text-xl">
                Zip<span style={{ color: '#60a5fa' }}>to</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-[240px]" style={{ color: '#94a3b8' }}>
              Smart, affordable, and safe rides for everyone. Starting from Bhubaneswar.
            </p>

            {/* Contact */}
            <div className="space-y-2.5">
              {[
                { icon: MapPin, text: 'Bhubaneswar, Odisha, India' },
                { icon: Mail,   text: 'contact@ridezipto.com'       },
                { icon: Phone,  text: '+91 9090029996'              },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-sm transition-colors duration-200 cursor-default"
                  style={{ color: '#94a3b8' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'white'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#94a3b8'}
                >
                  <Icon size={13} style={{ color: '#60a5fa', flexShrink: 0 }} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="font-semibold text-white text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200"
                      style={{ color: '#94a3b8' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#60a5fa'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#94a3b8'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-8">
          <p className="text-sm" style={{ color: '#64748b' }}>
            © {new Date().getFullYear()} Zipto Hyperlogistics Pvt. Ltd. All rights reserved.
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: '#94a3b8',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#2563eb';
                  (e.currentTarget as HTMLElement).style.borderColor = '#2563eb';
                  (e.currentTarget as HTMLElement).style.color = 'white';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.10)';
                  (e.currentTarget as HTMLElement).style.color = '#94a3b8';
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
