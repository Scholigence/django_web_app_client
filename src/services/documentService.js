import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const documentService = {
  // Fetch all documents
  getAllDocuments: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/documents`);
      return response.data;
    } catch (error) {
      console.error("Error fetching documents:", error);
      throw error;
    }
  },

  // Fetch document by ID
  getDocumentById: async (documentId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/documents/${documentId}`,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching document:", error);
      throw error;
    }
  },

  // Upload document
  uploadDocument: async (file, metadata = {}) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      Object.keys(metadata).forEach((key) => {
        formData.append(key, metadata[key]);
      });

      const response = await axios.post(
        `${API_BASE_URL}/documents/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      return response.data;
    } catch (error) {
      console.error("Error uploading document:", error);
      throw error;
    }
  },

  // Get document processing status
  getDocumentStatus: async (documentId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/documents/${documentId}/status`,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching document status:", error);
      throw error;
    }
  },

  // Process document with AI
  processDocument: async (documentId) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/documents/${documentId}/process`,
        {},
      );
      return response.data;
    } catch (error) {
      console.error("Error processing document:", error);
      throw error;
    }
  },

  // Extract document data using AI
  extractDocumentData: async (documentId) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/documents/${documentId}/extract`,
        {},
      );
      return response.data;
    } catch (error) {
      console.error("Error extracting document data:", error);
      throw error;
    }
  },

  // Get extracted data from document
  getExtractedData: async (documentId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/documents/${documentId}/extracted-data`,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching extracted data:", error);
      throw error;
    }
  },

  // Update document
  updateDocument: async (documentId, updateData) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/documents/${documentId}`,
        updateData,
      );
      return response.data;
    } catch (error) {
      console.error("Error updating document:", error);
      throw error;
    }
  },

  // Delete document
  deleteDocument: async (documentId) => {
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/documents/${documentId}`,
      );
      return response.data;
    } catch (error) {
      console.error("Error deleting document:", error);
      throw error;
    }
  },

  // Search documents
  searchDocuments: async (query) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/documents/search`, {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      console.error("Error searching documents:", error);
      throw error;
    }
  },

  // Get document analytics
  getDocumentAnalytics: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/documents/analytics`);
      return response.data;
    } catch (error) {
      console.error("Error fetching document analytics:", error);
      throw error;
    }
  },
};

export default documentService;
