/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8f6f2',
          100: '#e8e3d8',
          200: '#d9d1c0',
          300: '#c2b59e',
          400: '#a99479',
          500: '#8f7654',
          600: '#7a6549',
          700: '#62503c',
          800: '#4c3e2f',
          900: '#3a2f23',
        },

        surface: {
          DEFAULT: '#fdfcf9',
          muted: '#f8f6f2',
          strong: '#f2ece4',
        },

        background: '#fdfcf9',
        foreground: '#1a1816',

        input: '#e8e3d8',
        ring: '#8f7654',

        primary: '#8f7654',
        'primary-foreground': '#ffffff',

        secondary: '#7a6549',
        'secondary-foreground': '#ffffff',

        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',

        accent: '#8f7654',
        'accent-foreground': '#ffffff',

        muted: '#f8fafc',
        'muted-foreground': '#64748b',

        border: '#e8e3d8',
      },

      boxShadow: {
        card: '0 24px 80px rgba(15, 23, 42, 0.08)',
        soft: '0 18px 40px rgba(15, 23, 42, 0.08)',
      },

      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },

      borderRadius: {
        xl: '1.25rem',
      },
    },
  },

  plugins: [],
};