import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

const CrudForm = ({ addProduct }) => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
    freeShipping: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || !product.price) return;
    addProduct(product);
    setProduct({
      name: "",
      price: "",
      quantity: "",
      category: "",
      freeShipping: false,
    });
  };

  return (
    <Card className="p-4 mb-4 shadow-sm">
      <h5 className="mb-3 fw-semibold">Add / Edit Product</h5>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Enter Product Name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price ($)</Form.Label>
          <Form.Control
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Enter Product Price"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Quantity</Form.Label>
          <Form.Control
            type="number"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
            placeholder="Quantity"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Category"
          />
        </Form.Group>

        <Form.Check
          type="checkbox"
          name="freeShipping"
          checked={product.freeShipping}
          onChange={handleChange}
          label="Free Shipping"
          className="mb-3"
        />

        <Button type="submit" className="btn btn-primary w-100">
          ➕ Add Product
        </Button>
      </Form>
    </Card>
  );
};

export default CrudForm;
