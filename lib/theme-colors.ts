/** Read live theme CSS variables from <html> for Three.js materials. */
export type ThemeSceneColors = {
  bg: string;
  card: string;
  raised: string;
  text: string;
  muted: string;
  accent: string;
  accentInk: string;
  price: string;
};

export const THEME_SCENE_FALLBACK: ThemeSceneColors = {
  bg: "#F6F1E9",
  card: "#FFFFFF",
  raised: "#EFE8DC",
  text: "#1F2A24",
  muted: "#5E6A63",
  accent: "#1F5A44",
  accentInk: "#FFFFFF",
  price: "#8A6428",
};

export function readThemeSceneColors(
  el: Element = document.documentElement,
): ThemeSceneColors {
  const s = getComputedStyle(el);
  const get = (name: keyof ThemeSceneColors) => {
    const v = s
      .getPropertyValue(`--${name === "accentInk" ? "accent-ink" : name}`)
      .trim();
    return v || THEME_SCENE_FALLBACK[name];
  };
  return {
    bg: get("bg"),
    card: get("card"),
    raised: get("raised"),
    text: get("text"),
    muted: get("muted"),
    accent: get("accent"),
    accentInk: get("accentInk"),
    price: get("price"),
  };
}

/** Subscribe to data-theme changes on <html>. */
export function subscribeThemeChange(onChange: () => void): () => void {
  const root = document.documentElement;
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "data-theme") {
        onChange();
        break;
      }
    }
  });
  mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
