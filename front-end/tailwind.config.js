/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'animated-footer': 'linear-gradient(300deg, deepskyblue, darkviolet, #6520bc, #2027bc)',
        'hero-gradient': 'linear-gradient(135deg, rgba(106, 17, 203, 0.9), rgba(37, 117, 252, 0.9))',
      },
      backgroundSize: {
        '240%': '240% 240%',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        forum: ['Forum', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      keyframes: {
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateX(20px)" },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        }
      },
      animation: {
        fadeIn: "fadeIn 1s ease-in-out",
        fadeOut: "fadeOut 1s ease-in-out",
        slideIn: "slideIn 1s ease-in-out",
        slideOut: "slideOut 1s ease-in-out",
        gradientShift: "gradientShift 24s ease infinite",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s infinite linear",
      },
      backdropBlur: {
        'custom': '20px',
      },
      textShadow: {
        'sm': '2px 2px 4px rgba(0,0,0,0.5)',
        'DEFAULT': '4px 4px 8px rgba(0,0,0,0.6)',
        'lg': '6px 6px 12px rgba(0,0,0,0.7)',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.text-shadow': {
          'text-shadow': '2px 2px 4px rgba(0,0,0,0.5)',
        },
        '.text-shadow-sm': {
          'text-shadow': '1px 1px 2px rgba(0,0,0,0.5)',
        },
        '.text-shadow-lg': {
          'text-shadow': '4px 4px 8px rgba(0,0,0,0.6)',
        },
        '.text-shadow-none': {
          'text-shadow': 'none',
        },
      })
    },
  ],
}