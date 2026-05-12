import { useMemo, useState } from "react";
import menuData from "../data/menuData.json";
import CategoryTabs from "../components/CategoryTabs";
import DishCard from "../components/DishCard";
import SearchBar from "../components/SearchBar";
import FilterToggle from "../components/FilterToggle";
import SummaryBar from "../components/SummaryBar";

const categories = ["Starter", "Main Course", "Dessert", "Sides"];

function Home() {
  const [activeCategory, setActiveCategory] = useState("Starter");
  const [search, setSearch] = useState("");
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);

  const filteredDishes = useMemo(() => {
    return menuData.filter((dish) => {
      const matchCategory = dish.category === activeCategory;

      const matchSearch = dish.name
        .toLowerCase()
        .includes(search.toLowerCase());

      let matchType = true;

      if (vegFilter && !nonVegFilter) {
        matchType = dish.type === "Veg";
      }

      if (!vegFilter && nonVegFilter) {
        matchType = dish.type === "Non-Veg";
      }

      return matchCategory && matchSearch && matchType;
    });
  }, [activeCategory, search, vegFilter, nonVegFilter]);

  const toggleDishSelection = (dishId) => {
    setSelectedDishes((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  };

  const getCategoryCount = (category) => {
    return menuData.filter(
      (dish) =>
        dish.category === category && selectedDishes.includes(dish.id)
    ).length;
  };

  return (
    <div className="container">
      <h1 className="title">Party Menu Selection</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <FilterToggle
        vegFilter={vegFilter}
        setVegFilter={setVegFilter}
        nonVegFilter={nonVegFilter}
        setNonVegFilter={setNonVegFilter}
      />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        getCategoryCount={getCategoryCount}
      />

      <div className="dish-grid">
        {filteredDishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            selected={selectedDishes.includes(dish.id)}
            toggleDishSelection={toggleDishSelection}
          />
        ))}
      </div>

      <SummaryBar total={selectedDishes.length} />
    </div>
  );
}

export default Home;