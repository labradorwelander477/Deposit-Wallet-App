export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#d9e9ff',
          500: '#2457ff',
          700: '#1738c9',
          900: '#0d1b54'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2, 8, 23, 0.08)'
      }
    }
  },
  plugins: []
}
