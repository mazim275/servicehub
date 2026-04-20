import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-grow max-w-5xl mx-auto px-6 py-10 w-full">
        <div className="bg-gray-800 border border-gray-700 shadow rounded-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="flex flex-col items-center border-r border-gray-700 md:border-r-0">
            <img
              src={`https://ui-avatars.com/api/?name=${user.name}&size=128`}
              alt="avatar"
              className="w-32 h-32 rounded-full border border-gray-600 mb-4"
            />
            <h2 className="text-xl font-semibold text-white">{user.name}</h2>
            <p className="text-gray-400 text-sm">{user.email}</p>

            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="mt-6 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* RIGHT */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Account Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400">Full Name</label>
                <div className="border border-gray-600 bg-gray-700/50 p-3 rounded">{user.name}</div>
              </div>

              <div>
                <label className="text-sm text-gray-400">Email</label>
                <div className="border border-gray-600 bg-gray-700/50 p-3 rounded">{user.email}</div>
              </div>

              <div>
                <label className="text-sm text-gray-400">Role</label>
                <div className="border border-gray-600 bg-gray-700/50 p-3 rounded capitalize">
                  {user.role || "user"}
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-400">Account Status</label>
                <div className="border border-gray-600 bg-gray-700/50 p-3 rounded text-green-400">
                  Active
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mt-8 mb-4">
              Quick Actions
            </h3>

            <div className="flex gap-4">
              <button className="border border-gray-600 px-4 py-2 rounded hover:bg-gray-700 transition">
                Edit Profile
              </button>
              <button
                onClick={() => navigate("/my-bookings")}
                className="border border-gray-600 px-4 py-2 rounded hover:bg-gray-700 transition"
              >
                My Bookings
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
