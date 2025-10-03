import type { Product } from "../types/Product";
import { ProductItem } from "./ProductItem";

type PropsProductList = {
  products: Product[];
};

export const ProductList = ({ products }: PropsProductList) => {
  return (
    <div className="container my-4">
      <div className="row g-4">
        {products.map((product) => (
          <div key={product.id} className="col-12 col-md-4">
            <ProductItem product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};
