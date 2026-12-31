/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/features/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        // Lire et ecrire : Andika (src/lib/fonts-lecture.js), sur ces pages seulement.
        lecture: ['var(--font-lecture)', 'Andika', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Fonds chauds (évite le blanc froid "généré par IA")
        creme: '#FAF5EC',
        paper: '#FFFDF8',
        sable: '#EFE6D4',
        // Navy profond : couleur primaire de la marque
        nuit: {
          50: '#EAF0F3',
          100: '#D2DEE5',
          200: '#A6BDC9',
          300: '#789AAB',
          400: '#4C7689',
          500: '#2F5A6E',
          600: '#1E4456',
          700: '#143343',
          800: '#0C2A3A',
          900: '#081F2C',
          950: '#04141D',
        },
        // Teal/vert : couleur secondaire (nature, croissance)
        teal: {
          50: '#E6F4F1',
          100: '#C3E6DF',
          200: '#8FCFC2',
          300: '#5BB6A4',
          400: '#2E9C86',
          500: '#138571',
          600: '#0F7C6C',
          700: '#0C6357',
          800: '#0A4E45',
          900: '#073A33',
        },
        // Or/ambre : accent chaleureux
        or: {
          50: '#FCF4E2',
          100: '#F7E4BC',
          200: '#EFCA82',
          300: '#E8B355',
          400: '#E0A93C',
          500: '#C98F26',
          600: '#A6711C',
          700: '#7E5616',
        },
        // Terracotta/brique : énergie, appels à l'action
        brique: {
          50: '#FBEDE7',
          100: '#F4D2C4',
          200: '#E6A488',
          300: '#D97B55',
          400: '#C85A37',
          500: '#AE4527',
          600: '#8C3620',
        },
        ink: '#16261F',
        ardoise: '#5E6E6B',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(12, 42, 58, 0.08), 0 8px 24px -8px rgba(12, 42, 58, 0.10)',
        card: '0 1px 2px rgba(12,42,58,0.06), 0 12px 32px -12px rgba(12,42,58,0.18)',
        lift: '0 18px 50px -18px rgba(12,42,58,0.30)',
        glow: '0 0 0 1px rgba(224,169,60,0.20), 0 8px 30px -8px rgba(224,169,60,0.35)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        barre: {
          '0%,100%': { transform: 'scaleY(0.45)' },
          '50%': { transform: 'scaleY(1)' },
        },
        // La barre indeterminee du studio : une voix attend dans la file.
        file: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(300%)' },
        },
        'draw': {
          '0%': { 'stroke-dashoffset': '1000' },
          '100%': { 'stroke-dashoffset': '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 0.8s ease both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
        onde: 'barre 0.9s ease-in-out infinite',
        file: 'file 1.6s ease-in-out infinite',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
