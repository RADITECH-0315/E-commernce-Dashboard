import clsx from "clsx";

export default function FilterBar({
  theme, onToggleTheme,
  quarter, setQuarter,
  region, setRegion
}) {
  return (
    <div className="card overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-5">
      <div className="flex items-center gap-3 sm:gap-4 whitespace-nowrap snap-x">
        <div className={clsx(
          "text-sm font-medium mr-1 sm:mr-2",
          theme === "light" ? "text-brand-muted" : "text-gray-300"
        )}>
          Filters
        </div>

        {/* Quarter */}
        <select
          value={quarter}
          onChange={(e)=>setQuarter(e.target.value)}
          className={clsx(
            "rounded-lg px-3 py-2 min-h-[40px] min-w-[9.5rem] snap-start",
            "bg-brand-card light:bg-white",
            "border border-brand-line light:border-brand-lline",
            theme === "light" ? "text-brand-ink" : "text-gray-100"
          )}
          aria-label="Quarter"
        >
          <option value="ALL">All Quarters</option>
          <option value="Q1">Q1</option>
          <option value="Q2">Q2</option>
          <option value="Q3">Q3</option>
          <option value="Q4">Q4</option>
        </select>

        {/* Region */}
        <select
          value={region}
          onChange={(e)=>setRegion(e.target.value)}
          className={clsx(
            "rounded-lg px-3 py-2 min-h-[40px] min-w-[7.5rem] snap-start",
            "bg-brand-card light:bg-white",
            "border border-brand-line light:border-brand-lline",
            theme === "light" ? "text-brand-ink" : "text-gray-100"
          )}
          aria-label="Region"
        >
          <option value="GLOBAL">Global</option>
          <option value="INDIA">India</option>
        </select>

        <div className="ml-auto">
          <button
            onClick={onToggleTheme}
            className={clsx(
              "px-3 py-2 rounded-lg border min-h-[40px] snap-end",
              theme === "light"
                ? "border-brand-lline text-brand-ink bg-white"
                : "border-brand-line text-gray-100 bg-brand-card"
            )}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </div>
  );
}
