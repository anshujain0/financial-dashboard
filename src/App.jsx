import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import { MonthlyChart, SpendingChart } from "./components/Charts";
import InsightsPanel from "./components/InsightsPanel";
import Transactions from "./components/Transactions";
import "./index.css";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 tracking-tight">Financial Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track your income, expenses & insights</p>
        </div>
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <MonthlyChart />
          <SpendingChart />
        </div>
        <InsightsPanel />
        <Transactions />
      </main>
    </div>
  );
}

export default function App() {
  return <AppProvider><Dashboard /></AppProvider>;
}
