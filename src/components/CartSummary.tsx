import { Link } from "react-router-dom";

interface PropsCartSummary {
  total: number;
}

export const CartSummary = ({ total }: PropsCartSummary) => {
  return (
    <div className="cart-summary text-center my-4">
      <div className="cart-summary-row total fw-bold mb-3">
        <span>Razem</span>
        <span> {total.toFixed(2)}zł</span>
      </div>
      <button className="btn btn-primary me-2">Przejdź do płatności</button>
      <Link to="/" className="btn btn-secondary">
        Kontynuuj zakupy
      </Link>
    </div>
  );
};
