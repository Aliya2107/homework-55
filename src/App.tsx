import { useState } from "react";
import IngredientItem from "./IngredientItem";
import Burger from "./Burger";
import "./App.css";

import meatImage from "./assets/meat.jpg";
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

const INGREDIENTS: Ingredient[] = [
  { name: "Meat", price: 80, image: meatImage },
  { name: "Cheese", price: 50, image: cheeseImage },
  { name: "Salad", price: 10, image: saladImage },
  { name: "Bacon", price: 60, image: baconImage },
];

const App = () => {
  const [burgerIngredients, setBurgerIngredients] = useState<
    BurgerIngredient[]
  >([
    { name: "Meat", count: 0 },
    { name: "Cheese", count: 0 },
    { name: "Salad", count: 0 },
    { name: "Bacon", count: 0 },
  ]);

  const addIngredient = (name: string) => {
    const ingredientsCopy = [...burgerIngredients];
    const index = ingredientsCopy.findIndex((item) => item.name === name);
    const ingredientCopy = { ...ingredientsCopy[index] };

    ingredientCopy.count++;
    ingredientsCopy[index] = ingredientCopy;
    setBurgerIngredients(ingredientsCopy);
  };

  const deleteIngredient = (name: string) => {
    const ingredientsCopy = [...burgerIngredients];
    const index = ingredientsCopy.findIndex((item) => item.name === name);
    const ingredientCopy = { ...ingredientsCopy[index] };

    if (ingredientCopy.count > 0) {
      ingredientCopy.count--;
    }

    ingredientsCopy[index] = ingredientCopy;
    setBurgerIngredients(ingredientsCopy);
  };

  const totalPrice = burgerIngredients.reduce((sum, item) => {
    const ingredient = INGREDIENTS.find(
      (ingredient) => ingredient.name === item.name
    );

    return sum + (ingredient ? ingredient.price * item.count : 0);
  }, 30);

  return (
    <div className="app">
      <div className="ingredients-block">
        <h2>Ingredients</h2>
        {INGREDIENTS.map((ingredient) => {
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
              onAdd={() => addIngredient(ingredient.name)}
              onDelete={() => deleteIngredient(ingredient.name)}
            />
          );
        })}
      </div>

      <div className="burger-block">
        <h2>Burger</h2>
        <Burger ingredients={burgerIngredients} />
        <p className="price">Price: {totalPrice} сом</p>
      </div>
    </div>
  );
};

export default App;
