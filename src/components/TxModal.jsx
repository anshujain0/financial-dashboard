import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { transactions as seed } from "../data/mockData";

const CATS = [...new Set(seed.map((t) => t.category))].sort();
const empty = { description: "", amount: "", type: "expense", category: "Food", date: new Date().toISOString().split("T")[0] };

export default function TxModal({ open, onClose, editing }) {
  const { addTxn, editTxn } = useApp();
  const [form, setForm] = useState(empty);
  const [err, setErr]   = useState("");

  useEffect(() => { setForm(editing ? { ...editing, amount: String(editing.amount) } : empty); setErr(""); }, [editing, open]);

  if (!open) return null;

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = () => {
    if (!form.description.trim()) return setErr("Description is required.");
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) return setErr("Enter a valid amount.");
    if (!form.date) return setErr("Date is required.");
    const tx = { ...form, amount: +form.amount };
    editing ? editTxn(editing.id, tx) : addTxn(tx);
    onClose();
  };

  const inputCls = "w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 outline-none focus:border-indigo-400";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-md shadow-xl animate-[slideUp_0.2s_ease]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-bold text-gray-800 dark:text-gray-100">{editing ? "Edit Transaction" : "Add Transaction"}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-lg">✕</button>
        </div>
        <div className="p-5 flex flex-col gap-3">
          {err && <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">{err}</p>}
          {[["Description", "text", "description", "e.g. Zomato - Dinner"],
            ["Amount (₹)",  "number", "amount", "e.g. 500"],
            ["Date",        "date",   "date",   ""]].map(([label, type, key, ph]) => (
            <div key={key}>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">{label}</label>
              <input type={type} className={inputCls} value={form[key]} placeholder={ph} onChange={(e) => set(key, e.target.value)} />
            </div>
          ))}
          {[["Type", "type", ["income", "expense"]], ["Category", "category", CATS]].map(([label, key, opts]) => (
            <div key={key}>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">{label}</label>
              <select className={inputCls} value={form[key]} onChange={(e) => set(key, e.target.value)}>
                {opts.map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-end px-5 py-4 border-t border-gray-100 dark:border-gray-700">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
          <button onClick={submit} className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold">{editing ? "Save" : "Add"}</button>
        </div>
      </div>
    </div>
  );
}
