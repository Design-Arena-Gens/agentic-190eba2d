"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";
import { MonthlySpending } from "@/lib/data";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type MonthlySpendingChartProps = {
  data: MonthlySpending[];
};

export function MonthlySpendingChart({ data }: MonthlySpendingChartProps) {
  const averageBudget =
    data.reduce((total, month) => total + month.budget, 0) / data.length;

  return (
    <div className="flex h-full flex-col rounded-2xl bg-white/80 p-6 shadow-sm shadow-slate-200 ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Monthly Spending
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track actual spend vs. target budget across the past year.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Avg. Budget
          </p>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {currencyFormatter.format(averageBudget)}
          </p>
        </div>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 24, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis
              stroke="#94a3b8"
              tickFormatter={(value) => currencyFormatter.format(value)}
              width={80}
            />
            <Tooltip
              cursor={{ stroke: "#2563eb", strokeWidth: 1 }}
              formatter={(value: number | string, name) => [
                currencyFormatter.format(Number(value)),
                name === "spent" ? "Spent" : "Budget",
              ]}
              labelFormatter={(label) => `Month: ${label}`}
              contentStyle={{
                backgroundColor: "#0f172a",
                borderRadius: "12px",
                border: "1px solid #1e293b",
                color: "white",
              }}
            />
            <ReferenceLine
              y={averageBudget}
              stroke="#ec4899"
              strokeDasharray="6 6"
              label={{
                position: "insideTopRight",
                value: "Budget",
                fill: "#ec4899",
              }}
            />
            <Area
              type="monotone"
              dataKey="spent"
              stroke="#2563eb"
              strokeWidth={2.5}
              fill="url(#colorSpent)"
              name="Spent"
            />
            <Area
              type="monotone"
              dataKey="budget"
              stroke="#6366f1"
              strokeWidth={2}
              fillOpacity={0}
              strokeDasharray="6 6"
              name="Budget"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
