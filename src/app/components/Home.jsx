import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import Footer from "./Common/Footer";

const Home = () => {
  return (
    <div className="app d-flex flex-column align-items-center justify-content-center">


      {/* Content */}
      <Container className="text-center">
        <h1 style={{ color: "#0d1b2a" }}>Welcome to My App</h1>
        <p style={{ color: "#33415c" }}>Crud System.</p>
        <Button as={Link} to="/crud" variant="primary" size="lg">
          Get Started
        </Button>
      </Container>

    </div>
  );
};

export default Home;
