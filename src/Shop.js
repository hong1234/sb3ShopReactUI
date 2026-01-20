import React, { useState, memo } from "react";
import { Outlet, Link } from "react-router-dom";

import SearchForm from "./SearchForm";
import ProductList from "./ProductList";

function Shop() {
  const [products, setProducts] = useState([]);

  console.log("shop rendering ..");
  return (
    <div>
      <div className="row">
        <div className="col-4 col-sm-4 col-md-2">
          <Link to={"new"}>
            <button type="submit" className="btn btn-primary">
              Add Product
            </button>
          </Link>
        </div>
        <div className="col-8 col-sm-8 col-md-4">
          <SearchForm setProducts={setProducts} />
        </div>
      </div>
      <div className="row">
        <div className="col-12 col-sm-12 col-md-6">
          <ProductList products={products} />
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Shop;
// export default memo(Shop);
