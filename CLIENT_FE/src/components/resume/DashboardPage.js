import React, { useEffect } from "react";
import { Container, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import resumeService from "../services/resumeService";
import { useAuth } from "../contexts/AuthContext";

export default function DashboardPage() {
  const [resumes, setResumes] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchResumes = async () => {
      if (user) {
        const data = await resumeService.getUserResumes();
        setResumes(data);
      }
    };
    fetchResumes();
  }, [user]);

  return (
    <Container className="dashboard-container">
      <div className="d-flex justify-content-between mb-4">
        <h2>My Resumes</h2>
        <Button as={Link} to="/builder">
          Create New
        </Button>
      </div>
      {resumes.map((resume) => (
        <Card key={resume._id} className="mb-3">
          <Card.Body>
            <Card.Title>{resume.title}</Card.Title>
            <Button as={Link} to={`/builder/${resume._id}`}>
              Edit
            </Button>
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
}
