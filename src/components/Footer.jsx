// src/components/Footer.jsx
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-2 mt-5">
      <Container>
        <Row>
          <Col md={6} className="mb-3 mb-md-0">
            <h5 className="text-primary">VVA Kütüphanesi</h5>
            <p className="text-secondary">
              Bilgisayar Mühendisliği Öğrencileri için bir öğrenme kaynağı.
            </p>
          </Col>
          <Col md={3} className="mb-3 mb-md-0">
            <h5>Hızlı Erişim</h5>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/" className="text-white p-0 py-1">
                Ana Sayfa
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/veriyapilari"
                className="text-white p-0 py-1"
              >
                Veri Yapıları
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/algoritmalar"
                className="text-white p-0 py-1"
              >
                Algoritmalar
              </Nav.Link>
            </Nav>
          </Col>
          <Col md={3}>
            <h5>İletişim</h5>
            <ul className="list-unstyled text-secondary">
              <li>
                <small>Proje Geliştirici: [Adınız]</small>
              </li>
              <li>
                <small>E-posta: [Mail Adresiniz]</small>
              </li>
            </ul>
          </Col>
        </Row>
        <hr className="bg-secondary" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-secondary">
              <small>
                &copy; {new Date().getFullYear()} VVA Kütüphanesi. Tüm Hakları
                Saklıdır.
              </small>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
