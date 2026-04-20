import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BookingModal from "../components/BookingModal";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../context/AuthContext";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [acceptedBooking, setAcceptedBooking] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Service
        const serviceRes = await API.get(`/services/${id}`);
        setService(serviceRes.data.service);

        // Fetch Bookings if user is logged in
        if (user) {
          try {
            const bookingRes = await API.get("/booking/me");
            const bookings = bookingRes.data.bookings;
            // Find accepted booking for this service
            const matching = bookings.find(
              (b) => b.service._id === id && (b.status === "accepted" || b.status === "completed")
            );
            if (matching) {
              setAcceptedBooking(matching);
            }
          } catch (err) {
            console.error("Failed to fetch user bookings", err);
          }
        }

      } catch (err) {
        setError("Failed to load service details");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (error || !service) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-semibold">Service not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow max-w-6xl mx-auto px-6 py-8 w-full">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-blue-600 mb-4"
        >
          ← Back to services
        </button>

        <div className="grid grid-cols-3 gap-8">
          {/* LEFT */}
          <div className="col-span-2">
            {service.image && (
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-80 object-cover rounded-lg"
              />
            )}

            <h1 className="text-2xl font-bold mt-6">{service.title}</h1>
            <p className="text-gray-500 mt-1">
              Provided by{" "}
              <span className="font-medium">
                {service.createdby?.name || "Unknown Provider"}
              </span>
            </p>

            <div className="mt-4">
              <span className="bg-orange-900/50 text-orange-300 px-3 py-1 text-sm rounded">
                {service.category}
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Service Description</h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description || "No description available."}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">What’s Included</h3>
              <ul className="list-disc list-inside text-gray-400 space-y-1">
                <li>Professional inspection</li>
                <li>Tools & materials</li>
                <li>Post-service clean-up</li>
                <li>Service warranty</li>
              </ul>
            </div>
          </div>

          {/* RIGHT */}
          <div className="border border-gray-700 rounded-lg p-6 h-fit bg-gray-800 text-gray-100">
            <h3 className="text-lg font-semibold">Book This Service</h3>

            <div className="flex justify-between mt-4">
              <span className="text-gray-400">Price</span>
              <span className="text-xl font-bold text-blue-600">
                ${service.basePrice}
              </span>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-blue-600 text-white py-3 rounded mt-6 hover:bg-blue-700"
            >
              Book Now
            </button>

            <button
              onClick={() => {
                if (acceptedBooking && acceptedBooking.provider) {
                  alert(`Provider Contact:\nName: ${acceptedBooking.provider.name}\nEmail: ${acceptedBooking.provider.email}`);
                } else {
                  alert("You need to book this service and have it accepted by a provider first.");
                }
              }}
              className="w-full border border-gray-600 py-3 rounded mt-3 hover:bg-gray-700 transition"
            >
              Contact Provider
            </button>
          </div>
        </div>

        {isModalOpen && (
          <BookingModal service={service} onClose={() => setIsModalOpen(false)} />
        )}
      </div>
      <Footer />
    </div>
  );
}
