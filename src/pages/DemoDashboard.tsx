
import { motion } from 'framer-motion'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Inbox,
  LockKeyhole,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatINR } from '../lib/format'

const totals = {
  balance: 2485000,
  income: 3500000,
  expenses: 1015000,
}

const transactions = [
  {
    id: 1,
    category: 'Monthly Salary',
    date: '03 Dec 2026',
    amount: 3000000,
    type: 'income',
  },
  {
    id: 2,
    category: 'Grocery Shopping',
    date: '02 Dec 2026',
    amount: 245000,
    type: 'expense',
  },
  {
    id: 3,
    category: 'Freelance Work',
    date: '01 Dec 2026',
    amount: 500000,
    type: 'income',
  },
  {
    id: 4,
    category: 'Food & Dining',
    date: '29 Nov 2026',
    amount: 185000,
    type: 'expense',
  },
  {
    id: 5,
    category: 'Internet Bill',
    date: '27 Nov 2026',
    amount: 99900,
    type: 'expense',
  },
]

const cards = [
  {
    label: 'Total balance',
    value: totals.balance,
    icon: Wallet,
    color: 'text-[#F97316]',
    bg: 'bg-orange-500/10',
    description: 'Income minus expenses',
  },
  {
    label: 'Total income',
    value: totals.income,
    icon: TrendingUp,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500/10',
    description: 'Money received',
  },
  {
    label: 'Total expenses',
    value: totals.expenses,
    icon: TrendingDown,
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-500/10',
    description: 'Money spent',
  },
]

const incomePercent =
  (totals.income / (totals.income + totals.expenses)) * 100

export default function DemoDashboard() {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-screen bg-base px-4 py-5 text-ink sm:px-7 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-[1400px] space-y-7">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line/[var(--line-a)] pb-5">
         
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-2 text-xs font-semibold text-[#F97316]">
              DEMO MODE
            </span>
            <Link
              to="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-mute transition hover:text-[#F97316]"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-[#EA580C]"
            >
              Get started
            </Link>
          </div>
        </header>

        {/* Demo notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-orange-500/20 bg-orange-500/[0.06] p-4">
          <LockKeyhole size={19} className="mt-0.5 shrink-0 text-[#F97316]" />
          <div>
            <p className="text-sm font-semibold">You're exploring SpendWise</p>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              This is a preview with sample financial data. Your personal
              transactions are never shown here.
            </p>
          </div>
        </div>

        {/* Welcome */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-sm font-medium text-[#F97316]">
              YOUR FINANCES, SIMPLIFIED
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome to SpendWise.
            </h1>
            <p className="mt-2 text-sm text-mute">
              Here's a look at how your money could work for you.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-line/[var(--line-a)] bg-card px-3 py-2.5 text-xs text-mute">
            <CalendarDays size={15} className="text-[#F97316]" />
            {today}
          </div>
        </motion.section>

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map(({ label, value, icon: Icon, color, bg, description }, i) => (
            <motion.article
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden rounded-3xl border border-line/[var(--line-a)] bg-card p-5 shadow-sm sm:p-6 ${
                i === 0 ? 'border-orange-500/30' : ''
              }`}
            >
              {i === 0 && (
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-orange-500/10" />
              )}

              <div className="relative flex items-center justify-between">
                <span className="text-sm font-medium text-mute">{label}</span>
                <span className={`grid size-11 place-items-center rounded-2xl ${bg}`}>
                  <Icon size={20} className={color} />
                </span>
              </div>

              <div className="relative mt-7">
                <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {formatINR(value)}
                </p>
                <p className="mt-2 text-xs text-mute">{description}</p>
              </div>

              <div className="mt-5 h-1 overflow-hidden rounded-full bg-line/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${i === 0 ? 71 : i === 1 ? 100 : 29}%`,
                  }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={`h-full rounded-full ${
                    i === 0
                      ? 'bg-[#F97316]'
                      : i === 1
                        ? 'bg-emerald-500'
                        : 'bg-rose-500'
                  }`}
                />
              </div>
            </motion.article>
          ))}
        </section>

        {/* Financial overview and transactions */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">

          {/* Financial activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-line/[var(--line-a)] bg-card p-5 shadow-sm sm:p-7"
          >
            <p className="text-sm font-semibold text-[#F97316]">
              FINANCIAL ACTIVITY
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Your money overview
            </h2>
            <p className="mt-1 text-sm text-mute">
              A simple look at money coming in and going out.
            </p>

            <div className="mt-8 rounded-2xl bg-base p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-mute">Income recorded</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {formatINR(totals.income)}
                </span>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-line/10">
                <div
                  style={{ width: `${incomePercent}%` }}
                  className="h-full rounded-full bg-emerald-500"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-sm text-mute">Expenses recorded</span>
                <span className="text-sm font-bold text-[#EA580C]">
                  {formatINR(totals.expenses)}
                </span>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-line/10">
                <div
                  style={{ width: `${100 - incomePercent}%` }}
                  className="h-full rounded-full bg-[#F97316]"
                />
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-mute">
                <span className="size-2 rounded-full bg-emerald-500" />
                Income
                <span className="ml-3 size-2 rounded-full bg-[#F97316]" />
                Expenses
                <span className="ml-auto">Sample totals</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-orange-500/20 bg-orange-500/[0.06] p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold">
                  Ready to track your own money?
                </p>
                <p className="mt-1 text-xs text-mute">
                  Create an account to get started.
                </p>
              </div>

              <Link
                to="/signup"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#EA580C] hover:gap-3"
              >
                Create account <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Recent transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex flex-col rounded-3xl border border-line/[var(--line-a)] bg-card p-5 shadow-sm sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-mute">
                  LATEST ACTIVITY
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  Recent transactions
                </h2>
              </div>
              <span className="grid size-11 place-items-center rounded-2xl bg-line/5 text-mute">
                <Inbox size={20} />
              </span>
            </div>

            <div className="mt-5 flex-1 divide-y divide-line/[var(--line-a)]">
              {transactions.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-center gap-3 py-4 first:pt-0"
                >
                  <div
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
                      item.type === 'income'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-orange-500/10 text-[#EA580C]'
                    }`}
                  >
                    {item.type === 'income' ? (
                      <TrendingUp size={19} />
                    ) : (
                      <TrendingDown size={19} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.category}
                    </p>
                    <p className="mt-1 text-xs text-mute">{item.date}</p>
                  </div>

                  <p
                    className={`whitespace-nowrap text-sm font-bold ${
                      item.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-ink'
                    }`}
                  >
                    {item.type === 'income' ? '+' : '−'}
                    {formatINR(item.amount)}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 border-t border-line/[var(--line-a)] pt-4">
              <p className="text-xs text-mute">
                These transactions are examples, not real financial records.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-line/[var(--line-a)] pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-mute">
            SpendWise · Personal Finance Tracker
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mute transition hover:text-[#F97316]"
          >
            Back to home <ArrowUpRight size={16} />
          </Link>
        </footer>
      </div>
    </div>
  )
}
