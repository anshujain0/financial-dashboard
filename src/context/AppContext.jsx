import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { transactions as seed } from "../data/mockData";

const Ctx = createContext();

export function AppProvider({ children }) {
  const [txns, setTxns]       = useState(() => JSON.parse(localStorage.getItem("fd_txns") || "null") ?? seed);
  const [role, setRole]       = useState(() => localStorage.getItem("fd_role") || "viewer");
  const [dark, setDark]       = useState(() => localStorage.getItem("fd_dark") === "true");
  const [filters, setFilters] = useState({ search: "", type: "all", category: "all", sortBy: "date", sortOrder: "desc" });

  useEffect(() => { localStorage.setItem("fd_txns", JSON.stringify(txns)); }, [txns]);
  useEffect(() => { localStorage.setItem("fd_role", role); }, [role]);
  useEffect(() => {
    localStorage.setItem("fd_dark", dark);
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const filtered = useMemo(() => txns
    .filter((t) => {
      const q = filters.search.toLowerCase();
      return (
        (t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) &&
        (filters.type === "all" || t.type === filters.type) &&
        (filters.category === "all" || t.category === filters.category)
      );
    })
    .sort((a, b) => {
      if (filters.sortBy === "date")   return filters.sortOrder === "desc" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
      if (filters.sortBy === "amount") return filters.sortOrder === "desc" ? b.amount - a.amount : a.amount - b.amount;
      return 0;
    }), [txns, filters]);

  const totalIncome   = useMemo(() => txns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0), [txns]);
  const totalExpenses = useMemo(() => txns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0), [txns]);

  const addTxn    = (t) => setTxns((prev) => [{ ...t, id: Date.now() }, ...prev]);
  const editTxn   = (id, u) => setTxns((prev) => prev.map((t) => (t.id === id ? { ...t, ...u } : t)));
  const deleteTxn = (id) => setTxns((prev) => prev.filter((t) => t.id !== id));

  return (
    <Ctx.Provider value={{ txns, filtered, filters, setFilters, role, setRole, dark, setDark, addTxn, editTxn, deleteTxn, totalIncome, totalExpenses, balance: totalIncome - totalExpenses }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);
