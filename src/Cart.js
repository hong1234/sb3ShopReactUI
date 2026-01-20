import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
import axios from "axios";

const cartUrl = "http://localhost:8000/api/v1/carts/";

const cartUrl2 =
  "http://localhost:8000/api/v1/carts/837ab141-399e-4c1f-9abc-bace40296bac/items";

export default function Cart() {
  const { customerId } = useParams();
  const [lastId, setLastId] = useState();
  // const [checkout, setCheckout] = useState(false);
  const [cart, setCart] = useState(); // null  default
  const navigate = useNavigate();

  const checkOut = () => {
    navigate("/carts/837ab141-399e-4c1f-9abc-bace40296bac/checkout");
  };

  const removeProduct = async (productId) => {
    const options = {
      headers: {
        // 'Content-Type': 'application/json'
        Accept: "application/json",
      },
      auth: {
        username: "admin",
        password: "admin",
      },
    };

    const newData = {
      modus: "remove",
      productId: productId,
    };

    const res = await axios
      .put(`${cartUrl2}`, newData, options)
      .then((res) => {
        // Handle the response
        // setCart(res.data.data); // php-api
        setCart(res.data); // java-api

        // if (res.data.items.length > 0) {
        //   setCheckout(true);
        // }
        // setShowReviewForm(false);
      })
      .catch((error) => {
        // Handle errors
        console.log(error);
      });

    return true;
  };

  const getCart = async () => {
    const options = {
      headers: {
        // 'Content-Type': 'application/json'
        Accept: "application/json",
      },
      auth: {
        username: "admin",
        password: "admin",
      },
    };

    try {
      const res = await axios.get(`${cartUrl}${customerId}`, options);
      // setCart(res.data.data); // php-api
      setCart(res.data); // java-api
      setLastId(customerId);
      //   setShowReviewForm(false);
    } catch (error) {
      // throw(error);
      console.log(error);
    }

    return true;
  };

  useEffect(() => {
    getCart();
  }, [customerId]);

  if (customerId !== lastId) {
    return null;
  }

  return (
    <div>
      <div className="card text-white bg-success mb-3">
        <div className="card-header">Cart</div>
        <div className="card-body">
          <h5 className="card-title">ID={cart.cartId}</h5>
          {/* <p className="card-text">Description: {cart.description}</p> */}
          <h5 className="card-text">Items:</h5>
          {cart.items.map((item) => (
            <p key={item.productId} className="">
              {item.title} - Price={item.unitPrice} - Qty={item.qty}
              <button
                type="button"
                // onClick={() => setShowReviewForm(!showReviewForm)}
                onClick={() => removeProduct(item.productId)}
                className="btn btn-secondary"
              >
                Remove
              </button>
            </p>
          ))}
          {cart.items.length > 0 ? (
            <button
              type="button"
              onClick={() => checkOut()}
              className="btn btn-secondary"
            >
              Checkout
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
