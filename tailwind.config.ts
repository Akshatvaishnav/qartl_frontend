import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#080B10",
        midnight: "#0E1320",
        cyanGlow: "#51E5FF",
        mintGlow: "#62F7B0",
        goldGlow: "#F6C76B",
        roseSignal: "#FF5A7D"
      },
      boxShadow: {
        glow: "0 0 32px rgba(81, 229, 255, 0.32)",
        mint: "0 0 26px rgba(98, 247, 176, 0.24)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
