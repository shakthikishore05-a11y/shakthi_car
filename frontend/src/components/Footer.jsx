import { Link } from 'react-router-dom';
import { Clock, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050507] border-t border-white/10 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-lg bg-[#121216] border border-white/15 flex items-center justify-center overflow-hidden">
                <div className="w-4 h-4 border-2 border-white rotate-45" />
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#D91E2A]" />
              </div>
              <div>
                <span className="font-display text-lg font-extrabold tracking-[0.18em] text-white block leading-none">
                  APEX <span className="text-[#D91E2A]">MOTORS</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.26em] text-zinc-500 block mt-1">
                  Est. 2012 • Flagship Dealership
                </span>
              </div>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Curating flagship performance machines, certified pre-owned icons, and next-generation
              electric grand tourers with white-glove concierge delivery.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Globe, label: 'Website', href: 'https://apexmotors.example.com' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-[#121216] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#D91E2A] hover:bg-[#D91E2A]/10 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#D91E2A]" />
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home Gallery', to: '/' },
                { label: 'New Cars Collection', to: '/cars/new' },
                { label: 'Certified Used Cars', to: '/cars/used' },
                { label: 'Electric Vehicles', to: '/cars/electric' },
                { label: 'About APEX Motors', to: '/about' },
                { label: 'Concierge & Services', to: '/services' },
                { label: 'Contact & Visit Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-zinc-400 hover:text-white hover:translate-x-1 inline-block transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#D91E2A]" />
              Showroom Contact
            </h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D91E2A] shrink-0 mt-1" />
                <span>
                  APEX Pavilion, 420 Worli Sea Face Boulevard, Mumbai, Maharashtra 400018
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D91E2A] shrink-0" />
                <a href="tel:+912249008800" className="hover:text-white transition-colors">
                  +91 22 4900 8800 / +91 98200 77880
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D91E2A] shrink-0" />
                <a href="mailto:concierge@apexmotors.com" className="hover:text-white transition-colors">
                  concierge@apexmotors.com
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom Timings */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#D91E2A]" />
              Showroom Hours
            </h3>
            <div className="rounded-xl bg-[#121216] border border-white/10 p-4 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-white font-semibold">
                <Clock className="w-4 h-4 text-[#D91E2A]" />
                <span>Gallery & Test Drives</span>
              </div>
              <div className="flex justify-between text-zinc-400 border-b border-white/5 pb-2">
                <span>Mon – Sat</span>
                <span className="font-mono-tech text-zinc-200">09:30 AM – 08:30 PM</span>
              </div>
              <div className="flex justify-between text-zinc-400 border-b border-white/5 pb-2">
                <span>Sunday</span>
                <span className="font-mono-tech text-zinc-200">10:30 AM – 07:00 PM</span>
              </div>
              <p className="text-xs text-zinc-500">
                Private after-hours VIP viewings available by prior concierge appointment.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} APEX MOTORS Luxury Automotive Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/services" className="hover:text-zinc-300 transition-colors">
              Warranty & Certification
            </Link>
            <Link to="/admin" className="hover:text-zinc-300 transition-colors">
              Dealer Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
