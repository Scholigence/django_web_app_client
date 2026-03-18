import React from 'react';
import { Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import { FiAlertCircle, FiCheck, FiMoreHorizontal } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const OperatorDashboard = () => {
  const { user } = useAuth();
  
  return (
    <div>
      <div className="mb-4">
        <h2 className="mb-0">Operator Dashboard</h2>
        <p className="text-muted">Hello {user?.name}. Here are the items that need your attention today.</p>
      </div>

      <Row className="g-4 mb-4">
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm border-left-warning">
            <Card.Body>
              <div className="text-muted mb-2 text-uppercase small">Pending Tickets</div>
              <h3 className="mb-0">14</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm border-left-danger">
            <Card.Body>
              <div className="text-muted mb-2 text-uppercase small">Critical Issues</div>
              <h3 className="mb-0 text-danger">3</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm border-left-success">
            <Card.Body>
              <div className="text-muted mb-2 text-uppercase small">Resolved Today</div>
              <h3 className="mb-0 text-success">28</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm border-left-primary">
            <Card.Body>
              <div className="text-muted mb-2 text-uppercase small">Avg Response Time</div>
              <h3 className="mb-0">1.2h</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
         <Col md={12}>
           <Card className="border-0 shadow-sm h-100">
             <Card.Header className="bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
               <h5 className="mb-0">Needs Immediate Action</h5>
               <Button variant="outline-primary" size="sm">View All Queue</Button>
             </Card.Header>
             <Card.Body>
                <Table responsive hover className="mb-0 align-middle">
                     <thead>
                       <tr className="text-muted">
                         <th>ID</th>
                         <th>Subject</th>
                         <th>Client</th>
                         <th>Priority</th>
                         <th>Time in Queue</th>
                         <th>Actions</th>
                       </tr>
                     </thead>
                     <tbody>
                       {[
                         { id: '#T-4920', subject: 'Server down on production', client: 'Acme Corp', priority: 'High', time: '12m', bg: 'danger' },
                         { id: '#T-4919', subject: 'Login issue for new users', client: 'GlobalTech', priority: 'Medium', time: '45m', bg: 'warning' },
                         { id: '#T-4918', subject: 'Requesting invoice update', client: 'Stark Ind.', priority: 'Low', time: '2h', bg: 'info' },
                       ].map((ticket, idx) => (
                         <tr key={idx}>
                           <td className="fw-bold">{ticket.id}</td>
                           <td>{ticket.subject}</td>
                           <td>{ticket.client}</td>
                           <td><Badge bg={ticket.bg}>{ticket.priority}</Badge></td>
                           <td><span className="text-muted"><FiAlertCircle className="me-1"/>{ticket.time}</span></td>
                           <td>
                             <Button variant="light" size="sm" className="me-2 text-success"><FiCheck /></Button>
                             <Button variant="light" size="sm"><FiMoreHorizontal /></Button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                </Table>
             </Card.Body>
           </Card>
         </Col>
      </Row>
    </div>
  );
};

export default OperatorDashboard;
