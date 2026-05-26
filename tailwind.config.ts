import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ahf: {
          red: "#ed1c24",
          dark: "#a1141a",
        },
      },
    },
  },
  plugins: [],
};
export default config;
