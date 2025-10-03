import { useDispatch } from "react-redux";
import { removeFromBasket, type BasketItem } from "../store/basketSlice";

interface PropsCartItem {
  item: BasketItem;
}

export const CartItem = ({ item }: PropsCartItem) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeFromBasket(item.id));
  }

  return (
    <div className="cart-item card">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-image card-img-top"
      />
      <div className="cart-item-details card-body">
        <p className="cart-item-name card-title">{item.name}</p>
        <p className="cart-item-price card-text">
          {item.quantity} x {item.price.toFixed(2)}zł
        </p>
        <div className="cart-item-actions">
          <button onClick={handleRemove} className="btn btn-danger mt-auto">Usuń z koszyka</button>
        </div>
      </div>
    </div>
  );
};
