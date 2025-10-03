import { useNavigate } from "react-router-dom";
import { GiShoppingCart } from "react-icons/gi";
import React from "react";

export const CartIcon = React.memo(() => {
  const navigate = useNavigate();

  return (
    <nav className="navbar px-3">
      <div className="ms-auto">
        <GiShoppingCart
          size={36}
          role="button"
          onClick={() => navigate("/cart")}
        />
      </div>
    </nav>
  );
});
