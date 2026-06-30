/**
 * ─────────────────────────────────────────────────────────────
 *  SARL AT COMPANY — Fichier de contenu centralisé
 *  Modifiez ce fichier pour mettre à jour toutes les données
 *  du site sans toucher aux composants.
 * ─────────────────────────────────────────────────────────────
 */

// ── Infos générales ─────────────────────────────────────────
export const company = {
  name:     'SARL AT COMPANY',
  tagline:  'Construire aujourd\'hui les infrastructures de demain',
  subtitle: 'Spécialiste en BTP, Génie Civil, Fourniture de Matériel et Transport',
  phone:    '+213 XX XX XX XX',
  email:    'contact@at-company.dz',
  whatsapp: '+213XXXXXXXXX',
  address:  '123 Rue des Entrepreneurs, Zone Industrielle, Alger, Algérie',
  mapSrc:   'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.5!2d3.05!3d36.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQzJzQ4LjAiTiAzwrAwMyc0OC4wIkU!5e0!3m2!1sfr!2sdz!4v1620000000000!5m2!1sfr!2sdz',
  slogan:   'Excellence. Fiabilité. Performance.',
};

// ── Chiffres clés (section stats) ───────────────────────────
export const stats = [
  { value: '250+', label: 'Projets réalisés',      icon: 'CheckCircle' },
  { value: '18',   label: 'Années d\'expérience',   icon: 'Calendar'    },
  { value: '40+',  label: 'Camions disponibles',    icon: 'Truck'       },
  { value: '120+', label: 'Partenaires de confiance',icon: 'Handshake'  },
];

// ── Pourquoi nous choisir ────────────────────────────────────
export const whyUs = [
  {
    icon:  'Shield',
    title: 'Sérieux & Fiabilité',
    text:  'Entreprise agréée avec un bilan de 18 ans de projets livrés dans les délais, sans compromis sur la qualité.',
  },
  {
    icon:  'Award',
    title: 'Expertise Reconnue',
    text:  'Nos équipes d\'ingénieurs et techniciens qualifiés maîtrisent chaque aspect du BTP et du génie civil.',
  },
  {
    icon:  'Clock',
    title: 'Respect des Délais',
    text:  'Notre engagement : chaque chantier est planifié et suivi avec rigueur pour une livraison à temps.',
  },
  {
    icon:  'Truck',
    title: 'Matériel de Pointe',
    text:  'Parc matériel moderne et entretenu — camions, engins de chantier et équipements adaptés à chaque mission.',
  },
];

// ── Services ─────────────────────────────────────────────────
export const services = [
  {
    id:       'btp',
    icon:     'Building2',
    title:    'BTP',
    subtitle: 'Bâtiment & Travaux Publics',
    color:    'blue',
    description:
      'Construction neuve, rénovation complète et aménagements intérieurs/extérieurs. Suivi de chantier rigoureux du début à la réception des travaux.',
    details: [
      'Construction neuve (résidentielle & commerciale)',
      'Rénovation et réhabilitation',
      'Aménagement intérieur & extérieur',
      'Suivi et coordination de chantier',
    ],
  },
  {
    id:       'genie-civil',
    icon:     'Landmark',
    title:    'Génie Civil',
    subtitle: 'Infrastructures & Ouvrages',
    color:    'navy',
    description:
      'Réalisation de routes, ponts, ouvrages d\'art et terrassement. Expertise reconnue dans les grands projets d\'infrastructure publics et industriels.',
    details: [
      'Routes, voiries et réseaux divers (VRD)',
      'Terrassement et fondations',
      'Ouvrages d\'art et infrastructures',
      'Canalisations et réseaux souterrains',
    ],
  },
  {
    id:       'fourniture',
    icon:     'Package',
    title:    'Fourniture de Matériel',
    subtitle: 'Approvisionnement & Équipements',
    color:    'gold',
    description:
      'Approvisionnement en matériaux de construction, équipements et solutions complètes pour chantiers — du petit outillage aux grands équipements.',
    details: [
      'Matériaux de construction (béton, acier, bois)',
      'Équipements et outillage de chantier',
      'Solutions clés en main pour projets',
      'Livraison sur site rapide et sécurisée',
    ],
  },
  {
    id:       'transport',
    icon:     'Truck',
    title:    'Transport',
    subtitle: 'Logistique & Acheminement',
    color:    'sky',
    description:
      'Parc de camions modernes pour le transport de matériaux, gravats et équipements. Logistique chantier optimisée pour vos délais et budgets.',
    details: [
      'Transport de matériaux de construction',
      'Camions-bennes et semi-remorques',
      'Logistique et planification d\'itinéraires',
      'Transport de matériel lourd & engins',
    ],
  },
];

