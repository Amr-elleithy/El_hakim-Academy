/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        lg: "2rem",
        xl: "2rem",
        "2xl": "2rem",
      },
      screens: {
        sm: "480px",
        md: "720px",
        lg: "1024px",
        xl: "1080px",
        "2xl": "1280px",
      },
    },
    extend: {
      fontFamily: {
                cairo: ['Cairo', 'sans-serif'],
            }
    },
  },
  plugins: [],
};