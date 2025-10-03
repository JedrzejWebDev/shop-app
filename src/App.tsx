import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { Navbar } from "./components/Navbar";
import { Suspense, lazy } from "react";

const CartPage = lazy(() => import("./pages/CartPage"));

function App() {
  return (
    <Router basename="/shop-app/">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/cart"
          element={
            <Suspense fallback={<div>Ładowanie koszyka...</div>}>
              <CartPage />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
