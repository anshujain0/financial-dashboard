import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { role, setRole, dark, setDark } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">💰</span>
          <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400 tracking-tight">FinTrack</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium hidden sm:block">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer outline-none focus:border-indigo-400"
            >
              <option value="viewer">👁 Viewer</option>
              <option value="admin">🛡 Admin</option>
            </select>
          </div>
          <div className="flex items-center gap-2"> 
            <span className="text-sm">{dark ? "🌙" : "☀️"}</span> {/* For Dark mode toggle condition */}
            <button
              onClick={() => setDark(!dark)}
              className={`toggle-track ${dark ? "on" : ""}`}
              title="Toggle dark mode"
              aria-label="Toggle dark mode"
            >
              <div className="toggle-thumb" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
