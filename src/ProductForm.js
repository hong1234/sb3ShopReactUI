import React, { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";
import axios from "axios";

const productUrl = "http://localhost:8000/api/v1/products";

const ProductForm = () => {
  const navigate = useNavigate();

  const [titleInput, setTitleInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");

  const clearForm = () => {
    setTitleInput("");
    setDescriptionInput("");
  };

  const postData = async () => {
    if (titleInput.trim() !== "" && descriptionInput.trim() !== "") {
      const newProduct = {
        title: titleInput,
        description: descriptionInput,
        supplier: "Hong Co",
        searchkeys: titleInput.toLowerCase(),
        image: "/images/test.jpg",
        unitPrice: "29.99",
        categoryId: "9d927bff-8d5b-4929-8c26-a9be00173adc",
      };

      const options = {
        headers: {
          "Content-Type": "application/json",
        },
        auth: {
          username: "admin",
          password: "admin",
        },
      };

      try {
        const res = await axios.post(`${productUrl}`, newProduct, options);
        // console.log(res.data);
        // clearForm()
        navigate("/products");
      } catch (error) {
        // throw(error);
        console.log(error);
      }
    } else {
    }
  };

  const handleTitleChange = (e) => {
    setTitleInput(e.currentTarget.value);
  };

  const handleContentChange = (e) => {
    setDescriptionInput(e.currentTarget.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    postData();
  };

  console.log("product-form rendering ..");
  return (
    <div>
      <div className="d-block p-2 bg-secondary text-white">
        <span>
          <b>New Product</b>
        </span>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={titleInput}
            onChange={handleTitleChange}
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <input
            type="text"
            name="content"
            value={descriptionInput}
            onChange={handleContentChange}
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
