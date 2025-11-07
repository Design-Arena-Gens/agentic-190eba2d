import {
  cashFlowTimeline,
  categorySpending,
  monthlySpending,
  recurringBills,
  summaryMetrics,
  transactions,
} from "@/lib/data";
import { SummaryCard } from "@/components/summary-card";
import { MonthlySpendingChart } from "@/components/monthly-spending-chart";
import { CategoryDonut } from "@/components/category-donut";
import { CashFlowChart } from "@/components/cashflow-chart";
import { TransactionsTable } from "@/components/transactions-table";
import { RecurringBills } from "@/components/recurring-bills";
import { SpendingInsights } from "@/components/spending-insights";
import { CalendarCheck, Filter, Wallet } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-slate-500 shadow-sm shadow-slate-200 ring-1 ring-slate-100 dark:bg-slate-900/70 dark:text-slate-300 dark:ring-slate-800">
                <Wallet className="size-3" />
                Personal Finance
              </span>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-white dark:bg-slate-200 dark:text-slate-900">
                Live sync
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Expense Command Center
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">
              Monitor spending, upcoming bills, and cash flow in a single dashboard. Data refreshes nightly from your linked accounts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm shadow-slate-200 ring-1 ring-slate-200 transition hover:bg-white dark:bg-slate-900/70 dark:text-slate-300 dark:ring-slate-700 dark:hover:bg-slate-900">
              <Filter className="size-4" />
              Filters
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white">
              <CalendarCheck className="size-4" />
              Export Monthly Report
            </button>
          </div>
        </header>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {summaryMetrics.map((metric) => (
            <SummaryCard key={metric.id} metric={metric} />
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,_2fr)_minmax(280px,_1fr)]">
          <MonthlySpendingChart data={monthlySpending} />
          <SpendingInsights monthly={monthlySpending} categories={categorySpending} />
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,_1.4fr)_minmax(280px,_1fr)]">
          <CategoryDonut data={categorySpending} />
          <RecurringBills bills={recurringBills} />
        </section>

        <section className="grid gap-5 xl:grid-cols-[minmax(0,_1.2fr)_minmax(0,_1fr)]">
          <CashFlowChart data={cashFlowTimeline} />
          <TransactionsTable transactions={transactions} />
        </section>

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Personal Expense Dashboard. Data is illustrative.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition hover:text-slate-600 dark:hover:text-slate-300">
              Privacy
            </Link>
            <Link href="#" className="transition hover:text-slate-600 dark:hover:text-slate-300">
              Terms
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
