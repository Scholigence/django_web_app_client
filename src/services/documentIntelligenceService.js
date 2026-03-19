// Document Intelligence Service Mock
// This simulates document intelligence API endpoints
// Replace with actual backend URLs when available

const generateMockExtractedData = (fileName) => {
  const random = Math.random();

  if (fileName.toLowerCase().includes("invoice")) {
    return {
      type: "invoice",
      fields: {
        invoiceNumber: `INV-${Math.floor(Math.random() * 100000)}`,
        date: new Date().toISOString(),
        total: `$${(Math.random() * 10000 + 100).toFixed(2)}`,
        vendor: "Sample Vendor Inc.",
        itemCount: Math.floor(Math.random() * 10) + 1,
      },
      confidence: 0.85 + Math.random() * 0.15,
      text: "Mock extracted text from invoice...",
    };
  } else if (fileName.toLowerCase().includes("contract")) {
    return {
      type: "contract",
      fields: {
        parties: ["Party A", "Party B"],
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        amount: `$${(Math.random() * 50000 + 1000).toFixed(2)}`,
      },
      confidence: 0.8 + Math.random() * 0.2,
      text: "Mock extracted text from contract...",
    };
  }

  return {
    type: "document",
    fields: {
      title: fileName,
      processedDate: new Date().toISOString(),
    },
    confidence: 0.75 + Math.random() * 0.25,
    text: "Mock extracted text from document...",
  };
};

const documentIntelligenceServiceMock = {
  // Simulate document analysis
  analyzeDocument: async (documentId, documentContent) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentId,
          analysis: {
            language: "English",
            pageCount: Math.floor(Math.random() * 10) + 1,
            wordCount: Math.floor(Math.random() * 1000) + 100,
            keywordCount: Math.floor(Math.random() * 50) + 10,
            sentiment: ["positive", "neutral", "negative"][
              Math.floor(Math.random() * 3)
            ],
          },
          timestamp: new Date().toISOString(),
        });
      }, 2000);
    });
  },

  // Simulate document classification
  classifyDocument: async (documentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const classifications = [
          "invoice",
          "contract",
          "report",
          "receipt",
          "other",
        ];
        resolve({
          documentId,
          primaryCategory:
            classifications[Math.floor(Math.random() * classifications.length)],
          confidence: 0.75 + Math.random() * 0.25,
          categories: [
            { name: "invoice", score: 0.6 + Math.random() * 0.4 },
            { name: "contract", score: Math.random() * 0.5 },
            { name: "report", score: Math.random() * 0.5 },
          ],
        });
      }, 1500);
    });
  },

  // Simulate data extraction
  extractData: async (documentId, fileName) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentId,
          extractedData: generateMockExtractedData(fileName),
          processingTime: Math.floor(Math.random() * 3000) + 1000,
          extractionStatus: "success",
          timestamp: new Date().toISOString(),
        });
      }, 3000);
    });
  },

  // Simulate form recognition
  recognizeForm: async (documentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentId,
          forms: [
            {
              formType: "standard",
              fields: [
                { name: "name", value: "Sample Name", confidence: 0.95 },
                {
                  name: "date",
                  value: new Date().toISOString().split("T")[0],
                  confidence: 0.92,
                },
                { name: "amount", value: "$1,234.56", confidence: 0.88 },
              ],
            },
          ],
          timestamp: new Date().toISOString(),
        });
      }, 2500);
    });
  },

  // Simulate text recognition (OCR)
  recognizeText: async (documentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentId,
          recognizedText: "Mock OCR text result from document...",
          confidence: 0.82 + Math.random() * 0.18,
          language: "English",
          characterCount: Math.floor(Math.random() * 5000) + 1000,
        });
      }, 2000);
    });
  },

  // Simulate document validation
  validateDocument: async (documentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentId,
          isValid: Math.random() > 0.1,
          issues: [],
          metadata: {
            canBeProcessed: true,
            recommendedProcessingMethod: "standard",
            qualityScore: 0.78 + Math.random() * 0.22,
          },
        });
      }, 1000);
    });
  },

  // Simulate getting processing status
  getProcessingStatus: async (documentId) => {
    return new Promise((resolve) => {
      const statuses = ["pending", "processing", "completed"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      resolve({
        documentId,
        status,
        progress:
          status === "processing"
            ? Math.floor(Math.random() * 100)
            : status === "completed"
              ? 100
              : 0,
        estimatedCompletionTime: new Date(Date.now() + Math.random() * 60000),
        lastUpdated: new Date().toISOString(),
      });
    });
  },
};

export default documentIntelligenceServiceMock;
