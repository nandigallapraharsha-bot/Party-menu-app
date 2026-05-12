function CategoryTabs({
  categories,
  activeCategory,
  setActiveCategory,
  getCategoryCount,
}) {
  return (
    <div className="tabs">
      {categories.map((category) => (
        <button
          key={category}
          className={`tab ${activeCategory === category ? "active" : ""}`}
          onClick={() => setActiveCategory(category)}
        >
          {category} ({getCategoryCount(category)})
        </button>
      ))}
    </div>
  );
}
export default CategoryTabs;