import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F9F6EE',
          200: '#F3EFE1',
        },
        espresso: {
          900: '#1A1814',
          950: '#0C0A06',
        },
      },
    },
  },
  plugins: [],
};
export default config;
