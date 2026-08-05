/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        deep: '#053259',
        mid: '#1E6BB8',
        light: '#E8EDF2',
        ink: '#051C2C',
        muted: '#5A6872',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
        'content-wide': '1440px',
      },
      spacing: {
        section: '4rem',
        'section-md': '6rem',
        'section-lg': '8rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
