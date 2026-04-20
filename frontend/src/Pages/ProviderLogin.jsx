import { useState, useContext } from "react";
import API from "../api/axios";
import { ProviderAuthContext } from "../context/ProviderAuthContext";
import { useNavigate, Link } from "react-router-dom";
import ProviderBg from "../assets/provider-bg.png";

const ProviderLogin = () => {
  const { loginProvider } = useContext(ProviderAuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/provider/login", { email, password });

      // ✅ PROVIDER LOGIN GOES HERE
      loginProvider(res.data.provider, res.data.token);

      navigate("/provider/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Provider login failed");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div
        className="hidden md:flex flex-col justify-center items-center text-white p-10 relative"
        style={{
          backgroundImage: `url(${ProviderBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold mb-4">Provider Portal</h1>
          <p className="text-lg opacity-90 max-w-md mx-auto">
            Manage your services, bookings, and grow your business.
          </p>
        </div>
      </div>

      <div className="flex justify-center items-center bg-gray-900 px-6 transition-colors duration-200">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 w-full max-w-md p-8 rounded-xl shadow-lg transition-colors duration-200"
        >
          <h2 className="text-2xl font-bold mb-2 text-white">Provider Login</h2>

          {error && (
            <p className="bg-red-900/30 text-red-400 p-3 rounded mb-4 text-sm">
              {error}
            </p>
          )}

          <input
            type="email"
            placeholder="Business Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Login as Provider
          </button>

          <p className="text-sm text-center text-gray-400 mt-6">
            <Link to="/login" className="underline hover:text-indigo-400">
              Login as User
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ProviderLogin;
