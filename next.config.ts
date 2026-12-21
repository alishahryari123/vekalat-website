import type { NextConfig } from "next";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // اینجا font-sans را با فونت وزیر جایگزین یا اضافه می‌کنیم
        sans: ['var(--font-vazir)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
