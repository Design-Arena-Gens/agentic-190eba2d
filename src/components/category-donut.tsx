"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CategorySpending } from "@/lib/data";

const palette = [
  "#0ea5e9",
  "#38bdf8",
  "#818cf8",
  "#22d3ee",
  "#f472b6",
  "#a855f7",
  "#f97316",
];

type CategoryDonutProps = {
  data: CategorySpending[];
};

export function CategoryDonut({ data }: CategoryDonutProps) {
  const total = data.reduce((acc, item) => acc + item.amount, 0);
  const formattedTotal = total.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const tooltipCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <div className="flex h-full flex-col rounded-2xl bg-white/80 p-6 shadow-sm shadow-slate-200 ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Category Breakdown
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Compare spend vs. your target allocation for this month.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Total Spend
          </p>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {formattedTotal}
          </p>
        </div>
      </div>
      <div className="mt-6 flex grow flex-col gap-6 md:flex-row">
        <div className="h-64 w-full md:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                innerRadius={65}
                outerRadius={110}
                paddingAngle={3}
                strokeWidth={6}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.category} fill={palette[index % palette.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number | string, name) => [
                  tooltipCurrency.format(Number(value)),
                  name as string,
                ]}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderRadius: "12px",
                  border: "1px solid #1e293b",
                  color: "white",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4">
          {data.map((item, index) => {
            const progress = Math.round((item.amount / item.target) * 100);
            const isOver = progress > 100;
            return (
              <div key={item.category} className="space-y-1">
                <div className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: palette[index % palette.length] }}
                    />
                    {item.category}
                  </div>
                  <span>
                    {item.amount.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    })}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`${isOver ? "bg-rose-500" : "bg-emerald-500"} h-full rounded-full transition-all`}
                    style={{ width: `${Math.min(progress, 120)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isOver ? "Over target by " : "Tracking toward "}
                  {Math.abs(progress - 100)}%
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
