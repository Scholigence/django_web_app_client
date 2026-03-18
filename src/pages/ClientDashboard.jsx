import React from 'react';
import { Row, Col, Card, ProgressBar, ListGroup, Badge } from 'react-bootstrap';
import { FiFolder, FiClock, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const ClientDashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-4">
        <h2 className="mb-0">Client Overview</h2>
        <p className="text-muted">Good to see you, {user?.name}. Here is the status of your active projects.</p>
      </div>

      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm bg-primary text-white h-100">
            <Card.Body className="p-4 d-flex flex-column justify-content-center">
              <FiFolder size={32} className="mb-3 opacity-75" />
              <h3>3 Active Projects</h3>
              <p className="mb-0 opacity-75">1 pending review</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 pb-0">
              <h5 className="mb-0">Project Progress</h5>
            </Card.Header>
            <Card.Body>
               <div className="mb-4">
                 <div className="d-flex justify-content-between mb-1">
                   <strong>Website Redesign</strong>
                   <span className="text-muted">75%</span>
                 </div>
                 <ProgressBar now={75} variant="success" className="mb-3" style={{ height: '8px' }} />
               </div>
               
               <div>
                 <div className="d-flex justify-content-between mb-1">
                   <strong>Mobile App Development</strong>
                   <span className="text-muted">40%</span>
                 </div>
                 <ProgressBar now={40} variant="info" style={{ height: '8px' }} />
               </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 pb-0">
              <h5 className="mb-0">Recent Updates</h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item className="px-0 py-3 border-bottom d-flex align-items-start gap-3">
                   <div className="bg-light p-2 rounded text-success"><FiCheckCircle size={20} /></div>
                   <div>
                     <div className="fw-bold">Design Phase Approved</div>
                     <div className="text-muted small">Website Redesign · 2 hours ago</div>
                   </div>
                </ListGroup.Item>
                <ListGroup.Item className="px-0 py-3 border-bottom d-flex align-items-start gap-3">
                   <div className="bg-light p-2 rounded text-info"><FiClock size={20} /></div>
                   <div>
                     <div className="fw-bold">Awaiting your feedback on wireframes</div>
                     <div className="text-muted small">Mobile App Development · 1 day ago</div>
                   </div>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 pb-0">
              <h5 className="mb-0">Invoices</h5>
            </Card.Header>
            <Card.Body>
               <div className="d-flex justify-content-between align-items-center mb-3 p-3 border rounded shadow-sm">
                 <div>
                   <div className="fw-bold">INV-0192</div>
                     <div className="text-muted small">Due in 5 days</div>
                 </div>
                 <div className="text-end">
                   <div className="fw-bold">$2,400.00</div>
                   <Badge bg="warning" text="dark">Pending</Badge>
                 </div>
               </div>
               
               <div className="d-flex justify-content-between align-items-center p-3 border rounded shadow-sm">
                 <div>
                   <div className="fw-bold">INV-0185</div>
                     <div className="text-muted small">Paid on Oct 12</div>
                 </div>
                 <div className="text-end">
                   <div className="fw-bold">$1,800.00</div>
                   <Badge bg="success">Paid</Badge>
                 </div>
               </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </div>
  );
};

export default ClientDashboard;
