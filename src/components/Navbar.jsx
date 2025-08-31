import clsx from "clsx";
import { useTheme } from "../theme";

export default function Navbar() {
  const { theme } = useTheme();
  const today = new Date().toLocaleDateString();

  return (
    <header
      className={clsx(
        "sticky top-0 z-10 backdrop-blur transition-colors",
        theme === "light"
          ? "bg-brand-lsoft/80 border-b border-brand-lline"
          : "bg-brand-soft/80 border-b border-brand-line"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center gap-3">
        <div
          className={clsx(
            "h-9 w-9 rounded-xl grid place-content-center font-bold",
            theme === "light" ? "bg-brand-primary text-white" : "bg-brand-primary text-white"
          )}
        >
          RS
        </div>

        <h1
          className={clsx(
            "text-xl sm:text-2xl font-semibold",
            theme === "light" ? "text-brand-ink" : "text-gray-100"
          )}
        >
          Retail Sales HQ
        </h1>

        <div
          className={clsx(
            "ml-auto text-sm",
            theme === "light" ? "text-brand-muted" : "text-gray-400"
          )}
        >
          Updated: {today}
        </div>
      </div>
    </header>
  );
}
