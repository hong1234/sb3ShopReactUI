import React, { useState, memo } from "react";
import { sortBy } from "lodash";
import { Link } from "react-router-dom";

const SORTS = {
  NONE: (list) => list,
  ID: (list) => sortBy(list, ["id"]),
  TITLE: (list) => sortBy(list, ["title"]),
  // AUTHOR: list => sortBy(list, ['author']),
  // COMMENT: list => sortBy(list, ['num_comments']).reverse(),
  // POINT: list => sortBy(list, ['points']).reverse(),
};

const ProductList = ({ products }) => {
  const [sort, setSort] = useState({
    sortKey: "NONE",
    isReverse: false,
  });

  const handleSort = (sortKey) => {
    const isReverse = sort.sortKey === sortKey && !sort.isReverse;
    setSort({ sortKey, isReverse });
  };

  const sortFunction = SORTS[sort.sortKey];

  if (!products.length) {
    return null;
  }

  const sortedList = sort.isReverse
    ? sortFunction(products).reverse()
    : sortFunction(products);

  const linkList = sortedList.map((product) => {
    return (
      <li key={product.id} className="list-group-item">
        <Link to={`${product.id}`}>{product.title}</Link>
      </li>
    );
  });

  console.log("product-list rendering ..");
  return (
    <div>
      <div className="d-block p-2 bg-secondary text-white">
        <span>
          <b>Search Results</b>
        </span>
      </div>
      <div>
        <span>
          <button
            type="button"
            onClick={() => handleSort("ID")}
            className="btn btn-light"
          >
            sort by ID
          </button>
        </span>
        <span>
          <button
            type="button"
            onClick={() => handleSort("TITLE")}
            className="btn btn-light"
          >
            sort by Title
          </button>
        </span>
      </div>
      <div>
        <ul className="list-group">{linkList}</ul>
      </div>
      <p>Please select a product.</p>
    </div>
  );
};

export default ProductList;
// export default memo(ProductList);
