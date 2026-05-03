/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#020617',
        primary: '#0EA5E9',
        accent: '#A78BFA',
        glow: '#22D3EE',
        mist: '#E2E8F0',
        // Legacy names → map to new palette so existing classes keep working
        ember: '#0EA5E9',
        emberSoft: '#22D3EE',
      },
      boxShadow: {
        glow:
          '0 0 24px rgba(14, 165, 233, 0.4), 0 0 56px rgba(34, 211, 238, 0.2), 0 0 80px rgba(167, 139, 250, 0.12)',
      },
      backgroundImage: {
        'aurora-mesh':
          'linear-gradient(125deg, rgba(14,165,233,0.45) 0%, transparent 42%), linear-gradient(215deg, rgba(167,139,250,0.35) 0%, transparent 48%), linear-gradient(335deg, rgba(34,211,238,0.28) 0%, transparent 52%), radial-gradient(ellipse 90% 55% at 50% -15%, rgba(14,165,233,0.2), transparent 60%), radial-gradient(ellipse 70% 45% at 100% 85%, rgba(167,139,250,0.22), transparent 55%), radial-gradient(ellipse 55% 40% at 0% 100%, rgba(34,211,238,0.15), transparent 50%)',
        'radial-cinematic':
          'linear-gradient(125deg, rgba(14,165,233,0.35) 0%, transparent 45%), linear-gradient(215deg, rgba(167,139,250,0.28) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(34, 211, 238, 0.12), transparent 50%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
        aurora: 'auroraDrift 22s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow:
              '0 0 14px rgba(14, 165, 233, 0.35), 0 0 28px rgba(34, 211, 238, 0.15)',
          },
          '50%': {
            boxShadow:
              '0 0 28px rgba(167, 139, 250, 0.35), 0 0 48px rgba(14, 165, 233, 0.35)',
          },
        },
        auroraDrift: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)', opacity: '0.92' },
          '33%': { transform: 'translate(2%, -1.5%) scale(1.04)', opacity: '1' },
          '66%': { transform: 'translate(-1.5%, 1%) scale(1.02)', opacity: '0.88' },
        },
      },
    },
  },
  plugins: [],
}
