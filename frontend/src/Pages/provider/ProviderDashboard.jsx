const ProviderDashboard = () => {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6 text-white">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Stat title="Total Services" value="4" />
        <Stat title="Active Bookings" value="6" />
        <Stat title="Total Earnings" value="₹18,200" />
      </div>
    </>
  );
};

export default ProviderDashboard;

const Stat = ({ title, value }) => (
  <div className="bg-gray-800 p-6 rounded-xl shadow border border-gray-700 transition-colors duration-200">
    <p className="text-sm text-gray-400">{title}</p>
    <h3 className="text-2xl font-bold mt-2 text-white">{value}</h3>
  </div>
);
