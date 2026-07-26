import type { Config } from "tailwindcss";

// ─────────────────────────────────────────────────────────────────────────────
// THÈME CLAIR & SOBRE — source unique des tokens de couleur / typo du site.
// Direction : blanc, gris très clair en alternance, encre + slate pour le texte,
// UN SEUL accent indigo. Pas de dégradé, pas de glow, pas de néon.
// Pour re-thématiser tout le site : ne toucher qu'ICI et dans globals.css.
// ─────────────────────────────────────────────────────────────────────────────

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Fonds
        surface: "#FFFFFF", // cartes / surfaces
        mist: "#F8FAFC", // sections alternées (gris très clair)

        // Échelle "ink" conservée pour compat avec les classes existantes,
        // remappée sur des fonds clairs (blanc / gris clair / bordure).
        ink: {
          950: "#FFFFFF", // fond de page / carte (blanc)
          900: "#F8FAFC", // section alternée
          850: "#F1F5F9",
          800: "#FFFFFF", // pastille d'icône (blanche, bordée)
          700: "#E2E8F0", // bordure
        },

        // Accent UNIQUE — indigo sobre. `soft` = même indigo, lisible sur clair.
        accent: {
          DEFAULT: "#4F46E5", // indigo (boutons, liens, chiffres, icônes)
          soft: "#4F46E5", // usage texte/icône sur fond clair (contraste AA)
          deep: "#4338CA", // hover
        },

        // Texte
        text: {
          DEFAULT: "#0F172A", // titres (encre)
          muted: "#475569", // secondaire (slate)
          faint: "#94A3B8", // discret
        },
        line: "#E2E8F0", // bordure visible

        // Sémantique (à doser — jamais comme couleur de marque). Utilisé surtout
        // dans la démo (badges de statut), pas dans l'habillage marketing.
        success: {
          DEFAULT: "#10B981",
          soft: "#059669",
        },
        warn: "#F59E0B",
        coral: "#F97316", // "lead chaud" dans la démo (donnée, pas marque)
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        shell: "1200px",
      },
      keyframes: {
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
