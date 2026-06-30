'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Tag, ChevronRight, X } from 'lucide-react';
import { projects } from '@/data/content';

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const FILTERS = ['Tous', 'BTP', 'Génie Civil', 'Fourniture', 'Transport'];

const typeColor = {
  'BTP':          'bg-brand-blue text-white',
  'Génie Civil':  'bg-brand-navy text-white',
  'Fourniture':   'bg-amber-500 text-white',
  'Transport':    'bg-sky-500 text-white',
};

const statusColor = {
  'Livré':    'bg-emerald-100 text-emerald-700',
  'En cours': 'bg-amber-100 text-amber-700',
};

export default function RealisationsPage() {
  const [filter,   setFilter]   = useState('Tous');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'Tous'
    ? projects
    : projects.filter((p) => p.type === filter);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?w=1600&q=80"
            alt="Réalisations AT COMPANY"
            fill className="object-cover opacity-15" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 to-brand-navy/60" />
        </div>
        <div className="relative container-max section-padding">
          <motion.div {...fadeUp()}>
            <span className="inline-block text-brand-sky font-semibold text-sm uppercase tracking-widest mb-4">
              Notre portfolio
            </span>
            <h1 className="font-heading font-black text-5xl md:text-6xl text-white mb-6">
              Nos réalisations<br />
              <span className="text-gradient-blue">qui nous définissent</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              Plus de 250 projets réalisés à travers l'Algérie. Découvrez notre savoir-faire à travers nos chantiers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter tabs ── */}
      <section className="bg-white border-b border-brand-border sticky top-16 z-30">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto no-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  filter === f
                    ? 'bg-brand-blue text-white shadow-blue'
                    : 'bg-brand-light text-brand-gray hover:bg-brand-blue/10 hover:text-brand-blue'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects grid ── */}
      <section className="section-padding bg-brand-light">
        <div className="container-max">
          <motion.p {...fadeUp()} className="text-brand-gray text-sm mb-8">
            {filtered.length} projet{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
          </motion.p>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  onClick={() => setSelected(project)}
                  className="group bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border card-hover cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    {/* Type badge */}
                    <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${typeColor[project.type] || 'bg-gray-700 text-white'}`}>
                      {project.type}
                    </span>
                    {/* Status badge */}
                    <span className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full ${statusColor[project.status]}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-brand-navy text-lg mb-2 leading-tight group-hover:text-brand-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-brand-gray text-sm leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-brand-gray">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-brand-blue" />
                        {project.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-brand-blue" />
                        {project.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Placeholder banner for future projects */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-12 rounded-2xl border-2 border-dashed border-brand-blue/30 bg-brand-light p-12 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
              <Tag size={28} className="text-brand-blue" />
            </div>
            <h3 className="font-heading font-bold text-brand-navy text-xl mb-2">
              Vos photos de chantier ici
            </h3>
            <p className="text-brand-gray text-sm max-w-md mx-auto mb-6">
              Cette galerie est prête à accueillir vos réalisations réelles. Transmettez-nous vos photos et nous mettrons à jour le site.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-blue text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity text-sm"
            >
              Nous contacter <ChevronRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-padding bg-white text-center">
        <div className="container-max">
          <motion.div {...fadeUp()}>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy mb-5">
              Votre projet sera<br />
              <span className="text-gradient-blue">notre prochaine réalisation</span>
            </h2>
            <p className="text-brand-gray text-lg max-w-xl mx-auto mb-8">
              Rejoignez les 250+ clients qui nous ont fait confiance pour leurs projets de construction et d'infrastructure.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold-gradient text-white font-bold px-10 py-4 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform"
            >
              Démarrer mon projet <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-card-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 sm:h-80">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={18} />
                </button>
                <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${typeColor[selected.type]}`}>
                  {selected.type}
                </span>
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="font-heading font-black text-2xl text-brand-navy">{selected.title}</h2>
                  <span className={`flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full ${statusColor[selected.status]}`}>
                    {selected.status}
                  </span>
                </div>
                <p className="text-brand-gray leading-relaxed mb-6">{selected.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-brand-gray mb-6">
                  <span className="flex items-center gap-2"><MapPin size={14} className="text-brand-blue" />{selected.location}</span>
                  <span className="flex items-center gap-2"><Calendar size={14} className="text-brand-blue" />{selected.year}</span>
                  <span className="flex items-center gap-2"><Tag size={14} className="text-brand-blue" />{selected.type}</span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-gradient text-white font-semibold px-6 py-3 rounded-full shadow-gold hover:-translate-y-0.5 transition-transform text-sm"
                >
                  Projet similaire ? Nous contacter <ChevronRight size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
