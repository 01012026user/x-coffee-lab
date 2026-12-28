import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#101010", panel: "#181818", card: "#222222", line: "#383838", cream: "#F5F3EE", muted: "#A6A29B", coffee: "#A77B55", sand: "#D0B394" },
    fontFamily: { sans: ["Arial", "sans-serif"], display: ["Georgia", "serif"] },
    letterSpacing: { editorial: ".16em" }
  }},
  plugins: []
};
export default config;
