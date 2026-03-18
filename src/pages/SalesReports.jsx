import { Table, Card, Button, Row, Col } from "react-bootstrap";
import { FaDownload, FaFilter } from "react-icons/fa";

const SalesReports = () => {
  const salesReports = [
    {
      reportId: "SR-001",
      period: "March 2024",
      totalRevenue: "$45,230",
      growth: "+12.5%",
      topProduct: "Enterprise Plan",
      reps: 8,
    },
    {
      reportId: "SR-002",
      period: "February 2024",
      totalRevenue: "$40,120",
      growth: "+8.3%",
      topProduct: "Pro Plan",
      reps: 8,
    },
    {
      reportId: "SR-003",
      period: "January 2024",
      totalRevenue: "$37,840",
      growth: "+5.2%",
      topProduct: "Enterprise Plan",
      reps: 8,
    },
    {
      reportId: "SR-004",
      period: "December 2023",
      totalRevenue: "$36,000",
      growth: "+3.1%",
      topProduct: "Basic Plan",
      reps: 7,
    },
    {
      reportId: "SR-005",
      period: "November 2023",
      totalRevenue: "$34,900",
      growth: "+2.8%",
      topProduct: "Pro Plan",
      reps: 7,
    },
  ];

  return (
    <div>
      <h1 className="mb-4">Sales Reports</h1>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">YTD Revenue</Card.Title>
              <h4 className="mt-3">$193,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Total Sales Reps
              </Card.Title>
              <h4 className="mt-3">12</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">
                Avg Monthly Revenue
              </Card.Title>
              <h4 className="mt-3">$38,600</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-muted small">YoY Growth</Card.Title>
              <h4 className="mt-3 text-success">+28%</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <div className="d-flex gap-2">
            <Button variant="outline-primary">
              <FaFilter /> Apply Filters
            </Button>
            <Button variant="outline-secondary">
              <FaDownload /> Export Data
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Report ID</th>
              <th>Period</th>
              <th>Total Revenue</th>
              <th>Growth</th>
              <th>Top Product</th>
              <th>Sales Reps</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {salesReports.map((report) => (
              <tr key={report.reportId}>
                <td className="fw-bold">{report.reportId}</td>
                <td>{report.period}</td>
                <td className="fw-bold">{report.totalRevenue}</td>
                <td className="text-success">{report.growth}</td>
                <td>{report.topProduct}</td>
                <td>{report.reps}</td>
                <td>
                  <Button size="sm" variant="outline-secondary">
                    <FaDownload /> View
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

export default SalesReports;
