/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette — deep navy/anthracite + sky blue accent
        brand: {
          navy:    '#0D1B2A',   // deep night navy
          blue:    '#1B6CA8',   // corporate sky blue
          sky:     '#38BDF8',   // bright sky accent
          gold:    '#D97706',   // amber/chantier orange-gold
          light:   '#F0F7FF',   // very light blue tint
          gray:    '#64748B',   // slate gray
          border:  '#CBD5E1',   // light border
        },
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body:    ['Source Sans 3', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 60%, #1B6CA8 100%)',
        'card-gradient': 'linear-gradient(135deg, #0D1B2A 0%, #1B6CA8 100%)',
        'gold-gradient': 'linear-gradient(90deg, #D97706 0%, #F59E0B 100%)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-left': 'slideLeft 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':      'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:    { '0%': { opacity: '0' },                                '100%': { opacity: '1' } },
        slideLeft: { '0%': { opacity: '0', transform: 'translateX(-30px)' },'100%': { opacity: '1', transform: 'translateX(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0px)' },           '50%': { transform: 'translateY(-12px)' } },
      },
      boxShadow: {
        'card':    '0 4px 24px rgba(13,27,42,0.08)',
        'card-lg': '0 8px 48px rgba(13,27,42,0.12)',
        'gold':    '0 4px 20px rgba(217,119,6,0.35)',
        'blue':    '0 4px 20px rgba(27,108,168,0.35)',
      },
    },
  },
  plugins: [],
};
