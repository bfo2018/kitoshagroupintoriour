export const THEME_STORAGE_KEY = "kitosha-theme";

export const THEME_IDS = ["ivory", "teal"] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export type ThemeTokens = {
  id: ThemeId;
  label: string;
  bg: string;
  card: string;
  raised: string;
  text: string;
  muted: string;
  accent: string;
  accentInk: string;
  price: string;
  border: string;
  /** CSS gradient string for text over images */
  scrim: string;
};

/**
 * Two-theme system. Muted shades tuned for WCAG AA 4.5:1 on their surfaces.
 * Token values are the single source of truth for README + boot CSS.
 */
export const THEMES: Record<ThemeId, ThemeTokens> = {
  ivory: {
    id: "ivory",
    label: "Ivory",
    bg: "#F6F1E9",
    card: "#FFFFFF",
    raised: "#EFE8DC",
    text: "#1F2A24",
    muted: "#5E6A63",
    accent: "#1F5A44",
    accentInk: "#FFFFFF",
    /* Darkened from #B8893B for WCAG AA on bg/card */
    price: "#8A6428",
    border: "#E2D9C9",
    scrim: "linear-gradient(to top, rgba(20,30,25,.65), transparent)",
  },
  teal: {
    id: "teal",
    label: "Teal",
    bg: "#1E4D4F",
    card: "#296264",
    raised: "#327073",
    text: "#F5EFE4",
    /* Lightened from #B9CFC9 for WCAG AA on card/raised */
    muted: "#D5EBE5",
    accent: "#F2B66D",
    accentInk: "#1B2F30",
    price: "#FFD9A0",
    border: "rgba(245,239,228,.14)",
    scrim: "linear-gradient(to top, rgba(10,30,32,.75), transparent)",
  },
};

export const DEFAULT_THEME: ThemeId = "ivory";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return Boolean(value && THEME_IDS.includes(value as ThemeId));
}

/** Inline boot script — apply theme before first paint (only theming JS besides the toggle). */
export function getThemeBootScript(): string {
  const ids = JSON.stringify(THEME_IDS);
  const fallback = DEFAULT_THEME;
  const key = THEME_STORAGE_KEY;
  return `(()=>{try{var ids=${ids};var k=${JSON.stringify(key)};var s=localStorage.getItem(k);var t=(s&&ids.indexOf(s)>-1)?s:${JSON.stringify(fallback)};document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme",${JSON.stringify(fallback)});}})();`;
}
