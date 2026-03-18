import { Row, Col, Card, ProgressBar } from "react-bootstrap";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const DashboardOverview = () => {
  const stats = [
    { title: "Total Revenue", value: "$45,230", change: "+12.5%", trend: "up" },
    { title: "Active Projects", value: "18", change: "+3", trend: "up" },
    { title: "Total Clients", value: "245", change: "-2.1%", trend: "down" },
    { title: "Pending Tasks", value: "23", change: "+5", trend: "up" },
  ];

  return (
    <div>
      <h1 className="mb-4">Dashboard Overview</h1>

      {/* KPI Cards */}
      <Row className="mb-4">
        {stats.map((stat, idx) => (
          <Col md={6} lg={3} key={idx} className="mb-3">
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <Card.Title className="text-muted small">
                  {stat.title}
                </Card.Title>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <h4 className="mb-0">{stat.value}</h4>
                  <span
                    className={`badge ${stat.trend === "up" ? "bg-success" : "bg-danger"}`}
                  >
                    {stat.trend === "up" ? <FaArrowUp /> : <FaArrowDown />}{" "}
                    {stat.change}
                  </span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Performance Section */}
      <Row className="mb-4">
        <Col lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-light border-0">
              <Card.Title className="mb-0">Project Performance</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">Development</small>
                  <small className="fw-bold">75%</small>
                </div>
                <ProgressBar now={75} className="mb-3" />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">QA Testing</small>
                  <small className="fw-bold">60%</small>
                </div>
                <ProgressBar now={60} variant="warning" className="mb-3" />
              </div>
              <div>
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">Deployment</small>
                  <small className="fw-bold">40%</small>
                </div>
                <ProgressBar now={40} variant="info" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-light border-0">
              <Card.Title className="mb-0">Overview</Card.Title>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Welcome to your business management dashboard. Monitor all your
                operations and metrics in real-time. Stay updated with
                performance indicators and make data-driven decisions.
              </p>
              <ul className="mb-0">
                <li className="mb-2">Track all business KPIs</li>
                <li className="mb-2">Monitor project progress</li>
                <li className="mb-2">Manage teams and resources</li>
                <li>Generate detailed reports</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardOverview;
