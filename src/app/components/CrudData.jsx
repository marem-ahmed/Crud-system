import React from "react";
import { Table, Button, Card } from "react-bootstrap";

const CrudData = ({ products, deleteProduct }) => {
  return (
    <Card className="p-4 shadow-sm">
      <h5 className="mb-3 fw-semibold">Product List</h5>
      <Table striped bordered hover responsive className="align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price ($)</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Free Shipping</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((prod, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{prod.name}</td>
                <td>{prod.price}</td>
                <td>{prod.quantity}</td>
                <td>{prod.category}</td>
                <td>{prod.freeShipping ? "Yes" : "No"}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteProduct(index)}
                  >
                    🗑 Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center text-muted">
                No Products Available
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Card>
  );
};

export default CrudData;
