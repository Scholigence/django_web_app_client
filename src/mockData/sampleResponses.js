// Sample API responses for documentation and testing
// These serve as examples of expected API response formats

export const sampleDocumentListResponse = [
  {
    id: "1",
    fileName: "Invoice-2024-001.pdf",
    fileSize: 245000,
    uploadedAt: "2024-03-15T10:30:00Z",
    category: "invoice",
    status: "processed",
    fileUrl: "https://api.example.com/files/1.pdf",
    uploadedBy: "user123",
  },
  {
    id: "2",
    fileName: "Contract-ABC-Corp.docx",
    fileSize: 156000,
    uploadedAt: "2024-03-14T14:20:00Z",
    category: "contract",
    status: "processing",
    fileUrl: "https://api.example.com/files/2.docx",
    uploadedBy: "user456",
  },
];

export const sampleDocumentStatusResponse = {
  documentId: "1",
  status: "processing",
  progress: 65,
  lastUpdated: "2024-03-15T11:00:00Z",
  processingSteps: [
    {
      name: "File Validation",
      description: "Validating document format and integrity",
      completed: true,
      inProgress: false,
    },
    {
      name: "Text Extraction",
      description: "Extracting text from document",
      completed: true,
      inProgress: false,
    },
    {
      name: "Data Recognition",
      description: "Recognizing structured data fields",
      completed: false,
      inProgress: true,
    },
    {
      name: "OCR Processing",
      description: "Optical character recognition",
      completed: false,
      inProgress: false,
    },
    {
      name: "Classification",
      description: "Classifying document type",
      completed: false,
      inProgress: false,
    },
  ],
  extractedDataAvailable: false,
  errorMessage: null,
};

export const sampleExtractedDataResponse = {
  documentId: "1",
  extractionStatus: "success",
  extractedData: {
    documentType: "invoice",
    confidence: 0.92,
    fields: {
      invoiceNumber: "INV-2024-001",
      invoiceDate: "2024-03-15",
      dueDate: "2024-04-15",
      vendor: {
        name: "Acme Corporation",
        address: "123 Business St, City, State 12345",
        email: "billing@acme.com",
        taxId: "XX-1234567",
      },
      customer: {
        name: "Your Company",
        address: "456 Main St, City, State 67890",
        email: "accounts@yourcompany.com",
      },
      lineItems: [
        {
          description: "Product A",
          quantity: 10,
          unitPrice: 50.0,
          total: 500.0,
        },
        {
          description: "Product B",
          quantity: 5,
          unitPrice: 100.0,
          total: 500.0,
        },
      ],
      subtotal: 1000.0,
      tax: 100.0,
      total: 1100.0,
      currency: "USD",
    },
    tables: [],
    text: "Full text content of the document...",
  },
  processingTime: 2453,
  timestamp: "2024-03-15T11:05:00Z",
};

export const sampleDocumentAnalysisResponse = {
  documentId: "1",
  analysis: {
    language: "English",
    pageCount: 1,
    wordCount: 487,
    readabilityScore: 8.5,
    sentiment: "neutral",
    keyTopics: [
      { topic: "payment", frequency: 15, relevance: 0.95 },
      { topic: "invoice", frequency: 12, relevance: 0.92 },
      { topic: "amount", frequency: 8, relevance: 0.88 },
    ],
    entities: [
      { type: "ORGANIZATION", value: "Acme Corporation", confidence: 0.98 },
      { type: "PERSON", value: "John Smith", confidence: 0.95 },
      { type: "DATE", value: "2024-03-15", confidence: 0.99 },
      { type: "MONEY", value: "$1,100.00", confidence: 0.97 },
    ],
  },
  timestamp: "2024-03-15T11:10:00Z",
};

export const sampleUploadResponse = {
  id: "123",
  fileName: "NewDocument.pdf",
  fileSize: 512000,
  uploadedAt: "2024-03-15T12:00:00Z",
  category: "invoice",
  status: "pending",
  fileUrl: "https://api.example.com/files/123.pdf",
  uploadedBy: "user123",
  message: "Document uploaded successfully",
};

export const sampleProcessingInitiationResponse = {
  documentId: "1",
  message: "Document processing started",
  status: "processing",
  estimatedCompletionTime: "2024-03-15T11:15:00Z",
};

export const sampleSearchResponse = {
  query: "invoice",
  totalResults: 5,
  results: [
    {
      id: "1",
      fileName: "Invoice-2024-001.pdf",
      category: "invoice",
      status: "processed",
      uploadedAt: "2024-03-15T10:30:00Z",
      relevanceScore: 0.98,
    },
    {
      id: "3",
      fileName: "Monthly-Invoice-Report.pdf",
      category: "report",
      status: "processed",
      uploadedAt: "2024-03-14T15:20:00Z",
      relevanceScore: 0.75,
    },
  ],
};

export const sampleAnalyticsResponse = {
  period: "2024-03",
  totalDocuments: 45,
  processedDocuments: 38,
  failedDocuments: 2,
  pendingDocuments: 5,
  documentsByCategory: {
    invoice: 20,
    contract: 12,
    receipt: 8,
    report: 5,
  },
  documentsByStatus: {
    processed: 38,
    processing: 3,
    pending: 2,
    failed: 2,
  },
  averageProcessingTime: 2450,
  successRate: 0.95,
  totalStorageUsed: 52428800,
  mostProcessedCategory: "invoice",
};

export const sampleErrorResponse = {
  error: "PROCESSING_FAILED",
  message: "Failed to process document due to unsupported format",
  details: {
    documentId: "1",
    fileName: "document.xyz",
    supportedFormats: ["PDF", "DOCX", "XLSX", "PNG", "JPG"],
  },
  timestamp: "2024-03-15T11:05:00Z",
};
