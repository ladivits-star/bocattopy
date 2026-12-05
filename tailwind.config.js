/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vino: { DEFAULT: '#7A1420', oscuro: '#4C0B14' },
        pino: { DEFAULT: '#123526', oscuro: '#0A2218' },
        oro: { DEFAULT: '#D9AE5F', claro: '#F3D48F' },
        marfil: '#FBF5EA',
        carbon: '#24170F',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
