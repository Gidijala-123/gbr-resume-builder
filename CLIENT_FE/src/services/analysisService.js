// client/src/services/analysisService.js
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export default {
  async analyzeResume(resumeData) {
    const response = await axios.post(
      `${API_URL}/analyze/data`,
      resumeData,
      getAuthHeaders()
    );
    return response.data;
  },

  async analyzeUploadedResume(formData) {
    const response = await axios.post(`${API_URL}/analyze/upload`, formData, {
      ...getAuthHeaders(),
      "Content-Type": "multipart/form-data",
    });
    return response.data;
  },
};
