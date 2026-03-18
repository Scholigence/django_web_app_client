import { Card, Row, Col, Table, Badge, Form } from "react-bootstrap";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

const Calendar = () => {
  const events = [
    {
      id: 1,
      title: "Team Standup",
      date: "2024-03-18",
      time: "10:00 AM",
      attendees: 8,
      type: "Meeting",
    },
    {
      id: 2,
      title: "Client Presentation",
      date: "2024-03-18",
      time: "2:00 PM",
      attendees: 5,
      type: "Client",
    },
    {
      id: 3,
      title: "Project Planning",
      date: "2024-03-19",
      time: "9:30 AM",
      attendees: 12,
      type: "Planning",
    },
    {
      id: 4,
      title: "Sales Review",
      date: "2024-03-20",
      time: "11:00 AM",
      attendees: 6,
      type: "Review",
    },
    {
      id: 5,
      title: "Board Meeting",
      date: "2024-03-21",
      time: "3:00 PM",
      attendees: 10,
      type: "Executive",
    },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case "Meeting":
        return "info";
      case "Client":
        return "primary";
      case "Planning":
        return "warning";
      case "Review":
        return "success";
      case "Executive":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div>
      <h1 className="mb-4">Calendar</h1>

      <Row className="mb-4">
        <Col lg={8}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-light border-0">
              <Card.Title className="mb-0">Upcoming Events</Card.Title>
            </Card.Header>
            <Card.Body>
              <div
                className="calendar-placeholder"
                style={{
                  height: 400,
                  backgroundColor: "#f8f9fa",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <FaCalendarAlt size={48} className="text-muted mb-3" />
                <p className="text-muted">Calendar Integration Ready</p>
                <small className="text-muted">
                  Integrated calendar view will display here
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm border-0 mb-4">
            <Card.Header className="bg-light border-0">
              <Card.Title className="mb-0">Today</Card.Title>
            </Card.Header>
            <Card.Body>
              <p className="text-muted mb-2">
                <FaCalendarAlt className="me-2" />
                March 18, 2024
              </p>
              <div className="alert alert-light" role="alert">
                <strong>2 Events</strong>
                <ul className="mb-0 mt-2">
                  <li>Team Standup - 10:00 AM</li>
                  <li>Client Presentation - 2:00 PM</li>
                </ul>
              </div>
            </Card.Body>
          </Card>

          <Card className="shadow-sm border-0">
            <Card.Header className="bg-light border-0">
              <Card.Title className="mb-0">Quick Filters</Card.Title>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Check type="checkbox" label="My Events" defaultChecked />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Team Events"
                  defaultChecked
                />
              </Form.Group>
              <Form.Group>
                <Form.Check type="checkbox" label="Client Events" />
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">Event List</Card.Title>
        </Card.Header>
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Event Title</th>
              <th>Date</th>
              <th>Time</th>
              <th>Type</th>
              <th>Attendees</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td className="fw-bold">{event.title}</td>
                <td>{event.date}</td>
                <td>
                  <FaClock className="me-2" />
                  {event.time}
                </td>
                <td>
                  <Badge bg={getTypeColor(event.type)}>{event.type}</Badge>
                </td>
                <td>{event.attendees}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Calendar;
