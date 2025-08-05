"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const API_BASE = "http://localhost:5000/api"; // Update if needed
const token = sessionStorage.getItem("admin_token");

export default function DeliveryAgentPage() {
  const [showModal, setShowModal] = useState(false);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newAgent, setNewAgent] = useState({
    name: "",
    phone: "",
    vehicle: "",
    profilePic: null,
    status: "Available",
  });

  // Fetch agents
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_BASE}/agent/all`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          console.log("Agents fetched:", data);
          setAgents(data.agents || []); // assuming response structure has "agents"
        } else {
          console.error("Failed to fetch agents", data.message);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchUsers();
    }
  }, [token]);

  // Input change handler
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setNewAgent({
      ...newAgent,
      [name]: files ? files[0] : value,
    });
  };

  // Save new agent
  const handleSave = async () => {
    try {
      const formData = new FormData();
      for (const key in newAgent) {
        formData.append(key, newAgent[key]);
      }

      const res = await fetch(`${API_BASE}/agent/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`, // ✅ must be inside headers
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setAgents([...agents, data.agent]);
        setNewAgent({
          name: "",
          phone: "",
          vehicle: "",
          profilePic: null,
          status: "Available",
        });
        setShowModal(false);
      } else {
        alert("Failed to add agent.");
      }
    } catch (err) {
      console.error("Error saving agent:", err);
    }
  };

  // Delete agent
  const handleDelete = async (index) => {
    const agent = agents[index];
    if (!agent._id) return alert("Cannot delete agent without ID.");

    try {
      const res = await fetch(`${API_BASE}/agents/${agent._id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        const updated = agents.filter((_, i) => i !== index);
        setAgents(updated);
      } else {
        alert("Failed to delete agent.");
      }
    } catch (err) {
      console.error("Error deleting agent:", err);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#fefbeb",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <h4 className="fw-bold mb-4">Delivery Agent Management</h4>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search agents..."
        />
        <button
          className="btn btn-success ms-2"
          onClick={() => setShowModal(true)}
        >
          Add Agent
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="bg-warning">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center">
                  Loading...
                </td>
              </tr>
            ) : agents.length > 0 ? (
              agents.map((agent, idx) => (
                <tr key={idx}>
                  <td>
                    {agent.profilePic ? (
                      <img
                        src={agent.profilePic}
                        alt="Agent"
                        width="40"
                        height="40"
                        className="rounded-circle"
                      />
                    ) : (
                      <div
                        className="bg-danger text-white rounded-circle d-inline-block text-center"
                        style={{ width: 40, height: 40, lineHeight: "40px" }}
                      >
                        {agent.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </td>
                  <td>{agent.name}</td>
                  <td>{agent.phone}</td>
                  <td
                    className={
                      agent.status === "Available"
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {agent.status}
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => handleDelete(idx)}
                    >
                      Delete
                    </button>
                    <button className="btn btn-success btn-sm">Edit</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  Data not found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Delivery Agent</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={newAgent.name}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={newAgent.phone}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Vehicle Type</Form.Label>
              <Form.Control
                type="text"
                name="vehicle"
                value={newAgent.vehicle}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Photo</Form.Label>
              <Form.Control
                type="file"
                name="profilePic"
                accept="image/*"
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={newAgent.status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
