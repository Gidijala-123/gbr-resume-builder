// client/src/components/resume/TemplateSelector.js
import React from "react";
import { Row, Col, Card, Alert } from "react-bootstrap";

const TemplateSelector = ({ templates, onSelect, error }) => {
  return (
    <div className="template-selector">
      {error && <Alert variant="danger">{error}</Alert>}
      <Row>
        {templates.map((template) => (
          <Col md={4} key={template._id} className="mb-4">
            <Card onClick={() => onSelect(template)} className="h-100">
              <Card.Img variant="top" src={template.thumbnail} />
              <Card.Body>
                <Card.Title>{template.name}</Card.Title>
                {template.isPremium && (
                  <span className="badge bg-warning">Premium</span>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
