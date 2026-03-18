import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <Row>
        <Col>
          <Card className="shadow p-5 text-center" style={{ maxWidth: '600px' }}>
            <h1 className="display-1 text-danger font-weight-bold">403</h1>
            <h2 className="mb-4">Access Denied</h2>
            <p className="text-muted mb-4 text-left">
              Opps! You do not have the required permissions to view this page. If you believe this is an error, please contact the system administrator.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="outline-secondary" onClick={() => navigate(-1)}>
                Go Back
              </Button>
              <Button as={Link} to="/" variant="primary">
                Return to Dashboard
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Unauthorized;
