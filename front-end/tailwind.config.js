/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // Uncommenting and optionally customizing screens:
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1024px", // This is the default, ensuring consistency with your 'lg:' classes
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      maxWidth: {
        '8xl': '88rem',
      },
      colors: {
        blue: { // Defined a 'blue' palette for general use, matching your existing blue-800, etc.
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af', // This matches your existing bg-blue-800
          900: '#1e3a8a',
        },
        primary: { // Kept your 'primary' palette as is
          50: '#f0f4ff',
          100: '#e0e8ff',
          500: '#667eea',
          600: '#5a6fd8',
          700: '#4c5bc0',
          800: '#3d4aa8',
          900: '#2d3a90',
        }
      },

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
    
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'), // Add this line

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