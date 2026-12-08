import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import RecipeList from "./RecipeList";

function Favorites() {
  const { favorites } = useContext(RecipeContext);

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        <i className="fa-solid fa-heart text-red-500 mr-2"></i>
        My Favorite Recipes
      </h2>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          You haven't added any favorites yet!
        </p>
      ) : (
        <RecipeList meals={favorites} />
      )}
    </section>
  );
}

export default Favorites;
