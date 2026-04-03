import { useContext } from "react";
import AppContext from "../../context/AppContext";

export default function Transactions() {
  const { transactions, filter, setFilter } = useContext(AppContext)

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border w-full">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Transactions</h3>

        <input
          placeholder="Search..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm table-fixed">

          {/* Table Head */}
          <thead>
            <tr className="text-gray-500 border-b m-2">
              <th className="text-left py-3 px-2 w-1/4">Date</th>
              <th className="text-left py-3 px-2 w-1/4">Category</th>
              <th className="text-left py-3 px-2 w-1/4">Type</th>
              <th className="text-right py-3 px-2 w-1/4">Amount</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="py-3 px-2">{t.date}</td>

                <td className="py-3 px-2">{t.category}</td>

                <td className="py-3 px-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      t.type === "income"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                <td className="py-3 px-2 text-right font-medium">
                  ₹{t.amount}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}