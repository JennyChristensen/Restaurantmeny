import "./Dish.css";

function Dish({ dish }) {
  return (
    <div className="card">
      <h2>{dish.tittel}</h2>
      <p className="price">{dish.pris}</p>
      <p className="ingredients">{dish.ingredienser}</p>
      <span className="category">{dish.kategori}</span>
    </div>
  );
}

export default Dish;
