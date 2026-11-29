// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"BIZ UDPGothic"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#333',
        brand: {
          blue: '#315e9b',
          navy: '#21385f',
          red: '#b32b40',
          paper: '#f7fbfe',
          line: '#dbe7f0',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // ← 追加
  ],
}