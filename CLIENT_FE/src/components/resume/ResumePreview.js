import React from "react";
import { Card } from "react-bootstrap";

export default function ResumePreview({ resume }) {
  return (
    <Card className="resume-preview">
      <Card.Body>
        <h2>{resume.personalInfo?.name}</h2>
        {/* Add preview content for all sections */}
      </Card.Body>
    </Card>
  );
}
