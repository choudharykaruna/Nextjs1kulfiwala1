"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api"; // change as needed

export default function AdminVendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const vendorsPerPage = 3;
  
  useEffect(() => {
      const token = sessionStorage.getItem("admin_token");
    const fetchVendors = async () => {
      try {
        const res = await fetch(`${API_BASE}/admin/vendors`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ correct placement
          },
        });
        const data = await res.json();

        if (res.ok) {
          setVendors(data.vendors || []);
        } else {
          console.error("Failed to fetch vendors");
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.name.toLowerCase().includes(search.toLowerCase()) ||
      vendor.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVendors.length / vendorsPerPage);
  const paginatedVendors = filteredVendors.slice(
    (page - 1) * vendorsPerPage,
    page * vendorsPerPage
  );

  return (
    <div style={{ backgroundColor: "#fefbeb", minHeight: "100vh" }}>
      {/* Header */}
      <div className="bg-warning d-flex justify-content-between align-items-center px-4 py-2">
        <h6 className="m-0 fw-bold">All Vendors</h6>
        <Link
          href="/Admin/dashboards"
          className="text-dark fw-bold text-decoration-none"
        >
          ← Back
        </Link>
      </div>

      <div className="container py-4">
        <h3 className="fw-bold mb-4">Vendors List</h3>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search by name/email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <button className="btn btn-dark ms-2">Export CSV</button>
        </div>

        {loading ? (
          <p>Loading vendors...</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead style={{ backgroundColor: "#f2c401" }}>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Shop</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedVendors.map((vendor, index) => (
                  <tr key={index}>
                    <td>{vendor.name}</td>
                    <td>{vendor.email}</td>
                    <td>{vendor.shopName}</td>
                    <td>{vendor.isActive ? "Active" : "In-Active"}</td>
                    <td>
                      {new Date(vendor.createdAt).toISOString().split("T")[0]}
                    </td>

                    <td>
                      <button className="btn btn-dark btn-sm">Toggle</button>
                    </td>
                  </tr>
                ))}
                {paginatedVendors.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      No vendors found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-3 d-flex gap-2">
          {Array.from({ length: totalPages }, (_, idx) => (
            <button
              key={idx + 1}
              onClick={() => setPage(idx + 1)}
              className={`btn btn-sm ${
                page === idx + 1 ? "btn-warning" : "btn-outline-warning"
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
