import { useApp } from "../context/AppContext";
import { getInsights, formatINR } from "../utils/helpers";
import { categoryColors } from "../data/mockData";

export default function InsightsPanel() {
  const { txns } = useApp();
  const { topCat, monthComp, cryptoTotal, cats } = getInsights(txns);

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 shadow-sm mb-6">
      <h2 className="font-bold text-gray-800 dark:text-gray-100 mb-4">Insights</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {topCat && (
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1">🏆 Highest Spending</p>
            <p className="font-bold text-lg" style={{ color: categoryColors[topCat.name] }}>{topCat.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{formatINR(topCat.value)} total</p>
          </div>
        )}

        {monthComp && (
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1">📅 vs Last Month</p>
            <p className={`font-bold text-lg ${monthComp.diff > 0 ? "text-red-500" : "text-green-500"}`}>
              {monthComp.diff > 0 ? "+" : ""}{monthComp.pct}%
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {monthComp.current.month}: {formatINR(monthComp.current.expenses)}
            </p>
          </div>
        )}

        {cryptoTotal > 0 && (
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1">₿ Crypto Invested</p>
            <p className="font-bold text-lg text-amber-500">{formatINR(cryptoTotal)}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">BTC + ETH purchases</p>
          </div>
        )}

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:col-span-2 lg:col-span-3">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-3">📊 Top Spending Categories</p>
          <div className="flex flex-col gap-2">
            {cats.slice(0, 4).map((cat) => (
              <div key={cat.name} className="flex items-center gap-3">
                <span className="text-sm w-24 text-gray-700 dark:text-gray-300 truncate">{cat.name}</span>
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(cat.value / cats[0].value) * 100}%`, background: categoryColors[cat.name] || "#94a3b8" }} />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 w-20 text-right">{formatINR(cat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
