import React, { useState } from "react";
import { Button, Modal, Form, Navbar, Nav, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  return (
    <div>
      {/* ✅ Sticky Navbar */}
      <Navbar bg="light" expand="lg" className="shadow-sm sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-danger">
            OML AFRICA
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
              <Button
                variant="danger"
                className="ms-3"
                onClick={handleShow}
                style={{ borderRadius: "8px" }}
              >
                Get a Quote
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Hero Section */}
      <div
        id="home"
        className="d-flex flex-column justify-content-center align-items-center text-center px-3"
        style={{
          height: "90vh",
          backgroundColor: "#f8f9fa",
        }}
      >
        <h1
          className="fw-bold mb-2"
          style={{
            fontSize: "clamp(2rem, 6vw, 3rem)",
            color: "#d32f2f",
          }}
        >
          OML AFRICA
        </h1>

        <h3
          className="mb-3"
          style={{
            fontWeight: "500",
            color: "#555",
            fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
          }}
        >
          Safest Wheels to Your Peace of Mind
        </h3>

        <p
          className="mb-4"
          style={{
            maxWidth: "700px",
            fontSize: "clamp(1rem, 3vw, 1.2rem)",
            color: "#333",
            lineHeight: "1.6",
          }}
        >
          OML Africa Logistics is your trusted partner for seamless equipment
          handling, transportation, and logistical support in Eastern Africa’s oil,
          gas, and infrastructure sectors.
        </p>

        <div className="d-flex flex-column flex-sm-row gap-3">
          <Button
            variant="danger"
            className="px-4 py-2"
            style={{ fontSize: "1.1rem", borderRadius: "8px" }}
          >
            Explore Our Services
          </Button>
          <Button
            variant="outline-dark"
            className="px-4 py-2"
            style={{ fontSize: "1.1rem", borderRadius: "8px" }}
            onClick={handleShow}
          >
            Get a Quote
          </Button>
        </div>
      </div>

      {/* ✅ Services Section */}
      <div id="services" className="py-5 text-center bg-light">
        <Container>
          <h2 className="fw-bold mb-4">Our Services</h2>
          <p className="text-muted" style={{ maxWidth: "600px", margin: "0 auto" }}>
            We provide top-notch logistics solutions for oil, gas, and
            infrastructure sectors across Eastern Africa.
          </p>
        </Container>
      </div>

      {/* ✅ Footer */}
      <footer className="bg-dark text-light text-center py-4">
        <p className="mb-2">© {new Date().getFullYear()} OML Africa. All rights reserved.</p>
        <div>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </footer>

      {/* ✅ Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">Request a Quote</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="tel" placeholder="Enter your phone number" required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Type of Cargo</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Machinery, Containers"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Tonnage (Dimensions)</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. 20 Tons, 5m x 2m"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Location (From → To)</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Mombasa → Nairobi"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Additional Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Any extra details" />
            </Form.Group>
            <Button variant="danger" type="submit" className="w-100" style={{ fontSize: "1.1rem" }}>
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default HomePage;
