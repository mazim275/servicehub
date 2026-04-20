import { useEffect, useState } from "react";
import API from "../../api/axios";
import { DollarSign, CheckCircle, Clock } from "lucide-react";

const ProviderEarnings = () => {
  const [stats, setStats] = useState({
    earnings: 0,
    completedBookings: 0,
    pendingBookings: 0,
    recentTransactions: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/provider/stats");
        setStats(res.data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading earnings...</div>;

  const cards = [
    {
      title: "Total Earnings",
      value: `$${stats.earnings.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-green-100 text-green-600",
      borderColor: "border-green-200",
    },
    {
      title: "Completed Jobs",
      value: stats.completedBookings,
      icon: CheckCircle,
      color: "bg-blue-100 text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      title: "Pending Jobs",
      value: stats.pendingBookings,
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
      borderColor: "border-orange-200",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Financial Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-700 flex items-center justify-between transition-transform hover:-translate-y-1`}
          >
            <div>
              <p className="text-sm font-medium text-gray-400 mb-1">{card.title}</p>
              <h2 className="text-3xl font-bold text-white">{card.value}</h2>
            </div>
            <div className={`p-4 rounded-full ${card.color} bg-opacity-20`}>
              <card.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-gray-800 rounded-2xl shadow-sm border border-gray-700 overflow-hidden transition-colors duration-200">
        <div className="p-6 border-b border-gray-700 bg-gray-700/30">
          <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
        </div>

        {stats.recentTransactions?.length === 0 ? (
          <div className="p-10 text-center text-gray-400">
            No recent transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-700 text-gray-300 text-sm uppercase">
                <tr>
                  <th className="px-6 py-4 font-medium">Service</th>
                  <th className="px-6 py-4 font-medium">Customer</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {stats.recentTransactions?.map((tx) => (
                  <tr key={tx._id} className="hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">
                        {tx.service?.title || "Unknown Service"}
                      </div>
                      <div className="text-xs text-gray-400">ID: {tx._id.slice(-6)}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">
                      {tx.user?.name || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-gray-300">
                      {new Date(tx.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-green-400">
                      +${tx.amount?.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-blue-900/20 p-4 rounded-xl border border-blue-900/50 flex items-start gap-3">
        <Clock className="w-5 h-5 text-blue-400 mt-0.5" />
        <div className="text-sm text-blue-200">
          <span className="font-semibold block mb-1">Payment Information</span>
          Earnings are automatically added to your balance immediately after a booking is marked as "Completed".
        </div>
      </div>
    </div>
  );
};

export default ProviderEarnings;
