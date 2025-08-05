"use client";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter } from "next/router";
import Link from "next/link";

const dummyProducts = [
    {
        id: 1,
        image: "/kulfi1.jpg",
        name: "dry fruits kulfi",
        vendor: "vendor1",
        category: "stick",
        price: 10,
        created: "7/13/2025",
    },
    {
        id: 2,
        image: "/kulfi2.jpg",
        name: "mava kulfi",
        vendor: "vendor1",
        category: "stick",
        price: 12,
        created: "7/13/2025",
    },
    {
        id: 3,
        image: "/kulfi3.jpg",
        name: "mango kulfi",
        vendor: "vendor1",
        category: "stick",
        price: 1,
        created: "7/8/2025",
    },
];

export default function VendorProductsPage() {
    const [products, setProducts] = useState(dummyProducts);
    const [searchTerm, setSearchTerm] = useState("");
    

    const handleDelete = (id) => {
        setProducts(products.filter((p) => p.id !== id));
    };

    const filteredProducts = products.filter(
        (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ backgroundColor: "#fffbe6", minHeight: "100vh" }}>
            <div
                className="d-flex justify-content-between align-items-center px-4 py-2"
                style={{ backgroundColor: "#f1c40f" }}
            >
                <h6 className="m-0 fw-bold">All Products</h6>
                <Link href="/Admin/dashboards" className="text-dark fw-bold text-decoration-none">
                    ← Back
                </Link>
            </div>

            <div className="container mt-4">
                <h4 className="fw-bold">Vendor Products</h4>
                <div className="d-flex justify-content-between my-3">
                    <input
                        type="text"
                        className="form-control w-50"
                        placeholder="Search by product or vendor name"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="btn btn-dark">Export CSV</button>
                </div>

                <table className="table table-bordered">
                    <thead style={{ backgroundColor: "#f1c40f" }}>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Vendor</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Created</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((p) => (
                            <tr key={p.id}>
                                <td>
                                    <img src={p.image} alt={p.name} width="60" height="60" />
                                </td>
                                <td>{p.name}</td>
                                <td>{p.vendor}</td>
                                <td>{p.category}</td>
                                <td>₹{p.price.toFixed(2)}</td>
                                <td>{p.created}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDelete(p.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredProducts.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center">
                                    No products found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
