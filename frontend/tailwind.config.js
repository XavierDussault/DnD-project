const plugin = require("tailwindcss/plugin");
const colors = require("tailwindcss/colors");

const toRGB = (hex) => {
  const normalized = hex.replace("#", "");

  const bigint = Number.parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `${r} ${g} ${b}`;
};
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        xs: "410px",
        "3xl": "1600px",
      },
      colors: {
        theme: {
          1: "rgb(from var(--color-theme-1) r g b / <alpha-value>)",
          2: "rgb(from var(--color-theme-2) r g b / <alpha-value>)",
        },
        primary: "rgb(from var(--color-primary) r g b / <alpha-value>)",
        secondary: "rgb(from var(--color-secondary) r g b / <alpha-value>)",
        success: "rgb(from var(--color-success) r g b / <alpha-value>)",
        info: "rgb(from var(--color-info) r g b / <alpha-value>)",
        warning: "rgb(from var(--color-warning) r g b / <alpha-value>)",
        pending: "rgb(from var(--color-pending) r g b / <alpha-value>)",
        danger: "rgb(from var(--color-danger) r g b / <alpha-value>)",
        light: "rgb(from var(--color-light) r g b / <alpha-value>)",
        dark: "rgb(from var(--color-dark) r g b / <alpha-value>)",
        darkmode: {
          50: "rgb(from var(--color-darkmode-50) r g b / <alpha-value>)",
          100: "rgb(from var(--color-darkmode-100) r g b / <alpha-value>)",
          200: "rgb(from var(--color-darkmode-200) r g b / <alpha-value>)",
          300: "rgb(from var(--color-darkmode-300) r g b / <alpha-value>)",
          400: "rgb(from var(--color-darkmode-400) r g b / <alpha-value>)",
          500: "rgb(from var(--color-darkmode-500) r g b / <alpha-value>)",
          600: "rgb(from var(--color-darkmode-600) r g b / <alpha-value>)",
          700: "rgb(from var(--color-darkmode-700) r g b / <alpha-value>)",
          800: "rgb(from var(--color-darkmode-800) r g b / <alpha-value>)",
          900: "rgb(from var(--color-darkmode-900) r g b / <alpha-value>)",
        },
      },
      fontFamily: {
        roboto: ["Roboto, Helvetica, sans-serif"],
        "roboto-condensed": [" Roboto Condensed,Roboto,Helvetica,sans-serif"],
        "public-sans": ["Public Sans"],
      },
      backgroundImage: {
        help: "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/help-active.svg')",
        "help-disabled":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/help-inactive.svg')",
        settings:
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/icons/cog.svg')",
        sheet:
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/sheet-active.svg')",
        "paper-white":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/collapsible-480.png')",
        "old-paper":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/collapsible-480-hover.png')",
        "paper-bottom":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/collapsible-480-bottom.png')",
        "texture-white":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2346.899' height='1200.894' viewBox='0 0 2346.899 1200.894'%3E%3Cg id='Group_369' data-name='Group 369' transform='translate(-33.74 508.575)'%3E%3Cg id='Group_366' data-name='Group 366' transform='translate(33.74 -458.541)'%3E%3Crect id='Rectangle_492' data-name='Rectangle 492' width='745.289' height='650.113' transform='translate(296.729 261.648) rotate(12.007)' fill='rgba(255,255,255,0.014)'/%3E%3Crect id='Rectangle_491' data-name='Rectangle 491' width='1335.276' height='650.113' transform='translate(0 543.106) rotate(-24)' fill='rgba(255,255,255,0.014)'/%3E%3C/g%3E%3Cg id='Group_367' data-name='Group 367' transform='translate(1647.456 1026.688) rotate(-128)'%3E%3Crect id='Rectangle_492-2' data-name='Rectangle 492' width='745.289' height='650.113' transform='translate(296.729 261.648) rotate(12.007)' fill='rgba(255,255,255,0.014)'/%3E%3Crect id='Rectangle_491-2' data-name='Rectangle 491' width='1335.276' height='650.113' transform='translate(0 543.106) rotate(-24)' fill='rgba(255,255,255,0.014)'/%3E%3C/g%3E%3Cg id='Group_368' data-name='Group 368' transform='matrix(-0.656, -0.755, 0.755, -0.656, 1017.824, 1042.94)'%3E%3Crect id='Rectangle_492-3' data-name='Rectangle 492' width='745.289' height='650.113' transform='translate(296.729 261.648) rotate(12.007)' fill='rgba(255,255,255,0.014)'/%3E%3Crect id='Rectangle_491-3' data-name='Rectangle 491' width='1335.276' height='650.113' transform='translate(0 543.106) rotate(-24)' fill='rgba(255,255,255,0.014)'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E%0A\")",
        "paper-white-highlight":
          'url("https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/collapsible-700-highlight.png")',
        "old-paper-highlight":
          'url("https://www.dndbeyond.com/Content/Skins/Waterdeep/images/character-sheet/collapsible-700-hover-highlight.png")',
        "plus-minus-white":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/sprites/plus_minus-white.svg')",
          "charsheet-atlas":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/sprites/charsheet-atlas.svg')",
        "charsheet-atlas-red":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/sprites/charsheet-atlas-red.svg')",
        "chevron-white":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffffff95' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
        "chevron-black":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2300000095' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
        "upgrade-icon":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/icons/menu_items/levelup.svg')",
        "downgrade-icon":
          "url('https://www.dndbeyond.com/Content/Skins/Waterdeep/images/icons/menu_items/leveldown.svg')",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};
