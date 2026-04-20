
import { useState, useEffect } from "react";
import API from "../../api/axios";

const ProviderBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await API.get("/booking/provider/me");
        setBookings(res.data.bookings);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await API.put(`/booking/${id}/status`, { status });
      if (res.status === 200) {
        // Update local state
        setBookings(prev =>
          prev.map(b => (b._id === id ? { ...b, status } : b))
        );
      }
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status");
    }
  };

  if (loading) return <div>Loading bookings...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-white">Manage Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-400">No booking requests found.</p>
      ) : (
        <div className="bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-700 transition-colors duration-200">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Date/Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {bookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">{booking.service?.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div>{booking.user?.name}</div>
                    <div className="text-xs text-gray-500">{booking.user?.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div>{new Date(booking.date).toLocaleDateString()}</div>
                    <div className="text-xs">{booking.timeSlot}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">${booking.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                                            ${booking.status === "pending" ? "bg-yellow-900 text-yellow-200" :
                        booking.status === "accepted" ? "bg-blue-900 text-blue-200" :
                          booking.status === "completed" ? "bg-green-900 text-green-200" :
                            "bg-red-900 text-red-200"}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {booking.status === "pending" && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusUpdate(booking._id, "accepted")}
                          className="text-green-400 hover:text-green-300 border border-green-400 px-3 py-1 rounded hover:bg-green-900/20"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(booking._id, "cancelled")}
                          className="text-red-400 hover:text-red-300 border border-red-400 px-3 py-1 rounded hover:bg-red-900/20"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                    {booking.status === "accepted" && (
                      <button
                        onClick={() => handleStatusUpdate(booking._id, "completed")}
                        className="text-white bg-green-700 hover:bg-green-600 px-3 py-1 rounded transition-colors"
                      >
                        Mark Completed
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProviderBookings;
