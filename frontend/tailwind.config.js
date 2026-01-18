/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        storm: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },
        thunder: {
          light: '#fef08a',
          DEFAULT: '#facc15',
          dark: '#eab308',
          electric: '#fbbf24',
        },
        lightning: {
          flash: '#fff7ed',
          bolt: '#fde047',
          strike: '#fcd34d',
        }
      },
      animation: {
        'lightning-flash': 'lightning-flash 0.2s ease-out',
        'thunder-pulse': 'thunder-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'storm-swirl': 'storm-swirl 20s linear infinite',
        'rain-fall': 'rain-fall 1s linear infinite',
        'electric-glow': 'electric-glow 1.5s ease-in-out infinite alternate',
        'bolt-strike': 'bolt-strike 0.5s ease-out',
        'cloud-drift': 'cloud-drift 30s linear infinite',
        'supercell-spin': 'supercell-spin 10s linear infinite',
      },
      keyframes: {
        'lightning-flash': {
          '0%, 100%': { opacity: '0', transform: 'scale(0.8)' },
          '10%': { opacity: '1', transform: 'scale(1.2)' },
          '20%': { opacity: '0.3', transform: 'scale(1)' },
          '30%': { opacity: '1', transform: 'scale(1.1)' },
          '50%': { opacity: '0', transform: 'scale(1)' },
        },
        'thunder-pulse': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(124, 58, 237, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)' },
        },
        'storm-swirl': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'rain-fall': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100px)', opacity: '0' },
        },
        'electric-glow': {
          '0%': { boxShadow: '0 0 5px rgba(250, 204, 21, 0.5), 0 0 10px rgba(250, 204, 21, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(250, 204, 21, 0.8), 0 0 40px rgba(250, 204, 21, 0.5), 0 0 60px rgba(250, 204, 21, 0.3)' },
        },
        'bolt-strike': {
          '0%': { transform: 'scaleY(0)', opacity: '0', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
          '100%': { transform: 'scaleY(1)', opacity: '0' },
        },
        'cloud-drift': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'supercell-spin': {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.1)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
      },
      backgroundImage: {
        'storm-gradient': 'linear-gradient(135deg, #3b0764 0%, #581c87 25%, #7c3aed 50%, #a855f7 75%, #c084fc 100%)',
        'lightning-gradient': 'linear-gradient(180deg, #fef08a 0%, #facc15 50%, #eab308 100%)',
        'thunder-radial': 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'storm': '0 0 30px rgba(124, 58, 237, 0.4), 0 0 60px rgba(168, 85, 247, 0.2)',
        'lightning': '0 0 20px rgba(250, 204, 21, 0.6), 0 0 40px rgba(250, 204, 21, 0.4)',
        'thunder-strike': '0 0 50px rgba(250, 204, 21, 1), 0 0 100px rgba(250, 204, 21, 0.8)',
      },
    },
  },
  plugins: [],
}
