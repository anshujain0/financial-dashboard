import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatINR, formatDate, exportCSV, exportJSON } from "../utils/helpers";
import { categoryColors, transactions as seed } from "../data/mockData";
import TxModal from "./TxModal";

const CATS = ["all", ...[...new Set(seed.map((t) => t.category))].sort()];

const badge = (cat) => ({
  background: (categoryColors[cat] || "#94a3b8") + "22",
  color: categoryColors[cat] || "#6b7280",
  border: `1px solid ${(categoryColors[cat] || "#94a3b8")}44`,
});

export default function Transactions() {
  const { filtered, filters, setFilters, role, deleteTxn } = useApp();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const isAdmin = role === "admin";

  const upd = (k, v) => setFilters((p) => ({ ...p, [k]: v }));
  const reset = () => setFilters({ search: "", type: "all", category: "all", sortBy: "date", sortOrder: "desc" });

  const selCls = "text-sm border border-gray-200 dark:border-gray-600 rounded-lg px-2 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 outline-none focus:border-indigo-400";

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="font-bold text-gray-800 dark:text-gray-100">Transactions</h2>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => exportCSV(filtered)}  className="text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-1.5 text-gray-500 dark:text-gray-400 hover:border-indigo-400 hover:text-indigo-500 transition-colors">Export CSV</button>
          <button onClick={() => exportJSON(filtered)} className="text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-1.5 text-gray-500 dark:text-gray-400 hover:border-indigo-400 hover:text-indigo-500 transition-colors">Export JSON</button>
          {isAdmin && <button onClick={() => { setEditing(null); setModal(true); }} className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-3 py-1.5 font-semibold">+ Add</button>}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <input className="flex-1 min-w-[160px] text-sm border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 outline-none focus:border-indigo-400"
          placeholder="Search..." value={filters.search} onChange={(e) => upd("search", e.target.value)} />
        <select className={selCls} value={filters.type} onChange={(e) => upd("type", e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={selCls} value={filters.category} onChange={(e) => upd("category", e.target.value)}>
          {CATS.map((c) => <option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>)}
        </select>
        <select className={selCls} value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={(e) => { const [s, o] = e.target.value.split("-"); setFilters((p) => ({ ...p, sortBy: s, sortOrder: o })); }}>
          <option value="date-desc">Date ↓</option>
          <option value="date-asc">Date ↑</option>
          <option value="amount-desc">Amount ↓</option>
          <option value="amount-asc">Amount ↑</option>
        </select>
        <button onClick={reset} className="text-sm text-gray-400 hover:text-red-400 transition-colors px-2">Clear</button>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-500 text-sm">🔍 No transactions found. Try adjusting your filters.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                {["Date", "Description", "Category", "Type", "Amount", ...(isAdmin ? [""] : [])].map((h) => (
                  <th key={h} className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-3 text-xs text-gray-400 whitespace-nowrap">{formatDate(tx.date)}</td>
                  <td className="py-3 px-3 text-gray-700 dark:text-gray-300 max-w-[180px] truncate">{tx.description}</td>
                  <td className="py-3 px-3">
                    <span className="text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap" style={badge(tx.category)}>{tx.category}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-medium capitalize ${tx.type === "income" ? "text-green-500" : "text-red-400"}`}>
                      {tx.type === "income" ? "▲" : "▼"} {tx.type}
                    </span>
                  </td>
                  <td className={`py-3 px-3 font-bold whitespace-nowrap ${tx.type === "income" ? "text-green-500" : "text-red-400"}`}>
                    {tx.type === "income" ? "+" : "-"}{formatINR(tx.amount)}
                  </td>
                  {isAdmin && (
                    <td className="py-3 px-3">
                      <div className="flex gap-1">
                        <button onClick={() => { setEditing(tx); setModal(true); }} className="text-base hover:bg-gray-100 dark:hover:bg-gray-600 p-1 rounded" title="Edit">✏️</button>
                        <button onClick={() => window.confirm("Delete this transaction?") && deleteTxn(tx.id)} className="text-base hover:bg-gray-100 dark:hover:bg-gray-600 p-1 rounded" title="Delete">🗑️</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TxModal open={modal} onClose={() => setModal(false)} editing={editing} />
    </div>
  );
}
