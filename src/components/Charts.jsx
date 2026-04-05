import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useApp } from "../context/AppContext";
import { getMonthlyData, getCategoryData, formatINR } from "../utils/helpers";
import { categoryColors } from "../data/mockData";

const TipBox = ({ children }) => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 text-sm shadow-md">{children}</div>
);

function MonthlyTip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return <TipBox><p className="font-semibold mb-1">{label}</p>{payload.map((p) => <p key={p.name} style={{ color: p.color }}>{p.name}: {formatINR(p.value)}</p>)}</TipBox>;
}

function SpendTip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return <TipBox><p style={{ color: payload[0].payload.fill }}>{payload[0].name}</p><p className="font-semibold">{formatINR(payload[0].value)}</p></TipBox>;
}

const cardCls = "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 shadow-sm";

export function MonthlyChart() {
  const { txns } = useApp();
  const data = getMonthlyData(txns);
  return (
    <div className={cardCls}>
      <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Monthly Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} />
          <YAxis tickFormatter={(v) => `₹${v / 1000}k`} tick={{ fontSize: 11, fill: "#9ca3af" }} />
          <Tooltip content={<MonthlyTip />} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="income"   name="Income"   fill="#22c55e" radius={[4,4,0,0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingChart() {
  const { txns } = useApp();
  const data = getCategoryData(txns);
  if (!data.length) return <div className={`${cardCls} flex items-center justify-center h-48 text-gray-400 text-sm`}>No expense data.</div>;

  return (
    <div className={cardCls}>
      <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={85} dataKey="value" nameKey="name"
            label={({ name, percent }) => percent > 0.06 ? `${name} ${(percent * 100).toFixed(0)}%` : ""}
            labelLine={false} fontSize={11}>
            {data.map((e) => <Cell key={e.name} fill={categoryColors[e.name] || "#94a3b8"} />)}
          </Pie>
          <Tooltip content={<SpendTip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
