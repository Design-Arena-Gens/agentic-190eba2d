import { CalendarDays, CreditCard, Landmark } from "lucide-react";
import { format } from "date-fns";
import { Transaction } from "@/lib/data";

type TransactionsTableProps = {
  transactions: Transaction[];
};

function paymentIcon(method: string) {
  if (/checking|bank/i.test(method)) return Landmark;
  return CreditCard;
}

const amountFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white/80 p-6 shadow-sm shadow-slate-200 ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-slate-400" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recent Activity
          </h2>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          Synced 3m ago
        </span>
      </div>
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-100 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50/70 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900/80 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Merchant</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600 dark:divide-slate-800 dark:text-slate-300">
            {transactions.map((txn) => {
              const Icon = paymentIcon(txn.paymentMethod);
              const formattedDate = format(new Date(txn.date), "MMM d");
              const isExpense = txn.type === "expense";

              return (
                <tr
                  key={txn.id}
                  className="bg-white/80 transition-colors hover:bg-slate-50 dark:bg-slate-900/70 dark:hover:bg-slate-900"
                >
                  <td className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">
                    {formattedDate}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {txn.merchant}
                      </span>
                      {txn.notes ? (
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {txn.notes}
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm capitalize text-slate-500 dark:text-slate-400">
                    {txn.category}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        {txn.paymentMethod}
                      </span>
                    </div>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${isExpense ? "text-rose-500" : "text-emerald-500"}`}
                  >
                    {isExpense
                      ? `-${amountFormatter.format(txn.amount)}`
                      : `+${amountFormatter.format(txn.amount)}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
