import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Noble Gases Neon Colors
        helium: '#FFF4E6',
        neon: '#FF073A',
        argon: '#00FFFF',
        krypton: '#39FF14',
        xenon: '#9D00FF',
        radon: '#FF00FF',
        // Rainbow Neon Palette
        neonRed: '#FF0040',
        neonOrange: '#FF8C00',
        neonYellow: '#FFFF00',
        neonGreen: '#39FF14',
        neonCyan: '#00FFFF',
        neonBlue: '#0080FF',
        neonPurple: '#8A2BE2',
        neonPink: '#FF10F0',
        neonMagenta: '#FF00FF',
        // Background and UI
        darkBg: '#0A0A0F',
        darkPanel: '#141419',
        gridLine: '#1A1A2E',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
