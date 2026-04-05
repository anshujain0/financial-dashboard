export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export const getMonthlyData = (txns) => {
  const map = {};
  txns.forEach(({ date, type, amount }) => {
    const d = new Date(date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("en-IN", { month: "short", year: "numeric" });
    if (!map[key]) map[key] = { month: label, income: 0, expenses: 0 };
    type === "income" ? (map[key].income += amount) : (map[key].expenses += amount);
  });
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v);
};

export const getCategoryData = (txns) => {
  const map = {};
  txns.filter((t) => t.type === "expense").forEach(({ category, amount }) => {
    map[category] = (map[category] || 0) + amount;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
};

export const getInsights = (txns) => {
  const cats = getCategoryData(txns);
  const monthly = getMonthlyData(txns);
  const last2 = monthly.slice(-2);
  const monthComp = last2.length === 2 ? {
    current: last2[1], previous: last2[0],
    diff: last2[1].expenses - last2[0].expenses,
    pct: last2[0].expenses ? Math.round(((last2[1].expenses - last2[0].expenses) / last2[0].expenses) * 100) : 0,
  } : null;
  const cryptoTotal = txns.filter((t) => t.category === "Crypto").reduce((s, t) => s + t.amount, 0);
  return { topCat: cats[0] || null, monthComp, cryptoTotal, cats };
};

export const exportCSV = (txns) => {
  const rows = [["Date","Description","Amount","Type","Category"],
    ...txns.map((t) => [t.date, `"${t.description}"`, t.amount, t.type, t.category])];
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "transactions.csv" });
  a.click();
};

export const exportJSON = (txns) => {
  const blob = new Blob([JSON.stringify(txns, null, 2)], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "transactions.json" });
  a.click();
};
