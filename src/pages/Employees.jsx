import { Table, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaPlus, FaEdit } from "react-icons/fa";

const Employees = () => {
  const employees = [
    {
      id: 1,
      name: "John Doe",
      email: "john@company.com",
      position: "Senior Developer",
      department: "Engineering",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@company.com",
      position: "UI/UX Designer",
      department: "Design",
      status: "Active",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@company.com",
      position: "Project Manager",
      department: "Management",
      status: "Active",
    },
    {
      id: 4,
      name: "Sarah Williams",
      email: "sarah@company.com",
      position: "QA Engineer",
      department: "Quality",
      status: "Active",
    },
    {
      id: 5,
      name: "Tom Brown",
      email: "tom@company.com",
      position: "Junior Developer",
      department: "Engineering",
      status: "On Leave",
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Employees</h1>
        <Button variant="primary">
          <FaPlus /> Add Employee
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Employees
              </Card.Title>
              <h4 className="mt-3">156</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Active</Card.Title>
              <h4 className="mt-3 text-success">145</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">On Leave</Card.Title>
              <h4 className="mt-3">8</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">New Hires</Card.Title>
              <h4 className="mt-3">3</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td className="fw-bold">{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.position}</td>
                <td>{employee.department}</td>
                <td>
                  <Badge
                    bg={employee.status === "Active" ? "success" : "warning"}
                  >
                    {employee.status}
                  </Badge>
                </td>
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

export default Employees;
