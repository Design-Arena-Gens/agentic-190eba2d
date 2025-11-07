import { SummaryMetric } from "@/lib/data";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

const trendIcon = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: Minus,
};

type SummaryCardProps = {
  metric: SummaryMetric;
};

export function SummaryCard({ metric }: SummaryCardProps) {
  const Icon = trendIcon[metric.trend];
  const trendColor =
    metric.trend === "up"
      ? "text-emerald-500"
      : metric.trend === "down"
      ? "text-rose-500"
      : "text-slate-400";

  return (
    <div className="flex flex-col rounded-2xl bg-white/80 p-6 shadow-sm shadow-slate-200 ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {metric.label}
        </p>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-300">
          {metric.trend === "flat" ? "steady" : `${metric.change}%`}
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">
        {metric.value}
      </p>
      <div className="mt-3 flex items-center gap-2 text-sm">
        <Icon className={`${trendColor} size-4`} />
        <span className={`font-medium ${trendColor}`}>
          {metric.trend === "flat"
            ? "No change from last month"
            : metric.trend === "up"
            ? `Up ${metric.change}% vs last month`
            : `Down ${Math.abs(metric.change)}% vs last month`}
        </span>
      </div>
    </div>
  );
}
