/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        github: {
          base: '#0d1117',
          surface: '#161b22',
          border: '#21262d',
          'border-muted': '#30363d',
          text: '#c9d1d9',
          muted: '#8b949e',
          blue: '#58a6ff',
          purple: '#bc8cf2',
          green: '#3fb950',
          yellow: '#e2c541',
          red: '#f85149',
          orange: '#d29922',
          teal: '#20c997',
        },
      },
      animation: {
        'fadeInUp': 'fadeInUp 0.4s ease forwards',
        'shimmer': 'shimmer 1.4s infinite',
      },
    },
  },
  plugins: [],
}
