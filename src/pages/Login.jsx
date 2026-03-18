import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiShield, FiUserCheck, FiBriefcase, FiHeadphones } from 'react-icons/fi';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleLogin = (role) => {
    login(role);
    navigate(from, { replace: true });
  };

  return (
    <div className="min-vh-100 d-flex">
      <Row className="flex-grow-1 m-0">
        {/* Left Side: Branding / Marketing */}
        <Col md={6} className="d-none d-md-flex flex-column justify-content-center align-items-center text-white" 
             style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}>
          <div className="text-center p-5">
            <FiShield size={80} className="mb-4 text-warning" />
            <h1 className="display-4 fw-bold mb-3">Promise Insurance</h1>
            <p className="lead fs-4 opacity-75">Securing your future with trusted CRM solutions.</p>
          </div>
        </Col>

        {/* Right Side: Login Form (Mock) */}
        <Col md={6} className="d-flex flex-column justify-content-center align-items-center bg-white p-4 p-sm-5">
          <div className="w-100" style={{ maxWidth: '400px' }}>
            <h2 className="mb-2 fw-bold text-dark">Welcome Back</h2>
            <p className="text-muted mb-5">Please select your portal access role to continue.</p>

            <div className="d-grid gap-3">
              <Button 
                variant="outline-primary" 
                size="lg" 
                className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3"
                onClick={() => handleLogin('admin')}
              >
                <FiBriefcase size={22} />
                <span className="fw-semibold">Admin Access</span>
              </Button>
              <Button 
                variant="outline-success" 
                size="lg" 
                className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3"
                onClick={() => handleLogin('operator')}
              >
                <FiHeadphones size={22} />
                <span className="fw-semibold">Operator Access</span>
              </Button>
              <Button 
                variant="outline-info" 
                size="lg" 
                className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3"
                onClick={() => handleLogin('client')}
              >
                <FiUserCheck size={22} />
                <span className="fw-semibold">Client Portal</span>
              </Button>
            </div>
            
            <div className="mt-5 text-center text-muted small">
              &copy; {new Date().getFullYear()} Promise Insurance. All rights reserved. <br/>
              Simulated environment (No backend)
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
