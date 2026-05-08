import { useState } from "react";
import IngredientItem from "./IngredientItem";
import "./App.css";

import beefImage from "./assets/beef.jpg";
import cheeseImage from "./assets/cheese.jpg";
import saladImage from "./assets/salad.jpg";
import baconImage from "./assets/bacon.jpg";

interface Ingredient {
  name: string;
  price: number;
  image: string;
}

interface BurgerIngredient {
  name: string;
  count: number;
}

const Ingredients: Ingredient[] = [
  { name: "Beef", price: 80, image: beefImage },
  { name: "Cheese", price: 50, image: cheeseImage },
  { name: "Salad", price: 10, image: saladImage },
  { name: "Bacon", price: 60, image: baconImage },
];

const App = () => {
  const [burgerIngredients, setBurgerIngredients] = useState<BurgerIngredient[]>([
    { name: "Beef", count: 0 },
    { name: "Cheese", count: 0 },
    { name: "Salad", count: 0 },
    { name: "Bacon", count: 0 },
  ]);

  return (
    <div className="app">
      <div className="ingredients-block">
        <h2>Ingredients</h2>
        {Ingredients.map((ingredient) => {
          const burgerIngredient = burgerIngredients.find(
            (item) => item.name === ingredient.name
          );

          return (
            <IngredientItem
              key={ingredient.name}
              name={ingredient.name}
              price={ingredient.price}
              image={ingredient.image}
              count={burgerIngredient ? burgerIngredient.count : 0}
            />
          );
        })}
      </div>

      <div className="burger-block">
        <h2>Burger</h2>
      </div>
    </div>
  );
};

export default App;
