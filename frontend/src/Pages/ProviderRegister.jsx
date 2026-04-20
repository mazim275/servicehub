import { useState, useContext, useEffect } from "react";
import API from "../api/axios";
import { ProviderAuthContext } from "../context/ProviderAuthContext";
import { useNavigate, Link } from "react-router-dom";
import ProviderBg from "../assets/provider-bg.png";

const ProviderRegister = () => {
  const { loginProvider } = useContext(ProviderAuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    serviceCategory: "",
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await API.get("/services/categories");
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/provider/register", form);
      console.log("REGISTER SUCCESS", res.data);
      loginProvider(res.data.provider, res.data.token);
      console.log("NAVIGATING TO DASHBOARD");
      navigate("/provider/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Provider registration failed");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT */}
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
          <h1 className="text-4xl font-bold mb-4">Become a Provider</h1>
          <p className="text-lg opacity-90 max-w-md mx-auto">
            Join ServiceHUB and start receiving customer bookings today.
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex justify-center items-center bg-gray-900 px-6 transition-colors duration-200">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 w-full max-w-md p-8 rounded-xl shadow-lg transition-colors duration-200"
        >
          <h2 className="text-2xl font-bold mb-6 text-white">Provider Registration</h2>

          {error && (
            <p className="bg-red-900/30 text-red-400 p-3 rounded mb-4 text-sm">
              {error}
            </p>
          )}

          <input
            type="text"
            name="name"
            placeholder="Business Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Business Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          />

          <select
            name="serviceCategory"
            value={form.serviceCategory}
            onChange={handleChange}
            className="w-full p-3 mb-4 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
            required
          >
            <option value="">Select Service Category</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Register as Provider
          </button>

          <p className="text-sm text-center text-gray-400 mt-6">
            Already a provider?{" "}
            <Link to="/provider/login" className="text-indigo-400 font-medium hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ProviderRegister;
