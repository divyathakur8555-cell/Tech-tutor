import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ocean: "#0284C7",
        teal: "#0F766E",
        sage: "#78966B",
        forest: "#355E4B",
        cream: "#F7F9F2",
        skywash: "#F0F9FF",
      },
      boxShadow: {
        soft: "0 12px 40px rgba(15,55,75,.08)",
      },
    },
  },
  plugins: [],
};

export default config;
