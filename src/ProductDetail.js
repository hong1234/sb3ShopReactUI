import React, { useState, useEffect } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import axios from "axios";

const productUrl = "http://localhost:8000/api/v1/products/";
const cartUrl = "http://localhost:8000/api/v1/carts/";
const customerId = "837ab141-399e-4c1f-9abc-bace40296bac";

const ProductDetail = () => {
  const { productId } = useParams();
  const [lastId, setLastId] = useState();
  const [product, setProduct] = useState(); // null  default

  const addProduct = async () => {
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
      modus: "add",
      productId: productId,
    };

    const res = await axios
      .put(`${cartUrl}${customerId}` + "/items", newData, options)
      .then((res) => {
        // Handle the response
        // setProduct(res.data.data); // php-api
        // setProduct(res.data); // java-api
      })
      .catch((error) => {
        // Handle errors
        console.log(error);
      });
  };

  const getProduct = async () => {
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

    const res = await axios
      .get(`${productUrl}${productId}`, options)
      .then((res) => {
        // setProduct(res.data.data); // php-api
        setProduct(res.data); // java-api
        setLastId(productId);
      })
      .catch((error) => {
        console.log(error);
      });

    // try {
    //   const res = await axios.get(`${productUrl}${productId}`, options);
    //   ...
    // } catch (error) {
    //   console.log(error);
    // }
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  if (productId !== lastId) {
    return null;
  }

  // console.log("product-detail rendering ..");
  return (
    <div>
      <div className="card text-white bg-success mb-3">
        <div className="card-header">Detail</div>
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">Description: {product.description}</p>
          <p className="card-text">Price: {product.unitPrice}</p>
          <button
            type="button"
            onClick={() => addProduct()}
            className="btn btn-secondary"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
