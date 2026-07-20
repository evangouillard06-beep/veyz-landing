import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // THÈME CLAIR — échelle "ink" conservée pour compat mais remappée
        // sur des fonds clairs (ink-950 = fond de page le plus clair).
        ink: {
          950: "#F6F7FB", // fond principal (clair)
          900: "#EEF1F8", // fond secondaire
          850: "#F1F3FA",
          800: "#FFFFFF", // surface / carte
          700: "#DFE3EE", // bordure visible
        },
        // Alias sémantiques de fond
        bg: {
          DEFAULT: "#F6F7FB",
          soft: "#EEF1F8",
        },
        surface: "#FFFFFF",
        // Accent de marque éclairci : périwinkle + cyan (dégradé #8C93F7 → #74E2F2)
        accent: {
          DEFAULT: "#8C93F7", // périwinkle (décoration, dégradés)
          soft: "#5C63DF", // accent LISIBLE sur clair (texte/icônes, contraste AA)
          deep: "#4F46E5",
        },
        accent2: {
          DEFAULT: "#74E2F2", // cyan clair
          soft: "#38BEDC",
        },
        // Texte (graphite sur clair)
        text: {
          DEFAULT: "#0F172A",
          muted: "#5B6478",
          faint: "#94A3B8",
        },
        line: "#DFE3EE", // bordure visible
        // Sémantique (à doser, jamais comme couleur de marque)
        success: {
          DEFAULT: "#10B981", // succès / disponible / envoyé
          soft: "#6EE7B7",
        },
        warn: "#F59E0B", // alerte / à valider (ambre)
        coral: "#FB7185", // lead chaud (corail)
        danger: "#EF4444", // erreur
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1240px",
      },
      keyframes: {
        // Onde discrète du seul indicateur "lead chaud" de la démo produit.
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.8)", opacity: "0" },
          "100%": { opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
