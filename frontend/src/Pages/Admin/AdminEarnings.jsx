import { useState, useEffect } from "react";
import API from "../../api/axios";
import { DollarSign, TrendingUp, Wallet, CheckCircle, Clock } from "lucide-react";

const AdminEarnings = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    // In a real app, this would likely fetch dedicated financial reports
    // re-using stats endpoint for now as it probably contains total bookings
    // Or we could calculate from bookings locally if needed, but let's just 
    // show a placeholder or basic stats for now since backend doesn't have a specific earnings endpoint yet
    // except for provider earnings.
    // Actually, I'll calculate total platform revenue from bookings for now.

    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await API.get("/admin/bookings");
            setBookings(res.data);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading Earnings...</div>;

    const totalRevenue = bookings.reduce((sum, b) => sum + (b.amount || 0), 0);
    const completedBookings = bookings.filter(b => b.status === "completed");
    const completedRevenue = completedBookings.reduce((sum, b) => sum + (b.amount || 0), 0);
    const pendingRevenue = totalRevenue - completedRevenue;

    // Recent transactions - sorted by date (newest first)
    const recentTransactions = [...bookings]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Financial Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Volume */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-700 relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp size={64} className="text-blue-400" />
                    </div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-500/20 rounded-xl">
                            <DollarSign className="text-blue-400" size={24} />
                        </div>
                        <span className="text-xs font-medium text-blue-300 bg-blue-500/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            Total Volume
                        </span>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-1">${totalRevenue.toLocaleString()}</h3>
                        <p className="text-sm text-gray-400">Lifetime booking value</p>
                    </div>
                </div>

                {/* Realized Revenue */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-700 relative overflow-hidden group hover:border-green-500/50 transition-all duration-300">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Wallet size={64} className="text-green-400" />
                    </div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-500/20 rounded-xl">
                            <CheckCircle className="text-green-400" size={24} />
                        </div>
                        <span className="text-xs font-medium text-green-300 bg-green-500/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            Realized
                        </span>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-1">${completedRevenue.toLocaleString()}</h3>
                        <p className="text-sm text-gray-400">From {completedBookings.length} completed jobs</p>
                    </div>
                </div>

                {/* Pending Revenue */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-700 relative overflow-hidden group hover:border-purple-500/50 transition-all duration-300">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Clock size={64} className="text-purple-400" />
                    </div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-500/20 rounded-xl">
                            <Clock className="text-purple-400" size={24} />
                        </div>
                        <span className="text-xs font-medium text-purple-300 bg-purple-500/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            Pending
                        </span>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-1">${pendingRevenue.toLocaleString()}</h3>
                        <p className="text-sm text-gray-400">Future or active bookings</p>
                    </div>
                </div>
            </div>

            {/* Recent Transactions Table */}
            <div className="bg-gray-800 rounded-2xl shadow-sm border border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-700 flex justify-between items-center bg-gray-900/50">
                    <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Latest 5 Bookings</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700/50 text-gray-400 text-xs uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Service Info</th>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {recentTransactions.length > 0 ? (
                                recentTransactions.map((booking) => (
                                    <tr key={booking._id} className="hover:bg-gray-700/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-white group-hover:text-blue-400 transition-colors">
                                                {booking.service?.title || "Unknown Service"}
                                            </div>
                                            <div className="text-xs text-gray-500 font-mono mt-0.5">#{booking._id.slice(-6)}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-gray-300">{booking.user?.name || "Unknown"}</div>
                                            <div className="text-xs text-gray-500">{booking.user?.email}</div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300 text-sm">
                                            {new Date(booking.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 inline-flex text-xs leading-4 font-medium rounded-full border ${booking.status === "completed"
                                                ? "bg-green-900/30 text-green-400 border-green-900"
                                                : booking.status === "confirmed" || booking.status === "accepted"
                                                    ? "bg-blue-900/30 text-blue-400 border-blue-900"
                                                    : booking.status === "cancelled"
                                                        ? "bg-red-900/30 text-red-400 border-red-900"
                                                        : "bg-yellow-900/30 text-yellow-400 border-yellow-900"
                                                }`}>
                                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="font-bold text-white">${booking.amount}</span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500 italic">
                                        No recent transactions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminEarnings;
