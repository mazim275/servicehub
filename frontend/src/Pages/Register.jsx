import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import LoginBg from "../assets/login-bg.png";

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT */}
      {/* LEFT */}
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
          <h1 className="text-4xl font-bold mb-4">Join ServiceHUB</h1>
          <p className="text-lg opacity-90 max-w-md mx-auto">
            Create an account and start booking trusted professionals instantly.
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col justify-center items-center bg-gray-50 px-6">

        {/* USER REGISTER FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2">Create Account 🚀</h2>
          <p className="text-gray-500 mb-6">
            Get started with ServiceHUB
          </p>

          {error && (
            <p className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
              {error}
            </p>
          )}

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Register as User
          </button>

          <p className="text-sm text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-green-600 font-medium">
              Login
            </Link>
          </p>
        </form>

        {/* PROVIDER OPTION */}
        <div className="w-full max-w-md mt-6 bg-white border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-1">
            Become a Service Provider
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Offer your services, manage bookings, and grow your business on ServiceHUB.
          </p>

          <button
            type="button"
            onClick={() => navigate("/provider/register")}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Register as Provider
          </button>
        </div>

      </div>
    </div>
  );
};

export default Register;
