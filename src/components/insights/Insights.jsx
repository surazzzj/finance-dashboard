import { useContext } from "react";
import AppContext from "../../context/AppContext";

export default function Insights() {
  const { transactions } = useContext(AppContext)

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm">
      <h3 className="font-medium mb-2">Insights</h3>
      <p className="text-gray-600">
        Total spending: ₹{totalExpense}
      </p>
    </div>
  );
}