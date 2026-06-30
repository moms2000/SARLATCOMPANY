'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { navLinks, company } from '@/data/content';

export default function Header() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-card-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg bg-gold-gradient flex items-center justify-center shadow-gold">
              <span className="font-heading font-black text-white text-lg leading-none">AT</span>
            </div>
            <div className="leading-tight">
              <p className="font-heading font-bold text-white text-base tracking-wide">AT COMPANY</p>
              <p className="text-brand-sky text-[10px] font-medium tracking-widest uppercase">
                SARL · BTP & Génie Civil
              </p>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  pathname === link.href
                    ? 'text-brand-sky'
                    : 'text-white/80 hover:text-white hover:bg-white/8'
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-brand-sky rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* ── CTA + Mobile toggle ── */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${company.phone}`}
              className="hidden md:flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
            >
              <Phone size={14} />
              <span>{company.phone}</span>
            </a>

            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-gold-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Devis gratuit
              <ChevronRight size={14} />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-brand-navy/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="container-max px-4 sm:px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      pathname === link.href
                        ? 'bg-brand-blue text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/8'
                    }`}
                  >
                    <ChevronRight size={16} className="text-brand-sky" />
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-gold-gradient text-white font-semibold px-6 py-3 rounded-full shadow-gold"
                >
                  Demander un devis gratuit
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
