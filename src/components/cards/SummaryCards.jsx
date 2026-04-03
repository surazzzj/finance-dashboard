import { useContext } from "react";
import AppContext from "../../context/AppContext";

export default function SummaryCards() {
    const { transactions } = useContext(AppContext);

    const income = transactions
        .filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0);

    const expenses = transactions
        .filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0);

    const balance = income - expenses;

    return (
        <div className="flex justify-around">
            <Card title="Total Balance" value={balance} type="balance" />
            <Card title="Income" value={income} type="income" />
            <Card title="Expenses" value={expenses} type="expense" />
        </div>
    );
}

const Card = ({ title, value, type }) => {
    const colorMap = {
        balance: "text-green-600",
        income: "text-blue-600",
        expense: "text-red-500",
    };

    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition">
            <p className="text-sm text-gray-500">{title}</p>

            <h2 className={`text-2xl font-semibold mt-2 ${colorMap[type]}`}>
                ₹{value.toLocaleString()}
            </h2>
        </div>
    );
};