import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { company, footerLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      {/* ── Top band ── */}
      <div className="border-b border-white/10">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gold-gradient flex items-center justify-center shadow-gold flex-shrink-0">
                <span className="font-heading font-black text-white text-lg">AT</span>
              </div>
              <div>
                <p className="font-heading font-bold text-white">AT COMPANY</p>
                <p className="text-brand-sky text-[10px] tracking-widest uppercase">SARL · BTP & Génie Civil</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              {company.slogan}<br />
              Votre partenaire de confiance pour tous vos projets de construction, génie civil et logistique.
            </p>
            {/* Social placeholder */}
            <div className="flex gap-3">
              {['LinkedIn', 'Facebook'].map((s) => (
                <span
                  key={s}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 text-xs hover:border-brand-sky hover:text-brand-sky transition-colors cursor-pointer"
                >
                  {s[0]}
                </span>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-2 text-white/60 hover:text-brand-sky text-sm transition-colors group"
                  >
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-widest">Entreprise</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-2 text-white/60 hover:text-brand-sky text-sm transition-colors group"
                  >
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <Phone size={15} className="text-brand-sky mt-0.5 flex-shrink-0" />
                <a href={`tel:${company.phone}`} className="hover:text-white transition-colors">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <Mail size={15} className="text-brand-sky mt-0.5 flex-shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-white transition-colors break-all">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={15} className="text-brand-sky mt-0.5 flex-shrink-0" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="container-max px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
        <p>© {new Date().getFullYear()} SARL AT COMPANY. Tous droits réservés.</p>
        <p className="text-center">Conçu avec excellence · Construit avec passion</p>
      </div>
    </footer>
  );
}
