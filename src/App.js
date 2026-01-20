import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./Layout";
import Home from "./Home";
import Cart from "./Cart";
import Shop from "./Shop";
import Order from "./Order";
import ProductForm from "./ProductForm";
import ProductDetail from "./ProductDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "/products",
        element: <Shop />,
        children: [
          { path: "/products/:productId", element: <ProductDetail /> },
          { path: "/products/new", element: <ProductForm /> },
        ],
      },
      {
        path: "/carts/:customerId",
        element: <Cart />,
      },
      {
        path: "/carts/:customerId/checkout",
        element: <Order />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
