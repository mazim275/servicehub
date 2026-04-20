import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SidebarFilters from "../components/SidebarFilters";
import ServiceCard from "../components/ServiceCard";
import Pagination from "../components/Pagination";
import API from "../api/axios";
import bannerImage from "../assets/home_banner.png";

export default function Home() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await API.get("/services");
        setServices(data.services);
      } catch (err) {
        console.error("Failed to load services", err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto px-6 py-6 grid grid-cols-[260px_1fr] gap-6 w-full">
        <SidebarFilters />

        <div>
          {/* Banner */}

          {/* Banner */}
          <div
            className="rounded-xl text-white p-8 mb-6 flex justify-between items-center bg-cover bg-center relative overflow-hidden shadow-lg"
            style={{ backgroundImage: `url(${bannerImage})` }}
          >
            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-transparent"></div>

            <div className="relative z-10 max-w-md">
              <span className="bg-blue-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full mb-3 inline-block shadow-sm">
                Limited Time Offer
              </span>
              <h2 className="text-4xl font-extrabold mt-1 mb-2 leading-tight drop-shadow-md">
                Spring Cleaning 20% Off
              </h2>
              <p className="text-gray-100 text-lg mb-6 drop-shadow">
                Refresh your home this season with our top-rated professional cleaners.
              </p>
              <button className="bg-white text-blue-900 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-md">
                Book Now
              </button>
            </div>
          </div>

          {/* Services */}
          <h3 className="font-semibold mb-4">Find the perfect professional</h3>

          {loading ? (
            <div>Loading services...</div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {services.map((s) => (
                <ServiceCard key={s._id} service={s} />
              ))}
            </div>
          )}

          <Pagination />
        </div>
      </div>
      <Footer />
    </div>
  );
}

