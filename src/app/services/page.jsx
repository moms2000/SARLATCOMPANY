'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Landmark, Package, Truck, CheckCircle, ChevronRight } from 'lucide-react';
import { services } from '@/data/content';

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const iconMap = { Building2, Landmark, Package, Truck };

const colorConfig = {
  blue: {
    accent:      'bg-brand-blue',
    accentLight: 'bg-brand-blue/10',
    accentText:  'text-brand-blue',
    border:      'border-brand-blue/20',
    badge:       'bg-brand-blue/10 text-brand-blue',
    image:       'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1000&q=80',
  },
  navy: {
    accent:      'bg-brand-navy',
    accentLight: 'bg-brand-navy/10',
    accentText:  'text-brand-navy',
    border:      'border-brand-navy/20',
    badge:       'bg-brand-navy/10 text-brand-navy',
    image:       'https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?w=1000&q=80',
  },
  gold: {
    accent:      'bg-brand-gold',
    accentLight: 'bg-brand-gold/10',
    accentText:  'text-brand-gold',
    border:      'border-brand-gold/20',
    badge:       'bg-brand-gold/10 text-brand-gold',
    image:       'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&q=80',
  },
  sky: {
    accent:      'bg-brand-sky',
    accentLight: 'bg-brand-sky/10',
    accentText:  'text-brand-sky',
    border:      'border-brand-sky/20',
    badge:       'bg-sky-100 text-sky-700',
    image:       'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1000&q=80',
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80"
            alt="Services AT COMPANY"
            fill className="object-cover opacity-15" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 to-brand-navy/60" />
        </div>
        <div className="relative container-max section-padding">
          <motion.div {...fadeUp()}>
            <span className="inline-block text-brand-sky font-semibold text-sm uppercase tracking-widest mb-4">
              Ce que nous faisons
            </span>
            <h1 className="font-heading font-black text-5xl md:text-6xl text-white mb-6">
              Nos services<br />
              <span className="text-gradient-gold">d'excellence</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              Des solutions intégrées et sur mesure pour chaque phase de votre projet — de la construction à la livraison.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Service cards (alternating layout) ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="space-y-24">
            {services.map((svc, i) => {
              const Icon = iconMap[svc.icon] || Building2;
              const c = colorConfig[svc.color];
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={svc.id}
                  id={svc.id}
                  {...fadeUp()}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Image side */}
                  <div className={`relative ${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-card-lg h-[400px] group">
                      <Image
                        src={c.image}
                        alt={svc.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-black/40`} />
                      {/* Service badge on image */}
                      <div className="absolute top-6 left-6">
                        <span className={`inline-flex items-center gap-2 ${c.accent} text-white text-xs font-bold px-4 py-2 rounded-full`}>
                          <Icon size={14} />
                          {svc.title}
                        </span>
                      </div>
                    </div>
                    {/* Number decoration */}
                    <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-brand-light border border-brand-border flex items-center justify-center shadow-card">
                      <span className={`font-heading font-black text-2xl ${c.accentText} opacity-50`}>0{i + 1}</span>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className={!isEven ? 'lg:order-1' : ''}>
                    <span className={`inline-block text-xs font-semibold uppercase tracking-widest ${c.accentText} mb-3`}>
                      {svc.subtitle}
                    </span>
                    <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-5">
                      {svc.title}
                    </h2>
                    <p className="text-brand-gray text-base leading-relaxed mb-8">
                      {svc.description}
                    </p>

                    {/* Detail list */}
                    <ul className="space-y-3 mb-8">
                      {svc.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full ${c.accentLight} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <CheckCircle size={12} className={c.accentText} />
                          </div>
                          <span className="text-brand-gray text-sm leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      href="/contact"
                      className={`inline-flex items-center gap-2 ${c.accent} text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-md`}
                    >
                      Demander un devis
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Mini cards grid — services résumé ── */}
      <section className="section-padding bg-brand-light">
        <div className="container-max">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <h2 className="font-heading font-black text-4xl text-brand-navy mb-4">
              Pourquoi choisir <span className="text-gradient-blue">AT COMPANY</span> ?
            </h2>
            <p className="text-brand-gray text-lg max-w-xl mx-auto">
              Chaque projet est unique. Nous apportons expertise, réactivité et matériel adapté.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏗️', title: 'Expertise pluridisciplinaire', text: 'BTP, génie civil, fourniture et transport — une seule entreprise pour tous vos besoins.' },
              { icon: '⚡', title: 'Réactivité garantie', text: 'Réponse à votre demande en moins de 24h. Intervention rapide sur site à travers tout le territoire.' },
              { icon: '🚛', title: 'Parc matériel propre', text: '40+ camions et engins modernes régulièrement entretenus pour des opérations sans interruption.' },
              { icon: '📋', title: 'Suivi rigoureux', text: 'Chaque chantier est planifié, suivi et livré selon un planning précis validé avec le client.' },
              { icon: '🏆', title: '18 ans d\'expertise', text: 'Un bilan de 250+ projets réalisés avec succès sur le territoire algérien.' },
              { icon: '🤝', title: 'Partenariats solides', text: '120+ partenaires et fournisseurs certifiés pour garantir qualité et disponibilité des matériaux.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.08)}
                className="bg-white rounded-2xl p-6 shadow-card border border-brand-border card-hover"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-heading font-bold text-brand-navy text-lg mb-2">{item.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-card-gradient py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-white mb-5">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Contactez-nous dès aujourd'hui pour un devis personnalisé et une étude de faisabilité gratuite.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-10 py-4 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform"
            >
              Demander un devis gratuit <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
