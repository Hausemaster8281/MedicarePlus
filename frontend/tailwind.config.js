/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
      },
      colors: {
        primaryColor: "#0067FF",
        yellowColor: "#FEB60D",
        purpleColor: "#9771FF",
        irisBlueColor: "#01B5C5",
        headingColor: "#1A202C",
        textColor: "#4A5568",
        medicalBlue: "#0ea5e9",
        deepMedical: "#0369a1",
        lightBg: "#f8fafc",
      },
      boxShadow: {
        panelShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
        medicalShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
      },
      backgroundImage: {
        'medical-gradient': 'linear-gradient(135deg, #0067FF 0%, #0ea5e9 100%)',
      },
    },
  },
  plugins: [],
};
