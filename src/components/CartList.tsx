import { CartItem } from "./CartItem";
import type { BasketItem } from "../store/basketSlice";

interface PropsCartList {
  items: BasketItem[];
}

export const CartList = ({ items }: PropsCartList) => {
  return (
    <div className="cart-items-list row g-3">
      {items.map((item) => (
        <div key={item.id} className="col-12 col-md-4">
          <CartItem item={item} />
        </div>
      ))}
    </div>
  );
};
