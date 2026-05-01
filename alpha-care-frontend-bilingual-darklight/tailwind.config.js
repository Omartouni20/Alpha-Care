/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alpha: {
          blue: '#2c4298',
          cyan: '#2abcd2',
          ice: '#e5f5fa',
          dark: '#11204d',
          text: '#22314f'
        }
      },
      boxShadow: {
        glow: '0 10px 30px rgba(42, 188, 210, 0.18)',
        soft: '0 12px 40px rgba(44, 66, 152, 0.12)'
      },
      backgroundImage: {
        'alpha-grid': 'radial-gradient(circle at 1px 1px, rgba(42,188,210,0.15) 1px, transparent 0)',
        'alpha-gradient': 'linear-gradient(135deg, rgba(44,66,152,1) 0%, rgba(42,188,210,0.9) 100%)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        pulseLine: {
          '0%, 100%': { transform: 'scaleX(1)' },
          '50%': { transform: 'scaleX(1.08)' }
        }
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        pulseLine: 'pulseLine 2.5s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
