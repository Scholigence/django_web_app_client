import { Table, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaDownload, FaEye, FaPlus } from "react-icons/fa";

const Invoices = () => {
  const invoices = [
    {
      id: "INV-001",
      client: "Acme Corporation",
      amount: "$2,500",
      date: "2024-03-15",
      status: "Paid",
    },
    {
      id: "INV-002",
      client: "TechStart Inc",
      amount: "$3,200",
      date: "2024-03-14",
      status: "Pending",
    },
    {
      id: "INV-003",
      client: "Global Solutions",
      amount: "$1,800",
      date: "2024-03-13",
      status: "Overdue",
    },
    {
      id: "INV-004",
      client: "Digital Ventures",
      amount: "$4,100",
      date: "2024-03-12",
      status: "Paid",
    },
    {
      id: "INV-005",
      client: "Innovation Labs",
      amount: "$2,900",
      date: "2024-03-11",
      status: "Pending",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "success";
      case "Pending":
        return "warning";
      case "Overdue":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Invoices</h1>
        <Button variant="primary">
          <FaPlus /> Create Invoice
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Invoices
              </Card.Title>
              <h4 className="mt-3">145</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Paid</Card.Title>
              <h4 className="mt-3 text-success">$45,230</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Pending</Card.Title>
              <h4 className="mt-3 text-warning">$12,450</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Overdue</Card.Title>
              <h4 className="mt-3 text-danger">$3,100</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Invoice ID</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id}>
                <td className="fw-bold">{invoice.id}</td>
                <td>{invoice.client}</td>
                <td>{invoice.amount}</td>
                <td>{invoice.date}</td>
                <td>
                  <Badge bg={getStatusColor(invoice.status)}>
                    {invoice.status}
                  </Badge>
                </td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2">
                    <FaEye />
                  </Button>
                  <Button size="sm" variant="outline-secondary">
                    <FaDownload />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Invoices;
