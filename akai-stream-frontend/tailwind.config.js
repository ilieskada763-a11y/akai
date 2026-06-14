/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        akai: {
          black: '#050505',
          dark: '#101010',
          purple: '#BC13FE',
          blue: '#00E5FF',
          gray: '#A0A0A0',
        },
      },
      boxShadow: {
        'neon-purple': '0 0 15px rgba(188, 19, 254, 0.4), 0 0 30px rgba(188, 19, 254, 0.2)',
        'neon-blue': '0 0 15px rgba(0, 229, 255, 0.4), 0 0 30px rgba(0, 229, 255, 0.2)',
      },
    },
  },
  plugins: [],
}