import Dish from "./Dish";
import "./Meny.css";

function Meny({ dishes }) {
  return (
    <div className="grid">
      {dishes.map((dish) => (
        <Dish key={dish.id} dish={dish} />
      ))}
    </div>
  );
}

export default Meny;
