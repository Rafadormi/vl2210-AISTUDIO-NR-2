import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#151515',
        text: '#EAEAEA',
        vl: {
          navy: '#123B60',
          blue: '#45B8E8',
          graphite: '#343D46',
          silver: '#ADB8C2',
          ice: '#F5F8FA',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
