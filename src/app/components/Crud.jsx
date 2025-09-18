import React, { useState } from "react";
import CrudForm from "./CrudForm";
import "bootstrap/dist/css/bootstrap.min.css";
import CrudData from "./CrudData";
import '../../App.css'
const Crud = () => {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((_, index) => index !== id));
  };

  return (
    <div className="container-fluid p-5 app">
      <h2 className="text-center mb-4 fw-bold text-dark">
        📦 Product Management
      </h2>
      <CrudForm addProduct={addProduct} />
      <CrudData products={products} deleteProduct={deleteProduct} />
    </div>
  );
};

export default Crud;
