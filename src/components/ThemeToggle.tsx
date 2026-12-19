import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The theme still works if the browser cannot save it.
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      className="rounded border border-(--border) bg-(--page-bg) px-3 py-2 text-sm text-(--text-main)"
    >
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
};

export default ThemeToggle;
