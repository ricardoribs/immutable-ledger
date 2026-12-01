/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#000000',
          primary: '#000000',
          accent: '#00f0a0',
          light: '#ecffe0',
          danger: '#ef4444',
          ink: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Titillium Web', 'Arial Narrow', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

