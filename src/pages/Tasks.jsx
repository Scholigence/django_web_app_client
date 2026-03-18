import { Table, Card, Button, Row, Col, Badge, Form } from "react-bootstrap";
import { FaPlus, FaCheck, FaClock } from "react-icons/fa";

const Tasks = () => {
  const tasks = [
    {
      id: 1,
      title: "Design Homepage",
      project: "Website Redesign",
      assignee: "John Doe",
      dueDate: "2024-03-20",
      priority: "High",
      status: "In Progress",
    },
    {
      id: 2,
      title: "API Documentation",
      project: "API Integration",
      assignee: "Jane Smith",
      dueDate: "2024-03-22",
      priority: "Medium",
      status: "Pending",
    },
    {
      id: 3,
      title: "Database Setup",
      project: "Mobile App Dev",
      assignee: "Mike Johnson",
      dueDate: "2024-03-18",
      priority: "High",
      status: "Completed",
    },
    {
      id: 4,
      title: "Frontend Testing",
      project: "Dashboard Build",
      assignee: "Sarah Williams",
      dueDate: "2024-03-25",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: 5,
      title: "Client Review",
      project: "Website Redesign",
      assignee: "Tom Brown",
      dueDate: "2024-03-19",
      priority: "Low",
      status: "Pending",
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "danger";
      case "Medium":
        return "warning";
      case "Low":
        return "info";
      default:
        return "secondary";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "success";
      case "In Progress":
        return "info";
      case "Pending":
        return "secondary";
      default:
        return "warning";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Tasks</h1>
        <Button variant="primary">
          <FaPlus /> Create Task
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Tasks</Card.Title>
              <h4 className="mt-3">145</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">In Progress</Card.Title>
              <h4 className="mt-3">32</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Completed</Card.Title>
              <h4 className="mt-3">85</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Overdue</Card.Title>
              <h4 className="mt-3 text-danger">5</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Task Title</th>
              <th>Project</th>
              <th>Assignee</th>
              <th>Due Date</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="fw-bold">{task.title}</td>
                <td>{task.project}</td>
                <td>{task.assignee}</td>
                <td>{task.dueDate}</td>
                <td>
                  <Badge bg={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </td>
                <td>
                  <Badge bg={getStatusColor(task.status)}>{task.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Tasks;
