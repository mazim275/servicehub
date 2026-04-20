import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import LoginBg from "../assets/login-bg.png";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data.user, res.data.token);

      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };



  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT SIDE */}
      <div
        className="hidden md:flex flex-col justify-center items-center text-white p-10 relative"
        style={{
          backgroundImage: `url(${LoginBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold mb-4">ServiceHUB</h1>
          <p className="text-lg opacity-90 max-w-md mx-auto">
            Find trusted professionals for home services, repairs, cleaning,
            beauty, and more — all in one place.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col justify-center items-center bg-gray-900 px-6">

        {/* USER LOGIN FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 w-full max-w-md p-8 rounded-xl shadow-lg border border-gray-700 text-gray-100"
        >
          <h2 className="text-2xl font-bold mb-2">Welcome Back 👋</h2>
          <p className="text-gray-400 mb-6">
            Login to continue using ServiceHUB
          </p>

          {error && (
            <p className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
              {error}
            </p>
          )}

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-600 rounded-lg bg-gray-700 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-600 rounded-lg bg-gray-700 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Login
          </button>

          <p className="text-sm text-center text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-medium">
              Register as User
            </Link>
          </p>
        </form>

        {/* PROVIDER OPTION */}
        <div className="w-full max-w-md mt-6 bg-gray-800 border border-gray-700 rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-lg mb-1 text-gray-100">
            Become a Service Provider
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Offer your services, manage bookings, and grow your business.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate("/provider/login")}
              className="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded-lg"
            >
              Provider Login
            </button>

            <button
              type="button"
              onClick={() => navigate("/provider/register")}
              className="flex-1 bg-indigo-600 text-white py-2 rounded-lg"
            >
              Get Started
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
