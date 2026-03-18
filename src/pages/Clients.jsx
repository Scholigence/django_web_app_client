import { Table, Card, Button, InputGroup, Form } from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const Clients = () => {
  const clients = [
    {
      id: 1,
      name: "Acme Corporation",
      email: "contact@acme.com",
      phone: "555-0101",
      status: "Active",
    },
    {
      id: 2,
      name: "TechStart Inc",
      email: "hello@techstart.com",
      phone: "555-0102",
      status: "Active",
    },
    {
      id: 3,
      name: "Global Solutions",
      email: "info@globalsol.com",
      phone: "555-0103",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Digital Ventures",
      email: "support@digventures.com",
      phone: "555-0104",
      status: "Active",
    },
    {
      id: 5,
      name: "Innovation Labs",
      email: "contact@innovlabs.com",
      phone: "555-0105",
      status: "Active",
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Clients</h1>
        <Button variant="primary">
          <FaPlus /> Add Client
        </Button>
      </div>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <InputGroup className="mb-3">
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control placeholder="Search clients..." />
          </InputGroup>
        </Card.Body>
      </Card>

      <Card className="shadow-sm border-0">
        <Table hover responsive>
          <thead className="bg-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td className="fw-bold">{client.name}</td>
                <td>{client.email}</td>
                <td>{client.phone}</td>
                <td>
                  <span
                    className={`badge ${client.status === "Active" ? "bg-success" : "bg-secondary"}`}
                  >
                    {client.status}
                  </span>
                </td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2">
                    <FaEdit />
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    <FaTrash />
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

export default Clients;
