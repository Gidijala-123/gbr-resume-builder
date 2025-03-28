// client/src/components/resume/AIAssistant.js
import React, { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import analysisService from "../../services/analysisService";

const AIAssistant = ({ section, currentContent }) => {
  const [suggestions, setSuggestions] = useState("");
  const [showModal, setShowModal] = useState(false);

  const getSuggestions = async () => {
    try {
      const response = await analysisService.getAISuggestions(
        currentContent,
        section
      );
      setSuggestions(response);
      setShowModal(true);
    } catch (err) {
      console.error("AI suggestions failed:", err);
    }
  };

  return (
    <>
      <Button variant="outline-info" size="sm" onClick={getSuggestions}>
        Get AI Suggestions
      </Button>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>AI Suggestions for {section}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control as="textarea" rows={6} value={suggestions} readOnly />
        </Modal.Body>
      </Modal>
    </>
  );
};
