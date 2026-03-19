import React, { useState, useEffect } from "react";
import { Modal, Button, Spinner, Alert } from "react-bootstrap";
import { FiDownload, FiX } from "react-icons/fi";
import "../styles/DocumentViewer.css";

const DocumentViewer = ({ document, show, onHide }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);
    setLoading(false);
  }, [document]);

  const getFileType = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();
    return extension;
  };

  const getPreviewUrl = () => {
    if (!document) return null;

    const fileType = getFileType(document.fileName);

    // For demo purposes, return document URL directly
    return document.fileUrl || "#";
  };

  const renderPreview = () => {
    if (!document) return null;

    const fileType = getFileType(document.fileName);
    const previewUrl = getPreviewUrl();

    switch (fileType) {
      case "pdf":
        return (
          <div className="document-preview pdf-preview">
            <iframe
              src={previewUrl}
              title="PDF Preview"
              width="100%"
              height="600px"
            />
          </div>
        );
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return (
          <div className="document-preview image-preview">
            <img
              src={previewUrl}
              alt={document.fileName}
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div>
        );
      case "docx":
      case "doc":
      case "xlsx":
      case "csv":
        return (
          <div className="document-preview office-preview">
            <div className="alert alert-info" role="alert">
              <p>
                Document type: <strong>{fileType.toUpperCase()}</strong>
              </p>
              <p>
                For full viewing capability, you can download the document or
                use Microsoft Office Online.
              </p>
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary"
              >
                <FiDownload /> Download Document
              </a>
            </div>
          </div>
        );
      default:
        return (
          <div className="document-preview unsupported-preview">
            <Alert variant="warning">
              This document format is not supported for preview.
              <br />
              <a
                href={previewUrl}
                download
                className="btn btn-sm btn-primary mt-2"
              >
                <FiDownload /> Download File
              </a>
            </Alert>
          </div>
        );
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {document ? `View: ${document.fileName}` : "Document Viewer"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : (
          <>
            {document && (
              <div className="document-info mb-3">
                <div className="row">
                  <div className="col-md-6">
                    <p>
                      <strong>File Name:</strong> {document.fileName}
                    </p>
                    <p>
                      <strong>Uploaded:</strong>{" "}
                      {new Date(document.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="col-md-6">
                    <p>
                      <strong>File Size:</strong>{" "}
                      {(document.fileSize / 1024).toFixed(2)} KB
                    </p>
                    <p>
                      <strong>Type:</strong>{" "}
                      {getFileType(document.fileName).toUpperCase()}
                    </p>
                  </div>
                </div>
              </div>
            )}
            {renderPreview()}
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        {document && (
          <a href={getPreviewUrl()} download className="btn btn-primary">
            <FiDownload /> Download
          </a>
        )}
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DocumentViewer;
