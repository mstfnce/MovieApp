import { useEffect, useState } from "react";
import { ThemeContext } from "./theme-context";

export function ThemeContextProvider({ children }) {
  const storedTheme = localStorage.getItem("theme");
  const initialtheme = storedTheme ? JSON.parse(storedTheme) : "light";
  const [theme, setTheme] = useState(initialtheme);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
