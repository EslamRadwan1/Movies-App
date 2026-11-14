const THEME_KEY = "CMA-theme";

export const THEME_MODES = {
  LIGHT: "light",
  DARK: "dark",
  // SYSTEM: "system",
};

export function getStoredTheme() {
  const storedTheme = localStorage.getItem(THEME_KEY) || "";
  if (Object.values(THEME_MODES).includes(storedTheme)) return storedTheme;
  // return THEME_MODES.SYSTEM;
  return THEME_MODES.DARK;
}

// export function getSystemTheme() {
//   return window.matchMedia("(prefers-color-scheme: dark)").matches
//     ? THEME_MODES.DAEK
//     : THEME_MODES.LIGHT;
// }

// export function getResolvedTheme(theme: string) {
//   return theme === THEME_MODES.SYSTEM ? getSystemTheme() : theme;
// }

export function applyTheme(theme: string) {
  // const resolvedTheme = getResolvedTheme(theme);
  const resolvedTheme = theme;

  document.documentElement.classList.toggle(
    "dark",
    resolvedTheme === THEME_MODES.DARK,
  );
  document.documentElement.style.colorScheme = resolvedTheme;
  return resolvedTheme;
}

export function saveTheme(theme: string) {
  localStorage.setItem(THEME_KEY, theme);
}
