import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

function Navbar({ showFavorites, setShowFavorites }) {
  const { favorites } = useContext(RecipeContext);

  return (
    <nav className="bg-white shadow-md px-6 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-orange-600">
        <i className="fa-solid fa-utensils mr-2"></i>
        RecipeHub
      </h1>

      <button
        onClick={() => setShowFavorites(!showFavorites)}
        className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600"
      >
        <i className="fa-solid fa-heart mr-2"></i>
        Favorites ({favorites.length})
      </button>
    </nav>
  );
}

export default Navbar;
