/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0040e0",
        "primary-container": "#2e5bff",
        "on-primary": "#ffffff",
        "on-primary-container": "#efefff",
        "primary-fixed": "#dde1ff",
        "primary-fixed-dim": "#b8c3ff",
        "on-primary-fixed": "#001356",
        "on-primary-fixed-variant": "#0035be",
        
        "secondary": "#006c4a",
        "secondary-container": "#82f5c1",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#00714e",
        "secondary-fixed": "#85f8c4",
        "secondary-fixed-dim": "#68dba9",
        "on-secondary-fixed": "#002114",
        "on-secondary-fixed-variant": "#005137",

        "tertiary": "#5e5445",
        "tertiary-container": "#776c5c",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#feeedb",
        "tertiary-fixed": "#efe0cd",
        "tertiary-fixed-dim": "#d2c4b2",
        "on-tertiary-fixed": "#221a0f",
        "on-tertiary-fixed-variant": "#4f4538",

        "surface": "#faf8ff",
        "surface-bright": "#faf8ff",
        "surface-dim": "#d2d9f4",
        "surface-tint": "#124af0",
        "surface-variant": "#dae2fd",
        "on-surface": "#131b2e",
        "on-surface-variant": "#434656",

        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f3ff",
        "surface-container": "#eaedff",
        "surface-container-high": "#e2e7ff",
        "surface-container-highest": "#dae2fd",

        "background": "#faf8ff",
        "on-background": "#131b2e",

        "outline": "#747688",
        "outline-variant": "#c4c5d9",

        "inverse-surface": "#283044",
        "inverse-on-surface": "#eef0ff",
        "inverse-primary": "#b8c3ff",

        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
      },
      spacing: {
        "base": "8px",
        "stack-sm": "12px",
        "stack-md": "24px",
        "stack-lg": "48px",
        "gutter": "24px",
        "container-max": "1280px",
        "margin-mobile": "20px",
        "margin-desktop": "48px"
      },
      fontFamily: {
        "display-lg": ["Geist", "sans-serif"],
        "display-lg-mobile": ["Geist", "sans-serif"],
        "headline-md": ["Geist", "sans-serif"],
        "label-sm": ["Geist", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "full": "9999px"
      }
    },
  },
  plugins: [],
}
