/** Rebuild with: npm install && npm run build:css  (run after editing classes in index.html or assets/js) */
module.exports = {
  content: ['./index.html', './family-photos.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
};
