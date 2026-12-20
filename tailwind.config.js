
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ==========================================
        // EXISTING COLORS
        // ==========================================
        purple: "#8E44AD",
        charcoal: "#34495E",
        red: "#C0392B",
        black: "#000000",
        white: "#FFFFFF",
        grey: "#F3F4F0",
        Hex: "#f6f8fa",
        bgport: "#201e1e",

        // ==========================================
        // ARTISTIC RULE - CORE BRAND PALETTE
        // PDF PAGE 2
        // ==========================================
        "ar-background": "#FEFDFD",
        "ar-surface": "#FFFFFF",
        "ar-stone": "#F1E7E0",
        "ar-linen": "#F1EDE7",
        "ar-primary": "#62324D",
        "ar-accent": "#5F2648",
        "ar-accent-muted": "#653150",
        "ar-foreground": "#000000",
        "ar-muted": "#424040",
        "ar-border": "#E2E2E3",

        // ==========================================
        // PAGE & CARD SURFACES
        // PDF PAGE 3
        // ==========================================
        "ar-warm-white": "#FEFDFD",
        "ar-white": "#FFFFFF",

        // Individual service preview frames
        "ar-sandstone": "#F1E7DE",
        "ar-light-stone": "#F2EBE5",
        "ar-warm-beige": "#F1E7E0",
        "ar-pale-stone": "#F2EAE3",
        "ar-cream-beige": "#F3E8DF",

        // Portfolio frames
        "ar-portfolio-linen": "#F1EDE7",
        "ar-warm-gray": "#EFECEC",

        // Phone preview
        "ar-pale-lavender": "#F9F6F9",

        // ==========================================
        // BUTTONS, LINKS & CAPTIONS
        // PDF PAGE 3
        // ==========================================
        "ar-aubergine": "#64344F",
        "ar-deep-plum": "#62324D",
        "ar-wine-plum": "#62304D",
        "ar-berry-plum": "#5F2648",
        "ar-dark-plum": "#602449",
        "ar-muted-plum": "#5D2A49",
        "ar-soft-plum": "#653150",
        "ar-dark-aubergine": "#522640",

        "ar-bright-white": "#FEFEFE",
        "ar-off-white": "#FDFDFD",

        // ==========================================
        // TYPOGRAPHY & ICON COLORS
        // PDF PAGE 4
        // ==========================================
        "ar-black": "#000000",
        "ar-near-black": "#020201",
        "ar-soft-black": "#060505",

        "ar-warm-charcoal": "#424040",
        "ar-muted-charcoal": "#4B4A4A",
        "ar-dark-neutral-gray": "#434543",

        "ar-icon-black": "#131515",
        "ar-plum-link": "#5F2648",

        // ==========================================
        // DIVIDERS & FRAME EDGES
        // PDF PAGE 4
        // ==========================================
        "ar-light-divider": "#DFE0E0",
        "ar-pale-divider": "#EBEBEB",
        "ar-section-divider": "#EAEAEA",
        "ar-cool-gray-border": "#E2E2E3",

        "ar-pale-beige": "#F5EDE7",
        "ar-soft-white": "#F7F7F7",

        // ==========================================
        // DASHBOARD, PHONE & TEAM DIRECTORY
        // PDF PAGE 5
        // ==========================================
        "ar-selected-plum": "#673753",
        "ar-graph-plum": "#681747",
        "ar-dusty-rose": "#CBA6BC",
        "ar-blush-white": "#F4ECF0",
        "ar-success-green": "#02C404",
        "ar-checked-plum": "#5D2543",
        "ar-deep-blue": "#263C8A",
        "ar-cool-lilac": "#F5F1F7",
        "ar-berry": "#651D3B",
        "ar-pink-lavender": "#F4EEF3",

        // Team directory
        "ar-selected-gray": "#ECE9ED",
        "ar-directory-gray": "#F2F2F2",
        "ar-directory-white": "#F6F6F6",

        // ==========================================
        // WORDPRESS, SHOPIFY & FORM
        // PDF PAGE 5
        // ==========================================
        "ar-editor-plum": "#663452",
        "ar-shop-plum": "#653550",
        "ar-ivory": "#FAF6F2",
        "ar-storefront-plum": "#683954",

        // ==========================================
        // LEATHER TOTE PRODUCT SWATCHES
        // PDF PAGE 5
        // ==========================================
        "ar-leather-tan": "#B3835F",
        "ar-leather-brown": "#7D553A",
        "ar-leather-dark": "#482D19",
        "ar-leather-cream": "#F6EAE0",

        // ==========================================
        // EXISTING CSS VARIABLE COLORS
        // PRESERVED FOR YOUR CURRENT PROJECT
        // ==========================================
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },

        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },

        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },

        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },

        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },

        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",

        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },

      // ==========================================
      // EXISTING CUSTOM UTILITIES
      // ==========================================
      margin: {
        "-50": "-50px",
      },

      fontSize: {
        "7.3xl": "5.5rem",
        "7.5xl": "5.5rem",
        "2.5xl": "2.5rem",
        "1.3xl": "1.3rem",
        "2.7xl": "2.7rem",
        "2.1rem": "2.1rem",
      },

      lineHeight: {
        "extra-loose": "1.4",
      },

      borderRadius: {
        "2.5xl": "2.5rem",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      borderColor: {
        charcoal: "#34495E",
      },

      width: {
        "74rem": "74rem",
        "50rem": "50rem",
        "20rem": "20rem",
      },

      screens: {
        xs: "414px",
        xms: "390px",
        max: "830px",
      },

      boxShadow: {
        "custom-glow": "0px 0px 60px rgba(255, 255, 255, 0.4)",
        text: "0 2px 3px rgba(0, 0, 0, 0.2)",
      },
    },
  },

  plugins: [animate],
};
