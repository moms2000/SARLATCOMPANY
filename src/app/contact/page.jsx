'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle, ChevronRight } from 'lucide-react';
import { company } from '@/data/content';

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const SERVICE_OPTIONS = [
  'BTP — Construction / Rénovation',
  'Génie Civil — Routes / Ouvrages',
  'Fourniture de Matériel',
  'Transport & Logistique',
  'Projet mixte / Autre',
];

export default function ContactPage() {
  const [form, setForm]       = useState({ nom: '', telephone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send delay — replace with real API call
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
            alt="Contact AT COMPANY"
            fill className="object-cover opacity-15" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 to-brand-navy/60" />
        </div>
        <div className="relative container-max section-padding">
          <motion.div {...fadeUp()}>
            <span className="inline-block text-brand-sky font-semibold text-sm uppercase tracking-widest mb-4">
              Restons en contact
            </span>
            <h1 className="font-heading font-black text-5xl md:text-6xl text-white mb-6">
              Parlons de<br />
              <span className="text-gradient-gold">votre projet</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              Notre équipe est disponible 6j/7 pour répondre à vos questions et établir votre devis personnalisé.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact cards ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Phone,
                title: 'Téléphone',
                value: company.phone,
                sub: 'Disponible 6j/7 · 8h–18h',
                href: `tel:${company.phone}`,
                color: 'bg-brand-blue/10 text-brand-blue',
              },
              {
                icon: Mail,
                title: 'Email',
                value: company.email,
                sub: 'Réponse sous 24h',
                href: `mailto:${company.email}`,
                color: 'bg-brand-gold/10 text-brand-gold',
              },
              {
                icon: MessageCircle,
                title: 'WhatsApp',
                value: '+213 XX XX XX XX',
                sub: 'Réponse rapide',
                href: `https://wa.me/${company.whatsapp}`,
                color: 'bg-green-100 text-green-600',
              },
            ].map((c, i) => (
              <motion.a
                key={c.title}
                href={c.href}
                target={c.title === 'WhatsApp' ? '_blank' : undefined}
                rel={c.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                {...fadeUp(i * 0.1)}
                className="group flex items-start gap-5 p-6 rounded-2xl border border-brand-border shadow-card card-hover bg-white"
              >
                <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center flex-shrink-0`}>
                  <c.icon size={22} />
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-navy text-base">{c.title}</p>
                  <p className="text-brand-gray text-sm mt-0.5 break-all">{c.value}</p>
                  <p className="text-xs text-brand-gray/70 mt-1">{c.sub}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* ── Form + Map ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Form */}
            <motion.div {...fadeUp()}>
              <div className="accent-bar">
                <h2 className="font-heading font-black text-3xl text-brand-navy">
                  Envoyer une demande
                </h2>
              </div>
              <p className="text-brand-gray text-base mb-8">
                Remplissez le formulaire ci-dessous et nous revenons vers vous sous 24h.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center text-center p-12 bg-emerald-50 rounded-2xl border border-emerald-200"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="font-heading font-bold text-emerald-800 text-xl mb-2">
                    Demande envoyée !
                  </h3>
                  <p className="text-emerald-700 text-sm">
                    Nous avons bien reçu votre message. Notre équipe vous contactera dans les 24h.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Nom */}
                  <div>
                    <label htmlFor="nom" className="block text-sm font-semibold text-brand-navy mb-2">
                      Nom complet <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nom" name="nom" type="text" required
                      value={form.nom} onChange={handleChange}
                      placeholder="Votre nom et prénom"
                      className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-brand-light text-brand-navy placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition text-sm"
                    />
                  </div>

                  {/* Téléphone + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-semibold text-brand-navy mb-2">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="telephone" name="telephone" type="tel" required
                        value={form.telephone} onChange={handleChange}
                        placeholder="+213 XX XX XX XX"
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-brand-light text-brand-navy placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-brand-navy mb-2">
                        Email
                      </label>
                      <input
                        id="email" name="email" type="email"
                        value={form.email} onChange={handleChange}
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-brand-light text-brand-navy placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition text-sm"
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-brand-navy mb-2">
                      Type de service demandé <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="service" name="service" required
                      value={form.service} onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-brand-light text-brand-navy focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition text-sm appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Sélectionner un service…</option>
                      {SERVICE_OPTIONS.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-brand-navy mb-2">
                      Décrivez votre projet <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message" name="message" required rows={5}
                      value={form.message} onChange={handleChange}
                      placeholder="Décrivez votre projet, sa localisation, les délais souhaités et toute information utile…"
                      className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-brand-light text-brand-navy placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 bg-gold-gradient text-white font-bold py-4 rounded-xl shadow-gold hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 text-base"
                  >
                    {loading ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Envoyer la demande
                      </>
                    )}
                  </button>

                  <p className="text-xs text-brand-gray/60 text-center">
                    Vos données sont confidentielles et ne seront jamais partagées.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Map + address */}
            <motion.div {...fadeUp(0.15)} className="flex flex-col gap-6">
              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-card border border-brand-border flex-1 min-h-[320px]">
                <iframe
                  src={company.mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '320px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation SARL AT COMPANY"
                  className="w-full h-full min-h-[320px]"
                />
              </div>

              {/* Address card */}
              <div className="bg-brand-light rounded-2xl p-6 border border-brand-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-navy text-lg mb-1">Adresse du siège</h3>
                    <p className="text-brand-gray text-sm leading-relaxed">{company.address}</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Bonjour, je souhaite un devis pour mon projet.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366] text-white rounded-2xl p-5 hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-lg">Contacter via WhatsApp</p>
                  <p className="text-white/80 text-sm">Réponse rapide garantie</p>
                </div>
                <ChevronRight size={20} className="ml-auto" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Horaires ── */}
      <section className="bg-brand-light py-12">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Lundi — Jeudi',  value: '08:00 — 17:00' },
              { label: 'Vendredi',       value: '08:00 — 12:00' },
              { label: 'Samedi',         value: '09:00 — 14:00' },
            ].map((h) => (
              <motion.div key={h.label} {...fadeUp()} className="bg-white rounded-xl p-5 border border-brand-border">
                <p className="text-brand-gray text-sm mb-1">{h.label}</p>
                <p className="font-heading font-bold text-brand-navy text-xl">{h.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
