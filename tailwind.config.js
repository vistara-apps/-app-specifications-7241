/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(240, 10%, 4%)',
        'accent': 'hsl(142, 76%, 50%)',
        'danger': 'hsl(0, 70%, 50%)',
        'primary': 'hsl(142, 76%, 36%)',
        'success': 'hsl(120, 60%, 40%)',
        'surface': 'hsl(240, 10%, 8%)',
        'text-primary': 'hsl(0, 0%, 98%)',
        'text-secondary': 'hsl(240, 5%, 65%)',
        'warning': 'hsl(39, 70%, 50%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
      },
      animation: {
        'pulse-soft': 'pulse 2s cubic-bezier(0.22,1,0.36,1) infinite',
      },
    },
  },
  plugins: [],
}