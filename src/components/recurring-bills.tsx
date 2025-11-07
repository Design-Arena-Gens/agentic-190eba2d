import { CalendarRange, Clock, Dot } from "lucide-react";
import { RecurringBill } from "@/lib/data";

const statusStyles: Record<RecurringBill["status"], string> = {
  upcoming: "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
  due: "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300",
  paid: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300",
};

type RecurringBillsProps = {
  bills: RecurringBill[];
};

function formatOrdinal(day: number) {
  const suffix = (() => {
    if (day % 10 === 1 && day % 100 !== 11) return "st";
    if (day % 10 === 2 && day % 100 !== 12) return "nd";
    if (day % 10 === 3 && day % 100 !== 13) return "rd";
    return "th";
  })();
  return `${day}${suffix}`;
}

export function RecurringBills({ bills }: RecurringBillsProps) {
  const sorted = [...bills].sort((a, b) => a.dueDay - b.dueDay);

  return (
    <div className="flex h-full flex-col rounded-2xl bg-white/80 p-6 shadow-sm shadow-slate-200 ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarRange className="size-4 text-slate-400" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recurring Bills
          </h2>
        </div>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Auto-pay coverage
        </span>
      </div>
      <div className="mt-6 space-y-4">
        {sorted.map((bill) => (
          <div
            key={bill.id}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-white/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-slate-100 p-2 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                <Clock className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {bill.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Due on the {formatOrdinal(bill.dueDay)} · {bill.category}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {bill.amount.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                })}
              </span>
              <span
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[bill.status]}`}
              >
                <Dot className="size-4" />
                {bill.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
