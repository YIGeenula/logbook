/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1140px',
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ce8460',
          hover: '#b56d49',
          light: '#f7ede8',
        },
        body: {
          light: '#ffffff',
          dark: '#121418',
        },
        darkSurface: '#191c22',
        darkCard: '#1f232b',
        border: {
          DEFAULT: '#e5e7eb',
          dark: '#2d333f',
        },
        text: {
          dark: '#1c1d1f',
          light: '#72777a',
          white: '#f3f4f6',
          muted: '#9ca3af',
        },
      },
      fontFamily: {
        primary: ['"Open Sans"', 'system-ui', 'sans-serif'],
        secondary: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: '100%',
            color: 'inherit',
            fontFamily: theme('fontFamily.primary').join(', '),
            h1: { fontFamily: theme('fontFamily.secondary').join(', '), fontWeight: '600' },
            h2: { fontFamily: theme('fontFamily.secondary').join(', '), fontWeight: '600' },
            h3: { fontFamily: theme('fontFamily.secondary').join(', '), fontWeight: '600' },
            h4: { fontFamily: theme('fontFamily.secondary').join(', '), fontWeight: '600' },
            a: {
              color: '#ce8460',
              '&:hover': {
                color: '#b56d49',
              },
            },
            code: {
              color: 'inherit',
              padding: '0.2rem 0.4rem',
              borderRadius: '0.25rem',
              backgroundColor: 'rgba(156, 163, 175, 0.15)',
              fontWeight: '500',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
