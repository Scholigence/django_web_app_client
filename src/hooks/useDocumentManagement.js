// Custom Hook for Document Management
import { useState, useCallback, useEffect } from "react";
import documentService from "../services/documentService";
import documentIntelligenceService from "../services/documentIntelligenceService";

export const useDocumentManagement = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all documents
  const fetchDocuments = useCallback(async () => {
    try {
      setLoading(true);
      const data = await documentService.getAllDocuments();
      setDocuments(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch documents");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Upload document
  const uploadDocument = useCallback(async (file, category) => {
    try {
      setLoading(true);
      const newDoc = await documentService.uploadDocument(file, { category });
      setDocuments((prev) => [newDoc, ...prev]);
      setError(null);
      return newDoc;
    } catch (err) {
      setError("Failed to upload document");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete document
  const deleteDocument = useCallback(async (documentId) => {
    try {
      setLoading(true);
      await documentService.deleteDocument(documentId);
      setDocuments((prev) => prev.filter((doc) => doc.id !== documentId));
      setError(null);
    } catch (err) {
      setError("Failed to delete document");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Process document
  const processDocument = useCallback(async (documentId) => {
    try {
      setLoading(true);
      const result = await documentService.processDocument(documentId);
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === documentId ? { ...doc, status: "processing" } : doc,
        ),
      );
      setError(null);
      return result;
    } catch (err) {
      setError("Failed to process document");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get document status
  const getDocumentStatus = useCallback(async (documentId) => {
    try {
      const status = await documentService.getDocumentStatus(documentId);
      return status;
    } catch (err) {
      console.error("Failed to get document status", err);
      throw err;
    }
  }, []);

  // Extract document data
  const extractDocumentData = useCallback(async (documentId) => {
    try {
      setLoading(true);
      const data = await documentService.extractDocumentData(documentId);
      return data;
    } catch (err) {
      setError("Failed to extract document data");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Search documents
  const searchDocuments = useCallback(async (query) => {
    try {
      setLoading(true);
      const results = await documentService.searchDocuments(query);
      return results;
    } catch (err) {
      setError("Failed to search documents");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Analyze document with AI
  const analyzeDocument = useCallback(async (documentId) => {
    try {
      const analysis =
        await documentIntelligenceService.analyzeDocument(documentId);
      return analysis;
    } catch (err) {
      console.error("Failed to analyze document", err);
      throw err;
    }
  }, []);

  // Classify document
  const classifyDocument = useCallback(async (documentId) => {
    try {
      const classification =
        await documentIntelligenceService.classifyDocument(documentId);
      return classification;
    } catch (err) {
      console.error("Failed to classify document", err);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return {
    documents,
    loading,
    error,
    fetchDocuments,
    uploadDocument,
    deleteDocument,
    processDocument,
    getDocumentStatus,
    extractDocumentData,
    searchDocuments,
    analyzeDocument,
    classifyDocument,
  };
};

export default useDocumentManagement;
