import { useNavigate } from "react-router-dom";

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/services/${service._id}`)}
      className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
    >
      <img
        src={service.image}
        alt={service.title}
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <span className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded">
          {service.category}
        </span>

        <h3 className="font-semibold mt-2 text-white">{service.title}</h3>
        <p className="text-sm text-gray-400">
          {service.createdby?.name || "Unknown Provider"}
        </p>

        <div className="flex justify-between items-center mt-3">
          <span className="font-bold text-blue-400">${service.basePrice}</span>
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
