export default function SidebarFilters() {
  return (
    <aside className="w-64 bg-gray-800 border border-gray-700 rounded-lg p-4 h-fit text-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">Filters</h3>
        <button className="text-sm text-blue-400 hover:text-blue-300">Clear all</button>
      </div>

      <div className="mb-6">
        <h4 className="font-medium mb-2">Categories</h4>
        {["Home Cleaning", "Plumbing", "Electrical", "Beauty & Spa", "Gardening"].map(
          (cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm mb-2">
              <input type="checkbox" />
              {cat}
            </label>
          )
        )}
      </div>

      <div className="mb-6">
        <h4 className="font-medium mb-2">Price Range</h4>
        <input type="range" className="w-full" />
        <div className="flex justify-between text-sm mt-1">
          <span>$10</span>
          <span>$200</span>
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-2">Rating</h4>
        {[5, 4, 3].map((r) => (
          <label key={r} className="flex items-center gap-2 text-sm mb-2">
            <input type="checkbox" />
            ⭐ {r}+ & up
          </label>
        ))}
      </div>
    </aside>
  );
}
