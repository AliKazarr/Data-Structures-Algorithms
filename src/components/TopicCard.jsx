// src/components/TopicCard.jsx
import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./TopicCard.css"; // Özel stiller için CSS dosyasını içe aktar
function TopicCard({ title, summary, linkPath }) {
  return (
    <>
      <Card className="h-100 shadow-sm algo-card">
        {/* Kartın en üstünde ince estetik bir çizgi */}
        <div className="card-gradient-top"></div>

        <Card.Body className="p-4 d-flex flex-column">
          <div className="mb-3">
            <Badge
              bg="light"
              text="info"
              className="px-3 py-2 border border-info"
            >
              Algoritma
            </Badge>
          </div>

          <Card.Title className="algo-title mb-3 fs-4">{title}</Card.Title>

          <Card.Text
            className="text-muted flex-grow-1"
            style={{ fontSize: "0.95rem", lineHeight: "1.6" }}
          >
            {summary}
          </Card.Text>

          <div className="mt-4 pt-3 border-top border-light">
            <Button
              as={Link}
              to={linkPath}
              className="btn-custom-learn text-white w-100"
            >
              Keşfetmeye Başla →
            </Button>
          </div>
        </Card.Body>
      </Card>
    </>
  );
}

export default TopicCard;
