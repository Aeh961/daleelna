import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cedar: "#235347",
        ink: "#17211f",
        olive: "#7a8054",
        coral: "#c45b47",
        mist: "#edf3ef",
        saffron: "#d99a32"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 31, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
