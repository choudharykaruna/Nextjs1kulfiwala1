"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import 'bootstrap/dist/css/bootstrap.min.css';

const dummyOrders = [
    {
        id: "KULFI-10006",
        product: "mava kulfi (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹12.00",
        status: "delivered",
        date: "7/13/2025, 9:37:09 AM",
        agent: "man1",
    },
    {
        id: "KULFI-10005",
        product: "N/A (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹1.00",
        status: "delivered",
        date: "7/9/2025, 6:02:55 PM",
        agent: "man1",
    },
    {
        id: "KULFI-10004",
        product: "N/A (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹1.00",
        status: "delivered",
        date: "7/9/2025, 5:59:03 PM",
        agent: "man1",
    },
    {
        id: "KULFI-10003",
        product: "mango kulfi (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹1.00",
        status: "delivered",
        date: "7/9/2025, 5:49:19 PM",
        agent: "",
    },
    {
        id: "KULFI-10002",
        product: "mango kulfi (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹1.00",
        status: "delivered",
        date: "7/9/2025, 5:44:12 PM",
        agent: "",
    },
    {
        id: "KULFI-10001",
        product: "mango kulfi (x1)",
        vendor: "vendor1",
        customer: "customer1",
        price: "₹1.00",
        status: "delivered",
        date: "7/8/2025, 10:08:52 AM",
        agent: "",
    },
];

const agentList = ["man1", "man2", "man3"];

export default function OrdersPage() {
    const [orders, setOrders] = useState(dummyOrders);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedAgents, setSelectedAgents] = useState({});

    const handleAssign = (index) => {
        const agent = selectedAgents[index];
        const updatedOrders = [...orders];
        updatedOrders[index].agent = agent;
        setOrders(updatedOrders);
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
                <div className="d-flex justify-content-between align-items-center bg-warning px-3 py-2  shadow-sm">
                    <h5 className="mb-0 fw-bold">All Orders</h5>
                    <Link href="/Admin/dashboards" className="text-decoration-none fw-bold text-dark">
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
                        <button className="btn btn-dark" onClick={() => alert("Export to CSV triggered")}>
                            Export CSV
                        </button>
                    </div>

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
                                            <td>{order.agent || <span className="text-muted">Not assigned</span>}</td>
                                            <td className="d-flex align-items-center gap-2">
                                                <select
                                                    className="form-select"
                                                    value={selectedAgents[index] || ""}
                                                    onChange={(e) =>
                                                        setSelectedAgents({ ...selectedAgents, [index]: e.target.value })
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
                </div>
            </div>
        </>
    );
}
