import { useContext, useLayoutEffect, useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isDark, setIsDark] = useState(theme === "dark");

  useLayoutEffect(() => {
    setIsDark(theme === "dark");
  }, [theme]);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Enable Light Mode" : "Enable Dark Mode"}
      title={isDark ? "Enable Light Mode" : "Enable Dark Mode"}
      className="
        size-full
        inline-flex
        items-center
        justify-center
        text-muted-foreground
        cursor-pointer
        transition-colors
        hover:text-accent
      "
    >
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  );
}
