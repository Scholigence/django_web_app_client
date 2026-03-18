import {
  Table,
  Card,
  Button,
  Row,
  Col,
  Badge,
  Form,
  InputGroup,
} from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const Leads = () => {
  const leads = [
    {
      id: 1,
      name: "ABC Corporation",
      email: "contact@abc.com",
      phone: "555-0101",
      status: "Hot",
      source: "Referral",
      value: "$50,000",
    },
    {
      id: 2,
      name: "XYZ Enterprises",
      email: "info@xyz.com",
      phone: "555-0102",
      status: "Warm",
      source: "Website",
      value: "$35,000",
    },
    {
      id: 3,
      name: "Tech Innovations",
      email: "hello@techinno.com",
      phone: "555-0103",
      status: "Cold",
      source: "Cold Call",
      value: "$25,000",
    },
    {
      id: 4,
      name: "Global Partners",
      email: "contact@globalp.com",
      phone: "555-0104",
      status: "Hot",
      source: "Event",
      value: "$75,000",
    },
    {
      id: 5,
      name: "Future Systems",
      email: "info@futuresys.com",
      phone: "555-0105",
      status: "Warm",
      source: "LinkedIn",
      value: "$40,000",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Hot":
        return "danger";
      case "Warm":
        return "warning";
      case "Cold":
        return "secondary";
      default:
        return "info";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Leads</h1>
        <Button variant="primary">
          <FaPlus /> Add Lead
        </Button>
      </div>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <InputGroup className="mb-3">
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control placeholder="Search leads..." />
          </InputGroup>
        </Card.Body>
      </Card>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Leads</Card.Title>
              <h4 className="mt-3">124</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Hot Leads</Card.Title>
              <h4 className="mt-3 text-danger">32</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Value</Card.Title>
              <h4 className="mt-3">$225,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Conversion Rate
              </Card.Title>
              <h4 className="mt-3">18%</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Company Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Source</th>
              <th>Lead Value</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="fw-bold">{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.phone}</td>
                <td>
                  <Badge bg={getStatusColor(lead.status)}>{lead.status}</Badge>
                </td>
                <td>{lead.source}</td>
                <td className="fw-bold">{lead.value}</td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2">
                    <FaEdit />
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    <FaTrash />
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

export default Leads;
