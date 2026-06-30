'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Landmark, Package, Truck, Target, Eye, Heart, ChevronRight } from 'lucide-react';
import { domains, values, stats, company } from '@/data/content';

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const iconMap = { Building2, Landmark, Package, Truck, Target, Eye, Heart };

export default function AproposPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-32 pb-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
            alt="Chantier AT COMPANY"
            fill className="object-cover opacity-15" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 to-brand-navy/60" />
        </div>
        <div className="relative container-max section-padding">
          <motion.div {...fadeUp()}>
            <span className="inline-block text-brand-sky font-semibold text-sm uppercase tracking-widest mb-4">
              Notre entreprise
            </span>
            <h1 className="font-heading font-black text-5xl md:text-6xl text-white mb-6 leading-tight">
              À propos de<br />
              <span className="text-gradient-blue">SARL AT COMPANY</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              18 ans d'expertise au service de vos projets de construction, de génie civil et de logistique à travers l'Algérie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Présentation ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <div className="accent-bar">
                <span className="text-brand-blue font-semibold text-sm uppercase tracking-widest">
                  Qui sommes-nous ?
                </span>
              </div>
              <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-6">
                Une entreprise bâtie<br />
                <span className="text-gradient-blue">sur la confiance</span>
              </h2>
              <div className="space-y-4 text-brand-gray text-base leading-relaxed">
                <p>
                  <strong className="text-brand-navy">SARL AT COMPANY</strong> est une société algérienne spécialisée dans le secteur du bâtiment et des travaux publics. Fondée avec une vision claire : offrir des solutions intégrées, fiables et de haute qualité à ses clients, qu'ils soient publics ou privés.
                </p>
                <p>
                  Forte de plus de <strong className="text-brand-navy">18 années d'expérience</strong>, notre entreprise a su construire une réputation solide en réalisant plus de 250 projets à travers tout le territoire national. Du simple bâtiment résidentiel aux ouvrages d'art de grande envergure, nous maîtrisons l'ensemble de la chaîne de valeur du secteur BTP.
                </p>
                <p>
                  Notre flotte de plus de <strong className="text-brand-navy">40 camions modernes</strong> et notre parc d'engins nous permettent de prendre en charge des missions de transport et de logistique complexes, assurant ainsi une continuité de service optimale pour nos partenaires.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-gradient text-white font-semibold px-8 py-4 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform"
                >
                  Nous contacter <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card-lg h-[480px]">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                  alt="Équipe AT COMPANY"
                  fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card-lg px-6 py-4 border border-brand-border">
                <p className="font-heading font-black text-3xl text-brand-navy">18<span className="text-brand-blue">+</span></p>
                <p className="text-brand-gray text-sm">Années d'excellence</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-brand-navy rounded-2xl shadow-card-lg px-6 py-4">
                <p className="font-heading font-black text-3xl text-brand-sky">250<span className="text-white">+</span></p>
                <p className="text-white/60 text-sm">Projets livrés</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Valeurs ── */}
      <section className="section-padding bg-brand-light">
        <div className="container-max">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-4">
              Ce qui nous guide
            </h2>
            <p className="text-brand-gray text-lg max-w-xl mx-auto">
              Notre mission, notre vision et les valeurs qui définissent chacun de nos engagements.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = iconMap[v.icon] || Target;
              return (
                <motion.div
                  key={v.title}
                  {...fadeUp(i * 0.12)}
                  className="bg-white rounded-2xl p-8 shadow-card border border-brand-border card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-5">
                    <Icon size={26} className="text-brand-blue" />
                  </div>
                  <h3 className="font-heading font-bold text-brand-navy text-xl mb-3">{v.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{v.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Domaines d'intervention ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="inline-block text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
              Notre expertise
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-4">
              Nos domaines<br />
              <span className="text-gradient-blue">d'intervention</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {domains.map((d, i) => {
              const Icon = iconMap[d.icon] || Building2;
              const colors = ['blue', 'navy', 'gold', 'sky'];
              const colorClasses = [
                { bg: 'bg-brand-blue', text: 'text-brand-blue', light: 'bg-brand-blue/10' },
                { bg: 'bg-brand-navy', text: 'text-brand-navy', light: 'bg-brand-navy/10' },
                { bg: 'bg-brand-gold', text: 'text-brand-gold', light: 'bg-brand-gold/10' },
                { bg: 'bg-brand-sky',  text: 'text-brand-sky',  light: 'bg-brand-sky/10'  },
              ];
              const c = colorClasses[i % 4];
              return (
                <motion.div
                  key={d.title}
                  {...fadeUp(i * 0.1)}
                  className="group text-center p-8 rounded-2xl border border-brand-border shadow-card card-hover"
                >
                  <div className={`w-16 h-16 rounded-2xl ${c.light} flex items-center justify-center mx-auto mb-5 group-hover:${c.bg} transition-colors duration-300`}>
                    <Icon size={30} className={`${c.text} group-hover:text-white transition-colors duration-300`} />
                  </div>
                  <h3 className="font-heading font-bold text-brand-navy text-xl mb-3">{d.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{d.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Stats band ── */}
      <section className="bg-hero-gradient py-16">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.1)} className="text-center">
                <p className="font-heading font-black text-4xl text-white">{s.value}</p>
                <p className="text-white/60 text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-padding bg-white text-center">
        <div className="container-max">
          <motion.div {...fadeUp()}>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-5">
              Travaillons ensemble
            </h2>
            <p className="text-brand-gray text-lg max-w-xl mx-auto mb-8">
              Confiez-nous votre projet. Notre équipe est prête à vous accompagner à chaque étape.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-10 py-4 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform"
            >
              Demander un devis <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
