"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";

const API_BASE = "http://localhost:5000/api"; // change to your actual backend URL

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [agentList, setAgentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgents, setSelectedAgents] = useState({});

useEffect(() => {
  const fetchOrdersAndAgents = async () => {
    const token = sessionStorage.getItem("admin_token");
    try {
      const [ordersRes, agentsRes] = await Promise.all([
        fetch(`${API_BASE}/admin/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_BASE}/agent/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);
      const ordersData = await ordersRes.json();
      const agentsData = await agentsRes.json();
      setOrders(ordersData.orders || []);
      setAgentList(agentsData.agents || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchOrdersAndAgents();
}, []);

  const handleAssign = async (index) => {
    const agent = selectedAgents[index];
    const orderId = orders[index].id;

    if (!agent) {
      alert("Please select an agent");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/orders/assign-agent`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, agent }),
      });

      const result = await res.json();
      if (res.ok) {
        const updatedOrders = [...orders];
        updatedOrders[index].agent = agent;
        setOrders(updatedOrders);
        alert("Agent assigned successfully");
      } else {
        alert(result.message || "Failed to assign agent");
      }
    } catch (error) {
      console.error("Error assigning agent:", error);
      alert("Something went wrong");
    }
  };

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.product} ${order.vendor} ${order.customer}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>All Orders</title>
      </Head>

      <div className="" style={{ background: "#fef9e7", minHeight: "100vh" }}>
        {/* Top bar */}
        <div className="d-flex justify-content-between align-items-center bg-warning px-3 py-2 shadow-sm">
          <h5 className="mb-0 fw-bold">All Orders</h5>
          <Link
            href="/Admin/dashboards"
            className="text-decoration-none fw-bold text-dark"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Orders Content */}
        <div className="container mt-4">
          <h4 className="fw-bold">Orders List</h4>

          <div className="d-flex flex-column flex-md-row justify-content-between mb-3 gap-2">
            <input
              className="form-control"
              type="text"
              placeholder="Search by product/customer/vendor"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="btn btn-dark"
              onClick={() => alert("Export to CSV triggered")}
            >
              Export CSV
            </button>
          </div>

          {loading ? (
            <p className="text-center mt-5">Loading orders...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered bg-white table-striped table-hover">
                <thead className="table-warning">
                  <tr>
                    <th>Order ID</th>
                    <th>Product</th>
                    <th>Vendor</th>
                    <th>Customer</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Assigned Agent</th>
                    <th>Assign Agent</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order, index) => (
                      <tr key={index}>
                        <td>{order.id}</td>
                        <td>• {order.product}</td>
                        <td>• {order.vendor}</td>
                        <td>{order.customer}</td>
                        <td>{order.price}</td>
                        <td>{order.status}</td>
                        <td>{order.date}</td>
                        <td>
                          {order.agent ? (
                            order.agent
                          ) : (
                            <span className="text-muted">Not assigned</span>
                          )}
                        </td>
                        <td className="d-flex align-items-center gap-2">
                          <select
                            className="form-select"
                            value={selectedAgents[index] || ""}
                            onChange={(e) =>
                              setSelectedAgents({
                                ...selectedAgents,
                                [index]: e.target.value,
                              })
                            }
                          >
                            <option value="">-- Select Agent --</option>
                            {agentList.map((agent, idx) => (
                              <option key={idx} value={agent}>
                                {agent}
                              </option>
                            ))}
                          </select>
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleAssign(index)}
                          >
                            Assign
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center text-muted">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
