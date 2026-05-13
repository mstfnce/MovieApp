import { useContext } from "react";
import { ThemeContext } from "../contexts/theme-context";

export default function ThemeSelector() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div className="theme-selector pointer">
      <i
        className={`ms-2 bi bi-moon-stars ${theme === "dark" ? "text-white" : "-fill"}`}
        onClick={() => {
          setTheme(theme === "light" ? "dark" : "light");
        }}
      ></i>
    </div>
  );
}
