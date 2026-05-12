import { useParams, Link } from "react-router-dom";
import menuData from "../data/menuData.json";

function IngredientDetail() {
  const { id } = useParams();

  const dish = menuData.find(
    (item) => item.id === Number(id)
  );

  if (!dish) {
    return <h2>Dish not found</h2>;
  }

  return (
    <div className="ingredient-page">
      <Link to="/">← Back</Link>

      <img
        src={dish.image}
        alt={dish.name}
        className="detail-image"
      />

      <h1>{dish.name}</h1>

      <p>{dish.description}</p>

      <h2>Ingredients</h2>

      <ul>
        {dish.ingredients.map((ingredient, index) => (
          <li key={index}>
            {ingredient.name} - {ingredient.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IngredientDetail;