// client/src/services/resumeService.js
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
  async getUserResumes() {
    const response = await axios.get(`${API_URL}/resumes`, getAuthHeaders());
    return response.data;
  },

  async getResume(id) {
    const response = await axios.get(
      `${API_URL}/resumes/${id}`,
      getAuthHeaders()
    );
    return response.data;
  },

  async createResume(resumeData) {
    const response = await axios.post(
      `${API_URL}/resumes`,
      resumeData,
      getAuthHeaders()
    );
    return response.data;
  },

  async updateResume(id, resumeData) {
    const response = await axios.put(
      `${API_URL}/resumes/${id}`,
      resumeData,
      getAuthHeaders()
    );
    return response.data;
  },

  async deleteResume(id) {
    await axios.delete(`${API_URL}/resumes/${id}`, getAuthHeaders());
  },

  async uploadResumeFile(file) {
    const formData = new FormData();
    formData.append("resume", file);
    const response = await axios.post(`${API_URL}/resumes/upload`, formData, {
      ...getAuthHeaders(),
      "Content-Type": "multipart/form-data",
    });
    return response.data;
  },
};
