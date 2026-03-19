// Document Processing Utilities
// Handles document-related operations and data transformations

/**
 * Extract file metadata from File object
 */
export const getFileMetadata = (file) => {
  return {
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified,
    lastModifiedDate: new Date(file.lastModified),
  };
};

/**
 * Get document category based on file name or type
 */
export const getDocumentCategory = (fileName) => {
  const extension = fileName.split(".").pop().toLowerCase();
  const name = fileName.toLowerCase();

  // Invoice detection
  if (name.includes("invoice") || extension === "inv") {
    return "invoice";
  }

  // Contract detection
  if (
    name.includes("contract") ||
    name.includes("agreement") ||
    extension === "contract"
  ) {
    return "contract";
  }

  // Receipt detection
  if (name.includes("receipt") || extension === "receipt") {
    return "receipt";
  }

  // Report detection
  if (
    name.includes("report") ||
    name.includes("summary") ||
    extension === "report"
  ) {
    return "report";
  }

  return "other";
};

/**
 * Validate file size (in bytes)
 */
export const validateFileSize = (fileSize, maxSizeInMB = 50) => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return fileSize <= maxSizeInBytes;
};

/**
 * Validate file type
 */
export const validateFileType = (fileName) => {
  const allowedExtensions = [
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "csv",
    "png",
    "jpg",
    "jpeg",
    "gif",
    "bmp",
  ];
  const extension = fileName.split(".").pop().toLowerCase();
  return allowedExtensions.includes(extension);
};

/**
 * Format file size for display
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

/**
 * Parse extracted document data
 */
export const parseExtractedData = (rawData) => {
  if (!rawData) return {};

  const parsed = {
    text: rawData.text || "",
    tables: rawData.tables || [],
    fields: rawData.fields || {},
    metadata: rawData.metadata || {},
    confidence: rawData.confidence || 0,
  };

  return parsed;
};

/**
 * Generate processing status summary
 */
export const generateStatusSummary = (status) => {
  const summaries = {
    pending: "Waiting to be processed",
    processing: "Currently processing document",
    completed: "Processing completed successfully",
    processed: "Document has been processed",
    failed: "Processing failed",
    error: "An error occurred during processing",
  };

  return summaries[status?.toLowerCase()] || "Unknown status";
};

/**
 * Create document search index
 */
export const createSearchIndex = (documents) => {
  return documents.reduce((index, doc) => {
    const keywords = [
      doc.fileName.toLowerCase(),
      doc.category.toLowerCase(),
      ...(doc.extractedData?.text?.split(" ") || []).slice(0, 50),
    ];

    keywords.forEach((keyword) => {
      if (!index[keyword]) {
        index[keyword] = [];
      }
      index[keyword].push(doc.id);
    });

    return index;
  }, {});
};

/**
 * Get documents by status
 */
export const filterDocumentsByStatus = (documents, status) => {
  return documents.filter(
    (doc) => doc.status?.toLowerCase() === status.toLowerCase(),
  );
};

/**
 * Get documents by category
 */
export const filterDocumentsByCategory = (documents, category) => {
  return documents.filter(
    (doc) => doc.category?.toLowerCase() === category.toLowerCase(),
  );
};

/**
 * Sort documents
 */
export const sortDocuments = (documents, sortBy = "date", order = "desc") => {
  const sorted = [...documents];

  switch (sortBy.toLowerCase()) {
    case "date":
      sorted.sort((a, b) => {
        const dateA = new Date(a.uploadedAt);
        const dateB = new Date(b.uploadedAt);
        return order === "desc" ? dateB - dateA : dateA - dateB;
      });
      break;
    case "name":
      sorted.sort((a, b) => {
        return order === "desc"
          ? b.fileName.localeCompare(a.fileName)
          : a.fileName.localeCompare(b.fileName);
      });
      break;
    case "size":
      sorted.sort((a, b) => {
        return order === "desc"
          ? b.fileSize - a.fileSize
          : a.fileSize - b.fileSize;
      });
      break;
    default:
      break;
  }

  return sorted;
};

/**
 * Generate document processing report
 */
export const generateProcessingReport = (documents) => {
  const report = {
    totalDocuments: documents.length,
    byStatus: {
      pending: filterDocumentsByStatus(documents, "pending").length,
      processing: filterDocumentsByStatus(documents, "processing").length,
      completed: filterDocumentsByStatus(documents, "completed").length,
      processed: filterDocumentsByStatus(documents, "processed").length,
      failed: filterDocumentsByStatus(documents, "failed").length,
    },
    byCategory: {},
    totalSize: 0,
    avgSize: 0,
    successRate: 0,
  };

  // Calculate by category
  documents.forEach((doc) => {
    if (!report.byCategory[doc.category]) {
      report.byCategory[doc.category] = 0;
    }
    report.byCategory[doc.category]++;
    report.totalSize += doc.fileSize;
  });

  // Calculate averages
  report.avgSize =
    documents.length > 0 ? report.totalSize / documents.length : 0;
  report.successRate =
    documents.length > 0
      ? ((report.byStatus.completed + report.byStatus.processed) /
          documents.length) *
        100
      : 0;

  return report;
};

/**
 * Export document list as CSV
 */
export const exportDocumentsAsCSV = (documents) => {
  const headers = [
    "File Name",
    "Category",
    "Size (KB)",
    "Uploaded Date",
    "Status",
  ];
  const rows = documents.map((doc) => [
    doc.fileName,
    doc.category,
    (doc.fileSize / 1024).toFixed(2),
    new Date(doc.uploadedAt).toLocaleDateString(),
    doc.status.toUpperCase(),
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  return csvContent;
};

/**
 * Download exported CSV
 */
export const downloadCSV = (csvContent, fileName = "documents.csv") => {
  const element = document.createElement("a");
  element.setAttribute(
    "href",
    "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent),
  );
  element.setAttribute("download", fileName);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
