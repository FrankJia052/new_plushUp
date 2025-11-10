/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth:{
        'gaming': '1300px'
      },
      backgroundImage: {
        'gaming-btn': "url('/img/gamingwebsite/btn.png')",
        'gaming-btn-hover': "url('/img/gamingwebsite/btn-hover.png')",
        'gradient-nft': 'linear-gradient(134deg, var(--tw-gradient-stops))',
        'gradient-daily-reward': 'linear-gradient(180deg, #AD7AE2 0%, #AD0EBD 44.27%, rgba(173, 122, 226, 0.00) 100%)'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-100% - 1rem))' },
        },
        floating: {
          '0%': { transform: 'translate(0,0px)'},
          '50%': { transform: 'translate(0,15px)'},
          '100%': { transform: 'translate(0,-0px)'}
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulsate: {
          '0%': {
            transform: 'scale(0.95)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.7)'
          },
          '70%': {
            transform: 'scale(1)',
            boxShadow: '0 0 0 10px rgba(255, 255, 255, 0)'
          },
          '100%': {
            transform: 'scale(0.95)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0)'
          }
        }
      },
      animation: {
        marquee: 'marquee 10s linear infinite',
        gradient:'gradient 3s ease-in-out infinite',
        pulsate: 'pulsate 2s linear infinite'
      }
    },
    screens: {
      'my-lg': '1400px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      'my-sm': '500px',
      'my-xsm': '400px',
      'my-xl': '1300px',
      'my-xxl': '1200px'
    }
  },
  plugins: [],
  prefix: "tw-"
}

