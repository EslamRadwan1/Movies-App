import { useLayoutEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";
import {
  getStoredTheme,
  applyTheme,
  saveTheme,
  THEME_MODES,
} from "../utils/theme";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState(() => getStoredTheme());

  useLayoutEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  // // If System Theme Change
  // useEffect(() => {
  //   if (theme !== THEME_MODES.SYSTEM) {
  //     return;
  //   }

  //   const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  //   const handleSystemThemeChange = () => {
  //     applyTheme(THEME_MODES.SYSTEM);
  //   };

  //   mediaQuery.addEventListener("change", handleSystemThemeChange);

  //   return () => {
  //     mediaQuery.removeEventListener("change", handleSystemThemeChange);
  //   };
  // }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === THEME_MODES.DARK ? THEME_MODES.LIGHT : THEME_MODES.DARK,
    );
  };

  const value = {
    theme,
    toggleTheme,
  };
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
