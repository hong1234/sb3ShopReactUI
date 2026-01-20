import React, { useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const searchUrl = "http://localhost:8000/api/v1/products/search?title=";

const SearchForm = ({ setProducts }) => {
  const [filterText, setFilterText] = useState("java");
  const navigate = useNavigate();

  const getData = async () => {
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
      const res = await axios.get(`${searchUrl}${filterText}`, options);
      // setProducts(res.data.data);// php-api
      setProducts(res.data); // java-api
      setFilterText("");
      navigate("/products");
    } catch (error) {
      // throw(error);
      console.log(error);
    }

    return true;
  };

  const submitHandle = (e) => {
    e.preventDefault();
    getData();
  };

  // console.log("search-form rendering ..");
  return (
    <form onSubmit={submitHandle} className="input-group mb-3">
      <input
        type="text"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        className="form-control"
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
};

export default SearchForm;
// export default memo(SearchForm);
