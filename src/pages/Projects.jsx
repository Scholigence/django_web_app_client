import {
  Table,
  Card,
  Button,
  Row,
  Col,
  Badge,
  ProgressBar,
} from "react-bootstrap";
import { FaPlus, FaEdit } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      client: "Acme Corp",
      progress: 85,
      status: "In Progress",
      team: 5,
    },
    {
      id: 2,
      name: "Mobile App Dev",
      client: "TechStart",
      progress: 60,
      status: "In Progress",
      team: 8,
    },
    {
      id: 3,
      name: "API Integration",
      client: "Global Sol",
      progress: 100,
      status: "Completed",
      team: 3,
    },
    {
      id: 4,
      name: "Dashboard Build",
      client: "Digital Ventures",
      progress: 45,
      status: "In Progress",
      team: 4,
    },
    {
      id: 5,
      name: "Data Migration",
      client: "Innovation Labs",
      progress: 30,
      status: "Planned",
      team: 6,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress":
        return "info";
      case "Completed":
        return "success";
      case "Planned":
        return "secondary";
      default:
        return "warning";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Projects</h1>
        <Button variant="primary">
          <FaPlus /> New Project
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Projects
              </Card.Title>
              <h4 className="mt-3">24</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">In Progress</Card.Title>
              <h4 className="mt-3">12</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Completed</Card.Title>
              <h4 className="mt-3">8</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Team Members</Card.Title>
              <h4 className="mt-3">26</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Project Name</th>
              <th>Client</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Team Size</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td className="fw-bold">{project.name}</td>
                <td>{project.client}</td>
                <td>
                  <ProgressBar
                    now={project.progress}
                    className="mb-0"
                    style={{ width: "120px" }}
                  />
                </td>
                <td>
                  <Badge bg={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </td>
                <td>{project.team}</td>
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

export default Projects;
