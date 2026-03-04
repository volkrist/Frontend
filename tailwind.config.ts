import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        figma: {
          page: "#EBEBEB",
          card: "#1a1a1a",
          accent: "#f59e0b",
        },
      },
      screens: {
        xs: "320px",
        "sm-mobile": "375px",
      },
    },
  },
  plugins: [],
};

export default config;
