function Categories({ categories, selectedCategory, onSelect }) {
  return (
    <div className="flex gap-3 flex-wrap justify-center my-8">
      {categories.map((category) => (
        <button
          key={category.idCategory}
          onClick={() => onSelect(category.strCategory)}
          className={`px-5 py-2 rounded-full font-medium transition ${
            selectedCategory === category.strCategory
              ? "bg-orange-500 text-white"
              : "bg-white text-gray-700 hover:bg-orange-100"
          }`}
        >
          {category.strCategory}
        </button>
      ))}
    </div>
  );
}

export default Categories;
