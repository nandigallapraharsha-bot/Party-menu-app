import { Link } from "react-router-dom";

function DishCard({ dish, selected, toggleDishSelection }) {
  return (
    <div className="dish-row">
      <div className="dish-left">
        <h2 className="dish-title">
          {dish.name}

          <span
            className={
              dish.type === "Veg"
                ? "veg-dot"
                : "nonveg-dot"
            }
          ></span>
        </h2>

        <p className="dish-description">
          {dish.description}
        </p>

        <Link
          to={`/ingredient/${dish.id}`}
          className="ingredient-link"
        >
          🫙 Ingredient
        </Link>
      </div>

      <div className="dish-right">
        <img src={dish.image} alt={dish.name} />

        <button
          className="add-btn"
          onClick={() => toggleDishSelection(dish.id)}
        >
          {selected ? "Remove" : "Add +"}
        </button>
      </div>
    </div>
  );
}

export default DishCard;