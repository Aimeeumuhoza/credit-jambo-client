import { Calendar } from "lucide-react";
import { recentTransactions } from "../Data/dasboardData";

const RecentTransactions = () => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Deposit":
        return "text-green-600 bg-green-50";
      case "Withdrawal":
        return "text-red-600 bg-red-50";
      case "Loan Repayment":
        return "text-blue-600 bg-blue-50";
      case "Loan Disbursement":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg mt-6 shadow-md flex-1">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Recent Transactions</h2>
        <button className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-md hover:bg-gray-200 transition">
          <Calendar size={18} />
          <span className="text-sm">21 Oct - 27 Oct</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="p-3 text-gray-600 font-semibold text-sm">
                Customer Name
              </th>
              
              <th className="p-3 text-gray-600 font-semibold text-sm">
                Payment Type
              </th>
              <th className="p-3 text-gray-600 font-semibold text-sm">
                Amount
              </th>
              <th className="p-3 text-gray-600 font-semibold text-sm">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map((transaction:any) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="p-3 flex items-center space-x-3">
                  <div className=" w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {transaction.customerName.split(" ").map((n:any) => n[0]).join("")}
                  </div>
                  <span className="font-medium text-gray-800">
                    {transaction.customerName}
                  </span>
                </td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(
                      transaction.type
                    )}`}
                  >
                    {transaction.type}
                  </span>
                </td>
                <td className="p-3 font-semibold text-gray-800">
                  {transaction.amount}
                </td>
                <td className="p-3 text-gray-600 text-sm">
                  {transaction.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;