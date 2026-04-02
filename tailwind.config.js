/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0b0b0b',
        ember: '#e50914',
        emberSoft: '#ff2f3c',
      },
      boxShadow: {
        glow: '0 0 22px rgba(229, 9, 20, 0.35)',
      },
      backgroundImage: {
        'radial-cinematic':
          'radial-gradient(circle at 20% 20%, rgba(229, 9, 20, 0.25), transparent 45%), radial-gradient(circle at 80% 10%, rgba(255, 47, 60, 0.2), transparent 50%), radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0.08), transparent 45%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(229, 9, 20, 0.25)' },
          '50%': { boxShadow: '0 0 30px rgba(229, 9, 20, 0.45)' },
        },
      },
    },
  },
  plugins: [],
}

