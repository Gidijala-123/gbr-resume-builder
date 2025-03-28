// client/src/pages/ResumeAnalyzerPage.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  ProgressBar,
  Card,
} from "react-bootstrap";
import resumeService from "../services/resumeService";
import analysisService from "../services/analysisService";
import "../styles/ResumeAnalyzer.css";

const ResumeAnalyzerPage = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoading(true);
        const userResumes = await resumeService.getUserResumes();
        setResumes(userResumes);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      let result;

      if (selectedResume) {
        // Analyze existing resume
        const resumeData = await resumeService.getResume(selectedResume);
        result = await analysisService.analyzeResume(resumeData);
      } else if (file) {
        // Analyze uploaded file (would need backend support for file parsing)
        const formData = new FormData();
        formData.append("resume", file);
        result = await analysisService.analyzeUploadedResume(formData);
      } else {
        throw new Error("Please select a resume or upload a file");
      }

      setAnalysis(result);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setSelectedResume(null);
  };

  return (
    <Container className="resume-analyzer-container">
      <Row>
        <Col>
          <h2>Resume Analyzer</h2>
          {error && <Alert variant="danger">{error}</Alert>}

          <Card className="mb-4">
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Select from your saved resumes:</Form.Label>
                <Form.Select
                  value={selectedResume || ""}
                  onChange={(e) => {
                    setSelectedResume(e.target.value);
                    setFile(null);
                  }}
                  disabled={loading}
                >
                  <option value="">-- Select a resume --</option>
                  {resumes.map((resume) => (
                    <option key={resume._id} value={resume._id}>
                      {resume.title}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <div className="text-center my-3">OR</div>

              <Form.Group className="mb-3">
                <Form.Label>Upload a resume file (PDF/DOCX):</Form.Label>
                <Form.Control
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  disabled={loading}
                />
              </Form.Group>

              <Button
                variant="primary"
                onClick={handleAnalyze}
                disabled={loading || (!selectedResume && !file)}
              >
                {loading ? "Analyzing..." : "Analyze Resume"}
              </Button>
            </Card.Body>
          </Card>

          {analysis && (
            <Card>
              <Card.Body>
                <h4>Analysis Results</h4>
                <div className="mb-4">
                  <h5>Overall Score: {analysis.score}/100</h5>
                  <ProgressBar now={analysis.score} className="mb-3" />

                  <h5>Feedback:</h5>
                  <ul>
                    {analysis.feedback.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <h5>Metrics:</h5>
                <Row>
                  <Col md={6}>
                    <p>
                      <strong>Word Count:</strong> {analysis.metrics.wordCount}
                    </p>
                    <p>
                      <strong>Unique Words:</strong>{" "}
                      {analysis.metrics.uniqueWords}
                    </p>
                  </Col>
                  <Col md={6}>
                    <p>
                      <strong>Has Experience:</strong>{" "}
                      {analysis.metrics.hasExperience ? "✅" : "❌"}
                    </p>
                    <p>
                      <strong>Has Education:</strong>{" "}
                      {analysis.metrics.hasEducation ? "✅" : "❌"}
                    </p>
                    <p>
                      <strong>Has Skills:</strong>{" "}
                      {analysis.metrics.hasSkills ? "✅" : "❌"}
                    </p>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ResumeAnalyzerPage;
