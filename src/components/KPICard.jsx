import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from "@heroicons/react/24/outline";
import { currencyFmt } from "../utils/format";

export default function KPICard({ label, value, delta=0, icon, currency }) {
  const Up = delta >= 0;
  const Icon = Up ? ArrowTrendingUpIcon : ArrowTrendingDownIcon;

  return (
    <div className="card">
      <div className="flex items-start gap-4">
        <div className="h-11 w-11 rounded-xl bg-brand-primary/20 text-brand-primary grid place-content-center">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-sm text-gray-400 light:text-brand-muted">{label}</p>
          <p className="text-3xl font-semibold mt-1">
            {currency ? currencyFmt(value, currency) : value.toLocaleString()}
          </p>
          <div className={`mt-2 inline-flex items-center gap-1 text-xs ${Up ? "text-emerald-400" : "text-rose-400"}`}>
            <Icon className="h-4 w-4" />
            <span>{Up ? "Up" : "Down"} {Math.abs(delta)}% vs last qtr</span>
          </div>
        </div>
      </div>
    </div>
  );
}
