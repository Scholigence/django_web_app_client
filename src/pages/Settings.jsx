import { Row, Col, Card, Form, Button } from "react-bootstrap";
import { FaSave, FaUndo } from "react-icons/fa";

const Settings = () => {
  return (
    <div>
      <h1 className="mb-4">Settings</h1>

      {/* General Settings */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">General Settings</Card.Title>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Company Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter company name"
                  defaultValue="Company Inc"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Company Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  defaultValue="info@company.com"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="Enter phone"
                  defaultValue="+1 (555) 123-4567"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter address"
                  defaultValue="123 Business St"
                />
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Notification Settings */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">Notification Preferences</Card.Title>
        </Card.Header>
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Check
              type="switch"
              defaultChecked
              label="Email Notifications"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check type="switch" defaultChecked label="SMS Alerts" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="switch"
              defaultChecked
              label="Desktop Notifications"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check type="switch" label="Weekly Reports" />
          </Form.Group>
        </Card.Body>
      </Card>

      {/* System Settings */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-light border-0">
          <Card.Title className="mb-0">System Settings</Card.Title>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Theme</Form.Label>
                <Form.Select defaultValue="light">
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                  <option value="auto">Auto</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Language</Form.Label>
                <Form.Select defaultValue="en">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Timezone</Form.Label>
                <Form.Select defaultValue="utc">
                  <option value="utc">UTC</option>
                  <option value="est">EST</option>
                  <option value="cst">CST</option>
                  <option value="pst">PST</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Date Format</Form.Label>
                <Form.Select defaultValue="mm-dd-yyyy">
                  <option value="mm-dd-yyyy">MM/DD/YYYY</option>
                  <option value="dd-mm-yyyy">DD/MM/YYYY</option>
                  <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Action Buttons */}
      <div className="d-flex gap-2">
        <Button variant="primary">
          <FaSave /> Save Changes
        </Button>
        <Button variant="outline-secondary">
          <FaUndo /> Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default Settings;
