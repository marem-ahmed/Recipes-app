import RecipeCard from "./RecipeCard";

function RecipeList({ meals }) {
  if (!meals || meals.length === 0) {
    return <p className="text-center text-gray-500 py-10">No recipes found!</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}

export default RecipeList;
