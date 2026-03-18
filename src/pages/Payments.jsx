import { Table, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaCheck, FaClock, FaPlus } from "react-icons/fa";

const Payments = () => {
  const payments = [
    {
      id: "PAY-001",
      invoice: "INV-001",
      amount: "$2,500",
      date: "2024-03-15",
      method: "Credit Card",
      status: "Completed",
    },
    {
      id: "PAY-002",
      invoice: "INV-004",
      amount: "$4,100",
      date: "2024-03-14",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      id: "PAY-003",
      invoice: "INV-002",
      amount: "$3,200",
      date: "2024-03-10",
      method: "Check",
      status: "Processing",
    },
    {
      id: "PAY-004",
      invoice: "INV-005",
      amount: "$2,900",
      date: "2024-03-08",
      method: "Credit Card",
      status: "Completed",
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Payments</h1>
        <Button variant="primary">
          <FaPlus /> Record Payment
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Payments
              </Card.Title>
              <h4 className="mt-3">$60,380</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">This Month</Card.Title>
              <h4 className="mt-3">$12,700</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Completed</Card.Title>
              <h4 className="mt-3 text-success">$56,700</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Processing</Card.Title>
              <h4 className="mt-3 text-info">$3,680</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Payment ID</th>
              <th>Invoice</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Method</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td className="fw-bold">{payment.id}</td>
                <td>{payment.invoice}</td>
                <td>{payment.amount}</td>
                <td>{payment.date}</td>
                <td>{payment.method}</td>
                <td>
                  <Badge
                    bg={payment.status === "Completed" ? "success" : "info"}
                  >
                    {payment.status === "Completed" ? (
                      <FaCheck className="me-1" />
                    ) : (
                      <FaClock className="me-1" />
                    )}
                    {payment.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Payments;
