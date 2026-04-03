import SummaryCards from "../components/cards/SummaryCards";
import Charts from "../components/charts/ExpenseChart";
import Insights from "../components/insights/Insights";
import Transactions from "../components/transactions/TransactionTable";
import RoleSwitcher from "../components/ui/RoleSwitcher";

export default function Dashboard() {
  return (
    <div className="bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r p-6">
        <h2 className="text-xl font-semibold mb-10">💰 FinTrack</h2>

        <nav className="space-y-3 text-sm">
          <p className="text-indigo-600 font-medium">Dashboard</p>
          <p className="text-gray-500">Transactions</p>
          <p className="text-gray-500">Insights</p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 w-full overflow-x-hidden">

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8">

          {/* Topbar */}
          <div className="flex justify-between items-center">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Dashboard
            </h1>
            <RoleSwitcher />
          </div>

          {/* Cards */}
          <SummaryCards />

          {/* Charts */}
          <Charts />

          {/* Insights */}
          <Insights />

          {/* Transactions */}
          <Transactions />

        </div>

      </main>
    </div>
  );
}   