import React, { useState, useEffect } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import axios from "axios";
import ReviewForm from "./ReviewForm";

// const cartUrl =
//   "http://localhost:8000/api/v1/carts/837ab141-399e-4c1f-9abc-bace40296bac/checkout";

const cartUrl = "http://localhost:8000/api/v1/carts/";

const Order = () => {
  const { customerId } = useParams();
  const [lastId, setLastId] = useState();

  const [order, setOrder] = useState(); // null  default
  //   const [showReviewForm, setShowReviewForm] = useState(false);

  const checkOut = async () => {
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
      const res = await axios.get(
        `${cartUrl}${customerId}` + "/checkout",
        options,
      );
      // setOrder(res.data.data); // php-api
      setOrder(res.data); // java-api
      setLastId(customerId);
      //   setShowReviewForm(false);
    } catch (error) {
      // throw(error);
      console.log(error);
    }
    return true;
  };

  useEffect(() => {
    checkOut();
  }, [customerId]);

  if (customerId !== lastId) {
    return null;
  }

  // console.log("order-detail rendering ..");
  return (
    <div>
      <div className="card text-white bg-success mb-3">
        <div className="card-header">Order</div>
        <div className="card-body">
          <h5 className="card-title">ID={order.orderId}</h5>
          <p className="card-text">Shipment-Price: {order.shipmentPrice}</p>
          <p className="card-text">Total-Price: {order.totalPrice}</p>
          <p className="card-text">Customer-Address: {order.customerAddress}</p>
          <h5 className="card-text">Items:</h5>
          {order.items.map((item) => (
            <p key={item.productId} className="">
              {item.title} - Price={item.unitPrice} - Qty={item.qty}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Order;
