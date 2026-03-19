import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
  Badge,
  Modal,
  Form,
  Alert,
  Spinner,
  Pagination,
} from "react-bootstrap";
import {
  FiUploadCloud,
  FiEye,
  FiTrash2,
  FiDownload,
  FiRefreshCw,
  FiZap,
  FiSearch,
} from "react-icons/fi";
import DocumentViewer from "../components/DocumentViewer";
import DocumentStatusTracker from "../components/DocumentStatusTracker";
import documentService from "../services/documentService";
import "../styles/Documents.css";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Modal states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewerModal, setShowViewerModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

  // Selected document
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [selectedForStatus, setSelectedForStatus] = useState(null);

  // Upload form
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadCategory, setUploadCategory] = useState("invoice");
  const [uploading, setUploading] = useState(false);

  // Search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data for demo purposes
  const mockDocuments = [
    {
      id: "1",
      fileName: "Invoice-2024-001.pdf",
      fileSize: 245000,
      uploadedAt: new Date("2024-03-15"),
      category: "invoice",
      status: "processed",
      fileUrl: "#",
    },
    {
      id: "2",
      fileName: "Contract-ABC-Corp.docx",
      fileSize: 156000,
      uploadedAt: new Date("2024-03-14"),
      category: "contract",
      status: "processing",
      fileUrl: "#",
    },
    {
      id: "3",
      fileName: "Receipt-March-2024.pdf",
      fileSize: 89000,
      uploadedAt: new Date("2024-03-13"),
      category: "receipt",
      status: "completed",
      fileUrl: "#",
    },
    {
      id: "4",
      fileName: "Report-Q1-2024.xlsx",
      fileSize: 312000,
      uploadedAt: new Date("2024-03-12"),
      category: "report",
      status: "pending",
      fileUrl: "#",
    },
  ];

  // Fetch documents
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      // Use mock data for demo - replace with actual API call
      // const data = await documentService.getAllDocuments();
      setDocuments(mockDocuments);
      setError(null);
    } catch (err) {
      setError("Failed to load documents");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    setUploadFile(file);
  };

  // Handle upload
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!uploadFile) {
      setError("Please select a file to upload");
      return;
    }

    try {
      setUploading(true);
      // Use mock data for demo - replace with actual API call
      // await documentService.uploadDocument(uploadFile, { category: uploadCategory });

      const newDocument = {
        id: String(documents.length + 1),
        fileName: uploadFile.name,
        fileSize: uploadFile.size,
        uploadedAt: new Date(),
        category: uploadCategory,
        status: "pending",
        fileUrl: "#",
      };

      setDocuments([newDocument, ...documents]);
      setSuccessMessage(`Document "${uploadFile.name}" uploaded successfully`);
      setShowUploadModal(false);
      setUploadFile(null);
      setUploadCategory("invoice");

      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (err) {
      setError("Failed to upload document");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Handle view document
  const handleViewDocument = (doc) => {
    setSelectedDocument(doc);
    setShowViewerModal(true);
  };

  // Handle status tracking
  const handleStatusTracking = (doc) => {
    setSelectedForStatus(doc);
    setShowStatusModal(true);
  };

  // Handle process document
  const handleProcessDocument = async (docId) => {
    try {
      setLoading(true);
      // Call API to process document
      // await documentService.processDocument(docId);
      setSuccessMessage("Document processing started");
      setTimeout(() => setSuccessMessage(null), 5000);
      fetchDocuments();
    } catch (err) {
      setError("Failed to process document");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle delete document
  const handleDeleteDocument = async (docId) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      try {
        // Call API to delete
        // await documentService.deleteDocument(docId);
        setDocuments(documents.filter((doc) => doc.id !== docId));
        setSuccessMessage("Document deleted successfully");
        setTimeout(() => setSuccessMessage(null), 5000);
      } catch (err) {
        setError("Failed to delete document");
        console.error(err);
      }
    }
  };

  // Filter and search
  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.fileName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || doc.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedDocuments = filteredDocuments.slice(
    startIdx,
    startIdx + itemsPerPage,
  );

  const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) {
      case "processed":
      case "completed":
        return "success";
      case "processing":
        return "info";
      case "pending":
        return "warning";
      case "failed":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <Container fluid className="documents-page py-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="mb-2">
                <FiUploadCloud /> Documents
              </h1>
              <p className="text-muted">
                Upload and view documents with automatic processing and status
                tracking
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowUploadModal(true)}
            >
              <FiUploadCloud /> Upload Document
            </Button>
          </div>
        </Col>
      </Row>

      {/* Alerts */}
      {error && (
        <Alert variant="danger" onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      )}
      {successMessage && (
        <Alert
          variant="success"
          onClose={() => setSuccessMessage(null)}
          dismissible
        >
          {successMessage}
        </Alert>
      )}

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <p className="stat-label">Total Documents</p>
              <h3 className="stat-value">{documents.length}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <p className="stat-label">Processed</p>
              <h3 className="stat-value text-success">
                {documents.filter((d) => d.status === "processed").length}
              </h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <p className="stat-label">Processing</p>
              <h3 className="stat-value text-info">
                {documents.filter((d) => d.status === "processing").length}
              </h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <p className="stat-label">Pending</p>
              <h3 className="stat-value text-warning">
                {documents.filter((d) => d.status === "pending").length}
              </h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4">
        <Card.Body>
          <Row>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Search Documents</Form.Label>
                <div className="position-relative">
                  <FiSearch className="search-icon" />
                  <Form.Control
                    type="text"
                    placeholder="Search by filename..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="ps-4"
                  />
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Category Filter</Form.Label>
                <Form.Select
                  value={filterCategory}
                  onChange={(e) => {
                    setFilterCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All Categories</option>
                  <option value="invoice">Invoices</option>
                  <option value="contract">Contracts</option>
                  <option value="receipt">Receipts</option>
                  <option value="report">Reports</option>
                  <option value="other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Documents Table */}
      <Card>
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : paginatedDocuments.length === 0 ? (
            <div className="no-documents text-center py-5">
              <FiUploadCloud size={48} className="text-muted mb-3" />
              <p className="text-muted">
                No documents found. Upload your first document!
              </p>
            </div>
          ) : (
            <>
              <Table responsive hover className="document-table mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Filename</th>
                    <th>Category</th>
                    <th>Size</th>
                    <th>Uploaded</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedDocuments.map((doc) => (
                    <tr key={doc.id}>
                      <td>
                        <strong>{doc.fileName}</strong>
                      </td>
                      <td>
                        <Badge bg="light" text="dark">
                          {doc.category}
                        </Badge>
                      </td>
                      <td>{(doc.fileSize / 1024).toFixed(2)} KB</td>
                      <td>{doc.uploadedAt.toLocaleDateString()}</td>
                      <td>
                        <Badge bg={getStatusBadgeVariant(doc.status)}>
                          {doc.status.toUpperCase()}
                        </Badge>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleViewDocument(doc)}
                            title="View Document"
                          >
                            <FiEye />
                          </Button>
                          <Button
                            variant="outline-info"
                            size="sm"
                            onClick={() => handleStatusTracking(doc)}
                            title="Track Status"
                          >
                            <FiRefreshCw />
                          </Button>
                          {doc.status === "pending" && (
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => handleProcessDocument(doc.id)}
                              title="Process Document"
                            >
                              <FiZap />
                            </Button>
                          )}
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteDocument(doc.id)}
                            title="Delete Document"
                          >
                            <FiTrash2 />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center p-3">
                  <Pagination>
                    <Pagination.First
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                    />
                    <Pagination.Prev
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    />
                    {[...Array(totalPages)].map((_, i) => (
                      <Pagination.Item
                        key={i + 1}
                        active={i + 1 === currentPage}
                        onClick={() => setCurrentPage(i + 1)}
                      >
                        {i + 1}
                      </Pagination.Item>
                    ))}
                    <Pagination.Next
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    />
                    <Pagination.Last
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </Card.Body>
      </Card>

      {/* Upload Modal */}
      <Modal
        show={showUploadModal}
        onHide={() => setShowUploadModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FiUploadCloud /> Upload Document
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpload}>
            <Form.Group className="mb-3">
              <Form.Label>Select File</Form.Label>
              <Form.Control
                type="file"
                onChange={handleFileSelect}
                accept=".pdf,.doc,.docx,.xlsx,.csv,.png,.jpg,.jpeg,.gif"
                disabled={uploading}
              />
              <Form.Text className="text-muted">
                Supported: PDF, Word, Excel, CSV, and Image files
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                disabled={uploading}
              >
                <option value="invoice">Invoice</option>
                <option value="contract">Contract</option>
                <option value="receipt">Receipt</option>
                <option value="report">Report</option>
                <option value="other">Other</option>
              </Form.Select>
            </Form.Group>

            {uploadFile && (
              <Alert variant="info">
                <strong>Selected:</strong> {uploadFile.name}
              </Alert>
            )}

            <Modal.Footer className="mt-3">
              <Button
                variant="secondary"
                onClick={() => setShowUploadModal(false)}
                disabled={uploading}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                type="submit"
                disabled={!uploadFile || uploading}
              >
                {uploading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Uploading...
                  </>
                ) : (
                  "Upload"
                )}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Document Viewer Modal */}
      <DocumentViewer
        document={selectedDocument}
        show={showViewerModal}
        onHide={() => {
          setShowViewerModal(false);
          setSelectedDocument(null);
        }}
      />

      {/* Status Tracking Modal */}
      <Modal
        show={showStatusModal}
        onHide={() => setShowStatusModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FiRefreshCw /> Document Status
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedForStatus && (
            <>
              <p className="mb-3">
                <strong>Document:</strong> {selectedForStatus.fileName}
              </p>
              <DocumentStatusTracker documentId={selectedForStatus.id} />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatusModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Documents;
