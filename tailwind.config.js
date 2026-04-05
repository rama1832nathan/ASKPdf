/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg:       '#0d1117',
        surface:  '#161b22',
        surface2: '#21262d',
        border:   '#30363d',
        border2:  '#444c56',
        txt:      '#e6edf3',
        txt2:     '#8b949e',
        txt3:     '#6e7681',
        blue:     '#58a6ff',
        bluebg:   '#1f3a5c',
        bluedim:  '#1a2f4a',
        grn:      '#3fb950',
        grnbg:    '#1a3526',
        red:      '#f85149',
        redbg:    '#3a1a1a',
      },
      borderRadius: {
        card: '12px',
        btn:  '8px',
        xs:   '6px',
      },
      animation: {
        bounce3: 'bounce3 0.9s infinite',
        spin:    'spin 0.8s linear infinite',
        fadein:  'fadein 0.2s ease',
      },
      keyframes: {
        bounce3: {
          '0%,60%,100%': { transform: 'translateY(0)' },
          '30%':          { transform: 'translateY(-5px)' },
        },
        fadein: {
          from: { opacity: 0, transform: 'translateY(6px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
