import { useState } from "react";
import API from "../api/axios";

export default function BookingModal({ service, onClose }) {
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [address, setAddress] = useState("");
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("DEBUG: Booking Service:", service.title);
        console.log("DEBUG: Creator:", service.createdby);
        console.log("DEBUG: Creator Role:", service.createdby?.role);

        setLoading(true);
        setError("");

        try {
            await API.post("/booking", {
                serviceId: service._id,
                // Only link provider if they are NOT an admin (i.e. if it's a specific provider service)
                providerId: service.createdby.role === "admin" ? null : service.createdby._id,
                date,
                timeSlot,
                address,
                notes,
                amount: service.basePrice,
            });
            setSuccess(true);
            setTimeout(onClose, 2000);
        } catch (err) {
            setError(err.response?.data?.message || "Booking failed");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
                <div className="bg-gray-800 p-8 rounded-lg shadow-xl text-center border border-gray-700">
                    <h2 className="text-2xl font-bold text-green-400 mb-2">
                        Booking Request Sent!
                    </h2>
                    <p className="text-gray-300">The provider will review your request.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md relative border border-gray-700 text-gray-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                    ✕
                </button>
                <h2 className="text-xl font-bold mb-4">Book {service.title}</h2>

                {error && (
                    <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Date
                        </label>
                        <input
                            type="date"
                            required
                            className="w-full border border-gray-600 rounded p-2 mt-1 bg-gray-700 text-white focus:outline-none focus:border-blue-500"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Time Slot
                        </label>
                        <select
                            required
                            className="w-full border border-gray-600 rounded p-2 mt-1 bg-gray-700 text-white focus:outline-none focus:border-blue-500"
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                        >
                            <option value="">Select a time</option>
                            <option value="Checking">Checking (9 AM - 12 PM)</option>
                            <option value="Morning">Morning (8 AM - 12 PM)</option>
                            <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                            <option value="Evening">Evening (4 PM - 8 PM)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Address
                        </label>
                        <textarea
                            required
                            className="w-full border border-gray-600 rounded p-2 mt-1 bg-gray-700 text-white focus:outline-none focus:border-blue-500"
                            rows="2"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Notes
                        </label>
                        <textarea
                            className="w-full border border-gray-600 rounded p-2 mt-1 bg-gray-700 text-white focus:outline-none focus:border-blue-500"
                            rows="2"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <span className="font-bold text-lg">
                            Total: ${service.basePrice}
                        </span>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
