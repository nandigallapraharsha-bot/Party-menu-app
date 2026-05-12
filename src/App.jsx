import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IngredientDetail from "./pages/IngredientDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ingredient/:id" element={<IngredientDetail />} />
    </Routes>
  );
}

export default App;