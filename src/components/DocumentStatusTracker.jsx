import React, { useState, useEffect } from "react";
import { ProgressBar, Badge, Spinner, Alert } from "react-bootstrap";
import {
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiRefreshCw,
} from "react-icons/fi";
import documentService from "../services/documentService";
import "../styles/DocumentStatusTracker.css";

const DocumentStatusTracker = ({ documentId, onStatusChange }) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch status
  const fetchStatus = async () => {
    try {
      setLoading(true);
      const statusData = await documentService.getDocumentStatus(documentId);
      setStatus(statusData);
      setError(null);

      if (onStatusChange) {
        onStatusChange(statusData);
      }
    } catch (err) {
      setError("Failed to fetch document status");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();

    // Auto-refresh status if document is processing
    let interval;
    if (autoRefresh) {
      interval = setInterval(fetchStatus, 3000); // Refresh every 3 seconds
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [documentId, autoRefresh]);

  const getStatusBadgeVariant = (statusValue) => {
    switch (statusValue?.toLowerCase()) {
      case "completed":
      case "processed":
        return "success";
      case "processing":
      case "in_progress":
        return "info";
      case "pending":
      case "queued":
        return "warning";
      case "failed":
      case "error":
        return "danger";
      default:
        return "secondary";
    }
  };

  const getStatusIcon = (statusValue) => {
    switch (statusValue?.toLowerCase()) {
      case "completed":
      case "processed":
        return <FiCheckCircle className="status-icon success" />;
      case "processing":
      case "in_progress":
        return <Spinner animation="border" size="sm" className="status-icon" />;
      case "pending":
      case "queued":
        return <FiClock className="status-icon warning" />;
      case "failed":
      case "error":
        return <FiAlertCircle className="status-icon danger" />;
      default:
        return null;
    }
  };

  const getProgressValue = (statusValue) => {
    switch (statusValue?.toLowerCase()) {
      case "pending":
      case "queued":
        return 10;
      case "processing":
      case "in_progress":
        return 50;
      case "completed":
      case "processed":
        return 100;
      case "failed":
      case "error":
        return 0;
      default:
        return 0;
    }
  };

  if (loading && !status) {
    return (
      <div className="document-status-tracker">
        <Spinner animation="border" size="sm" />
        <span className="ms-2">Loading status...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="mb-0">
        {error}
      </Alert>
    );
  }

  return (
    <div className="document-status-tracker">
      <div className="status-header">
        <div className="d-flex align-items-center gap-2">
          {getStatusIcon(status?.status)}
          <span className="status-label">Processing Status</span>
          <Badge bg={getStatusBadgeVariant(status?.status)}>
            {status?.status?.toUpperCase() || "UNKNOWN"}
          </Badge>
        </div>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={fetchStatus}
          disabled={loading}
        >
          <FiRefreshCw size={16} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="status-progress mt-3">
        <ProgressBar
          now={getProgressValue(status?.status)}
          variant={getStatusBadgeVariant(status?.status)}
          label={`${getProgressValue(status?.status)}%`}
        />
      </div>

      {/* Status Details */}
      {status && (
        <div className="status-details mt-3">
          <div className="row">
            <div className="col-md-6">
              <small className="text-muted">
                <strong>Document ID:</strong>
              </small>
              <p className="status-detail-value">
                {status.documentId || "N/A"}
              </p>
            </div>
            <div className="col-md-6">
              <small className="text-muted">
                <strong>Last Updated:</strong>
              </small>
              <p className="status-detail-value">
                {status.lastUpdated
                  ? new Date(status.lastUpdated).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          </div>

          {/* Processing Steps */}
          {status.processingSteps && status.processingSteps.length > 0 && (
            <div className="processing-steps mt-4">
              <strong>Processing Steps:</strong>
              <div className="steps-list mt-2">
                {status.processingSteps.map((step, index) => (
                  <div key={index} className="step-item">
                    <div className="step-status">
                      {step.completed ? (
                        <FiCheckCircle className="text-success" />
                      ) : step.inProgress ? (
                        <Spinner animation="border" size="sm" />
                      ) : (
                        <FiClock className="text-warning" />
                      )}
                    </div>
                    <div className="step-info">
                      <p className="step-name">{step.name}</p>
                      {step.description && (
                        <small className="text-muted">{step.description}</small>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Extracted Data Preview */}
          {status.extractedDataAvailable && (
            <Alert variant="success" className="mt-3">
              <strong>✓ Data Extraction Complete</strong>
              <p className="mb-0 mt-2 small">
                Document data has been successfully extracted and is ready for
                review.
              </p>
            </Alert>
          )}

          {/* Error Message */}
          {status.errorMessage && (
            <Alert variant="danger" className="mt-3">
              <strong>Processing Error</strong>
              <p className="mb-0 mt-2 small">{status.errorMessage}</p>
            </Alert>
          )}

          {/* Toggle Auto-Refresh */}
          {(status.status?.toLowerCase() === "processing" ||
            status.status?.toLowerCase() === "in_progress") && (
            <div className="auto-refresh-toggle mt-3">
              <label className="form-check-label">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                />
                Auto-refresh status
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DocumentStatusTracker;
