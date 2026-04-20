import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext, useEffect } from "react";
import { ProviderAuthContext } from "../../context/ProviderAuthContext";
import socket from "../../socket";

const ProviderLayout = () => {
  const { provider, logoutProvider } = useContext(ProviderAuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (provider?._id) {
      socket.emit("join", provider._id);
    }
  }, [provider]);

  const menu = [
    { name: "Dashboard", path: "/provider/dashboard" },
    { name: "Help Center", path: "/provider/support" },
    { name: "Bookings", path: "/provider/bookings" },
    { name: "Earnings", path: "/provider/earnings" },
    { name: "Profile", path: "/provider/profile" },
  ];

  if (!provider) {
    return <p className="p-8 text-white">Loading provider...</p>;
  }

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100 transition-colors duration-200">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 p-6 flex flex-col transition-colors duration-200">
        <h2 className="text-xl font-bold text-blue-400 mb-8">
          Provider Panel
        </h2>

        <nav className="flex-1 space-y-3">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full text-left px-4 py-2 rounded transition-colors ${isActive
                  ? "bg-gray-700 text-blue-400 font-medium"
                  : "text-gray-300 hover:bg-gray-700"
                  }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => {
            logoutProvider();
            navigate("/provider/login");
          }}
          className="mt-6 border border-gray-600 px-4 py-2 rounded text-gray-300 hover:bg-gray-700 transition-colors"
        >
          Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default ProviderLayout;
