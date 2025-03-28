import React from "react";
import { Form } from "react-bootstrap";

export default function PersonalInfoForm({ data, onChange }) {
  return (
    <div className="personal-info-form">
      <Form.Group className="mb-3">
        <Form.Label>Full Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={data.name || ""}
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          required
        />
      </Form.Group>
      {/* Add other fields similarly for email, phone, etc. */}
    </div>
  );
}
