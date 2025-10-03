import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../store/store";
import { CartList } from "../components/CartList";
import { CartSummary } from "../components/CartSummary";

const CartPage = () => {
  const items = useSelector((state: RootState) => state.basket.items);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      {items.length === 0 ? (
        <div className="cart-empty d-flex flex-column align-items-start p-3">
          <p>Koszyk jest pusty.</p>
          <Link to="/" className="btn btn-secondary">
            Wróć do zakupów
          </Link>
        </div>
      ) : (
        <div className="container my-4">
          <CartList items={items} />
          <CartSummary total={total} />
        </div>
      )}
    </div>
  );
};

export default CartPage;