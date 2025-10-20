/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        'bounce-custom': 'bounce-custom 0.5s alternate infinite ease',
        'shadow-custom': 'shadow-custom 0.5s alternate infinite ease',
      },
      fontFamily: {
        vazir: ["Vazir", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        mintGreen: "#31BB80",
        goldenSun: "#ED893E",
        coralPink: "#FF6B6B",
        oceanDepth: "#215B86",
        forsetGreen: "#0A5C36",
        skyBlue: "#4B99D3",
        lavenderMist: "#605DAB",
        stoneGray: "#8B8B8B",
      },
    },
  },
  plugins: [],
};
