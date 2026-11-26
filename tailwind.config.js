/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#642B45',
          dark: '#481E31',
          light: '#7F3758',
          deep: '#361423',
        },
        rose: {
          DEFAULT: '#D99AAE',
          light: '#E8B6C5',
          dark: '#C07E93',
        },
        gold: {
          DEFAULT: '#C6A46C',
          light: '#D8BC8A',
          dark: '#B08E55',
          metallic: '#D4AF37',
        },
        ivory: {
          DEFAULT: '#FFF9F5',
          dark: '#F5ECE5',
        },
        nude: {
          DEFAULT: '#EDE0D5',
          light: '#F5EBE2',
          dark: '#DFCFC2',
        },
        blush: {
          DEFAULT: '#F7E8EC',
          light: '#FBF0F3',
          dark: '#EACFD6',
        },
        charcoal: {
          DEFAULT: '#282329',
          light: '#3C353D',
          dark: '#1A161A',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(100, 43, 69, 0.08), 0 4px 12px -2px rgba(40, 35, 41, 0.04)',
        'luxury-hover': '0 20px 40px -15px rgba(100, 43, 69, 0.16), 0 8px 16px -4px rgba(198, 164, 108, 0.12)',
        'gold-glow': '0 0 25px rgba(198, 164, 108, 0.35)',
        'burgundy-glow': '0 0 30px rgba(100, 43, 69, 0.25)',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #642B45 0%, #481E31 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D8BC8A 0%, #C6A46C 50%, #B08E55 100%)',
        'blush-gradient': 'linear-gradient(135deg, #FFF9F5 0%, #F7E8EC 50%, #EDE0D5 100%)',
        'hero-overlay': 'linear-gradient(to right, rgba(40, 35, 41, 0.85) 0%, rgba(100, 43, 69, 0.55) 50%, rgba(40, 35, 41, 0.2) 100%)',
      },
    },
  },
  plugins: [],
};
