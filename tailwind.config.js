/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // still 'class' for manual dark mode
  content: [
    "./src/**/*.{js,jsx,ts,tsx,html}",
    "node_modules/preline/dist/*.js"   // 👈 important!
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('preline/plugin'), // 👈 add plugin
  ],
};
