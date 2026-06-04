import type { CSSProperties } from "react"

// Variables de marque surchargées par aperçu, appliquées en style inline
// (Tailwind v4 supprime les règles CSS qui ne contiennent que des custom properties).
export const palettes: Record<string, CSSProperties> = {
  terracotta: {
    "--brand": "#c4522c",
    "--brand-dark": "#a23e1f",
    "--brand-deep": "#2c1810",
    "--gold": "#c4522c",
    "--lavender": "#c4522c",
    "--lavender-soft": "#e8a98c",
    "--oak": "#e8ddd0",
    "--cream": "#faf6f0",
    "--cream-bg": "#f5f0e8",
    "--ink": "#2c1810",
    "--ink-muted": "#6e5a4a",
    "--line": "#e8ddd0",
    "--foreground": "#2c1810",
  } as CSSProperties,
  cognac: {
    "--brand": "#c07a28",
    "--brand-dark": "#9e6320",
    "--brand-deep": "#2c1810",
    "--gold": "#c07a28",
    "--lavender": "#c07a28",
    "--lavender-soft": "#e0bb7e",
    "--oak": "#e8ddd0",
    "--cream": "#faf6f0",
    "--cream-bg": "#f5f0e8",
    "--ink": "#2c1810",
    "--ink-muted": "#6e5a4a",
    "--line": "#e8ddd0",
    "--foreground": "#2c1810",
  } as CSSProperties,
}
