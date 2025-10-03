import { useDispatch } from "react-redux";
import type { Product } from "../types/Product";
import { addToBasket } from "../store/basketSlice";

interface PropsProductItem {
  product: Product;
}

export const ProductItem = ({ product }: PropsProductItem) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToBasket(product));
  };

  return (
    <div className="card">
      <img src={product.image} className="card-img-top" alt={product.name} />
      <div className="card-body d-flex flex-column">
        <h2 className="card-title">{product.name}</h2>
        <p className="card-text">{product.price} zł</p>
        <button onClick={handleAdd} className="btn btn-primary mt-auto">
          Dodaj do koszyka
        </button>
      </div>
    </div>
  );
};
