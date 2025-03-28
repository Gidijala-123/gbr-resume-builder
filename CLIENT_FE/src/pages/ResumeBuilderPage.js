// client/src/pages/ResumeBuilderPage.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Tab,
  Tabs,
} from "react-bootstrap";
import resumeService from "../services/resumeService";
import PersonalInfoForm from "../components/resume/PersonalInfoForm";
import EducationForm from "../components/resume/EducationForm";
import ExperienceForm from "../components/resume/ExperienceForm";
import SkillsForm from "../components/resume/SkillsForm";
import ProjectsForm from "../components/resume/ProjectsForm";
import ResumePreview from "../components/resume/ResumePreview";
import "../styles/ResumeBuilder.css";

const ResumeBuilderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState({
    title: "My Resume",
    personalInfo: {},
    education: [],
    experience: [],
    skills: [],
    projects: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  useEffect(() => {
    if (id) {
      const fetchResume = async () => {
        try {
          setLoading(true);
          const fetchedResume = await resumeService.getResume(id);
          setResume(fetchedResume);
          setLoading(false);
        } catch (err) {
          setError(err.message);
          setLoading(false);
        }
      };
      fetchResume();
    }
  }, [id]);

  const handleChange = (section, data) => {
    setResume((prev) => ({
      ...prev,
      [section]: data,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (id) {
        await resumeService.updateResume(id, resume);
      } else {
        const newResume = await resumeService.createResume(resume);
        navigate(`/builder/${newResume._id}`);
      }
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Container className="resume-builder-container">
      <Row>
        <Col>
          <h2>{id ? "Edit Resume" : "Create New Resume"}</h2>
          {error && <Alert variant="danger">{error}</Alert>}

          <div className="mb-3">
            <Button
              variant={previewMode ? "primary" : "outline-primary"}
              onClick={() => setPreviewMode(!previewMode)}
            >
              {previewMode ? "Back to Editor" : "Preview Resume"}
            </Button>
          </div>

          {previewMode ? (
            <ResumePreview resume={resume} />
          ) : (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Resume Title</Form.Label>
                <Form.Control
                  type="text"
                  value={resume.title}
                  onChange={(e) =>
                    setResume({ ...resume, title: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
                className="mb-3"
              >
                <Tab eventKey="personal" title="Personal Info">
                  <PersonalInfoForm
                    data={resume.personalInfo}
                    onChange={(data) => handleChange("personalInfo", data)}
                  />
                </Tab>
                <Tab eventKey="education" title="Education">
                  <EducationForm
                    items={resume.education}
                    onChange={(data) => handleChange("education", data)}
                  />
                </Tab>
                <Tab eventKey="experience" title="Experience">
                  <ExperienceForm
                    items={resume.experience}
                    onChange={(data) => handleChange("experience", data)}
                  />
                </Tab>
                <Tab eventKey="skills" title="Skills">
                  <SkillsForm
                    items={resume.skills}
                    onChange={(data) => handleChange("skills", data)}
                  />
                </Tab>
                <Tab eventKey="projects" title="Projects">
                  <ProjectsForm
                    items={resume.projects}
                    onChange={(data) => handleChange("projects", data)}
                  />
                </Tab>
              </Tabs>

              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Resume"}
              </Button>
            </Form>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ResumeBuilderPage;
