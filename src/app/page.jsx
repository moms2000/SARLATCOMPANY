'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  ChevronRight, Play,
  Shield, Award, Clock, Truck,
  Building2, Landmark, Package,
  CheckCircle, Calendar, Handshake,
} from 'lucide-react';
import { stats, whyUs, services, company } from '@/data/content';

/* ── Animations helpers ── */
const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: '-60px' },
  transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const iconMap = {
  Shield, Award, Clock, Truck,
  Building2, Landmark, Package,
  CheckCircle, Calendar, Handshake,
};

const colorMap = {
  blue:  { bg: 'bg-brand-blue',  text: 'text-brand-blue',  border: 'border-brand-blue/20',  hover: 'group-hover:bg-brand-blue'  },
  navy:  { bg: 'bg-brand-navy',  text: 'text-brand-navy',  border: 'border-brand-navy/20',  hover: 'group-hover:bg-brand-navy'  },
  gold:  { bg: 'bg-brand-gold',  text: 'text-brand-gold',  border: 'border-brand-gold/20',  hover: 'group-hover:bg-brand-gold'  },
  sky:   { bg: 'bg-brand-sky',   text: 'text-brand-sky',   border: 'border-brand-sky/20',   hover: 'group-hover:bg-brand-sky'   },
};

/* ── Animated counter ── */
function StatCard({ stat, index }) {
  const Icon = iconMap[stat.icon] || CheckCircle;
  return (
    <motion.div
      {...fadeUp(index * 0.1)}
      className="flex flex-col items-center text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-3">
        <Icon size={26} className="text-brand-sky" />
      </div>
      <p className="font-heading font-black text-4xl text-white tracking-tight">{stat.value}</p>
      <p className="text-white/60 text-sm mt-1">{stat.label}</p>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════ */
export default function HomePage() {
  const heroRef = useRef(null);

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-dvh flex items-center overflow-hidden hero-clip bg-brand-navy"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85"
            alt="Chantier BTP SARL AT COMPANY"
            fill
            className="object-cover object-center opacity-25"
            priority
            sizes="100vw"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/40" />
        </div>

        {/* Decorative grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(#38BDF8 1px, transparent 1px), linear-gradient(90deg, #38BDF8 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Gold accent orb */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-brand-sky/10 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative container-max section-padding pt-32">
          <div className="max-w-3xl">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-brand-sky/30 rounded-full px-4 py-1.5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-brand-sky animate-pulse" />
              <span className="text-brand-sky text-xs font-semibold tracking-wider uppercase">
                SARL AT COMPANY · Depuis 2006
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6"
            >
              Construire aujourd'hui<br />
              <span className="text-gradient-blue">les infrastructures</span><br />
              de demain.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-white/70 text-lg sm:text-xl max-w-2xl leading-relaxed mb-10"
            >
              Spécialiste en <strong className="text-white font-semibold">BTP</strong>,{' '}
              <strong className="text-white font-semibold">Génie Civil</strong>,{' '}
              <strong className="text-white font-semibold">Fourniture de Matériel</strong> et{' '}
              <strong className="text-white font-semibold">Transport</strong>.
              Votre partenaire de confiance pour tous vos projets.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.72 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-8 py-4 rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-base"
              >
                Demander un devis
                <ChevronRight size={18} />
              </Link>
              <Link
                href="/realisations"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 text-base backdrop-blur-sm"
              >
                <Play size={16} className="fill-white" />
                Voir nos réalisations
              </Link>
            </motion.div>
          </div>

          {/* Floating stats mini cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="hidden xl:flex flex-col gap-4 absolute right-16 top-1/2 -translate-y-1/2"
          >
            {[
              { n: '250+', l: 'Projets réalisés' },
              { n: '18 ans', l: "d'expérience" },
              { n: '40+', l: 'Camions en flotte' },
            ].map((item) => (
              <div
                key={item.n}
                className="bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl px-6 py-4 text-white"
              >
                <p className="font-heading font-black text-2xl text-brand-sky">{item.n}</p>
                <p className="text-white/60 text-xs mt-0.5">{item.l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS
      ═══════════════════════════════════════════════════ */}
      <section className="bg-hero-gradient py-16">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          POURQUOI NOUS CHOISIR
      ═══════════════════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="inline-block text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
              Pourquoi nous choisir ?
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-4">
              L'excellence au cœur<br />
              <span className="text-gradient-blue">de chaque projet</span>
            </h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">
              18 ans d'expertise, des équipes qualifiées et un engagement total envers la qualité et les délais.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => {
              const Icon = iconMap[item.icon] || Shield;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp(i * 0.1)}
                  className="group p-8 rounded-2xl border border-brand-border bg-white hover:border-brand-blue/30 card-hover shadow-card"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-light flex items-center justify-center mb-5 group-hover:bg-brand-blue transition-colors duration-300">
                    <Icon size={26} className="text-brand-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-bold text-brand-navy text-xl mb-3">{item.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          APERÇU SERVICES
      ═══════════════════════════════════════════════════ */}
      <section className="section-padding bg-brand-light">
        <div className="container-max">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="inline-block text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
              Nos services
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-4">
              Des solutions complètes<br />
              <span className="text-gradient-gold">pour vos projets</span>
            </h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">
              De la conception à la livraison, SARL AT COMPANY prend en charge tous les aspects de votre projet.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {services.map((svc, i) => {
              const Icon = iconMap[svc.icon] || Building2;
              const c = colorMap[svc.color] || colorMap.blue;
              return (
                <motion.div
                  key={svc.id}
                  {...fadeUp(i * 0.1)}
                  className={`group relative overflow-hidden rounded-2xl bg-white border ${c.border} shadow-card card-hover p-8`}
                >
                  <div className={`w-14 h-14 rounded-xl ${c.bg}/10 flex items-center justify-center mb-5 transition-all duration-300 ${c.hover}/10`}>
                    <Icon size={28} className={c.text} />
                  </div>
                  <div className="mb-1">
                    <span className={`text-xs font-semibold uppercase tracking-widest ${c.text}`}>{svc.subtitle}</span>
                  </div>
                  <h3 className="font-heading font-black text-2xl text-brand-navy mb-3">{svc.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed mb-6">{svc.description}</p>
                  <Link
                    href={`/services#${svc.id}`}
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${c.text} hover:gap-3 transition-all`}
                  >
                    En savoir plus <ChevronRight size={16} />
                  </Link>

                  {/* Background decoration */}
                  <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full ${c.bg}/5 group-hover:${c.bg}/10 transition-colors`} />
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp(0.4)} className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-8 py-4 rounded-full hover:bg-brand-blue transition-colors duration-300 shadow-blue"
            >
              Voir tous nos services
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA BANDE
      ═══════════════════════════════════════════════════ */}
      <section className="bg-card-gradient py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="container-max px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div {...fadeUp()}>
            <span className="inline-block text-brand-sky font-semibold text-sm uppercase tracking-widest mb-4">
              Prêt à démarrer ?
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-white mb-5">
              Un projet en tête ?<br />
              <span className="text-gradient-gold">Parlons-en.</span>
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
              Notre équipe répond à votre demande en moins de 24h. Obtenez un devis détaillé et personnalisé.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-10 py-4 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform"
              >
                Demander un devis gratuit
                <ChevronRight size={18} />
              </Link>
              <a
                href={`tel:${company.phone}`}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                Nous appeler
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          APERÇU RÉALISATIONS
      ═══════════════════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div {...fadeUp()} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
                Nos réalisations
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy">
                Des projets qui<br />
                <span className="text-gradient-blue">parlent d'eux-mêmes</span>
              </h2>
            </div>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:gap-3 transition-all self-start md:self-auto"
            >
              Voir toutes nos réalisations <ChevronRight size={18} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
                title: 'Complexe Résidentiel El-Alia',
                type: 'BTP', location: 'Alger',
              },
              {
                img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
                title: 'Route Nationale RN12',
                type: 'Génie Civil', location: 'Blida',
              },
              {
                img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
                title: 'Zone Industrielle Rouiba',
                type: 'BTP', location: 'Rouiba',
              },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp(i * 0.12)}
                className="group relative rounded-2xl overflow-hidden shadow-card card-hover h-64 sm:h-72"
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-brand-blue text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    {p.type}
                  </span>
                  <h3 className="font-heading font-bold text-white text-lg leading-tight">{p.title}</h3>
                  <p className="text-white/60 text-sm mt-1">{p.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
