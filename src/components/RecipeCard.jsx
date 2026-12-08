import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

function RecipeCard({ meal }) {
  const { addToFavorites, removeFromFavorites, isFavorite } =
    useContext(RecipeContext);

  const favorite = isFavorite(meal.idMeal);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg mb-4">{meal.strMeal}</h3>

        <button
          onClick={() =>
            favorite ? removeFromFavorites(meal.idMeal) : addToFavorites(meal)
          }
          className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
        >
          <i
            className={`${favorite ? "fa-solid" : "fa-regular"} fa-heart mr-2`}
          ></i>

          {favorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
