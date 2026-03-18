import { Table, Card, Button, Row, Col, ProgressBar } from "react-bootstrap";
import { FaChartLine, FaArrowUp } from "react-icons/fa";

const Sales = () => {
  const salesData = [
    { month: "January", revenue: "$12,400", growth: "12.5%", orders: 124 },
    { month: "February", revenue: "$13,800", growth: "15.2%", orders: 138 },
    { month: "March", revenue: "$15,200", growth: "18.3%", orders: 152 },
    { month: "April", revenue: "$14,900", growth: "16.8%", orders: 149 },
    { month: "May", revenue: "$16,500", growth: "21.4%", orders: 165 },
  ];

  return (
    <div>
      <h1 className="mb-4">Sales</h1>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Sales</Card.Title>
              <h4 className="mt-3">$72,800</h4>
              <small className="text-success">
                <FaArrowUp /> +12.5%
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">Total Orders</Card.Title>
              <h4 className="mt-3">728</h4>
              <small className="text-success">
                <FaArrowUp /> +8.2%
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Avg Order Value
              </Card.Title>
              <h4 className="mt-3">$100</h4>
              <small className="text-success">
                <FaArrowUp /> +5.3%
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Conversion Rate
              </Card.Title>
              <h4 className="mt-3">3.2%</h4>
              <small className="text-success">
                <FaArrowUp /> +0.8%
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">Monthly Sales Report</Card.Title>
        </Card.Header>
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Month</th>
              <th>Revenue</th>
              <th>Growth</th>
              <th>Orders</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((item, idx) => (
              <tr key={idx}>
                <td className="fw-bold">{item.month}</td>
                <td>{item.revenue}</td>
                <td>
                  <ProgressBar
                    now={parseInt(item.growth)}
                    className="mb-0"
                    style={{ width: "100px" }}
                  />
                </td>
                <td>{item.orders}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Sales;
