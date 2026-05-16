import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      colors: {
        background: "#0A0F1E",
        foreground: "#F8FAFC",
        muted: "#94A3B8",
        indigo: {
          electric: "#6366F1",
          glow: "#818CF8"
        },
        cyan: {
          electric: "#22D3EE"
        },
        glass: {
          DEFAULT: "rgba(255,255,255,0.075)",
          border: "rgba(255,255,255,0.16)"
        }
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(99, 102, 241, 0.28)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 1px 1px, rgba(255,255,255,.12) 1px, transparent 0)",
        "gradient-mesh": "radial-gradient(circle at 20% 20%, rgba(99,102,241,.35), transparent 28%), radial-gradient(circle at 80% 30%, rgba(34,211,238,.22), transparent 30%), radial-gradient(circle at 40% 80%, rgba(244,114,182,.16), transparent 28%)"
      },
      keyframes: {
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" }
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        spinSoft: {
          to: { transform: "rotate(360deg)" }
        }
      },
      animation: {
        "bounce-slow": "bounceSlow 1.8s ease-in-out infinite",
        "gradient-shift": "gradientShift 12s ease-in-out infinite",
        "spin-soft": "spinSoft 900ms linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
