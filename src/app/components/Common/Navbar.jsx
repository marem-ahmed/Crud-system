import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavBar() {
  return (
                  <Navbar
        expand="lg"
        style={{
          backgroundColor: "#e0e1dd",
          color: "#0d1b2a", 
        }}
      >
        <Container>
          <Navbar.Brand href="#home" style={{ fontWeight: "bold" }}>
            My App
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

  );
}

export default NavBar;