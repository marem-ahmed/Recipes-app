import { useState } from "react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (search.trim()) {
      onSearch(search.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl mx-auto gap-2">
      <input
        type="text"
        placeholder="Search for a recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
      />

      <button
        type="submit"
        className="bg-orange-500 text-white px-6 rounded-lg hover:bg-orange-600"
      >
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>
  );
}

export default SearchBar;
