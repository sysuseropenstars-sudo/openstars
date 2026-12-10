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
        brand: '#a51c30',
        deep: '#000000',
        mid: '#333333',
        light: '#f4f4f5',
        ink: '#18181b',
        muted: '#71717a',
        paper: '#ffffff',
      },
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'serif'],
        sans: ['Poppins', 'Arial', 'sans-serif'],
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
