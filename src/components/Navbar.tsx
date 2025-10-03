import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/themeSlice";
import { CartIcon } from "./CartIcon";
import type { RootState } from "../store/store";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export const Navbar = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.mode);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  return (
    <nav className="navbar bg-body-tertiary px-3 mb-4 d-flex justify-content-between">
      <button
        className="bg-transparent border-0 ms-3 theme-toggle-btn"
        onClick={() => dispatch(toggleTheme())}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      {location.pathname === "/" && <CartIcon />}
    </nav>
  );
};
