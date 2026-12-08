import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import Favorites from "./components/Favorites";

function App() {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("Chicken");
  const [showFavorites, setShowFavorites] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API = "https://www.themealdb.com/api/json/v1/1";

  // Get Categories
  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await fetch(`${API}/categories.php`);
        const data = await response.json();

        setCategories(data.categories || []);
      } catch (error) {
        console.log(error);
      }
    };

    getCategories();
  }, []);

  // Get Meals By Category
  const getMeals = async (category) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API}/filter.php?c=${encodeURIComponent(category)}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await response.json();

      setMeals(data.meals || []);
    } catch (error) {
      setError("Something went wrong. Please try again.");
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  // Search Meals
  const searchMeals = async (query) => {
    try {
      setLoading(true);
      setError("");
      setSelectedCategory("");

      const response = await fetch(
        `${API}/search.php?s=${encodeURIComponent(query)}`,
      );

      if (!response.ok) {
        throw new Error("Failed to search recipes");
      }

      const data = await response.json();

      setMeals(data.meals || []);
    } catch (error) {
      setError("Something went wrong. Please try again.");
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  // Select Category
  const handleCategory = (category) => {
    setSelectedCategory(category);
    setShowFavorites(false);

    getMeals(category);
  };

  // Initial Fetch
  useEffect(() => {
    getMeals("Chicken");
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      <main className="max-w-7xl mx-auto px-5 py-10">
        {!showFavorites && (
          <>
            <div className="text-center mb-10">
              <h1 className="text-4xl font-bold text-gray-800 mb-3">
                Discover Delicious Recipes
              </h1>

              <p className="text-gray-500 mb-8">
                Find your favorite meals and learn how to cook them!
              </p>

              <SearchBar onSearch={searchMeals} />
            </div>

            <Categories
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={handleCategory}
            />
          </>
        )}

        {showFavorites ? (
          <Favorites />
        ) : (
          <section>
            <h2 className="text-2xl font-bold mb-6">
              {selectedCategory
                ? `${selectedCategory} Recipes`
                : "Search Results"}
            </h2>

            {loading ? (
              <p className="text-center py-10 text-orange-600">
                Loading recipes...
              </p>
            ) : error ? (
              <p className="text-center py-10 text-red-500">{error}</p>
            ) : (
              <RecipeList meals={meals} />
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
