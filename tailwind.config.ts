import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18312b",
        forest: "#236657",
        mist: "#f4f7f4",
        sun: "#f2c66d",
      },
      fontSize: { comfortable: ["1.125rem", { lineHeight: "1.75rem" }] },
    },
  },
  plugins: [],
};

export default config;
