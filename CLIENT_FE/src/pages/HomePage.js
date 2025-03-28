import React from "react";
import { Container, Jumbotron, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <Container className="mt-5">
      <Jumbotron>
        <h1>Build Your Professional Resume</h1>
        <p className="mt-4">
          <Button as={Link} to="/register" variant="primary" size="lg">
            Get Started
          </Button>
        </p>
      </Jumbotron>
    </Container>
  );
}
