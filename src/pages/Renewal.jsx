import { Table, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaPlus, FaEdit, FaCheckCircle, FaClock } from "react-icons/fa";

const Renewal = () => {
  const renewals = [
    {
      id: 1,
      client: "Acme Corporation",
      contractEnd: "2024-04-15",
      value: "$50,000",
      status: "Due Soon",
      renewalProbability: "95%",
    },
    {
      id: 2,
      client: "TechStart Inc",
      contractEnd: "2024-05-20",
      value: "$35,000",
      status: "In Progress",
      renewalProbability: "85%",
    },
    {
      id: 3,
      client: "Global Solutions",
      contractEnd: "2024-06-10",
      value: "$25,000",
      status: "Scheduled",
      renewalProbability: "75%",
    },
    {
      id: 4,
      client: "Digital Ventures",
      contractEnd: "2024-03-25",
      value: "$75,000",
      status: "At Risk",
      renewalProbability: "40%",
    },
    {
      id: 5,
      client: "Innovation Labs",
      contractEnd: "2024-07-30",
      value: "$40,000",
      status: "Scheduled",
      renewalProbability: "90%",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Due Soon":
        return "warning";
      case "In Progress":
        return "info";
      case "At Risk":
        return "danger";
      case "Scheduled":
        return "success";
      default:
        return "secondary";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Renewal</h1>
        <Button variant="primary">
          <FaPlus /> Schedule Renewal
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Renewals
              </Card.Title>
              <h4 className="mt-3">32</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Renewal Value
              </Card.Title>
              <h4 className="mt-3">$225,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">This Quarter</Card.Title>
              <h4 className="mt-3">8</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Success Rate</Card.Title>
              <h4 className="mt-3">87%</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Client</th>
              <th>Contract End Date</th>
              <th>Renewal Value</th>
              <th>Status</th>
              <th>Probability</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {renewals.map((renewal) => (
              <tr key={renewal.id}>
                <td className="fw-bold">{renewal.client}</td>
                <td>{renewal.contractEnd}</td>
                <td className="fw-bold">{renewal.value}</td>
                <td>
                  <Badge bg={getStatusColor(renewal.status)}>
                    {renewal.status}
                  </Badge>
                </td>
                <td>{renewal.renewalProbability}</td>
                <td>
                  <Button size="sm" variant="outline-primary">
                    <FaEdit />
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

export default Renewal;
