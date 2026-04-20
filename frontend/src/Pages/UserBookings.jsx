import { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const UserBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await API.get("/booking/me");
                console.log("UserBookings", res.data.bookings);
                setBookings(res.data.bookings);
            } catch (error) {
                console.error("Failed to fetch bookings", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const showContact = (provider) => {
        if (!provider) {
            alert("Provider details not available.");
            return;
        }
        alert(`Provider Contact:\nName: ${provider.name}\nEmail: ${provider.email}`);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-grow max-w-6xl mx-auto px-6 py-10 w-full">
                <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

                {loading ? (
                    <p>Loading...</p>
                ) : bookings.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-lg">
                        <p className="text-gray-500 text-lg">You haven't booked any services yet.</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {bookings.map((booking) => (
                            <div key={booking._id} className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-white">{booking.service?.title || "Unknown Service"}</h2>
                                    <p className="text-sm text-gray-400 mb-2">
                                        Date: {new Date(booking.date).toLocaleDateString()} at {booking.timeSlot}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full
                                            ${booking.status === "pending" ? "bg-yellow-900/50 text-yellow-300" :
                                                booking.status === "accepted" ? "bg-green-900/50 text-green-300" :
                                                    booking.status === "completed" ? "bg-blue-900/50 text-blue-300" :
                                                        "bg-red-900/50 text-red-300"}`}>
                                            {booking.status.toUpperCase()}
                                        </span>
                                        <span className="text-sm font-medium text-gray-300">${booking.amount}</span>
                                    </div>
                                    <p className="text-sm text-gray-400 mt-2 max-w-xl">
                                        {booking.notes && `Notes: ${booking.notes}`}
                                    </p>
                                </div>

                                <div className="mt-4 md:mt-0 flex flex-col items-end gap-2">
                                    {booking.status === "accepted" || booking.status === "completed" ? (
                                        <button
                                            onClick={() => showContact(booking.provider)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                                        >
                                            Contact Provider
                                        </button>
                                    ) : (
                                        <button disabled className="bg-gray-700 text-gray-500 px-4 py-2 rounded cursor-not-allowed">
                                            Contact Provider
                                        </button>
                                    )}
                                    {booking.status === "pending" && (
                                        <p className="text-xs text-gray-400">Wait for acceptance</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default UserBookings;
