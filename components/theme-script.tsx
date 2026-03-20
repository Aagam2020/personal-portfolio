export function ThemeScript() {
  const script = `
    (() => {
      const root = document.documentElement;
      const stored = window.localStorage.getItem("theme");
      const theme = stored === "dark" ? "dark" : "light";
      root.classList.toggle("dark", theme === "dark");
      root.dataset.theme = theme;
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
