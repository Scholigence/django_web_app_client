import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Row, Col, Spinner } from "react-bootstrap";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate logout process
    const timer = setTimeout(() => {
      // Clear any session/auth data here
      localStorage.clear();
      // Redirect to login or home page
      navigate("/");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ height: "100vh" }}
    >
      <Card className="shadow-lg border-0" style={{ maxWidth: "400px" }}>
        <Card.Body className="text-center py-5">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Logging out...</span>
          </Spinner>
          <h3 className="mt-3">Logging Out</h3>
          <p className="text-muted mt-2">
            Please wait while we securely log you out...
          </p>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Logout;
