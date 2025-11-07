export type SummaryMetric = {
  id: string;
  label: string;
  value: string;
  change: number;
  trend: "up" | "down" | "flat";
};

export type MonthlySpending = {
  month: string;
  spent: number;
  budget: number;
};

export type CategorySpending = {
  category: string;
  amount: number;
  target: number;
};

export type CashFlowEntry = {
  date: string;
  income: number;
  expenses: number;
};

export type Transaction = {
  id: string;
  date: string;
  merchant: string;
  category: string;
  amount: number;
  type: "expense" | "income";
  paymentMethod: string;
  notes?: string;
};

export type RecurringBill = {
  id: string;
  name: string;
  amount: number;
  dueDay: number;
  category: string;
  status: "upcoming" | "due" | "paid";
};

export const summaryMetrics: SummaryMetric[] = [
  {
    id: "total-spent",
    label: "Total Spent (YTD)",
    value: "$18,420",
    change: 12.4,
    trend: "up",
  },
  {
    id: "monthly-budget",
    label: "This Month",
    value: "$1,560 / $2,200",
    change: -6.2,
    trend: "down",
  },
  {
    id: "savings-rate",
    label: "Savings Rate",
    value: "28%",
    change: 3.5,
    trend: "up",
  },
  {
    id: "cash-reserve",
    label: "Cash Buffer",
    value: "4.5 months",
    change: 0,
    trend: "flat",
  },
];

export const monthlySpending: MonthlySpending[] = [
  { month: "Jan", spent: 2150, budget: 2400 },
  { month: "Feb", spent: 2020, budget: 2400 },
  { month: "Mar", spent: 1885, budget: 2400 },
  { month: "Apr", spent: 2310, budget: 2400 },
  { month: "May", spent: 1950, budget: 2400 },
  { month: "Jun", spent: 1820, budget: 2400 },
  { month: "Jul", spent: 2050, budget: 2400 },
  { month: "Aug", spent: 1985, budget: 2400 },
  { month: "Sep", spent: 2120, budget: 2400 },
  { month: "Oct", spent: 1940, budget: 2400 },
  { month: "Nov", spent: 2255, budget: 2400 },
  { month: "Dec", spent: 1840, budget: 2400 },
];

export const categorySpending: CategorySpending[] = [
  { category: "Housing", amount: 980, target: 1000 },
  { category: "Groceries", amount: 360, target: 420 },
  { category: "Dining Out", amount: 220, target: 200 },
  { category: "Transportation", amount: 140, target: 160 },
  { category: "Health", amount: 120, target: 150 },
  { category: "Subscriptions", amount: 85, target: 90 },
  { category: "Lifestyle", amount: 210, target: 250 },
];

export const cashFlowTimeline: CashFlowEntry[] = [
  { date: "2024-04-01", income: 4200, expenses: 2380 },
  { date: "2024-04-08", income: 320, expenses: 420 },
  { date: "2024-04-15", income: 4200, expenses: 2640 },
  { date: "2024-04-22", income: 310, expenses: 380 },
  { date: "2024-04-29", income: 4200, expenses: 2480 },
  { date: "2024-05-06", income: 320, expenses: 410 },
  { date: "2024-05-13", income: 4200, expenses: 2360 },
  { date: "2024-05-20", income: 310, expenses: 360 },
  { date: "2024-05-27", income: 4200, expenses: 2510 },
];

export const transactions: Transaction[] = [
  {
    id: "txn-101",
    date: "2024-05-26",
    merchant: "Whole Foods Market",
    category: "Groceries",
    amount: 146.32,
    type: "expense",
    paymentMethod: "Amex Gold",
    notes: "Weekly family shop",
  },
  {
    id: "txn-102",
    date: "2024-05-24",
    merchant: "Delta Airlines",
    category: "Travel",
    amount: 326.1,
    type: "expense",
    paymentMethod: "Chase Sapphire",
    notes: "NYC client meeting",
  },
  {
    id: "txn-103",
    date: "2024-05-22",
    merchant: "Spotify",
    category: "Subscriptions",
    amount: 16.99,
    type: "expense",
    paymentMethod: "Checking",
  },
  {
    id: "txn-104",
    date: "2024-05-20",
    merchant: "Equinox",
    category: "Health & Fitness",
    amount: 210.0,
    type: "expense",
    paymentMethod: "Chase Sapphire",
    notes: "Annual renewal",
  },
  {
    id: "txn-105",
    date: "2024-05-18",
    merchant: "Amazon",
    category: "Lifestyle",
    amount: 84.53,
    type: "expense",
    paymentMethod: "Amex Gold",
  },
  {
    id: "txn-106",
    date: "2024-05-15",
    merchant: "Stripe Payout",
    category: "Side Income",
    amount: 1430.0,
    type: "income",
    paymentMethod: "Business Checking",
    notes: "Freelance project",
  },
  {
    id: "txn-107",
    date: "2024-05-12",
    merchant: "Uber",
    category: "Transportation",
    amount: 34.18,
    type: "expense",
    paymentMethod: "Apple Pay",
  },
  {
    id: "txn-108",
    date: "2024-05-10",
    merchant: "Blue Bottle Coffee",
    category: "Dining Out",
    amount: 18.6,
    type: "expense",
    paymentMethod: "Apple Pay",
  },
];

export const recurringBills: RecurringBill[] = [
  {
    id: "bill-01",
    name: "Rent - 145 Grand Ave",
    amount: 2450,
    dueDay: 1,
    category: "Housing",
    status: "paid",
  },
  {
    id: "bill-02",
    name: "Chase Sapphire",
    amount: 820,
    dueDay: 18,
    category: "Credit Cards",
    status: "due",
  },
  {
    id: "bill-03",
    name: "SoFi Student Loan",
    amount: 410,
    dueDay: 24,
    category: "Debt",
    status: "upcoming",
  },
  {
    id: "bill-04",
    name: "Internet + Mobile",
    amount: 168,
    dueDay: 11,
    category: "Utilities",
    status: "paid",
  },
];
