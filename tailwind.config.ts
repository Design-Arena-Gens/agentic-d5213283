import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5",
        primary: "#5DADE2",
        accent: "#A3E4D7"
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px"
      }
    },
  },
  plugins: [],
};
export default config;
