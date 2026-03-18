import { Row, Col, Card } from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Analytics = () => {
  const chartData = [
    { month: "Jan", revenue: 4000, users: 2400, orders: 2400 },
    { month: "Feb", revenue: 3000, users: 1398, orders: 2210 },
    { month: "Mar", revenue: 2000, users: 9800, orders: 2290 },
    { month: "Apr", revenue: 2780, users: 3908, orders: 2000 },
    { month: "May", revenue: 1890, users: 4800, orders: 2181 },
    { month: "Jun", revenue: 2390, users: 3800, orders: 2500 },
  ];

  return (
    <div>
      <h1 className="mb-4">Analytics</h1>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Page Views</Card.Title>
              <h4 className="mt-3">24,563</h4>
              <small className="text-muted">+12% from last month</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Unique Visitors
              </Card.Title>
              <h4 className="mt-3">8,234</h4>
              <small className="text-muted">+5% from last month</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Bounce Rate</Card.Title>
              <h4 className="mt-3">32.4%</h4>
              <small className="text-muted">-2% from last month</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Avg Session Time
              </Card.Title>
              <h4 className="mt-3">4m 32s</h4>
              <small className="text-muted">+18s from last month</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">Performance Metrics</Card.Title>
        </Card.Header>
        <Card.Body>
          <p className="text-muted mb-3">
            Key performance indicators over the last 6 months
          </p>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#584ff7" />
                <Line type="monotone" dataKey="users" stroke="#082bc7" />
                <Line type="monotone" dataKey="orders" stroke="#ff3b3b" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Analytics;
