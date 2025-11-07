import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react";
import { MonthlySpending, CategorySpending } from "@/lib/data";

type SpendingInsightsProps = {
  monthly: MonthlySpending[];
  categories: CategorySpending[];
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function SpendingInsights({ monthly, categories }: SpendingInsightsProps) {
  const lastThreeMonths = monthly.slice(-3);
  const avgLastThree =
    lastThreeMonths.reduce((acc, item) => acc + item.spent, 0) /
    lastThreeMonths.length;
  const avgTarget =
    lastThreeMonths.reduce((acc, item) => acc + item.budget, 0) /
    lastThreeMonths.length;
  const dining = categories.find((item) => item.category === "Dining Out");
  const housing = categories.find((item) => item.category === "Housing");
  const savingsDelta = avgTarget ? ((avgTarget - avgLastThree) / avgTarget) * 100 : 0;
  const monthlyNetIncome = 6200;

  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl bg-slate-900 p-6 text-slate-100 shadow-xl shadow-slate-900/20">
      <div className="flex items-center gap-2 text-amber-300">
        <Lightbulb className="size-4" />
        <p className="text-xs font-semibold uppercase tracking-wider">
          Insights
        </p>
      </div>
      <div className="space-y-4 text-sm">
        <div className="rounded-xl bg-white/5 p-4">
          <div className="flex items-center gap-2 text-emerald-300">
            <TrendingDown className="size-4" />
            <span className="font-semibold">Spending Momentum</span>
          </div>
          <p className="mt-2 text-slate-200">
            Your average spend over the last 3 months is
            <span className="font-semibold text-white">
              {" "}
              {currency.format(avgLastThree)}
            </span>
            , keeping you
            <span className="font-semibold text-emerald-300">
              {" "}
              {Math.round(savingsDelta)}%
            </span>
            {" "}
            under budget.
          </p>
        </div>
        {dining ? (
          <div className="rounded-xl bg-white/5 p-4">
            <div className="flex items-center gap-2 text-rose-300">
              <TrendingUp className="size-4" />
              <span className="font-semibold">Dining Out</span>
            </div>
            <p className="mt-2 text-slate-200">
              Dining spend is
              <span className="font-semibold text-rose-300">
                {" "}
                {currency.format(Math.max(0, dining.amount - dining.target))}
              </span>
              {" "}
              above target. Try batching lunches to reclaim
              {" "}
              <span className="font-semibold text-emerald-300">$45/week</span>.
            </p>
          </div>
        ) : null}
        {housing ? (
          <div className="rounded-xl bg-white/5 p-4">
            <div className="flex items-center gap-2 text-sky-300">
              <TrendingDown className="size-4" />
              <span className="font-semibold">Housing Efficiency</span>
            </div>
            <p className="mt-2 text-slate-200">
              Housing remains at
              <span className="font-semibold text-white">
                {" "}
                {((housing.amount / monthlyNetIncome) * 100).toFixed(1)}%
              </span>
              {" "}
              of net income, aligning with your 35% guideline.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
