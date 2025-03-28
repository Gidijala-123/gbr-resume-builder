// client/src/components/resume/ShareResume.js
import React, { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import resumeService from "../../services/resumeService";

const ShareResume = ({ resumeId }) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [accessLevel, setAccessLevel] = useState("view");
  const [error, setError] = useState("");

  const handleShare = async () => {
    try {
      await resumeService.shareResume(resumeId, {
        email,
        accessLevel,
      });
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Button variant="outline-secondary" onClick={() => setShowModal(true)}>
        Share Resume
      </Button>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Share Resume</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Access Level</Form.Label>
              <Form.Select
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value)}
              >
                <option value="view">View Only</option>
                <option value="edit">Can Edit</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleShare}>
            Share
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
