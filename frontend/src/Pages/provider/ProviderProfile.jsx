import { useContext, useState, useEffect } from "react";
import { ProviderAuthContext } from "../../context/ProviderAuthContext";
import API from "../../api/axios";

const ProviderProfile = () => {
  const { provider, loginProvider } = useContext(ProviderAuthContext);

  const [name, setName] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ populate form when provider loads
  useEffect(() => {
    if (provider) {
      setName(provider.name);
      setServiceCategory(provider.serviceCategory || "");
    }
  }, [provider]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage("");

      const res = await API.put("/provider/profile", {
        name,
        serviceCategory,
      });

      loginProvider(
        res.data.provider,
        localStorage.getItem("servicehubToken")
      );

      setMessage("Profile updated successfully ✅");
    } catch (err) {
      setMessage(err.response?.data?.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6 text-white">My Profile</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-gray-800 p-6 rounded-xl shadow space-y-5 transition-colors duration-200"
      >
        {/* NAME */}
        <div>
          <label className="text-sm font-medium text-gray-300">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 p-3 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
            required
          />
        </div>

        {/* EMAIL (READ ONLY) */}
        <div>
          <label className="text-sm font-medium text-gray-300">Email</label>
          <input
            type="email"
            value={provider.email}
            disabled
            className="w-full mt-1 p-3 border border-gray-600 rounded-lg bg-gray-900 cursor-not-allowed text-gray-400"
          />
        </div>

        {/* SERVICE CATEGORY */}
        <div>
          <label className="text-sm font-medium text-gray-300">Service Category</label>
          <select
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className="w-full mt-1 p-3 border border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
            required
          >
            <option value="">Select category</option>
            <option value="Electrical">Electrical</option>
            <option value="Plumbing">Plumbing</option>
            <option value="Cleaning">Cleaning</option>
            <option value="AC Repair">AC Repair</option>
            <option value="Carpentry">Carpentry</option>
          </select>
        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-sm text-green-400">{message}</p>
        )}

        {/* SAVE BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ProviderProfile;
