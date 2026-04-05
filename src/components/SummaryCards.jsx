import { useApp } from "../context/AppContext";
import { formatINR } from "../utils/helpers";

const cards = [
  { key: "balance",  label: "Total Balance",  icon: "🏦", color: "text-indigo-600 dark:text-indigo-400" },
  { key: "income",   label: "Total Income",   icon: "📈", color: "text-green-600 dark:text-green-400" },
  { key: "expenses", label: "Total Expenses", icon: "📉", color: "text-red-500 dark:text-red-400" },
];

export default function SummaryCards() {
  const { balance, totalIncome, totalExpenses } = useApp();
  const vals = { balance, income: totalIncome, expenses: totalExpenses };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {cards.map(({ key, label, icon, color }) => (
        <div key={key} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 shadow-sm hover:-translate-y-0.5 transition-transform">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{icon}</span>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</span>
          </div>
          <p className={`text-2xl font-bold ${color}`}>{formatINR(vals[key])}</p>
        </div>
      ))}
    </div>
  );
}
