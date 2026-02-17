import { meny } from "./data/meny";
import Meny from "./components/Meny";
import './App.css'

function App() {
  return (
    <div className="container">
      <h1>Restaurantmeny</h1>
      <Meny dishes={meny} />
    </div>
  );
}

export default App;