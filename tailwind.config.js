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
          blue: '#2563EB',
          blueHover: '#1D4ED8',
          dark: '#1E2022',
          orange: '#FF8A00', // vibrant orange
          orangeHover: '#E07A00',
          bgLight: '#F3F4F6', // light gray
          textDark: '#1E2022',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
