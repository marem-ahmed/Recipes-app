import { createContext, useState, useEffect } from "react";

// Create Context
export const RecipeContext = createContext();

// Provider Component
function RecipeProvider({ children }) {
  // Get favorites from LocalStorage
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  // Save favorites in LocalStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add to Favorites
  const addToFavorites = (meal) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.idMeal === meal.idMeal);

      if (exists) return prev;

      return [...prev, meal];
    });
  };

  // Remove from Favorites
  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((meal) => meal.idMeal !== id));
  };

  // Check if meal is favorite
  const isFavorite = (id) => {
    return favorites.some((meal) => meal.idMeal === id);
  };

  return (
    <RecipeContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export default RecipeProvider;
