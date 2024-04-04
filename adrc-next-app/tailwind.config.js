/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "dark-pearl": "#C8C29E",
        pearl: "#ddd9c3",
        charcoal: "#30576b",
        gunmetal: "#1f3845",
        "light-cyan": "#d1eaf0",
        "orange": "#FFA500"
      },
      flexGrow: {
        2: "2",
        3: "3",
      },
      screens: {
        "3xl": "1792px",
        "4xl": "2048px",
        "-lg": {max: '1023px'},
      },
    },
  },
  plugins: [],
};
