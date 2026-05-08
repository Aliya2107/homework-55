interface BurgerIngredient {
  name: string;
  count: number;
}

interface Props {
  ingredients: BurgerIngredient[];
}

const Burger = (props: Props) => {
  const burgerItems = props.ingredients.map((ingredient) => {
    const items = [];

    for (let i = 0; i < ingredient.count; i++) {
      items.push(
        <div
          key={`${ingredient.name}-${i}`}
          className={ingredient.name.toLowerCase()}
        />
      );
    }
    return items;
  });

  return (
    <div className="burger">
      <div className="bread-top">
        <div className="seeds1"></div>
        <div className="seeds2"></div>
      </div>
      {burgerItems}
      <div className="bread-bottom"></div>
    </div>
  );
};

export default Burger;