// ── Réalisations (projets fictifs) ───────────────────────────
export const projects = [
  {
    id:          1,
    title:       'Complexe Résidentiel El-Alia',
    location:    'Alger, Algérie',
    type:        'BTP',
    description: 'Construction d\'un complexe de 120 logements avec espaces communs et parking souterrain.',
    image:       'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    year:        '2023',
    status:      'Livré',
  },
  {
    id:          2,
    title:       'Route Nationale RN12 — Tronçon Est',
    location:    'Blida, Algérie',
    type:        'Génie Civil',
    description: 'Réhabilitation et élargissement de 14 km de route nationale avec VRD complets.',
    image:       'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    year:        '2023',
    status:      'Livré',
  },
  {
    id:          3,
    title:       'Zone Industrielle Rouiba — Bâtiment B',
    location:    'Rouiba, Algérie',
    type:        'BTP',
    description: 'Construction d\'un hangar industriel de 3 500 m² avec bureaux, quais de chargement et systèmes techniques.',
    image:       'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    year:        '2022',
    status:      'Livré',
  },
  {
    id:          4,
    title:       'Pont sur Oued Harrach',
    location:    'Alger, Algérie',
    type:        'Génie Civil',
    description: 'Construction d\'un ouvrage d\'art de 85 mètres de portée pour la traversée de l\'oued.',
    image:       'https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?w=800&q=80',
    year:        '2022',
    status:      'Livré',
  },
  {
    id:          5,
    title:       'Approvisionnement Chantier Douéra',
    location:    'Douéra, Algérie',
    type:        'Fourniture',
    description: 'Fourniture complète en matériaux et équipements pour un chantier de 250 logements sociaux.',
    image:       'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    year:        '2024',
    status:      'En cours',
  },
  {
    id:          6,
    title:       'Logistique Grand Chantier Annaba',
    location:    'Annaba, Algérie',
    type:        'Transport',
    description: 'Mission complète de transport et logistique pour un méga-projet portuaire sur 8 mois.',
    image:       'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
    year:        '2023',
    status:      'Livré',
  },
];

// ── Navigation ────────────────────────────────────────────────
export const navLinks = [
  { label: 'Accueil',      href: '/'             },
  { label: 'À propos',     href: '/apropos'      },
  { label: 'Services',     href: '/services'     },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Contact',      href: '/contact'      },
];

// ── Footer — liens rapides ────────────────────────────────────
export const footerLinks = {
  services: [
    { label: 'BTP',                  href: '/services#btp'         },
    { label: 'Génie Civil',          href: '/services#genie-civil' },
    { label: 'Fourniture Matériel',  href: '/services#fourniture'  },
    { label: 'Transport',            href: '/services#transport'   },
  ],
  company: [
    { label: 'À propos',     href: '/apropos'      },
    { label: 'Réalisations', href: '/realisations' },
    { label: 'Contact',      href: '/contact'      },
    { label: 'Devis',        href: '/contact'      },
  ],
};

// ── Domaines d'intervention (page À propos) ──────────────────
export const domains = [
  {
    icon:  'Building2',
    title: 'BTP',
    text:  'Construction, rénovation et aménagement de tous types de bâtiments, résidentiels, commerciaux et industriels.',
  },
  {
    icon:  'Landmark',
    title: 'Génie Civil',
    text:  'Réalisation d\'infrastructures routières, hydrauliques et d\'ouvrages d\'art de grande envergure.',
  },
  {
    icon:  'Package',
    title: 'Fourniture de Matériel',
    text:  'Approvisionnement en matériaux et équipements certifiés pour tous types de chantiers.',
  },
  {
    icon:  'Truck',
    title: 'Transport & Logistique',
    text:  'Flotte de camions modernes pour le transport de matériaux, engins et charges spéciales.',
  },
];

// ── Valeurs entreprise (page À propos) ──────────────────────
export const values = [
  { icon: 'Target',       title: 'Mission',    text: 'Fournir des solutions BTP intégrées, fiables et innovantes pour accompagner le développement de l\'Algérie.' },
  { icon: 'Eye',          title: 'Vision',     text: 'Devenir le partenaire de référence en BTP et génie civil au niveau national à l\'horizon 2030.' },
  { icon: 'Heart',        title: 'Valeurs',    text: 'Intégrité, excellence technique, respect des engagements et satisfaction totale de nos clients.' },
];
