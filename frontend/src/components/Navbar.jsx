import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900">

      {/* LOGO */}
      {/* LOGO */}
      <h1
        className="text-xl font-bold text-blue-500 cursor-pointer"
        onClick={() => navigate("/")}
      >
        ServiceHUB
      </h1>

      {/* SEARCH */}
      <div className="flex items-center w-[40%] border border-gray-700 rounded-lg px-3 py-2 bg-gray-800">
        <input
          type="text"
          placeholder="Search for services"
          className="w-full outline-none px-2 text-sm bg-transparent text-gray-200 placeholder-gray-500"
        />
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-4 text-sm">

        <span
          className="cursor-pointer"
          onClick={() => navigate("/")}
        >
          Home
        </span>

        {/* NOT LOGGED IN */}
        {!user && (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        )}

        {/* LOGGED IN */}
        {user && (
          <>
            {/* PROVIDER DASHBOARD LINK */}
            {user.role === "provider" && (
              <button
                onClick={() => navigate("/provider/dashboard")}
                className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-800 transition"
              >
                Provider Dashboard
              </button>
            )}

            {/* ADMIN DASHBOARD LINK */}
            {user.role === "admin" && (
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-800 transition"
              >
                Admin Dashboard
              </button>
            )}


            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Logout
            </button>

            {/* PROFILE */}
            <img
              src={`https://ui-avatars.com/api/?name=${user.name}`}
              alt="profile"
              className="w-9 h-9 rounded-full cursor-pointer border border-gray-600"
              onClick={() => navigate("/profile")}
            />
          </>
        )}
      </div>
    </nav>
  );
}
