/** @type {import('tailwindcss').Config} */
module.exports = {
  plugins: [require("tailwindcss-animate")],
  content: ["./pages/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}",  "./templates/**/*.{js,jsx,ts,tsx}"],
  future: {
    hoverOnlyWhenSupported: true
  },
  variants: {
    extend: {
      opacity: ["disabled"],
      cursor: ["disabled"]
    }
  },
  theme: {
    extend: {
      listStyleType: {
        square: 'square',
      },
      colors: {
        uikit: {
          black: "#000000",
          "black-70": "#4d4d4d",
          "black-50": "#808080",
          "sand": "#f4f4f4",
          "white": "#ffffff",
          "white-70": "#ffffffb3",
          "white-50": "#ffffff80",
          "dark-green": "#c1fd81",
          "light-green": "#5db400",
          "dark-red" : "#ff5f60",
          "success-green": "#22d263"
        },
        "wild-sand": {
          50: "#f4f4f4",
          100: "#efefef",
          200: "#dcdcdc",
          300: "#bdbdbd",
          400: "#989898",
          500: "#7c7c7c",
          600: "#656565",
          700: "#525252",
          800: "#464646",
          900: "#3d3d3d",
          950: "#292929"
        }
      },
      screens: {
        xxs: "320px", // Extra small screens (phones)
        se: "360px",
        xs: "400px", // Small screens (phones)
        xm: "500px", // Bigger phone screens (phones)
        sm: "640px", // Smaller tablets screens (Tablets)
        md: "768px", // Medium screens (tablets)
        lg: "1024px", // Large screens (laptops/desktops)
        xl: "1280px", // Extra-large screens (larger desktops)
        laptop: "1440px", // Laptop screens (laptops)
        "2xl": "1536px", // 2XL screens (ultra-wide desktops)
        "3xl": "1760px", // Quirky breakpoint to fix sizes of section in relation to header
        fhd: "1920px", // Full HD screens (large monitors)
        qhd: "2560px", // Quad HD screens (4K monitors)
        "4k": "3840px" // 4K screens (8K monitors)
      },
      fontFamily: {
        light: ["Akzidenz-Grotesk Light", "sans-serif"],
        regular: ["Akzidenz-Grotesk Regular", "sans-serif"],
        medium: ["Akzidenz-Grotesk Medium", "sans-serif"],
        extended: ["Akzidenz-Grotesk Extended", "sans-serif"],
        bold: ["Akzidenz-Grotesk Bold", "sans-serif"],
        "medium-extended": ["Akzidenz-Grotesk Medium Extended", "sans-serif"],
        italic: ["RusticRoadway-Italic", "serif"]
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      padding: {
        "30": "120px",
        "34": "134px",
        "46": "180px"
      },
      spacing: {
        "30": "7.5rem" // 120px
      },
      width: {
        "76": "296px",
        "84": "344px",
        "86": "366px"
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out"
      },
      transitionDuration: {
        2000: "2000ms",
        4000: "4000ms"
      }
    }
  }
}
