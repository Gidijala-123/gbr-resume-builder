// client/src/components/resume/ExportControls.js
import React from "react";
import { Button, Dropdown } from "react-bootstrap";
import resumeService from "../../services/resumeService";

const ExportControls = ({ resumeId }) => {
  const handleExport = async (format) => {
    try {
      const response = await resumeService.exportResume(resumeId, format);
      // Handle file download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `resume.${format}`);
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    }
  };

  return (
    <Dropdown>
      <Dropdown.Toggle variant="success">Export Resume</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item onClick={() => handleExport("pdf")}>PDF</Dropdown.Item>
        <Dropdown.Item onClick={() => handleExport("docx")}>Word</Dropdown.Item>
        <Dropdown.Item onClick={() => handleExport("txt")}>Text</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};
