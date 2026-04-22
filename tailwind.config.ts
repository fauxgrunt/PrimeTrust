import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#f8f6f2",
        porcelain: "#efebe4",
        charcoal: "#17181a",
        gold: "#b7a17a",
        accent: "#cc0000",
        cobalt: "#1800ad"
      },
      boxShadow: {
        hush: "0 12px 40px rgba(20, 20, 20, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;