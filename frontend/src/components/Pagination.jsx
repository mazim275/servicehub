export default function Pagination() {
  return (
    <div className="flex justify-center gap-2 mt-6">
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          className={`px-3 py-1 rounded ${
            n === 1 ? "bg-blue-600 text-white" : "border"
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
