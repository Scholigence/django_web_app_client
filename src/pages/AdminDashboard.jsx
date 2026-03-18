import React from 'react';
import { Row, Col, Card, Badge, Table } from 'react-bootstrap';
import { FiUsers, FiActivity, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const AdminDashboard = () => {
  const { user } = useAuth();
  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-0">Admin Dashboard</h2>
          <p className="text-muted">Welcome back, {user?.name}. Here's what's happening today.</p>
        </div>
      </div>

      <Row className="g-4 mb-4">
        {[
          { title: "Total Users", icon: <FiUsers size={24}/>, value: "1,245", trend: "+12%" },
          { title: "Active Sessions", icon: <FiActivity size={24}/>, value: "432", trend: "+5%" },
          { title: "Monthly Revenue", icon: <FiDollarSign size={24}/>, value: "$45,210", trend: "+18%" },
          { title: "Growth Rate", icon: <FiTrendingUp size={24}/>, value: "8.5%", trend: "+1.2%" },
        ].map((item, idx) => (
          <Col md={3} sm={6} key={idx}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="text-muted">{item.title}</div>
                  <div className="p-2 bg-light rounded text-primary">{item.icon}</div>
                </div>
                <h3 className="mb-2">{item.value}</h3>
                <div className="text-success small fw-medium">{item.trend} vs last month</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 pb-0">
              <h5 className="mb-0">Recent User Registrations</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive hover className="mb-0 align-middle">
                <thead>
                  <tr className="text-muted">
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Sarah Connor', role: 'Client', status: 'Active', bg: 'success' },
                    { name: 'John Doe', role: 'Operator', status: 'Pending', bg: 'warning' },
                    { name: 'Jane Smith', role: 'Client', status: 'Active', bg: 'success' },
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="bg-secondary rounded-circle text-white d-flex align-items-center justify-content-center" style={{width: '32px', height: '32px'}}>
                            {row.name.charAt(0)}
                          </div>
                          {row.name}
                        </div>
                      </td>
                      <td>{row.role}</td>
                      <td><Badge bg={row.bg} pill>{row.status}</Badge></td>
                      <td>Today</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100 bg-primary text-white">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center text-center p-5">
              <FiTrendingUp size={48} className="mb-4 opacity-75" />
              <h4>System Performance</h4>
              <p className="opacity-75 mb-4">All servers are operating within normal parameters. Storage at 42% capacity.</p>
              <button className="btn btn-light rounded-pill px-4">View Full Report</button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
