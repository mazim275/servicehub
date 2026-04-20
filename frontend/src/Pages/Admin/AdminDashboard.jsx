
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalUsers: 0, totalProviders: 0, totalBookings: 0, totalServices: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("servicehubToken");
                const headers = {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                };

                const statsRes = await fetch("http://localhost:5000/api/admin/stats", { headers });
                const statsData = await statsRes.json();
                setStats(statsData);

                setLoading(false);
            } catch (error) {
                console.error("Error fetching admin data:", error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);



    if (loading) return <div className="p-8 text-center">Loading Admin Dashboard...</div>;

    return (
        <div className="min-h-screen bg-gray-900 p-8 text-gray-100 transition-colors duration-200">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-blue-500 transition-colors duration-200">
                        <h3 className="text-gray-400 text-sm font-semibold">Total Users</h3>
                        <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-green-500 transition-colors duration-200">
                        <h3 className="text-gray-400 text-sm font-semibold">Total Providers</h3>
                        <p className="text-2xl font-bold text-white">{stats.totalProviders}</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-purple-500 transition-colors duration-200">
                        <h3 className="text-gray-400 text-sm font-semibold">Total Bookings</h3>
                        <p className="text-2xl font-bold text-white">{stats.totalBookings}</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-orange-500 transition-colors duration-200">
                        <h3 className="text-gray-400 text-sm font-semibold">Total Services</h3>
                        <p className="text-2xl font-bold text-white">{stats.totalServices}</p>
                    </div>
                </div>

                <div className="bg-gray-800 p-8 rounded-lg shadow-sm border border-gray-700 transition-colors duration-200">
                    <h2 className="text-xl font-bold text-white mb-4">Welcome Admin!</h2>
                    <p className="text-gray-300">
                        Use the sidebar to navigate through the admin panel.
                        You can manage services, view bookings, and check earnings reports.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
