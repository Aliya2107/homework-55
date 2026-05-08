interface Props {
  name: string;
  price: number;
  image: string;
  count: number;
  onAdd: () => void;
  onDelete: () => void;
}

const IngredientItem = (props: Props) => {
  return (
    <div className="ingredient-item">
      <button className="ingredient-button" onClick={props.onAdd}>
        <img src={props.image} alt={props.name} />
      </button>
      <span className="ingredient-name">{props.name}</span>
      <span className="ingredient-count">x{props.count}</span>
      <button className="delete-button" onClick={props.onDelete}>🗑️</button>
    </div>
  );
};

export default IngredientItem;