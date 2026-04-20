import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const AdminLayout = () => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const menu = [
        { name: "Dashboard", path: "/admin/dashboard" },
        { name: "Users", path: "/admin/users" },
        { name: "Providers", path: "/admin/providers" },
        { name: "Services", path: "/admin/services" },
        { name: "Bookings", path: "/admin/bookings" },
        { name: "Earnings", path: "/admin/earnings" },
        { name: "Tickets", path: "/admin/support" },
        { name: "Profile", path: "/admin/profile" },
    ];

    return (
        <div className="flex min-h-screen bg-gray-900 text-gray-100 transition-colors duration-200">
            {/* SIDEBAR */}
            <aside className="w-64 bg-gray-800 border-r border-gray-700 p-6 flex flex-col fixed h-full transition-colors duration-200">
                <h2 className="text-xl font-bold text-blue-400 mb-8">
                    Admin Panel
                </h2>

                <nav className="flex-1 space-y-3">
                    {menu.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? "bg-gray-700 text-blue-400 font-semibold"
                                : "text-gray-300 hover:bg-gray-700 hover:text-white"
                                }`}
                        >
                            {item.name}
                        </button>
                    ))}
                </nav>

                <button
                    onClick={() => {
                        logout();
                        navigate("/login");
                    }}
                    className="mt-6 border border-gray-600 text-red-400 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                    Logout
                </button>
            </aside>

            {/* CONTENT */}
            <main className="flex-1 p-8 ml-64 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
