// src/components/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Ana Sayfaya yönlendiren başlık */}
        <Navbar.Brand as={Link} to="/">
          <span role="img" aria-label="Rocket">
            🚀
          </span>{" "}
          VVA Kütüphanesi
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {" "}
            {/* ms-auto ile menü öğelerini sağa hizalarız */}
            {/* Navigasyon linkleri */}
            <Nav.Link as={Link} to="/">
              Ana Sayfa
            </Nav.Link>
            <Nav.Link as={Link} to="/veriyapilari">
              Veri Yapıları
            </Nav.Link>
            <Nav.Link as={Link} to="/algoritmalar">
              Algoritmalar
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
