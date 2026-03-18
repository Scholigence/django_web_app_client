import {
  Table,
  Card,
  Button,
  Row,
  Col,
  Badge,
  ProgressBar,
} from "react-bootstrap";
import { FaPlus, FaEdit, FaCheckCircle } from "react-icons/fa";

const Deals = () => {
  const deals = [
    {
      id: 1,
      title: "Enterprise Package",
      company: "ABC Corporation",
      value: "$50,000",
      stage: "Negotiation",
      probability: 80,
      closingDate: "2024-04-15",
    },
    {
      id: 2,
      title: "Premium Service",
      company: "XYZ Enterprises",
      value: "$35,000",
      stage: "Proposal",
      probability: 60,
      closingDate: "2024-04-20",
    },
    {
      id: 3,
      title: "Consulting Project",
      company: "Tech Innovations",
      value: "$25,000",
      stage: "Qualification",
      probability: 40,
      closingDate: "2024-05-10",
    },
    {
      id: 4,
      title: "Implementation Deal",
      company: "Global Partners",
      value: "$75,000",
      stage: "Contract",
      probability: 95,
      closingDate: "2024-03-25",
    },
    {
      id: 5,
      title: "Support Contract",
      company: "Future Systems",
      value: "$40,000",
      stage: "Proposal",
      probability: 55,
      closingDate: "2024-04-30",
    },
  ];

  const getStageColor = (stage) => {
    switch (stage) {
      case "Contract":
        return "success";
      case "Negotiation":
        return "warning";
      case "Proposal":
        return "info";
      case "Qualification":
        return "secondary";
      default:
        return "primary";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Deals</h1>
        <Button variant="primary">
          <FaPlus /> Create Deal
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Deals</Card.Title>
              <h4 className="mt-3">45</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Pipeline Value
              </Card.Title>
              <h4 className="mt-3">$225,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Won This Month
              </Card.Title>
              <h4 className="mt-3 text-success">$85,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Avg Deal Size
              </Card.Title>
              <h4 className="mt-3">$5,000</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Deal Title</th>
              <th>Company</th>
              <th>Value</th>
              <th>Stage</th>
              <th>Probability</th>
              <th>Closing Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr key={deal.id}>
                <td className="fw-bold">{deal.title}</td>
                <td>{deal.company}</td>
                <td className="fw-bold">{deal.value}</td>
                <td>
                  <Badge bg={getStageColor(deal.stage)}>{deal.stage}</Badge>
                </td>
                <td>
                  <ProgressBar
                    now={deal.probability}
                    className="mb-0"
                    style={{ width: "100px" }}
                  />
                </td>
                <td>{deal.closingDate}</td>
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

export default Deals;
