import React from "react";
import { Form, Button } from "react-bootstrap";

export default function EducationForm({ items, onChange }) {
  const addEducation = () => {
    onChange([
      ...items,
      {
        institution: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ]);
  };

  return (
    <div className="education-form">
      {items.map((edu, index) => (
        <div key={index} className="mb-3">
          <Form.Control
            placeholder="Institution"
            value={edu.institution}
            onChange={(e) => {
              const newItems = [...items];
              newItems[index].institution = e.target.value;
              onChange(newItems);
            }}
          />
          {/* Add other education fields */}
        </div>
      ))}
      <Button onClick={addEducation}>Add Education</Button>
    </div>
  );
}
