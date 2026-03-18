import {
  Table,
  Card,
  Button,
  Row,
  Col,
  Badge,
  ProgressBar,
} from "react-bootstrap";
import { FaPlus, FaDownload } from "react-icons/fa";

const Attendance = () => {
  const attendanceData = [
    {
      id: 1,
      name: "John Doe",
      present: 19,
      absent: 1,
      late: 2,
      attendance: 95,
    },
    {
      id: 2,
      name: "Jane Smith",
      present: 20,
      absent: 0,
      late: 0,
      attendance: 100,
    },
    {
      id: 3,
      name: "Mike Johnson",
      present: 18,
      absent: 2,
      late: 1,
      attendance: 90,
    },
    {
      id: 4,
      name: "Sarah Williams",
      present: 19,
      absent: 1,
      late: 1,
      attendance: 95,
    },
    {
      id: 5,
      name: "Tom Brown",
      present: 15,
      absent: 5,
      late: 2,
      attendance: 75,
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Attendance</h1>
        <Button variant="primary">
          <FaDownload /> Export Report
        </Button>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Avg Attendance
              </Card.Title>
              <h4 className="mt-3">91%</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Present Today
              </Card.Title>
              <h4 className="mt-3">145</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Absent Today</Card.Title>
              <h4 className="mt-3">8</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Late Today</Card.Title>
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
              <th>Present</th>
              <th>Absent</th>
              <th>Late</th>
              <th>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((record) => (
              <tr key={record.id}>
                <td className="fw-bold">{record.name}</td>
                <td className="text-success">{record.present}</td>
                <td className="text-danger">{record.absent}</td>
                <td className="text-warning">{record.late}</td>
                <td>
                  <ProgressBar
                    now={record.attendance}
                    className="mb-0"
                    style={{ width: "120px" }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Attendance;
