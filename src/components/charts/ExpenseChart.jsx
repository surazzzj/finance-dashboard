import { LineChart, Line, XAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { useContext } from "react";
import AppContext from "../../context/AppContext";

export default function Charts() {
  const { transactions } = useContext(AppContext)

  // Line data
  const lineData = transactions.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  // Pie data
  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  );

  return (
   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

  {/* Line Chart */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border w-full">
    <h3 className="mb-4 font-medium">Balance Trend</h3>

    <div className="w-full overflow-hidden">
      <LineChart width={350} height={200} data={lineData}>
        <XAxis dataKey="date" />
        <Tooltip />
        <Line type="monotone" dataKey="amount" stroke="#6366f1" />
      </LineChart>
    </div>
  </div>

  {/* Pie Chart */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border flex flex-col items-center">
    <h3 className="mb-4 font-medium">Spending Breakdown</h3>

    <PieChart width={250} height={200}>
      <Pie data={categoryData} dataKey="value" outerRadius={80}>
        {categoryData.map((_, i) => (
          <Cell key={i} fill={["#6366f1","#22c55e","#f59e0b","#ef4444"][i % 4]} />
        ))}
      </Pie>
    </PieChart>
  </div>

</div>
  );
}